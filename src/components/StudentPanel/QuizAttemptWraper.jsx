// QuizEditorWrapper.jsx
import { useLocation } from 'react-router-dom';
import QuizAttempetor from './QuizAttempter';
const QuizAttemptWrapper = () => {
  const { state } = useLocation();
  return <QuizAttempetor initialQuizDatas={state?.initialQuizDatas || []} />;
};

export default QuizAttemptWrapper;
