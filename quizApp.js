const questions = [
    {
       "Question": "Question 1 text.",
       "Answer 1": "Answer 1 text.",
       "Answer 2": "Answer 2 text.",
       "Answer 3": "Answer 3 text.",
       "Answer 4": "Answer 4 text.",
       "Correct Answer": 4
    },
    {
       "Question": "Question 2 text.",
       "Answer 1": "Answer 1 text.",
       "Answer 2": "Answer 2 text.",
       "Answer 3": "Answer 3 text.",
       "Answer 4": "Answer 4 text.",
       "Correct Answer": 1
    },
    {
       "Question": "Question 3 text.",
       "Answer 1": "Answer 1 text.",
       "Answer 2": "Answer 2 text.",
       "Answer 3": "Answer 3 text.",
       "Answer 4": "Answer 4 text.",
       "Correct Answer": 2
    },
    {
       "Question": "Question 4 text.",
       "Answer 1": "Answer 1 text.",
       "Answer 2": "Answer 2 text.",
       "Answer 3": "Answer 3 text.",
       "Answer 4": "Answer 4 text.",
       "Correct Answer": 3
    },
];

const question = document.getElementById("question-text");
const answerOne = document.getElementById("A1");
const answerTwo = document.getElementById("A2");
const answerThree = document.getElementById("A3");
const answerFour = document.getElementById("A4");
const feedback = document.getElementById("feedback");
const nextQuestion = document.getElementById("next-question");

answerOne.addEventListener('click', () => {
    //check to see if I'm the right answer
    //create an object thats true or false called correct

    //if i am the right answer, update the feedback object with positive feedback
   if (correct) {
    feedback.textContent = "Correct! Go to the next question."

   } else {
        //if i am not the right answer, update the feedback object with negative feedback

        feedback.textContent = "Wrong!"

   }
   //disable all event listeners
});
answerTwo.addEventListener('click', () => {});
answerThree.addEventListener('click', () => {});
answerFour.addEventListener('click', () => {});