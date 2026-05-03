
function IntervieweeInvalid() {
    return (
        <div className="min-vh-100 p-4">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <div className="card shadow-sm border-danger">
                            <div className="card-body p-5 text-center">
                                <div className="text-center mb-4">
                                    <i className="bi bi-exclamation-circle h1 text-danger"></i>
                                </div>
                                <h3 className="card-title h3 fw-bold">
                                    Invalid Interview Code
                                </h3>
                                <p className="text-muted mb-4">
                                    The interview code you entered is not valid
                                    <br />
                                    Please check the link and try again
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IntervieweeInvalid;