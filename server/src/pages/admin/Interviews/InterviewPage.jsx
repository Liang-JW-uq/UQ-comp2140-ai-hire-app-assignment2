import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import InterviewList from './InterviewList.component';
import InterviewModal from './InterviewModal.component';

import interviewApi from './../../../apis/interview.api';
import applicantApi from './../../../apis/applicant.api';
import templateApi from './../../../apis/template.api';

import MiniFlow from './../../../components/MiniFlow.component';

const newInterview = {
    id: "",
    role: "",
    title: "",
    description: "",
    applicantId: "",
    templateId: "",
    overallScore: 0,
    sentimentScore: 0,
    sentiment: "",
    summary: "",
    status: "",
    answeredQuestions: []
};

function InterviewPage() {
    // this to provide a link back here if redirect via the interview link
    const location = useLocation();
    const previousName = location.state?.name ?? null;
    const previousPath = location.state?.from ?? null;

    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingDropdownData, setIsLoadingDropdownData] = useState(false);

    const [interviews, setInterviews] = useState([]);
    const [applicants, setApplicants] = useState([]); // for applicant dropdown in modal
    const [templates, setTemplates] = useState([]); // for interview dropdown in modal
    const [selectedInterview, setSelectedInterview] = useState(null);

    const [modalMode, setModalMode] = useState("view");
    const [statusFilter, setStatusFilter] = useState("All");
    const [titleSearch, setTitleSearch] = useState("");
    const [emailSearch, setEmailSearch] = useState("");

    const fetchApplicants = async () => {
        // dont have to fetch if applicants already downloaded
        //debugger;
        if (applicants.length === 0) {
            const res = await applicantApi.getAll();
            setApplicants(res);
        }
    };

    // Fetch templates
    const fetchTemplates = async () => {
        // dont have to fetch is templates already downloaded
        //debugger;
        if (templates.length === 0) {
            const res = await templateApi.getAll();
            // -- filtering for only Published templates
            const publishedTemplates = res.filter(x => x.status === "Published");
            setTemplates(publishedTemplates);
        }
    };

    const fetchInterviews = async () => {
        // debugger;
        setSelectedInterview(null); // reset selected interview
 
        try {
            setIsLoading(true);
            const res = await interviewApi.getAll();
            setInterviews(res);
        } 
        catch (err) {
            // console.error("Error fetching interviews ", err);
            alert(err.message);
        } 
        finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInterviews();
    }, []);

    // --- just local filtering, not going back to database !!!
    const filteredInterviews = interviews.filter((interview) => {
        if (statusFilter !== "All" && interview.status !== statusFilter) {
            return false;
        }

        // must make sure caps are change to lower case
        if (titleSearch.trim() !== "" && !interview.title.toLowerCase().includes(titleSearch.toLowerCase())) {
            return false;
        }
        if ( emailSearch.trim() !== "" &&
                !interview.applicant?.email.toLowerCase().includes(emailSearch.toLowerCase()) ) {
            return false;
        }
        return true;
    });

    // --- Handlers for modal state
    const handleOpenModal = async (interview, mode) => {
        // debugger;
        if (mode === "add" || mode === "edit") {
            setIsLoadingDropdownData(true);
            try {
                const workingDataFetch = [fetchApplicants(), fetchTemplates()];
                await Promise.all(workingDataFetch);
            } 
            catch (err) {
                console.error("Error fetching dropdown data:", err);
            } 
            finally {
                setIsLoadingDropdownData(false);
            }
        }

        if (interview) {
            setSelectedInterview({ ...interview });
        } 
        else {
            // debugger;
            setSelectedInterview({ ...newInterview });
        }
        setModalMode(mode);
    };
    const handleCloseModal = () => {
        setSelectedInterview(null);
        setModalMode("view");
    };

    const handleSaveInterview = async (interviewData, mode) => {
        //debugger;

        try {
            setIsSaving(true);

            if (mode === "add") {
                await interviewApi.insert(interviewData);
            } 
            else if (mode === "edit") {
                await interviewApi.update(interviewData);
            }
            
            await fetchInterviews();
        }
        catch (err) {
            console.error("Error saving interview:", err);
        } 
        finally {
            setIsSaving(false);
        }
    };
    const handleDeleteInterview = async(id) => {
        // debugger;
        try{
            setIsSaving(true);
            await interviewApi.delete(id);
        }
        catch(err) {
            console.error("Error deleting interview", err);
        }
        finally {
            setIsSaving(false);
        }
    }


    return (
        <div className="container mt-3">
            <div className="mb-3">
                {/* <h3 className="mb-2">Interviews</h3> */}
                <MiniFlow currentStep={2} />

                <div className="clearfix mb-2">
                    {previousPath && (
                        <Link to={previousPath}>
                            <i className="bi bi-arrow-left"></i> {previousName}
                        </Link>
                    )}
                    <div className="float-end">
                        <button className="btn btn-danger me-3" title="Refresh"
                            onClick={() => {
                                // if new fetch, reset all filters
                                setStatusFilter("All");
                                setTitleSearch("");
                                setEmailSearch("");
                                fetchInterviews();
                            }}
                        >
                            <i className="bi bi-arrow-clockwise"></i>
                        </button>
                        {/* // have to display loading first for waiting on the data for dropdowns */}
                        <button className="btn btn-primary" onClick={() => handleOpenModal(null, "add")}>
                            {isLoadingDropdownData ? <span>Loading</span> : <span>+ Add</span>}
                        </button>
                    </div>
                </div>

                <div className="row mb-1">
                    {/* local title filtering */}
                    <div className="col">
                        <input type="text" className="form-control form-control-sm"  placeholder="Search by title..." value={titleSearch} style={{ maxWidth: "250px" }}
                            onChange={(e) => setTitleSearch(e.target.value)}
                        />
                    </div>
                    {/* local status filtering - bootstrap segmented button */}
                    <div className="col-auto text-end">
                        <div className="btn-group">
                            {["All", "Not Started", "Completed"].map((status) => (
                                <button key={status} className={`btn btn-sm ${statusFilter === status
                                            ? "btn-primary"
                                            : "btn-outline-primary"
                                    }`}
                                    onClick={() => setStatusFilter(status)}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="row mb-3">
                        {/* local role filtering on the left */}
                        <div className="col">
                            <input type="text" className="form-control form-control-sm" placeholder="Search by email..." value={emailSearch} style={{ maxWidth: "250px" }}
                                onChange={(e) => setEmailSearch(e.target.value)}
                            />
                        </div>
                    </div>

            </div>

            <InterviewList
                interviews={filteredInterviews}
                isLoading={isLoading}
                onView={handleOpenModal}
                onDelete={handleDeleteInterview}
            />

            {selectedInterview && (
                <InterviewModal
                    interview={selectedInterview}
                    applicants={applicants}
                    templates={templates}
                    mode={modalMode}
                    onClose={handleCloseModal}
                    onSave={handleSaveInterview}
                    isSaving={isSaving}
                />
            )}
        </div>
    );
}

export default InterviewPage;
