import { Link, useLocation } from 'react-router-dom';

import LoadingBar from "../../../components/LoadingBar.component";


const TemplateList = ({ templates, onView, onEdit, onDelete, isLoading }) => {
    const location = useLocation();

    return (
        <>
        {isLoading && <LoadingBar color={"warning"}/>}

        <div className="table-responsive">
          <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Role</th>
                  <th scope="col">Questions</th>
                  <th scope="col">Status</th>
                  <th scope="col">Interviews</th>
                  <th scope="col" className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>                
                  {templates && templates.length > 0 ? (
                        templates.map((template) => {
                            const completedCount = template.interviews?.filter(i => i.status === "Completed").length ?? 0;
                            const notStartedCount = template.interviews?.filter(i => i.status === "Not Started").length ?? 0;
                            
                            return (
                                <tr key={template.id}>
                                    <td>
                                        <h6 className="mb-0">{template.title}</h6>
                                    </td>
                                    <td>
                                        {template.role}
                                    </td>
                                    <td className="text-center">
                                        <span className="text-warning fs-5">{template.questions?.length ?? 0}</span>
                                    </td>
                                    <td>
                                        <span className="fw-bold">{template.status}</span>
                                    </td>
                                    <td>
                                        {template.interviews?.length > 0 ? (
                                            <Link to="/admin/interviews" state={{ name: 'Back to Templates', from: location.pathname }}>
                                                <span className="text-warning" style={{ cursor: "pointer" }}>
                                                   {template.interviews.length} interviews
                                                    <i className="bi bi-box-arrow-up-right"></i>
                                                </span>
                                            </Link>
                                        ) : (
                                            <span className="text-muted">0 interviews</span>
                                        )}
                                        <div className="mt-1">
                                            <span className="me-2">
                                                <i className="bi bi-check-circle-fill text-success"></i> completed: {completedCount}
                                            </span>
                                            <span>
                                                <i className="bi bi-hourglass-split text-secondary"></i> pending: {notStartedCount}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="text-end">
                                        <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => onView(template, "view")}>
                                            View
                                        </button>
                                        <button className="btn btn-sm btn-outline-warning me-1" onClick={() => onEdit(template, "edit")}>
                                            Edit
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(template)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        !isLoading ? (
                        <tr>
                            <td colSpan="6" className="text-center text-muted">
                                No templates found.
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

export default TemplateList;