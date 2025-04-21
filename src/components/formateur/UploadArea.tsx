
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload, Video, FileText, Trash2 } from "lucide-react";

const UploadArea = () => {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center ${
          dragging ? "border-brand-blue bg-brand-blue/5" : "border-gray-300"
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="p-3 bg-gray-100 rounded-full">
            <Upload className="h-8 w-8 text-brand-blue" />
          </div>
          <h3 className="text-lg font-medium">Déposez vos fichiers ici</h3>
          <p className="text-sm text-gray-500">ou</p>
          <Label 
            htmlFor="file-upload" 
            className="bg-brand-blue text-white py-2 px-4 rounded-md hover:bg-brand-blue/90 transition-colors cursor-pointer"
          >
            Parcourir les fichiers
          </Label>
          <Input 
            id="file-upload" 
            type="file" 
            className="hidden" 
            multiple 
            onChange={handleFileInput}
          />
          <p className="text-xs text-gray-500 mt-2">
            Formats supportés: PDF, MP4, DOCX (Max: 100MB)
          </p>
        </div>
      </div>
      {files.length > 0 && (
        <div className="border rounded-lg p-4">
          <h3 className="font-medium mb-3">Fichiers sélectionnés ({files.length})</h3>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                <div className="flex items-center space-x-2">
                  {file.type.includes('video') ? (
                    <Video className="h-5 w-5 text-brand-blue" />
                  ) : (
                    <FileText className="h-5 w-5 text-brand-blue" />
                  )}
                  <span className="text-sm truncate max-w-xs">{file.name}</span>
                  <span className="text-xs text-gray-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button className="bg-brand-teal hover:bg-brand-teal/90">
              Télécharger tous les fichiers
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadArea;
