import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads') //pastikan folder upload ada
  },
  filename: function (req, file, cb) {
    // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    // cb(null, file.fieldname + '-' + uniqueSuffix)
    const ext = path.extname(file.originalname);
    const filename = `product-${Date.now()}${ext}`;
    cb(null, filename);
  }
})

// filter hanya  Jpeg,jpg,png
const fileFilter = (req, file, cb) => {
  // const allowedTypes = /jpeg|jpg|png/;
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
 if (allowedTypes.includes(file.mimetype)) cb(null, true);
 else cb(new Error('hanya file JPG/PNG/JPEG yang diperbolehkan')); 
}

export const upload = multer({ storage: storage, fileFilter  })