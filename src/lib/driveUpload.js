// Replace these with your Cloudinary Cloud Name and Unsigned Upload Preset
export const CLOUDINARY_CLOUD_NAME = "dfvmoabzt";
export const CLOUDINARY_UPLOAD_PRESET = "4ab42b2c-0095-48e8-b7c2-6e2bc0eeb408";

export async function uploadImageToCloudinary(file, uploaderName = "") {
  if (
    !CLOUDINARY_CLOUD_NAME ||
    CLOUDINARY_CLOUD_NAME.includes("dfvmoabzt") ||
    !CLOUDINARY_UPLOAD_PRESET ||
    CLOUDINARY_UPLOAD_PRESET.includes("4ab42b2c-0095-48e8-b7c2-6e2bc0eeb408")
  ) {
    throw new Error("Cloudinary config missing.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  if (uploaderName) {
    formData.append("context", `uploader=${uploaderName}`);
  }

  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

  const res = await fetch(url, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloudinary upload failed: ${errText}`);
  }

  return res.json(); // { secure_url, public_id, ... }
}

// Keep backward-compatible export name if GalleryPage still imports it
export const uploadImageToDrive = uploadImageToCloudinary;