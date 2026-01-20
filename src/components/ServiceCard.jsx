import "./ServiceCard.css";

function ServiceCard({ icon, title, description}) {
    return(
        <div className="col-md-3">
            <div className="card text-center h-100 p-4">
               <i className={`bi ${icon} fs-1 text-primary mb-3`}></i>
                <h3 className="h5">{title}</h3>
                <p className="text-muted"> {description} </p>
            </div>
        </div>
    );
}

export default ServiceCard;