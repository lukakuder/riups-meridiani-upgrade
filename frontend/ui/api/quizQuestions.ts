import { getQuestionsForType } from '@/services/questionsService';
import type { Question, QuestionType } from "./types";
import { getMultipleChoiceQuestions, type MultipleChoiceQuestion } from "./multipleChoiceQuestions";
import { getTextAnswerQuestions, type TextAnswerQuestion } from './textAnswerQuestions';


export type QuizQuestion = ({ kind: 'map' } & Question) | ({ kind: 'choice' } & MultipleChoiceQuestion) | ({ kind: 'text' } & TextAnswerQuestion);

const shuffle = (questions: QuizQuestion[]) => [...questions].sort(() => Math.random() - 0.5);

export const getQuizQuestions = async (type: QuestionType, count = 10): Promise<QuizQuestion[]> => {
    const [mapQuestions, choiceQuestions, textQuestions] = await Promise.all([
        getQuestionsForType(type),
        getMultipleChoiceQuestions(type),
        getTextAnswerQuestions(type),
    ]);

    const allQuestions: QuizQuestion[] = [];

    for (const question of mapQuestions) {
        allQuestions.push({ ...question, kind: 'map' });
    }
    for (const question of choiceQuestions) {
        allQuestions.push({ ...question, kind: 'choice' });
    }
    for (const question of textQuestions) {
        allQuestions.push({ ...question, kind: 'text' });
    }

    return shuffle(allQuestions).slice(0, count);
}