import { useState } from "react"
import { Link } from "react-router-dom"
import { Avatar } from "@ui"

interface SidebarLink {
    label: string
    path: string
    icon: string
}

interface SidebarUser {
    name: string
    role: string
    avatar?: string
    initials?: string
}

interface SidebarProps {
    links: SidebarLink[]
    user: SidebarUser
}

export const Sidebar = ({ links, user }: SidebarProps) => {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <aside className={`flex flex-col justify-between bg-base-200 h-screen transition-all duration-300 ${collapsed ? "w-16" : "w-64"}`}>
            {/* Toggle */}
            <div className="flex justify-end p-2">
                <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    {collapsed ? "→" : "←"}
                </button>
            </div>

            {/* Liens */}
            <nav className="flex-1">
                <ul className="menu gap-1 p-2">
                    {links.map((link, index) => (
                        <li key={index}>
                            <Link to={link.path} className="flex items-center gap-3">
                                <span className="text-xl">{link.icon}</span>
                                {!collapsed && <span>{link.label}</span>}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* User */}
            <div className={`flex items-center gap-3 p-4 border-t border-base-300 ${collapsed ? "justify-center" : ""}`}>
                <Avatar
                    src={user.avatar}
                    initials={user.initials}
                    size="sm"
                />
                {!collapsed && (
                    <div className="flex flex-col overflow-hidden">
                        <span className="font-semibold text-sm truncate">{user.name}</span>
                        <span className="text-xs text-base-content/60 truncate">{user.role}</span>
                    </div>
                )}
            </div>
        </aside>
    )
}

// Utilisation

{/* <Sidebar
  links={[
    { label: "Tableau de bord", path: "/dashboard", icon: "🏠" },
    { label: "Profil", path: "/profil", icon: "👤" },
    { label: "Paramètres", path: "/settings", icon: "⚙️" },
  ]}
  user={{
    name: "John Doe",
    role: "Administrateur",
    initials: "JD"
  }}
/> */}