// 簡易クイズアプリ（React + Tailwind）
// このコードは、1問ずつランダムに出題され、ユーザーが回答を入力し、正誤判定を受けるシンプルなUIを実装しています。

import { useState } from "react";

const quizData = [
  {
    question: "ペリー来航は何年？",
    answer: "1853年"
  },
  {
    question: "球の体積の公式は？",
    answer: "\u0004/3πr^3"
  },
  {
    question: "“run”の過去形は？",
    answer: "ran"
  },
  {
    question: "水は何度で凍る？",
    answer: "0℃"
  },
  {
    question: "『走る』は何動詞？",
    answer: "五段動詞"
  }
];

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const currentQuiz = quizData[currentIndex];

  const handleSubmit = () => {
    if (userAnswer.trim() === currentQuiz.answer) {
      setFeedback("✅ 正解！よくできました。");
    } else {
      setFeedback(`❌ 残念！正解は「${currentQuiz.answer}」です。`);
    }
  };

  const handleNext = () => {
    const nextIndex = Math.floor(Math.random() * quizData.length);
    setCurrentIndex(nextIndex);
    setUserAnswer("");
    setFeedback("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">🎓 中学一問一答</h1>
        <p className="text-lg mb-4">{currentQuiz.question}</p>

        <input
          type="text"
          className="w-full p-2 border border-gray-300 rounded mb-4"
          placeholder="ここに答えを入力"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 mb-2"
        >
          回答する
        </button>

        {feedback && (
          <div className="text-center mb-4 text-lg">{feedback}</div>
        )}

        <button
          onClick={handleNext}
          className="w-full bg-gray-200 py-2 rounded hover:bg-gray-300"
        >
          次の問題 ➡️
        </button>
      </div>
    </div>
  );
}
