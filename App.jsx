<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Digital Stress Protocol | Official Landing Page - Rodin East</title>
    <!-- 引入 Tailwind CSS 進行響應式快速開發 -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- 引入 Google Fonts 提升英文字型質感與學術氛圍 -->
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- 引入 FontAwesome 圖示庫 -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <script>
        // 設定 Tailwind CSS 自訂主題色（以暗黑背景、黃金蠟封與數位極光色彩為主）
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            darkBg: '#090D16',      // 主體極暗底色
                            cardBg: '#131926',      // 卡片底色
                            gold: '#C5A880',        // 古銅金
                            goldHover: '#B3946C',   // 懸停古銅金
                            waxRed: '#8C1D24',      // 經典蠟封暗紅
                            cyan: '#06B6D4',        // 數位極光藍
                            textMuted: '#9CA3AF'    // 灰階輔助字
                        }
                    },
                    fontFamily: {
                        serif: ['Cinzel', 'Georgia', 'serif'],
                        sans: ['Space Grotesk', 'sans-serif']
                    }
                }
            }
        }
    </script>
    <style>
        /* 品牌經典金色發光陰影 */
        .gold-glow {
            box-shadow: 0 0 25px rgba(197, 168, 128, 0.25);
        }
        /* 數位極光藍發光陰影 */
        .cyan-glow {
            box-shadow: 0 0 25px rgba(6, 182, 212, 0.25);
        }
        /* 蠟封微標誌懸停旋轉與放大特效 */
        .wax-seal-spin {
            transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .wax-seal-spin:hover {
            transform: rotate(360deg) scale(1.08);
        }
        /* 自訂極簡滾動條樣式 */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #090D16;
        }
        ::-webkit-scrollbar-thumb {
            background: #1F2937;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #C5A880;
        }
    </style>
    <script>
        /**
         * 圖片加載失敗時的動態自適應 CSS 降級處理器
         * @param {HTMLImageElement} img - 觸發錯誤的圖片對象
         * @param {string} fallbackType - 降級類型 ('seal' | 'mockup' | 'map')
         */
        function handleImageError(img, fallbackType) {
            img.onerror = null; // 防止陷入死循環
            
            // 提取圖片原本擁有的尺寸與邊框樣式類名，實現無縫替換
            const widthClass = img.className.match(/w-\d+/) ? img.className.match(/w-\d+/)[0] : 'w-12';
            const heightClass = img.className.match(/h-\d+/) ? img.className.match(/h-\d+/)[0] : 'h-12';
            const borderClass = img.className.includes('border-2') ? 'border-2' : 'border';
            
            if (fallbackType === 'seal') {
                // 創建高質感的 CSS 純蠟封樣式，自動適應原本圖片的大小
                const container = document.createElement('div');
                container.className = `${widthClass} ${heightClass} rounded-full bg-brand-waxRed flex items-center justify-center ${borderClass} border-brand-gold text-brand-gold font-serif font-bold shadow-md text-center flex-shrink-0 z-10`;
                
                let textSize = 'text-xs';
                if (widthClass === 'w-20') textSize = 'text-2xl';
                if (widthClass === 'w-8') textSize = 'text-[9px]';
                
                container.innerHTML = `<span class="${textSize} tracking-normal">RE</span>`;
                img.parentNode.replaceChild(container, img);
            } 
            else if (fallbackType === 'mockup') {
                // 創建精美的 CSS 實體書 3D 概念圖
                const container = document.createElement('div');
                container.className = "relative w-72 sm:w-80 rounded-lg bg-[#111622] border border-gray-700 shadow-2xl p-6 flex flex-col justify-between min-h-[460px] text-center gold-glow z-10";
                container.innerHTML = `
                    <div class="w-full">
                        <p class="text-[9px] font-mono tracking-widest text-brand-cyan mb-1">THE DIGITAL STRESS PROTOCOL</p>
                        <h2 class="text-xl sm:text-2xl font-serif font-bold text-white tracking-wider">The Digital<br>Stress Protocol</h2>
                        <div class="w-12 h-[1px] bg-brand-gold mx-auto my-3"></div>
                    </div>
                    <div class="my-4 flex justify-center">
                        <div class="w-20 h-20 rounded-full bg-brand-waxRed border-2 border-brand-gold flex items-center justify-center text-brand-gold font-serif font-bold text-xl shadow-lg">RE</div>
                    </div>
                    <div class="w-full">
                        <p class="text-[11px] text-gray-400 italic mb-4 max-w-[220px] mx-auto">"Overcoming Burnout, Algorithmic Manipulation, and Information Overload"</p>
                        <div class="border-t border-gray-800 pt-3">
                            <p class="font-serif tracking-widest text-brand-gold font-bold text-xs">RODIN EAST</p>
                        </div>
                    </div>
                `;
                img.parentNode.replaceChild(container, img);
            }
            else if (fallbackType === 'map') {
                // 創建高質感的同心圓防線示意圖
                const container = document.createElement('div');
                container.className = "relative w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-full border border-gray-800 flex items-center justify-center bg-brand-darkBg/60 z-10";
                container.innerHTML = `
                    <div class="absolute w-[95%] h-[95%] rounded-full border-2 border-brand-gold/20 flex items-center justify-center">
                        <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 px-2 bg-brand-darkBg text-[10px] font-mono text-brand-gold tracking-widest uppercase">OUTER: SOCIAL & ENV</div>
                    </div>
                    <div class="absolute w-[70%] h-[70%] rounded-full border-2 border-brand-cyan/30 flex items-center justify-center">
                        <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 px-2 bg-brand-darkBg text-[10px] font-mono text-brand-cyan tracking-widest uppercase">MIDDLE: PRIVACY SHIELD</div>
                    </div>
                    <div class="absolute w-[45%] h-[45%] rounded-full border-2 border-brand-waxRed/40 flex items-center justify-center">
                        <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 px-2 bg-brand-darkBg text-[10px] font-mono text-red-400 tracking-widest uppercase">INNER: CORE SELF</div>
                    </div>
                    <div class="relative w-[28%] h-[28%] rounded-full bg-gradient-to-b from-brand-waxRed to-[#5C1318] border border-brand-gold flex flex-col items-center justify-center p-3 text-center shadow-2xl">
                        <i class="fas fa-crown text-brand-gold text-lg animate-bounce"></i>
                        <span class="text-[9px] font-serif font-black text-white mt-1 uppercase leading-none">RECLAIM</span>
                    </div>
                `;
                img.parentNode.replaceChild(container, img);
            }
        }
    </script>
