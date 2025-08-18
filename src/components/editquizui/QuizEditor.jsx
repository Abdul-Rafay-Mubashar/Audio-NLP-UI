import React, { useState, useEffect } from 'react';
import './QuizEditor.css';
import axios from 'axios';
import Loading from '../Loading/Loading';
import Header from '../Homes/Header/Header';
import { useNavigate } from 'react-router-dom';



const QuizEditor = ({ initialQuizData }) => {
  const [originalQuizData, setOriginalQuizData] = useState(initialQuizData);
  const [editedQuizData, setEditedQuizData] = useState([...initialQuizData]);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);
  const [showDateTimePopup, setShowDateTimePopup] = useState(false);
  const [edit, setEdit] = useState(null);
  const [isTeacher, setisTeacher] = useState(false);
  


  const [quizDateTime, setQuizDateTime] = useState({
    date: '',
    time: '',
    duration: 30
  });
  const [isLoading, setLoading] = useState(true);
  const [body, setBody] = useState(false);
  const [editCheck, setEditCheck] = useState(true)
  

  const navigate = useNavigate();


  const getUserStatus = async () => {
    try {
      const token = localStorage.getItem('authToken');
      console.log(token)
      const response = await axios.get('/api/teacher/getteacherbyJWT', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },


      })
      const user = response.data
      if (!user.is_admin){
        navigate('/homes')
        return
      }
      else{
        setisTeacher(true)
      }
      console.log("Teacher is active")
      setBody(true)
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {

          navigate('/teacherauth')
          console.log(error.response)

        }
        // console.log(error.response)
        // navigate('/teacherauth')

      }

    }
  }

  useEffect(()=>{
    console.log("Comming in Edit page")
    getUserStatus()

  },[])

  useEffect(() => {
    console.log("1 ok")
    console.log("2 ok")

    var edit = localStorage.getItem("editmade")
    console.log("1 ok")

    setEdit(edit)
    setOriginalQuizData(initialQuizData);
    setEditedQuizData([...initialQuizData]);

    setHasUnsavedChanges(false);
    setLoading(false)



  }, [initialQuizData]);

  useEffect(() => {
      console.log("1 ok")

    if (edit !== null) {
      if (edit === 'A' && editCheck === true) {
        var date = localStorage.getItem('date')
        var time = localStorage.getItem('time')
        console.log(date)
        console.log(time)
        setQuizDateTime(prev => ({
          ...prev,
          date: date,
          time: time
        }));
        setEditCheck(false)
        // localStorage.removeItem('date')
        // localStorage.removeItem('time')
        console.log(editedQuizData, originalQuizData, quizDateTime)
      }
    }
  }, [edit])
  useEffect(()=>{
    console.log(quizDateTime)
  },[quizDateTime])


  const handleUpdateAndUpload = async (data) => {
    if (edit === 'A') {
      updateQuiz(data)
    }
    else {
      uploadQuiz(data)
    }
  }


  const handleOptionSelect = (questionIndex, optionIndex) => {
    if (!isEditing) {
      setSelectedOptions(prev => ({
        ...prev,
        [questionIndex]: optionIndex
      }));
    }
  };

  const updateQuestionStatement = (questionIndex, newStatement) => {
    console.log(questionIndex)
    const updatedQuiz = [...editedQuizData];
    updatedQuiz[questionIndex] = {
      ...updatedQuiz[questionIndex],
      statement: newStatement
    };
    setEditedQuizData(updatedQuiz);
    setHasUnsavedChanges(true);
  };

  const updateCorrectOption = (questionIndex, correctOption) => {
    console.log("Calling updateCorrectOption")
    const updatedQuiz = [...editedQuizData];
    updatedQuiz[questionIndex] = {
      ...updatedQuiz[questionIndex],
      correct_answer: correctOption
    };
    setEditedQuizData(updatedQuiz);
    setHasUnsavedChanges(true);
  };

  const updateOptionText = (questionIndex, optionIndex, newText) => {
    const updatedQuiz = [...editedQuizData];
    updatedQuiz[questionIndex] = {
      ...updatedQuiz[questionIndex],
      options: updatedQuiz[questionIndex].options.map((opt, idx) =>
        idx === optionIndex ? newText : opt
      )
    };
    setEditedQuizData(updatedQuiz);
    setHasUnsavedChanges(true);
  };
  const updateCorrectOptionInDiv = (dataKey, questionIndex) => {
    const selector = `[data-key="${dataKey}"]`;
    const selectorForCorrect = `[data-key="${questionIndex}"]`;
    console.log(selector, selectorForCorrect)
    const valueUpdateInCorrect = document.querySelector(selector).value
    console.log(valueUpdateInCorrect)
    const inputCorrect = document.querySelector(selectorForCorrect).value = valueUpdateInCorrect
    updateCorrectOption(questionIndex, valueUpdateInCorrect)

  }
  const addNewQuestion = () => {
    const newQuestion = {
      statement: 'New Question',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      correct_answer: 'Option 1'
    };
    setEditedQuizData(prev => [...prev, newQuestion]);
    setHasUnsavedChanges(true);
  };

  const uploadQuiz = async (data) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.post('/api/quiz/create',
        data,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },

        })
      console.log(response)
      setLoading(false)
      navigate('/homes')
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          navigate('/teacherauth')


        }
        else if (error.response.status === 404) {
          navigate('/teacherauth')


        }
        else if (error.response.status === 500) {
          navigate('/teacherauth')

        }
      }
      else if (error.request) {
        navigate('/teacherauth')

      }
      else {
        navigate('/teacherauth')

      }
    }
  }

  const updateQuiz = async (data) => {
    setLoading(true)
    try {
      console.log(editedQuizData)
      const token = localStorage.getItem('authToken');
      const response = await axios.post('/api/quiz/update-quiz',

        data,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }

      )
      console.log(response)
      setLoading(false)
      localStorage.setItem("date",response.data.quiz_info.date )
      localStorage.setItem("time",response.data.quiz_info.time )
      navigate('/editquiz', { state: { initialQuizData: response.data.mcqs } })

    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          console.log("Unatherized")
          navigate('/teacherauth')


        }
        else if (error.response.status === 404) {
          navigate('/teacherauth')


        }
        else if (error.response.status === 500) {
          navigate('/teacherauth')

        }
      }
      else if (error.request) {
        navigate('/teacherauth')

      }
      else {
        navigate('/teacherauth')

      }
    }

  }

  const addOptionToQuestion = (questionIndex) => {
    setEditedQuizData(prev => {
      const updated = [...prev];
      updated[questionIndex] = {
        ...updated[questionIndex],
        options: [
          ...updated[questionIndex].options,
          `Option ${updated[questionIndex].options.length + 1}`
        ]
      };
      return updated;
    });
    setHasUnsavedChanges(true);
  };

  const removeOptionFromQuestion = (questionIndex, optionIndex) => {
    if (editedQuizData[questionIndex].options.length > 1) {
      setEditedQuizData(prev => {
        const updated = [...prev];
        updated[questionIndex] = {
          ...updated[questionIndex],
          options: updated[questionIndex].options.filter((_, idx) => idx !== optionIndex)
        };
        return updated;
      });
      setHasUnsavedChanges(true);
    }
  };

  const removeQuestion = (questionIndex) => {
    if (editedQuizData.length > 1) {
      setEditedQuizData(prev => prev.filter((_, idx) => idx !== questionIndex));
      setHasUnsavedChanges(true);
    }
  };

  const toggleEditMode = () => {
    if (isEditing && hasUnsavedChanges) {
      setShowSaveConfirmation(true);
    }
    else if (isEditing && !hasUnsavedChanges) {
      setShowSaveConfirmation(true);

    }
    else {
      setIsEditing(!isEditing);
    }
  };

  const handleSaveConfirmation = (shouldSave) => {
    setShowSaveConfirmation(false);

    if (shouldSave) {
      handleSaveQuiz();
    } else if (!shouldSave && shouldSave !== undefined) {
      setEditedQuizData([...originalQuizData]);
      setHasUnsavedChanges(false);
    }

    setIsEditing(!isEditing);
  };

  const handleDateTimeChange = (e) => {
    const { name, value } = e.target;
    setQuizDateTime(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveQuiz = () => {
    setShowDateTimePopup(true);
  };

  const confirmSaveWithDateTime = () => {
    const quiz_data = {
      mcqs: [...editedQuizData],
      quizInfo: {
        date: quizDateTime.date,
        time: quizDateTime.time,
        duration: quizDateTime.duration,
        course_id: localStorage.getItem('courseId')
      }
    };
    handleUpdateAndUpload(quiz_data)// commented need to change
    // updateQuiz(quiz_data)
    console.log(quiz_data, editedQuizData)
    // onSave(quizWithDateTime);
    setOriginalQuizData(editedQuizData);
    setHasUnsavedChanges(false);
    setShowDateTimePopup(false);
    console.log(editedQuizData)
  };

  return (
    <>
      {!body ? (null) : (
        <>
        <Header props={{teacher:isTeacher}}></Header>
          {isLoading === true ? <Loading /> : null}
          <div className="quiz-editor-container">
            {/* Unsaved Changes Confirmation */}
            {showSaveConfirmation && (
              <div className="confirmation-modal-overlay">
                <div className="confirmation-modal-edit">
                  <h3>Unsaved Changes</h3>
                  <p>You have unsaved changes. What would you like to do?</p>
                  <div className="confirmation-buttons">
                    <button
                      className="button save-button"
                      onClick={() => handleSaveConfirmation(true)}
                    >
                      Save Changes
                    </button>
                    <button
                      className="button discard-button"
                      onClick={() => handleSaveConfirmation(false)}
                    >
                      Discard Changes
                    </button>
                    <button
                      className="button cancel-button"
                      onClick={() => setShowSaveConfirmation(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Date/Time Popup */}
            {showDateTimePopup && (
              <div className="datetime-modal-overlay">
                <div className="datetime-modal">
                  <h3>Set Quiz Schedule</h3>
                  <div className="datetime-fields">
                    <div className="form-group">
                      <label>Date:</label>
                      <input
                        type="date"
                        name="date"
                        value={quizDateTime.date}
                        onChange={handleDateTimeChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Time:</label>
                      <input
                        type="time"
                        name="time"
                        value={quizDateTime.time}
                        onChange={handleDateTimeChange}
                        required
                      />
                    </div>
                    {/* <div className="form-group">
                <label>Duration (minutes):</label>
                <input
                  type="number"
                  name="duration"
                  min="1"
                  value={quizDateTime.duration}
                  onChange={handleDateTimeChange}
                  required
                />
              </div> */}
                  </div>
                  <div className="datetime-buttons">
                    <button
                      className="button cancel-button"
                      onClick={() => setShowDateTimePopup(false)}
                    >
                      Cancel
                    </button>
                    <button
                      className="button save-button"
                      onClick={confirmSaveWithDateTime}
                      disabled={!quizDateTime.date || !quizDateTime.time}
                    >
                      Confirm & Save
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="quiz-header">
              {editedQuizData.length!==0?<h1>Quiz</h1>:<h1>No Quiz Chosen For Edit</h1>}
              <div className="quiz-actions">
                {isEditing && (
                  <button
                    className="button add-question-button"
                    onClick={addNewQuestion}
                  >
                    Add Question
                  </button>
                )}
                {editedQuizData.length !== 0? <button
                  className={`button edit-toggle-button ${isEditing ? 'editing' : ''}`}
                  onClick={toggleEditMode}
                >
                  {isEditing
                    ? (hasUnsavedChanges ? 'Save & Exit' : 'Exit Edit')
                    : 'Edit Quiz'}
                </button>:null}
              </div>
            </div>

            <div className="questions-container">
              {editedQuizData.map((question, questionIndex) => (
                <div key={`question-${questionIndex}`} className="question-card">
                  <div className="question-header">
                    {isEditing ? (
                      <div className="edit-question-header">
                        <input
                          type="text"
                          value={question.statement}
                          onChange={(e) => updateQuestionStatement(questionIndex, e.target.value)}
                          className="question-statement-input"
                          placeholder="Enter question text"
                        />
                        <button
                          className="button remove-question-button"
                          onClick={() => removeQuestion(questionIndex)}
                          disabled={editedQuizData.length <= 1}
                        >
                          Remove Question
                        </button>
                      </div>
                    ) : (
                      <h3 className="question-statement">{question.statement}</h3>
                    )}
                  </div>

                  <div className="options-grid">
                    {question.options.map((option, optionIndex) => (
                      <div
                        key={`option-${questionIndex}-${optionIndex}`}
                        className={`option-cell ${selectedOptions[questionIndex] === optionIndex && !isEditing ? 'selected' : ''
                          } ${isEditing ? 'editable' : ''}`}
                        onClick={() => handleOptionSelect(questionIndex, optionIndex)}
                      >
                        <span className="option-letter">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>

                        {isEditing ? (
                          <div className="edit-option-container" onClick={() => updateCorrectOptionInDiv(`q-${questionIndex}-opt-${optionIndex}`, questionIndex)}>
                            <input
                              type="text"
                              data-key={`q-${questionIndex}-opt-${optionIndex}`}
                              value={option}
                              onChange={(e) => updateOptionText(questionIndex, optionIndex, e.target.value)}
                              className="option-text-input"
                              placeholder={`Option ${optionIndex + 1}`}
                            />
                          </div>
                        ) : (
                          <span className="option-text">{option}</span>
                        )}
                      </div>
                    ))}

                    {isEditing ? (
                      <input
                        value={question.correct_answer}
                        className="button add-option-button"
                        // onChange={(e) => updateCorrectOption(questionIndex, e.target.value)}
                        disabled={true}
                        data-key={questionIndex}
                      />
                    ) : (
                      <span className="option-text">Correct Answer {question.correct_answer}</span>

                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}</>
  );
};

export default QuizEditor;