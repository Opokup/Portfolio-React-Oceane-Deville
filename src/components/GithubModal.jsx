
function GithubModal({ show, onClose, profile }) {
  if (!show) return null;

  return (
    <div className="modal fade show d-block">
        <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content bg-dark text-light">

                {/*Header*/}
                <div className="modal-header">
                    <h5 className="modal-title">Mon profil GitHub</h5>
                    <button 
                        type="button"
                        className="btn-close btn-close-white" 
                        onClick={onClose}
                    ></button>
                </div>

                {/*Body*/}
                <div className="modal-body">
                    {!profile ? (
                    <p>Chargement...</p>
                    ) : (
                    <div className="row align-items-center">

                        <div className="col-md-4 text-center">
                            <img
                            src={profile.avatar_url}
                            alt="Avatar GitHub"
                            className="img-fluid rounded-circle"
                            />
                        </div>


                        <div className="col-md-8">
                            <p>
                            <i className="bi bi-person me-2"></i>
                            <a
                                href={profile.html_url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-decoration-none"
                            >
                                {profile.login}
                            </a>
                            </p>

                            <p>
                            <i className="bi bi-info-circle me-2"></i>
                            {profile.bio}
                            </p>

                            <p>
                                <i className="bi bi-box me-2"></i>
                                Repositories : {profile.public_repos}
                            </p>

                            <p>
                                <i className="bi bi-people me-2"></i>
                                Followers : {profile.followers}
                            </p>

                            <p>
                                <i className="bi bi-person-plus me-2"></i>
                                Following : {profile.following}
                            </p>
                        </div>
                    </div>
                    )}
                </div>


                {/*Footer*/}
                <div className="modal-footer">
                    <button 
                        type="button"
                        className="btn btn-secondary" 
                        onClick={onClose}
                    >
                        Fermer
                    </button>
                </div>

                </div>
                </div>

                {/* backdrop */}
                <div
                 className="modal-backdrop fade show" 
                 onClick={onClose}>
                </div>
        </div>
    );
}

export default GithubModal;
