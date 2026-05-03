import React from "react";

const LoadingBar = ({ color = "primary" }) => {
    return (
        <div className="progress h-2 rounded-0">
            <div
                className={`progress-bar progress-bar-striped progress-bar-animated bg-${color}`}
                role="progressbar"
                aria-valuenow="100"
                aria-valuemin="0"
                aria-valuemax="100"
                style={{ width: "100%" }}
            ></div>
        </div>
    );
};

export default LoadingBar;
