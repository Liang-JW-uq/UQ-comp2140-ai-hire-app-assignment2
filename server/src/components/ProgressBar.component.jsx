
const ProgressBar = ({ pcnt, color }) => {
    return (
        <div className="d-flex align-items-center gap-2">
            <div className="progress flex-grow-1" style={{ height: "6px" }}>
                <div className={`progress-bar ${color} text-color ${color}` } role="progressbar" style={{ width: `${pcnt}%` }}
                    aria-valuenow={pcnt}
                    aria-valuemin="0"
                    aria-valuemax="100"
                />
            </div>
            <small className="small">{pcnt}%</small>
        </div>
    );
};

export default ProgressBar