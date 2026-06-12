import { Header, Footer, Sidebar } from "@layout"

interface LayoutProps {
    children: React.ReactNode
    headerProps: React.ComponentProps<typeof Header>
    footerProps: React.ComponentProps<typeof Footer>
    sidebarProps?: React.ComponentProps<typeof Sidebar>
}

export const Layout = ({ children, headerProps, footerProps, sidebarProps }: LayoutProps) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header {...headerProps} />
            <div className="flex flex-1">
                {sidebarProps && <Sidebar {...sidebarProps} />}
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
            <Footer {...footerProps} />
        </div>
    )
}

// Utilisation

// Sans Sidebar
{/* <Layout headerProps={...} footerProps={...}>
  <p>Contenu de la page</p>
</Layout> */}

// Avec Sidebar
{/* <Layout headerProps={...} footerProps={...} sidebarProps={...}>
  <p>Contenu du dashboard</p>
</Layout> */}