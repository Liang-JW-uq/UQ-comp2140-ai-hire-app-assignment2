import { Link, useLocation } from 'react-router-dom';

import LoadingBar from "./../../../components/LoadingBar.component";
import ProgressBar from "./../../../components/ProgressBar.component"

const ReviewList = ({ interviews, isLoading, onView }) => {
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

    return (
        <>
          {isLoading && <LoadingBar color={"success"} />}

          <div className="table-responsive">
              <table className="table table-hover align-middle">
                  <thead className="table-light">
                      <tr>
                          <th>Title</th>
                          <th>Role</th>
                          <th>Score</th>
                          <th>Sentiment</th>
                          {/* <th>Status</th> */}
                          <th className="text-center">Actions</th>
                      </tr>
                  </thead>
                  <tbody>
                      {interviews && interviews.length > 0 ? (
                          interviews.map((interview) => [
                              <tr key={interview.id}>
                                  <td>
                                      <div>
                                        <div className="fw-medium">{interview.title}</div>
                                        {/* {interview.description && (
                                          <small className="text-muted">{interview.description}</small>
                                        )} */}
                                      </div>
                                        {interview.applicant && (
                                            // <small className="text-muted">
                                            //     {interview.applicant.firstName} {interview.applicant.surName} (
                                            //     {interview.applicant.email})
                                            // </small>
                                            <Link to="/admin/applicants" state={{ name: 'Back to Reviews', from: location.pathname }}>
                                                <span className="text-success" style={{ cursor: "pointer" }}>
                                                    {interview.applicant.firstName} {interview.applicant.surName} ({interview.applicant.email})
                                                    <i className="bi bi-box-arrow-up-right"></i>
                                                </span>
                                            </Link>                                            
                                        )}
                                  </td>
                                  <td>{interview.role}</td>
                                  <td>
                                      <ProgressBar pcnt={interview.overallScore} color="bg-success" />
                                  </td>
                                  <td>
                                      <ProgressBar pcnt={interview.sentimentScore} color="bg-success" />
                                  </td>
                                  {/* <td>
                                      {interview.status === "Completed" ? (
                                          <span className="text-success">
                                              Completed
                                              <i className="bi bi-check-circle-fill text-success"></i>
                                          </span>
                                      ) : (
                                          <span className="text-secondary">Not Started</span>
                                      )}
                                  </td> */
                                  }
                                  {/* <td>
                                    <i className="bi bi-question-circle text-primary me-1"></i>
                                    <span className="text-primary">
                                        {interview.answeredQuestions?.length || 0} Question
                                        {(interview.answeredQuestions?.length || 0) !== 1 ? "s" : ""}
                                    </span>
                                  </td> */}
                                  <td className="text-center">
                                      <button className="btn btn-sm btn-success" title="View" onClick={() => onView(interview, "view")}>
                                          <i className="bi bi-zoom-in"></i>
                                      </button>
                                  </td>
                              </tr>,
                          ])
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

export default ReviewList;
