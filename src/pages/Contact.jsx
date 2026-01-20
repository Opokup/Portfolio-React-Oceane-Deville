import "../styles/Contact.css";


function Contact() {
  return (
    <section className="contact-page py-5">
      <div className="container">
        <h1 className="contact-title">Contact</h1>
            <p className="contact-subtitle">
            Pour me contacter en vue d'un entretien ou d'une future collaboration,
            merci de remplir le formulaire de contact.
            </p>
        <span className="contact-divider bg-primary "></span>

        <div className="contact-box shadow-sm p-4">
          <div className="row">

            {/*Formulaire*/}
            <div className="col-md-6">
              <h2 className="section-title">Formulaire de contact</h2>

              <form>
                <input className="form-control mb-3" type="text" placeholder="Votre nom" />
                <input className="form-control mb-3" type="email" placeholder="Votre adresse email" />
                <input className="form-control mb-3" type="tel" placeholder="Votre numéro de téléphone" />
                <input className="form-control mb-3" type="text" placeholder="Sujet" />
                <textarea className="form-control mb-3" rows="5" placeholder="Votre message"></textarea>
                <div className="text-center">
                <button className="btn btn-primary">Envoyer</button>
                </div>
              </form>
            </div>

            {/*Coordonnées*/}
            <div className="col-md-6">
              <h2 className="section-title">Mes coordonnées</h2>

              <ul className="contact-infos-list">
                <li className="contact-name">
                  <strong>John Doe</strong>
                </li>

                <li>
                  <i className="bi bi-geo-alt"></i>
                  Av. Gustave Eiffel<br />
                  75007 Paris, France
                </li>

                <li>
                  <i className="bi bi-phone"></i>
                  10 20 30 40 50
                </li>

                <li>
                  <i className="bi bi-envelope"></i>
                  john.doe@gmail.com
                </li>
              </ul>

              <iframe
                className="map"
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d167928.14423880307!2d2.206683065820326!3d48.879616463850795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1768674619076!5m2!1sfr!2sfr"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
