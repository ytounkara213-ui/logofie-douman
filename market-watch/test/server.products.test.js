import test, { before, after } from "node:test";
import assert from "node:assert/strict";

process.env.NODE_ENV = "test";

const { app, setDatabaseForTests } = await import("../server.js");
let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise(resolve => server.once("listening", resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) =>
    server.close(error => error ? reject(error) : resolve())
  );
});

const validPayload = {
  product: "Ignames",
  description: "Ignames frais",
  producer: "Producteur test",
  phone: "0700000000",
  locality: "Aniassué",
  photo_asset_id: "11111111-1111-4111-8111-111111111111",
  quantity: 10,
  unit: "kg",
  price: 500
};

function mockedDatabase({ photoResult, listingResult }) {
  const calls = { productInsert: 0 };
  const mock = {
    from(table) {
      return {
        select() { return this; },
        eq() { return this; },
        maybeSingle: async () => {
          if (table === "product_photo_assets") return photoResult;
          if (table === "product_listings") return listingResult;
          throw new Error(`Unexpected table: ${table}`);
        },
        insert() {
          if (table === "product_listings") calls.productInsert += 1;
          return {
            select() { return this; },
            single: async () => ({ data: { id: "test-id", status: "pending" }, error: null })
          };
        }
      };
    }
  };
  return { mock, calls };
}

async function submitProduct() {
  return fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(validPayload)
  });
}

test("photo lookup database error returns 500 and never inserts a product", async () => {
  const { mock, calls } = mockedDatabase({
    photoResult: { data: null, error: { message: "simulated photo read failure" } },
    listingResult: { data: null, error: null }
  });
  setDatabaseForTests(mock);

  const response = await submitProduct();
  assert.equal(response.status, 500);
  assert.equal(calls.productInsert, 0);
});

test("missing or unaccepted photo returns 403 and never inserts a product", async () => {
  const { mock, calls } = mockedDatabase({
    photoResult: {
      data: {
        id: validPayload.photo_asset_id,
        producer_name: validPayload.producer,
        producer_phone: validPayload.phone,
        producer_decision: "pending"
      },
      error: null
    },
    listingResult: { data: null, error: null }
  });
  setDatabaseForTests(mock);

  const response = await submitProduct();
  assert.equal(response.status, 403);
  assert.equal(calls.productInsert, 0);
});

test("duplicate lookup database error returns 500 and never inserts a product", async () => {
  const { mock, calls } = mockedDatabase({
    photoResult: {
      data: {
        id: validPayload.photo_asset_id,
        producer_name: validPayload.producer,
        producer_phone: validPayload.phone,
        producer_decision: "accepted"
      },
      error: null
    },
    listingResult: { data: null, error: { message: "simulated duplicate lookup failure" } }
  });
  setDatabaseForTests(mock);

  const response = await submitProduct();
  assert.equal(response.status, 500);
  assert.equal(calls.productInsert, 0);
});
