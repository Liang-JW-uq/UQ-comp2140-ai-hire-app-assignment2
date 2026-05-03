import LoadingBar from './../components/LoadingBar.component';

function TemplateStats({ data, isLoading }) {
    return (
        <div className="card shadow-sm border p-2">
            {isLoading && <LoadingBar color="warning" />}

            <h5 className="card-title mb-3 text-warning">Templates</h5>


            <div className="row align-items-center">
                {/* Left side: Total */}
                <div className="col-4 text-center">
                    <span className="fs-1 fw-bold text-warning">{data?.total ?? 0}</span>
                    <p className="small text-muted mb-0">Total</p>
                </div>

                    <div className="col-8">
                        <div className="row text-center g-2">
                            <div className="col-6">
                                <span className="fw-semibold">{data?.draft ?? 0}</span>
                                <p className="small text-muted mb-0">Draft</p>
                            </div>
                            <div className="col-6">
                                <span className="fw-semibold">{data?.published ?? 0}</span>
                                <p className="small text-muted mb-0">Published</p>
                            </div>
                            <div className="col-6">
                                <span className="fw-semibold">{data?.assigned ?? 0}</span>
                                <p className="small text-muted mb-0">Assigned</p>
                            </div>
                            <div className="col-6">
                                <span className="fw-semibold">{data?.notAssigned ?? 0}</span>
                                <p className="small text-muted mb-0">Not Assigned</p>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    );
}

export default TemplateStats;
