// initialization
let pageWidth = 0;

let htmlScore = 0;
let cssScore = 0;
let jsScore = 0;
let averageScore = 0;

//       const arraysEqualUnordered = (arr1, arr2) => {
//   if (arr1.length !== arr2.length) return false;
//   return arr1.sort().every((val, index) => val === arr2.sort()[index]);
// }

const arraysEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;
  return arr1.every((val, index) => val === arr2[index]);
}

const answers =[
  {"question1": "Hyper Text Markup Language"},
  {"question2": "<h1> Welcome </h1>"},
  {"question3": "Tim Berners-Lee"},
  {"question4": "<!DOCTYPE html>"},
  {"question5": "<h1>"},
  {"question6": ['The world wide web consortium']},
  {"question7": "p"},
  {"question8": "A selector and a declaration block"},
  {"question9": "#"},
  {"question10": "Selects all HTML elements on the page"},
  {"question11": ["p.highlight"]},
  {"question12": "/* This is a comment */"},
  {"question13": "Brendan Eich"},
  {"question14": ["const name = \" John \"", "var name = \" John \""]},
  {"question15": ["number"]},
  {"question16": "push()"},
  {"question17": "53"},
  {"question18": ["for loop", "while loop", "do...while loop"]}
]


// element extraction
const pageContainer = document.querySelector(".pageContainer");
const questionWidth = pageContainer.clientWidth;
const questions = document.querySelectorAll(".question");
const questionCount = questions.length;

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const submitBtn = document.querySelector(".submit");

// Update button states based on the current question
const updateButtonStates = () => {
  const currentIndex = Math.abs(pageWidth) / (questionWidth + 32);

  // Disable "Previous" button on the first question
  prevBtn.disabled = currentIndex === 0;

  // Disable "Next" button on the last question
  nextBtn.disabled = currentIndex === questionCount - 1;

  // Show "Submit" button only on the last question
  submitBtn.style.display =
    currentIndex === questionCount - 1 ? "inline-block" : "none";
}

// next button
nextBtn.addEventListener("click", (event) => {
  event.preventDefault();

  if (Math.abs(pageWidth) < (questionCount - 1) * (questionWidth + 32)) {
    pageWidth -= questionWidth + 32;
    pageContainer.style.marginLeft = pageWidth + "px";
    updateButtonStates();
  }
});

// previous button
prevBtn.addEventListener("click", (event) => {
  event.preventDefault();

  if (pageWidth < 0) {
    pageWidth += questionWidth + 32;
    pageContainer.style.marginLeft = pageWidth + "px";
    updateButtonStates();
  }
});

// submit Cbt button
submitBtn.addEventListener("click", (event) => {
  event.preventDefault();

  // htmlScore = 0;
  // cssScore = 0;
  // jsScore = 0;


  // Loop through questions and check selected answers
  // let index = 0
  // questions.forEach((question) => {
  //   const selectedOption = question.querySelector('input:checked');

  //   // Get the topic of this question
  //   const topic = question.dataset.topic;
  //   const inputType = question.dataset.input;

  //   console.log(`this is the current element ${inputType}`)
    
  //  if (inputType == "select") {

  //  } else if (inputType == "radio") {
    
  //  } else if(inputType == "check"){

  //  }

  //   // Check if input value is "c" (correct)
  //   if (selectedOption.value === "C") {
  //     if (topic === "html") {
  //       htmlScore++; // Add 1 to HTML score
  //     }
  //     if (topic === "css") {
  //       cssScore++; // Add 1 to CSS score
  //     }
  //     if (topic === "js") {
  //       jsScore++; // Add 1 to JS score
  //     }
  //   }
  // });

  // final result display

  totalScore = 0
  
  for (let index = 0; index < questionCount; index++) {

// console.log(`This is the question index answers.question${index + 1}`)

    const question = questions[index];
    const answer = answers[index]

    let questionValue = ""
    const inputType = question.dataset.input 
    const topic = question.dataset.topic;
    if (inputType === "radio") {
      // Extract your radio value
      const selectedOption = question.querySelector('input:checked').value;
       console.log(`question aswer = ${selectedOption}`);
       console.log(`db answer: ${answers[index][`question${index + 1}`]}`);
       if (selectedOption == answers[index][`question${index + 1}`]) {
        console.log(`answer matched`)
        totalScore++;
      }

    } else if(inputType === "checkbox") {
      // Extract Your Checkbox Value
      // console.log(`The checkbox class >>> ans${index + 1}`)
      const ansArray = []
      const selectednputOptions = question.querySelectorAll(`.ans${index + 1}:checked`).forEach(selectednput => ansArray.push(selectednput.value))
      console.log(ansArray)
      const correctAnswer = answers[index][`question${index + 1}`]
      
      console.log(correctAnswer);

      if (arraysEqual(ansArray, correctAnswer)) {
        console.log(`answer matched`)
        totalScore++;
      }

    } else if( inputType === "select"){
      // Extract Your Select Option Value
      const selectedOption = question.querySelector(`.ans${index + 1}`).value;
      console.log(`question aswer = ${selectedOption}`);
       console.log(`db answer: ${answers[index][`question${index + 1}`]}`);

      if (selectedOption == answers[index][`question${index + 1}`]) {
        console.log(`answer matched`)
        totalScore++;
      }

    } else{
      // Defaults lie here
      console.log("Where You see input??????????")
    }


  }

    alert(`you scored ${totalScore}`);

  // alert(
  //   `You scored ${htmlScore}/6 in HTML\n` +
  //   `You scored ${cssScore}/6 in CSS\n` +
  //   `You scored ${jsScore}/6 in JavaScript`
  // );

  // averageScore = htmlScore + cssScore + jsScore;
  // console.log(averageScore);

  // if (((htmlScore > 3) && (cssScore > 3) && (jsScore > 3)) && (averageScore > 11)) {
  //   alert("Congratulations🎉, You have passed the test")
  // } else {
  //   alert("Oops, better luck next time")
  // }

}

);
updateButtonStates();
