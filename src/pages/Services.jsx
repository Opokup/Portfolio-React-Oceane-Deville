import bannerImg from "../assets/img/banner-portfolio.jpg";
import ServiceCard from "../components/ServiceCard"
import "../styles/Services.css"

function Services() {

    const services =[
        {
            icon: "bi-brush",
            title: "UX Design",
            description: "Conception d'interfaces centrées utilisateur, pensées pour être claires, intuitives et agréables." ,

        },
        {
            icon: "bi-code-slash",
            title: "Developpement Web",
            description: "Création de sites web modernes avec HTML, CSS, Javascript, React et Bootstrap.",

        },
        {
            icon: "bi-search",
            title: "Référencement",
            description: "Optimisation SEO pour améliorer la visibilité et le positionnement sur les moteurs de recherche.",

        },
    ];

    return (
        <>
            {/* Bannière */}
            <section 
            className="services-hero"
            style={{ backgroundImage: `url(${bannerImg})` }}
            ></section>

            {/* Contenu */}
            <section className="services-page py-5">
                <div className="container">   
                    <h1 className="text-center mb-3">Mon offre de services</h1>
                    <div className="text-center text-muted mb-3">
                        Voici les prestations sur lesquelles je peux intervenir:
                    </div>

                    <div className="services-divider bg-primary mx-auto"></div>

                    {/* Cards */}
                    <div className="row justify-content-center g-3">
                        {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            icon={service.icon}
                            title={service.title}
                            description={service.description}
                        
                        />
                        ))}
                        
                    </div>
                </div>    
            </section>
       </> 
    );
}

export default Services;