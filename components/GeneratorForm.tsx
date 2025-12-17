import React, { useState, useEffect } from 'react';
import { CandidateData, DocumentType } from '../types';
import { Loader2 } from 'lucide-react';

interface GeneratorFormProps {
  onUpdate: (data: CandidateData) => void;
  data: CandidateData;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onUpdate, data }) => {
  const [localData, setLocalData] = useState<CandidateData>(data);

  // Sync prop changes to local state
  useEffect(() => {
    setLocalData(data);
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newData = { ...localData, [name]: value };
    setLocalData(newData);
    onUpdate(newData);
  };

  // Shared classes for consistent styling and visibility
  const inputClasses = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white";
  const labelClasses = "block text-sm font-medium text-gray-800 mb-1";

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 bg-gray-50">
        <h2 className="text-lg font-bold text-gray-900">1. Candidate Details</h2>
        <p className="text-sm text-gray-600">Fill in the details to generate the document.</p>
      </div>
      
      <div className="p-6 flex-1 overflow-y-auto">
        <div className="space-y-6">
          
          {/* Document Type Selector */}
          <div>
            <label className={labelClasses}>Document Type</label>
            <select
              name="documentType"
              value={localData.documentType}
              onChange={handleChange}
              className={inputClasses}
            >
              {Object.values(DocumentType).map((type) => (
                <option key={type} value={type} className="text-gray-900">{type}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className={labelClasses}>Candidate Full Name</label>
              <input
                type="text"
                name="fullName"
                value={localData.fullName}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className={inputClasses}
              />
            </div>

            {/* Email */}
            <div>
              <label className={labelClasses}>Email Address</label>
              <input
                type="email"
                name="email"
                value={localData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={inputClasses}
              />
            </div>

            {/* Employee ID */}
            <div>
              <label className={labelClasses}>Employee ID</label>
              <input
                type="text"
                name="employeeId"
                value={localData.employeeId}
                onChange={handleChange}
                placeholder="e.g. EMP-2024-001"
                className={inputClasses}
              />
            </div>

            {/* Position */}
            <div>
              <label className={labelClasses}>Position / Role</label>
              <input
                type="text"
                name="position"
                value={localData.position}
                onChange={handleChange}
                placeholder="e.g. Senior Developer"
                className={inputClasses}
              />
            </div>

            {/* Department */}
            <div>
              <label className={labelClasses}>Department</label>
              <input
                type="text"
                name="department"
                value={localData.department}
                onChange={handleChange}
                placeholder="e.g. Engineering"
                className={inputClasses}
              />
            </div>

            {/* Salary */}
            <div>
              <label className={labelClasses}>Annual Salary (CTC)</label>
              <input
                type="text"
                name="salary"
                value={localData.salary}
                onChange={handleChange}
                placeholder="e.g. $85,000"
                className={inputClasses}
              />
            </div>

            {/* Joining Date */}
            <div>
              <label className={labelClasses}>Joining / Start Date</label>
              <input
                type="date"
                name="joiningDate"
                value={localData.joiningDate}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>

             {/* Company Name */}
             <div>
              <label className={labelClasses}>Company Name</label>
              <input
                type="text"
                name="companyName"
                value={localData.companyName}
                onChange={handleChange}
                placeholder="e.g. Tech Corp Inc."
                className={inputClasses}
              />
            </div>
          </div>
          
          <div className="pt-4 text-xs text-gray-500">
            * All fields are required for accurate document generation.
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratorForm;