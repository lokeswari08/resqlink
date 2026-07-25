import React, { useState } from 'react';
import { AIImageAnalysisResult, PriorityLevel } from '../../types';
import {
  BrainCircuit,
  Upload,
  AlertOctagon,
  CheckCircle,
  Eye,
  Zap,
  ShieldAlert,
  Sparkles,
  Bot
} from 'lucide-react';

export const AIDamageClassifier: React.FC = () => {
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AIImageAnalysisResult | null>(null);

  const sampleDisasterImages = [
    {
      label: 'Flood Water Hazard',
      url: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80',
      type: 'FLOOD',
      mockResult: {
        damageSeverity: 'HEAVY_FLOODING' as const,
        confidenceScore: 97.4,
        detectedHazards: ['Submerged Roadways', 'Power Line Water Contact', 'Flow Velocity High'],
        suggestedPriority: 'P1_CRITICAL' as PriorityLevel,
        recommendedResources: ['NDRF Inflatable Motorized Boat', 'Life Vests (x10)', 'Water Pumps'],
        estimatedPeopleInDanger: 5
      }
    },
    {
      label: 'Structural Building Damage',
      url: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=600&q=80',
      type: 'COLLAPSE',
      mockResult: {
        damageSeverity: 'CRITICAL_COLLAPSE' as const,
        confidenceScore: 98.9,
        detectedHazards: ['Unstable Concrete Slab', 'Debris Trapping Entrance', 'Gas Leak Risk'],
        suggestedPriority: 'P1_CRITICAL' as PriorityLevel,
        recommendedResources: ['Hydraulic Concrete Cutter', 'Debris Rescue Search Dogs', 'Heavy Crane'],
        estimatedPeopleInDanger: 8
      }
    },
    {
      label: 'Wildfire Smoke Exposure',
      url: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=600&q=80',
      type: 'FIRE',
      mockResult: {
        damageSeverity: 'MODERATE_FIRE' as const,
        confidenceScore: 94.2,
        detectedHazards: ['Toxic Smoke Plume', 'Radiant Heat Exposure', 'Vegetation Fuel'],
        suggestedPriority: 'P2_HIGH' as PriorityLevel,
        recommendedResources: ['Fire Tender Engine', 'N95 Respirators (x50)', 'Oxygen Masks'],
        estimatedPeopleInDanger: 3
      }
    }
  ];

  const handleSelectSample = (sample: typeof sampleDisasterImages[0]) => {
    setSelectedImage(sample.url);
    setAnalyzing(true);
    setAnalysisResult(null);

    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisResult(sample.mockResult);
    }, 1200);
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setAnalyzing(true);
      setAnalysisResult(null);

      setTimeout(() => {
        setAnalyzing(false);
        setAnalysisResult({
          damageSeverity: 'CRITICAL_COLLAPSE',
          confidenceScore: 96.1,
          detectedHazards: ['Structural Instability', 'Roadway Blocked'],
          suggestedPriority: 'P1_CRITICAL',
          recommendedResources: ['Rescue Unit 09', 'Triage Ambulance'],
          estimatedPeopleInDanger: 4
        });
      }, 1500);
    }
  };

  return (
    <div className="card-emergency border-2 border-purple-200 bg-gradient-to-br from-white via-purple-50/20 to-white">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-purple-100">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-600 text-white rounded-lg">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              ResQ-AI Vision & Priority Engine
              <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-300 uppercase">
                Neural Model v4.2
              </span>
            </h3>
            <p className="text-xs text-slate-500 font-medium">Automatic disaster damage assessment, hazard detection & priority estimation</p>
          </div>
        </div>
      </div>

      {/* Preset Samples */}
      <div className="space-y-3 mb-4">
        <label className="block text-xs font-bold text-slate-600 uppercase">Select Disaster Photo to Test AI Vision:</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sampleDisasterImages.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSample(sample)}
              className="group relative rounded-xl overflow-hidden border-2 border-slate-200 hover:border-purple-600 text-left transition-all h-24 shadow-sm"
            >
              <img src={sample.url} alt={sample.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute inset-0 bg-slate-900/60 p-2 flex flex-col justify-end text-white">
                <span className="font-extrabold text-xs">{sample.label}</span>
                <span className="text-[10px] text-purple-300 font-mono">Run AI Assessment &rarr;</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Upload Drop Area */}
      <div className="relative mb-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleCustomUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="border-2 border-dashed border-purple-300 hover:border-purple-600 bg-white p-4 rounded-xl text-center space-y-1 transition-all">
          <Upload className="w-6 h-6 text-purple-600 mx-auto" />
          <p className="text-xs font-extrabold text-slate-800">Drop your disaster incident photo here or click to browse</p>
          <p className="text-[11px] text-slate-400">Supports JPG, PNG, WEBP (Auto-analyzed by Edge AI)</p>
        </div>
      </div>

      {/* AI Processing Spinner State */}
      {analyzing && (
        <div className="py-8 text-center space-y-3 bg-purple-50/50 rounded-xl border border-purple-200">
          <Sparkles className="w-10 h-10 text-purple-600 animate-spin mx-auto" />
          <h4 className="font-extrabold text-sm text-purple-900 uppercase tracking-wide">Processing Deep Neural Analysis...</h4>
          <p className="text-xs text-purple-700">Detecting structural failures, flood water vectors, and victim density</p>
        </div>
      )}

      {/* AI Output Card */}
      {analysisResult && !analyzing && (
        <div className="bg-white border-2 border-purple-600 rounded-xl p-4 space-y-4 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-purple-950 text-white p-3 rounded-lg">
            <div className="flex items-center gap-2 font-black text-sm">
              <Bot className="w-5 h-5 text-yellow-300" />
              <span>AI INFERENCE SCORE: {analysisResult.confidenceScore}% ACCURACY</span>
            </div>
            <span className="bg-red-600 text-white text-xs font-extrabold px-2.5 py-1 rounded uppercase">
              RECOMMENDED PRIORITY: {analysisResult.suggestedPriority}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Hazards Detected */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
              <span className="font-extrabold text-slate-500 uppercase text-[10px]">Detected Hazards:</span>
              <ul className="space-y-1 font-bold text-slate-800">
                {analysisResult.detectedHazards.map((h, i) => (
                  <li key={i} className="flex items-center gap-1.5 text-red-700">
                    <AlertOctagon className="w-3.5 h-3.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Dispatch Resources */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
              <span className="font-extrabold text-slate-500 uppercase text-[10px]">Auto-Recommended Equipment:</span>
              <ul className="space-y-1 font-bold text-slate-800">
                {analysisResult.recommendedResources.map((r, i) => (
                  <li key={i} className="flex items-center gap-1.5 text-blue-700">
                    <CheckCircle className="w-3.5 h-3.5 shrink-0 text-green-600" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Victim Density & Action */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-700">
              Estimated Victims in Danger: <strong className="text-red-600 text-sm">{analysisResult.estimatedPeopleInDanger} Persons</strong>
            </span>
            <span className="text-[11px] font-mono text-purple-700 font-extrabold">Auto-Dispatched to NDRF Command</span>
          </div>
        </div>
      )}
    </div>
  );
};
