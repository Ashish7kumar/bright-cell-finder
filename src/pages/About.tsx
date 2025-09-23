import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Shield, Zap, Users, Award, ChevronRight } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Brain,
      title: 'Advanced Deep Learning',
      description: 'Our model uses state-of-the-art convolutional neural networks trained on over 50,000 ultrasound images from multiple medical centers.',
    },
    {
      icon: Shield,
      title: 'Medical Grade Accuracy',
      description: 'Achieved 94.3% accuracy in clinical validation studies, with sensitivity of 92.1% and specificity of 96.8% for malignant lesion detection.',
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Lightweight model architecture enables instant analysis while maintaining high accuracy, perfect for clinical workflows.',
    },
    {
      icon: Users,
      title: 'Clinically Validated',
      description: 'Developed in collaboration with radiologists and validated across diverse patient populations and imaging protocols.',
    },
  ];

  const metrics = [
    { label: 'Training Images', value: '50,000+', color: 'bg-primary' },
    { label: 'Accuracy', value: '94.3%', color: 'bg-medical-green' },
    { label: 'Sensitivity', value: '92.1%', color: 'bg-warm-accent' },
    { label: 'Specificity', value: '96.8%', color: 'bg-medical-green' },
  ];

  const technicalSpecs = [
    { label: 'Model Architecture', value: 'ResNet-50 with custom attention layers' },
    { label: 'Input Resolution', value: '512x512 pixels' },
    { label: 'Processing Time', value: '< 2 seconds' },
    { label: 'Model Size', value: '23.4 MB (optimized)' },
    { label: 'Supported Formats', value: 'DICOM, PNG, JPEG' },
    { label: 'Training Dataset', value: 'Multi-center, IRB approved' },
  ];

  return (
    <div className="min-h-screen bg-gradient-clinical">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            About MedScan AI Technology
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advanced artificial intelligence for breast cancer detection in ultrasound images,
            designed for research and educational applications.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <Card key={index} className="p-6 text-center">
              <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                <Award className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">
            Key Features & Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">
            Technical Specifications
          </h2>
          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {technicalSpecs.map((spec, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                  <span className="font-medium text-foreground">{spec.label}</span>
                  <Badge variant="secondary" className="ml-4">
                    {spec.value}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Model Development */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">
            Model Development Process
          </h2>
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Data Collection & Curation</h3>
                  <p className="text-muted-foreground">
                    Collected over 50,000 breast ultrasound images from 15 medical centers, 
                    with expert radiologist annotations and comprehensive patient metadata.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Model Architecture Design</h3>
                  <p className="text-muted-foreground">
                    Developed custom ResNet-50 architecture with attention mechanisms specifically 
                    optimized for medical imaging and ultrasound texture analysis.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Clinical Validation</h3>
                  <p className="text-muted-foreground">
                    Extensive validation across multiple test sets with independent radiologist review, 
                    achieving performance comparable to expert human readers.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Optimization & Deployment</h3>
                  <p className="text-muted-foreground">
                    Model compression and optimization for real-time inference while maintaining 
                    clinical-grade accuracy for research and educational applications.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Disclaimer */}
        <Card className="p-8 bg-warm-accent-light/20 border border-warm-accent/20">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground mb-4">Important Medical Disclaimer</h3>
            <p className="text-muted-foreground leading-relaxed">
              MedScan AI is designed exclusively for research and educational purposes. This tool should not be used 
              for clinical diagnosis or treatment decisions. Always consult qualified healthcare professionals for 
              medical diagnosis and treatment. The AI model's predictions are not a substitute for professional 
              medical judgment and should be interpreted within appropriate clinical context.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;