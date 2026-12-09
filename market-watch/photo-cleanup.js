export async function removeRejectedPhotoFiles(storage, asset) {
  if (asset?.producer_decision !== "rejected") {
    throw new Error("Only rejected photo assets can be removed.");
  }

  const paths = [asset.original_photo_path, asset.enhanced_photo_path];
  if (paths.some(path => typeof path !== "string" || !path.trim())) {
    throw new Error("Rejected photo asset is missing a storage path.");
  }

  const { error } = await storage.remove(paths);
  if (error) {
    throw new Error(`Supabase Storage cleanup failed: ${error.message || "unknown error"}`);
  }
  return paths;
}
