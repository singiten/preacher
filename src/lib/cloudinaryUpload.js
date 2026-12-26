export const CLOUDINARY_CLOUD_NAME = "dfvmoabzt";
export const CLOUDINARY_UPLOAD_PRESET = "4ab42b2c-0095-48e8-b7c2-6e2bc0eeb408"; // Same preset or a new one for video/audio

export async function uploadMediaToCloudinary(file, uploaderName = "") {
  if (
    !CLOUDINARY_UPLOAD_PRESET ||
    CLOUDINARY_UPLOAD_PRESET === "4ab42b2c-0095-48e8-b7c2-6e2bc0eeb408"
  ) {
    throw new Error("Please set CLOUDINARY_UPLOAD_PRESET in src/lib/cloudinaryUpload.js");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  if (uploaderName) {
    formData.append("context", `uploader=${uploaderName}`);
  }

  // "auto" endpoint supports images, audio, and video automatically
  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`;

  const res = await fetch(url, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    let errMsg = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      errMsg = data?.error?.message || errMsg;
    } catch (_) {
      const text = await res.text();
      if (text) errMsg = text;
    }
    throw new Error(errMsg);
  }

  return res.json(); // { secure_url, resource_type, public_id, ... }
}