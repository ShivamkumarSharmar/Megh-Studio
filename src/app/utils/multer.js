import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Dynamic storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const { folder, id } = req.query;

    const uploadPath = path.join(process.cwd(), `public/uploads/${folder}/${id}`);

    // Ensure the directory exists
    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

export const upload = multer({ storage });
