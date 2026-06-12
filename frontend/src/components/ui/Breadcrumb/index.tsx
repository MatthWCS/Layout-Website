import { Link } from "react-router-dom"

interface BreadcrumbItem {
    label: string
    path?: string
}

interface BreadcrumbProps {
    items: BreadcrumbItem[]
}

export const Breadcrumb = ({ items }: BreadcrumbProps) => {
    return (
        <div className="breadcrumbs text-sm">
            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                        {item.path ? (
                            <Link to={item.path}>{item.label}</Link>
                        ) : (
                            <span>{item.label}</span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}

// Utilisation

{/* <Breadcrumb items={[
  { label: "Accueil", path: "/" },
  { label: "Produits", path: "/produits" },
  { label: "Chaussures" } // pas de path = page active
]} /> */}