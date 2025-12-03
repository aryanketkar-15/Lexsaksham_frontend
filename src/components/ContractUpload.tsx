import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Download,
  FileIcon,
  Trash2
} from 'lucide-react';

const allowedFileTypes = ['.pdf', '.docx', '.doc'];
const maxFileSize = 10 * 1024 * 1024; // 10MB

export default function ContractUpload() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files.filter(file => {
      const isValidType = allowedFileTypes.some(type => 
        file.name.toLowerCase().endsWith(type)
      );
      const isValidSize = file.size <= maxFileSize;
      
      if (!isValidType) {
        toast.error(`${file.name} is not a supported file type`);
        return false;
      }
      if (!isValidSize) {
        toast.error(`${file.name} is too large (max 10MB)`);
        return false;
      }
      return true;
    });

    const newFiles = validFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      status: 'pending',
      progress: 0,
      type: getFileType(file.name),
      uploadedAt: new Date()
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    // Start uploading
    newFiles.forEach(fileData => uploadFile(fileData));
  };

  const getFileType = (filename) => {
    if (filename.toLowerCase().endsWith('.pdf')) return 'PDF';
    if (filename.toLowerCase().endsWith('.docx')) return 'DOCX';
    if (filename.toLowerCase().endsWith('.doc')) return 'DOC';
    return 'Unknown';
  };

  const uploadFile = async (fileData) => {
    setIsUploading(true);
    
    // Simulate upload progress
    const updateProgress = (progress) => {
      setUploadedFiles(prev => 
        prev.map(f => 
          f.id === fileData.id 
            ? { ...f, progress, status: progress === 100 ? 'completed' : 'uploading' }
            : f
        )
      );
    };

    // Simulate upload with progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      updateProgress(i);
    }

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUploadedFiles(prev => 
      prev.map(f => 
        f.id === fileData.id 
          ? { 
              ...f, 
              status: 'analyzed',
              analysis: {
                riskLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
                clauses: Math.floor(Math.random() * 50) + 10,
                issues: Math.floor(Math.random() * 5)
              }
            }
          : f
      )
    );

    toast.success(`${fileData.name} uploaded and analyzed successfully!`);
    setIsUploading(false);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const exportResults = (format) => {
    toast.success(`Exporting results as ${format}...`);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Upload Contracts</h1>
          <p className="text-muted-foreground">
            Upload your contract documents for AI-powered analysis and risk assessment
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => exportResults('PDF')}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={() => exportResults('CSV')}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Documents</CardTitle>
          <CardDescription>
            Drag and drop your contract files here, or click to browse. Supports PDF, DOC, and DOCX files up to 10MB.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragOver 
                ? 'border-primary bg-primary/5' 
                : 'border-muted-foreground/25 hover:border-primary/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="flex flex-col items-center space-y-4 cursor-pointer">
              <div className={`p-4 rounded-full ${isDragOver ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <Upload className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-medium">Drop files here or click to browse</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Supported formats: PDF, DOC, DOCX (Max 10MB per file)
                </p>
              </div>
              <Button variant={isDragOver ? 'secondary' : 'outline'}>
                Choose Files
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* File Type Validation */}
      <Card>
        <CardHeader>
          <CardTitle>File Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Supported Formats</p>
                <p className="text-sm text-green-600">PDF, DOC, DOCX</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <FileIcon className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-blue-800">Maximum Size</p>
                <p className="text-sm text-blue-600">10MB per file</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <AlertCircle className="h-5 w-5 text-purple-600" />
              <div>
                <p className="font-medium text-purple-800">Processing Time</p>
                <p className="text-sm text-purple-600">~30 seconds per file</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Files ({uploadedFiles.length})</CardTitle>
            <CardDescription>
              Track the upload progress and analysis results for your documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uploadedFiles.map((fileData) => (
                <motion.div
                  key={fileData.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="p-2 bg-muted rounded">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium truncate">{fileData.name}</h4>
                          <Badge variant="outline">{fileData.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatFileSize(fileData.size)} â€¢ Uploaded {fileData.uploadedAt.toLocaleTimeString()}
                        </p>
                        
                        {/* Progress Bar */}
                        {fileData.status === 'uploading' && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Uploading...</span>
                              <span>{fileData.progress}%</span>
                            </div>
                            <Progress value={fileData.progress} className="mt-1" />
                          </div>
                        )}
                        
                        {/* Analysis Results */}
                        {fileData.status === 'analyzed' && fileData.analysis && (
                          <div className="mt-3 grid grid-cols-3 gap-4">
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Risk Level</p>
                              <Badge className={getRiskColor(fileData.analysis.riskLevel)}>
                                {fileData.analysis.riskLevel}
                              </Badge>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Clauses Found</p>
                              <p className="text-sm font-medium">{fileData.analysis.clauses}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-muted-foreground">Issues Detected</p>
                              <p className="text-sm font-medium">{fileData.analysis.issues}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      {fileData.status === 'completed' && (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                      {fileData.status === 'analyzed' && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={`/contracts/${fileData.id}`}>View Details</a>
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => removeFile(fileData.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Success/Failure Notifications */}
      {uploadedFiles.some(f => f.status === 'analyzed') && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <p className="text-green-800 font-medium">Upload and Analysis Complete</p>
            </div>
            <p className="text-green-700 text-sm mt-1">
              All files have been successfully processed and are ready for review.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

