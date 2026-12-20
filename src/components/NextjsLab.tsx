import React, { useState } from 'react';
import { Play, RotateCcw, Server, Laptop, Zap, FolderTree, FileCode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NextjsLabProps {
  lang: 'id' | 'en';
}

export const NextjsLab: React.FC<NextjsLabProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'rsc' | 'actions' | 'rendering'>('rsc');
  const [selectedFile, setSelectedFile] = useState<string>('page.tsx');
  
  // Interactive Server Action demo state
  const [actionInput, setActionInput] = useState('didi@enterprise.com');
  const [isMutating, setIsMutating] = useState(false);
  const [actionLog, setActionLog] = useState<{ id: number; time: string; msg: string; type: 'info' | 'success' | 'server' }[]>([]);

  // Rendering simulator state
  const [renderMode, setRenderMode] = useState<'ppr' | 'isr' | 'ssr' | 'ssg'>('ppr');

  const runServerActionSimulation = () => {
    if (!actionInput) return;
    setIsMutating(true);
    setActionLog([
      { id: 1, time: new Date().toLocaleTimeString(), msg: `[Client] Form diserahkan via Server Action dispatch ('use server')`, type: 'info' }
    ]);

    setTimeout(() => {
      setActionLog(prev => [
        ...prev,
        { id: 2, time: new Date().toLocaleTimeString(), msg: `[Server] Zod validation lolos untuk ${actionInput}`, type: 'server' },
        { id: 3, time: new Date().toLocaleTimeString(), msg: `[Database] Mutasi SQL tersimpan (latency 24ms)`, type: 'server' }
      ]);
    }, 400);

    setTimeout(() => {
      setActionLog(prev => [
        ...prev,
        { id: 4, time: new Date().toLocaleTimeString(), msg: `[Next.js Cache] revalidatePath('/dashboard') sukses dieksekusi`, type: 'success' },
        { id: 5, time: new Date().toLocaleTimeString(), msg: `[Client UI] Optimistic state disinkronkan tanpa reload halaman`, type: 'success' }
      ]);
      setIsMutating(false);
    }, 900);
  };

  const fileDefinitions: Record<string, { role: string; roleEn: string; desc: string; descEn: string; badge: string }> = {
    'layout.tsx': {
      role: 'Root / Segment Shell',
      roleEn: 'Root / Segment Shell',
      desc: 'Membungkus halaman tanpa me-render ulang saat navigasi internal terjadi. Mempertahankan state scroll dan audio/sidebar.',
      descEn: 'Wraps child pages without re-rendering during sub-route navigation. Preserves scroll and sidebar interactive states.',
      badge: 'Server Component'
    },
    'page.tsx': {
      role: 'Route Leaf View',
      roleEn: 'Route Leaf View',
      desc: 'Titik masuk halaman spesifik URL. Secara default di App Router adalah Server Component dengan direct database query.',
      descEn: 'The unique leaf UI for the URL path. By default a zero-bundle Server Component with direct DB queries.',
      badge: 'Server Component'
    },
    'loading.tsx': {
      role: 'Streaming Suspense Boundary',
      roleEn: 'Streaming Suspense Boundary',
      desc: 'Langsung dikirim ke browser saat server sedang menyelesaikan async await di page.tsx. Menghilangkan white screen.',
      descEn: 'Instantly pushed to browser while the server resolves page async promises. Eliminates layout shifts and white flashes.',
      badge: 'Instant Shell'
    },
    'error.tsx': {
      role: 'Client Error Boundary',
      roleEn: 'Client Error Boundary',
      desc: 'Menangkap runtime error secara granular di level segmen tanpa merusak seluruh halaman aplikasi.',
      descEn: 'Granularly catches runtime errors within the segment without taking down the outer application shell.',
      badge: 'Client Component'
    },
    'route.ts': {
      role: 'Edge Route Handler',
      roleEn: 'Edge Route Handler',
      desc: 'Endpoint API native Web Request/Response untuk webhook Stripe, RSS feeds, atau streaming data JSON.',
      descEn: 'Web Request/Response native API endpoint ideal for webhooks, RSS feeds, or high-throughput JSON streaming.',
      badge: 'Edge / Node'
    }
  };

  return (
    <section id="lab" className="py-20 border-b border-zinc-800/80 bg-zinc-950/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 font-semibold mb-2">
            02. {lang === 'id' ? 'LABORATORIUM ARSITEKTUR' : 'ARCHITECTURE LAB'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {lang === 'id' ? 'Eksplorasi Interaktif Kemampuan Next.js' : 'Interactive Next.js Capabilities Lab'}
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            {lang === 'id'
              ? 'Buktikan pemahaman mendalam tentang siklus hidup Next.js 15: Server Components, Server Actions, dan strategi rendering modern.'
              : 'Test and inspect Next.js 15 architectural foundations: Server Components, Server Actions, and real-time rendering trade-offs.'}
          </p>
        </div>

        {/* Tab Switcher (Interactive Segmented Control with motion) */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-zinc-900 border border-zinc-800 rounded-xl mb-8 max-w-xl">
          <button
            onClick={() => setActiveTab('rsc')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap active:scale-95 ${
              activeTab === 'rsc'
                ? 'bg-zinc-800 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {lang === 'id' ? 'Arsitektur App Router' : 'App Router Architecture'}
          </button>
          <button
            onClick={() => setActiveTab('actions')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap active:scale-95 ${
              activeTab === 'actions'
                ? 'bg-zinc-800 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {lang === 'id' ? 'Simulasi Server Actions' : 'Server Actions Simulator'}
          </button>
          <button
            onClick={() => setActiveTab('rendering')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap active:scale-95 ${
              activeTab === 'rendering'
                ? 'bg-zinc-800 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {lang === 'id' ? 'Benchmark Rendering' : 'Rendering Benchmark'}
          </button>
        </div>

        {/* TAB 1: App Router Architecture Tree & File Inspector */}
        <AnimatePresence mode="wait">
          {activeTab === 'rsc' && (
            <motion.div
              key="rsc"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* File Directory Visualizer */}
              <div className="lg:col-span-4 p-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 pb-3 border-b border-zinc-800">
                    <FolderTree className="w-4 h-4 text-emerald-400" />
                    <span>app/dashboard/</span>
                  </div>
                  
                  <div className="mt-4 space-y-1.5 font-mono text-xs">
                    {['layout.tsx', 'page.tsx', 'loading.tsx', 'error.tsx', 'route.ts'].map((fileName) => (
                      <button
                        key={fileName}
                        onClick={() => setSelectedFile(fileName)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                          selectedFile === fileName
                            ? 'bg-zinc-800 text-white border border-zinc-700/80'
                            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <FileCode className={`w-3.5 h-3.5 ${selectedFile === fileName ? 'text-emerald-400' : 'text-zinc-500'}`} />
                          <span>{fileName}</span>
                        </div>
                        <span className="text-[10px] text-zinc-500 font-sans">
                          {fileDefinitions[fileName].badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 text-[11px] text-zinc-400">
                  <span>{lang === 'id' ? 'Klik file untuk melihat peran arsitekturnya.' : 'Click any file to inspect architectural behavior.'}</span>
                </div>
              </div>

              {/* File Details & Live Architecture Flow */}
              <div className="lg:col-span-8 p-6 bg-zinc-900/90 border border-zinc-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                    <div>
                      <span className="text-xs font-mono text-emerald-400">{selectedFile}</span>
                      <h3 className="text-xl font-bold text-white mt-1">
                        {lang === 'id' ? fileDefinitions[selectedFile].role : fileDefinitions[selectedFile].roleEn}
                      </h3>
                    </div>
                    <span className="px-3 py-1 text-xs font-mono bg-zinc-800 border border-zinc-700 rounded-md text-zinc-300">
                      {fileDefinitions[selectedFile].badge}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                    {lang === 'id' ? fileDefinitions[selectedFile].desc : fileDefinitions[selectedFile].descEn}
                  </p>

                  {/* Architecture Visual Execution Flow */}
                  <div className="mt-6 p-4 bg-zinc-950 rounded-xl border border-zinc-800/90 space-y-4">
                    <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      {lang === 'id' ? 'Alur Eksekusi Next.js Engine' : 'Next.js Engine Execution Path'}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                        <div className="flex items-center gap-1.5 text-purple-400 font-semibold mb-1">
                          <Server className="w-3.5 h-3.5" />
                          <span>1. Edge / Node Server</span>
                        </div>
                        <p className="text-zinc-400 text-[11px]">
                          {selectedFile === 'page.tsx' || selectedFile === 'layout.tsx'
                            ? 'Mengeksekusi fetch tanpa serialisasi token ke browser.'
                            : 'Streaming static HTML shell ke client seketika.'}
                        </p>
                      </div>

                      <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                        <div className="flex items-center gap-1.5 text-blue-400 font-semibold mb-1">
                          <Zap className="w-3.5 h-3.5" />
                          <span>2. Streaming Chunks</span>
                        </div>
                        <p className="text-zinc-400 text-[11px]">
                          React Flight protocol mengirim stream format ringkas berbasis wire.
                        </p>
                      </div>

                      <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
                          <Laptop className="w-3.5 h-3.5" />
                          <span>3. Client Hydration</span>
                        </div>
                        <p className="text-zinc-400 text-[11px]">
                          Hanya interactive client component yang memuat listener event DOM.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-zinc-400 pt-3 border-t border-zinc-800">
                  <span>Next.js 15 App Router Specification</span>
                  <span className="font-mono text-emerald-400">Zero JS Client Weight: Passed</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: Server Action Mutation Simulator */}
          {activeTab === 'actions' && (
            <motion.div
              key="actions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-5 p-6 bg-zinc-900/90 border border-zinc-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-purple-400 mb-2 font-semibold">
                    'use server' DIRECT DISPATCH
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {lang === 'id' ? 'Uji Coba Mutasi Data Server Action' : 'Server Action Live Mutation Test'}
                  </h3>
                  <p className="text-xs text-zinc-300 mb-6 leading-relaxed">
                    {lang === 'id'
                      ? 'Tanpa perlu membuat handler express terpisah atau fetch manual. Server action langsung mengeksekusi function di backend dengan keamanan type-safe otomatis.'
                      : 'Zero endpoint boilerplate. Calls direct backend functions with automated RPC serialization and CSRF protection.'}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Input Parameter (e.g. Email / Payload):
                      </label>
                      <input
                        type="text"
                        value={actionInput}
                        onChange={(e) => setActionInput(e.target.value)}
                        placeholder="Masukkan nilai..."
                        className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <button
                      onClick={runServerActionSimulation}
                      disabled={isMutating}
                      className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 text-zinc-950 disabled:text-zinc-500 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      {isMutating ? (
                        <>
                          <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                          <span>{lang === 'id' ? 'Mengeksekusi di Server...' : 'Dispatching to Server...'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{lang === 'id' ? 'Jalankan Server Action' : 'Execute Server Action'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 text-[11px] text-zinc-500">
                  <span>{lang === 'id' ? 'Mendukung optimistic updates dan auto revalidation cache.' : 'Supports optimistic updates and automated revalidation tags.'}</span>
                </div>
              </div>

              {/* Execution Logs Terminal */}
              <div className="lg:col-span-7 p-6 bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col justify-between font-mono">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-xs text-zinc-400">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${isMutating ? 'bg-amber-400 animate-ping' : 'bg-emerald-500'}`} />
                      <span>Server Action Telemetry Stream</span>
                    </div>
                    <span className="text-[10px] text-zinc-500">Next.js RPC Bridge</span>
                  </div>

                  <div className="mt-4 space-y-2 text-xs min-h-[180px]">
                    {actionLog.length === 0 ? (
                      <div className="text-zinc-600 text-[11px] italic py-8 text-center">
                        {lang === 'id' 
                          ? '// Klik "Jalankan Server Action" di sebelah kiri untuk melihat log proses RPC server-side.'
                          : '// Click "Execute Server Action" on the left to inspect server-side RPC execution.'}
                      </div>
                    ) : (
                      actionLog.map((log) => (
                        <motion.div
                          key={log.id}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="text-zinc-600 text-[10px] shrink-0">{log.time}</span>
                          <span className={
                            log.type === 'success' 
                              ? 'text-emerald-400' 
                              : log.type === 'server' 
                                ? 'text-purple-400' 
                                : 'text-zinc-300'
                          }>
                            {log.msg}
                          </span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Protocol: POST /__next_action</span>
                  <span>Content-Type: multipart/form-data</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Rendering Benchmark */}
          {activeTab === 'rendering' && (
            <motion.div
              key="rendering"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-6 bg-zinc-900/90 border border-zinc-800 rounded-2xl"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {lang === 'id' ? 'Komparasi Strategi Rendering Next.js' : 'Next.js Rendering Strategy Comparison'}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    {lang === 'id'
                      ? 'Pilih strategi rendering untuk melihat trade-off performa, caching, dan freshness data.'
                      : 'Select a rendering paradigm to evaluate performance, caching, and freshness tradeoffs.'}
                  </p>
                </div>

                {/* Mode Selector */}
                <div className="flex flex-wrap gap-2">
                  {(['ppr', 'isr', 'ssg', 'ssr'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setRenderMode(mode)}
                      className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg uppercase transition-all active:scale-95 ${
                        renderMode === mode
                          ? 'bg-emerald-500 text-zinc-950 shadow-sm'
                          : 'bg-zinc-800 text-zinc-300 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rendering Stats Cards with animated values */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <motion.div 
                  key={`ttfb-${renderMode}`}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl"
                >
                  <div className="text-[11px] font-mono text-zinc-500">Time to First Byte (TTFB)</div>
                  <div className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
                    {renderMode === 'ppr' ? '25ms' : renderMode === 'ssg' ? '20ms' : renderMode === 'isr' ? '30ms' : '180ms'}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-1 font-mono">
                    {renderMode === 'ssr' ? 'Server compute overhead' : 'Edge CDN Cached'}
                  </div>
                </motion.div>

                <motion.div 
                  key={`fresh-${renderMode}`}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl"
                >
                  <div className="text-[11px] font-mono text-zinc-500">Data Freshness</div>
                  <div className="text-2xl font-bold font-mono text-white mt-1">
                    {renderMode === 'ssr' || renderMode === 'ppr' ? 'Real-time' : renderMode === 'isr' ? 'Cached + Reval' : 'Build-time'}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-1 font-mono">
                    {renderMode === 'isr' ? 'revalidate: 60s' : renderMode === 'ppr' ? 'Streaming dynamic shell' : 'Static snapshot'}
                  </div>
                </motion.div>

                <motion.div 
                  key={`cost-${renderMode}`}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl"
                >
                  <div className="text-[11px] font-mono text-zinc-500">Server Compute Cost</div>
                  <div className="text-2xl font-bold font-mono text-white mt-1">
                    {renderMode === 'ssr' ? 'Tinggi (High)' : renderMode === 'ppr' ? 'Sangat Rendah' : 'Nol (Zero)'}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-1 font-mono">
                    {renderMode === 'ssg' ? 'Zero compute per request' : 'Scale to zero compliant'}
                  </div>
                </motion.div>

                <motion.div 
                  key={`use-${renderMode}`}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl"
                >
                  <div className="text-[11px] font-mono text-zinc-500">Ideal Use Case</div>
                  <div className="text-sm font-bold text-emerald-400 mt-1">
                    {renderMode === 'ppr' ? 'E-Commerce / Dashboard' : renderMode === 'isr' ? 'News / Catalog' : renderMode === 'ssg' ? 'Docs / Landing' : 'Stock Exchange / Live'}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-1 font-mono">
                    Next.js Production Standard
                  </div>
                </motion.div>
              </div>

              <div className="mt-6 p-4 bg-zinc-950 border border-zinc-800 rounded-xl font-mono text-xs text-zinc-300">
                <span className="text-zinc-500">// Next.js Config Snapshot for {renderMode.toUpperCase()}:</span>
                <pre className="mt-2 text-emerald-400 text-[11px] overflow-x-auto">
                  {renderMode === 'ppr' && `export const experimental_ppr = true;\n// Static frame delivered immediately, dynamic components streamed inside <Suspense>`}
                  {renderMode === 'isr' && `export const revalidate = 60; // Regenerate page in background every 60 seconds upon traffic`}
                  {renderMode === 'ssg' && `export const dynamic = 'force-static'; // Fully prerendered at build time, 100% cache hit`}
                  {renderMode === 'ssr' && `export const dynamic = 'force-dynamic'; // Rendered on every incoming request on Node/Edge`}
                </pre>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
