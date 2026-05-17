'use client';

import { useState } from 'react';
const QUESTION =
  '請說明 React 中 useEffect 與 useLayoutEffect 的差異，以及各自適合的使用情境。';

export default function Home() {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!answer.trim()) return;

    setIsLoading(true);
    setFeedback('');

    try {
      const response = await fetch('/api/interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: QUESTION, answer }),
      });

      if (!response.ok) {
        throw new Error('API 呼叫失敗');
      }

      const data = await response.json();
      setFeedback(data.text);
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? `發生錯誤:${error.message}`
          : '發生未知錯誤,請稍後再試',
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-white-900">AI 前端面試官</h1>
        <p className="mt-2 text-sm text-gray-500">
          回答下方的題目,AI 會替你給回饋。
        </p>
      </header>

      <section className="mb-6 rounded-lg border border-gray-200 bg-white p-5">
        <h2 className="mb-2 text-sm font-medium text-gray-500">題目</h2>
        <p className="text-base leading-relaxed text-gray-900">{QUESTION}</p>
      </section>

      <section className="mb-6">
        <label
          htmlFor="answer"
          className="mb-2 block text-sm font-medium text-white-700"
        >
          你的回答
        </label>
        <textarea
          id="answer"
          rows={8}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={isLoading}
          placeholder="把你的答案寫在這裡..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50 disabled:text-gray-400"
        />
      </section>

      <section className="mb-8">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading || !answer.trim()}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {isLoading ? 'AI 評估中⋯⋯' : '提交答案'}
        </button>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-medium text-white-500">AI 回饋</h2>
        <div className="min-h-[120px] whitespace-pre-wrap rounded-lg border border-dashed border-gray-300 bg-gray-50 p-5">
          {feedback ? (
            <p className="text-base leading-relaxed text-gray-900">{feedback}</p>
          ) : (
            <p className="text-sm text-gray-400">
              提交答案後,AI 的回饋會出現在這裡。
            </p>
          )}
        </div>
      </section>
    </main>
  );
}