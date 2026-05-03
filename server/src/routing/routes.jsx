import { createBrowserRouter } from "react-router-dom";
import { redirect } from "react-router-dom";

// Layouts
import AdminLayout from "./../layouts/admin/Layout.component";
import PublicLayout from "./../layouts/public/Layout.component";

// Pages
import DashboardPage from "../pages/admin/Dashboard/DashboardPage";
import ApplicantPage from "../pages/admin/Applicants/ApplicantPage";
import TemplatePage from "../pages/admin/Templates/TemplatePage";
import InterviewPage from "../pages/admin/Interviews/InterviewPage";
import ReviewPage from "../pages/admin/Reviews/ReviewPage";

//
import IntervieweePage from './../pages/public/interviewee/IntervieweePage';
import NotFoundPage from "../pages/NotFoundPage";
import NoInterviewPage from "../pages/NoInterviewPage";

// Dashboard Page Child Components
import TemplateStats from "../components/TemplateStats.component";
import ApplicantStats from "../components/ApplicantStats.component";
import InterviewSummary from "../components/InterviewSummary";


// Define the routes using createBrowserRouter - from react-router-dom v6.4+
// -- Reference --
// https://www.dhiwise.com/post/the-power-of-createbrowserrouter-optimizing-your-react-app
// https://www.contentful.com/blog/react-routing/

const routes = createBrowserRouter([
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            // ---------- R E D I R E C T  R O U T E  F R O M   / ----------
            {
                index: true,        // if no path after /
                loader: () => redirect("/admin/dashboard"),
            },
            // ------------------ P A G E S   R O U T E S --------------------
            {
                // this is a page with multiple components - for real time data
                path : '/admin/dashboard',
                element: <DashboardPage />,
                children: [
                    { path: "interviewsummary", element: <InterviewSummary /> },
                    { path: "applicantstats", element: <ApplicantStats /> },
                    { path: "templatestats", element: <TemplateStats /> },
                ],
            },
            {
                path: '/admin/applicants', element: <ApplicantPage />,
            },
            {
                path: '/admin/interviews', element: <InterviewPage />, 
            },
            {
                path: '/admin/templates', element: <TemplatePage />,
            },
            {
                path: '/admin/reviews', element: <ReviewPage />,
            },

        ],
    },
    {
        path: "/",
        element: <PublicLayout />,
        children:[
            {
                index: true,        // if no path after /
                loader: () => redirect("interviewee"),
            },
            { path: '/interviewee', element: <NoInterviewPage />},
            { path: '/interviewee/:interviewId', element: <IntervieweePage />}
        ]

    },
    {
        path: "*", element: <NotFoundPage />,
    },
]);

export default routes;