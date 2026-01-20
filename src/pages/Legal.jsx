import AccordionItem from "../components/AccordionItem";
import "../styles/Legal.css";

function Legal() {
    const legalSections = [
        {
            id:"editor",
            title:"Editeur du site",
            isOpen:false,
            content: (
                <ul className="legal-list">
                    <li>
                    <h3 className="legal-host-title">John Doe</h3>
                    </li>
                    <li>
                    <i className="bi bi-map"></i>
                    Av. Gustave Eiffel
                    </li>
                    <li>
                    <i className="bi bi-geo-alt"></i>
                    75007 Paris, France
                    </li>
                    <li>
                    <i className="bi bi-phone"></i>
                    10 20 30 40 50
                    </li>
                    <li>
                    <i className="bi bi-envelope-at"></i>
                    john.doe@gmail.com
                    </li>
                </ul>
            )
        },
        {
            id:"host",
            title:"Hébergeur",
            isOpen:false,
            content: (
                <div className="legal-block">
                  <h3 className="legal-host-title">alwaysdata</h3><br />
                    <div className="legal-text">
                        91 rue du Faubourg Saint-Honoré, 75008 Paris
                    </div>
                    <div className="legal-link">
                        <i className="bi bi-globe"></i> 
                        <a
                            href="https://www.alwaysdata.com"
                            target="_blank"
                            rel="noreferrer"
                        >
                            
                            www.alwaysdata.com
                        </a>
                    </div>
                </div>
            )
        },
        {
            id:"credits",
            title:"Crédits",
            isOpen:false,
            content: (
                <div className="legal-block">
                    <h3 className="legal-host-title">Crédits</h3>
                   <div className="legal-text">
                     Ce site a été réalisé par John Doe, étudiant au{" "}
                        <a
                        href="https://www.centre-europeen-formation.fr/"
                        target="_blank"
                        rel="noreferrer"
                        >
                        Centre Européen de formation
                        </a>.
                    </div>
                    <div className="legal-text fst-italic">
                        Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site{" "}
                        <a href="https://pixabay.com" target="_blank" rel="noreferrer">
                        Pixabay
                        </a>
                    </div>
                    <div className="legal-text fst-italic">
                        La favicon de ce site a été fournie par :{" "}
                        <a href="https://www.flaticon.com" target="_blank" rel="noreferrer">
                        John doe Icons erstellt von Freepik - Flaticon
                        </a>
                    </div>
                </div>
            )
        }
    ];

    return (
        <section className="container py-5 legal-page">
            <h1 className="text-center mb-3">Mentions légales</h1>
            <div className="legal-divider bg-primary mx-auto "></div>

            <div className="accordion legal-accordion mx-auto ">
                {legalSections.map((section) => (
                <AccordionItem
                    key={section.id}
                    id={section.id}
                    title={section.title}
                    isOpen={section.isOpen}
                >
                    {section.content}
                </AccordionItem>
                ))}
            </div>
        </section>
    );
}

export default Legal;