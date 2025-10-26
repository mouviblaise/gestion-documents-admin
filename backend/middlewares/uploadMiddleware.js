const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 📁 Dossier de destination
const destinationFolder = path.join(__dirname, '../uploads/demandes');

// Vérifier et créer le dossier s'il n'existe pas
if (!fs.existsSync(destinationFolder)) {
  fs.mkdirSync(destinationFolder, { recursive: true });
}

// Configuration du stockage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, destinationFolder);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

// Filtres de types de fichiers autorisés (image ou pdf)
const fileFilter = function (req, file, cb) {
  const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Fichier non autorisé. Seuls les PDF ou images sont acceptés.'), false);
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
