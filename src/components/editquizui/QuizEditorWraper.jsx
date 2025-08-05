// QuizEditorWrapper.jsx
import { useLocation } from 'react-router-dom';
import QuizEditor from './QuizEditor';

const QuizEditorWrapper = () => {
  const { state } = useLocation();
  return <QuizEditor initialQuizData={state?.initialQuizData || []} />;
};

export default QuizEditorWrapper;
