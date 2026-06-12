type SpinnerType = "spinner" | "dots" | "bars"
type SpinnerSize = "xs" | "sm" | "md" | "lg"

interface SpinnerProps {
    type?: SpinnerType
    size?: SpinnerSize
}

export const Spinner = ({ type = "spinner", size = "md" }: SpinnerProps) => {
    return (
        <span className={`loading loading-${type} loading-${size}`} />
    )
}