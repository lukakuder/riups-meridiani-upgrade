'use client';

import { useEffect, useRef, useState } from 'react';
import {
  FloatingPanel,
  MultipleChoicePanel,
  QuestionPanel,
  TextAnswerPanel,
  WorldMap,
  type QuestionFeedback,
  type WorldMapClickEvent,
  type WorldMapRefHandle,
} from '@meridiani/components';
import { LngLat as MapLngLat, Marker } from 'maplibre-gl';
import type { LngLat } from '@/api/types';
import {
  answerChallengeQuestion,
  getChallengeForPlay,
  type ChallengePlay,
  type MapChallengeAnswer,
  type TextChallengeAnswer,
} from '@/api/challengesService';
import { useGeoLayer } from '@/stores/geoJsonDataStore';
import { formatCoordinates, gameText } from './gameText';
import styles from './ChallengePlayer.module.css';

type ChallengePlayerProps = {
  challengeId: string;
  title: string;
  onExit: () => void;
};

type SubmittedAnswer =
  | { kind: 'map'; result: MapChallengeAnswer }
  | { kind: 'text'; result: TextChallengeAnswer };

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : gameText.errors.unknown;

function ChallengePlayer({ challengeId, title, onExit }: ChallengePlayerProps) {
  const { data: geojson, status: mapStatus, error: mapError } = useGeoLayer('countries');
  const mapRef = useRef<WorldMapRefHandle>(null);
  const selectedMarker = useRef<Marker | null>(null);
  const isSubmitting = useRef(false);
  const [challenge, setChallenge] = useState<ChallengePlay | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedCoordinates, setSelectedCoordinates] = useState<LngLat | null>(null);
  const [submittedAnswer, setSubmittedAnswer] = useState<SubmittedAnswer | null>(null);
  const [mapFeedback, setMapFeedback] = useState<QuestionFeedback>();
  const [correctCount, setCorrectCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let active = true;
    getChallengeForPlay(challengeId)
      .then((result) => {
        if (active) setChallenge(result);
      })
      .catch((loadFailure: unknown) => {
        if (active) setLoadError(errorMessage(loadFailure));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [challengeId]);

  const question = challenge?.questions[questionIndex];

  const clearMap = () => {
    mapRef.current?.clear();
    selectedMarker.current = null;
  };

  const selectMapLocation = (event: WorldMapClickEvent) => {
    if (!question || question.type !== 'map_click' || submittedAnswer || isComplete) return;
    clearMap();
    const coordinates = { lng: event.lngLat.lng, lat: event.lngLat.lat };
    selectedMarker.current = mapRef.current?.addMarker(event.lngLat) ?? null;
    setSelectedCoordinates(coordinates);
    setError(null);
  };

  const submitAnswer = async (answer: string | LngLat) => {
    if (!challenge || !question || submittedAnswer || isSubmitting.current) return;
    isSubmitting.current = true;
    setError(null);
    try {
      const result = await answerChallengeQuestion(challenge.id, question.id, answer);
      if (question.type === 'map_click') {
        if (!('correctness' in result)) throw new TypeError('Invalid map challenge answer returned by the API');
        const mapAnswer = result as MapChallengeAnswer;
        const feedback =
          mapAnswer.correctness === 'yes'
            ? 'correct'
            : mapAnswer.correctness === 'partially'
              ? 'close'
              : 'incorrect';
        const guess = selectedMarker.current?.getLngLat();
        if (guess) {
          mapRef.current?.addDottedLine(guess, new MapLngLat(mapAnswer.nearestPoint.lng, mapAnswer.nearestPoint.lat));
        }
        mapRef.current?.addAnswerMarker(new MapLngLat(mapAnswer.correctAnswer.lng, mapAnswer.correctAnswer.lat));
        setMapFeedback(feedback);
        setSubmittedAnswer({ kind: 'map', result: mapAnswer });
      } else {
        if (!('isCorrect' in result)) throw new TypeError('Invalid text challenge answer returned by the API');
        setSubmittedAnswer({ kind: 'text', result: result as TextChallengeAnswer });
      }
    } catch (answerError) {
      setError(errorMessage(answerError));
    } finally {
      isSubmitting.current = false;
    }
  };

  const nextQuestion = () => {
    if (!challenge || !submittedAnswer) return;
    const isCorrect =
      submittedAnswer.kind === 'map'
        ? submittedAnswer.result.correctness === 'yes'
        : submittedAnswer.result.isCorrect;
    if (isCorrect) setCorrectCount((count) => count + 1);
    clearMap();
    setSelectedCoordinates(null);
    setSubmittedAnswer(null);
    setMapFeedback(undefined);
    setError(null);
    if (questionIndex + 1 >= challenge.questions.length) {
      setIsComplete(true);
      return;
    }
    setQuestionIndex((index) => index + 1);
  };

  const replay = () => {
    clearMap();
    setQuestionIndex(0);
    setSelectedCoordinates(null);
    setSubmittedAnswer(null);
    setMapFeedback(undefined);
    setCorrectCount(0);
    setIsComplete(false);
    setError(null);
  };

  return (
    <section className={styles.player} aria-label={title}>
      <div className={styles.map}>
        {mapStatus === 'ready' && (
          <WorldMap
            ref={mapRef}
            geojson={geojson}
            display={{ country: true, city: true, navigation: true }}
            style={{ width: '100vw', height: '100vh' }}
            onClick={selectMapLocation}
          />
        )}
      </div>
      <div className={styles.mapTint} />
      <header className={styles.header}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>MOJ IZZIV</span>
          <h1>{title}</h1>
        </div>
        <button type="button" className={styles.exit} onClick={onExit}>
          {gameText.challengePlayer.close}
        </button>
      </header>

      {isLoading || mapStatus === 'loading' ? (
        <div className={styles.state} role="status">{gameText.challengePlayer.loading}</div>
      ) : loadError || mapError ? (
        <div className={styles.state} role="alert">
          <p>{gameText.challengePlayer.error(loadError ?? mapError ?? '')}</p>
          <button type="button" className={styles.exit} onClick={onExit}>{gameText.profile.backLabel}</button>
        </div>
      ) : isComplete ? (
        <div className={styles.completion} role="status">
          <span className={styles.completionIcon} aria-hidden="true">✓</span>
          <p className={styles.eyebrow}>{gameText.challengePlayer.completionTitle}</p>
          <h2>{gameText.challengePlayer.completionMessage(correctCount, challenge?.questions.length ?? 0)}</h2>
          <div className={styles.completionActions}>
            <button type="button" className={styles.exit} onClick={replay}>
              {gameText.challengePlayer.replay}
            </button>
            <button type="button" className={styles.primary} onClick={onExit}>
              {gameText.challengePlayer.backToChallenges}
            </button>
          </div>
        </div>
      ) : question ? (
        <>
          <FloatingPanel position="top-left" priority="high" className={styles.progress}>
            {gameText.challengePlayer.questionLabel(questionIndex + 1, challenge?.questions.length ?? 0)}
          </FloatingPanel>
          <FloatingPanel position="left-center" mobilePosition="bottom-center" priority="high">
            <div className={styles.questionStack}>
              {question.hint && (
                <p className={styles.hint}>
                  <strong>{gameText.challengePlayer.hintLabel}:</strong> {question.hint}
                </p>
              )}
              {question.mapContextName && (
                <p className={styles.context}>
                  {gameText.challengePlayer.contextLabel}: <strong>{question.mapContextName}</strong>
                </p>
              )}
              {question.type === 'map_click' && (
                <>
                  <QuestionPanel
                    key={question.id}
                    question={{ prompt: question.prompt, hint: gameText.challengePlayer.mapHint }}
                    selectedAnswer={selectedCoordinates ? formatCoordinates(selectedCoordinates) : undefined}
                    feedback={mapFeedback}
                    onSubmit={() => {
                      if (selectedCoordinates) void submitAnswer(selectedCoordinates);
                    }}
                    onNext={nextQuestion}
                    questionLabel={gameText.challengePlayer.questionLabel(
                      questionIndex + 1,
                      challenge?.questions.length ?? 0,
                    )}
                  />
                  {submittedAnswer?.kind === 'map' && (
                    <p className={styles.result}>
                      {submittedAnswer.result.correctness === 'yes'
                        ? gameText.challengePlayer.correct
                        : submittedAnswer.result.correctness === 'partially'
                          ? gameText.challengePlayer.partiallyCorrect
                          : gameText.challengePlayer.incorrect}
                      {' · '}{gameText.challengePlayer.correctLocation(submittedAnswer.result.locationName)}
                      {' · '}
                      {gameText.challengePlayer.points(submittedAnswer.result.points)}
                      {' · '}
                      {gameText.challengePlayer.distance(submittedAnswer.result.distanceKm)}
                    </p>
                  )}
                </>
              )}
              {question.type === 'choice' && (
                <MultipleChoicePanel
                  key={question.id}
                  prompt={question.prompt}
                  options={question.options}
                  correctAnswer={submittedAnswer?.kind === 'text' ? submittedAnswer.result.correctAnswer : undefined}
                  onSubmit={(answer) => void submitAnswer(answer)}
                  onNext={nextQuestion}
                />
              )}
              {question.type === 'text' && (
                <TextAnswerPanel
                  key={question.id}
                  prompt={question.prompt}
                  placeholder={gameText.textAnswer.placeholder}
                  isCorrect={submittedAnswer?.kind === 'text' ? submittedAnswer.result.isCorrect : undefined}
                  correctAnswer={submittedAnswer?.kind === 'text' ? submittedAnswer.result.correctAnswer : undefined}
                  onSubmit={(answer) => void submitAnswer(answer)}
                  onNext={nextQuestion}
                />
              )}
              {submittedAnswer && question.fact && (
                <p className={styles.fact}>
                  <strong>{gameText.challengePlayer.factLabel}:</strong> {question.fact}
                </p>
              )}
              {error && <p className={styles.error} role="alert">{error}</p>}
            </div>
          </FloatingPanel>
        </>
      ) : (
        <div className={styles.state} role="alert">
          <p>{gameText.errors.noQuestions}</p>
          <button type="button" className={styles.exit} onClick={onExit}>{gameText.profile.backLabel}</button>
        </div>
      )}
    </section>
  );
}

export default ChallengePlayer;
