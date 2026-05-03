import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div className="container text-center my-5">
            <h3 className="display-1 fw-bold">404</h3>
            <h5>Oops! The page you’re looking for doesn’t exist.</h5>

            <Link to="/" className="btn btn-primary">
              Go back home
            </Link>

        </div>
    );
}

export default NotFoundPage;
