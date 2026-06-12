interface ButtonProps {
    text: string
    onClick?: () => void
    id?: string
    variant?: string // pour les variantes daisyUI : "btn-primary", "btn-ghost", etc.
    disabled?: boolean
}

export const Button = ({ text, onClick, id, variant = "", disabled = false }: ButtonProps) => {
    return (
        <button className={`btn ${variant}`} onClick={onClick} id={id} disabled={disabled}>
            {text}
        </button>
    )
}