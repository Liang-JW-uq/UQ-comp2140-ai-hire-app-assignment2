
function QuestionaireThankyou() {
    return (
        <div className="min-vh-100 py-4">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <div className="card shadow-sm border-success">
                            <div className="card-body p-5 text-center">
                                <div className="text-center mb-4">
                                    <i className="bi bi-check-circle-fill h1 text-primary"></i>
                                </div>
                                <h2 className="card-title h3 fw-bold">
                                    Thank You for Completing the Interview!
                                </h2>
                                <p className="text-muted mb-4">
                                    Your responses have been successfully recorded.
                                    <br />
                                    Our team will review your interview and get back to you soon.
                                    <br />
                                    You may now close this window.
                                </p>
                                {/* <div className="text-start px-md-5">
                                    <hr />
                                    <p className="small text-muted mb-1">
                                        Interview completed for: <strong>{interview?.applicantName || 'N/A'}</strong>
                                    </p>
                                    <p className="small text-muted mb-0">
                                        Interview: <strong>{interview?.title || 'N/A'}</strong>
                                    </p>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuestionaireThankyou;