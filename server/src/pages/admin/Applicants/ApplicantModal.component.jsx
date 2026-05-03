// This component remains the same.
import { useState, useEffect } from "react";
import LoadingBar from "./../../../components/LoadingBar.component";

const ApplicantModal = ({ applicant, mode = "view", onClose, onSave, isSaving }) => {
    const [formData, setFormData] = useState(applicant);

    useEffect(() => {
        setFormData(applicant || {});
    }, [applicant, mode]);

    // -- Handle input changes
    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };
    // -- Handle save
    const handleSave = async () => {
        await onSave(formData, mode);
        onClose();
    };

    const isReadOnly = mode === "view";

    // simple form validation - only required checks
    const isInvalid = (field) => !formData[field]?.trim();
    const isFormValid =
      formData.title?.trim() &&
      formData.email?.trim() &&
      formData.firstName?.trim() &&
      formData.surName?.trim() &&
      formData.phoneNo?.trim();

    return (
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                  {/* Header */}
                  <div className="modal-header">
                    <h5 className="modal-title text-info">
                        {mode === "view" && "View Applicant"}
                        {mode === "edit" && "Edit Applicant"}
                        {mode === "add" && "Add New Applicant"}
                    </h5>
                    <button type="button" className="btn-close" onClick={onClose}></button>
                  </div>

                  <div className="modal-body">
                    <form>
                      {/* Hidden ID */}
                      <input
                        id="id"
                        type="hidden"
                        value={formData.id || 0}
                        readOnly
                        onChange={(e) => handleChange("id", e.target.value)}
                      />

                      {/* Title */}
                      <div className="mb-3">
                        <label htmlFor="title" className="form-label">
                          Title
                        </label>
                        <input
                          type="text"
                          id="title"
                          className={`form-control ${!isReadOnly && isInvalid("title") ? "is-invalid" : ""}`}
                          disabled={isReadOnly || isSaving}
                          value={formData.title}
                          onChange={(e) => handleChange("title", e.target.value)}
                        />
                      </div>

                      {/* Email */}
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                          Email
                        </label>
                        <input
                          type="text"
                          id="email"
                          className={`form-control ${!isReadOnly && isInvalid("email") ? "is-invalid" : ""}`}
                          disabled={isReadOnly || isSaving}
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                        />
                      </div>

                      {/* First Name */}
                      <div className="mb-3">
                        <label htmlFor="firstName" className="form-label">
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          className={`form-control ${!isReadOnly && isInvalid("firstName") ? "is-invalid" : ""}`}
                          disabled={isReadOnly || isSaving}
                          value={formData.firstName}
                          onChange={(e) => handleChange("firstName", e.target.value)}
                        />
                      </div>

                      {/* Surname */}
                      <div className="mb-3">
                        <label htmlFor="surName" className="form-label">
                          Surname
                        </label>
                        <input
                          type="text"
                          id="surName"
                          className={`form-control ${!isReadOnly && isInvalid("surName") ? "is-invalid" : ""}`}
                          disabled={isReadOnly || isSaving}
                          value={formData.surName}
                          onChange={(e) => handleChange("surName", e.target.value)}
                        />
                      </div>

                      {/* Phone No */}
                      <div className="mb-3">
                        <label htmlFor="phoneNo" className="form-label">
                          Phone No
                        </label>
                        <input
                          type="tel"
                          id="phoneNo"
                          className={`form-control ${!isReadOnly && isInvalid("phoneNo") ? "is-invalid" : ""}`}
                          disabled={isReadOnly || isSaving}
                          value={formData.phoneNo}
                          onChange={(e) => handleChange("phoneNo", e.target.value)}
                        />
                      </div>
                    </form>
                  </div>

                  {isSaving && <LoadingBar color={"info"}/>}

                  {/* Footer */}
                  <div className="modal-footer">
                      <button type="button" className="btn btn-secondary"  onClick={onClose} disabled={isSaving}>
                          Close
                      </button>
                      {mode !== "view" && (
                          <button type="button" className="btn btn-info" onClick={handleSave} disabled={isSaving || !isFormValid}>
                              {mode === "edit" ? "Save Changes" : "Add Applicant"}
                          </button>
                      )}
                  </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicantModal;
