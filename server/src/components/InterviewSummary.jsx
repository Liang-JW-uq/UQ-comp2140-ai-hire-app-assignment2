import LoadingBar from './../components/LoadingBar.component';

function InterviewSummary({data, isLoading}) {
    const analysis = data ?? [];
    debugger;
    
    return (
        <>
        <div className="card shadow-sm border">
            <div className="card-body my-1">

                {isLoading && (<LoadingBar color="success" />)}

                <h5 className="card-title text-success">Interviews Results</h5>
                <div className="accordion accordion-flush" id="titleAccordion">
                    {analysis.map((i, index) => (
                        <div key={index} className="accordion-item border-bottom">
                            <h5 className="accordion-header" id={`heading-${index}`}>
                                <button className="accordion-button collapsed py-1 fs-6" type="button" data-bs-toggle="collapse" aria-expanded="false"
                                    data-bs-target={`#collapse-${index}`}
                                    aria-controls={`collapse-${index}`}
                                >
                                    <div className="d-flex w-100 justify-content-between align-items-center">
                                        {/* Left side: title + small details */}
                                        <div className="me-auto">
                                            <div className="mb-0 fw-light small">{i.title}</div>
                                            <small className="text-muted">
                                                {i.totalInterviews} interviews
                                            </small>
                                        </div>

                                        {/* // end badges */}
                                        <div className="d-flex gap-1">
                                            <span className="badge rounded-pill small border border-primary fw-normal" style={{width: "150px"}}>
                                                Overall: {i.avarageOverallScore}
                                            </span>
                                            <span className="badge rounded-pill small border border-success fw-normal" style={{width: "150px"}}>
                                                Sentiment: {i.avarageSentimentScore}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            </h5>

                            <div id={`collapse-${index}`} className="accordion-collapse collapse" data-bs-parent="#titleAccordion">
                                <div className="accordion-body p-3">
                                    <p className="mb-1 fw-bold small">Overall Analysis:</p>
                                    <p className="mb-3 text-muted small">{i.overallAnalysis}</p>
                                    <p className="mb-1 fw-bold small">Sentiment Analysis:</p>
                                    <p className="mb-3 text-muted small">{i.sentimentAnalysis}</p>
                                    <p className="mb-1 fw-bold small">Recommendations:</p>
                                    <p className="mb-0 text-muted small">{i.templateRecommendations}</p>
                                </div>
                                {/* 
                                <div className="accordion-body px-3 py-2">
                                    <p className="mb-1">{i.overAnalysis}</p>
                                    <p className="mb-0 text-secondary">{i.sentimentAnalysis}</p>
                                    <p className="mb-0 text-secondary">{i.templateRecommendations}</p>                                        
                                </div> 
                                */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        </>
    )
}

export default InterviewSummary