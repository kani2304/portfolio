import React from 'react';

export const PredictXVisual: React.FC = () => {
  return (
    <div className="w-full bg-paper-panel border-2 border-ink-900 overflow-hidden relative font-mono select-none">
      {/* Top Telemetry Header */}
      <div className="bg-ink-900 text-paper px-3 py-1.5 flex items-center justify-between text-[11px] border-b border-ink-900">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-vermilion" />
          <span className="font-bold tracking-wider">UNIT-04 TELEMETRY</span>
          <span className="text-paper/60 text-[9px] hidden sm:inline">// BEARING MONITOR</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="px-1.5 py-0.5 bg-paper/20 rounded font-bold text-paper">
            120 HZ RTDB
          </span>
          <span className="text-vermilion font-bold">STATUS: NOMINAL</span>
        </div>
      </div>

      {/* Sensor Graphs & Metrics Grid */}
      <div className="p-3 bg-paper space-y-2">
        {/* Metric Badges */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-1.5 bg-paper-card border border-ink-900/30">
            <span className="text-[8px] text-muted uppercase block">VIBRATION RMS</span>
            <span className="text-xs font-bold text-ink-900">2.41 mm/s</span>
          </div>
          <div className="p-1.5 bg-paper-card border border-ink-900/30">
            <span className="text-[8px] text-muted uppercase block">SURFACE TEMP</span>
            <span className="text-xs font-bold text-ink-900">64.2 °C</span>
          </div>
          <div className="p-1.5 bg-paper-card border border-ink-900/30">
            <span className="text-[8px] text-muted uppercase block">MOTOR RPM</span>
            <span className="text-xs font-bold text-ink-900">1,780 RPM</span>
          </div>
        </div>

        {/* SVG Sensor Waveform */}
        <div className="p-2 bg-paper-card border border-ink-900/30 relative">
          <div className="flex items-center justify-between text-[8px] text-muted mb-1">
            <span>FREQUENCY RESPONSE SPECTRUM</span>
            <span className="text-vermilion font-bold">REALTIME STREAM</span>
          </div>
          <svg className="w-full h-12 stroke-current text-ink-900 overflow-visible" viewBox="0 0 300 40">
            {/* Grid Lines */}
            <line x1="0" y1="10" x2="300" y2="10" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 2" />
            <line x1="0" y1="20" x2="300" y2="20" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 2" />
            <line x1="0" y1="30" x2="300" y2="30" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 2" />
            {/* Waveform Path */}
            <path
              d="M0,20 Q15,8 30,20 T60,20 T90,5 T105,32 T120,20 T150,18 T180,22 T210,8 T225,30 T240,20 T270,16 T300,20"
              fill="none"
              strokeWidth="2"
            />
            {/* Threshold Line */}
            <line x1="0" y1="6" x2="300" y2="6" stroke="#c9382b" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
          <div className="flex items-center justify-between text-[8px] text-ink-700 mt-1">
            <span>0.0s</span>
            <span className="text-vermilion font-bold">SAFETY CEILING: 3.5 mm/s</span>
            <span>2.5s</span>
          </div>
        </div>
      </div>

      {/* Footer Dispatch Status */}
      <div className="px-3 py-1.5 bg-paper-panel border-t border-ink-900/30 flex items-center justify-between text-[9px] text-ink-700">
        <div className="flex items-center gap-1.5">
          <span className="text-vermilion font-bold">▸</span>
          <span>DISPATCH: SENSORS ➔ ESP32 ➔ FIREBASE ➔ FLUTTER UI</span>
        </div>
        <span className="font-bold text-ink-900">FCM: ARMED</span>
      </div>
    </div>
  );
};

