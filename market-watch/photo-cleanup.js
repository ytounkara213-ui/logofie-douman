const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function validatePhotoPaths(assetId, paths) {
  if (typeof assetId !== "string" || !UUID_PATTERN.test(assetId)) {
    throw new Error("Photo asset has an invalid identifier.");
  }
  if (Array.isArray(paths) && paths.some(path => typeof path !== "string" || !path.trim())) {
    throw new Error("Rejected photo asset is missing a storage path.");
  }
  if (!Array.isArray(paths) || paths.length === 0 || new Set(paths).size !== paths.length) {
    throw new Error("Photo cleanup paths are invalid.");
  }
  const originalPattern = new RegExp(`^${assetId}/original\\.(?:jpg|png|webp)$`);
  const enhancedPath = `${assetId}/enhanced.webp`;
  if (paths.some(path => typeof path !== "string"
      || (path !== enhancedPath && !originalPattern.test(path)))) {
    throw new Error("Photo storage path does not belong to this asset.");
  }
}

export async function removePhotoFiles(storage, assetId, paths) {
  validatePhotoPaths(assetId, paths);
  const { error } = await storage.remove(paths);
  if (error) {
    throw new Error(`Supabase Storage cleanup failed: ${error.message || "unknown error"}`);
  }
  return paths;
}

export async function removePhotoFilesWithRetry(storage, assetId, paths, { attempts = 3, delayMs = 100 } = {}) {
  if (!Number.isInteger(attempts) || attempts < 1 || attempts > 5
      || !Number.isFinite(delayMs) || delayMs < 0) {
    throw new Error("Photo cleanup retry options are invalid.");
  }
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await removePhotoFiles(storage, assetId, paths);
    } catch (error) {
      lastError = error;
      if (attempt < attempts && delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
      }
    }
  }
  throw lastError;
}

export async function removeRejectedPhotoFiles(storage, asset) {
  if (asset?.producer_decision !== "rejected") {
    throw new Error("Only rejected photo assets can be removed.");
  }
  const paths = [asset.original_photo_path, asset.enhanced_photo_path];
  validatePhotoPaths(asset.id, paths);
  const originalPattern = new RegExp(`^${asset.id}/original\\.(?:jpg|png|webp)$`);
  if (!paths.includes(`${asset.id}/enhanced.webp`) || !paths.some(path => originalPattern.test(path))) {
    throw new Error("Rejected photo asset must contain its original and enhanced files.");
  }
  return removePhotoFiles(storage, asset.id, paths);
}
