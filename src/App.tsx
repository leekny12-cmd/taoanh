/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Palette, 
  Type, 
  Layout, 
  Download, 
  RefreshCw, 
  ChevronRight, 
  Layers,
  Search,
  Check,
  Image as ImageIcon,
  PenTool,
  Briefcase,
  Zap
} from 'lucide-react';
import { generateLogoImage, suggestLogoConcepts } from './services/geminiService';

// Types
interface LogoConcept {
  visualDescription: string;
  recommendedColors: string;
  vibe: string;
}

const LOGO_STYLES = [
  { id: 'minimalist', name: 'Tối giản', icon: <Layers className="w-4 h-4" /> },
  { id: 'modern', name: 'Hiện đại', icon: <Zap className="w-4 h-4" /> },
  { id: 'vintage', name: 'Cổ điển', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'playful', name: 'Vui nhộn', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'geometric', name: 'Hình học', icon: <Layout className="w-4 h-4" /> },
];

const COLOR_PALETTES = [
  { name: 'Xanh chuyên nghiệp', colors: ['#0F172A', '#3B82F6', '#94A3B8'] },
  { name: 'Xanh thiên nhiên', colors: ['#064E3B', '#10B981', '#D1FAE5'] },
  { name: 'Vàng sang trọng', colors: ['#1C1917', '#D97706', '#FDE68A'] },
  { name: 'Cam năng động', colors: ['#7C2D12', '#F97316', '#FFEDD5'] },
  { name: 'Tím hiện đại', colors: ['#4C1D95', '#8B5CF6', '#EDE9FE'] },
];

