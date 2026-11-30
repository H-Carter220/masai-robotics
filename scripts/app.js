/**
 * MasAI 轻松手 (MasAI Robotics) — Pure Flagship Product & Rehabilitation Showcase Engine
 * Features:
 * 1. Axis-Calibrated 8-Angle 360° Interactive Turntable with Inertia & Orbiting Hotspots
 * 2. Interactive Before / After Rehabilitation & Sculpting Wipe Comparison Slider
 * 3. Tissue Cross-Section Acoustic & Thermal Physics Canvas Simulator (Bilingual)
 * 4. Instantaneous Full-Site Chinese / English (中 / EN) Toggle with URL & Storage Persistence
 */

const TURNTABLE_KEYFRAMES = [
  { deg: 0, src: './public/assets/turntable/robot-000.png' },
  { deg: 45, src: './public/assets/turntable/robot-045.png' },
  { deg: 90, src: './public/assets/turntable/robot-090.png' },
  { deg: 135, src: './public/assets/turntable/robot-135.png' },
  { deg: 180, src: './public/assets/turntable/robot-180.png' },
  { deg: 225, src: './public/assets/turntable/robot-225.png' },
  { deg: 270, src: './public/assets/turntable/robot-270.png' },
  { deg: 315, src: './public/assets/turntable/robot-315.png' },
];

const ANATOMY_SPOTS = [
  {
    code: 'NODE 01 · 3D VISION & IR',
    zh: {
      title: '双目 3D 深度视觉 + 红外热成像模组',
      spec: '毫米级骨骼肌理三维重建 · 热感异常靶向定位',
      desc: '实时扫描背部与四肢曲率，自动建立人体 3D 数字孪生模型，精准识别穴位与深层筋膜结节。',
    },
    en: {
      title: 'Binocular 3D Depth Vision + Infrared Thermography',
      spec: 'Millimeter-Grade 3D Anatomy Reconstruction · Thermal Anomaly Mapping',
      desc: 'Scans spinal and limb curvature in real time to build a 3D body digital twin, pinpointing acupoints and deep myofascial knots.',
    },
    baseTheta: 6,
    yPct: 16,
    radiusPct: 10,
  },
  {
    code: 'NODE 02 · VISUOTACTILE HEAD',
    zh: {
      title: '高分辨仿生视触觉快换灵巧端',
      spec: '微米级软组织形变感知 · 毫秒级多维力控闭环',
      desc: '融合高精度光学触觉与多维力矩反馈，实时感知皮下软组织张力变化，支持八大物理能量模块秒级快换。',
    },
    en: {
      title: 'High-Resolution Bionic Visuotactile Effector Wrist',
      spec: 'Micron Soft-Tissue Deformation Sensing · Millisecond Force Loop',
      desc: 'Unites optical tactile elastomers with multi-axis torque sensing to read subcutaneous tension in real time and swap 8 effectors in seconds.',
    },
    baseTheta: 40,
    yPct: 22,
    radiusPct: 13,
  },
  {
    code: 'NODE 03 · 6-DOF BIONIC ARM',
    zh: {
      title: '六轴仿生柔顺力控机械臂',
      spec: '动态呼吸起伏跟随 · 亚毫米级轨迹复现',
      desc: '即使体验者自然呼吸起伏或微调体位，机械臂亦能毫秒级柔顺贴合，慢压、推移、点按始终温润如一。',
    },
    en: {
      title: '6-Axis Bionic Compliant Force-Controlled Arm',
      spec: 'Real-Time Breathing Motion Tracking · Sub-Millimeter Repeatability',
      desc: 'Continuously adapts to natural breathing and subtle posture shifts in milliseconds, delivering warm, steady pressure without rigidity.',
    },
    baseTheta: 95,
    yPct: 28,
    radiusPct: 15,
  },
  {
    code: 'NODE 04 · 13.3" MERIDIAN CONSOLE',
    zh: {
      title: '背部 13.3" 经络数字孪生触控屏',
      spec: '实时经络热力映射 · 三重安全急停与点阵呼吸灯',
      desc: '旋转至机身背面可见 13.3 英寸高清倾角触控台，实时可视化穴位路径与力控曲线，机身胸前配独立红宝石急停开关。',
    },
    en: {
      title: 'Rear 13.3" Meridian Digital-Twin Touch Console',
      spec: 'Live Meridian Thermal Mapping · Ruby E-Stop & Dot-Matrix Halo',
      desc: 'Rotate to 180° to inspect the tilted 13.3-inch HD console visualizing live acupoint trajectories and force curves, paired with a front ruby E-stop.',
    },
    baseTheta: 180,
    yPct: 39,
    radiusPct: 12,
  },
];

