import { useState, useCallback, useRef } from "react";
import * as jwtDecode from "jwt-decode";

import ResultModal from "./ResultModal";
import SelectedTopic from "./SelectTopic";

const topics = ['Calculus', 'Programming', 'Networking', 'Computer Hardware', 'Database'];

// eslint-disable-next-line react/prop-types
export default function NewExam() {
  const [questions, setQuestions] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [score, setScore] = useState(null);
  const [answers, setAnswers] = useState({});
  const [load, setLoad] = useState(false);
  const dialog = useRef();

  const handleStartQuiz = useCallback(async () => {
    setLoad(true)
    try {
      const response = await fetch("http://localhost:3000/questions", {
        method: 'POST',
        body: JSON.stringify({ selectedTopic }),
        headers: {
          "Content-Type": "application/json"
        }
      });
      const data = await response.json();
      console.log("Data is" + data);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      if (data.candidates && data.candidates.length > 0) {
        let textResponse = data.candidates[0].content.parts[0].text.trim();
        textResponse = textResponse.replace(/```json/g, "").replace(/```/g, "").trim();

        if (!textResponse.startsWith("{") && !textResponse.startsWith("[")) {
          throw new Error("Invalid JSON format: Response does not start with '{' or '['");
        }

        const questions = JSON.parse(textResponse);
        const newQuestions = questions.questions

        console.log("Extracted Questions:", newQuestions);

        setQuestions(newQuestions || []);
        setLoad(false)

        return newQuestions;
      } else {
        console.error("No valid response from API");
      }
    }
    // eslint-disable-next-line no-unused-vars
    catch (error) {
      console.error("Error fetching the questions")
    }
  }, [selectedTopic]);

  console.log(answers);

  const handleAnswerChange = (index, answer) => {
    setAnswers({ ...answers, [index]: answer });
  };

  const submitExam = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const studentId = localStorage.getItem('userId');

      const response = await fetch("http://localhost:3000/evaluate-answers", {
        method: 'POST',
        body: JSON.stringify({
          answers,
          questions,
          selectedTopic,
          studentId
        }),
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        console.log(answers)
        const responseData = await response.json()
        setScore(responseData.score);

        dialog.current.showModal()
        console.log(score)
        console.log(responseData)
      } else {
        const data = await response.json()
        console.log(data)
      }
    } catch (error) {
      console.error("Error submitting answers:", error);
    }
  }, [answers, questions, selectedTopic]);

  return (
    <>
      <div className="max-w-md mx-auto pt-6 pb-6 px-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">Select a Topic</h2>
        <div className="flex flex-col gap-2">
          {topics.map((topic) => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`w-full px-4 py-3 rounded-md transition-colors text-center
                ${
                  selectedTopic === topic
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {selectedTopic && (
          <p className="mt-4 text-lg font-medium text-center">
            Selected Topic: <span className="text-blue-600">{selectedTopic}</span>
          </p>
        )}
        {selectedTopic && (
          <div className="text-center mt-4">
            <button 
              onClick={handleStartQuiz}
              className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors"
            >
              Start Quiz
            </button>
          </div>
        )}
      </div>

      {load && (
        <div className="text-center mt-10">
          <p className="text-lg font-medium">
            <b>Loading questions. Please wait...</b>
          </p>
        </div>
      )}

      {questions.length > 0 && (
        <main className="max-w-4xl mx-auto mt-8 p-6 bg-white shadow-lg rounded-lg">
          <ResultModal finalScore={score} ref={dialog} />
          <h2 className="text-xl text-stone-950 mb-6 text-center">
            <b>Answer the questions below</b>
          </h2>

          {questions.map((q, index) => (
            <div key={index} className="question-container mb-6 p-4 border-b border-gray-200 last:border-0">
              <p className="font-semibold mb-3">
                Q{index + 1}: {q.question}
              </p>
              <ul className="space-y-2">
                {Object.entries(q.options).map(([key, value]) => (
                  <li key={key}>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={key}
                        className="mr-2"
                        checked={answers[index] === key}
                        onChange={() => handleAnswerChange(index, key)}
                      />
                      <span>{key}: {value}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="text-center mt-8">
            <button
              onClick={submitExam}
              className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 transition-colors text-lg"
            >
              Submit Exam
            </button>
          </div>
        </main>
      )}
    </>
  )
}