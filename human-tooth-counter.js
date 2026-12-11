// Asset: human_tooth_counter | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Persona: Clinical Lab Pro
// Features: Anatomical horseshoe dental arch, dynamic tooth count, floating hero molar, digital counter console

export const meta = {
  id: 'human_tooth_counter',
  name: 'Human Tooth Counter',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_model', 'telemetry_counter', 'customizable_colorway'],
  sceneTags: ['dental', 'tooth', 'anatomy', 'counter', 'science', 'clinic', 'education', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the floating hero molar for floating educational callout or count badge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_mint',
      options: ['clinical_mint', 'dental_cobalt', 'warm_clinic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.68,
      max: 1.04,
      step: 0.04
    },
    toothCount: {
      type: 'number',
      group: 'structure',
      default: 16,
      min: 10,
      max: 16,
      step: 2
    },
    hasScannerRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Adult 32-Tooth Counter',
      values: { colorway: 'clinical_mint', accentColor: '', plinthWidth: 0.84, toothCount: 16, hasScannerRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pediatric 20-Tooth Compact',
      values: { colorway: 'warm_clinic', accentColor: '', plinthWidth: 0.68, toothCount: 10, hasScannerRing: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Lab Arch Counter',
      values: { colorway: 'dental_cobalt', accentColor: '', plinthWidth: 1.00, toothCount: 16, hasScannerRing: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Optical Scanner',
      values: { colorway: 'dental_cobalt', accentColor: '#00E5FF', plinthWidth: 0.88, toothCount: 14, hasScannerRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Arch Display',
      values: { colorway: 'clinical_mint', accentColor: '#3FB950', plinthWidth: 0.92, toothCount: 12, hasScannerRing: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dental_jaw_anatomy_model',
    'electric_toothbrush_showcase',
    'dental_mirror_probe_kit',
    'anatomical_molar_cross_section'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_mint', 'dental_cobalt', 'warm_clinic'], 'clinical_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.68, 1.04, 0.84);
  const rawToothCount = clampInt(options.toothCount, 10, 16, 16);
  const toothCount = Math.max(10, Math.min(16, Math.round(rawToothCount / 2) * 2));
  const hasScannerRing = options.hasScannerRing !== undefined ? Boolean(options.hasScannerRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, plinthWidth, toothCount, hasScannerRing, nightMode, scale: S });

  const PALETTES = {
    clinical_mint: { housing: '#EEF4F6', metal: '#B8C4D0', plinth: '#28323B', gum: '#E98D93', enamel: '#FAF7F0', btnPlus: '#3FB950', btnReset: '#E05A64', glow: '#00E5FF' },
    dental_cobalt: { housing: '#E4ECF5', metal: '#9EB3C8', plinth: '#222836', gum: '#E2848E', enamel: '#FCFBF7', btnPlus: '#2F6FD6', btnReset: '#FF8A5B', glow: '#00D4FF' },
    warm_clinic:   { housing: '#F4EFE6', metal: '#CBB692', plinth: '#332E2B', gum: '#EB9696', enamel: '#FFFDF6', btnPlus: '#49A078', btnReset: '#D95D5D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_mint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.032 * S;
  const plinthW = plinthWidth * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.62 * S;
  const trimH = 0.032 * S;
  const pillarH = 0.18 * S;
  const archY = footH + plinthH + trimH + pillarH;
  const archRx = Math.min(0.28 * S, plinthW * 0.34);
  const archRz = 0.22 * S;
  const archCenterZ = -0.02 * S;
  const coreY = archY + 0.25 * S;
  const consoleW = Math.min(0.50 * S, plinthW * 0.64);
  const consoleH = 0.115 * S;
  const consoleD = 0.058 * S;
  const displayW = consoleW * 0.62;
  const displayH = consoleH * 0.72;
  const rScannerRing = 0.195 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, trimH, pillarH,
    archY, archRx, archRz, archCenterZ, coreY,
    consoleW, consoleH, consoleD, displayW, displayH, rScannerRing
  });

  const matPlinth = makeMat('mat_counter_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_counter_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.40, metalness: 0.06, hdrClearcoat: 0.48
  });
  const matMetal = makeMat('mat_counter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGum = makeMat('mat_gum_gingiva', 'organic_skin', {
    color: pal.gum, roughness: 0.48, metalness: 0.02
  });
  const matEnamel = makeMat('mat_tooth_enamel', 'organic_skin', {
    color: pal.enamel, roughness: 0.22, metalness: 0.04, hdrClearcoat: 0.78
  });
  const matBtnPlus = makeMat('mat_btn_plus', 'cloth_accent', {
    color: pal.btnPlus, roughness: 0.36, metalness: 0.08
  });
  const matBtnReset = makeMat('mat_btn_reset', 'cloth_accent', {
    color: pal.btnReset, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_counter_plinth) matByName.mat_counter_plinth.color.set(p.plinth);
    if (matByName.mat_counter_housing) matByName.mat_counter_housing.color.set(p.housing);
    if (matByName.mat_counter_metal) matByName.mat_counter_metal.color.set(p.metal);
    if (matByName.mat_gum_gingiva) matByName.mat_gum_gingiva.color.set(p.gum);
    if (matByName.mat_tooth_enamel) matByName.mat_tooth_enamel.color.set(p.enamel);
    if (matByName.mat_btn_plus) matByName.mat_btn_plus.color.set(p.btnPlus);
    if (matByName.mat_btn_reset) matByName.mat_btn_reset.color.set(p.btnReset);
    if (matByName.mat_counter_glow) {
      matByName.mat_counter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_counter_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_counter_glow, gHex, 1.45);
    }
    if (matByName.mat_counter_display_decal) {
      setDayEmissive(matByName.mat_counter_display_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_counter_display_decal, gHex, 1.25);
    }
  });

  // 1. Clinical Plinth, Rubberized Feet & Stepped Top Collar
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.55);
  const plinth = markNamedPart(makeMesh('counter_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const trimGeo = makeRoundedBox(L.plinthW - 0.048 * S, L.trimH, L.plinthD - 0.048 * S, 0.014 * S, 2, 2.55);
  const plinthTrim = markNamedPart(makeMesh('counter_plinth_trim', trimGeo, matHousing));
  plinthTrim.position.set(0, L.footH + L.plinthH + L.trimH * 0.5 - 0.010 * S, 0);
  animGroup.add(plinthTrim);
  trimGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('counter_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.footH + L.plinthH + L.trimH - 0.012 * S, (L.plinthD - 0.048 * S) * 0.5 + 0.002 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 2. Front Digital Tooth Counter Console & Tactile Push-Buttons
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.014 * S, 2, 2.55));
  const consoleBezel = markNamedPart(makeMesh('counter_console_bezel', consoleGeo, matHousing));
  mountOnBounds(consoleBezel, plinth, '+z', 0.014 * S, [0, 0.006 * S, 0], animGroup);
  consoleGeo.dispose();

  const totalTeeth = toothCount * 2;
  const maxTotalTeeth = toothCount <= 10 ? 20 : 32;
  const dentitionLabel = toothCount <= 10 ? 'PRIMARY ARCH' : 'ADULT ARCH';
  const matDisplay = makeCanvasDecal('mat_counter_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#9BC6D8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(`TOOTH COUNT  ·  ${dentitionLabel}`, 28, 48, w - 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText(`${totalTeeth} / ${maxTotalTeeth}`, 28, 126, w * 0.62);
    const barX = w * 0.68;
    const barW = w * 0.25;
    for (let bi = 0; bi < 4; bi++) {
      const by = 66 + bi * 24;
      ctx2d.fillStyle = '#1D2D3D';
      ctx2d.fillRect(barX, by, barW, 14);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(barX, by, barW * (toothCount / 16), 14);
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, h - 30, (w - 56) * (toothCount / 16), 10);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const displayOffsetX = -L.consoleW * 0.14;
  mountSurfaceDecal('counter_display_face', consoleBezel, matDisplay, [L.displayW, L.displayH], {
    face: '+z',
    offsetUV: [displayOffsetX, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rBtn = 0.017 * S;
  const btnBezelGeo = new THREE.CylinderGeometry(rBtn * 1.24, rBtn * 1.32, 0.014 * S, 12);
  const btnCapGeo = new THREE.CylinderGeometry(rBtn, rBtn * 1.05, 0.016 * S, 12);
  const btnX = consoleBezel.position.x + L.consoleW * 0.34;
  const btnZ = consoleBezel.position.z + L.consoleD * 0.5;
  for (const [bName, byOff, bMat] of [['plus', 0.024 * S, matBtnPlus], ['reset', -0.024 * S, matBtnReset]]) {
    const bezel = makeMesh(`counter_btn_${bName}_bezel`, btnBezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(btnX, consoleBezel.position.y + byOff, btnZ + 0.003 * S);
    const cap = makeMesh(`counter_btn_${bName}_cap`, btnCapGeo, bMat);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(btnX, consoleBezel.position.y + byOff, btnZ + 0.010 * S);
    animGroup.add(bezel, cap);
  }
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  // 3. Rear Calibration Bay & Spec Plate (Back-3/4 Detail)
  const rearBayGeo = makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.62, 0.04 * S, 0.024 * S, 0.024 * S, 0.006 * S);
  const rearBay = makeMesh('counter_rear_bay', rearBayGeo, matMetal);
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, plinth.position.y, -L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearPortGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const rearPort = makeMesh('counter_rear_port', rearPortGeo, matPlinth);
  rearPort.position.set(-0.08 * S, plinth.position.y, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearPort);
  rearPortGeo.dispose();

  const rearLedGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const rearLed = makeMesh('counter_rear_status_led', rearLedGeo, matGlow, false);
  rearLed.position.set(0.09 * S, plinth.position.y, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  // 4. Anatomical Horseshoe Dental Arch Tray & Twin Support Pillars
  const evalArchPoint = (u) => {
    const ang = u * Math.PI * 0.65;
    const x = L.archRx * Math.sin(ang);
    const z = L.archCenterZ + L.archRz * Math.cos(ang) - 0.035 * S * u * u;
    const dx = L.archRx * Math.PI * 0.65 * Math.cos(ang);
    const dz = -L.archRz * Math.PI * 0.65 * Math.sin(ang) - 0.070 * S * u;
    const yaw = Math.atan2(-dz, dx);
    return { x, z, yaw };
  };

  const archPoints = [];
  const trayPoints = [];
  const samples = 24;
  for (let i = 0; i <= samples; i++) {
    const u = -1 + (2 * i) / samples;
    const pt = evalArchPoint(u);
    archPoints.push([pt.x, L.archY + 0.016 * S, pt.z]);
    trayPoints.push([pt.x, L.archY - 0.012 * S, pt.z]);
  }

  const trayGeo = makeTaperedTube(trayPoints, 0.044 * S, 24, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
  });
  const archTray = markNamedPart(makeMesh('arch_tray_base', trayGeo, matMetal));
  animGroup.add(archTray);
  trayGeo.dispose();

  const gumGeo = makeTaperedTube(archPoints, 0.036 * S, 24, 10, {
    profile: 'round', aspect: 0.88, normalHint: [0, 1, 0], capEnds: true
  });
  const archGum = markNamedPart(makeMesh('arch_gingiva_band', gumGeo, matGum));
  animGroup.add(archGum);
  gumGeo.dispose();

  const rPillar = 0.032 * S;
  const pillarGeo = makeRoundedBox(rPillar * 2, L.pillarH + 0.036 * S, rPillar * 2, 0.010 * S, 2, 2.4);
  const collarGeo = makeRoundedBox(rPillar * 2.8, 0.026 * S, rPillar * 2.8, 0.008 * S, 2, 2.4);
  for (const [sideTag, uAnchor] of [['l', 0.72], ['r', -0.72]]) {
    const anchor = evalArchPoint(uAnchor);
    const pillar = makeMesh(`counter_pillar_${sideTag}`, pillarGeo, matMetal);
    pillar.position.set(anchor.x, L.footH + L.plinthH + L.trimH + L.pillarH * 0.5 - 0.012 * S, anchor.z);
    const collarBot = makeMesh(`counter_collar_bot_${sideTag}`, collarGeo, matHousing);
    collarBot.position.set(anchor.x, L.footH + L.plinthH + L.trimH - 0.002 * S, anchor.z);
    const collarTop = makeMesh(`counter_collar_top_${sideTag}`, collarGeo, matHousing);
    collarTop.position.set(anchor.x, L.archY - 0.026 * S, anchor.z);
    animGroup.add(pillar, collarBot, collarTop);
  }
  pillarGeo.dispose();
  collarGeo.dispose();

  // 5. Individual Sculpted Human Teeth Along the Dental Arch (Incisors -> Canines -> Premolars/Molars)
  const incisorGeo = makeRoundedBox(0.032 * S, 0.056 * S, 0.020 * S, 0.007 * S, 1, 2.35, 1.08);
  const canineGeo = makeRoundedBox(0.031 * S, 0.062 * S, 0.025 * S, 0.008 * S, 1, 2.25, 0.85);
  const molarGeo = makeRoundedBox(0.040 * S, 0.052 * S, 0.036 * S, 0.010 * S, 1, 2.35, 1.04);
  const pipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (let ti = 0; ti < toothCount; ti++) {
    const u = -0.88 + (1.76 * ti) / (toothCount - 1);
    const absU = Math.abs(u);
    const pt = evalArchPoint(u);
    const geo = absU < 0.28 ? incisorGeo : (absU < 0.48 ? canineGeo : molarGeo);
    const toothH = absU < 0.28 ? 0.056 * S : (absU < 0.48 ? 0.062 * S : 0.052 * S);
    const toothMesh = makeMesh(`arch_tooth_${ti + 1}`, geo, matEnamel);
    toothMesh.position.set(pt.x, L.archY + 0.022 * S + toothH * 0.42, pt.z);
    toothMesh.rotation.y = pt.yaw;
    animGroup.add(toothMesh);

    if (ti % 3 === 0) {
      const pip = makeMesh(`arch_led_pip_${ti + 1}`, pipGeo, matGlow, false);
      pip.position.set(pt.x + Math.sin(pt.yaw) * 0.040 * S, L.archY - 0.012 * S, pt.z + Math.cos(pt.yaw) * 0.040 * S);
      animGroup.add(pip);
    }
  }
  incisorGeo.dispose();
  canineGeo.dispose();
  molarGeo.dispose();
  pipGeo.dispose();

  // 6. Floating Oversized Sculpted Human Molar Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.archCenterZ], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
  }));

  const crownGeo = makeRoundedBox(0.155 * S, 0.115 * S, 0.140 * S, 0.036 * S, 3, 2.35, 1.12);
  const heroCrown = markNamedPart(makeMesh('hero_molar_crown', crownGeo, matEnamel));
  heroCrown.position.set(0, 0.028 * S, 0);
  heroCrown.userData.allowFloat = true;
  corePivot.add(heroCrown);
  crownGeo.dispose();

  const cuspGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.0, seed: 11 });
  for (const [ci, cx, cz] of [[1, -0.036, 0.032], [2, 0.036, 0.032], [3, -0.036, -0.032], [4, 0.036, -0.032]]) {
    const cusp = makeMesh(`hero_molar_cusp_${ci}`, cuspGeo, matEnamel);
    cusp.position.set(cx * S, 0.082 * S, cz * S);
    cusp.userData.allowFloat = true;
    corePivot.add(cusp);
  }
  cuspGeo.dispose();

  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    const rootPts = [
      [sx * 0.038 * S, -0.012 * S, 0],
      [sx * 0.048 * S, -0.068 * S, -0.006 * S],
      [sx * 0.036 * S, -0.118 * S, -0.010 * S]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.034 * S, 0.024 * S, 0.011 * S], 10, 10, { capEnds: true });
    const rootMesh = makeMesh(`hero_molar_root_${rTag}`, rootGeo, matEnamel);
    rootMesh.userData.allowFloat = true;
    corePivot.add(rootMesh);
    rootGeo.dispose();
  }

  // 7. Optional Orbiting Optical Dental Scanner Ring (Structure Knob)
  if (hasScannerRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, L.archCenterZ], {
      role: 'vfx_spinner',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringGeo = new THREE.TorusGeometry(L.rScannerRing, 0.014 * S, 8, 28);
    const ringMesh = makeMesh('scanner_ring_band', ringGeo, matMetal);
    ringMesh.rotation.set(Math.PI * 0.5 + 0.24, 0, 0.16);
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const sensorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, 2.4));
    const lensGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI) * 0.5;
      const sx = Math.cos(ang) * L.rScannerRing;
      const sz = Math.sin(ang) * L.rScannerRing;
      const sy = -Math.sin(ang) * L.rScannerRing * Math.sin(0.24) + Math.cos(ang) * L.rScannerRing * Math.sin(0.16);
      const sensor = makeMesh(`scanner_sensor_${si + 1}`, sensorGeo, matHousing);
      sensor.position.set(sx, sy, sz);
      sensor.userData.allowFloat = true;
      const lens = makeMesh(`scanner_lens_${si + 1}`, lensGeo, si % 2 === 0 ? matGlow : matGlass, false);
      lens.position.set(sx * 0.90, sy, sz * 0.90);
      lens.userData.allowFloat = true;
      ringPivot.add(sensor, lens);
    }
    sensorGeo.dispose();
    lensGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.coreY + 0.24 * S, L.archCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_tooth_counter_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}