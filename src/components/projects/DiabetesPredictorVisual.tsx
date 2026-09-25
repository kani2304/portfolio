import React from 'react';

export const DiabetesPredictorVisual: React.FC = () => {
  return (
    <div className="w-full bg-paper-panel border-2 border-ink-900 overflow-hidden relative font-mono select-none">
      {/* Top Application Bar */}
      <div className="bg-ink-900 text-paper px-3 py-1.5 flex items-center justify-between text-[11px] border-b border-ink-900">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-vermilion" />
          <span className="font-bold tracking-wider">CLASSIFICATION PIPELINE</span>
          <span className="text-paper/60 text-[9px] hidden sm:inline">// SCIKIT-LEARN</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="px-1.5 py-0.5 bg-paper/20 rounded font-bold text-paper">
            TEST ACCURACY: 85%
          </span>
          <span className="text-vermilion font-bold hidden sm:inline">VERIFIED</span>
        </div>
      </div>

      {/* Feature Weights & Model Metrics Grid */}
      <div className="p-3 bg-paper space-y-2">
        {/* Feature Importance Bars */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[8px] text-muted pb-0.5 border-b border-ink-900/10">
            <span>FEATURE IMPORTANCE WEIGHTS (NORMALIZED)</span>
            <span className="text-vermilion font-bold">STANDARD SCALER</span>
          </div>

          {/* Feature 1: Glucose */}
          <div className="space-y-0.5">
            <div className="flex justify-between text-[9px]">
              <span className="font-bold text-ink-900">Plasma Glucose (mg/dL)</span>
              <span className="font-bold text-vermilion">0.42</span>
            </div>
            <div className="w-full h-1.5 bg-paper-panel border border-ink-900/30 overflow-hidden">
              <div className="h-full bg-ink-900" style={{ width: '42%' }} />
            </div>
          </div>

          {/* Feature 2: BMI */}
          <div className="space-y-0.5">
            <div className="flex justify-between text-[9px]">
              <span className="font-bold text-ink-900">Body Mass Index (BMI)</span>
              <span className="font-bold text-ink-800">0.28</span>
            </div>
            <div className="w-full h-1.5 bg-paper-panel border border-ink-900/30 overflow-hidden">
              <div className="h-full bg-ink-900" style={{ width: '28%' }} />
            </div>
          </div>

          {/* Feature 3: Age */}
          <div className="space-y-0.5">
            <div className="flex justify-between text-[9px]">
              <span className="font-bold text-ink-900">Age Factor</span>
              <span className="font-bold text-ink-800">0.18</span>
            </div>
            <div className="w-full h-1.5 bg-paper-panel border border-ink-900/30 overflow-hidden">
              <div className="h-full bg-ink-900" style={{ width: '18%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline Strip */}
      <div className="px-3 py-1.5 bg-paper-panel border-t border-ink-900/30 flex items-center justify-between text-[9px] text-ink-700">
        <div className="flex items-center gap-1.5">
          <span className="text-vermilion font-bold">▸</span>
          <span>PIPELINE: IMPUTE ➔ STANDARDIZE ➔ LOGISTIC/SVM ➔ EVAL</span>
        </div>
        <span className="font-bold text-ink-900">RESEARCH MODEL</span>
      </div>
    </div>
  );
};

