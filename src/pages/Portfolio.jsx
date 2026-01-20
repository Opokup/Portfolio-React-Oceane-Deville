import PortfolioCard from "../components/PortfolioCard";
import bannerImg from "../assets/img/banner-portfolio.jpg";
import "../styles/Portfolio.css";

import freshFood from "../assets/img/fresh-food.jpg";
import akira from "../assets/img/akira.jpg";
import bienEtre from "../assets/img/bien-etre.jpg";
import seo from "../assets/img/seo.jpg";
import api from "../assets/img/api.jpg";
import maquette from "../assets/img/maquette.jpg";



function Portfolio() {
  const projects = [
    {
      title: "Fresh Food",
      subtitle: "Site de vente de produits frais en ligne",
      image: freshFood,
      footerText: "Site réalisé avec PHP et MySQL",
    },
    {
      title: "Restaurant Akira",
      subtitle: "Site pour réservation et menu",
      image: akira,
      footerText: "Site réalisé avec WordPress",
    },
    {
      title: "Espace bien-être",
      subtitle: "Site pour prise de rendez-vous",
      image: bienEtre,
      footerText: "Site réalisé avec Laravel",
    },
    {
      title: "SEO",
      subtitle: "Amélioration du référencement d'un site e-commerce",
      image: seo,
      footerText: "Utilisation des outils SEO",
    },
    {
      title: "Création d'une API",
      subtitle: "Création d'une API REST publique",
      image: api,
      footerText: "PHP / Symfony",
    },
    {
      title: "Maquette d'un site web",
      subtitle: "Création du prototype d'un site",
      image: maquette,
      footerText: "Réalisé avec Figma",
    },
  ];

  return (
    <>
      {/* Bannière */}
      <section
        className="portfolio-hero"
        style={{ backgroundImage: `url(${bannerImg})` }}
      ></section>

      {/* Contenu */}
      <section className="container portfolio-container py-5">
        <h1 className="text-center mb-3">Portfolio</h1>

        <div className="text-center text-muted mb-3">
          Voici quelques-unes de mes réalisations.
        </div>

        <div className="portfolio-divider bg-primary mx-auto mb-5"></div>

        {/* Cards */}
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <PortfolioCard {...project} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Portfolio;
