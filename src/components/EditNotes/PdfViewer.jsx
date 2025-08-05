import React, { useState } from 'react';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { saveAs } from 'file-saver';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import './PdfViewer.css'; // Import the CSS file
import { useLocation, useNavigate } from 'react-router-dom';


const PdfViewer = ({ pdfUrl, title, wordUrl, subject, blobUrl, name, id, teacher }) => {
    const [isConverting, setIsConverting] = useState(false);
    const defaultLayoutPluginInstance = defaultLayoutPlugin();
    const navigate = useNavigate();

    
    const handleDownload = () => {
        saveAs(pdfUrl, `${subject} lecture no${title || 'document'}.pdf`);
    };
    const handleEdit = () => {
        saveAs(wordUrl, `${subject} lecture no ${title || 'document'}.docx`);
        navigate('/edit-notes-submit', { state: { name: name, subject: subject, title: title, id: id } });
    };

    const handleConvertToWord = async () => {
        setIsConverting(true);
        try {
            // [Previous conversion logic remains exactly the same]
            // ... (keep all your existing conversion code)
            
        } catch (error) {
            console.error('Conversion error:', error);
            alert(`Failed to convert PDF to Word: ${error.message}`);
        } finally {
            setIsConverting(false);
        }
    };

    return (
        <div className="pdf-viewer-wrapper">
            <div className="pdf-card">
                <h3 className="pdf-title">Lecture # {title}</h3>
                <div className="pdf-viewer-container">
                    <iframe
                        src={pdfUrl}
                        width="100%"
                        height="800px"
                        title="PDF Viewer"
                    />
                    {/* <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                        <Viewer
                            fileUrl={blobUrl}
                            plugins={[defaultLayoutPluginInstance]}
                        />
                    </Worker> */}
                </div>
                <div className="pdf-controls">
                    {teacher === true?
                    <button 
                        onClick={handleEdit} 
                        disabled={isConverting}
                        className="pdf-button convert-button"
                        title="Convert PDF to Word document"
                    >
                        Edit Notes
                    </button>:null}
                    <button 
                        onClick={handleDownload} 
                        disabled={isConverting}
                        className="pdf-button download-button"
                        title="Download original PDF"
                    >
                        Download PDF
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PdfViewer;