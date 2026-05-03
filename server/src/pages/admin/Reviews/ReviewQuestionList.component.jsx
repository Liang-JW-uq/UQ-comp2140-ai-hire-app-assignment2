import React from 'react';

const ReviewQuestionList = ({ answeredQuestions = [] }) => {
  const getDifficultyBadgeClass = (difficulty) => {
      switch (difficulty?.toLowerCase()) {
          case 'Easy':
              return 'badge bg-success';
          case 'Intermediate':
              return 'badge bg-warning text-dark';
          case 'Advanced':
              return 'badge bg-wa text-dark';
      }
  };

    return (
          <div className="list-group">
              {
              answeredQuestions.map((item, index) => {
                  return (
                      <div key={item.id || index} className="list-group-item mb-4 border rounded p-3">
                        <div className="d-flex align-items-center mb-3">
                            <div className="me-3 border rounded d-flex align-items-center justify-content-center"
                              style={{ minWidth: '50px', minHeight: '50px', flexShrink: 0 }}
                            >
                                <span>{item.score ?? 0}</span>
                            </div>

                          <span className="fw-semibold flex-grow-1">{item.question}</span>
                          <span className={`ms-2 ${getDifficultyBadgeClass(item.difficulty)}`}>
                              {item.difficulty}
                          </span>
                        </div>

                        {/* Candidate Answer */}
                        <div className="mb-3 pb-2 border-bottom">
                            <span>Candidate Answer:</span>
                            <div className="mt-1 fw-bold text-success">
                                {item.candidateAnswer}
                            </div>
                        </div>

                        {/* Model Answer */}
                        <div className="mb-3 pb-2 border-bottom">
                            <strong>Model Answer:</strong>
                            <div className="mt-1">
                                {item.modelAnswer}
                            </div>
                        </div>

                        {/* Feedback */}
                        {item.feedback && (
                            <div className="mb-3 pb-2 border-bottom">
                                <strong>Feedback:</strong>
                                <div className="mt-1">{item.feedback}</div>
                            </div>
                        )}
                      </div>
                  );
                })
              }
        </div>
    );
};

export default ReviewQuestionList;
