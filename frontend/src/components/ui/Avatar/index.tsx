type AvatarSize = "xs" | "sm" | "md" | "lg"
type AvatarStatus = "online" | "offline"

interface AvatarProps {
    src?: string
    alt?: string
    initials?: string
    size?: AvatarSize
    status?: AvatarStatus
}

const sizeMap = {
    xs: "w-8",
    sm: "w-12",
    md: "w-16",
    lg: "w-24"
}

export const Avatar = ({ src, alt, initials, size = "md", status }: AvatarProps) => {
    return (
        <div className={`avatar ${status ? `avatar-${status}` : ""}`}>
            <div className={`${sizeMap[size]} rounded-full`}>
                {src ? (
                    <img src={src} alt={alt ?? initials ?? "avatar"} />
                ) : (
                    <div className="bg-neutral text-neutral-content w-full h-full flex items-center justify-center rounded-full">
                        <span>{initials}</span>
                    </div>
                )}
            </div>
        </div>
    )
}