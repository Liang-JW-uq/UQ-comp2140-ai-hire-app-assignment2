import { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';

import ApplicantList from "./ApplicantList.component";
import ApplicantModal from "./ApplicantModal.component";
import applicantApi from "../../../apis/applicant.api";

import MiniFlow from './../../../components/MiniFlow.component'

const newApplicant = {
    id: "",
    firstName: "",
    surName: "",
    phoneNo: "",
    email: "",
};

const ApplicantsPage = () => {
    const location = useLocation();

    const previousName = location.state?.name ?? null; 
    const previousPath = location.state?.from ?? null; 

    const [applicants, setApplicants] = useState([]);
    const [selectedApplicant, setSelectedApplicant] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [statusFilter, setStatusFilter] = useState("All");
    const [emailSearch, setEmailSearch] = useState("");

    // Modal state
    const [modalMode, setModalMode] = useState("view");

    const fetchApplicants = async () => {
        setSelectedApplicant(null);
        
        try {
            setIsLoading(true);

            const data = await applicantApi.getAll();
            setApplicants(data);
        } 
        catch (err) {
            // console.error("Failed to fetch applicants:", err);
            alert(err.message);
        } 
        finally {
            setIsLoading(false);
        }
    };
    // run first time on load
    useEffect(() => {
        fetchApplicants();
    }, []);

    
    // --- just local filtering, not going back to database !!!
    const filteredApplicants = applicants.filter((applicant) => {
        debugger;
        if (statusFilter !== "All" && applicant.interview?.status !== statusFilter) {
            return false;
        }

        // must make sure caps are change to lower case
        if (emailSearch.trim() !== "" && !applicant.email.toLowerCase().includes(emailSearch.toLowerCase())) {
            return false;
        }
        return true;
    });


    // --- Handlers for modal state
    const handleOpenModal = (applicant, mode) => {
        if (applicant) {
            setSelectedApplicant({ ...applicant });
        } 
        else {
            setSelectedApplicant({ ...newApplicant });
        }
        setModalMode(mode);
    };
    const handleCloseModal = () => {
        setSelectedApplicant(null);
        setModalMode("view");
    };

    // --- handllers for child components
    const handleSaveApplicant = async (formData, mode) => {
        try {
            setIsSaving(true);
    
            if (mode === "add") {
                await applicantApi.insert(formData);
            } 
            else if (mode === "edit") {
                await applicantApi.update(formData);
            }
            
            await fetchApplicants();
        } 
        catch (err) {
            console.error("Failed to save applicant:", err);
            alert("Error saving applicant. Please try again.");
        } 
        finally {
            setIsSaving(false);
        }
    };
    const handleDeleteApplicant = async (id) => {
        try {
            setIsSaving(true);
    
            const res = await applicantApi.delete(id);
            if(res.success = "0") {
                throw new Error(res.message);
            }

            await fetchApplicants();
        } 
        catch (err) {
            console.error("Failed to delete applicant:", err);
            alert(err.response.data.message);
        } 
        finally {
            setIsSaving(false);
        }
    };


    return (
        <div className="container mt-3">
            <div className="mb-3">
                {/* <h3 className="mb-2">Applicants</h3> */}
                <MiniFlow currentStep={1} />                
                <div className="clearfix">
                    {previousPath && (
                        <Link to={previousPath}>
                            <i className="bi bi-arrow-left"></i> {previousName}
                        </Link>
                    )}

                    {/* Buttons on the right */}
                    <div className="float-end">
                        <button className="btn btn-danger me-2" title="Refresh"
                            onClick={() => {
                                // if new fetch, reset all filters
                                setEmailSearch("");
                                setStatusFilter("All");
                                fetchApplicants();
                            }} 
                        >
                            <i className="bi bi-arrow-clockwise"></i>
                        </button>

                        <button className="btn btn-info" onClick={() => handleOpenModal(null, "add")}>
                            + Add
                        </button>
                    </div>
                </div>
            </div>

            <div className="row mb-3">
              {/* local title filtering */}
                <div className="col">
                    <input type="text" className="form-control form-control-sm"  placeholder="Search by email..." value={emailSearch} style={{ maxWidth: "250px" }}
                        onChange={(e) => setEmailSearch(e.target.value)}
                    />
                </div>

                {/* local status filtering - bootstrap segmented button */}
                <div className="col-auto text-end">
                    <div className="btn-group">
                        {["All", "Not Started", "Completed"].map((status) => (
                            <button key={status} className={`btn btn-sm ${statusFilter === status ? "btn-info" : "btn-outline-info" }`}
                                onClick={() => setStatusFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>   

            <ApplicantList
                applicants={filteredApplicants}
                isLoading={isLoading}
                onView={handleOpenModal}
                onEdit={handleOpenModal}
                onDelete={handleDeleteApplicant}
            />

            {selectedApplicant && (
                <ApplicantModal
                    applicant={selectedApplicant}
                    mode={modalMode}
                    isSaving={isSaving}
                    onClose={handleCloseModal}
                    onSave={handleSaveApplicant}
                    onDelete={handleDeleteApplicant}
                />
            )}
        </div>
    );
};

export default ApplicantsPage;