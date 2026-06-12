// Helper d'affichage des erreurs
export const getErrorMessage = (
    err: unknown,
    fallback = "Une erreur est survenue"
): string => {
    const error = err as {
        data?: {
            message?: string;
            error?: string;
            details?: { field: string; message: string }[]
        }
    }

    if (error?.data?.details?.length) {
        return error.data.details.map(d => d.message).join(", ")
    }

    return error?.data?.message ?? error?.data?.error ?? fallback
}

// Helper d'affichage des messages
export const getSuccessMessage = (result: unknown, fallback = "Opération réussie"): string => {
    const data = result as { message?: string }
    return data?.message ?? fallback
}