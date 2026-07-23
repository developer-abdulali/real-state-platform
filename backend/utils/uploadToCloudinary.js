import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = async (rawBuffer, folder) => {
  const buf = Buffer.isBuffer(rawBuffer)
    ? rawBuffer
    : Buffer.from(new Uint8Array(rawBuffer));

  const b64 = buf.toString("base64");
  const dataURI = `data:image/jpeg;base64,${b64}`;

  const result = await cloudinary.uploader.upload(dataURI, {
    folder: folder || "properties",
    resource_type: "image",
  });

  return result;
};

export default uploadToCloudinary;
