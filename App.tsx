
import React, { useState, useCallback } from 'react';
import type { UseCaseInput, AOMMAnalysisResult } from './types';
import { analyzeUseCase } from './services/geminiService';
import { UseCaseForm } from './components/UseCaseForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AOMMAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (data: UseCaseInput) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeUseCase(data);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const Header: React.FC = () => (
    <div className="text-center p-6 bg-slate-800/50 rounded-xl shadow-lg mb-8 border border-slate-700">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 mb-2">
            AOMM Use Case Analyzer
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
            Leverage AI to automatically map your network operations use cases to the TM Forum's Autonomous Operations Maturity Model (AOMM) framework.
        </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700">
            <h2 className="text-2xl font-semibold mb-4 text-sky-400">Enter Use Case Details</h2>
            <UseCaseForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-700 min-h-[500px] flex flex-col">
            <h2 className="text-2xl font-semibold mb-4 text-sky-400">Analysis Results</h2>
            <div className="flex-grow flex items-center justify-center">
              {isLoading && <LoadingSpinner />}
              {error && <ErrorMessage message={error} />}
              {analysisResult && <ResultsDisplay data={analysisResult} />}
              {!isLoading && !error && !analysisResult && (
                <div className="text-center text-slate-500">
                  <p className="text-lg">Your AOMM analysis will appear here.</p>
                  <p>Fill out the form and click "Analyze" to begin.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
