import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface AnalysisResult {
  classification: 'Benign' | 'Malignant' | 'Uncertain';
  confidence: number;
  details: {
    tumorSize?: string;
    characteristics: string[];
    recommendations: string[];
  };
}

interface AnalysisResultsProps {
  results: AnalysisResult;
  isLoading: boolean;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ results, isLoading }) => {
  if (isLoading) {
    return (
      <Card className="p-8">
        <div className="text-center space-y-4">
          <div className="animate-pulse">
            <div className="h-8 w-32 bg-muted rounded mx-auto mb-4"></div>
            <div className="h-4 w-48 bg-muted rounded mx-auto mb-2"></div>
            <div className="h-4 w-36 bg-muted rounded mx-auto"></div>
          </div>
          <Progress value={75} className="max-w-md mx-auto" />
          <p className="text-muted-foreground">Analyzing ultrasound image...</p>
        </div>
      </Card>
    );
  }

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'Benign':
        return 'bg-medical-green text-white';
      case 'Malignant':
        return 'bg-destructive text-white';
      case 'Uncertain':
        return 'bg-warm-accent text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getClassificationIcon = (classification: string) => {
    switch (classification) {
      case 'Benign':
        return <CheckCircle className="h-5 w-5" />;
      case 'Malignant':
        return <AlertTriangle className="h-5 w-5" />;
      case 'Uncertain':
        return <Info className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <Card className="p-8">
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Analysis Results
          </h3>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <Badge 
              className={`px-4 py-2 text-lg font-medium ${getClassificationColor(results.classification)}`}
            >
              {getClassificationIcon(results.classification)}
              <span className="ml-2">{results.classification}</span>
            </Badge>
          </div>

          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Confidence Level</span>
              <span>{Math.round(results.confidence)}%</span>
            </div>
            <Progress value={results.confidence} className="h-3" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {results.details.characteristics.length > 0 && (
            <div>
              <h4 className="font-semibold text-foreground mb-3">Image Characteristics</h4>
              <ul className="space-y-2">
                {results.details.characteristics.map((characteristic, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-foreground">{characteristic}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-foreground mb-3">Recommendations</h4>
            <ul className="space-y-2">
              {results.details.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <div className="w-2 h-2 bg-warm-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-foreground">{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {results.details.tumorSize && (
          <div className="bg-clinical-gray-light p-4 rounded-lg">
            <h4 className="font-semibold text-foreground mb-2">Measurements</h4>
            <p className="text-sm text-foreground">
              Estimated size: <span className="font-medium">{results.details.tumorSize}</span>
            </p>
          </div>
        )}

        <div className="bg-warm-accent-light/20 border border-warm-accent/20 p-4 rounded-lg">
          <p className="text-sm text-foreground">
            <strong>Important:</strong> This analysis is for educational and research purposes only. 
            Always consult with qualified healthcare professionals for medical diagnosis and treatment decisions.
          </p>
        </div>
      </div>
    </Card>
  );
};