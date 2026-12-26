// Insert Cloudinary delivery transformations (auto format/quality, capped
// width) into a res.cloudinary.com URL. Non-Cloudinary URLs are returned
// unchanged, as are URLs that already carry an f_auto transformation.
export function optimizeCloudinaryImage(url, width = 700) {
  if (typeof url !== "string" || !url.includes("res.cloudinary.com")) {
    return url;
  }
  if (url.includes("f_auto")) {
    return url;
  }
  const marker = "/image/upload/";
  const index = url.indexOf(marker);
  if (index === -1) {
    return url;
  }
  const insertAt = index + marker.length;
  return `${url.slice(0, insertAt)}f_auto,q_auto,w_${width}/${url.slice(insertAt)}`;
}
