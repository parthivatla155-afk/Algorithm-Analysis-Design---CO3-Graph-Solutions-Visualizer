import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';

export const PdfViewerTab: React.FC = () => {
  const pdfPath = '/public/assets/aistudio/PRACTICE_QUESTION_CO3_26-27_CSE2631_AAD1__1__df8d247e.pdf';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              Official Practice Question Paper (CO3)
            </h2>
            <p className="text-sm text-slate-400">ITER, Siksha 'O' Anusandhan - CSE 2631 Algorithm Analysis and Design 1</p>
          </div>

          <a
            href={pdfPath}
            download
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-900/50 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>

        <div className="w-full h-[650px] bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
          <iframe
            src={pdfPath}
            className="w-full h-full"
            title="Practice Question PDF"
          />
        </div>
      </div>
    </div>
  );
};
