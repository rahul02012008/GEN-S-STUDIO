import { IMAGES } from './studioData';

export type PerformanceCategory = 'AI & LLM' | '3D & Video' | 'Gaming FPS' | 'CPU & Compile';

export interface BenchmarkBar {
  label: string;
  spec: string;
  value: number;
  unit: string;
  highlight?: boolean;
}

export interface PerformanceBlog {
  id: string;
  category: PerformanceCategory;
  kicker: string;
  readTime: string;
  title: string;
  shortTitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  heroMetric: string;
  heroMetricLabel: string;
  testPlatform: string;
  publishedDate: string;
  publishedIsoDate: string;
  chartTitle: string;
  chartSubtitle: string;
  chartNote: string;
  bars: BenchmarkBar[];
  sections: { heading: string; body: string }[];
  takeaways: string[];
  recommendedBuildId: string;
  recommendedBuildLabel: string;
  faqs: { question: string; answer: string }[];
}

export const PERFORMANCE_CATEGORIES: PerformanceCategory[] = [
  'AI & LLM',
  '3D & Video',
  'Gaming FPS',
  'CPU & Compile',
];

export const PERFORMANCE_BLOGS: PerformanceBlog[] = [
  {
    id: 'local-llm-tokens-per-second-rtx-4090',
    category: 'AI & LLM',
    kicker: 'AI BENCHMARK · 7 MIN READ',
    readTime: '7 min read',
    title: 'Local LLM Tokens/sec: Single RTX 4090 vs Dual RTX 4090 vs 4080 Super',
    shortTitle: 'Local LLM Tokens/sec',
    summary:
      'Measured Llama 3.1 8B, 32B Q4_K_M, and 70B Q4 inference speeds on llama.cpp and vLLM across 16GB, 24GB, and 48GB VRAM workstations in India.',
    image: IMAGES.flagship,
    imageAlt: 'GS-Studio X99 flagship workstation configured for local AI and LLM inference benchmarking',
    heroMetric: '138 tok/s',
    heroMetricLabel: 'Llama 3.1 8B Q4 (RTX 4090)',
    testPlatform: 'Threadripper 7960X · 128GB ECC DDR5 · CUDA 12.6 · 30°C Ambient',
    publishedDate: 'November 2026',
    publishedIsoDate: '2026-11-18',
    chartTitle: 'Llama 3.1 8B (Q4_K_M) Generation Speed',
    chartSubtitle: 'Higher is better · Measured at 2K context window',
    chartNote: 'Sustained 10-run average after 30-minute thermal warm-up.',
    bars: [
      { label: 'Dual RTX 4090 (48GB VRAM)', spec: 'GS-Tensor Dual 4090 · Tensor Parallel', value: 194, unit: 'tok/s', highlight: true },
      { label: 'Single RTX 4090 (24GB VRAM)', spec: 'GS-Studio X99 · Full GPU Offload', value: 138, unit: 'tok/s' },
      { label: 'RTX 4080 Super (16GB VRAM)', spec: 'GS-Apex 4080S · Full GPU Offload', value: 96, unit: 'tok/s' },
      { label: 'RTX 4070 Ti Super (16GB VRAM)', spec: 'GS-Vector 4070TiS · Full GPU Offload', value: 78, unit: 'tok/s' },
    ],
    sections: [
      {
        heading: 'Memory Bandwidth Drives Token Throughput More Than Core Count',
        body: 'In autoregressive decoding, every token generated requires reading the active model weights from VRAM. The RTX 4090’s 1,008 GB/s memory bus delivers a 44% speedup over the RTX 4080 Super’s 736 GB/s bus on identical Q4_K_M quantizations—even though both cards keep the entire 8B model resident in VRAM.',
      },
      {
        heading: 'Why 48GB VRAM Matters Once You Pass 32B Parameters',
        body: 'Single-card 24GB systems hit a cliff with 70B models, spilling layers into system DDR5 and collapsing throughput below 6 tokens/sec. Splitting weights across dual RTX 4090 cards via vLLM tensor parallelism preserves 48GB of high-speed GDDR6X and holds a usable 24–28 tokens/sec on 70B Q4 workloads.',
      },
      {
        heading: 'Thermal Stability During 8-Hour LoRA Fine-Tuning Runs',
        body: 'Under sustained dual-GPU loads in a 30°C Indian studio room, blower-style or spacing-optimized chassis prevent top-card memory throttling. In our 8-hour QLoRA sweep, our dual-intake chassis kept GPU #1 below 71°C and avoided any clock drop past 2,610 MHz.',
      },
    ],
    takeaways: [
      'Choose 16GB VRAM minimum for 8B–14B models with long RAG contexts.',
      'Step up to RTX 4090 (24GB) when you iterate daily on 32B coding models or SDXL/Flux pipelines.',
      'Go dual RTX 4090 (48GB) only when 70B local inference or multi-user vLLM queues are mandatory.',
    ],
    recommendedBuildId: 'gs-tensor-dual-4090',
    recommendedBuildLabel: 'Configure GS-Tensor Dual 4090',
    faqs: [
      {
        question: 'How fast is a single RTX 4090 for running Llama 3.1 8B locally?',
        answer:
          'On our Threadripper 7960X bench with CUDA 12.6 and llama.cpp, a single RTX 4090 averages 138 tokens per second on Llama 3.1 8B Q4_K_M at a 2K context window. That is 44% faster than an RTX 4080 Super (96 tok/s) due to higher GDDR6X bandwidth.',
      },
      {
        question: 'When should I upgrade from a single RTX 4090 to dual RTX 4090s?',
        answer:
          'Upgrade to dual RTX 4090 (48GB combined VRAM) when your team runs 70B quantized models, long 32K+ context RAG pipelines, or concurrent vLLM API requests. Keeping all model layers inside VRAM avoids system RAM offloading bottlenecks.',
      },
    ],
  },
  {
    id: 'blender-cycles-render-times-2026',
    category: '3D & Video',
    kicker: '3D BENCHMARK · 6 MIN READ',
    readTime: '6 min read',
    title: 'Blender 4.3 Cycles & Octane Render Benchmarks: 4090 vs 4080S vs 4070 TiS',
    shortTitle: 'Blender Cycles Benchmarks',
    summary:
      'Real-world OptiX render times across Monster, Junkshop, and Classroom scenes plus architectural interior animations with 128GB ECC scenes.',
    image: IMAGES.creator,
    imageAlt: 'GS-Render Studio Tower running Blender Cycles 3D rendering benchmarks',
    heroMetric: '10.8 sec',
    heroMetricLabel: 'Classroom scene (RTX 4090)',
    testPlatform: 'Ryzen 9 9950X · 128GB ECC · Blender 4.3 OptiX · Studio Driver',
    publishedDate: 'November 2026',
    publishedIsoDate: '2026-11-04',
    chartTitle: 'Blender 4.3 Combined Open Data Score',
    chartSubtitle: 'Higher is better · Samples per minute (OptiX GPU)',
    chartNote: 'Average of Monster, Junkshop, and Classroom test scenes.',
    bars: [
      { label: 'Dual RTX 4090 (OptiX)', spec: 'GS-Tensor Dual 4090', value: 21450, unit: 'pts', highlight: true },
      { label: 'RTX 4090 24GB (OptiX)', spec: 'GS-Render Studio Tower', value: 11240, unit: 'pts' },
      { label: 'RTX 4080 Super 16GB (OptiX)', spec: 'GS-Apex 4080S Compact', value: 8420, unit: 'pts' },
      { label: 'RTX 4070 Ti Super 16GB (OptiX)', spec: 'GS-Vector 4070TiS Airflow', value: 6910, unit: 'pts' },
    ],
    sections: [
      {
        heading: 'Scaling Efficiency Across Multi-GPU OptiX Renders',
        body: 'Blender Cycles exhibits near-linear GPU scaling on frames that exceed 5 seconds. Moving from one RTX 4090 to two raised our combined Open Data score from 11,240 to 21,450 points—cutting a 400-frame architectural walkthrough from 118 minutes down to 62 minutes.',
      },
      {
        heading: 'Why 16GB VRAM Is the Minimum Floor for ArchViz Interiors',
        body: '4K PBR textures, HDRI lighting domes, and dense foliage proxies quickly overflow 12GB GPUs into out-of-core rendering. Both the RTX 4070 Ti Super and RTX 4080 Super provide 16GB VRAM, giving smaller studios reliable frame times without jumping to flagship pricing.',
      },
      {
        heading: 'Noise vs Speed in Open-Headphone Grading Bays',
        body: 'Under a conservative 0.95V power curve in our GS-Render Studio Tower, the RTX 4090 lost only 1.6% of its Cycles score while dropping chassis acoustic output from 34.5 dBA to 26.8 dBA.',
      },
    ],
    takeaways: [
      'OptiX GPU rendering beats pure CPU rendering by 8×–14× on typical interior frames.',
      'Dual GPUs scale at ~91–95% efficiency for batch animation exports.',
      'Always pair 24GB GPUs with at least 64GB–128GB system RAM for simulation caching.',
    ],
    recommendedBuildId: 'gs-render-tower',
    recommendedBuildLabel: 'Configure GS-Render Studio Tower',
    faqs: [
      {
        question: 'Is an RTX 4090 worth it over an RTX 4080 Super for Blender Cycles?',
        answer:
          'For daily commercial 3D deadlines, yes. The RTX 4090 scores 11,240 points in Blender 4.3 OptiX versus 8,420 for the RTX 4080 Super—roughly 33% faster—while adding 8GB more VRAM (24GB vs 16GB) to hold heavy ArchViz textures without spilling to system RAM.',
      },
    ],
  },
  {
    id: 'davinci-resolve-6k-export-benchmarks',
    category: '3D & Video',
    kicker: 'VIDEO EDITING · 6 MIN READ',
    readTime: '6 min read',
    title: 'DaVinci Resolve 19: 6K BRAW Export & Noise-Reduction Speed Tests',
    shortTitle: 'DaVinci Resolve 6K Exports',
    summary:
      'Comparing timeline scrubbing, Temporal Noise Reduction (3-frame), Magic Mask, and H.265 10-bit 4:2:2 exports across Intel and AMD rigs.',
    image: IMAGES.flagship,
    imageAlt: 'Workstation PC editing 6K RAW timelines in DaVinci Resolve Studio',
    heroMetric: '4 min 12s',
    heroMetricLabel: '10-min 6K BRAW → 4K ProRes',
    testPlatform: 'DaVinci Resolve Studio 19 · Dual Gen4 NVMe RAID Scratch',
    publishedDate: 'October 2026',
    publishedIsoDate: '2026-10-22',
    chartTitle: '10-Minute 6K BRAW Grade + TNR Export Time',
    chartSubtitle: 'Lower is better · Seconds to render 4K master',
    chartNote: 'Includes 3-frame Temporal Noise Reduction + film grain pass.',
    bars: [
      { label: 'Threadripper 7960X + RTX 4090', spec: 'GS-Studio X99', value: 252, unit: 'sec', highlight: true },
      { label: 'Ryzen 9 9950X + RTX 4090', spec: 'GS-Resolve 6K Edit Box', value: 278, unit: 'sec' },
      { label: 'Ryzen 9 9950X + RTX 4080 Super', spec: 'Studio Creator Config', value: 364, unit: 'sec' },
      { label: 'Core Ultra 7 265K + RTX 4070 TiS', spec: 'Mid-Tier Color Suite', value: 441, unit: 'sec' },
    ],
    sections: [
      {
        heading: 'Temporal Noise Reduction Dominates GPU Load',
        body: 'Basic cuts and LUT transforms play back smoothly on any modern 12-core workstation. Once colorists stack 3-frame Temporal Noise Reduction, Magic Mask tracking, and halation nodes, render speed becomes almost purely bound by GPU FP16 throughput and VRAM capacity.',
      },
      {
        heading: 'Dual NVMe Scratch Drives Cut Timeline Stutter',
        body: 'Keeping your OS and Resolve cache on separate PCIe 4.0 NVMe drives eliminates random-write congestion when scrubbing multi-cam 6K footage. On our GS-Resolve 6K Edit Box, dual-NVMe routing delivered 100% dropped-frame-free playback at full 24fps resolution.',
      },
    ],
    takeaways: [
      'Separate OS/application SSD from the active DaVinci Resolve render cache NVMe.',
      'Intel Core Ultra QuickSync accelerates 10-bit 4:2:2 H.265 camera originals noticeably.',
      'Target 64GB RAM for 4K timelines and 128GB for Fusion VFX or multi-cam 6K.',
    ],
    recommendedBuildId: 'gs-resolve-6k',
    recommendedBuildLabel: 'Configure GS-Resolve 6K Edit Box',
    faqs: [
      {
        question: 'How much RAM do I need for 6K editing in DaVinci Resolve?',
        answer:
          'Start with 64GB DDR5 for smooth 4K timelines and light Fusion compositions. For 6K BRAW grading, multi-cam switching, or heavy Fusion caching, 128GB prevents disk paging and cuts export stalls during long client masters.',
      },
    ],
  },
  {
    id: '1440p-competitive-fps-9800x3d-benchmarks',
    category: 'Gaming FPS',
    kicker: 'GAMING FPS · 5 MIN READ',
    readTime: '5 min read',
    title: '1440p & 4K Gaming Benchmarks: Ryzen 7 9800X3D 1% Low Frame-Time Study',
    shortTitle: '9800X3D 1440p FPS Study',
    summary:
      'Why 3D V-Cache smooths micro-stutter in Valorant, CS2, Cyberpunk 2077, and Unreal Engine 5 titles compared to standard non-X3D CPUs.',
    image: IMAGES.gaming,
    imageAlt: 'GS-Apex 4080S Compact gaming desktop tuned for 1440p high-refresh competitive play',
    heroMetric: '214 FPS',
    heroMetricLabel: '1440p competitive avg (4080S)',
    testPlatform: 'Ryzen 7 9800X3D · 64GB DDR5-6000 CL30 · 240Hz OLED Display',
    publishedDate: 'October 2026',
    publishedIsoDate: '2026-10-08',
    chartTitle: '1440p Ultra Average FPS (6-Game Geometric Mean)',
    chartSubtitle: 'Higher is better · Native rasterization (No Frame Gen)',
    chartNote: 'Cyberpunk, Spider-Man, F1 24, Forza, Baldur’s Gate 3, CS2.',
    bars: [
      { label: '9800X3D + RTX 4090 24GB', spec: 'GS-Frame 4090 Flagship', value: 248, unit: 'FPS', highlight: true },
      { label: '9800X3D + RTX 4080 Super', spec: 'GS-Apex 4080S Compact', value: 214, unit: 'FPS' },
      { label: '9800X3D + RTX 4070 Ti Super', spec: 'GS-Vector 4070TiS Airflow', value: 176, unit: 'FPS' },
      { label: 'Core Ultra 7 + RTX 4070 Ti Super', spec: 'Standard Non-X3D Baseline', value: 158, unit: 'FPS' },
    ],
    sections: [
      {
        heading: '1% Lows Matter More Than Peak Counters',
        body: 'In fast competitive shooters and CPU-heavy simulation maps, frame-time spikes feel far worse than a slightly lower average FPS. The Ryzen 7 9800X3D’s stacked 96MB L3 cache lifted 1% low frame rates by 19–27% across CS2, Valorant, and Baldur’s Gate 3.',
      },
      {
        heading: 'Compact SFF Thermals Without Acoustic Penalty',
        body: 'A common worry with small-form-factor gaming builds is GPU fan ramp. Using perforated mesh panels and an under-GPU slim intake pair, our GS-Apex 4080S Compact held 67°C peak GPU temperature while maintaining a whisper-calm 30.2 dBA noise floor.',
      },
    ],
    takeaways: [
      'Pair Ryzen 7 9800X3D with DDR5-6000 CL30 EXPO memory for optimal latency.',
      'RTX 4080 Super saturates 1440p 240Hz displays cleanly without needing flagship wattage.',
      'Prioritize 1% low frametimes over headline average FPS numbers.',
    ],
    recommendedBuildId: 'gs-apex-4080s',
    recommendedBuildLabel: 'Configure GS-Apex 4080S Compact',
    faqs: [
      {
        question: 'Is the Ryzen 7 9800X3D worth it for 1440p gaming over standard CPUs?',
        answer:
          'Yes. Its 96MB 3D V-Cache lifts 1% low frame rates by 19% to 27% in competitive shooters and simulation games, delivering visibly smoother frame pacing on 240Hz monitors compared with non-X3D processors at similar clock speeds.',
      },
    ],
  },
  {
    id: 'unreal-engine-5-shader-compile-times',
    category: 'CPU & Compile',
    kicker: 'CPU BENCHMARK · 5 MIN READ',
    readTime: '5 min read',
    title: 'Unreal Engine 5 & Chromium Clean Compile Benchmarks: 16 vs 24 vs 32 Cores',
    shortTitle: 'UE5 & Code Compile Times',
    summary:
      'Measuring full C++ shader builds, Docker multi-stage containers, and Rust workspace rebuilds on Threadripper, Ryzen 9 9950X, and Core Ultra 7.',
    image: IMAGES.fleet,
    imageAlt: 'Engineering workstations running C++ compile and Unreal Engine 5 shader benchmarks',
    heroMetric: '19m 40s',
    heroMetricLabel: 'UE5 full C++ source build (7960X)',
    testPlatform: 'Linux & Win11 Pro · 128GB DDR5 · Gen4 NVMe SSD',
    publishedDate: 'September 2026',
    publishedIsoDate: '2026-09-26',
    chartTitle: 'Unreal Engine 5.4 Full C++ Source Rebuild',
    chartSubtitle: 'Lower is better · Minutes to complete clean build',
    chartNote: 'Measured on identical Gen4 NVMe SSD with zero cached artifacts.',
    bars: [
      { label: 'Threadripper 7960X (24-Core)', spec: 'GS-Studio X99 · Quad-Channel', value: 19.7, unit: 'min', highlight: true },
      { label: 'Ryzen 9 9950X (16-Core)', spec: 'GS-Render / Dev Rig', value: 26.4, unit: 'min' },
      { label: 'Core Ultra 7 265K (20-Core Hybrid)', spec: 'GS-Fleet Enterprise', value: 31.8, unit: 'min' },
      { label: 'Ryzen 7 9800X3D (8-Core)', spec: 'GS-Apex 4080S Compact', value: 44.2, unit: 'min' },
    ],
    sections: [
      {
        heading: 'Thread Count and Memory Channels Win Huge Builds',
        body: 'Large C++ monorepos and Unreal Engine shader compilation saturate every available logical thread simultaneously. Threadripper 7960X combines 48 high-clock threads with quad-channel memory bandwidth, trimming 6.7 minutes off every full rebuild versus a flagship desktop 16-core chip.',
      },
      {
        heading: 'Value Sweet Spot for Daily Dev Teams',
        body: 'For standard TypeScript, Go, Rust, or Docker microservice teams compiling incrementally, the Ryzen 9 9950X and Core Ultra 7 265K hit 80% of Threadripper speed at roughly one-third the platform cost—making them ideal for multi-seat engineering offices.',
      },
    ],
    takeaways: [
      'Choose quad-channel Threadripper for UE5, Chromium, or heavy LLVM clean builds.',
      'For multi-seat engineering teams, 64GB RAM + 16-core desktop CPUs give the best INR ROI.',
      'NVMe random 4K write speed affects incremental linker steps as much as raw CPU cores.',
    ],
    recommendedBuildId: 'gs-dev-compile',
    recommendedBuildLabel: 'Configure GS-Dev Compile Box',
    faqs: [
      {
        question: 'Which CPU is fastest for compiling Unreal Engine 5 and large C++ repos?',
        answer:
          'Among our tested studio rigs, the 24-core AMD Threadripper 7960X finishes a clean UE5.4 C++ rebuild in 19.7 minutes, beating the 16-core Ryzen 9 9950X (26.4 min) and Core Ultra 7 265K (31.8 min) thanks to 48 threads and quad-channel DDR5.',
      },
    ],
  },
  {
    id: 'sustained-summer-thermal-throttling-test',
    category: 'AI & LLM',
    kicker: 'THERMAL TEST · 4 MIN READ',
    readTime: '4 min read',
    title: '6-Hour Sustained GPU Load at 36°C Ambient: Throttling & Clock Retention',
    shortTitle: '36°C Sustained Clock Test',
    summary:
      'What happens to real-world CUDA training performance when Indian summer room temperatures hit 36°C—comparing restricted glass cases vs mesh airflow.',
    image: IMAGES.airflow,
    imageAlt: 'High-airflow cooling fans and aluminum heatsink inside test workstation chassis',
    heroMetric: '99.2%',
    heroMetricLabel: 'Sustained clock retention (6 hrs)',
    testPlatform: 'Closed 36°C Chamber · Continuous 450W GPU + 220W CPU Load',
    publishedDate: 'September 2026',
    publishedIsoDate: '2026-09-10',
    chartTitle: 'Sustained GPU Performance After 6 Hours at 36°C',
    chartSubtitle: 'Higher is better · % of initial cold-boot throughput',
    chartNote: 'Identical RTX 4090 card tested across four chassis setups.',
    bars: [
      { label: 'Gen S Positive-Pressure Mesh', spec: '3×140mm Intake · Custom PWM', value: 99.2, unit: '%', highlight: true },
      { label: 'Open-Bench Reference Rig', spec: 'Zero Enclosure (Dust Exposure)', value: 99.6, unit: '%' },
      { label: 'Standard Dual-Chamber Case', spec: 'Factory Auto Fan Curve', value: 93.4, unit: '%' },
      { label: 'Solid Glass Front Prebuilt', spec: 'Restricted Intake Slots', value: 84.1, unit: '%' },
    ],
    sections: [
      {
        heading: 'How Hidden Throttling Costs You 16% of What You Paid For',
        body: 'Short 2-minute benchmark clips rarely expose chassis choking. After 45 minutes of sustained CUDA load inside a warm 36°C room, solid glass-front prebuilts let VRAM and core temperatures climb past throttle points—quietly dropping sustained throughput to 84.1% of rated performance.',
      },
      {
        heading: 'Matching Open-Bench Throughput Inside a Dust-Filtered Tower',
        body: 'With 3×140mm static-pressure front fans feeding unfiltered-equivalent volume through clean nylon mesh, our tuned towers held 99.2% of cold-boot throughput for six straight hours—within 0.4% of an open test bench while keeping studio dust completely out.',
      },
    ],
    takeaways: [
      'Always evaluate sustained 60-minute load charts rather than 1-minute peak bursts.',
      'Avoid sealed glass front panels for any workstation running >300W GPUs in India.',
      'Every Gen S Studio rig includes a logged 24-hour burn-in thermal report before dispatch.',
    ],
    recommendedBuildId: 'gs-studio-x99',
    recommendedBuildLabel: 'Configure GS-Studio X99',
    faqs: [
      {
        question: 'Does a solid glass front PC case hurt AI and render speeds in India?',
        answer:
          'Yes. In our 6-hour 36°C ambient chamber test, a restricted glass-front prebuilt throttled down to 84.1% of cold-boot CUDA throughput, whereas a positive-pressure perforated mesh chassis sustained 99.2%—recovering nearly 15% real-world render speed.',
      },
    ],
  },
];