</head>
<body class="bg-brand-darkBg text-gray-100 font-sans antialiased overflow-x-hidden">

    <!-- 導覽列 -->
    <header class="sticky top-0 z-50 bg-brand-darkBg/90 backdrop-blur-md border-b border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <div class="flex items-center space-x-3">
                <!-- 載入作者專屬古典蠟封圖片（配有先進的動態 JS 降級保護） -->
                <img src="./RodinEastSeal.jpg" alt="Rodin East Seal" class="w-12 h-12 rounded-full border border-brand-gold/50 shadow-md object-cover z-10" onerror="handleImageError(this, 'seal')">
                <div class="flex flex-col">
                    <span class="font-serif tracking-widest text-brand-gold text-lg font-black leading-none">RODIN EAST</span>
                    <span class="text-[9px] text-brand-cyan tracking-widest font-mono mt-1">AUTHOR SITE</span>
                </div>
            </div>
            
            <!-- 導航選單 -->
            <nav class="hidden md:flex space-x-8 text-xs font-semibold uppercase tracking-wider">
                <a href="#hero" class="text-gray-300 hover:text-brand-gold transition">Home</a>
                <a href="#about" class="text-gray-300 hover:text-brand-gold transition">About the Book</a>
                <a href="#rings" class="text-gray-300 hover:text-brand-gold transition">Defense Map</a>
                <a href="#chapters" class="text-gray-300 hover:text-brand-gold transition">Directory</a>
                <a href="#quiz" class="text-gray-300 hover:text-brand-gold transition">Anxiety Quiz</a>
                <a href="#feedback" class="text-gray-300 hover:text-brand-gold transition">101st Disturbance</a>
            </nav>
            
            <div>
                <a href="#buy" class="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-gold to-amber-600 text-black font-bold text-xs uppercase tracking-wider hover:opacity-95 transform hover:scale-105 transition gold-glow">
                    <i class="fab fa-amazon mr-2"></i> Buy on Amazon
                </a>
            </div>
        </div>
    </header>

    <!-- 英雄宣傳區 -->
    <section id="hero" class="relative py-12 md:py-24 overflow-hidden border-b border-gray-800">
        <!-- 氛圍渲染光源 -->
        <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div class="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <!-- 左側：書籍核心文案 -->
                <div class="lg:col-span-7 space-y-8 text-center lg:text-left">
                    <div class="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-waxRed/20 border border-brand-waxRed text-red-400 text-[10px] font-mono tracking-widest uppercase mx-auto lg:mx-0">
                        <i class="fas fa-shield-halved animate-pulse"></i> <span>The Ultimate Personal Digital Sovereignty Manual</span>
                    </div>
                    
                    <h1 class="space-y-4">
                        <span class="block text-brand-textMuted font-mono uppercase tracking-widest text-xs sm:text-sm">THE DIGITAL STRESS PROTOCOL</span>
                        <span class="block text-4xl sm:text-6xl font-serif font-black text-white leading-tight">
                            The Digital <br class="hidden sm:inline">Stress Protocol
                        </span>
                        <span class="block text-lg sm:text-xl text-brand-gold font-light tracking-wide leading-relaxed">
                            Dual-Track Solutions for 100 Modern Digital Disturbances: Overcoming Burnout, Algorithmic Manipulation, and Information Overload.
                        </span>
                    </h1>
                    
                    <p class="text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 italic border-l-2 border-brand-gold/30 pl-4">
                        "It is not your fault. You are bringing a primitive biological brain—evolved over millions of years—into a battlefield against the most sophisticated, trillion-dollar 'attention-trapping system' ever devised by human engineering." — <b>Rodin East</b>
                    </p>
                    
                    <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                        <a href="#buy" class="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-gradient-to-r from-brand-gold to-amber-600 text-black font-bold text-sm uppercase tracking-wider hover:opacity-95 transform hover:scale-105 transition gold-glow">
                            <i class="fab fa-amazon mr-2"></i> Get Kindle & Paperback
                        </a>
                        <a href="#preview-modal" onclick="openPreviewModal()" class="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-gray-900 border border-gray-700 text-gray-300 font-bold text-sm uppercase tracking-wider hover:bg-gray-800 transition">
                            <i class="fas fa-file-pdf mr-2 text-red-500"></i> Free Preview (Chapter 1)
                        </a>
                    </div>
                    
                    <!-- 權威機構實證背景 -->
                    <div class="grid grid-cols-3 gap-4 pt-8 border-t border-gray-800 max-w-lg mx-auto lg:mx-0 text-left">
                        <div>
                            <span class="block text-2xl font-bold text-white font-mono">100+</span>
                            <span class="text-[10px] text-brand-textMuted uppercase tracking-wider">Verified Solutions</span>
                        </div>
                        <div>
                            <span class="block text-2xl font-bold text-white font-mono">APA</span>
                            <span class="text-[10px] text-brand-textMuted uppercase tracking-wider">Empirical Science</span>
                        </div>
                        <div>
                            <span class="block text-2xl font-bold text-white font-mono">2026</span>
                            <span class="text-[10px] text-brand-textMuted uppercase tracking-wider">Sovereignty Armor</span>
                        </div>
                    </div>
                </div>
                
                <!-- 右側：高解析 3D 實體書 Mockup 圖片展示 -->
                <div class="lg:col-span-5 flex flex-col items-center justify-center relative">
                    <div class="absolute w-72 h-96 bg-brand-gold/10 rounded-xl filter blur-3xl -z-10 animate-pulse"></div>
                    
                    <div class="relative group transform hover:rotate-y-6 transition-transform duration-500 max-w-[340px] sm:max-w-full">
                        <div class="absolute -inset-1.5 bg-gradient-to-r from-brand-gold to-brand-waxRed rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                        
                        <!-- 載入用戶提供的精美實體書 3D Mockup 圖片（配置精準 JS 降級保護，防破圖） -->
                        <img src="./TDSPeBookCover3Dmockup1.jpg" alt="The Digital Stress Protocol 3D Mockup" class="relative rounded-lg shadow-2xl transition duration-500 transform group-hover:scale-[1.02] z-10" onerror="handleImageError(this, 'mockup')">
                    </div>
                    
                    <p class="text-[10px] text-brand-textMuted mt-4 italic tracking-wider"><i class="fas fa-info-circle mr-1"></i> Available globally in Digital and Physical Print formats</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- 痛點解析與核心介紹 -->
    <section id="about" class="py-20 bg-brand-cardBg/30 border-b border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h2 class="text-xs font-mono uppercase tracking-widest text-brand-cyan">THE COGNITIVE CRITIQUE</h2>
                <p class="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">Are You Imprisoned in an Invisible Pixel Prison?</p>
                <div class="w-16 h-1 bg-brand-gold mx-auto"></div>
                <p class="text-gray-400 text-base sm:text-lg">In 2026, we no longer merely "use" social networks; we are encapsulated within them. Highly optimized predictive models and behavioral hacks exploit primitive evolutionary vulnerabilities 24/7.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- 痛點 1 -->
                <div class="bg-brand-cardBg/80 p-8 rounded-2xl border border-gray-800 hover:border-brand-gold/30 transition duration-300 space-y-4">
                    <div class="w-12 h-12 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400">
                        <i class="fas fa-heart-crack text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-serif font-bold text-white">Vanity Metrics Kidnapping</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">
                        Obsessively refreshing for "likes." Systems reduce your multifaceted personality into a volatile variable, holding your self-worth hostage to metric quotas designed to maintain platform loop dependency.
                    </p>
                </div>
                <!-- 痛點 2 -->
                <div class="bg-brand-cardBg/80 p-8 rounded-2xl border border-gray-800 hover:border-brand-gold/30 transition duration-300 space-y-4">
                    <div class="w-12 h-12 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-brand-cyan">
                        <i class="fas fa-brain text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-serif font-bold text-white">The Short-Form Brain</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">
                        An attention span capped at 15 seconds. High-frequency variable dopamine rewards habitually shrink your cognitive processing capability, rendering deep logical thinking an exhausting task.
                    </p>
                </div>
                <!-- 痛點 3 -->
                <div class="bg-brand-cardBg/80 p-8 rounded-2xl border border-gray-800 hover:border-brand-gold/30 transition duration-300 space-y-4">
                    <div class="w-12 h-12 rounded-xl bg-yellow-950/40 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                        <i class="fas fa-fingerprint text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-serif font-bold text-white">The Post-Truth Era</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">
                        Deepfaked voices of family, automated bot conversations, and hyper-personalized emotional tracking have created sensory bankruptcy. Real connections are replaced by cold synthetic code.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- 同心圓防禦體系地圖 Section（精準載入 Preface4.jpg 架構圖與自適應 JS 防禦備份） -->
    <section id="rings" class="py-20 bg-black/40 border-b border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <!-- 左側：展示 Preface4.jpg 核心同心圓防線結構圖（附發光特效與自適應 JS 防禦備用樣式） -->
                <div class="lg:col-span-6 flex justify-center">
                    <div class="relative group max-w-[450px] w-full rounded-2xl overflow-hidden border border-gray-800 shadow-2xl transition-all duration-500 hover:border-brand-gold/40">
                        <div class="absolute -inset-1 bg-gradient-to-r from-brand-gold to-brand-cyan rounded-2xl blur opacity-20 group-hover:opacity-45 transition duration-1000"></div>
                        <!-- 精準綁定 Preface4.jpg 核心防禦架構圖 -->
                        <img src="./Preface4.jpg" alt="Concentric Rings of Defense Infographic" class="relative w-full h-auto rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.015] z-10" onerror="handleImageError(this, 'map')">
                    </div>
                </div>
                
                <!-- 右側：防護說明 -->
                <div class="lg:col-span-6 space-y-8">
                    <h2 class="text-xs font-mono uppercase tracking-widest text-brand-cyan">CONCENTRIC RINGS OF DEFENSE</h2>
                    <h3 class="text-3xl font-serif font-bold text-white leading-tight">A Systematic Map to Reclaim Your Mental Autonomy</h3>
                    <p class="text-gray-400">
                        <i>The Digital Stress Protocol</i> does not offer superficial suggestions. It maps your recovery from the inside out. Each of the 100 disturbances corresponds to a distinct concentric layer and is tackled with a powerful <b>Dual-Track Solution</b>:
                    </p>
                    
                    <div class="space-y-4">
                        <div class="flex items-start space-x-3">
                            <div class="w-6 h-6 rounded-full bg-red-950 text-red-400 flex items-center justify-center font-mono text-xs font-bold mt-1">1</div>
                            <div>
                                <h4 class="text-white font-bold font-serif">Inner Layer: Core Self-Cognition (Ch. 1-2)</h4>
                                <p class="text-xs text-brand-textMuted mt-1">Rescuing self-esteem from metrics and breaking the dopaminergic feedback loops programmed into the prefrontal cortex.</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div class="w-6 h-6 rounded-full bg-cyan-950 text-brand-cyan flex items-center justify-center font-mono text-xs font-bold mt-1">2</div>
                            <div>
                                <h4 class="text-white font-bold font-serif">Middle Layer: Authenticity & Privacy Shield (Ch. 3, 5, 6)</h4>
                                <p class="text-xs text-brand-textMuted mt-1">Guarding against deepfakes, shadow profiling, data harvesting, and the deluge of low-density synthetic noise.</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div class="w-6 h-6 rounded-full bg-amber-950 text-brand-gold flex items-center justify-center font-mono text-xs font-bold mt-1">3</div>
                            <div>
                                <h4 class="text-white font-bold font-serif">Outer Layer: Social Boundaries & Order (Ch. 4, 7)</h4>
                                <p class="text-xs text-brand-textMuted mt-1">Deconstructing instant-reply pressure, moral grandstanding, and workplace encroachment in an always-connected workspace.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 精選目錄與雙軌方案預覽 -->
    <section id="chapters" class="py-20 border-b border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h2 class="text-xs font-mono uppercase tracking-widest text-brand-cyan">CURATED PROTOCOLS & EXCERPTS</h2>
                <p class="text-3xl sm:text-4xl font-serif font-bold text-white">The Dual-Track Blueprint: Excerpt Preview</p>
                <div class="w-16 h-1 bg-brand-gold mx-auto"></div>
                <p class="text-gray-400 text-sm">Expand each chapter below to see how we tackle cognitive vulnerabilities through both Psychological and Behavioral approaches:</p>
            </div>
            
            <div class="space-y-4 max-w-4xl mx-auto">
                <!-- 折疊卡片 1 -->
                <div class="bg-brand-cardBg rounded-xl border border-gray-800 overflow-hidden transition">
                    <button onclick="toggleAccordion('ch1')" class="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-800/50 transition">
                        <span class="font-serif font-bold text-base sm:text-lg text-white">
                            <span class="text-brand-gold font-mono mr-2">Chapter 1</span> Prisoners of the Pixel: Rescuing Self-Cognition
                        </span>
                        <i id="icon-ch1" class="fas fa-chevron-down text-brand-gold transition-transform"></i>
                    </button>
                    <!-- 內部內容 -->
                    <div id="content-ch1" class="hidden px-6 pb-6 pt-2 border-t border-gray-800/60 bg-black/20 text-xs sm:text-sm space-y-4">
                        <p class="text-brand-cyan italic font-mono uppercase tracking-wider text-xs">Featured Disturbance 1.1: Vanity Metrics Anxiety</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="bg-brand-darkBg/60 p-4 rounded-lg border border-red-500/20">
                                <span class="text-red-400 font-bold block mb-1 font-serif">【Track A】Socio-Psychological Reframing</span>
                                Practice "Self-Worth De-Quantization." Recognize that online reach reflects systemic platform push coefficients rather than your biological value or character integrity.
                            </div>
                            <div class="bg-brand-darkBg/60 p-4 rounded-lg border border-green-500/20">
                                <span class="text-green-400 font-bold block mb-1 font-serif">【Track B】Socio-Behavioral Intervention</span>
                                Disable "visible like counts" in settings. Execute the "Four-Hour Data Cooling Protocol": strictly forbid checking post stats for 4 hours after publishing to snap the dopamine loop.
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 折疊卡片 2 -->
                <div class="bg-brand-cardBg rounded-xl border border-gray-800 overflow-hidden transition">
                    <button onclick="toggleAccordion('ch2')" class="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-800/50 transition">
                        <span class="font-serif font-bold text-base sm:text-lg text-white">
                            <span class="text-brand-gold font-mono mr-2">Chapter 2</span> Puppets of the Algorithm: Breaking Attention Loops
                        </span>
                        <i id="icon-ch2" class="fas fa-chevron-down text-brand-gold transition-transform"></i>
                    </button>
                    <!-- 內部內容 -->
                    <div id="content-ch2" class="hidden px-6 pb-6 pt-2 border-t border-gray-800/60 bg-black/20 text-xs sm:text-sm space-y-4">
                        <p class="text-brand-cyan italic font-mono uppercase tracking-wider text-xs">Featured Disturbance 2.7: Infinite Scroll Void</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="bg-brand-darkBg/60 p-4 rounded-lg border border-red-500/20">
                                <span class="text-red-400 font-bold block mb-1 font-serif">【Track A】Socio-Psychological Reframing</span>
                                Apply "Mindful Hand-Sensation." Observe the scrolling motion of your thumb as an external phenomenon to disrupt the hypnotic flow. Understand that algorithmic "completion" is a mathematical impossibility.
                            </div>
                            <div class="bg-brand-darkBg/60 p-4 rounded-lg border border-green-500/20">
                                <span class="text-green-400 font-bold block mb-1 font-serif">【Track B】Socio-Behavioral Intervention</span>
                                Attach a physical textured sticker to the bottom bezel of your phone to serve as a tactile warning. Convert your display to "Grayscale" to systematically starve dopaminergic colors.
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 折疊卡片 3 -->
                <div class="bg-brand-cardBg rounded-xl border border-gray-800 overflow-hidden transition">
                    <button onclick="toggleAccordion('ch3')" class="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-800/50 transition">
                        <span class="font-serif font-bold text-base sm:text-lg text-white">
                            <span class="text-brand-gold font-mono mr-2">Chapter 3</span> AI and the Reality Crisis: Navigating Post-Truth
                        </span>
                        <i id="icon-ch3" class="fas fa-chevron-down text-brand-gold transition-transform"></i>
                    </button>
                    <!-- 內部內容 -->
                    <div id="content-ch3" class="hidden px-6 pb-6 pt-2 border-t border-gray-800/60 bg-black/20 text-xs sm:text-sm space-y-4">
                        <p class="text-brand-cyan italic font-mono uppercase tracking-wider text-xs">Featured Disturbance 3.1: Deepfake Identity Threats</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="bg-brand-darkBg/60 p-4 rounded-lg border border-red-500/20">
                                <span class="text-red-400 font-bold block mb-1 font-serif">【Track A】Socio-Psychological Reframing</span>
                                Shift from visual validation to cognitive context auditing. Search for synthetic tonal gaps, emotional mismatches, or odd logical structures during high-stakes communication.
                            </div>
                            <div class="bg-brand-darkBg/60 p-4 rounded-lg border border-green-500/20">
                                <span class="text-green-400 font-bold block mb-1 font-serif">【Track B】Socio-Behavioral Intervention</span>
                                Deploy a "Family Safe-Word Protocol" verified offline. Clean public high-quality voice footprints and enforce compartmentalized identity separation for sensitive domains.
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 剩餘章節展示盒 -->
                <div class="bg-brand-cardBg rounded-xl border border-gray-800 opacity-80 hover:opacity-100 transition">
                    <div class="px-6 py-5 flex items-center justify-between text-xs sm:text-sm">
                        <span class="font-serif font-semibold text-gray-400 leading-relaxed">
                            <span class="text-brand-gold/60 font-mono mr-2">Chapters 4 - 7</span> More on read-receipt power play, late-night corporate messaging boundaries, biometric privacy leaks, and career tracking prevention are fully addressed inside the book's 100 chapters.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 焦慮測驗區 -->
    <section id="quiz" class="py-20 bg-brand-cardBg/20 border-b border-gray-800">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-brand-cardBg/90 border border-brand-gold/20 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
                
                <div class="absolute right-4 bottom-4 w-40 h-40 opacity-[0.02] pointer-events-none">
                    <img src="./RodinEastSeal.jpg" alt="Decorative Seal" class="w-full h-full grayscale opacity-30" onerror="handleImageError(this, 'seal')">
                </div>
                
                <div class="text-center space-y-4 mb-8">
                    <span class="px-3 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan text-brand-cyan text-xs font-mono tracking-widest uppercase">INTERACTIVE EVALUATION</span>
                    <h3 class="text-2xl sm:text-3xl font-serif font-bold text-white">Assess Your Digital Anxiety Index</h3>
                    <p class="text-gray-400 text-xs sm:text-sm">Take 15 seconds to determine how deeply your brain has been hijacked by predictive models:</p>
                </div>

                <!-- 測試卡片流式切換 -->
                <div id="quiz-box" class="space-y-6">
                    <div class="space-y-4">
                        <label class="block text-sm text-gray-300">1. If your smartphone is out of sight for more than 5 minutes, do you feel an instinctual, phantom urge to check for notifications?</label>
                        <div class="flex flex-col sm:flex-row gap-3">
                            <button onclick="answerQuiz(1, 3)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Constantly (3 pts)</button>
                            <button onclick="answerQuiz(1, 1)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Occasionally (1 pt)</button>
                            <button onclick="answerQuiz(1, 0)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Completely Unmoved (0 pts)</button>
                        </div>
                    </div>
                    
                    <div class="space-y-4 hidden" id="q2">
                        <label class="block text-sm text-gray-300">2. When you bookmark or save an insightful article that exceeds 1,000 words, you usually:</label>
                        <div class="flex flex-col sm:flex-row gap-3">
                            <button onclick="answerQuiz(2, 3)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Accumulate it and never read it (3 pts)</button>
                            <button onclick="answerQuiz(2, 1)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Schedule time to digest it fully (1 pt)</button>
                            <button onclick="answerQuiz(2, 2)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Rely on an AI-generated summary (2 pts)</button>
                        </div>
                    </div>

                    <div class="space-y-4 hidden" id="q3">
                        <label class="block text-sm text-gray-300">3. When you see a direct message marked "Read" but left unanswered for over 10 minutes, you:</label>
                        <div class="flex flex-col sm:flex-row gap-3">
                            <button onclick="answerQuiz(3, 3)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Feel anxious and self-censor past logs (3 pts)</button>
                            <button onclick="answerQuiz(3, 1)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Note it briefly, then proceed with your tasks (1 pt)</button>
                            <button onclick="answerQuiz(3, 0)" class="py-3 px-4 rounded-xl bg-gray-900 hover:bg-brand-gold hover:text-black transition font-bold text-xs uppercase tracking-wider text-left sm:text-center">Understand asynchronous time rights (0 pts)</button>
                        </div>
                    </div>
                </div>

                <!-- 結果卡片 -->
                <div id="quiz-result" class="hidden text-center space-y-6 py-6">
                    <div class="text-5xl font-black text-brand-gold font-mono" id="score-text">0</div>
                    <div class="space-y-2">
                        <h4 class="text-lg font-bold text-white font-serif" id="result-title">Evaluating...</h4>
                        <p class="text-xs text-gray-400 leading-relaxed max-w-xl mx-auto" id="result-desc">Your evaluation parameters are being compiled.</p>
                    </div>
                    <button onclick="resetQuiz()" class="px-6 py-2.5 rounded-full bg-gray-800 text-gray-300 text-xs font-mono uppercase tracking-wider hover:bg-gray-700 transition">Retake Quiz</button>
                </div>
            </div>
        </div>
    </section>

    <!-- 第 101 種焦慮徵集與證書生成 -->
    <section id="feedback" class="py-20 bg-brand-darkBg relative border-b border-gray-800">
        <div class="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                <!-- 左側：徵集說明 -->
                <div class="lg:col-span-5 space-y-6">
                    <span class="px-3 py-1 rounded-full bg-brand-waxRed/20 border border-brand-waxRed text-brand-gold text-xs font-mono tracking-widest uppercase">THE 101st DISTURBANCE</span>
                    <h3 class="text-3xl font-serif font-bold text-white leading-tight">Co-Create the 101st Disturbance</h3>
                    <p class="text-gray-400 text-xs sm:text-sm leading-relaxed">
                        In the Epilogue of <i>The Digital Stress Protocol</i>, author Rodin East invites readers to submit unmapped digital stresses. 
                    </p>
                    <p class="text-gray-400 text-xs sm:text-sm leading-relaxed">
                        Describe your unique 2026 digital anxiety. Upon submission, the <b>Rodin East Psy-Lab</b> will immediately formulate and generate a customized, downloadable <b>Sovereignty Defense Card</b> for you to screenshot and share, declaring your cognitive independence.
                    </p>
                    
                    <div class="p-4 rounded-xl bg-brand-cardBg/60 border border-brand-gold/10 space-y-2">
                        <p class="text-xs text-brand-gold font-bold uppercase tracking-wider"><i class="fas fa-quote-left mr-1"></i> Reader Submissions:</p>
                        <p class="text-xs text-gray-400 italic">"Opened a food delivery app, and the top three recommendations were exactly what I just complained about in my private family group chat. Creepy." — Jane D., Taipei</p>
                    </div>
                </div>

                <!-- 右側：投稿與防禦卡生成器 -->
                <div class="lg:col-span-7 bg-brand-cardBg p-6 sm:p-8 rounded-3xl border border-gray-800 shadow-2xl">
                    <form id="anxiety-form" onsubmit="generateDefenseCard(event)" class="space-y-6">
                        <div class="space-y-2">
                            <label class="block text-xs uppercase tracking-wider text-gray-300">Your Pseudonym / Name <span class="text-red-500">*</span></label>
                            <input type="text" id="user-name" required placeholder="e.g., Offline Navigator" class="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold transition">
                        </div>
                        <div class="space-y-2">
                            <label class="block text-xs uppercase tracking-wider text-gray-300">Your Email Address <span class="text-red-500">*</span> <span class="text-[10px] text-brand-textMuted">(For sending Chapter 1 sample and answers)</span></label>
                            <input type="email" id="user-email" required placeholder="yourname@domain.com" class="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold transition">
                        </div>
                        <div class="space-y-2">
                            <label class="block text-xs uppercase tracking-wider text-gray-300">Describe Your Digital Disturbance Scene <span class="text-red-500">*</span></label>
                            <textarea id="anxiety-text" required rows="4" placeholder="e.g., Whenever my superior likes my weekend status post on Instagram, I feel immense pressure on whether I should message them back, hide my feed, or delete the post completely..." class="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold transition resize-none"></textarea>
                        </div>
                        <button type="submit" class="w-full py-4 rounded-xl bg-brand-gold hover:bg-brand-goldHover text-black font-bold text-xs uppercase tracking-widest transition gold-glow">
                            <i class="fas fa-hammer mr-2"></i> Submit and Generate My Defense Card
                        </button>
                    </form>

                    <!-- 生成防禦卡卡片區 -->
                    <div id="card-display" class="hidden space-y-6">
                        <div class="border border-brand-gold/40 rounded-2xl bg-gradient-to-b from-[#111827] to-brand-darkBg p-6 relative overflow-hidden shadow-2xl" id="defense-card">
                            
                            <!-- 卡片頂部 -->
                            <div class="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
                                <span class="font-serif tracking-widest text-brand-gold text-xs font-bold">RODIN EAST PSY-LAB</span>
                                <span class="text-[9px] font-mono text-brand-cyan tracking-widest uppercase">SOVEREIGNTY PROTOCOL</span>
                            </div>
                            
                            <!-- 核心主權宣告資訊 -->
                            <div class="space-y-4">
                                <div>
                                    <span class="text-[9px] font-mono text-brand-textMuted block uppercase">SUBJECT ID / TARGET:</span>
                                    <span class="text-base font-bold text-white uppercase tracking-wider" id="card-name">旅人</span>
                                </div>
                                <div>
                                    <span class="text-[9px] font-mono text-brand-textMuted block uppercase">DETECTOR SCENE / REPORTED DISTURBANCE:</span>
                                    <p class="text-xs text-gray-300 italic leading-relaxed" id="card-desc">Anxiety content placeholder.</p>
                                </div>
                                
                                <!-- 自訂防禦機制建議區 -->
                                <div class="bg-brand-waxRed/10 border border-brand-waxRed/30 p-3.5 rounded-lg">
                                    <span class="text-[9px] font-mono text-red-400 block uppercase font-bold"><i class="fas fa-shield-halved mr-1"></i> CRITICAL DECONSTRUCTION ADVICE:</span>
                                    <p class="text-xs text-gray-200 mt-1 leading-relaxed" id="card-advice">Reconstructing advice.</p>
                                </div>
                            </div>

                            <!-- 底部簽署與古典蠟封防偽 -->
                            <div class="flex items-center justify-between border-t border-gray-800 pt-4 mt-4">
                                <div class="flex items-center space-x-2">
                                    <!-- 內置用戶提供古典蠟封 -->
                                    <img src="./RodinEastSeal.jpg" alt="Seal" class="w-8 h-8 rounded-full border border-brand-gold object-cover z-10" onerror="handleImageError(this, 'seal')">
                                    <div class="flex flex-col">
                                        <span class="text-[9px] font-serif font-bold text-brand-gold tracking-widest uppercase">RODIN EAST</span>
                                        <span class="text-[8px] font-mono text-brand-textMuted">LAB CERTIFICATION</span>
                                    </div>
                                </div>
                                <span class="text-[9px] font-mono text-brand-cyan" id="card-date">2026-05-20</span>
                            </div>
                        </div>
                        
                        <p class="text-center text-xs text-brand-textMuted"><i class="fas fa-camera mr-1"></i> Right-click or long-press to save and share your digital sovereignty card!</p>
                        
                        <button onclick="resetForm()" class="w-full py-2.5 rounded-xl bg-gray-900 border border-gray-700 text-gray-400 text-xs uppercase tracking-wider hover:text-white transition">
                            Generate Next Card
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- Amazon 與行銷宣傳 -->
    <section id="buy" class="py-24 bg-gradient-to-b from-brand-darkBg to-black relative">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
            <!-- 內置作者古典蠟封圖片與優雅降級備用樣式，完美解決下方圓圈破圖問題 -->
            <div class="relative w-20 h-20 mx-auto">
                <img src="./RodinEastSeal.jpg" alt="Rodin East Seal" class="w-20 h-20 rounded-full border-2 border-brand-gold shadow-2xl object-cover z-10" onerror="handleImageError(this, 'seal')">
            </div>
            
            <h3 class="text-3xl sm:text-5xl font-serif font-bold text-white tracking-wide leading-tight">
                Stop Acting as a Puppet of Code.<br>Become the Architect of Your Attention.
            </h3>
            
            <p class="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                <i>The Digital Stress Protocol</i> is now available globally on Amazon. Equip your mind with 100 tactical countermeasures to survive the hyper-connected, post-truth digital jungle.
            </p>
            
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm mx-auto">
                <a href="https://www.amazon.com" target="_blank" class="w-full py-4 px-8 rounded-full bg-gradient-to-r from-brand-gold to-amber-600 text-black font-bold text-sm uppercase tracking-widest hover:opacity-95 transform hover:scale-105 transition gold-glow flex items-center justify-center">
                    <i class="fab fa-amazon mr-2"></i> Amazon Store Page
                </a>
            </div>
            
            <p class="text-[10px] text-brand-textMuted font-mono uppercase tracking-widest">
                Copyright © 2026 Rodin East. All Rights Reserved.
            </p>
        </div>
    </section>

    <!-- 第一章試讀版 PDF 下載彈窗 (Lightbox Modal) -->
    <div id="preview-modal" class="fixed inset-0 bg-black/85 backdrop-blur-md hidden items-center justify-center z-50 p-4">
        <div class="bg-brand-cardBg border border-brand-gold/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 relative">
            <button onclick="closePreviewModal()" class="absolute top-4 right-4 text-gray-500 hover:text-white transition">
                <i class="fas fa-times text-xl"></i>
            </button>
            
            <div class="text-center space-y-2">
                <div class="w-12 h-12 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto">
                    <i class="fas fa-file-pdf text-xl"></i>
                </div>
                <h4 class="text-xl font-serif font-bold text-white">Get Your Free Excerpt Chapter</h4>
                <p class="text-xs text-gray-400">Enter your email to receive a high-quality PDF of "Chapter 1: Prisoners of the Pixel" directly in your inbox.</p>
            </div>
            
            <form onsubmit="handleSampleDownload(event)" class="space-y-4">
                <div class="space-y-2">
                    <label class="block text-xs uppercase tracking-wider text-gray-300">Your Email Address <span class="text-red-500">*</span></label>
                    <input type="email" id="modal-email" required placeholder="yourname@domain.com" class="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold transition">
                </div>
                <button type="submit" class="w-full py-3 rounded-xl bg-brand-gold hover:bg-brand-goldHover text-black font-bold text-xs uppercase tracking-widest transition gold-glow">
                    Send PDF to My Mail
                </button>
            </form>
        </div>
    </div>

    <!-- 前端互動與資料生成 JavaScript 邏輯區 -->
    <script>
        // 1. 同心圓手風琴切換 (Accordion Logic)
        function toggleAccordion(id) {
            const content = document.getElementById(`content-${id}`);
            const icon = document.getElementById(`icon-${id}`);
            
            if(content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                icon.classList.add('rotate-180');
            } else {
                content.classList.add('hidden');
                icon.classList.remove('rotate-180');
            }
        }

        // 2. 數位焦慮自我測試邏輯
        let quizScore = 0;
        function answerQuiz(step, points) {
            quizScore += points;
            
            if (step === 1) {
                document.querySelector('#quiz-box > div:nth-child(1)').classList.add('hidden');
                document.getElementById('q2').classList.remove('hidden');
            } else if (step === 2) {
                document.getElementById('q2').classList.add('hidden');
                document.getElementById('q3').classList.remove('hidden');
            } else if (step === 3) {
                document.getElementById('q3').classList.add('hidden');
                showQuizResult();
            }
        }

        // 根據得分渲染全英文的評估報告與推薦應對措施
        function showQuizResult() {
            const resultBox = document.getElementById('quiz-result');
            const scoreText = document.getElementById('score-text');
            const title = document.getElementById('result-title');
            const desc = document.getElementById('result-desc');
            
            scoreText.innerText = `${quizScore}/9 Points`;
            resultBox.classList.remove('hidden');
            
            if (quizScore >= 7) {
                title.innerText = "Severe Algorithmic Captive";
                desc.innerText = "Your cognitive executive function and self-esteem are heavily hijacked by metrics and dopaminergic scroll loops. Your prefrontal cortex is in chronic exhaustion. We highly recommend implementing Chapter 1 and Chapter 6 protocols to execute immediate multi-device data-cooling tactics.";
            } else if (quizScore >= 4) {
                title.innerText = "Moderate Digital Allergy";
                desc.innerText = "You have developed awareness of attention harvesting but frequently fall back into information hoarding and status pressure. Reading Chapter 4 and Chapter 7 boundaries is the optimal antidote to restructure your professional-private lines.";
            } else {
                title.innerText = "Sovereignty Awakened Mind";
                desc.innerText = "You maintain outstanding agency over offline rest periods and display resilience against metric spikes. However, to defend against 2026 AI-driven deepfakes (Ch. 3) and shadow tracking (Ch. 5), you still require next-generation counter-tactics.";
            }
        }

        // 測試重設
        function resetQuiz() {
            quizScore = 0;
            document.getElementById('quiz-result').classList.add('hidden');
            document.getElementById('q3').classList.add('hidden');
            document.getElementById('q2').classList.add('hidden');
            document.querySelector('#quiz-box > div:nth-child(1)').classList.remove('hidden');
        }

        // 3. 隨機生成防禦卡對抗對策（符合書中學術與行為物理隔離）
        const advices = [
            "Initiate the '24-Hour Cognitive Buffer Protocol': Block instant transparency demands, silence status-receipt pressure, and declare yourself as an asynchronous responder to reclaim reply sovereignty.",
            "Deploy the 'Single-Window Tactical Enclave': Deactivate all non-emergency visual markers and Red Dot indicators to starve dopamine-driven checking reflexes.",
            "Execute 'Algorithmic Counter-Profiling': Search for diverse and non-correlated targets weekly to pollute profiling trackers and reclaim data mystery.",
            "Enforce the 'Physical Audio-Visual Disconnection': Prune personal public audio footprints regularly to minimize resources available for generative AI synthetic training models."
        ];

        // 投稿提交與防禦協定卡生成
        function generateDefenseCard(event) {
            event.preventDefault();
            const name = document.getElementById('user-name').value;
            const desc = document.getElementById('anxiety-text').value;
            
            document.getElementById('card-name').innerText = name;
            document.getElementById('card-desc').innerText = `"${desc}"`;
            
            const randomAdvice = advices[Math.floor(Math.random() * advices.length)];
            document.getElementById('card-advice').innerText = randomAdvice;
            
            const now = new Date();
            document.getElementById('card-date').innerText = `2026-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
            
            document.getElementById('anxiety-form').classList.add('hidden');
            document.getElementById('card-display').classList.remove('hidden');
        }

        // 重新填寫
        function resetForm() {
            document.getElementById('anxiety-form').reset();
            document.getElementById('card-display').classList.add('hidden');
            document.getElementById('anxiety-form').classList.remove('hidden');
        }

        // 4. 第一章樣章試讀 Modal 操作
        function openPreviewModal() {
            document.getElementById('preview-modal').classList.remove('hidden');
            document.getElementById('preview-modal').classList.add('flex');
        }

        // 關閉 Modal 
        function closePreviewModal() {
            document.getElementById('preview-modal').classList.add('hidden');
            document.getElementById('preview-modal').classList.remove('flex');
        }

        // 免費試讀寄送與檔案模擬回饋
        function handleSampleDownload(event) {
            event.preventDefault();
            const email = document.getElementById('modal-email').value;
            alert(`Sovereignty Protocol: Excerpt Chapter PDF link has been compiled and sent to ${email}! Welcome to Chapter 1.`);
            closePreviewModal();
        }
    </script>
</body>
</html>