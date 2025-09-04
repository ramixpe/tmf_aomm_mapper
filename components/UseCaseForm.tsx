
import React, { useState } from 'react';
import { Domain } from '../types';
import type { UseCaseInput } from '../types';

interface UseCaseFormProps {
  onSubmit: (data: UseCaseInput) => void;
  isLoading: boolean;
}

export const UseCaseForm: React.FC<UseCaseFormProps> = ({ onSubmit, isLoading }) => {
  const [name, setName] = useState<string>('Field Footprint Validation');
  const [description, setDescription] = useState<string>('Monitoring the visits of field teams and flag any impacted customer under the same network element within the visit time to ensure no impact on live customers during assurance and fulfilment visits.');
  const [domain, setDomain] = useState<Domain>(Domain.UNOC);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !domain) {
      alert('Please fill out all fields.');
      return;
    }
    onSubmit({ name, description, domain });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="useCaseName" className="block text-sm font-medium text-slate-300 mb-1">
          Use Case Name
        </label>
        <input
          id="useCaseName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Proactive Network Healing"
          className="w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-sky-500 focus:border-sky-500 text-slate-100 p-2"
          disabled={isLoading}
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={6}
          placeholder="Provide a detailed description of the use case..."
          className="w-full bg-slate-700 border-slate-600 rounded-md shadow-sm focus:ring-sky-500 focus:border-sky-500 text-slate-100 p-2"
          disabled={isLoading}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Domain</label>
        <div className="flex space-x-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="domain"
              value={Domain.UNOC}
              checked={domain === Domain.UNOC}
              onChange={(e) => setDomain(e.target.value as Domain)}
              className="form-radio h-4 w-4 text-sky-500 bg-slate-700 border-slate-600 focus:ring-sky-500"
              disabled={isLoading}
            />
            <span className="text-slate-200">UNOC</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="domain"
              value={Domain.IPNOC}
              checked={domain === Domain.IPNOC}
              onChange={(e) => setDomain(e.target.value as Domain)}
              className="form-radio h-4 w-4 text-sky-500 bg-slate-700 border-slate-600 focus:ring-sky-500"
              disabled={isLoading}
            />
            <span className="text-slate-200">IPNOC</span>
          </label>
        </div>
      </div>
      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Use Case'}
        </button>
      </div>
    </form>
  );
};
