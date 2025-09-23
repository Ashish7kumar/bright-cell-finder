import React, { useState } from 'react';
import { ImageUpload } from '@/components/ImageUpload';
import { AnalysisResults } from '@/components/AnalysisResults';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Brain, Shield, Zap, Activity } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AnalysisResult {
  classification: 'Benign' | 'Malignant' | 'Uncertain';
  confidence: number;
  details: {
    tumorSize?: string;
    characteristics: string[];
    recommendations: string[];
  };
}

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  // Mock analysis function - replace with actual API call
  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    setResults(null);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Mock results
    const mockResults: AnalysisResult = {
      classification: Math.random() > 0.7 ? 'Malignant' : 'Benign',
      confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
      details: {
        tumorSize: Math.random() > 0.5 ? `${(Math.random() * 2 + 0.5).toFixed(1)} cm` : undefined,
        characteristics: [
          'Well-defined margins',
          'Homogeneous echogenicity',
          'No posterior acoustic shadowing',
          'Regular shape and contour'
        ],
        recommendations: [
          'Follow-up ultrasound in 6 months',
          'Consider biopsy for definitive diagnosis',
          'Correlate with clinical findings',
          'Additional imaging may be beneficial'
        ]
      }
    };

    setResults(mockResults);
    setIsAnalyzing(false);
    
    toast({
      title: "Analysis Complete",
      description: "Image analysis has been completed successfully.",
    });
  };

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      analyzeImage(selectedFile);
    }
  };

  const resetAnalysis = () => {
    setSelectedFile(null);
    setResults(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-clinical">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-clinical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">MedScan AI</h1>
                <p className="text-sm text-muted-foreground">Breast Cancer Ultrasound Analysis</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedFile && !results && (
          <>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Advanced AI-Powered Medical Imaging Analysis
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Upload breast ultrasound images for instant, accurate analysis using our state-of-the-art 
                machine learning model trained on thousands of medical images.
              </p>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="p-6 text-center">
                <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">AI-Powered Analysis</h3>
                <p className="text-muted-foreground">
                  Advanced deep learning algorithms trained on extensive medical datasets
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Zap className="h-12 w-12 text-warm-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Instant Results</h3>
                <p className="text-muted-foreground">
                  Get detailed analysis results within seconds of uploading your image
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Shield className="h-12 w-12 text-medical-green mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Medical Grade</h3>
                <p className="text-muted-foreground">
                  Professional-grade accuracy designed for research and educational use
                </p>
              </Card>
            </div>
          </>
        )}

        {/* Main Content */}
        <div className="space-y-8">
          <ImageUpload 
            onImageSelect={handleImageSelect} 
            isAnalyzing={isAnalyzing}
          />

          {selectedFile && !results && !isAnalyzing && (
            <div className="text-center">
              <Button 
                onClick={handleAnalyze}
                size="lg"
                className="bg-primary hover:bg-primary/90"
              >
                <Brain className="h-5 w-5 mr-2" />
                Analyze Image
              </Button>
            </div>
          )}

          {(isAnalyzing || results) && (
            <AnalysisResults 
              results={results!} 
              isLoading={isAnalyzing}
            />
          )}

          {results && (
            <div className="text-center">
              <Button 
                onClick={resetAnalysis}
                variant="outline"
                size="lg"
              >
                Analyze Another Image
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">
            <p className="mb-2">
              <strong>Disclaimer:</strong> This tool is designed for research and educational purposes only.
            </p>
            <p>
              Always consult qualified healthcare professionals for medical diagnosis and treatment decisions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;