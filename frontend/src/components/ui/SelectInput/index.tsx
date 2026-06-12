interface SelectOption {
    value: string
    label: string
}

interface SelectInputProps {
    labelText: string
    inputName: string
    inputValue: string
    options: SelectOption[]
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

export const SelectInput = ({ labelText, inputName, inputValue, options, onChange }: SelectInputProps) => {
    return (
        <label htmlFor={inputName}>
            {labelText}
            <select
                className="select select-ghost select-sm border border-white"
                id={inputName}
                name={inputName}
                value={inputValue}
                onChange={onChange}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    )
}