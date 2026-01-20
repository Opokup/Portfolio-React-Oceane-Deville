
function SkillBar({ label,value, color }) {
    const skill = label.trim().toLowerCase();
    
    const getColorClass = () => {
        switch (skill) {
            case "html5":
                return "skill-html";
             case "css3":
                return "skill-css";
            case "javascript":
                return "skill-js";
            case "php":
                return "skill-php";
            case "react":
                return "skill-react";    
            default:
                return "skill-default";
        }
        
    }
    return(
    <div className="mb-3">
        <div className="d-flex justify-content-between">
            <span>{label}</span>
            <strong>{value}%</strong>
        </div>

        <div className="progress">
            <div
            className={`progress-bar ${color}`}
            role="progressbar"
            style={{ width: `${value}%` }}
            aria-valuenow={value}
            aria-valuemin="0"
            aria-valuemax="100"
            ></div>
        </div>
    </div>
    );
}
export default SkillBar;