import multer from "multer";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

/** In-memory image upload: up to 10 files, 8 MB each. Use as upload.array("images"). */
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 10 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED.has(file.mimetype)) cb(null, true);
    else cb(new Error("Only JPEG, PNG or WebP images are allowed"));
  },
});
