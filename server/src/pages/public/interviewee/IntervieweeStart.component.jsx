function IntervieweeStart({ interview, onStartInterview }) {
    return (
        <div className="mx-auto w-75">
            <div className="card shadow-sm border border-secondary">
                <div className="card-body p-5">
                    <h2 className="card-title h3 fw-semibold mb-4">
                        Welcome to Your Interview
                    </h2>

                    <div className="mb-4 text-start">
                        <h3 className="fs-4 mb-2">Applicant Details:</h3>
                        <p className="mb-1">
                            <span className="text-muted">Name : </span> 
                            <span className="fw-bold">{interview.applicant?.firstName} {interview.applicant?.surName}</span>
                        </p>
                        <p className="mb-4">
                            <span className="text-muted">Email : </span> 
                            <span className="fw-bold">{interview.applicant?.email}</span>
                        </p>
                    </div>

                    <div className="mb-4 text-start">
                        <h3 className="fs-4 mb-2 text-">Interview:</h3>
                        <p className="mb-1">
                            <span className="text-muted">Title : </span> 
                            <span className="fw-bold">{interview?.title}</span>
                        </p>
                        <p className="mb-1">
                            <span className="text-muted">Role : </span> 
                            <span className="fw-bold">{interview?.role}</span>
                        </p>
                        <p className="mb-1">
                            <span className="text-muted">Description : </span> 
                            <span className="fw-bold">{interview?.description}</span>
                        </p>                    
                    </div>

                    <button className="btn btn-primary btn-lg mt-3" onClick={onStartInterview}>
                        Start Interview
                    </button>
                </div>
            </div>
        </div>
    );
}

export default IntervieweeStart;
