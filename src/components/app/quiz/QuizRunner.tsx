"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { QUESTIONS } from "@/data/questions";
import { Badge, Button, GlassCard, ProgressBar } from "@/components/ui";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

export function QuizRunner() {
  const router = useRouter();
  const quiz = useAppStore((s) => s.quiz);
  const answer = useAppStore((s) => s.answerQuestion);
  const submit = useAppStore((s) => s.submitQuiz);
  const next = useAppStore((s) => s.nextQuestion);
  const reset = useAppStore((s) => s.resetQuiz);
  const setPipeline = useAppStore((s) => s.setPipelineStep);
  const setAssessmentStep = useAppStore((s) => s.setAssessmentStep);

  if (quiz.done) {
    return (
      <QuizResults
        onRestart={() => {
          reset();
          setPipeline(0);
          setAssessmentStep(0);
          router.push("/assessment");
        }}
        onDashboard={() => {
          setPipeline(5);
          router.push("/dashboard");
        }}
      />
    );
  }

  const q = QUESTIONS[quiz.currentQ];
  if (!q) return null;

  const progress =
    ((quiz.currentQ + (quiz.submitted ? 1 : 0)) / QUESTIONS.length) * 100;
  const selectedAnswer = quiz.answers[quiz.currentQ];

  return (
    <div className="mx-auto max-w-[660px]">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Step 05 · Assessment Agent
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-fg">
            Practice <span className="text-glow">Assessment</span>
          </h2>
        </div>
        <Badge variant="cyan" pulse>
          AssessmentAgent · Active
        </Badge>
      </div>

      {/* Progress */}
      <div className="mb-2 flex justify-between">
        <span className="font-mono text-[10px] text-muted">
          Q {quiz.currentQ + 1} / {QUESTIONS.length}
        </span>
        <span className="font-mono text-[10px] text-muted">
          {Object.keys(quiz.answers).length} answered
        </span>
      </div>
      <ProgressBar value={progress} className="mb-5" />

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.currentQ}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.2 }}
        >
          <GlassCard className="mb-3 px-5 py-5">
            <p className="font-display text-[17px] font-bold leading-relaxed text-fg">
              {q.question}
            </p>
          </GlassCard>

          {/* Options */}
          <div className="space-y-2">
            {q.options.map((opt, i) => (
              <QuizOption
                key={i}
                index={i}
                text={opt}
                selected={selectedAnswer === i}
                correct={quiz.submitted && i === q.correctIndex}
                wrong={quiz.submitted && selectedAnswer === i && i !== q.correctIndex}
                locked={quiz.submitted}
                onClick={() => !quiz.submitted && answer(quiz.currentQ, i)}
              />
            ))}
          </div>

          {/* Explanation */}
          {quiz.submitted && (
            <QuizExplanation text={q.explanation} />
          )}

          {/* Screen reader announcement */}
          <div className="sr-only" aria-live="assertive" aria-atomic="true">
            {quiz.submitted &&
              (selectedAnswer === q.correctIndex
                ? "Correct answer."
                : `Incorrect. The correct answer is ${q.options[q.correctIndex]}.`)}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Actions */}
      <div className="mt-5">
        {!quiz.submitted ? (
          <Button
            size="sm"
            onClick={submit}
            disabled={selectedAnswer === undefined}
          >
            Check Answer
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => next(QUESTIONS.length)}
          >
            {quiz.currentQ < QUESTIONS.length - 1
              ? "Next Question →"
              : "See Results →"}
          </Button>
        )}
      </div>
    </div>
  );
}

/* ── Option card ─────────────────────────────────────── */

function QuizOption({
  index,
  text,
  selected,
  correct,
  wrong,
  locked,
  onClick,
}: {
  index: number;
  text: string;
  selected: boolean;
  correct: boolean;
  wrong: boolean;
  locked: boolean;
  onClick: () => void;
}) {
  const letter = String.fromCharCode(65 + index);

  return (
    <GlassCard
      className={cn(
        "flex items-center gap-3 px-4 py-3",
        !locked && "cursor-pointer",
        correct && "!border-primary/55 !bg-primary/10",
        wrong && "!border-danger/55 !bg-danger/[0.08]",
        selected && !correct && !wrong && "!border-glow/40 !bg-glow/[0.06]",
      )}
      onClick={onClick}
      role="radio"
      aria-checked={selected}
      tabIndex={locked ? -1 : 0}
      onKeyDown={(e) => !locked && (e.key === "Enter" || e.key === " ") && onClick()}
    >
      <div
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px]",
          "font-mono text-[11px] font-bold transition-all",
          correct && "border-primary text-primary",
          wrong && "border-danger text-danger",
          selected && !correct && !wrong && "border-glow text-glow",
          !selected && !correct && !wrong && "border-border text-muted",
        )}
      >
        {correct ? (
          <Icon name="check" size={13} strokeWidth={2.5} />
        ) : wrong ? (
          <Icon name="x" size={13} strokeWidth={2.5} />
        ) : (
          letter
        )}
      </div>
      <span className="text-sm text-fg">{text}</span>
    </GlassCard>
  );
}

