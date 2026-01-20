import "./PortfolioCard.css";

function PortfolioCard({ title, subtitle, image, footerText }) {
    return (
        
        <div className="card portfolio-card h-100">
            <img src={image} className="card-img-top portfolio-img" alt={title}/>

            <div className="card-body text-center p-3">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{subtitle}</p>

                <a href="#" className="btn btn-primary btn-sm">
                    Voir le site
                </a>
            </div>

             <div className="card-footer text-center text-muted small">
                {footerText}
            </div>
         </div>
    );
}

export default PortfolioCard;