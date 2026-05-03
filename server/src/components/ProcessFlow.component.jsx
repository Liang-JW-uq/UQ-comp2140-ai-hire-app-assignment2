import React, { useState } from "react";
import { Link } from "react-router-dom";

const stepLinks = {
    1: { url: "/admin/templates", label: "Templates", color: "warning" },
    2: { url: "/admin/applicants", label: "Applicants", color: "info" },
    3: { url: "/admin/interviews", label: "Interviews", color: "primary" },
    4: { url: "/admin/reviews", label: "Reviews", color: "success" },
};

const ProcessFlow = () => {
    const [activeStep, setActiveStep] = useState(1);

    return (
        <div className="card shadow-sm border">
            <div className="card-header">
                <h5 className="card-title">Your Hiring Process</h5>
            </div>
            <div className="card-body">
                <div className="col-12 mt-3">
                    <div className="mb-4 d-flex flex-wrap justify-content-center align-items-center">
                        <span className="mx-2 align-middle">
                            <button className="btn btn-warning" onClick={() => setActiveStep(1)}>
                                Create Template
                            </button>
                            <span className="mx-2 fs-3 align-middle">→</span>
                        </span>
                        <span className="mx-2 align-middle">
                            <button className="btn btn-info" onClick={() => setActiveStep(2)}>
                                Create Applicants
                            </button>
                            <span className="mx-2 fs-3 align-middle">→</span>
                        </span>
                        <span className="mx-2 align-middle">
                            <button className="btn btn-primary" onClick={() => setActiveStep(3)}>
                                Create Interview
                            </button>
                            <span className="mx-2 fs-3 align-middle">→</span>
                        </span>
                        <span className="mx-2 align-middle">
                            <button className="btn btn-success" onClick={() => setActiveStep(4)}>
                                Review Interview
                            </button>
                        </span>
                    </div>

                    {/* short description of features of each step */}
                    <div>
                        {activeStep === 1 && (
                            <div>
                                <h4 className="text-warning">Create Template</h4>
                                <p>Use templates to create custom interview templates.</p>
                            </div>
                        )}
                        {activeStep === 2 && (
                            <div>
                                <h4 className="text-info">Create Applicants</h4>
                                <p>Add new applicants and manage their details.</p>
                            </div>
                        )}
                        {activeStep === 3 && (
                            <div>
                                <h4 className="text-primary">Schedule Interview</h4>
                                <p>Schedule interviews and send reminders.</p>
                            </div>
                        )}
                        {activeStep === 4 && (
                            <div>
                                <h4 className="text-success">Review Results</h4>
                                <p>Review and evaluate interview results.</p>
                            </div>
                        )}
                    </div>

                    {/* Bottom-right navigation button for current step only */}
                    <div className="d-flex justify-content-end mt-3">
                        {stepLinks[activeStep] && (
                            <Link
                                to={stepLinks[activeStep].url}
                                className={`btn btn-outline-${stepLinks[activeStep].color} btn-sm`}
                            >
                                {stepLinks[activeStep].label} {" >> "}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProcessFlow;
