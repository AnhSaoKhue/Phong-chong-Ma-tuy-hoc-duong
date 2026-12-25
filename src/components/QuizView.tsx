import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Printer, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { audioEngine } from '../utils/audioEngine';

type ExamFilter = 1 | 2 | 3 | 'all';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizView() {
  const [selectedSet, setSelectedSet] = useState<ExamFilter>(1);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  const questions = useMemo(
    () =>
      selectedSet === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.examSet === selectedSet),
    [selectedSet]
  );

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scoreOutOf10 =
    questions.length > 0 ? ((correctCount / questions.length) * 10).toFixed(1) : '0.0';

  const handleSelectOption = (questionId: number, optionIdx: number, correctIndex: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    if (optionIdx === correctIndex) {
      audioEngine.playSfx('success');
    } else {
      audioEngine.playSfx('alert');
    }
  };

  const resetCurrentSet = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1A36] tracking-tight">
            Kiểm tra kiến thức (Đề số 01 · 02 · 03)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Toàn bộ 30 câu hỏi trắc nghiệm chính thức kèm đáp án và giải thích của Trường THCS Tân Dĩnh năm học 2026–2027.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <div className="inline-flex items-center gap-1 rounded-xl bg-slate-200/75 p-1">
            {([1, 2, 3, 'all'] as ExamFilter[]).map((setId) => (
              <button
                key={String(setId)}
                type="button"
                onClick={() => setSelectedSet(setId)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedSet === setId
                    ? 'bg-white text-[#0B57D0] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {setId === 'all' ? 'Tất cả 30 câu' : `Đề số 0${setId}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Score Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white border border-[#DCE4F0] p-4">
          <p className="text-xs font-semibold text-slate-500">Đã trả lời</p>
          <p className="font-mono text-2xl font-extrabold text-[#0A1A36] mt-1 tabular-nums">
            {answeredCount}/{questions.length}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#DCE4F0] p-4">
          <p className="text-xs font-semibold text-slate-500">Trả lời đúng</p>
          <p className="font-mono text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {correctCount} câu
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#DCE4F0] p-4">
          <p className="text-xs font-semibold text-slate-500">Điểm quy đổi (thang 10)</p>
          <p className="font-mono text-2xl font-extrabold text-[#0B57D0] mt-1 tabular-nums">
            {scoreOutOf10}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#DCE4F0] p-4 flex flex-col justify-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setShowAnswerKey((v) => !v)}
            className="text-xs font-bold text-[#0B57D0] hover:underline text-left"
          >
            {showAnswerKey ? 'Ẩn đáp án gợi ý' : 'Hiện toàn bộ đáp án'}
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={resetCurrentSet}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Làm lại
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              <Printer className="h-3.5 w-3.5" /> In đề
            </button>
          </div>
        </div>
      </div>

      {/* Completion banner */}
      {answeredCount === questions.length && questions.length > 0 && (
        <div className="rounded-2xl bg-gradient-to-r from-[#0B57D0] to-[#059669] p-5 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Award className="h-11 w-11 text-[#FACC15] shrink-0" />
            <div>
              <h2 className="font-display text-xl font-extrabold">
                Hoàn thành bài kiểm tra: {scoreOutOf10}/10 điểm!
              </h2>
              <p className="text-sm text-sky-100 mt-0.5">
                {correctCount === questions.length
                  ? 'Xuất sắc! Em đã nắm vững toàn bộ kiến thức phòng, chống ma túy.'
                  : 'Tuyệt vời! Xem phần giải thích bên dưới để ghi nhớ chắc hơn nhé.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetCurrentSet}
            className="rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#0B57D0] hover:bg-sky-50 whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            Luyện lại bộ đề này
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isRevealed = picked !== undefined || showAnswerKey;
          const isCorrect = picked === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-2xl bg-white border border-[#DCE4F0] p-5 shadow-sm"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="font-mono text-sm font-extrabold text-[#0B57D0] bg-[#EEF4FF] rounded-lg px-2.5 py-1 shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Đề số 0{q.examSet}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0A1A36] mt-0.5">
                    {q.question}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const chosenThis = picked === optIdx;
                  const isRightOpt = q.correctIndex === optIdx;

                  let btnClass = 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100';
                  if (isRevealed && isRightOpt) {
                    btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                  } else if (chosenThis && !isRightOpt) {
                    btnClass = 'border-rose-400 bg-rose-50 text-rose-950 font-bold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(q.id, optIdx, q.correctIndex)}
                      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${btnClass}`}
                    >
                      <span className="font-mono font-extrabold shrink-0">{LETTERS[optIdx]}.</span>
                      <span className="flex-1">{opt}</span>
                      {isRevealed && isRightOpt && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {chosenThis && !isRightOpt && (
                        <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isRevealed && (
                <div
                  className={`mt-3 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium ${
                    picked === undefined
                      ? 'bg-sky-50 text-sky-900 border border-sky-200'
                      : isCorrect
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-950 border border-amber-200'
                  }`}
                >
                  <strong>Đáp án đúng: {LETTERS[q.correctIndex]}.</strong> {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
