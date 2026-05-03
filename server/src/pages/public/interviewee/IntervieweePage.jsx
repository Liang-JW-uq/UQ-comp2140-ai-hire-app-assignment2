import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import interviewApi from './../../../apis/interview.api';

import IntervieweeStart from './IntervieweeStart.component';
import IntervieweeEnd from './IntervieweeEnd.component';
import IntervieweeForm from './IntervieweeForm.component';
import InvalidInterviewCode from './IntervieweeInvalid.component';

import LoadingBar from './../../../components/LoadingBar.component';

function IntervieweePage() {
    const { interviewId } = useParams();

    const [interview, setInterview] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // 0 - welcome, 1 - start, 2 - completed
    const [step, setStep] = useState(0);

    const loadInterview = async () => {
        try {
            setIsLoading(true);

            const res = await interviewApi.getById(interviewId);

            if (res) {
                setInterview(res);

                if (step === 0) {       // must have at least started first
                    if (res.status === 'Completed') {
                        setStep(2); // thank you
                    } 
                    else {
                        setStep(0);
                    }
                }
            } 
            else {
                setInterview(null); // invalid interview code
            }
        } 
        catch (err) {
            console.error('Error loading interview:', err);
            setInterview(null);
        } 
        finally {
            setIsLoading(false);
        }
    };

    // on load
    useEffect(() => {
          loadInterview();
    }, [interviewId]);

    const handleStartInterview = () => setStep(1);

    const handleSubmitInterview = async (interview) => {
        try {
            setIsSaving(true);
            await interviewApi.submit(interview);

            setStep(2); // after submission, show end/thank-you
        } 
        catch (err) {
            alert('Failed to save interview:', err);
        } 
        finally {
            setIsSaving(false);
        }
    };

    
    return (
    <>
        {isLoading ? (
            <LoadingBar />
        ) 
        : !interview ? (
            <InvalidInterviewCode />
        ) 
        : step === 0 ? (    // starting here
            <IntervieweeStart interview={interview} onStartInterview={handleStartInterview} />
        ) 
        : step === 1 ? (
            <IntervieweeForm interview={interview} onSubmit={handleSubmitInterview} isSaving={isSaving} />
        ) 
        : (
            <IntervieweeEnd />
        )}
    </>
    );
}

export default IntervieweePage;
