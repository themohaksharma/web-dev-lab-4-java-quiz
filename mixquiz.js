const quizQuestions = [
    {
        question: "Which color of traffic light means STOP?",
        answer: "red"
    },
    {
        question: "Which color of traffic light means GO?",
        answer: "green"
    },
    {
        question: "Which color tells drivers to slow down and prepare to stop?",
        answer: "yellow"
    },
    {
        question: "What is the marked area where pedestrians cross the road called?",
        answer: "zebra crossing"
    },
    {
        question: "What should a two-wheeler rider wear to protect their head?",
        answer: "helmet"
    }
];

function runQuiz() {
    let score = 0;

   
    for (let i = 0; i < quizQuestions.length; i++) {

       
        const userAnswer = prompt(quizQuestions[i].question);

        
        const normalizedAnswer = userAnswer === null
            ? ""
            : userAnswer.toLowerCase().trim();

       
        if (normalizedAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! Correct answer is: " +
                quizQuestions[i].answer);
        }
    }

   
    alert("Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length);
}


runQuiz();
