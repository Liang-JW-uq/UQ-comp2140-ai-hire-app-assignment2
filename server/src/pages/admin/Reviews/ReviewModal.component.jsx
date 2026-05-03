import React, { useState } from "react";
import ReviewQuestionList from "./ReviewQuestionList.component";

const ReviewModal = ({ interview, onClose }) => {
    const [activeTab, setActiveTab] = useState("applicant");

    const {
      title,
      role,
      description,
      status,
      score = 0,
      sentiment,
      summary,
      answeredQuestions = [],
      applicant,
    } = interview;

    return (
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-xxl" role="document">
                <div className="modal-content">
                    {/* Header */}
                    <div className="modal-header text-body-emphasis py-2">
                        <h6 className="modal-title m-0 text-success">
                          <i className="bi bi-journal-text me-2"></i>
                          Reviews
                        </h6>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose} />
                    </div>

                    <div className="modal-body py-3">
                        <div className="row g-3">
                            {/* ---------- Left Panel ---------- */}
                            <div className="col-md-4 border-end">
                                <div className="p-2 rounded h-100 small">
                                    <h6 className="fw-semibold text-primary small mb-2">
                                        <i className="bi bi-clipboard-data me-1"></i> Interview
                                    </h6>

                                    <p className="mb-1">
                                      <strong>Title:</strong> {title}
                                    </p>
                                    <p className="mb-1">
                                      <strong>Role:</strong> {role}
                                    </p>
                                    <p className="mb-1">
                                      <strong>Description:</strong> {description}
                                    </p>
                                    <p className="mb-5">
                                        <strong>Status:</strong>{" "}
                                        <span className={status === "completed" ? "text-success" : "text-secondary"}>
                                            {status}
                                        </span>
                                    </p>

                                    {/* Overall score / Sentiment score */}
                                    <div className="row text-center my-3">
                                        {/* Overall Score */}
                                        <div className="col-6">
                                            <h6 className="fw-semibold small mb-2">Overall</h6>
                                            <div className="mx-auto border rounded d-flex align-items-center justify-content-center" style={{ width: "75px", height: "75px" }}>
                                                <span className="fw-semibold fs-6 text-body-emphasis">
                                                    {interview.overallScore ?? 0}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Sentiment Score */}
                                        <div className="col-6">
                                            <h6 className="fw-semibold small mb-2">Sentiment</h6>
                                            <div className="mx-auto border rounded d-flex align-items-center justify-content-center" style={{ width: "75px", height: "75px" }}>
                                                <span className="fw-semibold fs-6 text-body-emphasis">
                                                    {interview.sentimentScore ?? 0}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mb-3 mt-5">
                                      <strong>Sentiment:</strong><br />
                                      <span className="text-body-secondary">{sentiment || "No summary available"}</span>
                                    </p>
                                    <p className="mb-0">
                                        <strong>Summary:</strong><br />
                                        <span className="text-body-secondary">{summary || "No summary available"}</span>
                                    </p>
                                </div>
                            </div>
                            {/* ---------- Right Panel ---------- */}

                            {/* // ----- tab header */}
                            <div className="col-md-8 small">
                                <ul className="nav nav-tabs mb-2">
                                    <li className="nav-item">
                                        <button className={`nav-link py-1 ${activeTab === "applicant" ? "active" : ""}`} onClick={() => setActiveTab("applicant")}>
                                            <i className="bi bi-person-circle me-1"></i>
                                            Applicant
                                        </button>
                                    </li>
                                    <li className="nav-item">
                                        <button className={`nav-link py-1 ${activeTab === "questions" ? "active" : ""}`} onClick={() => setActiveTab("questions")}>
                                            <i className="bi bi-question-circle me-1"></i>
                                            Questions ({answeredQuestions.length})
                                        </button>
                                    </li>
                                </ul>

                                <div className="tab-content">
                                  {/* Applicant Details */}
                                  {activeTab === "applicant" && (
                                      <div className="tab-pane show active">
                                          <div className="p-2 rounded">
                                              <p className="mb-1">
                                                <strong>Name:</strong> {applicant.firstName}{" "}
                                                {applicant.surName}
                                              </p>
                                              <p className="mb-1">
                                                <strong>Email:</strong> {applicant.email}
                                              </p>
                                              <p className="mb-0">
                                                <strong>Phone:</strong>{" "}
                                                {applicant.phoneNo || "N/A"}
                                              </p>
                                          </div>
                                      </div>
                                  )}

                                  {/* interview Questions - make scrollable */}
                                  {activeTab === "questions" && (
                                      <div className="tab-pane show active">
                                          <div className="p-2 rounded overflow-auto" style={{ maxHeight: "65vh" }}>
                                              <ReviewQuestionList answeredQuestions={answeredQuestions} />
                                          </div>
                                      </div>
                                  )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="modal-footer py-2">
                        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onClose}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
      
export default ReviewModal;