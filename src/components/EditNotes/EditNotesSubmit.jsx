import React, { useEffect, useState } from 'react';
import axios from 'axios';

import PdfViewer from './PdfViewer';
import './EditNotes.css';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../Homes/Header/Header';
import Loading from '../Loading/Loading'



function EditNotesSubmit() {

    const [loading, setLoading] = useState(false);
    const [body, setBody] = useState(false);
    const location = useLocation();
    const { name, subject, title, id  } = location.state || {}
    const [selectedFile, setSelectedFile] = useState(null);
    const [isTeacher, setisTeacher] = useState(false);
    

    const navigate = useNavigate();
    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };
   const getUserStatus = async() => {
    try {
    const token = localStorage.getItem('authToken');
     const response = await axios.get('/api/teacher/getteacherbyJWT', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
        
      })
      const user = response.data
      if (!user.is_admin){
        navigate('/homes')// need to uncomment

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
        }
      navigate('/teacherauth')

    }

  }
  }
    const submitNote = async() => {
            setLoading(true)
        if (!selectedFile) {
            alert('Please select a file first');
            return;
        }
        const formData = new FormData();
        formData.append('file', selectedFile);
        formData.append('file_name', name);
        formData.append('id', id);

    try {
    const token = localStorage.getItem('authToken');
    const response = await axios.post('/api/notes/edit/upload', formData, 
    //    { note_id: notesId }, 
       {
        headers: {
            'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`,
        },
        
      })
      console.log(response)
      if (response.status===200){
      setLoading(false)
      navigate('/edit-notes', { state: { notesId: id } });
      }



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
    setLoading(false)
}


useEffect(()=>{
    getUserStatus()
},[])



    return (
        <>
        {!body?(null):(

        <>
        {loading===true?<Loading></Loading>:null}

        <Header props={{teacher:true}}></Header>
        <div className='App'>
        {/* <div className="pdf-viewer-wrapper"> */}
            <h2>Upload Edited File For {subject} </h2>
            <h3>Lecture # {title}</h3>
                {/* <h3 className="pdf-title">Lecture<h3> */}
                
                <div className="pdf-controls">
                    <input type='file'                         
                    onChange={handleFileChange}/>
                    <button 
                        onClick={submitNote}
                        className="pdf-button convert-button"
                        title="Convert PDF to Word document"
                    >
                        Submit Notes
                    </button>
                </div>
            {/* </div> */}
            </div>
        </>)}</>
    );
}

export default EditNotesSubmit;