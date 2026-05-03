
const InterviewQuestionsList = ({ answeredQuestions }) => {
    const getDifficultyBadgeClass = (difficulty) => {
        switch (difficulty) {
          case 'Easy':
            return 'badge bg-success';
          case 'Intermediate':
            return 'badge bg-warning text-dark';
          case 'Advanced':
            return 'badge bg-danger';
        }
    };

    if (!answeredQuestions || answeredQuestions.length === 0) {
        return (
            <div className="text-center py-4">
                <i className="bi bi-question-circle" style={{ fontSize: '2rem' }}></i>
                <p className="mt-2">No questions available</p>
            </div>
        );
    }

    return (
        <ul className="list-group">
            {answeredQuestions.map((item, index) => (
                <li key={item.id || index} className="list-group-item mb-2">
                    <div>
                        <strong>Q{index + 1}:</strong> {item.question}
                    </div>
                    <div className="mt-1">
                        <span className={getDifficultyBadgeClass(item.difficulty)}>
                            {item.difficulty || 'Unspecified'}
                        </span>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default InterviewQuestionsList;
