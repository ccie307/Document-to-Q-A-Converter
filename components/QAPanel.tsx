import React from 'react';
import type { QAPair } from '../types';
import Spinner from './Spinner';

interface QAPanelProps {
  isLoading: boolean;
  error: string | null;
  qaPairs: QAPair[];
}

const QAPairCard: React.FC<{ qaPair: QAPair; index: number }> = ({ qaPair, index }) => (
    <div className="bg-slate-800/70 p-4 rounded-lg border border-slate-700 transition-all duration-300 hover:border-indigo-500">
        <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-indigo-500 text-slate-50 font-bold text-sm">
                Q{index + 1}
            </div>
            <div className="flex-1">
                <p className="font-semibold text-slate-200">{qaPair.question}</p>
            </div>
        </div>
        <div className="flex items-start space-x-3 mt-3 pl-11">
             <div className="flex-1 border-l-2 border-slate-600 pl-4">
                 <p className="text-slate-300 whitespace-pre-wrap">{qaPair.answer}</p>
                 {qaPair.imageBase64 && (
                    <div className="mt-4 rounded-lg overflow-hidden border border-slate-600 bg-slate-700/50 p-1 max-w-sm">
                      <img 
                        src={`data:image/png;base64,${qaPair.imageBase64}`} 
                        alt="Illustration for the answer" 
                        className="max-w-full h-auto rounded"
                      />
                    </div>
                 )}
            </div>
        </div>
    </div>
);


const QAPanel: React.FC<QAPanelProps> = ({ isLoading, error, qaPairs }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
        <Spinner />
        <p className="mt-4 text-slate-400">Generating Q&A pairs...</p>
        <p className="text-sm text-slate-500">This may take a moment, especially if generating images.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center bg-red-900/20 p-4 rounded-lg border border-red-500/50">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="mt-4 font-semibold text-red-300">Generation Failed</p>
        <p className="mt-2 text-sm text-red-400 max-w-md">{error}</p>
      </div>
    );
  }

  if (qaPairs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c.251.042.506.092.766.148a3.75 3.75 0 0 1 3.42 6.166l-3.118 3.118a1.5 1.5 0 0 0 2.122 2.122l3.118-3.118a3.75 3.75 0 0 1 6.166 3.42c.056.26.106.515.148.766M9.75 3.104C8.72 3.253 7.76 3.536 6.897 4.018a2.25 2.25 0 0 0-1.065 2.05c0 .748.518 1.385 1.254 1.542a2.25 2.25 0 0 1 1.065 2.05v3.518a2.25 2.25 0 0 0 1.065 2.05c.736.157 1.488.434 2.254.838a2.25 2.25 0 0 0 2.33 0l.008-.004a2.25 2.25 0 0 1 2.33 0l.008.004c.766-.404 1.518-.68 2.254-.837a2.25 2.25 0 0 0 1.065-2.05v-3.518a2.25 2.25 0 0 1 1.065-2.05c.736-.157 1.488-.434 2.254-.838a2.25 2.25 0 0 0 1.065-2.05c0-.748-.518-1.385-1.254-1.542a2.25 2.25 0 0 1-1.065-2.05c-.042-.251-.092-.506-.148-.766" />
        </svg>
        <p className="mt-4 text-slate-400">Your generated Q&A pairs will appear here.</p>
        <p className="text-sm text-slate-500">Upload a document and click "Generate".</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 h-full overflow-y-auto max-h-[calc(100vh-250px)] pr-2">
      {qaPairs.map((pair, index) => (
        <QAPairCard key={index} qaPair={pair} index={index} />
      ))}
    </div>
  );
};

export default QAPanel;