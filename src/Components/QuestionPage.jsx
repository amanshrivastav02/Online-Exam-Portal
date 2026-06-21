import React, { useState } from 'react';
import './QuestionPage.css';

const questions = [
  {
    id: 1,
    question: "Which of the following best describes an array?",
    options: ["A hierarchical data structure", "Container of objects of similar types", "Container of objects of mixed types", "A non-linear data structure"],
    answer: "Container of objects of similar types",
  },
  {
    id: 2,
    question: "What is the time complexity of accessing an element in an array by its index?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
    answer: "O(1)",
  },
  {
    id: 3,
    question: "In general, the index of the first element in an array is:",
    options: ["1", "0", "-1", "Depends on the language"],
    answer: "0",
   
  },
  {
    id: 4,
    question: "What is the memory address of the first element of an array called?",
    options: ["Floor address", "Foundation address", "First address", "Base address"],
    answer: "Base address",
    
  },
  {
    id: 5,
    question: "Which of these is a disadvantage of using a standard array?",
    options: ["Fast access time", "Fixed size", "Random access", "Homogeneous elements"],
    answer: "Fixed size",
   
  },
  {
    id: 6,
    question: "A two-dimensional array is often referred to as a:",
    options: ["Stack", "Matrix", "Queue", "Linked List"],
    answer: "Matrix",
    
  },
  {
    id: 7,
    question: "Which operation is most inefficient for a large array?",
    options: ["Accessing the last element", "Insertion at the end", "Insertion at the beginning", "Updating an element"],
    answer: "Insertion at the beginning",
    
  },
  {
    id: 8,
    question: "What is a 'Jagged Array'?",
    options: ["An array with negative indices", "An array with different sized sub-arrays", "An array that is not initialized", "An array of odd numbers only"],
    answer: "An array with different sized sub-arrays",
   
  },
  {
    id: 9,
    question: "Which data structure is typically used to implement a Simple Queue?",
    options: ["Stack", "Binary Tree", "Array", "Graph"],
    answer: "Array",
   
  },
  {
    id: 10,
    question: "What happens if you try to access an index outside the bounds of an array in Java?",
    options: ["It returns null", "It returns 0", "ArrayIndexOutOfBoundsException", "Compilation error"],
    answer: "ArrayIndexOutOfBoundsException",
   
  },
  {
    id: 11,
    question: "The process of accessing each element of an array exactly once is known as:",
    options: ["Sorting", "Searching", "Traversing", "Merging"],
    answer: "Traversing",
   
  },
  {
    id: 12,
    question: "Which searching algorithm is most efficient for a sorted array?",
    options: ["Linear Search", "Binary Search", "Bubble Search", "Recursive Search"],
    answer: "Binary Search",
   
  },
  {
    id: 13,
    question: "In C, if 'arr' is an array, what is the equivalent of 'arr[i]' using pointer notation?",
    options: ["*arr + i", "*(arr + i)", "&(arr + i)", "arr + i"],
    answer: "*(arr + i)",
   
  },
  {
    id: 14,
    question: "Which of the following cannot store non-homogeneous data elements?",
    options: ["Arrays", "Records", "Structures", "Objects"],
    answer: "Arrays",
   
  },
  {
    id: 15,
    question: "What is the result of applying 'sizeof' to an array in C/C++?",
    options: ["Number of elements", "Size of the array in bytes", "Size of the first element", "Memory address"],
    answer: "Size of the array in bytes",
    
  },
  {
    id: 16,
    question: "What is a 'Sparse Matrix'?",
    options: ["A matrix with no elements", "A matrix with mostly non-zero values", "A matrix with mostly zero values", "A diagonal matrix"],
    answer: "A matrix with mostly zero values",
   
  },
  {
    id: 17,
    question: "Which memory area is typically used to store a dynamically allocated array?",
    options: ["Stack", "Heap", "Register", "Cache"],
    answer: "Heap",
    
  },
  {
    id: 18,
    question: "What is the worst-case time complexity of Linear Search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answer: "O(n)",
   
  },
  {
    id: 19,
    question: "Which algorithm is commonly used to find the majority element in an array?",
    options: ["Quick Sort", "Boyer-Moore Voting Algorithm", "Merge Sort", "Binary Search"],
    answer: "Boyer-Moore Voting Algorithm",
   
  },
  {
    id: 20,
    question: "In a 2D array A[row][col], row-major order means elements are stored:",
    options: ["Column by column", "Row by row", "Diagonally", "Randomly"],
    answer: "Row by row",
    
  }
];

function QuestionPage({ user, onLogout }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (option) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: option
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let correctAnswers = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setShowResult(true);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setScore(0);
  };

  const getQuestionNumbers = () => {
    return questions.map((_, index) => index + 1);
  };

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="question-container">
        <div className="result-card">
          <h2>Test Completed!</h2>
          <div className="result-score">
            <span className="score-number">{score}</span>
            <span className="score-total">/ {questions.length}</span>
          </div>
          <p className="result-percentage">{percentage}%</p>
          <p className="result-message">
            {percentage >= 70 ? 'Excellent!' : percentage >= 50 ? 'Good job!' : 'Keep practicing!'}
          </p>
          <button className="btn-restart" onClick={handleRestart}>Take Test Again</button>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="question-container">
      <header className="question-header">
        <div className="header-left">
          <h1>Online Test</h1>
          <p>Welcome, {user?.fullname}</p>
        </div>
        <div className="header-right">
          <span className="question-progress">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <div className="question-content">
        <div className="question-sidebar">
          <div className="question-numbers">
            {getQuestionNumbers().map((num) => (
              <button
                key={num}
                className={`question-number ${answers[questions[num - 1].id] ? 'answered' : ''} ${currentQuestion === num - 1 ? 'current' : ''}`}
                onClick={() => setCurrentQuestion(num - 1)}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <div className="question-main">
          <div className="question-card">
            <h3 className="question-text">{questions[currentQuestion].question}</h3>
            <div className="options-list">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className={`option-btn ${answers[questions[currentQuestion].id] === option ? 'selected' : ''}`}
                  onClick={() => handleAnswerSelect(option)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="question-navigation">
            <button 
              className="btn-nav btn-prev" 
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              Previous
            </button>
            
            {currentQuestion === questions.length - 1 ? (
              <button 
                className="btn-submit-test" 
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < questions.length}
              >
                Submit Test
              </button>
            ) : (
              <button 
                className="btn-nav btn-next" 
                onClick={handleNext}
              >
                Next
              </button>
            )}
          </div>
          
          <div className="answered-count">
            Answered: {Object.keys(answers).length} / {questions.length}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionPage;
