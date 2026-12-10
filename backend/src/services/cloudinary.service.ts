import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

export const isCloudinaryConfigured = Boolean(
  CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export interface UploadedImage {
  url: string;
  public_id: string;
  width: number;
  height: number;
  bytes: number;
}

function assertConfigured(): void {
  if (!isCloudinaryConfigured) {
    throw new Error(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET."
    );
  }
}

/** Upload an image buffer into `moswal/<folder>`. */
export function uploadImage(buffer: Buffer, folder = "products"): Promise<UploadedImage> {
  assertConfigured();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `moswal/${folder}`,
        resource_type: "image",
        // keep the stored original reasonable; delivery is optimised separately
        transformation: [{ width: 2000, height: 2000, crop: "limit" }],
      },
      (error, result) => {
        if (error || !result) return reject(error ?? new Error("Cloudinary upload failed"));
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
        });
      }
    );
    stream.end(buffer);
  });
}

export async function deleteImage(publicId: string): Promise<void> {
  assertConfigured();
  await cloudinary.uploader.destroy(publicId, { resource_type: "image", invalidate: true });
}

/**
 * Turn a stored Cloudinary URL into an optimised delivery URL
 * (auto format + quality, optional width). Non-Cloudinary URLs pass through.
 */
export function optimizedUrl(url: string, width?: number): string {
  if (!url.includes("/res.cloudinary.com/") && !url.includes("//res.cloudinary.com/")) return url;
  const t = ["f_auto", "q_auto", width ? `w_${width}` : null].filter(Boolean).join(",");
  return url.replace("/upload/", `/upload/${t}/`);
}
