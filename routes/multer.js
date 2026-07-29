const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Directory where images will be saved
    cb(null, './public/images/uploads') 
  },
  filename: function (req, file, cb) {
    // Generates a unique name and attaches the original file extension (e.g., .jpg, .png)
    const uniqueName = uuidv4();
    cb(null, uniqueName + path.extname(file.originalname)); 
  }
})

const upload = multer({ storage: storage });

module.exports = upload;