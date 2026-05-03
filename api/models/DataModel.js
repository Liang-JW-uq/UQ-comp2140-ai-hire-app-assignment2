/**
 *    --- applicants
 *    --- templates
 *        --- (subcollection) questions
 *    --- interviews
 *        --- (subcollection) answeredQuestions
 */


/**
*/
class Applicant {
    constructor(id, firstName, surName, phoneNo, email) {
        this.id = id;
        this.firstName = firstName;
        this.surName = surName;
        this.phoneNo = phoneNo;
        this.email = email;1
    }
}

/**
*/
class Template {
    constructor(id, title, role, description, status, questions = []) {
        this.id = id;
        this.title = title;
        this.role = role;
        this.description = description;
        this.status = status;

        this.questions = questions; // array of Question objects
    }
}


/**
*/
class Question {
    constructor(id, templateId, question, difficulty) {
        this.id = id;
        this.templateId = templateId;
        this.question = question;
        this.difficulty = difficulty;
    }
}

/**
*/
class Interview {

    constructor(id, applicantId, templateId, title, role, description, overallScore, summary, status, sentiment, sentimentScore, answeredQuestions = []) {
        this.id = id;
        this.applicantId = applicantId;
        this.templateId = templateId;
        this.title = title;
        this.role = role;
        this.description = description;
        this.overallScore = overallScore;
        this.summary = summary;
        this.status = status;           // Not Started, Completed
        this.sentiment = sentiment;
        this.sentimentScore = sentimentScore;

        this.answeredQuestions = answeredQuestions; // Storing subcollection of AnsweredQuestion objects
    }
}

/**
*/
class AnsweredQuestion {
    constructor(id, interviewId, question, difficulty, candidateAnswer, modelAnswer, feedback, score) {
        this.id = id;
        this.interviewId = interviewId;
        this.question = question;
        this.difficulty = difficulty;
        this.candidateAnswer = candidateAnswer;
        this.modelAnswer = modelAnswer;
        this.feedback = feedback;
        this.score = score;
    }
}


export { Applicant, Interview, Question, Template, AnsweredQuestion };