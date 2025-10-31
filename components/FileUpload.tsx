import React, { useState, useCallback } from 'react';
import type { DocumentFile } from '../types';

interface FileUploadProps {
  onFileSelect: (file: DocumentFile | null) => void;
}

const ALLOWED_FILE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'];
const ACCEPT_STRING = ALLOWED_FILE_TYPES.join(',');


const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<{ name: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = useCallback((file: File | null) => {
    if (file && ALLOWED_FILE_TYPES.includes(file.type)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        onFileSelect({
          base64: base64String,
          mimeType: file.type,
          name: file.name
        });

        if (file.type.startsWith('image/')) {
          setImagePreview(reader.result as string);
          setFileInfo(null);
        } else {
          setImagePreview(null);
          setFileInfo({ name: file.name });
        }
      };
      reader.readAsDataURL(file);
    } else {
      onFileSelect(null);
      setImagePreview(null);
      setFileInfo(null);
    }
  }, [onFileSelect]);

  const onDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileChange(e.target.files[0]);
    }
  };
  
  const removeFile = () => {
    setImagePreview(null);
    setFileInfo(null);
    onFileSelect(null);
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return (
    <div>
      {imagePreview ? (
        <div className="relative group">
          <img src={imagePreview} alt="Preview" className="w-full h-auto max-h-64 object-contain rounded-lg border border-slate-700"/>
          <button 
            onClick={removeFile} 
            className="absolute top-2 right-2 p-1.5 bg-slate-900/70 text-slate-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-500"
            aria-label="Remove image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      ) : fileInfo ? (
        <div className="relative group flex items-center p-4 rounded-lg border border-slate-700 bg-slate-800">
            <svg className="w-8 h-8 text-red-400 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
            <span className="ml-3 text-slate-300 truncate font-medium flex-1" title={fileInfo.name}>{fileInfo.name}</span>
            <button 
                onClick={removeFile} 
                className="p-1.5 bg-slate-900/70 text-slate-100 rounded-full hover:bg-red-500 ml-2"
                aria-label="Remove file"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
      ) : (
        <label
          htmlFor="file-upload"
          className={`flex flex-col items-center justify-center w-full h-32 px-4 transition bg-slate-900 border-2 border-slate-700 border-dashed rounded-md appearance-none cursor-pointer hover:border-indigo-500 focus:outline-none ${isDragging ? 'border-indigo-500' : ''}`}
          onDragEnter={onDragEnter}
          onDragLeave={onDragLeave}
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          <span className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span className="font-medium text-slate-400">
              Drop a document (Image/PDF) or <span className="text-indigo-400">browse</span>
            </span>
          </span>
          <input id="file-upload" type="file" name="file_upload" className="hidden" accept={ACCEPT_STRING} onChange={onFileInputChange} />
        </label>
      )}
    </div>
  );
};

export default FileUpload;
