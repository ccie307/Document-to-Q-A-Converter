import React, { useState, useCallback } from 'react';
import { generateQAPairs } from './services/geminiService';
import type { QAPair, DocumentFile } from './types';
import FileUpload from './components/FileUpload';
import QAPanel from './components/QAPanel';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';

function App() {
  const [documentFile, setDocumentFile] = useState<DocumentFile | null>(null);
  const [qaPairs, setQaPairs] = useState<QAPair[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneration = useCallback(async () => {
    if (!documentFile) {
      setError('Please upload a document to begin.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setQaPairs([]);

    try {
      const result = await generateQAPairs(documentFile);
      setQaPairs(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`An error occurred: ${err.message}`);
      } else {
        setError('An unknown error occurred during generation.');
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [documentFile]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="flex flex-col gap-6 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg">
            <div>
              <h2 className="text-xl font-bold text-indigo-400 mb-3">1. Upload Your Document</h2>
              <p className="text-slate-400 mb-4 text-sm">
                Upload a document (Image or PDF). The AI will read the text and analyze the content to generate Q&A pairs.
              </p>
            </div>
            <FileUpload onFileSelect={setDocumentFile} />
            <ControlPanel isLoading={isLoading} onGenerate={handleGeneration} />
          </div>

          {/* Output Section */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg min-h-[500px]">
            <h2 className="text-xl font-bold text-indigo-400 mb-4">2. Generated Q&A Pairs</h2>
            <QAPanel isLoading={isLoading} error={error} qaPairs={qaPairs} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