const TISSUE_MODES = {
  manual: {
    zh: {
      badge: 'MODE 01 · 传统人工手法推拿',
      depth: '表皮至浅层皮下（约 4–8 mm）',
      consistency: '高度依赖个人体能与手法经验',
      mechanism: '慢压与横向推移形变，能量在表浅脂肪层快速衰减，难以持续稳定穿透厚重深筋膜粘连区。',
    },
    en: {
      badge: 'MODE 01 · MANUAL HAND MASSAGE',
      depth: 'Epidermis to superficial fat (~4–8 mm)',
      consistency: 'Varies with practitioner stamina & skill',
      mechanism: 'Slow surface compression and shear dissipate rapidly in subcutaneous adipose tissue, struggling to penetrate thick deep-fascia adhesions.',
    },
    depthRatio: 0.28,
    color: '#c69c6d',
  },
  gun: {
    zh: {
      badge: 'MODE 02 · 普通高频筋膜枪',
      depth: '皮下浅表叩击回弹（约 8–14 mm）',
      consistency: '单一垂直机械冲击（缺乏寻穴与热场）',
      mechanism: '垂直高频叩击引起表层肌肉机械震颤与回弹，遇脊柱骨突易产生刺痛感，缺乏深部温热协同。',
    },
    en: {
      badge: 'MODE 02 · PERCUSSIVE FASCIA GUN',
      depth: 'Shallow percussive rebound (~8–14 mm)',
      consistency: 'Raw vertical impact without thermal synergy',
      mechanism: 'High-frequency vertical percussion triggers surface vibration and sharp rebound discomfort near bony spinous landmarks.',
    },
    depthRatio: 0.46,
    color: '#8a9ba8',
  },
  masai: {
    zh: {
      badge: 'MODE 03 · MasAI 聚焦磁震波 × 超玛吉 RF',
      depth: '波前收敛直达深筋膜焦区 + 真皮 45°C 热场（35–50 mm）',
      consistency: 'AI 算法恒力巡航 · 100% 精准复现',
      mechanism: '声学脉冲越过表皮无损向深筋膜病灶“固定焦区”精准收敛松解粘连；协同 RF 多极射频使真皮升温至 45°C+、表皮恒温 ≤42°C，温热余韵持续 2–3 小时。',
    },
    en: {
      badge: 'MODE 03 · MASAI FOCUSED WAVE × THERMAL RF',
      depth: '35–50 mm deep-fascia focal zone + 45°C RF',
      consistency: 'AI constant-force · 100% repeatable',
      mechanism: 'Acoustic pulses pass gently through epidermis to converge on deep fascia knots, while multipolar RF warms dermis to 45°C+ (skin guarded ≤42°C) for 2–3h lasting warmth.',
    },
    depthRatio: 0.84,
    color: '#e05a3a',
  },
};

const CANVAS_LABELS = {
  zh: {
    layers: [
      '表皮 / 真皮层 EPIDERMIS & DERMIS (42–45°C)',
      '皮下脂肪组织 SUBCUTANEOUS ADIPOSE',
      '深筋膜粘连层 DEEP FASCIA (核心靶区)',
      '深层骨骼肌群 DEEP SKELETAL MUSCLE',
    ],
    focalCallout: '← 声波收敛固定焦区 (深筋膜松解)',
  },
  en: {
    layers: [
      'EPIDERMIS & DERMIS (42–45°C RF FIELD)',
      'SUBCUTANEOUS ADIPOSE LAYER',
      'DEEP FASCIA ADHESION ZONE (PRIMARY TARGET)',
      'DEEP SKELETAL MUSCLE BELLY',
    ],
    focalCallout: '← FOCUSED ACOUSTIC CONVERGENCE ZONE',
  },
};

