'use client';

import { requestJson } from '@/api/api';
import { useId, useRef, useState, type SubmitEvent } from 'react';
import styles from './ChallengeForm.module.css';
import { gameText } from './gameText';

type QuestionType = 'map_click' | 'choice' | 'text';

const isQuestionType = (value: string): value is QuestionType =>
  value === 'map_click' || value === 'choice' || value === 'text';

type QuestionDraft = {
  id: number;
  type: QuestionType;
  prompt: string;
  hint: string;
  fact: string;
  options: string[];
  correctOption: number;
  acceptedAnswers: string[];
  lat: string;
  lng: string;
};

const createQuestion = (id: number): QuestionDraft => ({
  id,
  type: 'choice',
  prompt: '',
  hint: '',
  fact: '',
  options: ['', '', '', ''],
  correctOption: 0,
  acceptedAnswers: [''],
  lat: '',
  lng: '',
});

function ChallengeForm() {
  const id = useId();
  const nextQuestionId = useRef(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<QuestionDraft[]>([createQuestion(0)]);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateQuestion = (questionId: number, update: (question: QuestionDraft) => QuestionDraft) => {
    setQuestions((current) =>
      current.map((question) => (question.id === questionId ? update(question) : question)),
    );
  };

  const addQuestion = () => {
    const question = createQuestion(nextQuestionId.current++);
    setQuestions((current) => [...current, question]);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setQuestions([createQuestion(nextQuestionId.current++)]);
    setSaved(false);
    setError(null);
  };

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setError(null);

    const challengeQuestions = questions.map((question) => {
      const common = {
        prompt: question.prompt.trim(),
        hint: question.hint.trim(),
        fact: question.fact.trim(),
        mapContextGeoObjectId: null,
      };

      if (question.type === 'map_click') {
        return {
          ...common,
          type: question.type,
          targetGeoObjectId: null,
          target: { lng: Number(question.lng), lat: Number(question.lat) },
        };
      }

      if (question.type === 'choice') {
        return {
          ...common,
          type: question.type,
          options: question.options.map((value, index) => ({
            value: value.trim(),
            isCorrect: index === question.correctOption,
          })),
        };
      }

      return {
        ...common,
        type: question.type,
        acceptedAnswers: question.acceptedAnswers.map((answer) => answer.trim()),
      };
    });

    try {
      await requestJson('/challenges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), description: description.trim(), questions: challengeQuestions }),
      });
      setSaved(true);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : gameText.errors.unknown);
    } finally {
      setIsSaving(false);
    }
  };

  if (saved) {
    return (
      <div className={styles.success} role="status">
        <span className={styles.successIcon} aria-hidden="true">✓</span>
        <h2>{gameText.challengeCreator.savedTitle}</h2>
        <p>{gameText.challengeCreator.savedDescription}</p>
        <button type="button" className={styles.submit} onClick={resetForm}>
          {gameText.challengeCreator.createAnother}
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={(event) => void submit(event)}>
      <section className={styles.basics} aria-labelledby={`${id}-basics`}>
        <div className={styles.sectionHeading}>
          <span className={styles.step}>01</span>
          <div>
            <h2 id={`${id}-basics`}>{gameText.challengeCreator.basicsTitle}</h2>
            <p>{gameText.challengeCreator.basicsDescription}</p>
          </div>
        </div>
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor={`${id}-title`}>{gameText.challengeCreator.titleLabel}</label>
            <input
              id={`${id}-title`}
              className={styles.input}
              type="text"
              maxLength={120}
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={gameText.challengeCreator.titlePlaceholder}
            />
            <span className={styles.counter}>{title.length}/120</span>
          </div>
          <div className={styles.field}>
            <label htmlFor={`${id}-description`}>{gameText.challengeCreator.descriptionLabel}</label>
            <textarea
              id={`${id}-description`}
              className={styles.textarea}
              maxLength={5000}
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={gameText.challengeCreator.descriptionPlaceholder}
            />
          </div>
        </div>
      </section>

      <section className={styles.questionSection} aria-labelledby={`${id}-questions`}>
        <div className={styles.sectionHeading}>
          <span className={styles.step}>02</span>
          <div>
            <h2 id={`${id}-questions`}>{gameText.challengeCreator.questionsTitle}</h2>
            <p>{gameText.challengeCreator.questionsDescription}</p>
          </div>
        </div>

        <div className={styles.questionList}>
          {questions.map((question, questionIndex) => {
            const questionId = `${id}-question-${question.id}`;
            return (
              <fieldset className={styles.questionCard} key={question.id}>
                <legend className={styles.questionLegend}>
                  <span className={styles.questionNumber}>{String(questionIndex + 1).padStart(2, '0')}</span>
                  {gameText.challengeCreator.questionLabel}
                  {questions.length > 1 && (
                    <button
                      type="button"
                      className={styles.removeQuestion}
                      onClick={() => setQuestions((current) => current.filter(({ id: itemId }) => itemId !== question.id))}
                      aria-label={`${gameText.challengeCreator.removeQuestion} ${questionIndex + 1}`}
                    >
                      {gameText.challengeCreator.removeQuestion}
                    </button>
                  )}
                </legend>

                <div className={styles.field}>
                  <label htmlFor={`${questionId}-type`}>{gameText.challengeCreator.questionTypeLabel}</label>
                  <select
                    id={`${questionId}-type`}
                    className={styles.input}
                    value={question.type}
                    onChange={(event) => {
                      const type = event.target.value;
                      if (isQuestionType(type)) {
                        updateQuestion(question.id, (current) => ({ ...current, type }));
                      }
                    }}
                  >
                    <option value="choice">{gameText.challengeCreator.choiceType}</option>
                    <option value="text">{gameText.challengeCreator.textType}</option>
                    <option value="map_click">{gameText.challengeCreator.mapType}</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor={`${questionId}-prompt`}>{gameText.challengeCreator.promptLabel}</label>
                  <textarea
                    id={`${questionId}-prompt`}
                    className={styles.textarea}
                    maxLength={1000}
                    rows={2}
                    required
                    value={question.prompt}
                    onChange={(event) => updateQuestion(question.id, (current) => ({ ...current, prompt: event.target.value }))}
                    placeholder={gameText.challengeCreator.promptPlaceholder}
                  />
                </div>

                {question.type === 'choice' && (
                  <div className={styles.answerGroup}>
                    <div className={styles.answerHeading}>
                      <span>{gameText.challengeCreator.optionsLabel}</span>
                      <span>{gameText.challengeCreator.correctOptionHint}</span>
                    </div>
                    {question.options.map((option, optionIndex) => (
                      <div className={styles.optionRow} key={optionIndex}>
                        <input
                          type="radio"
                          name={`${questionId}-correct`}
                          aria-label={`${gameText.challengeCreator.markCorrect} ${optionIndex + 1}`}
                          checked={question.correctOption === optionIndex}
                          onChange={() => updateQuestion(question.id, (current) => ({ ...current, correctOption: optionIndex }))}
                        />
                        <input
                          className={styles.input}
                          type="text"
                          maxLength={500}
                          required
                          value={option}
                          onChange={(event) => updateQuestion(question.id, (current) => ({
                            ...current,
                            options: current.options.map((value, index) => index === optionIndex ? event.target.value : value),
                          }))}
                          placeholder={`${gameText.challengeCreator.optionPlaceholder} ${optionIndex + 1}`}
                          aria-label={`${gameText.challengeCreator.optionLabel} ${optionIndex + 1}`}
                        />
                        {question.options.length > 2 && (
                          <button
                            type="button"
                            className={styles.removeOption}
                            aria-label={`${gameText.challengeCreator.removeOption} ${optionIndex + 1}`}
                            onClick={() => updateQuestion(question.id, (current) => ({
                              ...current,
                              options: current.options.filter((_, index) => index !== optionIndex),
                              correctOption: current.correctOption === optionIndex
                                ? 0
                                : current.correctOption > optionIndex
                                  ? current.correctOption - 1
                                  : current.correctOption,
                            }))}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    {question.options.length < 10 && (
                      <button
                        type="button"
                        className={styles.addInline}
                        onClick={() => updateQuestion(question.id, (current) => ({ ...current, options: [...current.options, ''] }))}
                      >
                        + {gameText.challengeCreator.addOption}
                      </button>
                    )}
                  </div>
                )}

                {question.type === 'text' && (
                  <div className={styles.answerGroup}>
                    <div className={styles.answerHeading}>
                      <span>{gameText.challengeCreator.acceptedAnswersLabel}</span>
                      <span>{gameText.challengeCreator.acceptedAnswersHint}</span>
                    </div>
                    {question.acceptedAnswers.map((answer, answerIndex) => (
                      <div className={styles.optionRow} key={answerIndex}>
                        <input
                          className={styles.input}
                          type="text"
                          maxLength={500}
                          required
                          value={answer}
                          onChange={(event) => updateQuestion(question.id, (current) => ({
                            ...current,
                            acceptedAnswers: current.acceptedAnswers.map((value, index) => index === answerIndex ? event.target.value : value),
                          }))}
                          placeholder={`${gameText.challengeCreator.acceptedAnswerPlaceholder} ${answerIndex + 1}`}
                          aria-label={`${gameText.challengeCreator.acceptedAnswerLabel} ${answerIndex + 1}`}
                        />
                        {question.acceptedAnswers.length > 1 && (
                          <button
                            type="button"
                            className={styles.removeOption}
                            aria-label={`${gameText.challengeCreator.removeAnswer} ${answerIndex + 1}`}
                            onClick={() => updateQuestion(question.id, (current) => ({
                              ...current,
                              acceptedAnswers: current.acceptedAnswers.filter((_, index) => index !== answerIndex),
                            }))}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    {question.acceptedAnswers.length < 20 && (
                      <button
                        type="button"
                        className={styles.addInline}
                        onClick={() => updateQuestion(question.id, (current) => ({
                          ...current,
                          acceptedAnswers: [...current.acceptedAnswers, ''],
                        }))}
                      >
                        + {gameText.challengeCreator.addAnswer}
                      </button>
                    )}
                  </div>
                )}

                {question.type === 'map_click' && (
                  <div className={styles.mapFields}>
                    <p className={styles.helper}>{gameText.challengeCreator.mapCoordinatesHint}</p>
                    <div className={styles.coordinateFields}>
                      <div className={styles.field}>
                        <label htmlFor={`${questionId}-lat`}>{gameText.challengeCreator.latitudeLabel}</label>
                        <input
                          id={`${questionId}-lat`}
                          className={styles.input}
                          type="number"
                          min="-90"
                          max="90"
                          step="any"
                          required
                          value={question.lat}
                          onChange={(event) => updateQuestion(question.id, (current) => ({ ...current, lat: event.target.value }))}
                          placeholder="46.0569"
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor={`${questionId}-lng`}>{gameText.challengeCreator.longitudeLabel}</label>
                        <input
                          id={`${questionId}-lng`}
                          className={styles.input}
                          type="number"
                          min="-180"
                          max="180"
                          step="any"
                          required
                          value={question.lng}
                          onChange={(event) => updateQuestion(question.id, (current) => ({ ...current, lng: event.target.value }))}
                          placeholder="14.5058"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className={styles.optionalFields}>
                  <div className={styles.field}>
                    <label htmlFor={`${questionId}-hint`}>
                      {gameText.challengeCreator.hintLabel} <span>{gameText.challengeCreator.optionalLabel}</span>
                    </label>
                    <input
                      id={`${questionId}-hint`}
                      className={styles.input}
                      type="text"
                      maxLength={2000}
                      value={question.hint}
                      onChange={(event) => updateQuestion(question.id, (current) => ({ ...current, hint: event.target.value }))}
                      placeholder={gameText.challengeCreator.hintPlaceholder}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor={`${questionId}-fact`}>
                      {gameText.challengeCreator.factLabel} <span>{gameText.challengeCreator.optionalLabel}</span>
                    </label>
                    <input
                      id={`${questionId}-fact`}
                      className={styles.input}
                      type="text"
                      maxLength={2000}
                      value={question.fact}
                      onChange={(event) => updateQuestion(question.id, (current) => ({ ...current, fact: event.target.value }))}
                      placeholder={gameText.challengeCreator.factPlaceholder}
                    />
                  </div>
                </div>
              </fieldset>
            );
          })}
        </div>

        <button
          type="button"
          className={styles.addQuestion}
          disabled={questions.length >= 100}
          onClick={addQuestion}
        >
          <span aria-hidden="true">+</span>
          {gameText.challengeCreator.addQuestion}
        </button>
      </section>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <div className={styles.formFooter}>
        <span>{gameText.challengeCreator.requiredFieldsHint}</span>
        <button type="submit" className={styles.submit} disabled={isSaving}>
          {isSaving ? gameText.challengeCreator.saving : gameText.challengeCreator.submit}
          {!isSaving && <span aria-hidden="true">→</span>}
        </button>
      </div>
    </form>
  );
}

export default ChallengeForm;
