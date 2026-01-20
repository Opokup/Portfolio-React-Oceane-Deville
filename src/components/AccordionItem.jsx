

function AccordionItem({ id, title, isOpen= false, children }) {
    return(
        <div className="accordion-item">
            <h2 className="accordion-header">
                <button
                    className={`accordion-button ${!isOpen ? "collapsed" : ""}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${id}`}
                    >
                    {title}
                </button>
            </h2>

            <div 
                id={id}
                className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
            >
            <div className="accordion-body">
                {children}
            </div>    
            </div>
        </div>
    );
}

export default AccordionItem;