export default function App() {
  const [brandName, setBrandName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(LOGO_STYLES[0].id);
  const [selectedPalette, setSelectedPalette] = useState(COLOR_PALETTES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLogo, setGeneratedLogo] = useState<string | null>(null);
  const [concepts, setConcepts] = useState<LogoConcept[]>([]);
  const [step, setStep] = useState(1);

  const handleGenerate = async () => {
    if (!brandName) return;
    
    setIsGenerating(true);
    try {
      // Step 1: Get concepts
      const suggestedConcepts = await suggestLogoConcepts(brandName, description);
      setConcepts(suggestedConcepts);
      
      // Step 2: Generate actual image based on the first concept or general prompt
      const logoUrl = await generateLogoImage(
        brandName, 
        selectedStyle, 
        selectedPalette.name
      );
      setGeneratedLogo(logoUrl);
      setStep(3);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="border-b border-black/5 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
              <PenTool size={18} />
            </div>
            <span className="font-bold text-xl tracking-tight">LogoAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black/60">
            <a href="#" className="hover:text-black transition-colors">Mẫu thiết kế</a>
            <a href="#" className="hover:text-black transition-colors">Bộ sưu tập</a>
            <a href="#" className="hover:text-black transition-colors">Bảng giá</a>
          </nav>
          <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-black/80 transition-all">
            Bắt đầu
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Sidebar Controls */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 space-y-6">
              <div className="space-y-2">
                <h2 className="text-sm font-bold uppercase tracking-widest text-black/40">Bước {step} trên 3</h2>
                <h1 className="text-2xl font-bold">Thiết kế thương hiệu</h1>
              </div>

              {/* Brand Name */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-black/60 flex items-center gap-2">
                    <Type size={14} /> Tên thương hiệu
                  </label>
                  <input 
                    type="text" 
                    placeholder="VD: Lumina Tech"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-black/60 flex items-center gap-2">
                    <Briefcase size={14} /> Lĩnh vực kinh doanh?
                  </label>
                  <textarea 
                    placeholder="Mô tả ngắn gọn về doanh nghiệp của bạn..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all resize-none"
                  />
                </div>
              </div>

              {/* Style Selection */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-black/60 flex items-center gap-2">
                  <Layout size={14} /> Phong cách thiết kế
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {LOGO_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                        selectedStyle === style.id 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700' 
                        : 'bg-white border-black/5 text-black/60 hover:border-black/20'
                      }`}
                    >
                      {style.icon}
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Palette */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-black/60 flex items-center gap-2">
                  <Palette size={14} /> Bảng màu chủ đạo
                </label>
                <div className="space-y-2">
                  {COLOR_PALETTES.map((palette) => (
                    <button
                      key={palette.name}
                      onClick={() => setSelectedPalette(palette)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl border transition-all ${
                        selectedPalette.name === palette.name 
                        ? 'border-emerald-500 bg-emerald-50/50' 
                        : 'border-black/5 hover:border-black/20'
                      }`}
                    >
                      <span className="text-xs font-medium ml-2">{palette.name}</span>
                      <div className="flex -space-x-1">
                        {palette.colors.map((color, i) => (
                          <div 
                            key={i} 
                            className="w-6 h-6 rounded-full border-2 border-white" 
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !brandName}
                className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/25"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Đang tạo phép màu...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Tạo Logo ngay
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[2rem] border border-black/5 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
              <div className="p-6 border-b border-black/5 flex items-center justify-between bg-white/50 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-black/30">Xem trước thiết kế</span>
                </div>
                {generatedLogo && (
                  <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:text-emerald-700 transition-colors">
                    <Download size={14} /> Tải xuống tài nguyên
                  </button>
                )}
              </div>

              <div className="flex-1 flex items-center justify-center p-12 bg-[#F1F3F5] relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                
                <AnimatePresence mode="wait">
                  {!generatedLogo && !isGenerating ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center space-y-6 max-w-md"
                    >
                      <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto text-black/10">
                        <ImageIcon size={40} />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold">Sẵn sàng sáng tạo?</h3>
                        <p className="text-black/50 text-sm leading-relaxed">
                          Điền thông tin thương hiệu và nhấn nút tạo. AI của chúng tôi sẽ thiết kế một bộ nhận diện độc nhất cho bạn.
                        </p>
                      </div>
                    </motion.div>
                  ) : isGenerating ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center space-y-8"
                    >
                      <div className="relative">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                          className="w-32 h-32 border-4 border-dashed border-emerald-500/30 rounded-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div 
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-16 h-16 bg-emerald-500 rounded-2xl shadow-xl shadow-emerald-500/40 flex items-center justify-center text-white"
                          >
                            <Sparkles size={32} />
                          </motion.div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold animate-pulse">Đang phân tích DNA thương hiệu...</h3>
                        <p className="text-black/40 text-xs font-medium uppercase tracking-widest">Áp dụng thẩm mỹ {selectedStyle}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative group"
                    >
                      <div className="absolute -inset-4 bg-white/50 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl shadow-black/10 relative">
                        <img 
                          src={generatedLogo!} 
                          alt="Generated Logo" 
                          className="w-64 h-64 object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      {/* Floating Tooltips */}
                      <motion.div 
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute -right-12 top-1/4 bg-white px-4 py-2 rounded-full shadow-lg border border-black/5 flex items-center gap-2"
                      >
                        <Check className="text-emerald-500" size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Sẵn sàng Vector</span>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Info / Concepts */}
              {concepts.length > 0 && (
                <div className="p-8 bg-white border-t border-black/5">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-6">Ý tưởng thiết kế từ AI</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {concepts.map((concept, i) => (
                      <div key={i} className="space-y-3 group cursor-default">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">0{i+1}</span>
                          <h4 className="text-sm font-bold group-hover:text-emerald-600 transition-colors">{concept.vibe}</h4>
                        </div>
                        <p className="text-xs text-black/50 leading-relaxed line-clamp-3">
                          {concept.visualDescription}
                        </p>
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-bold uppercase tracking-tighter text-black/30">Màu sắc:</span>
                          <span className="text-[10px] font-medium text-black/60">{concept.recommendedColors}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mockups Section */}
            {generatedLogo && (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid md:grid-cols-2 gap-8"
              >
                <div className="bg-zinc-900 rounded-[2rem] p-8 aspect-video flex flex-col justify-between text-white overflow-hidden relative">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-4">
                      <img src={generatedLogo} className="w-8 h-8 object-contain invert" alt="Mockup" />
                    </div>
                    <h4 className="text-lg font-bold">Nhận diện thương hiệu</h4>
                    <p className="text-white/40 text-sm">Phối cảnh danh thiếp cao cấp</p>
                  </div>
                  <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-500/20 blur-3xl rounded-full" />
                </div>

                <div className="bg-white rounded-[2rem] border border-black/5 p-8 aspect-video flex items-center justify-center group">
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500">
                        <img src={generatedLogo} className="w-16 h-16 object-contain" alt="Mockup" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">Biểu tượng ứng dụng</h4>
                      <p className="text-black/30 text-[10px] font-bold uppercase tracking-widest">iOS & Android</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-black/5 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <PenTool size={16} />
            <span className="font-bold text-sm">LogoAI</span>
          </div>
          <p className="text-xs text-black/40 font-medium">© 2026 LogoAI Designer. Được hỗ trợ bởi Gemini Vision.</p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-black/40">
            <a href="#" className="hover:text-black transition-colors">Twitter</a>
            <a href="#" className="hover:text-black transition-colors">Dribbble</a>
            <a href="#" className="hover:text-black transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
