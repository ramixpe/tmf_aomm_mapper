
import React from 'react';
import type { AOMMAnalysisResult } from '../types';

interface ResultsDisplayProps {
  data: AOMMAnalysisResult;
}

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h4 className="text-md font-semibold text-sky-400 mb-2">{title}</h4>
        {children}
    </div>
);

const JustificationBlock: React.FC<{ item: { capability: string } | { question: string }; justification: string }> = ({ item, justification }) => (
    <div className="p-3 bg-slate-900/50 rounded-md border border-slate-700/50">
        <p className="font-semibold text-slate-200">{'capability' in item ? item.capability : item.question}</p>
        <p className="text-sm text-slate-400 mt-1 italic">
            <span className="font-medium not-italic text-slate-300">Justification:</span> {justification}
        </p>
    </div>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data }) => {
    return (
        <div className="w-full text-left space-y-4 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <InfoCard title="Use Case">
                    <p className="text-slate-200 font-medium">{data.use_case_name}</p>
                </InfoCard>
                <InfoCard title="Domain">
                    <p className="text-slate-200 font-medium">{data.domain}</p>
                </InfoCard>
                <InfoCard title="Maturity Score">
                    <p className="text-2xl font-bold text-sky-400">{data.maturity_score.score.toFixed(1)}</p>
                </InfoCard>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <h4 className="text-md font-semibold text-sky-400 mb-2">Score Justification</h4>
                <p className="text-sm text-slate-300">{data.maturity_score.justification}</p>
            </div>
            
            <div>
                <h3 className="text-lg font-semibold text-slate-200 mt-6 mb-3">L1 Linked Capabilities</h3>
                <div className="space-y-3">
                    {data.l1_linked_capabilities.map((item, index) => (
                        <JustificationBlock key={`l1-${index}`} item={{capability: item.capability}} justification={item.justification} />
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-slate-200 mt-6 mb-3">L2 Linked Capabilities</h3>
                <div className="space-y-3">
                    {data.l2_linked_capabilities.map((item, index) => (
                        <JustificationBlock key={`l2-${index}`} item={{capability: item.capability}} justification={item.justification} />
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-slate-200 mt-6 mb-3">Linked Questions</h3>
                <div className="space-y-3">
                    {data.linked_questions.map((item, index) => (
                        <JustificationBlock key={`q-${index}`} item={{question: item.question}} justification={item.justification} />
                    ))}
                </div>
            </div>
        </div>
    );
};
