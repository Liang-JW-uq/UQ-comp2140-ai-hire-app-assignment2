import { Link } from "react-router-dom";

const MiniFlow = ({ currentStep }) => {
    const steps = [
        { title: "Templates", color: "warning", link: "/admin/templates" },
        { title: "Applicants", color: "info", link: "/admin/applicants" },
        { title: "Interviews", color: "primary", link: "/admin/interviews" },
        { title: "Reviews", color: "success", link: "/admin/reviews" },
    ];

    return (
        <div className="mb-3">
            <h5 className="mb-2">{steps[currentStep].title}</h5>

            <div className="d-flex flex-nowrap align-items-center justify-content-left mt-1 mb-3">
                {steps.map((step, index) => (
                    <div key={index} className="d-inline-flex align-items-center me-2">
                        <Link to={step.link} style={{ minWidth: "150px" }}
                            className={`btn text-center px-2 py-1 w-100 ${
                                currentStep === index
                                    ? `bg-${step.color} text-white`
                                    : "bg-body-secondary text-muted"
                            }`}
                        >
                            <span className="me-1 fs-2">{index + 1}.</span>
                            <span className="small text-muted">{step.title}</span>
                        </Link>

                        {index < steps.length - 1 && (
                            <span className="text-body-secondary mx-2">
                                <i className="bi bi-chevron-right fw-bold"></i>
                            </span>
                        )}
                    </div>
                ))}
            </div>
            <hr />
        </div>
    );
};

export default MiniFlow;
