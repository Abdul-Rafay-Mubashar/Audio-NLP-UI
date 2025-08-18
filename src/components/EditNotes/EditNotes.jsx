import React, { useEffect, useState } from 'react';
import axios from 'axios';

import PdfViewer from './PdfViewer';
import './EditNotes.css';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../Homes/Header/Header';
import Loading from '../Loading/Loading'



function EditNotes() {

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [body, setBody] = useState(false);
    const [blobUrl, setBlobUrl] = useState(null);
    const [isTeacher, setisTeacher] = useState(false);
    

    const location = useLocation()
    
    const { notesId } = location.state || {};

    const navigate = useNavigate();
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
        setisTeacher(false)// need to uncomment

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
  getNote()
  }
    const getNote = async() => {
            setLoading(true)
    try {
          const token = localStorage.getItem('authToken');
    const response = await axios.post('/api/notes/getnote', 
       { note_id: notesId }, 
       {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        
      })
      console.log(response)
      var url = await fetchPdf(response.data.pdf_url)
      response.data.blob_url = url
      setNotes([response.data])

      setLoading(false)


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
        console.log("In 1")

          navigate('/teacherauth')
      }
      else {
                console.log("In 2",error)

          navigate('/teacherauth')

      }
    }
    setLoading(false)
}

        const fetchPdf = async (pdfUrl) => {
            try {
                const response = await fetch(pdfUrl);
                const blob = await response.blob();
                const url = URL.createObjectURL(blob);
                return url
            } catch (error) {
                console.error('Failed to load PDF:', error);
            }
        };

useEffect(()=>{
    getUserStatus()
},[])

useEffect(()=>{
    console.log(notes, blobUrl)
},[blobUrl])


    return (
      <>
      {!body?(null):(
        <>
        {loading===true?<Loading></Loading>:null}
        <Header props={{teacher:isTeacher}}></Header>

        <div className="App">
{notes.length > 0 && (
    <h1>{notes[0].course_name}, {notes[0].course_section}</h1>
)}            <div className="pdf-grid">
                {(notes.map((pdf, index) => (
                    <PdfViewer 
                        key={index}
                        pdfUrl={pdf.pdf_url} 
                        title={pdf.last_number}
                        wordUrl={pdf.word_url}
                        subject={pdf.course_name}
                        blobUrl={pdf.blob_url}
                        name={pdf.notes_name}
                        id={pdf.notes_id}
                        teacher={isTeacher}
                    />
                )))}
            </div>
        </div>
        </>
      )}</>
    );
}

export default EditNotes;