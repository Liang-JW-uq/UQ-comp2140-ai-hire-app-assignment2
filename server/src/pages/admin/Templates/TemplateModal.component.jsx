import { useState, useEffect } from "react";
import LoadingBar from "./../../../components/LoadingBar.component";

const TemplateModal = ({ template, mode = "view", onClose, onSave, onOpenSidebar, isSaving }) => {
    const [formData, setFormData] = useState(template);

    // useEffect(() => {
    //     setFormData(prev => ({
    //         ...prev, ...template,
    //         questions: [ ...(prev.questions || []), ...(template.questions || [])]
    //                 .filter((q, i, arr) => q.question?.trim() && arr.findIndex(x => x.question === q.question) === i)
    //     }));
    // }, [template]);
    useEffect(() => {
        if (!template) return;

        setFormData(prev => {
            // get the manual questions (non-empty, already typed but not in template)
            const manualQuestions = (prev.questions || []).filter(
            q => q.question?.trim() && !(template.questions || []).some(tq => tq.question === q.question)
            );

            // get AI / template questions (non-empty)
            const aiQuestions = (template.questions || []).filter(q => q.question?.trim());

            // combine: manual first, then AI
            const combined = [...manualQuestions, ...aiQuestions];

            return {
            ...prev,
            ...template,
            questions: combined,
            };
        });
    }, [template]);



    // -- form data handling
    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    const handleSave = async () => {
        // take only non-empty questions
        const validQuestions = (formData.questions || []).filter(q => q.question?.trim())      

        await onSave({ questions: validQuestions, ...formData}, mode);
        onClose();
    };

    // simple form validation - only required checks
    const isInvalid = (field) => !formData[field]?.trim();
    const isFormValid =
        formData.title?.trim() &&
        formData.role?.trim() &&
        formData.description?.trim() &&
        formData.status?.trim() &&
        formData.questions?.length > 0;

    const isReadOnly = mode === "view";


    // -- questions list handling
    const handleAddQuestion = (q) => {
        // check if any empty rows
        debugger;
        if ((formData.questions || []).some(q => !q.question?.trim())) {
            alert("Please fill in the existing question before adding another.");
            return;
        }

        setFormData(prev => ({
            ...prev,
            questions: [...(prev.questions || []), q] // insert a new blank row
        }));
    };
    const handleRemoveQuestion = (qIndex) => {
        setFormData(prev => ({
            ...prev,
            questions: prev.questions.filter((_, i) => i !== qIndex)
        }));
    };
    const handleUpdateQuestion = (index, updatedQuestion) => {
        setFormData(prev => ({
            ...prev,
            questions: prev.questions.map((q, i) =>
               i === index ? updatedQuestion : q
            )
        }));
    };


    return (
        <div className="modal show d-block template-modal" tabIndex="-1">
            <div className="modal-dialog modal-dialog-scrollable modal-xxl">
                <div className="modal-content">
                    {/* modal header */}
                    <div className="modal-header text-white">
                        <h5 className="modal-title text-warning">
                            {mode === "view" && "View Template"}
                            {mode === "edit" && "Edit Template"}
                            {mode === "add" && "Add New Template"}
                        </h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose} />
                    </div>

                    <div className="modal-body">
                        {isSaving && <LoadingBar color={"warning"}/>}

                        {/* // template details */}
                        <div className="row g-2 mb-3 small">
                            <div className="col-md-2">
                                <div className="form-floating">
                                    <select id="status" disabled={isReadOnly || isSaving} className={`form-control form-control-sm ${!isReadOnly && isInvalid("status") ? "is-invalid" : ""}`}
                                      value={formData.status}
                                      onChange={(e) => handleChange("status", e.target.value)}
                                    >
                                      <option value="Draft">Draft</option>
                                      <option value="Published">Published</option>
                                    </select>
                                    <label htmlFor="status" className="small text-muted">
                                        Status
                                    </label>
                                </div>
                            </div>
                            <div className="col-md-3">
                                  <div className="form-floating">
                                      <input type="text" id="title" placeholder="Title" disabled={isReadOnly || isSaving} value={formData.title}
                                        className={`form-control form-control-sm ${!isReadOnly && isInvalid("title") ? "is-invalid" : ""}`}
                                        onChange={(e) => handleChange("title", e.target.value)}
                                      />
                                      <label htmlFor="title" className="small text-muted">
                                        Title
                                      </label>
                                  </div>
                            </div>
                            <div className="col-md-3">
                                <div className="form-floating">
                                  <textarea className={`form-control form-control-sm ${!isReadOnly && isInvalid("role") ? "is-invalid" : ""}`}
                                    id="role"
                                    placeholder="Role"
                                    rows={3}
                                    style={{ height: "auto" }}  // have to use this as rows will not work in form-floating
                                    disabled={isReadOnly || isSaving}
                                    value={formData.role}
                                    onChange={(e) =>
                                      handleChange("role", e.target.value)
                                    }
                                  />
                                  <label htmlFor="description" className="small text-muted">
                                      Role
                                  </label>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-floating">
                                  <textarea className={`form-control form-control-sm ${!isReadOnly && isInvalid("description") ? "is-invalid" : ""}`}
                                    id="description"
                                    placeholder="Description"
                                    rows={3}
                                    style={{ height: "auto" }}  // have to use this as rows will not work in form-floating
                                    disabled={isReadOnly || isSaving}
                                    value={formData.description}
                                    onChange={(e) =>
                                      handleChange("description", e.target.value)
                                    }
                                  />
                                  <label htmlFor="description" className="small text-muted">
                                      Description
                                  </label>
                                </div>
                            </div>
                        </div>

                        {/* template Questions */}
                        <div>
                            <div className="row mb-2 align-items-center">
                                <div className="col">
                                    <strong>Questions</strong>
                                </div>
                                <div className="col-auto">
                                    {!isReadOnly && (
                                        <button type="button" className="btn btn-sm btn-outline-warning" disabled={!formData.role || !formData.title || !formData.description || isSaving}
                                                onClick={() => onOpenSidebar({title: formData.title, role: formData.role, description: formData.description}) }
                                        >
                                            <span>Generate AI Questions</span>
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Question Header */}
                            <div className="row text-muted small mb-2 fw-bold">
                                <div className="col-md-9">Question</div>
                                <div className="col-md-2">Difficulty</div>
                                <div className="col-md-1 text-end">Actions</div>
                            </div>

                            {/* Question Rows */}
                            {(formData.questions || []).map((q, idx) => (
                                <div key={q.id} className="row g-2 mb-2 align-items-center">
                                    <div className="col-md-9">
                                        <input type="text" className="form-control form-control-sm" placeholder="Question" disabled={isReadOnly || isSaving} value={q.question}
                                            onChange={(e) =>
                                                handleUpdateQuestion(idx, { ...q, question: e.target.value })
                                            }
                                        />
                                    </div>
                                    <div className="col-md-2">
                                        <select className="form-select form-select-sm" disabled={isReadOnly || isSaving} value={q.difficulty}
                                            onChange={(e) =>
                                              handleUpdateQuestion(idx, {...q, difficulty: e.target.value}) }
                                          >
                                              <option value="">Select</option>
                                              <option value="Easy">Easy</option>
                                              <option value="Intermediate">Intermediate</option>
                                              <option value="Advanced">Advanced</option>
                                        </select>
                                    </div>
                                    <div className="col-md-1 text-end">
                                        {!isReadOnly && (
                                            <i
                                                className="bi bi-trash text-danger"
                                                style={{ cursor: "pointer", fontSize: "1.1rem" }}
                                                onClick={() => handleRemoveQuestion(idx)}
                                            ></i>
                                        )}
                                    </div>
                                </div>
                            ))}

                            
                            {/* Add Question */}
                            {!isReadOnly && (
                                <button type="button" className="border-orange border-3 btn btn-warning btn-sm w-100 mt-2" disabled={isSaving} 
                                    onClick={() => handleAddQuestion({ question: "", difficulty: "Easy" } )}>
                                    + Add Question
                                </button>
                            )}
                        </div>

                    </div>


                    {isSaving && <LoadingBar color={"warning"}/>}

                    {/* modal footer */}
                    <div className="modal-footer">
                        <button className="btn btn-secondary btn-sm" onClick={onClose} disabled={isSaving}>
                            Close
                        </button>
                        {mode !== "view" && (
                            <button className="btn btn-warning btn-sm" onClick={handleSave} disabled={isSaving || !isFormValid}>
                                {mode === "edit" ? "Save Changes" : "Add Template"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TemplateModal;
