import type { LessonSession } from '../game/session';
import type { AgeLevel } from '../game/levels';
import { ArrowIcon, isSentencePrompt, longPromptStyle } from './LessonParts';
import { ProblemVisual } from './Visual';
import { SayAnotherWay } from './SayAnotherWay';

type Help = NonNullable<LessonSession['help']>;

type Props = {
  help: Help;
  helpStep: number;
  onNext: () => void;
  level?: AgeLevel;
};

/** The step-by-step "Let's look together" card shown after a wrong answer. */
export function HelpCard({ help, helpStep, onNext, level = 'medium' }: Props) {
  return (
    <div className="card help-card">
      <div className="help-card__top">
        <span className="chip chip--help">Let's look together</span>
        <div
          className={`equation equation--help ${isSentencePrompt(help.problem) ? 'equation--sentence' : ''} ${help.problem.prompt.length > 11 ? 'equation--long' : ''}`}
          style={longPromptStyle(help.problem)}
        >
          <span className="equation__prompt">{help.problem.prompt}</span>
          {!isSentencePrompt(help.problem) && <span className="equation__eq">=</span>}
          <span className="equation__slot equation__slot--try" title="The answer you tried">
            {help.given === null ? '?' : help.given}
          </span>
        </div>
      </div>

      <div className="help-visual" key={`${help.problem.id}-${helpStep}`}>
        <ProblemVisual problem={help.problem} reveal={help.steps[helpStep].reveal} />
      </div>

      <p className="help-sentence">
        <span className="help-sentence__label">Pip says:</span> {help.sentence}
      </p>

      <ol className="help-steps">
        {help.steps.slice(0, helpStep + 1).map((s, i) => (
          <li key={i} className={i === helpStep ? 'is-now' : ''}>
            {s.text}
          </li>
        ))}
      </ol>
      {level === 'hard' && (
        <div className="r39-teach-tools r40-help-say">
          <SayAnotherWay subject="Math" text={help.sentence} cacheKey={`${help.problem.id}-help`} />
        </div>
      )}

      <div className="help-actions">
        <div className="help-dots" aria-hidden="true">
          {help.steps.map((_, i) => (
            <span key={i} className={`dot ${i <= helpStep ? 'dot--on' : ''}`} />
          ))}
        </div>
        <button type="button" className="btn btn--primary btn--next" onClick={onNext} data-action="help-next">
          <span>{helpStep < help.steps.length - 1 ? 'Next step' : 'Try an easier one'}</span>
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
