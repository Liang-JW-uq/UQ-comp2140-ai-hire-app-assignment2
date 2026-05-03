
/* if anyone reaches the public url without any interview codes */

function NoInterviewPage() {
    return (
        <div className="min-vh-100 py-4">
            <div className="container text-center">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-xl-6">
                        <div className="card shadow-sm border">
                            <div className="card-body p-5">
                                <h2>Welcome to ReadySetHire</h2>
                                <h6>
                                    You have to be invited via an interview code link to attend any online interiews
                                </h6>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NoInterviewPage