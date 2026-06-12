import { useState } from "react"
import { Layout, PageWrapper } from "@layout"
import { LoginForm, RegisterForm, GlobalChat, ConversationList, PrivateChat } from "@shared"
import { Tabs } from "@ui"
import { useAuth } from "@hooks"
import { navLinks, footerLegalLinks, footerNavLinks, sidebarLinks } from "@constants"
import { useSearchParams } from "react-router-dom"

export const ChatPage = () => {
    const { user, isModerator } = useAuth()

    const [searchParams] = useSearchParams()
    const [selectedConversationId, setSelectedConversationId] = useState<number | null>(() => {
        const id = searchParams.get("conversationId")
        return id ? parseInt(id, 10) : null
    })

    return (
        <Layout
            headerProps={{
                logo: "MonApp",
                links: navLinks,
                loginContent: <LoginForm />,
                registerContent: <RegisterForm />,
            }}
            footerProps={{
                logo: "MonApp",
                description: "Une application moderne et performante.",
                legalLinks: footerLegalLinks,
                navLinks: footerNavLinks,
                copyright: "© 2026 MonApp. Tous droits réservés.",
            }}
            {...(isModerator && {
                sidebarProps: {
                    links: sidebarLinks,
                    user: {
                        name: user?.email ?? "Utilisateur",
                        role: user?.role ?? "—",
                        initials: user?.email?.slice(0, 2).toUpperCase() ?? "??",
                    },
                }

            })}
        >
            <PageWrapper>
                <h1 className="text-2xl font-bold mb-6">Messagerie</h1>
                <Tabs
                    name="chat-tabs"
                    tabs={[
                        {
                            label: "Chat global",
                            content: (
                                <div className="h-[600px]">
                                    <GlobalChat />
                                </div>
                            ),
                        },
                        {
                            label: "Conversations privées",
                            content: (
                                <div className="flex h-[600px] gap-4">
                                    <div className="w-72 shrink-0 bg-base-100 rounded-box shadow-md overflow-y-auto">
                                        <ConversationList
                                            selectedId={selectedConversationId}
                                            onSelect={setSelectedConversationId}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        {selectedConversationId ? (
                                            <PrivateChat conversationId={selectedConversationId} />
                                        ) : (
                                            <div className="flex items-center justify-center h-full bg-base-100 rounded-box shadow-md">
                                                <p className="text-base-content/50 text-sm">
                                                    Sélectionnez une conversation
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ),
                        },
                    ]}
                />
            </PageWrapper>
        </Layout>
    )
}