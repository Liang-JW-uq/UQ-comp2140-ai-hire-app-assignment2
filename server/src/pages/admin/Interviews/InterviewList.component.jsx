import { Link, useLocation } from 'react-router-dom';
import LoadingBar from "../../../components/LoadingBar.component";

const InterviewList = ({ interviews, isLoading, onView, onDelete }) => {
    const location = useLocation();

    // if (!interviews || interviews.length === 0) {
    //     return (
    //         <div className="text-center py-4">
    //             <div className="text-muted">
    //                 <p className="mb-1">No interviews found</p>
    //                 <small>Click "Add Interview" to create your first interview</small>
    //             </div>
    //         </div>
    //     );
    // }


    // for copy paste of interview id link
    // REF: https://www.freecodecamp.org/news/copy-text-to-clipboard-javascript/
    const handleCopy = (interviewId) => {
        // get base url from .emv
        const baseUrl = import.meta.env.VITE_BASE_URL ;
        const urlToCopy = `${baseUrl}/interviewee/${interviewId}`;

        // Perform the copy action
        navigator.clipboard.writeText(urlToCopy)
            .then(() => {
                alert('copied')
            })
            .catch(err => {
                console.error('Failed to copy URL: ', err);
            });
    };

    return (
        <>
            {isLoading && <LoadingBar color={"primary"}/>}

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Title / Applicant</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Code</th>
                            <th>Questions</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {interviews && interviews.length > 0 ? (
                            interviews.map((interview) => 
                                <tr key={interview.id}>
                                    <td>
                                        <div className="fs-6">{interview.title}</div>
                                        {interview.applicant && (
                                            // <small className="text-muted">
                                            //     {interview.applicant.firstName} {interview.applicant.surName} (
                                            //     {interview.applicant.email})
                                            // </small>
                                            <Link to="/admin/applicants" state={{ name: 'Back to Interviews', from: location.pathname }}>
                                                <span className="text-primary" style={{ cursor: "pointer" }}>
                                                    {interview.applicant.firstName} {interview.applicant.surName} ({interview.applicant.email})
                                                    <i className="bi bi-box-arrow-up-right"></i>
                                                </span>
                                            </Link>                                            
                                        )}
                                    </td>
                                    <td>{interview.role}</td>
                                    <td>
                                        {interview.status === "Completed" ? (
                                            <div>
                                            <Link to="/admin/reviews" state={{ name: 'Back to Interviews', from: location.pathname }}>
                                                <span className="text-primary" style={{ cursor: "pointer" }}>
                                                    Reviews
                                                    <i className="bi bi-box-arrow-up-right"></i>
                                                </span>
                                            </Link>
                                            <p>
                                                <span className="me-2 text-success">
                                                    Completed
                                                    <i className="bi bi-check-circle-fill text-success"></i>
                                                </span>                                                
                                            </p>
                                            </div>
                                        ) : (
                                            <span className="text-secondary">Not Started</span>
                                        )}
                                    </td>
                                    <td>
                                        {interview.id}
                                    </td>
                                    <td className="text-center">
                                        <span className="text-primary fs-6">
                                            <span className="text-primary fs-5">{interview.answeredQuestions?.length || 0}</span>
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn btn-sm btn-outline-secondary me-1" title="View" onClick={() => onView(interview, "view")}>
                                            View
                                        </button>
                                        <button className="btn btn-sm btn-outline-primary me-1" title="Copy Interview Link" onClick={() => handleCopy(interview.id)}>
                                            Link
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger" title="Copy Interview Link" onClick={() => onDelete(interview.id)}>
                                            Delete
                                        </button>                                        
                                    </td>
                                </tr>
                            )
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center text-muted">
                                    No interviews found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default InterviewList;
