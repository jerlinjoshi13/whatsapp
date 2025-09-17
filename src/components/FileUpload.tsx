import React from 'react';
import { Camera, FileText, Image, Music } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const fileTypes = [
    { type: 'image', label: 'Photos', icon: Image, accept: 'image/*' },
    { type: 'camera', label: 'Camera', icon: Camera, accept: 'image/*' },
    { type: 'document', label: 'Documents', icon: FileText, accept: '.pdf,.doc,.docx,.txt' },
    { type: 'audio', label: 'Audio', icon: Music, accept: 'audio/*' }
  ];

  const handleFileClick = (accept: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        onFileSelect(file);
      }
    };
    input.click();
  };

  return (
    <div className="bg-white border rounded-lg shadow-lg p-4 w-64">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Attach Files</h3>
      <div className="space-y-2">
        {fileTypes.map((fileType) => (
          <button
            key={fileType.type}
            onClick={() => handleFileClick(fileType.accept)}
            className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <fileType.icon className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-700">{fileType.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FileUpload;