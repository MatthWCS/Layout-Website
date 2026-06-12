interface CustomInputProps {
    labelText?: string
    inputName: string
    inputType?: string
    inputValue: string | number
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    placeholder?: string
    disabled?: boolean
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

export const CustomInput = ({ labelText, inputName, inputType = "text", inputValue, onChange, placeholder, disabled = false, onKeyDown }: CustomInputProps) => {
    if (!labelText) {
        return (
            <label htmlFor={inputName}>
                {labelText}
                <input
                    className="border border-white input input-ghost input-sm"
                    id={inputName}
                    name={inputName}
                    type={inputType}
                    value={inputValue}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    onKeyDown={onKeyDown}
                />
            </label>
        )
    }

    return (
        <label htmlFor={inputName}>
            {labelText}
            <input
                className="border border-white input input-ghost input-sm"
                id={inputName}
                name={inputName}
                type={inputType}
                value={inputValue}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                onKeyDown={onKeyDown}
            />
        </label>
    )
}