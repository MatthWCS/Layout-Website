import { Button } from "@ui"

type CardVariant = "compact" | "normal" | "side"

interface CardProps {
    title: string
    content: string
    image?: string
    buttonText?: string
    onButtonClick?: () => void
    variant?: CardVariant
    className?: string
}

export const Card = ({ title, content, image, buttonText, onButtonClick, variant = "normal", className = "" }: CardProps) => {
    return (
        <div className={`card bg-base-100 shadow-md image-full card-${variant} ${className}`}>
            {image && (
                <figure>
                    <img src={image} alt={title} className="w-full object-cover" />
                </figure>
            )}
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>{content}</p>
                {buttonText && onButtonClick && (
                    <div className="card-actions justify-end">
                        <Button text={buttonText} onClick={onButtonClick} />
                    </div>
                )}
            </div>
        </div>
    )
}