/* ── Explanation ─────────────────────────────────────── */

function QuizExplanation({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.1 }}
    >
      <GlassCard className="mt-2 px-4 py-3.5">
        <p className="mb-1 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-glow">
          <Icon name="lightbulb" size={11} />
          Explanation
        </p>
        <p className="text-[13px] leading-relaxed text-muted">{text}</p>
      </GlassCard>
    </motion.div>
  );
}

/* ── Results screen ──────────────────────────────────── */

function QuizResults({
  onRestart,
  onDashboard,
}: {
  onRestart: () => void;
  onDashboard: () => void;
}) {
  const answers = useAppStore((s) => s.quiz.answers);

  const correct = Object.entries(answers).filter(
    ([qi, ai]) => QUESTIONS[Number(qi)]?.correctIndex === ai,
  ).length;
  const pct = Math.round((correct / QUESTIONS.length) * 100);
  const pass = pct >= 60;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[640px] text-center"
    >
      <Badge variant={pass ? "teal" : "danger"} pulse className="mx-auto mb-4 inline-flex">
        AssessmentAgent · Evaluation Complete
      </Badge>

      <p
        className={cn(
          "font-display text-[88px] font-black leading-none tracking-tight",
          pass ? "text-glow" : "text-danger",
        )}
        style={{
          textShadow: pass
            ? "0 0 50px rgba(92,210,230,0.4)"
            : "0 0 50px rgba(230,57,70,0.4)",
        }}
      >
        {pct}%
      </p>

      <p className="mt-2.5 mb-6 font-mono text-[11px] uppercase tracking-wider text-muted">
        {correct}/{QUESTIONS.length} correct ·{" "}
        {pass ? "Threshold met — exam ready" : "Below threshold — review needed"}
      </p>

      {/* Feedback panel */}
      {!pass ? (
        <div className="mb-6 rounded-sm border border-danger/30 bg-danger/[0.07] px-5 py-4 text-left font-mono text-[10px] leading-[2.2] text-danger/85">
          <p className="font-bold">
            <Icon name="rotate-ccw" size={11} className="mr-1 inline-block align-[-2px]" />
            LOW-CONFIDENCE LOOP TRIGGERED
          </p>
          <p className="text-muted">
            [OrchestratorAgent] Score {pct}% &lt; threshold 60%
          </p>
          <p className="text-muted">
            [OrchestratorAgent] Routing → SkillProfilerAgent for domain re-analysis
          </p>
          <p className="text-muted">
            [StudyPlanAgent] Rewriting plan with reinforcement modules…
          </p>
        </div>
      ) : (
        <div className="mb-6 rounded-sm border border-primary/30 bg-primary/[0.07] px-5 py-4 text-left font-mono text-[10px] leading-[2.2] text-primary">
          <p className="font-bold">
            <Icon name="check-circle" size={11} className="mr-1 inline-block align-[-2px]" />
            ASSESSMENT PASSED — CERTIFICATION AGENT ACTIVATED
          </p>
          <p className="text-muted">
            [CertificationAgent] Recommending: AZ-204 Azure Developer Associate
          </p>
          <p className="text-muted">
            [CertificationAgent] 3 exam slots identified in your region
          </p>
          <p className="text-muted">
            [CertificationAgent] Voucher + registration link dispatched via email
          </p>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {!pass && (
          <Button variant="ghost" size="sm" onClick={onRestart}>
            <Icon name="rotate-ccw" size={12} />
            Restart Loop
          </Button>
        )}
        <Button size="sm" onClick={onDashboard}>
          View Dashboard →
        </Button>
      </div>
    </motion.div>
  );
}
