interface CheckboxProps {
    legendText: string
    labelText: string
    inputName: string
    checked: boolean
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    variant?: "primary" | "secondary" | "accent" | "success" | "warning" | "error"
}

export const Checkbox = ({ legendText, labelText, inputName, checked, onChange, variant = "primary" }: CheckboxProps) => {
    return (
        <fieldset className="fieldset">
            <legend className="fieldset-legend">{legendText}</legend>
            <label className="label cursor-pointer gap-2">
                <input
                    type="checkbox"
                    className={`checkbox checkbox-${variant}`}
                    id={inputName}
                    name={inputName}
                    checked={checked}
                    onChange={onChange}
                />
                <span>{labelText}</span>
            </label>
        </fieldset>
    )
}