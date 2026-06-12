import { Button } from "@ui"

interface EmptyStateProps {
    icon?: string
    title: string
    message: string
    buttonText?: string
    onButtonClick?: () => void
}

export const EmptyState = ({ icon, title, message, buttonText, onButtonClick }: EmptyStateProps) => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 p-10 text-center">
            {icon && (
                <span className="text-6xl">{icon}</span>
            )}
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="text-base-content/60">{message}</p>
            {buttonText && onButtonClick && (
                <Button text={buttonText} onClick={onButtonClick} />
            )}
        </div>
    )
}