// Classe de base — toutes les erreurs métier en héritent
export class AppError extends Error {
    constructor(
        public readonly message: string,
        public readonly statusCode: number = 500,
        public readonly code: string = "INTERNAL_ERROR",
    ) {
        super(message)
        this.name = "AppError"
    }
}

// 404 — ressource introuvable
export class NotFoundError extends AppError {
    constructor(message = "Ressource introuvable") {
        super(message, 404, "NOT_FOUND")
    }
}

// 409 — conflit (email déjà utilisé, slug déjà existant…)
export class ConflictError extends AppError {
    constructor(message = "Conflit de données") {
        super(message, 409, "CONFLICT")
    }
}

// 401 — non authentifié
export class UnauthorizedError extends AppError {
    constructor(message = "Authentification requise") {
        super(message, 401, "UNAUTHORIZED")
    }
}

// 403 — authentifié mais accès refusé
export class ForbiddenError extends AppError {
    constructor(message = "Accès refusé") {
        super(message, 403, "FORBIDDEN")
    }
}

// 400 — données invalides (validation sémantique)
export class ValidationError extends AppError {
    constructor(message: string) {
        super(message, 400, "VALIDATION_ERROR")
    }
}