import { useState } from "react";

const questions = [
  {
    question: "What is closure in JavaScript?",
    answer: "function remembers outer variables",
  },
  {
    question: "What is useEffect in React?",
    answer: "side effects",
  },
  {
    question: "Difference between var, let, const?",
    answer: "scope",
  },
];

function App() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const startInterview = () => {
    setStarted(true);
    setFinished(false);
    setScore(0);
    setCurrentQ(0);
    setMessages([
      { role: "bot", text: "Let’s begin! 🎯" },
      { role: "bot", text: questions[0].question },
    ]);
  };

  const restart = () => {
    setStarted(false);
    setMessages([]);
    setInput("");
    setScore(0);
    setCurrentQ(0);
    setFinished(false);
  };

  const checkAnswer = () => {
    if (!input) return;

    const userMessage = { role: "user", text: input };
    const correct = questions[currentQ].answer;

    let feedback = "❌ Needs improvement.";
    let newScore = score;

    if (input.toLowerCase().includes(correct)) {
      feedback = "✅ Good answer!";
      newScore = score + 1;
      setScore(newScore);
    }

    const botFeedback = { role: "bot", text: feedback };

    const nextIndex = currentQ + 1;

    if (nextIndex < questions.length) {
      setCurrentQ(nextIndex);
      setMessages((prev) => [
        ...prev,
        userMessage,
        botFeedback,
        { role: "bot", text: questions[nextIndex].question },
      ]);
    } else {
      setFinished(true);
      setMessages((prev) => [
        ...prev,
        userMessage,
        botFeedback,
        {
          role: "bot",
          text: `🎉 Interview finished! Score: ${newScore}/${questions.length}`,
        },
      ]);
    }

    setInput("");
  };

  const progress = ((currentQ + (finished ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-900 to-black text-white">

      {/* Header */}
      <div className="p-4 text-center text-xl font-bold border-b border-gray-800">
        🎯 Frontend Interview Simulator
      </div>

      {/* Landing */}
      {!started && (
        <div className="flex flex-col items-center justify-center flex-1 gap-4 animate-fadeIn">
          <h1 className="text-3xl font-bold">Practice Frontend Interviews</h1>
          <p className="text-gray-400">Test your knowledge & get feedback</p>
          <button
            onClick={startInterview}
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-500 transition"
          >
            Start Interview
          </button>
        </div>
      )}

      {/* Chat UI */}
      {started && (
        <>
          {/* Progress Bar */}
          <div className="h-2 bg-gray-800">
            <div
              className="h-2 bg-blue-500 transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Question Counter */}
          <div className="text-center text-sm text-gray-400 p-1">
            Question {Math.min(currentQ + 1, questions.length)} / {questions.length}
          </div>

          {/* Chat */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl max-w-xs animate-fadeIn ${
                  msg.role === "user"
                    ? "bg-blue-600 ml-auto"
                    : "bg-gray-800"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          {!finished && (
            <div className="flex p-3 gap-2 border-t border-gray-800">
              <input
                className="flex-1 p-2 rounded bg-gray-800 text-white outline-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your answer..."
              />
              <button
                onClick={checkAnswer}
                className="bg-green-600 px-4 rounded hover:bg-green-500"
              >
                Submit
              </button>
            </div>
          )}

          {/* End Screen */}
          {finished && (
            <div className="p-4 text-center">
              <button
                onClick={restart}
                className="bg-purple-600 px-6 py-2 rounded hover:bg-purple-500"
              >
                Restart Interview 🔄
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
