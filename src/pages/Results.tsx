import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  Download,
  Eye,
  Trash2,
  Filter
} from 'lucide-react';

interface AnalysisRecord {
  id: string;
  date: string;
  time: string;
  fileName: string;
  classification: 'Benign' | 'Malignant' | 'Uncertain';
  confidence: number;
  imageUrl: string;
  details: {
    tumorSize?: string;
    characteristics: string[];
  };
}

const Results = () => {
  const [filter, setFilter] = useState<'all' | 'benign' | 'malignant' | 'uncertain'>('all');

  // Mock data - replace with actual data storage
  const mockResults: AnalysisRecord[] = [
    {
      id: '1',
      date: '2024-01-15',
      time: '14:30',
      fileName: 'ultrasound_001.jpg',
      classification: 'Benign',
      confidence: 92,
      imageUrl: '/api/placeholder/300/200',
      details: {
        tumorSize: '1.2 cm',
        characteristics: ['Well-defined margins', 'Homogeneous echogenicity', 'No posterior shadowing']
      }
    },
    {
      id: '2',
      date: '2024-01-15',
      time: '10:15',
      fileName: 'breast_scan_002.png',
      classification: 'Malignant',
      confidence: 87,
      imageUrl: '/api/placeholder/300/200',
      details: {
        tumorSize: '2.3 cm',
        characteristics: ['Irregular margins', 'Heterogeneous echogenicity', 'Posterior acoustic shadowing']
      }
    },
    {
      id: '3',
      date: '2024-01-14',
      time: '16:45',
      fileName: 'patient_003_scan.jpg',
      classification: 'Uncertain',
      confidence: 73,
      imageUrl: '/api/placeholder/300/200',
      details: {
        characteristics: ['Partially obscured margins', 'Mixed echogenicity pattern']
      }
    },
    {
      id: '4',
      date: '2024-01-14',
      time: '11:20',
      fileName: 'ultrasound_004.dicom',
      classification: 'Benign',
      confidence: 95,
      imageUrl: '/api/placeholder/300/200',
      details: {
        tumorSize: '0.8 cm',
        characteristics: ['Smooth oval shape', 'Uniform internal texture', 'Clear boundaries']
      }
    }
  ];

  const filteredResults = mockResults.filter(result => {
    if (filter === 'all') return true;
    return result.classification.toLowerCase() === filter;
  });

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
        return <CheckCircle className="h-4 w-4" />;
      case 'Malignant':
        return <AlertTriangle className="h-4 w-4" />;
      case 'Uncertain':
        return <Info className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStats = () => {
    const total = mockResults.length;
    const benign = mockResults.filter(r => r.classification === 'Benign').length;
    const malignant = mockResults.filter(r => r.classification === 'Malignant').length;
    const uncertain = mockResults.filter(r => r.classification === 'Uncertain').length;
    
    return { total, benign, malignant, uncertain };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gradient-clinical">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Analysis Results</h1>
          <p className="text-muted-foreground">
            View and manage your previous ultrasound image analyses
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Scans</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-medical-green">{stats.benign}</div>
            <div className="text-sm text-muted-foreground">Benign</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{stats.malignant}</div>
            <div className="text-sm text-muted-foreground">Malignant</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-warm-accent">{stats.uncertain}</div>
            <div className="text-sm text-muted-foreground">Uncertain</div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6">
          <div className="flex items-center gap-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium text-foreground">Filter by:</span>
            <div className="flex gap-2">
              {['all', 'benign', 'malignant', 'uncertain'].map((filterType) => (
                <Button
                  key={filterType}
                  variant={filter === filterType ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(filterType as any)}
                  className="capitalize"
                >
                  {filterType}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Results List */}
        <div className="space-y-6">
          {filteredResults.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-muted-foreground mb-4">
                {filter === 'all' 
                  ? 'No analysis results found. Upload and analyze an ultrasound image to get started.'
                  : `No ${filter} results found.`
                }
              </div>
              <Button variant="outline">
                Start New Analysis
              </Button>
            </Card>
          ) : (
            filteredResults.map((result) => (
              <Card key={result.id} className="p-6">
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Image Preview */}
                  <div className="space-y-3">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-muted-foreground text-sm">Image Preview</div>
                    </div>
                    <div className="text-sm font-medium text-foreground truncate">
                      {result.fileName}
                    </div>
                  </div>

                  {/* Analysis Info */}
                  <div className="md:col-span-2 space-y-4">
                    <div className="flex items-center gap-4">
                      <Badge 
                        className={`px-3 py-1 ${getClassificationColor(result.classification)}`}
                      >
                        {getClassificationIcon(result.classification)}
                        <span className="ml-2">{result.classification}</span>
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {result.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {result.time}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>Confidence Level</span>
                        <span>{result.confidence}%</span>
                      </div>
                      <Progress value={result.confidence} className="h-2" />
                    </div>

                    {result.details.tumorSize && (
                      <div className="text-sm">
                        <span className="font-medium text-foreground">Size: </span>
                        <span className="text-muted-foreground">{result.details.tumorSize}</span>
                      </div>
                    )}

                    <div>
                      <div className="font-medium text-foreground text-sm mb-2">Key Characteristics:</div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {result.details.characteristics.slice(0, 2).map((char, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-1 h-1 bg-muted-foreground rounded-full mt-2"></div>
                            {char}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download Report
                    </Button>
                    <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Export Options */}
        {filteredResults.length > 0 && (
          <Card className="p-6 mt-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground mb-1">Export Results</h3>
                <p className="text-sm text-muted-foreground">
                  Download all filtered results as a comprehensive report
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF Report
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Results;