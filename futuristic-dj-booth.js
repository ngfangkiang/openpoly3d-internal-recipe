// Asset: futuristic_dj_booth | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Futuristic stage DJ console with recessed 512px LED equalizer, twin spinning platters, 4-channel mixer, sliding vinyl rack, and optional speaker towers.
// Ergonomic 0.84m deck height with full 4-view detail, localized day/night emissives, and zeroed rest pose.

export const meta = {
  id: 'futuristic_dj_booth',
  name: 'Futuristic DJ Booth',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'music_console', 'customizable_colorway'],
  sceneTags: ['dj', 'booth', 'music', 'stage', 'futuristic', 'cyberpunk', 'turntable', 'console'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of DJ mixer deck at 0.84m ergonomic height for laptops or small props',
    interior_socket: 'Inside sliding rear vinyl and gear drawer for records or accessories',
    top_stack: 'Top ledge of front visualizer shroud for stage strobes or compact props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyber',
      options: ['neon_cyber', 'arctic_studio', 'solar_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.45,
      max: 2.20,
      step: 0.15
    },
    hasSpeakerTowers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Cyber Stage',
      values: { colorway: 'neon_cyber', accentColor: '', widthSpan: 1.80, hasSpeakerTowers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'arctic_studio', accentColor: '', widthSpan: 1.45, hasSpeakerTowers: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Festival Rig',
      values: { colorway: 'solar_festival', accentColor: '', widthSpan: 2.20, hasSpeakerTowers: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Midnight Rave Mode',
      values: { colorway: 'neon_cyber', accentColor: '#FF3B6B', widthSpan: 1.90, hasSpeakerTowers: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist White Booth',
      values: { colorway: 'arctic_studio', accentColor: '#00E5FF', widthSpan: 1.65, hasSpeakerTowers: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_truss_light_rig',
    'futuristic_subwoofer_stack',
    'neon_synthesizer_stand',
    'wireless_dj_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyber', 'arctic_studio', 'solar_festival'], 'neon_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.45, 2.20, 1.80);
  const hasSpeakerTowers = options.hasSpeakerTowers !== undefined ? Boolean(options.hasSpeakerTowers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasSpeakerTowers, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);

  const PALETTES = {
    neon_cyber:     { shell: '#2B313D', trim: '#1B1F27', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', glow2: '#FF3B6B', glass: '#8FD3F4' },
    arctic_studio:  { shell: '#E4EAF2', trim: '#38414F', metal: '#C6D1DC', brass: '#D9A74A', glow: '#00E5FF', glow2: '#2F6FD6', glass: '#AEE4FA' },
    solar_festival: { shell: '#36323B', trim: '#231F26', metal: '#C4B7A6', brass: '#E8A838', glow: '#FF9E2C', glow2: '#FF3B6B', glass: '#FFE0B2' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boothW = widthSpan * S;
  const boothD = 0.78 * S;
  const footH = 0.045 * S;
  const plinthH = 0.075 * S;
  const deckY = 0.84 * S;
  const topThick = 0.056 * S;
  const bodyH = deckY - footH - plinthH - topThick;
  const shroudH = 0.20 * S;
  const shroudTopY = deckY + shroudH;
  const bayW = boothW * 0.72;
  const bayH = bodyH * 0.66;
  const bayD = 0.065 * S;
  const drawerW = Math.min(boothW * 0.42, 0.76 * S);
  const drawerH = 0.24 * S;
  const drawerD = 0.46 * S;
  const drawerStroke = 0.34 * S;
  const rPlatter = 0.165 * S;
  const platterX = Math.min(boothW * 0.31, 0.56 * S);
  const towerW = 0.36 * S;
  const towerH = 1.24 * S;
  const towerD = 0.42 * S;
  const towerX = boothW * 0.5 + towerW * 0.5 + 0.08 * S;

  const L = strictLayout({
    S, boothW, boothD, footH, plinthH, deckY, topThick, bodyH,
    shroudH, shroudTopY, bayW, bayH, bayD,
    drawerW, drawerH, drawerD, drawerStroke,
    rPlatter, platterX, towerW, towerH, towerD, towerX,
    hasSpeakerTowers: hasSpeakerTowers ? 1 : 0
  });

  const matShell = makeMat('mat_dj_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_dj_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_dj_rubber', 'secondary_trim', {
    color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_dj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_dj_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVinyl = makeMat('mat_dj_vinyl', 'primary_surface', {
    color: '#17191F', roughness: 0.16, metalness: 0.14
  });
  const matGlass = makeMat('mat_dj_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_dj_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlowSec = makeMat('mat_dj_glow_sec', 'emissive_core', {
    color: pal.glow2, roughness: 0.16, metalness: 0.06,
    emissive: pal.glow2, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.glow2, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.glow2, nightEmissiveIntensity: 1.25
  });

  const matEqDecal = makeCanvasDecal('mat_dj_eq_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const bars = 24;
    const padX = 28;
    const barW = (w - padX * 2) / bars;
    const heights = [0.22, 0.38, 0.55, 0.72, 0.64, 0.86, 0.94, 0.78, 0.60, 0.45, 0.68, 0.88, 0.92, 0.74, 0.58, 0.80, 0.95, 0.72, 0.54, 0.66, 0.48, 0.36, 0.28, 0.18];
    for (let i = 0; i < bars; i++) {
      const bh = (h - 76) * heights[i % heights.length];
      const bx = padX + i * barW + 3;
      const by = h - 26 - bh;
      const grad = ctx2d.createLinearGradient(0, h - 26, 0, 48);
      grad.addColorStop(0, glowHex);
      grad.addColorStop(0.65, '#6C5CE7');
      grad.addColorStop(1, pal.glow2);
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(bx, by, barW - 6, bh);
    }
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYNTHWAVE // STAGE MK-IV', w * 0.5, 38, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMixerDecal = makeCanvasDecal('mat_dj_mixer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('128.0 BPM', 22, 48, w * 0.55);
    ctx2d.fillStyle = pal.glow2;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SYNC ON', w - 22, 46, w * 0.35);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let x = 20; x < w - 20; x += 6) {
      const y = h * 0.62 + Math.sin(x * 0.09) * 26 * Math.sin((x / w) * Math.PI);
      if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.glow2;
    ctx2d.beginPath();
    for (let x = 20; x < w - 20; x += 6) {
      const y = h * 0.78 + Math.cos(x * 0.11) * 18 * Math.sin((x / w) * Math.PI);
      if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
  }, {
    width: 256, height: 192, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matVinylLabel = makeCanvasDecal('mat_dj_vinyl_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.glow2;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#17191F';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.05, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dj_shell) matByName.mat_dj_shell.color.set(p.shell);
    if (matByName.mat_dj_trim) matByName.mat_dj_trim.color.set(p.trim);
    if (matByName.mat_dj_metal) matByName.mat_dj_metal.color.set(p.metal);
    if (matByName.mat_dj_brass) matByName.mat_dj_brass.color.set(p.brass);
    if (matByName.mat_dj_glass) matByName.mat_dj_glass.color.set(p.glass);
    if (matByName.mat_dj_glow) {
      matByName.mat_dj_glow.color.set(g);
      setDayEmissive(matByName.mat_dj_glow, g, 0.36);
      setNightEmissive(matByName.mat_dj_glow, g, 1.55);
    }
    if (matByName.mat_dj_glow_sec) {
      matByName.mat_dj_glow_sec.color.set(p.glow2);
      setDayEmissive(matByName.mat_dj_glow_sec, p.glow2, 0.24);
      setNightEmissive(matByName.mat_dj_glow_sec, p.glow2, 1.25);
    }
    if (matByName.mat_dj_eq_screen) {
      setDayEmissive(matByName.mat_dj_eq_screen, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_dj_eq_screen, '#FFFFFF', 1.15);
    }
    if (matByName.mat_dj_mixer_screen) {
      setDayEmissive(matByName.mat_dj_mixer_screen, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_dj_mixer_screen, '#FFFFFF', 0.95);
    }
  });

  // 1. Acoustic isolation feet & stepped chamfered plinth
  const rFoot = 0.048 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.04, L.footH * 0.45], [rFoot * 0.78, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`booth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boothW * 0.42), 0, sz * (L.boothD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'booth_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boothW * 0.92, L.plinthH, L.boothD * 0.88, 0.016 * S, 2, smooth)),
    matTrim
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const underGlowFront = makeMesh('booth_plinth_glow_front', makeRoundedBox(L.boothW * 0.76, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
  underGlowFront.position.set(0, L.footH + L.plinthH * 0.46, L.boothD * 0.44 + 0.004 * S);
  animGroup.add(underGlowFront);

  // 2. Main sculpted console hull & aerodynamic cheek fairings
  const bodyCenterY = L.footH + L.plinthH + L.bodyH * 0.5;
  const bodyMesh = markNamedPart(makeMesh(
    'booth_main_chassis',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boothW * 0.90, L.bodyH, L.boothD * 0.84, 0.024 * S, { segments: 2, smoothness: smooth, taper: 1.07 })),
    matShell
  ));
  bodyMesh.position.set(0, bodyCenterY, 0);
  animGroup.add(bodyMesh);

  const cheekPts = [
    [-L.boothD * 0.42, -L.bodyH * 0.48],
    [L.boothD * 0.42, -L.bodyH * 0.48],
    [L.boothD * 0.48, L.bodyH * 0.48],
    [-L.boothD * 0.46, L.bodyH * 0.48]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }));
  const cheekStripGeo = makeRoundedBox(0.014 * S, L.bodyH * 0.74, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`booth_cheek_${tag}`, cheekGeo, matTrim));
    cheek.position.set(sgn * (L.boothW * 0.47), bodyCenterY, 0);
    animGroup.add(cheek);

    const strip = makeMesh(`booth_side_neon_${tag}`, cheekStripGeo, matGlow, false);
    strip.position.set(sgn * (L.boothW * 0.47 + 0.032 * S), bodyCenterY, L.boothD * 0.36);
    strip.rotation.x = 0.09;
    animGroup.add(strip);
  }
  cheekGeo.dispose(); cheekStripGeo.dispose();

  // 3. Front audience facade (+Z): recessed LED visualizer bay + 512px screen + FrontSide glass
  const frontBayZ = L.boothD * 0.44 + 0.012 * S;
  const frontBay = markNamedPart(makeMesh(
    'booth_front_led_bay',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.032 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' })),
    matTrim
  ));
  frontBay.position.set(0, bodyCenterY + 0.02 * S, frontBayZ);
  animGroup.add(frontBay);

  const screenPlate = makeMesh('booth_eq_backing', makeRoundedBox(L.bayW - 0.074 * S, L.bayH - 0.074 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTrim, false);
  screenPlate.position.set(0, bodyCenterY + 0.02 * S, frontBayZ - 0.006 * S);
  animGroup.add(screenPlate);
  mountSurfaceDecal('booth_eq_decal', screenPlate, matEqDecal, [L.bayW - 0.082 * S, L.bayH - 0.082 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const frontGlass = makeMesh('booth_front_glass', makeRoundedBox(L.bayW - 0.068 * S, L.bayH - 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.2), matGlass, false);
  frontGlass.position.set(0, bodyCenterY + 0.02 * S, frontBayZ + 0.018 * S);
  animGroup.add(frontGlass);

  const louverGeo = makeRoundedBox(L.boothW * 0.075, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (let i = 0; i < 4; i++) {
      const lv = makeMesh(`booth_front_louver_${tag}_${i + 1}`, louverGeo, matMetal);
      lv.position.set(sgn * (L.bayW * 0.5 + 0.055 * S), bodyCenterY - 0.08 * S + i * 0.058 * S, frontBayZ - 0.004 * S);
      animGroup.add(lv);
    }
  }
  louverGeo.dispose();

  // 4. Ergonomic 0.84m DJ deck tabletop + angled front shroud lip
  const deckMesh = markNamedPart(makeMesh(
    'booth_deck_top',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.topThick, L.boothD, 0.018 * S, 2, smooth)),
    matShell
  ));
  deckMesh.position.set(0, L.deckY - L.topThick * 0.5, 0);
  animGroup.add(deckMesh);

  const deckMat = makeMesh('booth_deck_rubber_mat', makeRoundedBox(L.boothW * 0.88, 0.008 * S, L.boothD * 0.72, 0.004 * S, 1, 2.5), matRubber);
  deckMat.position.set(0, L.deckY + 0.004 * S, -0.04 * S);
  animGroup.add(deckMat);

  const shroudMesh = markNamedPart(makeMesh(
    'booth_front_shroud',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boothW * 0.96, L.shroudH, 0.075 * S, 0.016 * S, 2, smooth)),
    matShell
  ));
  shroudMesh.position.set(0, L.deckY + L.shroudH * 0.5 - 0.012 * S, L.boothD * 0.5 - 0.045 * S);
  shroudMesh.rotation.x = -0.14;
  animGroup.add(shroudMesh);

  const shroudNeon = makeMesh('booth_shroud_neon_bar', makeRoundedBox(L.boothW * 0.86, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
  shroudNeon.position.set(0, L.shroudTopY - 0.022 * S, L.boothD * 0.5 - 0.022 * S);
  animGroup.add(shroudNeon);

  // 5. Rear operator bay (-Z): recessed cavity + sliding vinyl rack drawer + XLR patch & vents
  const rearBay = markNamedPart(makeMesh(
    'booth_rear_service_bay',
    makeRecessedPanel(L.drawerW + 0.08 * S, L.drawerH + 0.06 * S, 0.055 * S, 0.026 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }),
    matTrim
  ));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, bodyCenterY + 0.04 * S, -L.boothD * 0.42 - 0.010 * S);
  animGroup.add(rearBay);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, bodyCenterY + 0.04 * S, -L.boothD * 0.42], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'booth_vinyl_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
    matTrim
  ));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'booth_vinyl_drawer_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
    matShell
  );
  drawerFace.position.set(0, 0, -0.008 * S);
  const drawerHandle = makeMesh('booth_vinyl_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matMetal);
  drawerHandle.position.set(0, 0.03 * S, -0.028 * S);
  drawerOff.add(drawerBox, drawerFace, drawerHandle);

  const sleeveGeo = makeRoundedBox(L.drawerW * 0.22, L.drawerH * 0.76, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const sleeve = makeMesh(`booth_vinyl_sleeve_${i + 1}`, sleeveGeo, i === 1 ? matGlowSec : matMetal);
    sleeve.position.set((-0.14 + i * 0.14) * S, 0.01 * S, L.drawerD * (0.34 + i * 0.16));
    sleeve.rotation.x = 0.14;
    drawerOff.add(sleeve);
  }
  sleeveGeo.dispose();

  const patchPanel = makeMesh('booth_rear_patch_panel', makeRoundedBox(0.24 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.4), matMetal);
  patchPanel.position.set(L.boothW * 0.33, bodyCenterY + 0.06 * S, -L.boothD * 0.43);
  animGroup.add(patchPanel);
  const jackGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.026 * S, 8);
  for (let j = 0; j < 3; j++) {
    const jack = makeMesh(`booth_rear_xlr_${j + 1}`, jackGeo, matBrass);
    jack.rotation.x = Math.PI / 2;
    jack.position.set(L.boothW * 0.33 + (-0.06 + j * 0.06) * S, bodyCenterY + 0.06 * S, -L.boothD * 0.44);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const rearVent = makeMesh('booth_rear_vent_panel', makeRecessedPanel(0.24 * S, 0.16 * S, 0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }), matTrim);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(-L.boothW * 0.33, bodyCenterY + 0.06 * S, -L.boothD * 0.43);
  animGroup.add(rearVent);

  // 6. Twin spinning turntables (platter_l_pivot / platter_r_pivot) + tonearms
  const deckBaseH = 0.042 * S;
  const deckBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlatter * 2.38, deckBaseH, L.rPlatter * 2.24, 0.012 * S, 2, 2.5));
  const platterGeo = makeLatheProfile([
    [0, 0], [L.rPlatter, 0], [L.rPlatter * 0.96, 0.024 * S], [0, 0.024 * S]
  ], 24);
  const vinylGeo = makeLatheProfile([
    [0, 0], [L.rPlatter * 0.91, 0], [L.rPlatter * 0.91, 0.007 * S], [0, 0.007 * S]
  ], 24);
  const spindleGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.006 * S, 0.022 * S], [0, 0.024 * S]
  ], 8);
  const gimbalGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.platterX;
    const pz = -0.05 * S;
    const baseY = L.deckY + deckBaseH * 0.5 + 0.004 * S;

    const ttBase = markNamedPart(makeMesh(`turntable_base_${tag}`, deckBaseGeo, matTrim));
    ttBase.position.set(px, baseY, pz);
    animGroup.add(ttBase);

    const platterPivot = markNamedPart(mountPivotAtLocal(`platter_${tag}_pivot`, animGroup, [px, L.deckY + deckBaseH + 0.004 * S, pz], {
      role: 'rotor_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
    }));

    const platter = makeMesh(`turntable_platter_${tag}`, platterGeo, matMetal);
    const vinyl = makeMesh(`turntable_vinyl_${tag}`, vinylGeo, matVinyl);
    vinyl.position.set(0, 0.024 * S, 0);
    const spindle = makeMesh(`turntable_spindle_${tag}`, spindleGeo, matBrass);
    spindle.position.set(0, 0.028 * S, 0);
    const strobeRing = makeMesh(`turntable_strobe_${tag}`, new THREE.TorusGeometry(L.rPlatter * 0.97, 0.006 * S, 8, 24), matGlow, false);
    strobeRing.rotation.x = Math.PI / 2;
    strobeRing.position.set(0, 0.016 * S, 0);
    platterPivot.add(platter, vinyl, spindle, strobeRing);

    mountSurfaceDecal(`turntable_label_${tag}`, vinyl, matVinylLabel, [L.rPlatter * 0.62, L.rPlatter * 0.62], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: platterPivot
    });

    const gx = px + sgn * (L.rPlatter * 0.96);
    const gz = pz + L.rPlatter * 0.72;
    const gimbal = makeMesh(`turntable_gimbal_${tag}`, gimbalGeo, matBrass);
    gimbal.position.set(gx, L.deckY + deckBaseH + 0.004 * S, gz);
    animGroup.add(gimbal);

    const armPts = [
      [gx, L.deckY + deckBaseH + 0.036 * S, gz],
      [gx - sgn * 0.018 * S, L.deckY + deckBaseH + 0.040 * S, gz - L.rPlatter * 0.55],
      [px + sgn * L.rPlatter * 0.64, L.deckY + deckBaseH + 0.036 * S, pz - L.rPlatter * 0.25]
    ];
    const tonearm = makeMesh(`turntable_tonearm_${tag}`, makeTaperedTube(armPts, [0.007 * S, 0.006 * S, 0.005 * S], 10, 6), matMetal);
    animGroup.add(tonearm);

    const cuePad = makeMesh(`turntable_cue_${tag}`, makeRoundedBox(0.038 * S, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.4), matGlowSec, false);
    cuePad.position.set(px - sgn * L.rPlatter * 0.92, L.deckY + deckBaseH + 0.009 * S, pz - L.rPlatter * 0.78);
    animGroup.add(cuePad);
  }
  deckBaseGeo.dispose(); platterGeo.dispose(); vinylGeo.dispose(); spindleGeo.dispose(); gimbalGeo.dispose();

  // 7. Center 4-channel DJ mixer + 512px telemetry screen + faders + rotary knobs
  const mixerW = Math.max(0.36 * S, L.platterX * 2 - L.rPlatter * 2.52);
  const mixerH = 0.058 * S;
  const mixerD = 0.38 * S;
  const mixerMesh = markNamedPart(makeMesh(
    'dj_center_mixer',
    bakeConvexEdgeHighlight(makeRoundedBox(mixerW, mixerH, mixerD, 0.012 * S, 2, 2.5)),
    matTrim
  ));
  mixerMesh.position.set(0, L.deckY + mixerH * 0.5 + 0.004 * S, -0.05 * S);
  animGroup.add(mixerMesh);

  mountSurfaceDecal('dj_mixer_telemetry', mixerMesh, matMixerDecal, [mixerW * 0.78, mixerD * 0.34], {
    face: '+y', offsetUV: [0, -mixerD * 0.26], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.4));
  const faderOffsets = [-0.02, 0.03, -0.01, 0.025];
  for (let i = 0; i < 4; i++) {
    const fx = (-0.33 + i * 0.22) * mixerW;
    const cap = makeMesh(`mixer_fader_${i + 1}`, faderCapGeo, i % 2 === 0 ? matMetal : matBrass);
    cap.position.set(fx, L.deckY + mixerH + 0.011 * S, -0.10 * S + faderOffsets[i] * S);
    animGroup.add(cap);
  }
  const crossfader = makeMesh('mixer_crossfader', faderCapGeo, matGlow, false);
  crossfader.rotation.y = Math.PI / 2;
  crossfader.position.set(0.015 * S, L.deckY + mixerH + 0.011 * S, -0.195 * S);
  animGroup.add(crossfader);
  faderCapGeo.dispose();

  const rKnob = 0.013 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.85, 0.018 * S], [0, 0.018 * S]], 8);
  for (let c = 0; c < 4; c++) {
    const kx = (-0.33 + c * 0.22) * mixerW;
    for (let r = 0; r < 2; r++) {
      const kn = makeMesh(`mixer_eq_knob_${c + 1}_${r + 1}`, knobGeo, r === 0 ? matBrass : matMetal);
      kn.position.set(kx, L.deckY + mixerH + 0.004 * S, -0.025 * S + r * 0.042 * S);
      animGroup.add(kn);
    }
  }
  knobGeo.dispose();

  // 8. Asymmetric hero accents: cue tablet riser (+X) & DJ studio headphones (-X)
  const standX = L.boothW * 0.39;
  const standZ = 0.22 * S;
  const standBase = makeMesh('dj_monitor_stand_base', makeRoundedBox(0.14 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.4), matMetal);
  standBase.position.set(standX, L.deckY + 0.010 * S, standZ);
  animGroup.add(standBase);
  makeStrutBetween('dj_monitor_stand_neck', [standX, L.deckY + 0.016 * S, standZ], [standX - 0.03 * S, L.deckY + 0.24 * S, standZ - 0.02 * S], 0.012 * S, matMetal, { parent: animGroup });
  const cueScreen = markNamedPart(makeMesh('dj_cue_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.17 * S, 0.018 * S, 0.008 * S, 2, 2.5)), matTrim));
  cueScreen.position.set(standX - 0.04 * S, L.deckY + 0.26 * S, standZ - 0.03 * S);
  cueScreen.rotation.set(0.28, -0.35, 0);
  animGroup.add(cueScreen);
  const cueGlow = makeMesh('dj_cue_tablet_face', makeRoundedBox(0.23 * S, 0.14 * S, 0.006 * S, 0.003 * S, 1, 2.2), matGlow, false);
  cueGlow.position.set(0, 0, -0.009 * S);
  cueScreen.add(cueGlow);

  const hpX = -L.boothW * 0.41;
  const hpZ = 0.18 * S;
  const rCup = 0.048 * S;
  const cupGeo = makeLatheProfile([[0, 0], [rCup, 0], [rCup * 0.92, 0.036 * S], [0, 0.038 * S]], 12);
  const cupL = makeMesh('dj_headphone_cup_l', cupGeo, matTrim);
  cupL.position.set(hpX - 0.055 * S, L.deckY + 0.006 * S, hpZ);
  const cupR = makeMesh('dj_headphone_cup_r', cupGeo, matTrim);
  cupR.position.set(hpX + 0.055 * S, L.deckY + 0.006 * S, hpZ + 0.02 * S);
  const bandPts = [
    [hpX - 0.055 * S, L.deckY + 0.026 * S, hpZ],
    [hpX - 0.04 * S, L.deckY + 0.030 * S, hpZ + 0.11 * S],
    [hpX + 0.04 * S, L.deckY + 0.030 * S, hpZ + 0.12 * S],
    [hpX + 0.055 * S, L.deckY + 0.026 * S, hpZ + 0.02 * S]
  ];
  const hpBand = makeMesh('dj_headphone_band', makeTaperedTube(bandPts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.8 }), matBrass);
  animGroup.add(cupL, cupR, hpBand);
  cupGeo.dispose();

  // 9. Optional flanking futuristic monitor speaker towers
  if (hasSpeakerTowers) {
    const rWoofer = 0.115 * S;
    const rTweeter = 0.062 * S;
    const towerCabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.022 * S, { segments: 2, smoothness: smooth, taper: 0.92 }));
    const wooferGeo = makeLatheProfile([[0, 0], [rWoofer * 0.35, 0.018 * S], [rWoofer * 0.88, 0.004 * S], [rWoofer, 0.022 * S], [rWoofer, 0], [0, 0]], 16);
    const tweeterGeo = makeLatheProfile([[0, 0], [rTweeter * 0.40, 0.014 * S], [rTweeter * 0.86, 0.004 * S], [rTweeter, 0.018 * S], [rTweeter, 0], [0, 0]], 14);
    const wooferRingGeo = new THREE.TorusGeometry(rWoofer * 0.98, 0.009 * S, 8, 20);
    const portGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.028 * S, 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const tx = sgn * L.towerX;
      const tz = 0.04 * S;

      const tower = markNamedPart(makeMesh(`speaker_tower_${tag}`, towerCabGeo, matShell));
      tower.position.set(tx, L.towerH * 0.5, tz);
      animGroup.add(tower);

      const frontZ = tz + L.towerD * 0.5 + 0.002 * S;
      const wLow = makeMesh(`speaker_woofer_low_${tag}`, wooferGeo, matRubber);
      wLow.rotation.x = Math.PI / 2;
      wLow.position.set(tx, L.towerH * 0.30, frontZ);
      const wMid = makeMesh(`speaker_woofer_mid_${tag}`, wooferGeo, matRubber);
      wMid.rotation.x = Math.PI / 2;
      wMid.position.set(tx, L.towerH * 0.58, frontZ);
      const tw = makeMesh(`speaker_tweeter_${tag}`, tweeterGeo, matMetal);
      tw.rotation.x = Math.PI / 2;
      tw.position.set(tx, L.towerH * 0.82, frontZ - 0.004 * S);

      const ringLow = makeMesh(`speaker_glow_ring_${tag}`, wooferRingGeo, matGlow, false);
      ringLow.position.set(tx, L.towerH * 0.30, frontZ + 0.016 * S);
      const ringMid = makeMesh(`speaker_glow_ring_mid_${tag}`, wooferRingGeo, matGlowSec, false);
      ringMid.position.set(tx, L.towerH * 0.58, frontZ + 0.016 * S);

      const rearPort = makeMesh(`speaker_rear_port_${tag}`, portGeo, matTrim);
      rearPort.rotation.x = Math.PI / 2;
      rearPort.position.set(tx, L.towerH * 0.24, tz - L.towerD * 0.5 - 0.004 * S);

      animGroup.add(wLow, wMid, tw, ringLow, ringMid, rearPort);

      // Solid floor stabilizer bridge connecting speaker tower to console plinth
      makeStrutBetween(
        `speaker_bridge_low_${tag}`,
        [sgn * (L.boothW * 0.44), L.footH + L.plinthH * 0.5, tz],
        [tx - sgn * (L.towerW * 0.42), L.footH + L.plinthH * 0.5, tz],
        0.024 * S,
        matMetal,
        { parent: animGroup, embed: 0.025 * S }
      );
      makeStrutBetween(
        `speaker_bridge_high_${tag}`,
        [sgn * (L.boothW * 0.46), L.deckY - 0.06 * S, tz],
        [tx - sgn * (L.towerW * 0.42), L.deckY - 0.06 * S, tz],
        0.016 * S,
        matMetal,
        { parent: animGroup, embed: 0.025 * S }
      );
    }
    towerCabGeo.dispose(); wooferGeo.dispose(); tweeterGeo.dispose(); wooferRingGeo.dispose(); portGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.shroudTopY, L.boothD * 0.5 - 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dj_booth_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}