const REHAB_CASES = [
  {
    beforeImg: './public/assets/rehab/rehab-01-before.jpg',
    afterImg: './public/assets/rehab/rehab-01-after.jpg',
    scoreBefore: '61',
    scoreAfter: '89',
    m1Val: '+14 cm',
    m2Val: '+36°',
    m3Val: '-42%',
    zh: {
      beforeAlt: 'MasAI 理疗前肩背僵硬与背手摸脊受限状态图',
      afterAlt: 'MasAI 理疗后背部松解与肩关节活动度提升状态图',
      tag: 'OUTCOME 01 · 肩周粘连松解与背手活动度跃升',
      title: '释放肩袖与斜方肌深层锁死，反手摸脊高度显著上移',
      protocol: '协同模块：聚焦磁震波头 + 仿生智慧指 ｜ 调理周期：6–7 次标准方案',
      desc: '针对肩周僵紧、高低肩及反手摸背受限，双目 3D 视觉精准定位肩胛内侧缘与冈下肌高张力痛点：先以聚焦磁震波瓦解深层筋膜粘连，再由六轴机械臂驱动仿生智慧指循经拨筋，恢复肩带顺滑活动度。',
      m1Lbl: '背手触脊上移幅度',
      m2Lbl: '肩胛内旋活动角度',
      m3Lbl: '斜方肌静息紧绷指数',
    },
    en: {
      beforeAlt: 'Before MasAI session: restricted behind-the-back shoulder reach and elevated right shoulder tension',
      afterAlt: 'After MasAI protocol: leveled shoulders and smooth mid-scapula hand reach',
      tag: 'OUTCOME 01 · SHOULDER ROM & SCAPULAR RELEASE',
      title: 'Unlock Frozen Rotator Cuff & Trapezius Adhesion for Effortless Reach',
      protocol: 'Effectors: Focused Shockwave + Bionic Finger ｜ Protocol: 6–7 Sessions',
      desc: 'Targeting restricted internal rotation and uneven tense shoulders, binocular 3D vision locates medial-scapular trigger points—converging focused shockwaves to dissolve deep adhesions before bionic acupressure restores smooth scapular glide.',
      m1Lbl: 'Spinal Reach Gain',
      m2Lbl: 'Internal Rotation Gain',
      m3Lbl: 'Resting Trapezius Tension',
    },
  },
  {
    beforeImg: './public/assets/rehab/rehab-02-before.jpg',
    afterImg: './public/assets/rehab/rehab-02-after.jpg',
    scoreBefore: '59',
    scoreAfter: '91',
    m1Val: '-11°',
    m2Val: '-38%',
    m3Val: '+1.8°C',
    zh: {
      beforeAlt: 'MasAI 理疗前头颈前倾与颈胸交界富贵包隆起侧视图',
      afterAlt: 'MasAI 理疗后颈胸线条平顺舒展与头颈归正侧视图',
      tag: 'OUTCOME 02 · 颈胸交界（富贵包）平缓与头颈归正',
      title: '疏通颈后深层筋膜淤堵，重现修长舒展的肩颈折角',
      protocol: '协同模块：聚焦磁震波头 + 动态负压吸附头 ｜ 调理周期：7–8 次标准方案',
      desc: '长期低头伏案易造成颈胸交界处软组织增厚隆起与头颈前倾。通过聚焦磁震波定点松解大椎周围深筋膜结节，配合变频动态负压温和提拉疏通微循环，令厚重颈背显著平顺挺拔。',
      m1Lbl: '头颈前倾角回正',
      m2Lbl: '颈胸隆起厚度平缓',
      m3Lbl: '颈肩局部热匀提升',
    },
    en: {
      beforeAlt: 'Before MasAI session: forward-head posture and rounded C7 cervical-thoracic hump',
      afterAlt: 'After MasAI protocol: upright cervical alignment and smoothed neck-to-shoulder contour',
      tag: 'OUTCOME 02 · C7 NECK-HUMP SMOOTHING & POSTURE',
      title: 'Decompress Cervical-Thoracic Thickening & Restore Upright Alignment',
      protocol: 'Effectors: Focused Shockwave + Dynamic Vacuum ｜ Protocol: 7–8 Sessions',
      desc: 'Prolonged screen work creates dense fascial thickening at C7 and forward-head strain. Focused shockwaves break down deep fibrotic knots while adaptive vacuum gliding restores microcirculation, visibly smoothing the neck-to-shoulder profile.',
      m1Lbl: 'Forward-Head Angle',
      m2Lbl: 'C7 Contour Prominence',
      m3Lbl: 'Local Thermal Perfusion',
    },
  },
  {
    beforeImg: './public/assets/rehab/rehab-03-before.jpg',
    afterImg: './public/assets/rehab/rehab-03-after.jpg',
    scoreBefore: '64',
    scoreAfter: '92',
    m1Val: '45°C+',
    m2Val: '2–3 h',
    m3Val: '+31%',
    zh: {
      beforeAlt: 'MasAI 理疗前侧腰浮肿松弛与腰背疲态后视图',
      afterAlt: 'MasAI 理疗后腰腹紧致收窄与挺拔对称腰线后视图',
      tag: 'OUTCOME 03 · 腰腹深层温热紧致与侧腰轮廓内收',
      title: '45°C 多极射频内源生热，收紧侧腰赘肉并改善寒湿浮肿',
      protocol: '协同模块：超玛吉 RF 温热头 + 原木温控艾灸头 ｜ 调理周期：8–12 次塑形方案',
      desc: '超玛吉多极射频将真皮与皮下浅筋膜层温和加热至 45°C 以上（表皮恒温 ≤42°C），协同胡桃原木恒温悬灸促进腹部循环代谢，有效收紧松弛侧腰线条，做完数小时腹部依然温润轻盈。',
      m1Lbl: '真皮靶区射频激活',
      m2Lbl: '疗后持续暖通余韵',
      m3Lbl: '腰线内收对称指数',
    },
    en: {
      beforeAlt: 'Before MasAI session: mild lateral flank puffiness and soft waist contour',
      afterAlt: 'After MasAI protocol: firmer, tapered waistline and balanced upright lumbar posture',
      tag: 'OUTCOME 03 · CORE RF SCULPTING & WAISTLINE TAPER',
      title: '45°C Endogenous Multipolar RF Firms Flanks & Warms Core Metabolism',
      protocol: 'Effectors: Multipolar Thermal RF + Walnut Moxa ｜ Protocol: 8–12 Sessions',
      desc: 'Multipolar RF elevates dermal and superficial fascial temperature above 45°C (while guarding skin ≤42°C), paired with smokeless walnut moxibustion to boost core circulation—visibly tapering lateral waist contours with hours of gentle warmth.',
      m1Lbl: 'Deep Dermal RF Heat',
      m2Lbl: 'Lasting Core Warmth',
      m3Lbl: 'Waist Symmetry Index',
    },
  },
];

