import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import TemplateList from "./TemplateList.component";
import TemplateModal from "./TemplateModal.component";
import TemplateSideBar from "./TemplateSideBar.component";

import templateApi from './../../../apis/template.api';
import generatorApi from './../../../apis/generator.api';

import MiniFlow from './../../../components/MiniFlow.component'

const newTemplate = {
    id: "",
    title: "",
    role: "",
    description: "",
    status: "Draft",
    questions: []
};

const TemplatePage = () => {
    const location = useLocation();
    const previousName = location.state?.name ?? null; 
    const previousPath = location.state?.from ?? null; 

    const [templates, setTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const [modalMode, setModalMode] = useState("view");

    const [showSidebar, setShowSidebar] = useState(false);
    const [aiQuestions, setAiQuestions] = useState([]);

    const [statusFilter, setStatusFilter] = useState("All");
    const [titleSearch, setTitleSearch] = useState("");

    const [aiQueries, setAiQueries] = useState(null)

    // Fetch templates
    const fetchTemplates = async () => {
        try {
            setIsLoading(true);
            const res = await templateApi.getAll();
            // debugger;
            // const filtered = res.where(x => x.status == "Draft")

            setTemplates(res);
        } 
        catch (err) {
            alert(err.message);
        //   console.error("Error fetching templates:", err);
        } 
        finally {
          setIsLoading(false);
        }
    };

    useEffect(() => { 
        fetchTemplates(); 
    }, []);


    // --- just local filtering, not going back to database !!!
    const filteredTemplates = templates.filter((template) => {
        if (statusFilter !== "All" && template.status !== statusFilter) {
            return false;
        }

        // must make sure caps are change to lower case
        if (titleSearch.trim() !== "" && !template.title.toLowerCase().includes(titleSearch.toLowerCase())) {
            return false;
        }
        return true;
    });

    // ---------- Modal handlers
    const handleOpenModal = (template = null, mode = "view") => {
        if (template) { 
            setSelectedTemplate({ ...template });
        }
        else setSelectedTemplate({ ...newTemplate });

        setModalMode(mode);
    };
    const handleCloseModal = () => {
        setSelectedTemplate(null);
        setModalMode("view");
    };

    const handleSaveTemplate = async (data, mode) => {
        try {
            setIsSaving(true);
            if (mode === "add") { 
                await templateApi.insert(data);
            }
            else if (mode === "edit") { 
                await templateApi.update(data);
            }
            
            // refershs
            await fetchTemplates();
        } 
        catch (err) {
            console.error("Error saving template:", err);
        } 
        finally {
            setIsSaving(false);
        }
    };
    const handleDeleteTemplate = async(data) => {
        try {
            setIsLoading(true);

            const res = await templateApi.delete(data);
            if(res.success == 0) {
              throw new Error(res.message);
            }

            await fetchTemplates();
        }
        catch(err) {
            console.error("Error saving template:", err);
            alert(err.message);
        }
        finally {
            setIsLoading(false);
        }
    }

    // ---------- Sidebar handlers
    // const handleOpenSidebar = ({title, role, description}) => {
    //   debugger;
    //   setAiQueries({title, role, description})
    //   setAiQuestions([]); // reset previous AI questions
    //   setShowSidebar(true);
    // };
    const handleOpenSidebar = (formData) => {
        // Store a snapshot for AI generation
        setAiQueries({ ...formData });

        // update modal data back in
        setSelectedTemplate(prev => ({
            ...(prev ?? newTemplate),
            ...formData
        }));

        setAiQuestions([]); // clear AI questions
        setShowSidebar(true);
    };
    const handleGenerateAiQuestions = async (numQuestions) => {
        debugger;
        if (!aiQueries) return; // nothing to do yet

        try {
            //   debugger;
            setIsGenerating(true);
            const res = await generatorApi.getAIQuestions({
                title: aiQueries.title,
                role: aiQueries.role,
                description: aiQueries.description,
                numQuestions: numQuestions
            });

            const questions = res?.questions || [];
            setAiQuestions(questions);
        } 
        catch (err) {
            console.error("Error generating AI questions:", err);
        }
        finally {
            setIsGenerating(false);
        }
    };
    const handleAddQuestionToTemplate = (q) => {
        debugger;
        setSelectedTemplate(prev => {
            const base = prev ?? newTemplate;
            return {
                ...base,
                questions: [...(base.questions || []), { ...q, id: Date.now() }]
            };
        });
        setAiQuestions(prev => prev.filter(item => item !== q));
    };

    const handleRemoveQuestionFromTemplate = (qIndex) => {
        setSelectedTemplate(prev => {
            if (!prev) return prev;
            // debugger;
            return {
                ...prev,
                questions: prev.questions.filter((_, i) => i !== qIndex)
            };
        });
    };
    const handleUpdateQuestionInTemplate = (index, updatedQuestion) => {
        setSelectedTemplate(prev => {
            // debugger;
            if (!prev) return prev;
            return {
                ...prev,
                questions: prev.questions.map((q, i) =>
                    i === index ? updatedQuestion : q
                )
            };
        });
    };


  return (
      <div className="container mt-3">
          <div className="mb-3">
            {/* <h3 className="mb-2">Templates</h3> */}
            <MiniFlow currentStep={0} />

            <div className="clearfix mb-3">
                {previousPath && (
                    <Link to={previousPath}>
                        <i className="bi bi-arrow-left"></i> {previousName}
                    </Link>
                )}

                <div className="float-end">
                    <button className="btn btn-danger me-2" title="Refresh"
                        onClick={() => {
                            // if new fetch, reset all filters
                            setStatusFilter("All");
                            setTitleSearch("");
                            fetchTemplates();
                        }}                
                    >
                        <i className="bi bi-arrow-clockwise"></i>
                    </button>
                    <button className="btn btn-warning" onClick={() => handleOpenModal(null, "add")}>
                        + Add
                    </button>
                </div>
            </div>

            <div className="row mb-3">
              {/* local title filtering */}
                <div className="col">
                    <input type="text" className="form-control form-control-sm"  placeholder="Search by title..." value={titleSearch} style={{ maxWidth: "250px" }}
                        onChange={(e) => setTitleSearch(e.target.value)}
                    />
                </div>

                {/* local status filtering - bootstrap segmented button */}
                <div className="col-auto text-end">
                    <div className="btn-group">
                        {["All", "Draft", "Published"].map((status) => (
                            <button key={status} className={`btn btn-sm ${statusFilter === status
                                        ? "btn-warning"
                                        : "btn-outline-warning"
                                }`}
                                onClick={() => setStatusFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>          
        </div>

        <TemplateList
                templates={filteredTemplates}
                isLoading={isLoading}
                onView={handleOpenModal}
                onEdit={handleOpenModal}
                onDelete={handleDeleteTemplate}
        />

        {selectedTemplate && (
                <TemplateModal
                    template={selectedTemplate}
                    mode={modalMode}
                    isSaving={isSaving}
                    onClose={handleCloseModal}
                    onSave={handleSaveTemplate}
                    onOpenSidebar={handleOpenSidebar}
                    onAddQuestion={handleAddQuestionToTemplate}
                    onRemoveQuestion={handleRemoveQuestionFromTemplate}
                        onUpdateQuestion={handleUpdateQuestionInTemplate} 
                />
        )}

        {showSidebar && (
                <TemplateSideBar
                    aiQuestions={aiQuestions}
                    aiQueries={aiQueries}
                    show={showSidebar}
                    isGenerating={isGenerating}
                    onClose={() => setShowSidebar(false)}
                    onGenerate={handleGenerateAiQuestions}
                    onAddToTemplate={handleAddQuestionToTemplate}
                />
            )}
      </div>
    );
};

export default TemplatePage;
