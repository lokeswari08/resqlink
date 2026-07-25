import React, { useState } from 'react';
import { Brain, Camera, CheckCircle2, AlertTriangle, ShieldAlert, Sparkles, X, Upload, Layers } from 'lucide-react';
import { AIAnalysisResult } from '../../types';

interface AIDamageAnalyzerProps {
  onClose: () => void;
}

export const AIDamageAnalyzer: React.FC<AIDamageAnalyzerProps> = ({ onClose }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800');

  const sampleImages = [
    { label: 'Structural Collapse', url: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800' },
    { label: 'Severe Flooding', url: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800' },
    { label: 'Road Blockage', url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800' }
  ];

  const runAnalysis = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        id: `ai-eval-${Date.now()}`,
        imageUrl,
        damageType: imageUrl.includes('flooding') ? 'FLOOD' : imageUrl.includes('Road') ? 'ROAD_BLOCK' : 'STRUCTURAL',
        confidence: 97.8,
        severityScore: 9,
        priorityRecommendation: 'CRITICAL',
        detectedHazards: [
          'Unstable Reinforced Concrete Beam',
          'Exposed High Voltage Line',
          'Trapped Vehicle (2 occupants inferred)'
        ],
        aiSummary: 'High-confidence structural collapse detected. High probability of trapped individuals requiring heavy hydraulic extrication tools. Recommended immediate dispatch of Rescue Skiff & Heavy Rescue Unit.',
        duplicateIncidentDetected: false
      });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl text-white">
        
        {/* Modal Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-lg">
              <Brain className="w-6 h-6 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black uppercase text-indigo-400">ResQLink AI Computer Vision</h2>
                <span className="bg-indigo-950 border border-indigo-500/40 text-indigo-300 text-[10px] font-mono px-2 py-0.5 rounded font-bold">ResNet-101 Model</span>
              </div>
              <p className="text-xs text-gray-400">Automated disaster damage assessment, priority scoring, & hazard detection</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Image Selector / Upload */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Select Disaster Scene Image to Analyze</label>
            <div className="grid grid-cols-3 gap-3">
              {sampleImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => runAnalysis(img.url)}
                  className={`relative rounded-xl overflow-hidden border-2 text-left transition h-24 group ${
                    selectedImage === img.url ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-105 transition" />
                  <span className="absolute bottom-0 inset-x-0 bg-black/75 p-1 text-[10px] font-bold text-center text-white">{img.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Analysis Processing State */}
          {analyzing ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="relative flex items-center justify-center">
                <div className="w-20 h-20 border-4 border-indigo-600 rounded-full animate-spin border-t-transparent"></div>
                <Brain className="w-8 h-8 text-indigo-400 absolute animate-pulse" />
              </div>
              <p className="text-sm font-bold text-indigo-300">Running AI Vision Damage Classification & Priority Scoring...</p>
            </div>
          ) : result ? (
            /* AI Results Card */
            <div className="space-y-4 bg-slate-950 border border-slate-800 p-5 rounded-2xl">
              
              {/* Score Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-bold uppercase">Classification:</span>
                  <span className="bg-red-600 text-white text-xs font-black px-2.5 py-1 rounded-lg uppercase">{result.damageType}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-bold uppercase">Confidence:</span>
                  <span className="text-emerald-400 font-mono font-bold text-sm">{result.confidence}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-bold uppercase">Severity Rating:</span>
                  <span className="text-red-500 font-mono font-black text-lg">{result.severityScore} / 10</span>
                </div>
              </div>

              {/* Hazards Detected */}
              <div>
                <h4 className="text-xs font-extrabold uppercase text-amber-400 mb-2 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" /> Detected Hazards (Computer Vision):
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.detectedHazards.map((h, hIdx) => (
                    <span key={hIdx} className="bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs px-2.5 py-1 rounded-lg font-semibold">
                      ⚠️ {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Dispatch Summary */}
              <div>
                <h4 className="text-xs font-extrabold uppercase text-indigo-300 mb-1">AI Tactical Summary & Recommendation:</h4>
                <p className="text-xs text-gray-300 leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800 italic">
                  "{result.aiSummary}"
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-gray-400">
                <span>Duplicate Incident Status: <strong className="text-emerald-400">Unique (No duplicate found)</strong></span>
                <span className="text-indigo-400 font-bold">Priority: {result.priorityRecommendation}</span>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-gray-400 text-xs">
              Select any sample image above or click analyze to test ResQLink AI.
            </div>
          )}

          {!analyzing && !result && (
            <button
              onClick={() => runAnalysis(selectedImage)}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>RUN AI DAMAGE ANALYSIS NOW</span>
            </button>
          )}

        </div>
      </div>
    </div>
  );
};
