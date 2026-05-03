import { useState } from "react";
import LoadingBar from "../../../components/LoadingBar.component";

const TemplateSideBar = ({ aiQuestions, isGenerating, onClose, onGenerate, onAddToTemplate }) => {
  const [numQuestions, setNumQuestions] = useState(5);

  return (
      <div className="template-sidebar">
          <div className="d-flex justify-content-between align-items-center p-3 border-bottom border-secondary">
                <h5 className="text-warning">AI Generated Questions</h5>
                <button type="button" className="btn-close bg-warning" onClick={onClose}></button>
          </div>

          <div className="p-3 border-bottom border-secondary d-flex gap-2 align-items-center">
                <select className="form-select" style={{ width: "100px" }} value={numQuestions} onChange={(e) => setNumQuestions(parseInt(e.target.value))}>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                </select>
                <button className="btn btn-warning" onClick={() => onGenerate(numQuestions)}>
                    Generate
                </button>
          </div>

          {isGenerating && <LoadingBar color={"warning"} />}

          <div className="template-sidebar-content">
                {aiQuestions.length > 0 && (
                    <ul className="list-group">
                        {aiQuestions.map((aiq, i) => (
                            <li key={i} className="list-group-item d-flex justify-content-between align-items-center bg-body text-body">
                                <div>
                                    <span className="fs-7">{aiq.question}</span>
                                    <br />
                                    <small className="text-muted">{aiq.difficulty}</small>
                                </div>
                                <button className="btn btn-sm btn-outline-success" onClick={() => onAddToTemplate(aiq)}>
                                    + Add
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
          </div>
      </div>
  );
};

export default TemplateSideBar;
