"use client";
import { useState } from "react";

export default function SentinelDashboard() {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/sentiment", { method: "POST" });
      const data = await res.json();
      setAnalysis(data);
    } catch (error) {
      console.error("Analysis failed", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0E1117] text-white font-sans p-6 md:p-10">
      
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">HubSpot Sentinel</h1>
          <p className="text-gray-400 mt-1">Account Health & Churn Prediction POC</p>
        </div>
        <button 
          onClick={runAnalysis} 
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)]"
        >
          {loading ? "Analyzing 30-Day Logs..." : "Scan Acme Corp (Mock)"}
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* KOLOM KIRI: RAW DATA (Input) */}
        <div className="col-span-1 bg-[#161B22] p-6 rounded-xl border border-gray-800 flex flex-col shadow-lg">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white">
            📥 CRM Raw Feed <span className="text-[10px] bg-gray-700 px-2 py-1 rounded uppercase tracking-wider text-gray-300">Last 30 Days</span>
          </h2>
          <div className="flex-1 bg-[#0D1117] rounded-lg p-5 text-sm text-gray-400 font-mono overflow-y-auto space-y-5 border border-gray-800 shadow-inner">
            <p><span className="text-blue-400 font-semibold">[Email]</span> "Hi team, the dashboard is great, but we noticed a bug..."</p>
            <p><span className="text-green-400 font-semibold">[Ticket]</span> Closed. Bug fixed.</p>
            <p><span className="text-blue-400 font-semibold">[Email]</span> "Hey, the export is broken again. Holding up board meeting."</p>
            <p><span className="text-purple-400 font-semibold">[Call Note]</span> Apologized to client. They sounded frustrated.</p>
            <p><span className="text-blue-400 font-semibold">[Email]</span> "Dealing with glitches for a month. Reviewing vendor list next quarter."</p>
            <p><span className="text-red-400 font-semibold">[Ticket]</span> Open, escalated to Tier 2.</p>
          </div>
          <p className="text-xs text-gray-500 mt-4 italic">*Standard CRM sentiment only tags these individually as positive/negative.*</p>
        </div>

        {/* KOLOM KANAN: AI SYNTHESIS (Output) */}
        <div className="col-span-1 lg:col-span-2 flex flex-col">
          {analysis ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 flex-1">
              
              {/* Top Metrics Grid */}
              <div className="grid grid-cols-3 gap-5">
                <div className="bg-[#161B22] p-5 rounded-xl border border-gray-800 shadow-lg">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-2">Health Score</p>
                  <div className="flex items-end gap-1">
                    <p className={`text-4xl font-bold ${analysis.healthScore < 50 ? 'text-red-500' : 'text-green-500'}`}>
                      {analysis.healthScore}
                    </p>
                    <span className="text-lg text-gray-600 font-medium mb-1">/100</span>
                  </div>
                  {/* Visual Progress Bar */}
                  <div className="w-full bg-gray-800 rounded-full h-1.5 mt-4">
                    <div className={`h-1.5 rounded-full ${analysis.healthScore < 50 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${analysis.healthScore}%` }}></div>
                  </div>
                </div>

                <div className="bg-[#161B22] p-5 rounded-xl border border-gray-800 shadow-lg">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-2">Churn Risk</p>
                  <p className={`text-2xl font-bold mt-2 ${analysis.churnRisk === 'High' ? 'text-red-500' : 'text-yellow-500'}`}>
                    {analysis.churnRisk}
                  </p>
                </div>

                <div className="bg-[#161B22] p-5 rounded-xl border border-gray-800 shadow-lg">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-2">30-Day Trend</p>
                  <p className="text-xl font-medium mt-2 text-orange-400 flex items-center gap-2">
                    📉 {analysis.sentimentTrend}
                  </p>
                </div>
              </div>

              {/* Executive Summary & Friction Points */}
              <div className="bg-[#161B22] p-7 rounded-xl border border-gray-800 shadow-lg">
                <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-4">AI Executive Diagnosis</h3>
                <p className="text-gray-200 text-lg leading-relaxed mb-8 italic border-l-4 border-purple-500 pl-4">"{analysis.executiveSummary}"</p>
                
                <h3 className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-4">Key Friction Points</h3>
                <ul className="space-y-3">
                  {analysis.frictionPoints.map((point: string, idx: number) => (
                    <li key={idx} className="flex gap-4 text-gray-300 bg-[#0D1117] p-3 rounded-lg border border-gray-800/50">
                      <span className="text-red-400">⚠️</span> {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Action (Premium Gradient Box) */}
              <div className="bg-gradient-to-br from-purple-900/30 via-purple-800/10 to-[#161B22] p-7 rounded-xl border border-purple-500/30 shadow-[0_0_20px_rgba(147,51,234,0.1)]">
                <h3 className="text-[10px] text-purple-400 uppercase tracking-widest font-bold mb-3">Recommended AM Action</h3>
                <p className="text-purple-50 font-medium text-lg leading-relaxed">👉 {analysis.recommendedAction}</p>
              </div>

            </div>
          ) : (
            <div className="flex-1 bg-[#161B22] rounded-xl border border-gray-800 border-dashed flex flex-col justify-center items-center p-10 text-center min-h-[500px]">
              <span className="text-5xl mb-6 opacity-50 drop-shadow-lg">🤖</span>
              <h3 className="text-xl font-semibold text-gray-300 mb-2">Awaiting AI Scan</h3>
              <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                Click the scan button to let Gemini synthesize the raw CRM logs and calculate the real account-level health score.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}