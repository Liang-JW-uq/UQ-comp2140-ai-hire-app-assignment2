import React, { useState, useEffect } from 'react';

import LoadingBar from './../../../components/LoadingBar.component';
import Transcriber from '../../../components/Transcriber.component';

function QuestionaireForm({ interview, onSubmit, isSaving }) {
    const [isTranscribing, setIsTranscribing] = useState(false);

    const [isRecording, setIsRecording] = useState(false);
    const [questionSeq, setquestionSeq] = useState(0);
    const [questions, setQuestions] = useState(interview?.answeredQuestions || []);

    const currentQuestion = questions[questionSeq];
    const totalQuestions = interview?.answeredQuestions.length;


    const handleAnswerChange = (answer) => {
        // debugger;
        setQuestions((prev) => {
            const updated = [...prev];
            // copy the current question object
            const current = { ...updated[questionSeq] };
            // update the candidateAnswer field
            current.candidateAnswer = answer;

            // put it back into the array
            updated[questionSeq] = current;

            return updated;
        });
    };
    const handleOnRecording = (recording) => {
        setIsRecording(recording);
    }
    const handleOnTranscribing = (transcribing) => {
        setIsTranscribing(transcribing);
    }    
    const handleTranscribed = (output) => {
        handleAnswerChange(output);
    };

    const handleNext = () => {
        if (questionSeq < totalQuestions - 1) {
            setquestionSeq(prev => prev + 1);
        }
    };
    // const handlePrevious = () => {
    //     if (questionSeq > 0) {
    //         setquestionSeq(prev => prev - 1);
    //     }
    // };
    const handleSubmit = async () => {
        // console.log(JSON.stringify(questions));
        // debugger;

        onSubmit({ ...interview, answeredQuestions: questions });
    };

    const isQuestionAnswered = () => {
        return (questions[questionSeq]?.candidateAnswer?.trim())
    }


    return (
        <>
            <div className="min-vh-100">
                <div className="p-2">
                    {/* Question Card */}
                    <div className="row justify-content-center">
                        <div className="col-lg-10 col-xl-10 col-sm-12">
                            <div className="card shadow-sm p-4 border-secondary">
                                <div className="row">
                                    <div className="col">
                                        <p className="mb-0 fs-6">Applicant: {interview.applicant?.firstName} {interview.applicant?.surName}</p>
                                    </div>
                                    <div className="col text-end">
                                        <p className="mb-0">{interview.role}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    {/* Progress indicator */}
                                    {isSaving && <LoadingBar color="danger" />}
                                    <div className="mb-4">
                                        <p className="text-muted mb-2">
                                            Question {questionSeq + 1} of {totalQuestions}
                                        </p>
                                        {/* Progress bar */}
                                        <div className="progress mb-3" style={{height: '8px'}}>
                                            <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${((questionSeq + 1) / totalQuestions) * 100}%` }}
                                                aria-valuenow={questionSeq + 1}
                                                aria-valuemin="0"
                                                aria-valuemax={totalQuestions}
                                            ></div>
                                        </div>
                                    </div> 

                                    {/* Question */}
                                    <div className="mb-4">
                                        {/* <h3 className="fw-semibold text-dark mb-3">
                                            Question {questionSeq + 1}:
                                        </h3> */}
                                        <div className="border rounded p-3 bg-light mb-3">
                                            <span className="mb-0 text-dark fs-6">
                                                { currentQuestion?.question }
                                            </span>
                                        </div>
                                        
                                        {/* Answer Text Area */}
                                        <div className="text-center">
                                            <Transcriber
                                                onTranscribed={handleTranscribed}
                                                onTranscribing={handleOnTranscribing}
                                                onRecording={handleOnRecording}
                                                isSaving={isSaving}
                                            />                                    
                                        </div>
                                        <div>
                                            <label htmlFor="answerTextArea" className="form-label">
                                                Your Answer:
                                            </label>
                                            <textarea id="answerTextArea" className="form-control" rows="6" placeholder="Type your answer here..."
                                                value={questions[questionSeq]?.candidateAnswer || ""}
                                                onChange={(e) => handleAnswerChange(e.target.value)}
                                                disabled={isRecording || isSaving}
                                            />
                                        </div>
                                    </div>

                                    {isSaving && <LoadingBar color="danger" />}

                                    {/* Navigation Button */}
                                    <div className="row">
                                        <div className="col-12 text-end">
                                            {/* // determine button text */}
                                            {questionSeq === totalQuestions - 1 ? 
                                                (
                                                <button onClick={handleSubmit} disabled={isSaving || !isQuestionAnswered() } className="btn btn-success p-2">
                                                    <i className="bi bi-check-circle me-2"></i>
                                                    {isSaving ? "Submitting..." : "Submit Interview"}
                                                </button>
                                                ) : (
                                                <button
                                                    onClick={handleNext} className="btn btn-primary" disabled={ !isQuestionAnswered()}>
                                                    Next Question
                                                </button>
                                                )
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default QuestionaireForm;