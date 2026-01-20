import "../styles/Home.css";
import SkillBar from "../components/SkillBar";
import aboutImg from "../assets/img/john-doe.jpg";

import { useEffect, useState } from "react";
import GithubModal from "../components/GithubModal";



function Home() {
  const [showModal, setShowModal] = useState(false);
  const [githubProfile, setGithubProfile] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/github-johndoe")
      .then(res => res.json())
      .then(data => setGithubProfile(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content text-center text-light">
            <h1>Bonjour, je suis John Doe</h1>
            <h2>Développeur Web & Web Mobile</h2>

            <button
              className="btn btn-danger"
              onClick={() => setShowModal(true)}
            >
              En savoir plus
            </button>
          </div>
        </div>
      </section>

      <section className="my-5">
        <div className="about-skills-box bg-light ">
          <div className="row">
            {/* A propos */}
            <div className="col-12 col-md-6">
              <h3>À propos</h3>
              <img src={aboutImg} alt="John Doe" className="img-fluid mb-3" />
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
                doloremque laudantium, totam rem aperiam,
                eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              </p>
            </div>
           
            {/* Compétences */}
            <div className="col-12 col-md-6">
              <h3>Mes compétences</h3>

              <SkillBar label="HTML5" value={90} color="bg-danger"/>
              <SkillBar label="CSS3" value={80} color="bg-info"/>
              <SkillBar label="JavaScript" value={70} color="bg-warning"/>
              <SkillBar label="PHP" value={60} color="bg-success"/>
              <SkillBar label="React" value={50} color="bg-primary"/>  
            </div>

          </div> 
        </div>
      </section>

      {/*Modale github*/}
      <GithubModal show={showModal} 
      onClose={() => setShowModal(false)} 
      profile={githubProfile}
      />

    </>
  );
}

export default Home;