const PAGE_META = {
  zh: {
    title: 'MasAI 轻松手 — 具身智能理疗机器人 | 功能原理与康复实证',
    desc: 'MasAI 轻松手具身智能理疗机器人官方产品与功能介绍：搭载双目 3D 深度视觉红外热成像、高分辨仿生视触觉传感、六轴柔顺力控机械臂与八大快换物理能量模块。',
  },
  en: {
    title: 'MasAI Robotics — Embodied AI Physiotherapy Robot | Technology & Outcomes',
    desc: 'Discover MasAI Robotics: binocular 3D infrared thermography, high-resolution visuotactile sensing, a 6-DOF compliant arm, 8 quick-swap energy effectors, and verified rehabilitation outcomes.',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = 'en';

  // Cache initial English text/HTML/attributes on all bilingual DOM nodes for lossless EN <-> 中 toggling
  const i18nTextNodes = document.querySelectorAll('[data-zh]');
  i18nTextNodes.forEach((el) => {
    el.dataset.en = el.textContent;
  });

  const i18nHtmlNodes = document.querySelectorAll('[data-zh-html]');
  i18nHtmlNodes.forEach((el) => {
    el.dataset.enHtml = el.innerHTML;
  });

  const i18nPlaceholderNodes = document.querySelectorAll('[data-zh-placeholder]');
  i18nPlaceholderNodes.forEach((el) => {
    el.dataset.enPlaceholder = el.getAttribute('placeholder') || '';
  });

  const i18nAriaNodes = document.querySelectorAll('[data-zh-aria]');
  i18nAriaNodes.forEach((el) => {
    el.dataset.enAria = el.getAttribute('aria-label') || '';
  });

  const i18nAltNodes = document.querySelectorAll('[data-zh-alt]');
  i18nAltNodes.forEach((el) => {
    el.dataset.enAlt = el.getAttribute('alt') || '';
  });

  // 1. Spotlight Cards
  document.querySelectorAll('.spotlight-card, .obsidian-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    });
  });

  // 2. Magnetic Buttons
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // =========================================================================
  // 3. 360° AXIS-CALIBRATED INTERACTIVE TURNTABLE ENGINE
  // =========================================================================
  const stageEl = document.getElementById('turntable-stage');
  const framePrimary = document.getElementById('tt-frame-a');
  const frameSecondary = document.getElementById('tt-frame-b');
  const scrubber = document.getElementById('tt-scrubber');
  const degReadout = document.getElementById('tt-deg-readout');
  const autoSpinBtn = document.getElementById('tt-auto-btn');
  const anglePills = document.querySelectorAll('#turntable-stage ~ .turntable-controls .angle-pill[data-angle]');
  const pins = document.querySelectorAll('.anatomy-pin');
  const hudCode = document.getElementById('hud-code');
  const hudTitle = document.getElementById('hud-title');
  const hudSpec = document.getElementById('hud-spec');
  const hudDesc = document.getElementById('hud-desc');

  const loadedFrames = [];
  TURNTABLE_KEYFRAMES.forEach((kf, idx) => {
    const img = new Image();
    img.onload = () => {
      loadedFrames[idx] = kf;
      renderTurntable();
    };
    img.onerror = () => {
      const fallbackIdx = idx - (idx % 2);
      loadedFrames[idx] = TURNTABLE_KEYFRAMES[fallbackIdx];
    };
    img.src = kf.src;
    loadedFrames[idx] = kf;
  });

  let currentAngle = 0;
  let targetAngle = 0;
  let velocity = 0;
  let isDragging = false;
  let autoSpin = false;
  let lastPointerX = 0;
  let selectedSpotIdx = 0;

  function normalizeDeg(d) {
    return ((d % 360) + 360) % 360;
  }

  function selectSpot(idx) {
    selectedSpotIdx = idx;
    pins.forEach((p, i) => p.classList.toggle('active', i === idx));
    const item = ANATOMY_SPOTS[idx];
    if (!item || !hudTitle) return;
    const copy = item[currentLang] || item.zh;
    hudCode.textContent = item.code;
    hudTitle.textContent = copy.title;
    hudSpec.textContent = copy.spec;
    hudDesc.textContent = copy.desc;
  }

  pins.forEach((pin, idx) => {
    pin.addEventListener('pointerdown', (e) => e.stopPropagation());
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      autoSpin = false;
      updateAutoBtn();
      selectSpot(idx);
      const desired = ANATOMY_SPOTS[idx].baseTheta;
      let diff = desired - normalizeDeg(targetAngle);
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      targetAngle += diff;
      velocity = 0;
    });
  });

  function renderTurntable() {
    const norm = normalizeDeg(currentAngle);
    const step = 45;
    const rawIdx = norm / step;
    const idxA = Math.floor(rawIdx) % 8;
    const idxB = (idxA + 1) % 8;
    const blend = rawIdx - Math.floor(rawIdx);

    const srcA = (loadedFrames[idxA] || TURNTABLE_KEYFRAMES[0]).src;
    const srcB = (loadedFrames[idxB] || TURNTABLE_KEYFRAMES[0]).src;

    if (framePrimary && framePrimary.getAttribute('data-src') !== srcA) {
      framePrimary.src = srcA;
      framePrimary.setAttribute('data-src', srcA);
    }
    if (frameSecondary && frameSecondary.getAttribute('data-src') !== srcB) {
      frameSecondary.src = srcB;
      frameSecondary.setAttribute('data-src', srcB);
    }

    // Pure axis-centered cross-dissolve without off-center perspective skew
    if (framePrimary && frameSecondary) {
      const smoothBlend = blend * blend * (3 - 2 * blend);
      framePrimary.style.opacity = (1 - smoothBlend * 0.92).toFixed(3);
      frameSecondary.style.opacity = smoothBlend.toFixed(3);
    }

    const roundedDeg = Math.round(norm) % 360;
    if (degReadout) degReadout.textContent = `${String(roundedDeg).padStart(3, '0')}°`;
    if (scrubber && document.activeElement !== scrubber) scrubber.value = String(roundedDeg);

    anglePills.forEach((pill) => {
      const pDeg = parseInt(pill.dataset.angle, 10);
      let dist = Math.abs(norm - pDeg);
      if (dist > 180) dist = 360 - dist;
      pill.classList.toggle('active', dist <= 22.5);
    });

    pins.forEach((pin, i) => {
      const spot = ANATOMY_SPOTS[i];
      if (!spot) return;
      const relRad = ((spot.baseTheta - norm) * Math.PI) / 180;
      const sinV = Math.sin(relRad);
      const cosV = Math.cos(relRad);
      const xPct = 50 + sinV * spot.radiusPct;
      const yPct = spot.yPct - cosV * 1.4;

      pin.style.left = `${xPct.toFixed(2)}%`;
      pin.style.top = `${yPct.toFixed(2)}%`;

      const visible = cosV > -0.25;
      pin.style.opacity = visible ? '1' : '0.22';
      pin.style.transform = `scale(${(0.82 + (cosV + 1) * 0.12).toFixed(2)})`;
      pin.style.zIndex = cosV >= 0 ? '7' : '4';
    });
  }

  if (stageEl) {
    stageEl.addEventListener('pointerdown', (e) => {
      isDragging = true;
      autoSpin = false;
      updateAutoBtn();
      lastPointerX = e.clientX;
      velocity = 0;
      stageEl.classList.add('is-dragging');
      try { stageEl.setPointerCapture(e.pointerId); } catch (_) {}
    });

    stageEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      const deltaDeg = -dx * 0.68;
      targetAngle += deltaDeg;
      currentAngle = targetAngle;
      velocity = deltaDeg;
      renderTurntable();
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      stageEl.classList.remove('is-dragging');
      try { stageEl.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    stageEl.addEventListener('pointerup', endDrag);
    stageEl.addEventListener('pointercancel', endDrag);
  }

  if (scrubber) {
    scrubber.addEventListener('input', () => {
      autoSpin = false;
      updateAutoBtn();
      velocity = 0;
      targetAngle = parseFloat(scrubber.value);
      currentAngle = targetAngle;
      renderTurntable();
    });
  }

  anglePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      autoSpin = false;
      updateAutoBtn();
      velocity = 0;
      const desired = parseFloat(pill.dataset.angle);
      let diff = desired - normalizeDeg(targetAngle);
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      targetAngle += diff;
      if (desired === 180) selectSpot(3);
      else if (desired === 0) selectSpot(0);
      else if (desired === 90) selectSpot(2);
    });
  });

  function updateAutoBtn() {
    if (!autoSpinBtn) return;
    if (currentLang === 'en') {
      autoSpinBtn.textContent = autoSpin ? '⏸ Pause' : '↻ Orbit';
    } else {
      autoSpinBtn.textContent = autoSpin ? '⏸ 暂停旋转' : '↻ 自动环绕';
    }
    autoSpinBtn.classList.toggle('active', autoSpin);
  }

  if (autoSpinBtn) {
    autoSpinBtn.addEventListener('click', () => {
      autoSpin = !autoSpin;
      updateAutoBtn();
    });
  }

  function tickTurntable() {
    if (!isDragging) {
      if (autoSpin && !reducedMotion) {
        targetAngle += 0.38;
      } else if (Math.abs(velocity) > 0.05) {
        targetAngle += velocity;
        velocity *= 0.91;
      }
      const diff = targetAngle - currentAngle;
      if (Math.abs(diff) > 0.02) {
        currentAngle += diff * 0.16;
        renderTurntable();
      } else if (autoSpin) {
        currentAngle = targetAngle;
        renderTurntable();
      }
    }
    requestAnimationFrame(tickTurntable);
  }
  renderTurntable();
  requestAnimationFrame(tickTurntable);

  // 4. Subtle Bionic Force-Field Rings Canvas Behind Turntable
  const heroCanvas = document.getElementById('bionic-aura-canvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cw = 0, ch = 0;
    const resizeHero = () => {
      const rect = heroCanvas.getBoundingClientRect();
      cw = rect.width; ch = rect.height;
      heroCanvas.width = cw * dpr; heroCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeHero();
    window.addEventListener('resize', resizeHero);

    let t = 0;
    const drawHeroAura = () => {
      ctx.clearRect(0, 0, cw, ch);
      const cx = cw * 0.5, cy = ch * 0.50;
      const rotOffset = (currentAngle * Math.PI) / 180;
      for (let i = 0; i < 3; i++) {
        const radius = Math.min(cw, ch) * (0.27 + i * 0.085) + Math.sin(t * 1.3 - i) * 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(10, radius), rotOffset + i * 0.6, rotOffset + i * 0.6 + Math.PI * 1.65);
        ctx.strokeStyle = i === 0 ? 'rgba(181, 66, 44, 0.15)' : 'rgba(198, 156, 109, 0.17)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      if (!reducedMotion) {
        t += 0.015;
        requestAnimationFrame(drawHeroAura);
      }
    };
    drawHeroAura();
  }

  // =========================================================================
  // 5. TISSUE CROSS-SECTION PHYSICS SIMULATOR (BILINGUAL)
  // =========================================================================
  let currentTissueMode = 'masai';
  const tissueCanvas = document.getElementById('tissue-sim-canvas');
  const modeTabs = document.querySelectorAll('.mode-tab');
  const simBadge = document.getElementById('sim-badge');
  const simDepth = document.getElementById('sim-depth');
  const simConsistency = document.getElementById('sim-consistency');
  const simMechanism = document.getElementById('sim-mechanism');

  function renderTissueInfo() {
    const modeObj = TISSUE_MODES[currentTissueMode];
    if (!modeObj) return;
    const copy = modeObj[currentLang] || modeObj.zh;
    if (simBadge) simBadge.textContent = copy.badge;
    if (simDepth) simDepth.textContent = copy.depth;
    if (simConsistency) simConsistency.textContent = copy.consistency;
    if (simMechanism) simMechanism.textContent = copy.mechanism;
  }

  modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTissueMode = btn.dataset.mode;
      modeTabs.forEach((b) => b.classList.toggle('active', b.dataset.mode === currentTissueMode));
      renderTissueInfo();
    });
  });

  let drawTissueOnce = null;
  if (tissueCanvas) {
    const tCtx = tissueCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let tw = 0, th = 0;
    const resizeTissue = () => {
      const r = tissueCanvas.getBoundingClientRect();
      tw = r.width; th = r.height;
      tissueCanvas.width = tw * dpr; tissueCanvas.height = th * dpr;
      tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeTissue();
    window.addEventListener('resize', resizeTissue);

    let waveClock = 0;
    const drawTissue = () => {
      tCtx.clearRect(0, 0, tw, th);
      const m = TISSUE_MODES[currentTissueMode];
      const lbls = CANVAS_LABELS[currentLang] || CANVAS_LABELS.zh;
      const topPad = 56;
      const layerSpecs = [
        { name: lbls.layers[0], h: 0.16, fill: 'rgba(226, 179, 150, 0.20)' },
        { name: lbls.layers[1], h: 0.22, fill: 'rgba(214, 178, 112, 0.16)' },
        { name: lbls.layers[2], h: 0.14, fill: 'rgba(235, 225, 214, 0.18)' },
        { name: lbls.layers[3], h: 0.48, fill: 'rgba(176, 78, 62, 0.22)' },
      ];

      let curY = topPad;
      const usableH = th - topPad - 16;
      layerSpecs.forEach((layer) => {
        const lh = usableH * layer.h;
        const compress = currentTissueMode === 'manual' ? Math.sin(waveClock * 2) * 5 + 6
          : currentTissueMode === 'gun' ? Math.abs(Math.sin(waveClock * 8)) * 7 : 2;
        tCtx.fillStyle = layer.fill;
        tCtx.beginPath();
        tCtx.moveTo(16, curY);
        tCtx.quadraticCurveTo(tw * 0.5, curY + compress, tw - 16, curY);
        tCtx.lineTo(tw - 16, curY + lh);
        tCtx.lineTo(16, curY + lh);
        tCtx.closePath();
        tCtx.fill();
        tCtx.strokeStyle = 'rgba(255,255,255,0.10)';
        tCtx.stroke();
        tCtx.fillStyle = 'rgba(245, 239, 231, 0.64)';
        tCtx.font = '11px "JetBrains Mono", monospace';
        tCtx.fillText(layer.name, 28, curY + 19);
        curY += lh;
      });

      const cx = tw * 0.5;
      const targetY = topPad + usableH * m.depthRatio;
      tCtx.fillStyle = '#e8dfd5';
      tCtx.fillRect(cx - 34, 14, 68, 28);
      tCtx.fillStyle = m.color;
      tCtx.fillRect(cx - 26, 42, 52, 8);

      if (currentTissueMode === 'masai') {
        const thermalGrad = tCtx.createRadialGradient(cx, topPad + usableH * 0.22, 8, cx, topPad + usableH * 0.36, 135);
        thermalGrad.addColorStop(0, 'rgba(224, 90, 58, 0.44)');
        thermalGrad.addColorStop(0.55, 'rgba(198, 156, 109, 0.18)');
        thermalGrad.addColorStop(1, 'rgba(224, 90, 58, 0)');
        tCtx.fillStyle = thermalGrad;
        tCtx.fillRect(16, topPad, tw - 32, usableH);

        tCtx.strokeStyle = 'rgba(104, 211, 232, 0.55)';
        tCtx.lineWidth = 1.4;
        tCtx.beginPath();
        tCtx.moveTo(cx - 30, 50); tCtx.lineTo(cx, targetY);
        tCtx.moveTo(cx + 30, 50); tCtx.lineTo(cx, targetY);
        tCtx.stroke();

        for (let p = 0; p < 4; p++) {
          const prog = ((waveClock * 0.7 + p * 0.25) % 1);
          const wy = 52 + (targetY - 52) * prog;
          const halfW = 30 * (1 - prog * 0.85);
          tCtx.strokeStyle = `rgba(124, 232, 255, ${0.85 - prog * 0.5})`;
          tCtx.lineWidth = 2;
          tCtx.beginPath();
          tCtx.moveTo(cx - halfW, wy);
          tCtx.quadraticCurveTo(cx, wy + 8 * (1 - prog), cx + halfW, wy);
          tCtx.stroke();
        }

        const pulseR = 10 + Math.sin(waveClock * 4) * 4;
        tCtx.beginPath();
        tCtx.arc(cx, targetY, pulseR, 0, Math.PI * 2);
        tCtx.fillStyle = 'rgba(224, 90, 58, 0.35)';
        tCtx.fill();
        tCtx.strokeStyle = '#7ce8ff';
        tCtx.lineWidth = 1.8;
        tCtx.stroke();
        tCtx.fillStyle = '#7ce8ff';
        tCtx.font = '11px "JetBrains Mono", monospace';
        tCtx.fillText(lbls.focalCallout, cx + 20, targetY + 4);
      } else {
        for (let p = 0; p < 3; p++) {
          const prog = ((waveClock * (currentTissueMode === 'gun' ? 1.8 : 0.6) + p * 0.33) % 1);
          const wy = 52 + (targetY - 52) * prog;
          const halfW = 28 + prog * 55;
          tCtx.strokeStyle = `rgba(214, 178, 137, ${(1 - prog) * 0.65})`;
          tCtx.lineWidth = 1.8;
          tCtx.beginPath();
          tCtx.moveTo(cx - halfW, wy);
          tCtx.quadraticCurveTo(cx, wy + 10, cx + halfW, wy);
          tCtx.stroke();
        }
      }

      if (!reducedMotion) {
        waveClock += 0.025;
        requestAnimationFrame(drawTissue);
      }
    };
    drawTissueOnce = drawTissue;
    drawTissue();
  }

  // =========================================================================
  // 6. 8-PROBE CATEGORY FILTER
  // =========================================================================
  const filterPills = document.querySelectorAll('[data-filter]');
  const probeCards = document.querySelectorAll('.probe-card');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      probeCards.forEach((card) => {
        const match = cat === 'all' || (card.dataset.tags || '').includes(cat);
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });

  // =========================================================================
  // 7. INTERACTIVE BEFORE / AFTER REHABILITATION COMPARISON ENGINE
  // =========================================================================
  let currentRehabIdx = 0;
  const rehabStage = document.getElementById('rehab-compare');
  const rehabSlider = document.getElementById('rehab-slider');
  const rehabBeforeImg = document.getElementById('rehab-before-img');
  const rehabAfterImg = document.getElementById('rehab-after-img');
  const rehabTabs = document.querySelectorAll('.rehab-tab-btn');
  const wipePresets = document.querySelectorAll('[data-wipe-set]');

  const rehabTag = document.getElementById('rehab-tag');
  const rehabTitle = document.getElementById('rehab-title');
  const rehabProtocol = document.getElementById('rehab-protocol');
  const rehabDesc = document.getElementById('rehab-desc');
  const rehabM1Val = document.getElementById('rehab-m1-val');
  const rehabM1Lbl = document.getElementById('rehab-m1-lbl');
  const rehabM2Val = document.getElementById('rehab-m2-val');
  const rehabM2Lbl = document.getElementById('rehab-m2-lbl');
  const rehabM3Val = document.getElementById('rehab-m3-val');
  const rehabM3Lbl = document.getElementById('rehab-m3-lbl');
  const rehabScoreBefore = document.getElementById('rehab-score-before');
  const rehabScoreAfter = document.getElementById('rehab-score-after');

  // Preload all 6 rehab comparison images
  REHAB_CASES.forEach((rc) => {
    const preA = new Image(); preA.src = rc.beforeImg;
    const preB = new Image(); preB.src = rc.afterImg;
  });

  function setWipePercent(pct) {
    const clamped = Math.max(4, Math.min(96, pct));
    if (rehabStage) rehabStage.style.setProperty('--wipe-pct', `${clamped}%`);
    if (rehabSlider && document.activeElement !== rehabSlider) rehabSlider.value = String(Math.round(clamped));
    wipePresets.forEach((btn) => {
      const target = parseFloat(btn.dataset.wipeSet);
      btn.classList.toggle('active', Math.abs(clamped - target) <= 8);
    });
  }

  if (rehabSlider) {
    rehabSlider.addEventListener('input', () => {
      setWipePercent(parseFloat(rehabSlider.value));
    });
  }

  wipePresets.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = parseFloat(btn.dataset.wipeSet);
      setWipePercent(target);
    });
  });

  function renderRehabCase(idx) {
    currentRehabIdx = idx;
    rehabTabs.forEach((b, i) => b.classList.toggle('active', i === idx));
    const item = REHAB_CASES[idx];
    if (!item) return;
    const copy = item[currentLang] || item.zh;

    if (rehabBeforeImg) {
      if (rehabBeforeImg.getAttribute('src') !== item.beforeImg) rehabBeforeImg.src = item.beforeImg;
      rehabBeforeImg.alt = copy.beforeAlt;
    }
    if (rehabAfterImg) {
      if (rehabAfterImg.getAttribute('src') !== item.afterImg) rehabAfterImg.src = item.afterImg;
      rehabAfterImg.alt = copy.afterAlt;
    }
    if (rehabTag) rehabTag.textContent = copy.tag;
    if (rehabTitle) rehabTitle.textContent = copy.title;
    if (rehabProtocol) rehabProtocol.textContent = copy.protocol;
    if (rehabDesc) rehabDesc.textContent = copy.desc;
    if (rehabM1Val) rehabM1Val.textContent = item.m1Val;
    if (rehabM1Lbl) rehabM1Lbl.textContent = copy.m1Lbl;
    if (rehabM2Val) rehabM2Val.textContent = item.m2Val;
    if (rehabM2Lbl) rehabM2Lbl.textContent = copy.m2Lbl;
    if (rehabM3Val) rehabM3Val.textContent = item.m3Val;
    if (rehabM3Lbl) rehabM3Lbl.textContent = copy.m3Lbl;
    if (rehabScoreBefore) rehabScoreBefore.textContent = item.scoreBefore;
    if (rehabScoreAfter) rehabScoreAfter.textContent = item.scoreAfter;
  }

  rehabTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      renderRehabCase(idx);
      setWipePercent(50);
    });
  });

  // =========================================================================
  // 8. VIDEO CINEMA MODAL & DEMO RESERVATION FORM
  // =========================================================================
  const videoModal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video-player');
  document.querySelectorAll('[data-open-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      videoModal.classList.add('open');
      modalVideo.currentTime = 0;
      modalVideo.play().catch(() => {});
    });
  });
  document.querySelectorAll('[data-close-video]').forEach((closer) => {
    closer.addEventListener('click', () => {
      modalVideo.pause();
      videoModal.classList.remove('open');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal?.classList.contains('open')) {
      modalVideo.pause();
      videoModal.classList.remove('open');
    }
  });

  const form = document.getElementById('experience-form');
  const formFeedback = document.getElementById('form-feedback');
  document.querySelectorAll('.intent-chip').forEach((chip) => {
    chip.addEventListener('click', () => chip.classList.toggle('active'));
  });
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const rawName = String(fd.get('name') || '').trim();
      const rawPhone = String(fd.get('phone') || '').trim();
      const rawCity = String(fd.get('city') || '').trim();
      const rawSeries = String(fd.get('series') || '').trim();
      const selectedInterests = Array.from(form.querySelectorAll('.intent-chip.active')).map((el) => el.textContent.trim());

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const resp = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: rawName,
            contact: rawPhone,
            city: rawCity,
            series: rawSeries,
            interests: selectedInterests,
            lang: currentLang,
          }),
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

        formFeedback.classList.remove('hidden');
        formFeedback.style.display = 'block';
        if (currentLang === 'en') {
          const guest = rawName || 'Valued Guest';
          formFeedback.textContent = `Thank you, ${guest}! Your live session inquiry has been sent directly to our team. A product specialist will contact you shortly to arrange your demonstration.`;
        } else {
          const guest = rawName || '贵宾';
          formFeedback.textContent = `尊贵的 ${guest}，您的预约留言已提交成功！我们的产品团队已收到邮件通知，将尽快与您联系安排 1 对 1 实机演示。`;
        }
        form.reset();
      } catch (_) {
        formFeedback.classList.remove('hidden');
        formFeedback.style.display = 'block';
        formFeedback.textContent = currentLang === 'en'
          ? 'Unable to submit right now. Please check your connection or email us directly at carter@dolphingo.ai.'
          : '当前网络提交异常，请稍后重试或直接发邮件联系 carter@dolphingo.ai。';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // =========================================================================
  // 9. FULL-SITE CHINESE / ENGLISH (中 / EN) BILINGUAL SWITCHER
  // =========================================================================
  const langBtns = document.querySelectorAll('[data-lang-switch]');
  const metaDescEl = document.querySelector('meta[name="description"]');

  function setLanguage(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

    langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langSwitch === currentLang);
    });

    const meta = PAGE_META[currentLang];
    document.title = meta.title;
    if (metaDescEl) metaDescEl.setAttribute('content', meta.desc);

    i18nTextNodes.forEach((el) => {
      el.textContent = currentLang === 'en' ? el.dataset.en : el.dataset.zh;
    });

    i18nHtmlNodes.forEach((el) => {
      el.innerHTML = currentLang === 'en' ? el.dataset.enHtml : el.dataset.zhHtml;
    });

    i18nPlaceholderNodes.forEach((el) => {
      el.setAttribute('placeholder', currentLang === 'en' ? el.dataset.enPlaceholder : el.dataset.zhPlaceholder);
    });

    i18nAriaNodes.forEach((el) => {
      el.setAttribute('aria-label', currentLang === 'en' ? el.dataset.enAria : el.dataset.zhAria);
    });

    i18nAltNodes.forEach((el) => {
      el.setAttribute('alt', currentLang === 'en' ? el.dataset.enAlt : el.dataset.zhAlt);
    });

    // Refresh all dynamic JS-driven views immediately
    selectSpot(selectedSpotIdx);
    updateAutoBtn();
    renderTissueInfo();
    renderRehabCase(currentRehabIdx);
    if (reducedMotion && drawTissueOnce) drawTissueOnce();
    if (window.ScrollTrigger) {
      requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }

    if (persist) {
      try { localStorage.setItem('masai_site_lang', currentLang); } catch (_) {}
      try {
        const url = new URL(window.location.href);
        if (currentLang === 'zh') url.searchParams.set('lang', 'zh');
        else url.searchParams.delete('lang');
        window.history.replaceState({}, '', url);
      } catch (_) {}
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.langSwitch, true);
    });
  });

  // Default initial language is English ('en'); switch to 'zh' only if ?lang=zh or explicitly saved
  let initialLang = 'en';
  try {
    const qp = new URLSearchParams(window.location.search).get('lang');
    const saved = localStorage.getItem('masai_site_lang');
    if (qp === 'zh' || qp === 'en') initialLang = qp;
    else if (saved === 'zh') initialLang = 'zh';
  } catch (_) {}
  setLanguage(initialLang, false);

  // =========================================================================
  // 10. HEADER ADAPTIVE DARK/LIGHT THEME + LENIS & GSAP CHOREOGRAPHY
  // =========================================================================
  const header = document.getElementById('site-header');
  const darkSections = document.querySelectorAll('.section-obsidian');
  window.addEventListener('scroll', () => {
    if (!header) return;
    let onDark = false;
    darkSections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= 72 && r.bottom >= 72) onDark = true;
    });
    header.classList.toggle('header-dark', onDark);
  }, { passive: true });

  if (!reducedMotion && window.Lenis && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const lenis = new window.Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });

    window.gsap.from('.hero-reveal-item', {
      y: 28,
      opacity: 0,
      duration: 0.82,
      stagger: 0.08,
      ease: 'power3.out',
    });

    document.querySelectorAll('.reveal-up').forEach((el) => {
      window.gsap.fromTo(
        el,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
          },
        }
      );
    });
  }
});
