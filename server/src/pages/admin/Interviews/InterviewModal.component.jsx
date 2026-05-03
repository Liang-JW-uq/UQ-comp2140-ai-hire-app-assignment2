import React, { useState, useEffect } from "react";
import LoadingBar from './../../../components/LoadingBar.component';
import InterviewQuestionsList from './InterviewQuestionList.component';


const InterviewModal = ({ interview, applicants, templates, mode, onClose, onSave, isSaving }) => {
    debugger;
    const [formData, setFormData] = useState(interview);
    const [activeTab, setActiveTab] = useState("details");

    // useEffect(() => {
    //     if (mode === "add") {
    //         setFormData(newInterview);
    //     } else {
    //         // For both "edit" and "view" modes
    //         setFormData({
    //             ...newInterview,
    //             ...interview,
    //             answeredQuestions: interview?.answeredQuestions || []
    //         });
    //     }
    // }, [interview, mode]);
    useEffect(() => {
        setFormData(interview || {});
    }, [interview?.id, mode]);    


    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    }
    const handleApplicantChange = (applicantId) => {
        console.log("Applicant selected:", applicantId);
        setFormData((prev) => ({ ...prev, applicantId }));
        
        // Optional: Auto-fill some fields based on applicant
        // const selectedApplicant = applicants.find(a => a.id === applicantId);
        // if (selectedApplicant) {
        //     // You could auto-populate some interview fields here
        // }
    };
    const handleTemplateChange = (templateId) => {
        console.log("Template selected:", templateId);
        
        setFormData((prev) => {
            const updated = { ...prev, templateId };
            
            if (templateId) {
                const selectedTemplate = templates.find(t => t.id === templateId);
                if (selectedTemplate && selectedTemplate.questions) {
                    debugger;
                    updated.answeredQuestions = selectedTemplate.questions.map(question => ({
                        question: question.question,
                        difficulty: question.difficulty,

                        // candidateAnswer: "",
                        // modelAnswer: "",
                        // feedback: "",
                        // score: 0
                    }));
                    updated.role = selectedTemplate.role;
                    updated.title = selectedTemplate.title;
                    updated.description = selectedTemplate.description;

                    

                    // Also update role and title from template if empty
                    // if (!updated.role) updated.role = selectedTemplate.role;
                    // if (!updated.title) updated.title = selectedTemplate.title;
                }
            } 
            else {
                updated.answeredQuestions = [];
            }
            
            return updated;
        });
    };

    const handleSave = async () => {
        await onSave(formData, mode);
        onClose();
    };

    const isReadOnly = mode == "view";
    // to check for all require fields in form
    const isInvalid = (field) => !formData[field] || formData[field] === "";
    const isFormValid =
        formData.applicantId &&
        formData.templateId &&
        formData.answeredQuestions &&
        formData.answeredQuestions.length > 0;

    return (
        <div className="modal show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title text-primary">
                            {mode === "view" && "View Interview"}
                            {mode === "edit" && "Edit Interview"}
                            {mode === "add" && "Add New Interview"}
                        </h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>

                    <div className="modal-body">
                        {/* Tabs Navigation */}
                        <ul className="nav nav-tabs mb-3" role="tablist">
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" type="button" onClick={() => setActiveTab("details")} role="tab">
                                    Interview Details
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" type="button" onClick={() => setActiveTab("questions")} role="tab">
                                    Questions ({formData.answeredQuestions.length})
                                </button>
                            </li>
                        </ul>

                        {/* Tab Content */}
                        <div className="tab-content">
                            {/* Details Tab */}
                            {activeTab === "details" && (
                                <div className="tab-pane show active">
                                    <form>
                                        {/* interview ID - just a firebase documenet auto key */}
                                        <div className="form-floating mb-3">
                                            <input id="id" type="text" className="form-control" value={formData.id} readOnly placeholder="Interview ID" />
                                            <label htmlFor="id">Interview ID</label>
                                        </div>

                                        {/* select applicant Dropdown */}
                                        <div className="form-floating mb-3">
                                            <select id="applicantId" className={`form-select ${!isReadOnly && isInvalid("applicantId") ? "is-invalid" : ""}`} disabled={isReadOnly || isSaving}
                                                value={formData.applicantId}
                                                onChange={(e) => handleApplicantChange(e.target.value)}
                                            >
                                                <option value="">-- --</option>
                                                {applicants.map((applicant) => (
                                                    <option key={applicant.id} value={applicant.id}>
                                                        {applicant.firstName} {applicant.surName} ({applicant.email})
                                                    </option>
                                                ))}
                                            </select>
                                            <label htmlFor="applicantId">Applicant *</label>
                                        </div>

                                        {/* seklect template Dropdown */}
                                        <div className="form-floating mb-3">
                                            <select id="templateId" className={`form-select ${!isReadOnly && isInvalid("templateId") ? "is-invalid" : ""}`} disabled={isReadOnly || isSaving} value={formData.templateId}
                                                onChange={(e) => handleTemplateChange(e.target.value)}
                                            >
                                                <option value="">-- --</option>
                                                {templates.map((template) => (
                                                    <option key={template.id} value={template.id}>
                                                        {template.title} - {template.role}
                                                    </option>
                                                ))}
                                            </select>
                                            <label htmlFor="templateId">Interview Template *</label>
                                        </div>

                                        {/* role */}
                                        <div className="form-floating mb-3">
                                            <input type="text" className="form-control" id="role" value={formData.role} readOnly />
                                            <label htmlFor="role">Role</label>
                                        </div>
                                        {/* title */}
                                        <div className="form-floating mb-3">
                                            <input type="text" className="form-control" id="title" value={formData.title} readOnly />
                                            <label htmlFor="title">Interview Title</label>
                                        </div>
                                        {/* description */}
                                        <div className="form-floating mb-3">
                                            <textarea className="form-control" id="description" value={formData.description} style={{ height: "100px" }} readOnly />
                                            <label htmlFor="description">Description</label>
                                        </div>
                                    </form>
                                </div>
                            )}
                            {/* questions */}
                            {activeTab === "questions" && (
                                <div className="tab-pane show active">
                                    <InterviewQuestionsList answeredQuestions={formData.answeredQuestions} isReadOnly={isReadOnly}/>
                                </div>
                            )}
                        </div>
                    </div>

                    {isSaving && <LoadingBar />}
                    
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSaving}>
                            Close
                        </button>
                        {mode !== "view" && (
                            <button type="button" className="btn btn-primary" disabled={isSaving || !isFormValid} onClick={handleSave}>
                                {mode === "edit" ? "Save Changes" : "Create Interview"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterviewModal;