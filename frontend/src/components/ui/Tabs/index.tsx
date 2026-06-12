import React from "react"

interface Tab {
    label: string
    content: React.ReactNode
}

interface TabsProps {
    tabs: Tab[]
    name: string
}

export const Tabs = ({ tabs, name }: TabsProps) => {
    return (
        <div className="tabs tabs-lift">
            {tabs.map((tab, index) => (
                <React.Fragment key={index}>
                    <input
                        type="radio"
                        name={name}
                        className="tab"
                        aria-label={tab.label}
                        defaultChecked={index === 0}
                    />
                    <div key={`content-${index}`} className="tab-content bg-base-100 border-base-300 p-6">
                        {tab.content}
                    </div>
                </React.Fragment>
            ))}
        </div>
    )
}

// Utilisation

{/* <Tabs name="mon-groupe" tabs={[
  { label: "Profil", content: <p>Contenu profil</p> },
  { label: "Commandes", content: <p>Contenu commandes</p> },
  { label: "Paramètres", content: <p>Contenu paramètres</p> }
]} /> */}