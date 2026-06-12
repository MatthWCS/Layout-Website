import multer, { FileFilterCallback } from "multer"
import path from "path"
import fs from "fs"
import { Request } from "express"

// ─── Dossier de destination ───────────────────────────────────────────────────

const UPLOAD_DIR = "uploads"

// Crée le dossier s'il n'existe pas
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true })
}

// ─── Types autorisés ──────────────────────────────────────────────────────────

const ALLOWED_MIME_TYPES: Record<string, "jpg" | "pdf" | "docx"> = {
    // Images
    "image/jpeg": "jpg",
    // PDF
    "application/pdf": "pdf",
    // DOCX
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
}

// Storage

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, UPLOAD_DIR)
    },
    filename: (_req, file, cb) => {
        // Nom unique : timestamp + nom original nettoyé
        const ext = path.extname(file.originalname).toLowerCase()
        const basename = path.basename(file.originalname, ext)
            .toLowerCase()
            .replace(/[^a-z0-9-]/g, "-")  // remplace les caractères spéciaux
        cb(null, `${Date.now()}-${basename}${ext}`)
    },
})

// Filtre par type MIME

const fileFilter = (
    _req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
) => {
    if (ALLOWED_MIME_TYPES[file.mimetype]) {
        cb(null, true)
    } else {
        cb(new Error(`Type de fichier non autorisé : ${file.mimetype}`))
    }
}

// Export

export const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB max
    },
})

export { ALLOWED_MIME_TYPES }