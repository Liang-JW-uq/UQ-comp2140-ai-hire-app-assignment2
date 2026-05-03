import LoadingBar from "../../../components/LoadingBar.component";
import { Link, useLocation } from "react-router-dom"; 

const ApplicantList = ({ applicants, onView, onEdit, onDelete, isLoading }) => {
    const location = useLocation();

    return (
        <>
            {/* Top bar with add button
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4>Applicants</h4>
                <button className="btn btn-success" onClick={onAdd}>
                    + Applicant
                </button>
            </div> */}

            {isLoading && <LoadingBar color={"info"}/>}
            
            {/* Table */}
            <div className="table-responsive">
                  <table className="table table-hover">
                    <thead className="table-light">
                        <tr>
                            <th>Email</th>
                            <th>Title</th>
                            <th>FirstName</th>
                            <th>Surname</th>
                            <th>Phone No</th>
                            <th>Interviews</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applicants && applicants.length > 0 ? (
                            applicants.map((applicant) => (
                                <tr key={applicant.id}>

                                    <td>
                                        <h6 className="mb-0">{applicant.email}</h6>
                                    </td>
                                    <td>{applicant.title}</td>
                                    <td>{applicant.firstName}</td>
                                    <td>{applicant.surName}</td>
                                    <td>{applicant.phoneNo}</td>
                                    <td>
                                        {applicant.interview?.status ? (
                                            // --- passing the current route back-to link for next path
                                                <Link to="/admin/interviews" state={{ name: 'Back to Applicants', from: location.pathname }}>
                                                <span className="text-info">
                                                    {applicant.interview.status}
                                                    <i className="bi bi-box-arrow-up-right"></i>
                                                </span>
                                            </Link>
                                        ) : "None"}
                                    </td>
                                    <td className="text-end">
                                        <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => onView(applicant, "view")} text="view">
                                            View
                                        </button>
                                        <button className="btn btn-sm btn-outline-info me-1" onClick={() => onEdit(applicant, "edit")}>
                                            Edit
                                        </button>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(applicant.id)}>
                                            Delete
                                        </button>

                                    </td>
                                </tr>
                            ))
                        ) : (
                            !isLoading ? (
                                <tr>
                                    <td colSpan="6" className="text-center text-muted">
                                        No applicants found.
                                    </td>
                                </tr>
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center text-muted">
                                        Loading.....
                                    </td>
                                </tr>                                
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default ApplicantList;