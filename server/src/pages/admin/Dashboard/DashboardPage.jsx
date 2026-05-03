import { useState, useEffect } from 'react';

import analyticsApi from './../../../apis/analytics.api';
import ProcessFlow from "./../../../components/ProcessFlow.component";

import InterviewSummary from '../../../components/InterviewSummary';
import TemplateStats from './../../../components/TemplateStats.component';
import ApplicantStats from './../../../components/ApplicantStats.component';

function DashboardPage() {
    const [statsData, setStatsData] = useState([]);
    const [isLoadingStats, setIsLoadingStats] = useState(false);

    const [appData, setAppData] = useState(null);
    const [isLoadingAppData, setIsLoadingAppData] = useState(false);

    const [tempData, setTempData] = useState(null);
    const [isLoadingTempData, setIsLoadingTempData] = useState(false);


    const fetchStatsData = async () => {
        setIsLoadingStats(true);
        
        try {
            const data = await analyticsApi.getStats();
            setStatsData(data);
        } 
        catch (err) {
            alert(err.message);
            // console.error(err);
        } 
        finally {
            // debugger;
            setIsLoadingStats(false);
        }
    }
    const fetchTempData = async() => {
        setIsLoadingTempData(true);
        
        try {
            const data = await analyticsApi.getTemplateData();
            setTempData(data);
        } 
        catch (err) {
            alert(err.message);
            // console.error(err);
        } 
        finally {
            setIsLoadingTempData(false);
        }
    }
    const fetchApplicantData = async() => {
        setIsLoadingAppData(true);

        try {
            const data = await analyticsApi.getApplicantData();
            setAppData(data);
        } 
        catch (err) {
            alert(err.message);
            // console.error(err);
        } 
        finally {
            setIsLoadingAppData(false);
        }
    }

    // on load
    useEffect(() => {
        // const loadStats = async () => {
        //     setIsLoadingStats(true);
        //     try {
        //     const data = await analyticsApi.getStats();
        //     setStatsData(data);
        //     } catch (err) {
        //     console.error(err);
        //     } finally {
        //         debugger;
        //     setIsLoadingStats(false);
        //     }
        // };

        fetchStatsData()
        fetchTempData();
        fetchApplicantData();
    },[]);

    return (
        <div className="container text-center">          
            {/* Row: ProcessFlow - no links yet, clickable for descs */}
            <div className="row g-3 text-center">            
                <div className="col-md-12">
                    <ProcessFlow />
                </div>

                <div className="col-md-6">
                    {/* <div className="card shadow-sm border h-100">
                        <div className="card-body">
                            <h6 className="fw-bold">Widget 2</h6>
                            <p className="text-muted small">Content for the second widget.</p>
                        </div>
                    </div> */}
                    <TemplateStats data={tempData} isLoading={isLoadingTempData}/>
                </div>
                <div className="col-md-6">
                    {/* <div className="card shadow-sm border h-100">
                        <div className="card-body">
                            <h6 className="fw-bold">Widget 1</h6>
                            <p className="text-muted small">Content for the first widget.</p>
                        </div>
                    </div> */}
                    <ApplicantStats data={appData} isLoading={isLoadingAppData}/>
                </div>

            </div>
            <div className="row g-3 mt-3 text-center">
                <div className="col-12 p-2">
                    <InterviewSummary data={statsData} isLoading={isLoadingStats}/>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;
