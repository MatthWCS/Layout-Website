type BadgeVariant = "primary" | "secondary" | "accent" | "success" | "warning" | "error" | "ghost" | "outline"
type BadgeSize = "xs" | "sm" | "md" | "lg"

interface BadgeProps {
    text: string
    variant?: BadgeVariant
    size?: BadgeSize
}

export const Badge = ({ text, variant = "primary", size = "md" }: BadgeProps) => {
    return (
        <span className={`badge badge-${variant} badge-${size}`}>
            {text}
        </span>
    )
}