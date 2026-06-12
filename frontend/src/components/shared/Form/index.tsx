import { useState } from "react"
import { Button, CustomInput, SelectInput, Checkbox } from "@ui"

interface BaseField {
  name: string
  label: string
  type: "text" | "email" | "password" | "number" | "select" | "checkbox" | "textarea"
}

interface InputField extends BaseField {
  type: "text" | "email" | "password" | "number"
  placeholder?: string
}

interface SelectField extends BaseField {
  type: "select"
  options: { value: string; label: string }[]
}

interface CheckboxField extends BaseField {
  type: "checkbox"
  legend: string
}

interface TextareaField extends BaseField {
  type: "textarea"
  placeholder?: string
}

type FormField = InputField | SelectField | CheckboxField | TextareaField

interface FormProps {
  title?: string
  fields: FormField[]
  submitText?: string
  onSubmit: (values: Record<string, string | boolean | number>) => void
  initialValues?: Record<string, string | boolean>
  resetOnSubmit?: boolean
}

export const Form = ({ title, fields, submitText = "Envoyer", onSubmit, initialValues, resetOnSubmit = false }: FormProps) => {
  const initialState: Record<string, string | boolean> = fields.reduce(
    (acc, field) => {
      if (field.type === "checkbox") {
        acc[field.name] = initialValues?.[field.name] ?? false
      } else {
        acc[field.name] = initialValues?.[field.name] || ""
      }
      return acc
    },
    {} as Record<string, string | boolean>
  )

  const [values, setValues] = useState<Record<string, string | boolean>>(initialState)

  const handleChange = (name: string, value: string | boolean) => {
    setValues(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    const parsedValues = fields.reduce((acc, field) => {
      if (field.type === "number") {
        acc[field.name] = Number(values[field.name])
      } else {
        acc[field.name] = values[field.name]
      }
      return acc
    }, {} as Record<string, string | boolean | number>)

    onSubmit(parsedValues)

    if (resetOnSubmit) {
      setValues(initialState)
    }
  }

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body gap-4">
        {title && <h2 className="card-title">{title}</h2>}
        {fields.map((field) => {
          if (field.type === "select") {
            return (
              <SelectInput
                key={field.name}
                labelText={field.label}
                inputName={field.name}
                inputValue={values[field.name] as string}
                options={field.options}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
            )
          }

          if (field.type === "checkbox") {
            return (
              <Checkbox
                key={field.name}
                legendText={field.legend}
                labelText={field.label}
                inputName={field.name}
                checked={values[field.name] as boolean}
                onChange={(e) => handleChange(field.name, e.target.checked)}
              />
            )
          }

          if (field.type === "textarea") {
            return (
              <div key={field.name} className="flex flex-col gap-1">
                <label htmlFor={field.name} className="text-sm font-medium">
                  {field.label}
                </label>
                <textarea
                  id={field.name}
                  name={field.name}
                  className="textarea textarea-bordered w-full"
                  value={values[field.name] as string}
                  placeholder={field.placeholder}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  rows={4}
                />
              </div>
            )
          }

          return (
            <CustomInput
              key={field.name}
              labelText={field.label}
              inputName={field.name}
              inputType={field.type}
              inputValue={values[field.name] as string}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          )
        })}
        <div className="card-actions justify-end mt-2">
          <Button text={submitText} onClick={handleSubmit} />
        </div>
      </div>
    </div>
  )
}


// Utilisation

// <Form
//   title="Inscription"
//   submitText="S'inscrire"
//   onSubmit={(values) => console.log(values)}
//   fields={[
//     { name: "email", label: "Email", type: "email" },
//     { name: "password", label: "Mot de passe", type: "password" },
//     {
//       name: "role", label: "Rôle", type: "select",
//       options: [
//         { value: "user", label: "Utilisateur" },
//         { value: "admin", label: "Administrateur" }
//       ]
//     },
//     { name: "cgu", label: "J'accepte les CGU", type: "checkbox", legend: "Conditions" }
//   ]}
// />