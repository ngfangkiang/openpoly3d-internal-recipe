// Asset: reel_to_reel_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright studio reel-to-reel tape deck with spinning NAB reels, hinged acrylic dust hood, backlit VU meters, and optional studio rack & mic.

export const meta = {
  id: 'reel_to_reel_recorder',
  name: 'Reel-to-Reel Tape Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cover', 'rotary_reels', 'interactive_controls', 'customizable_colorway'],
  sceneTags: ['retro', 'audio', 'studio', 'tape', 'recorder', 'music', 'analog', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged dust hood for stacking tape boxes or small studio props',
    interior_socket: 'Front tape head-block deck for status VFX or magnetic reel pickups',
    slot_1: 'Right side studio rail mount for microphone or headphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_studio',
      options: ['walnut_studio', 'obsidian_pro', 'cream_broadcast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    reelSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.18,
      step: 0.04
    },
    hasStudioRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Master',
      values: { colorway: 'walnut_studio', accentColor: '', reelSize: 1.0, hasStudioRack: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Broadcast Deck',
      values: { colorway: 'cream_broadcast', accentColor: '', reelSize: 0.82, hasStudioRack: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand NAB Master Deck',
      values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', reelSize: 1.16, hasStudioRack: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Mastering Session',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', reelSize: 1.04, hasStudioRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Tabletop Obsidian',
      values: { colorway: 'obsidian_pro', accentColor: '#FF3B6B', reelSize: 1.10, hasStudioRack: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_studio_microphone',
    'analog_mixing_console',
    'retro_crt_oscilloscope',
    'vinyl_turntable_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_studio', 'obsidian_pro', 'cream_broadcast'], 'walnut_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const reelSize = clamp(options.reelSize, 0.80, 1.18, 1.0);
  const hasStudioRack = options.hasStudioRack !== undefined ? Boolean(options.hasStudioRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, reelSize, hasStudioRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_studio:   { wood: '#7D4F2D', chassis: '#363C45', aluminum: '#C4CDD6', brass: '#D4A24C', rubber: '#262A30', tape: '#3B2317', accent: '#C93B4B', glow: '#FF9E2C', box: '#2F6FD6' },
    obsidian_pro:    { wood: '#2B3038', chassis: '#242930', aluminum: '#9AA6B4', brass: '#C8A45D', rubber: '#1C1F24', tape: '#2D1B14', accent: '#E0485A', glow: '#00E5FF', box: '#D4A24C' },
    cream_broadcast: { wood: '#B89B74', chassis: '#D8CFC0', aluminum: '#DDE3EA', brass: '#C9973E', rubber: '#333840', tape: '#472B1C', accent: '#D9534F', glow: '#FFB84D', box: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.034 * S;
  const cabW = 0.56 * S;
  const cheekW = 0.044 * S;
  const innerW = cabW - cheekW * 2;
  const cabH = 0.54 * S;
  const cabD = 0.28 * S;
  const faceZ = cabD * 0.5;
  const topY = footH + cabH;
  const upperH = cabH * 0.61;
  const lowerH = cabH * 0.34;
  const rReel = 0.100 * reelSize * S;
  const reelX = Math.max(0.116 * S, rReel + 0.014 * S);
  const reelY = footH + cabH * 0.725;
  const reelZ = faceZ + 0.032 * S;
  const headY = footH + cabH * 0.445;
  const ctrlY = footH + lowerH * 0.5 + 0.012 * S;
  const lidHingeY = topY;
  const lidHingeZ = -cabD * 0.5;
  const hoodTopY = 0.016 * S;
  const hoodFrontZ = cabD + 0.068 * S;
  const hoodDropH = cabH * 0.54;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, cabW, cheekW, innerW, cabH, cabD, faceZ, topY,
    upperH, lowerH, rReel, reelX, reelY, reelZ, headY, ctrlY,
    lidHingeY, lidHingeZ, hoodTopY, hoodFrontZ, hoodDropH, smooth
  });

  const matWood = makeMat('mat_recorder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matChassis = makeMat('mat_recorder_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.24, microTexture: true, microKind: 'panel_lines'
  });
  const matAluminum = makeMat('mat_recorder_aluminum', 'metal_hardware', {
    color: pal.aluminum, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_recorder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_recorder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matTape = makeMat('mat_recorder_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.36, metalness: 0.14
  });
  const matAccent = makeMat('mat_recorder_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.40, metalness: 0.06
  });
  const matBox = makeMat('mat_recorder_box', 'cloth_accent', {
    color: pal.box, roughness: 0.62, metalness: 0.02
  });
  const matGlass = makeMat('mat_recorder_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_recorder_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawVuMeter = (needleAngleDeg, channelLabel) => (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#332A1E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    const cx = w * 0.5;
    const cy = h * 0.92;
    const rArc = h * 0.68;

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.18, Math.PI * 1.64);
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.64, Math.PI * 1.82);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU', cx, h * 0.56, w - 32);
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText(channelLabel, cx, h * 0.74, w - 32);

    const rad = ((needleAngleDeg - 90) * Math.PI) / 180;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(rad) * (rArc + 8), cy + Math.sin(rad) * (rArc + 8));
    ctx2d.stroke();

    ctx2d.fillStyle = '#242930';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  };

  const matVuL = makeCanvasDecal('mat_vu_decal_l', drawVuMeter(-14, 'CH-L'), {
    width: 256, height: 160, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matVuR = makeCanvasDecal('mat_vu_decal_r', drawVuMeter(10, 'CH-R'), {
    width: 256, height: 160, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_head_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RT-770 MASTER', w * 0.5, h * 0.46, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('4-TRACK STEREO · 15 IPS', w * 0.5, h * 0.78, w - 24);
  }, { width: 256, height: 96, transparent: false, roughness: 0.30, metalness: 0.20 });

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STUDIO TAPE DECK RT-770', w * 0.5, h * 0.36, w - 28);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('AC 240V 50/60Hz · 85W', w * 0.5, h * 0.62, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('LINE IN / OUT · MIC · PHONES', w * 0.5, h * 0.84, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_recorder_wood) matByName.mat_recorder_wood.color.set(p.wood);
    if (matByName.mat_recorder_chassis) matByName.mat_recorder_chassis.color.set(p.chassis);
    if (matByName.mat_recorder_aluminum) matByName.mat_recorder_aluminum.color.set(p.aluminum);
    if (matByName.mat_recorder_brass) matByName.mat_recorder_brass.color.set(p.brass);
    if (matByName.mat_recorder_rubber) matByName.mat_recorder_rubber.color.set(p.rubber);
    if (matByName.mat_recorder_tape) matByName.mat_recorder_tape.color.set(p.tape);
    if (matByName.mat_recorder_accent) matByName.mat_recorder_accent.color.set(p.accent);
    if (matByName.mat_recorder_box) matByName.mat_recorder_box.color.set(p.box);
    if (matByName.mat_recorder_emissive) {
      matByName.mat_recorder_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_recorder_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_recorder_emissive, gHex, 1.45);
    }
    if (matByName.mat_vu_decal_l) {
      setDayEmissive(matByName.mat_vu_decal_l, gHex, 0.16);
      setNightEmissive(matByName.mat_vu_decal_l, gHex, 0.95);
    }
    if (matByName.mat_vu_decal_r) {
      setDayEmissive(matByName.mat_vu_decal_r, gHex, 0.16);
      setNightEmissive(matByName.mat_vu_decal_r, gHex, 0.95);
    }
  });

  // 1. Primary Cabinet Core, Walnut Side Cheeks & Rubber Isolation Feet
  const chassisGeo = makeRoundedBox(L.innerW, L.cabH, L.cabD - 0.008 * S, 0.016 * S, 2, L.smooth);
  const chassisMesh = markNamedPart(makeMesh('recorder_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cabH + 0.012 * S, L.cabD + 0.014 * S, 0.016 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`cabinet_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.innerW * 0.5 + L.cheekW * 0.5 - 0.004 * S), L.footH + L.cabH * 0.5 + 0.002 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, L.footH * 0.35],
    [0.027 * S, L.footH], [0, L.footH]
  ], 14);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [0.029 * S, 0], [0.029 * S, 0.009 * S], [0, 0.009 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.056 * S);
      const fz = sz * (L.cabD * 0.5 - 0.048 * S);
      const foot = makeMesh(`isolation_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const collar = makeMesh(`foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matBrass);
      collar.position.set(fx, L.footH - 0.006 * S, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Upper Brushed-Aluminum Transport Faceplate & Lower Control Bezel
  const upperPlateGeo = makeRecessedPanel(L.innerW - 0.012 * S, L.upperH, 0.028 * S, 0.016 * S, 0.010 * S, 0.006 * S, { face: '+z' });
  const upperPlate = markNamedPart(makeMesh('transport_faceplate', upperPlateGeo, matAluminum));
  upperPlate.position.set(0, L.footH + L.cabH - L.upperH * 0.5 - 0.012 * S, L.faceZ - 0.002 * S);
  animGroup.add(upperPlate);
  upperPlateGeo.dispose();

  const lowerPanelGeo = makeRecessedPanel(L.innerW - 0.012 * S, L.lowerH, 0.032 * S, 0.014 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const lowerPanel = markNamedPart(makeMesh('control_panel_bezel', lowerPanelGeo, matChassis));
  lowerPanel.position.set(0, L.ctrlY, L.faceZ + 0.002 * S);
  animGroup.add(lowerPanel);
  lowerPanelGeo.dispose();

  // Corner mounting screws on faceplate
  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [L.topY - 0.026 * S, L.footH + L.lowerH + 0.044 * S]) {
      const screw = makeMesh(`face_screw_${sx > 0 ? 'l' : 'r'}_${sy > L.headY ? 't' : 'b'}`, screwGeo, matBrass, false);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(sx * (L.innerW * 0.5 - 0.022 * S), sy, L.faceZ + 0.012 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 3. Spinning Left & Right 3-Spoke NAB Aluminum Reels (reel_l_pivot / reel_r_pivot)
  const buildNabFlangeGeo = (radius, thick) => {
    const outerPts = [];
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      outerPts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    const holes = [];
    const rIn = radius * 0.40;
    const rOut = radius * 0.85;
    for (let s = 0; s < 3; s++) {
      const a0 = (s * 120 + 18) * (Math.PI / 180);
      const a1 = (s * 120 + 102) * (Math.PI / 180);
      const hole = [];
      for (let k = 0; k <= 4; k++) {
        const a = a0 + (a1 - a0) * (k / 4);
        hole.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
      }
      for (let k = 4; k >= 0; k--) {
        const a = a0 + (a1 - a0) * (k / 4);
        hole.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
      }
      holes.push(hole);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, thick, 0.0022 * S, {
      axis: 'z', bevelSegments: 1, holes
    }));
  };

  const flangeGeo = buildNabFlangeGeo(L.rReel, 0.0045 * S);
  const spindleBaseGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const nabHubGeo = makeLatheProfile([
    [0, 0], [L.rReel * 0.34, 0], [L.rReel * 0.32, 0.014 * S],
    [L.rReel * 0.20, 0.018 * S], [L.rReel * 0.14, 0.028 * S], [0, 0.028 * S]
  ], 16);

  const reelConfigs = [
    { side: 'l', sx: 1, tapeRatio: 0.82, spinRpm: 18 },
    { side: 'r', sx: -1, tapeRatio: 0.60, spinRpm: 22 }
  ];
  for (const rc of reelConfigs) {
    const spindleMount = makeMesh(`reel_spindle_mount_${rc.side}`, spindleBaseGeo, matChassis);
    spindleMount.rotation.x = Math.PI / 2;
    spindleMount.position.set(rc.sx * L.reelX, L.reelY, L.faceZ + 0.002 * S);
    animGroup.add(spindleMount);

    const rPivot = markNamedPart(mountPivotAtLocal(`reel_${rc.side}_pivot`, animGroup, [rc.sx * L.reelX, L.reelY, L.reelZ], {
      role: 'reel_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: rc.spinRpm, spinAxis: 'z' }
    }));

    const backFlange = makeMesh(`reel_back_flange_${rc.side}`, flangeGeo, matAluminum);
    backFlange.position.set(0, 0, -0.010 * S);
    rPivot.add(backFlange);

    const rPack = L.rReel * rc.tapeRatio;
    const tapePackGeo = makeLatheProfile([
      [0, -0.0075 * S], [rPack, -0.0075 * S], [rPack, 0.0075 * S], [0, 0.0075 * S]
    ], 22);
    const tapePack = markNamedPart(makeMesh(`reel_tape_pack_${rc.side}`, tapePackGeo, matTape));
    tapePack.rotation.x = Math.PI / 2;
    rPivot.add(tapePack);
    tapePackGeo.dispose();

    const frontFlange = markNamedPart(makeMesh(`reel_front_flange_${rc.side}`, flangeGeo, matAluminum));
    frontFlange.position.set(0, 0, 0.010 * S);
    rPivot.add(frontFlange);

    const nabHub = makeMesh(`reel_nab_hub_${rc.side}`, nabHubGeo, matBrass);
    nabHub.rotation.x = Math.PI / 2;
    nabHub.position.set(0, 0, -0.004 * S);
    rPivot.add(nabHub);
  }
  flangeGeo.dispose();
  spindleBaseGeo.dispose();
  nabHubGeo.dispose();

  // 4. Sculpted Head-Block Bridge, Tension Rollers, Pinch Roller & Continuous Magnetic Tape Path
  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.066 * S, 0.036 * S, 0.009 * S, 2, 2.4));
  const headBlock = markNamedPart(makeMesh('magnetic_head_block', headBlockGeo, matAluminum));
  headBlock.position.set(0, L.headY, L.faceZ + 0.018 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  mountSurfaceDecal('head_block_badge', headBlock, matBadgeDecal, [0.132 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rRoller = 0.016 * S;
  const rollerGeo = makeLatheProfile([
    [0, 0], [rRoller * 1.18, 0], [rRoller * 1.18, 0.005 * S],
    [rRoller * 0.92, 0.006 * S], [rRoller * 0.92, 0.022 * S],
    [rRoller * 1.18, 0.023 * S], [rRoller * 1.18, 0.028 * S], [0, 0.028 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tension_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matBrass);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(sx * 0.168 * S, L.headY + 0.022 * S, L.faceZ + 0.008 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const rPinch = 0.021 * S;
  const pinchGeo = makeLatheProfile([
    [0, 0], [rPinch, 0], [rPinch, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const pinchRoller = markNamedPart(makeMesh('capstan_pinch_roller', pinchGeo, matRubber));
  pinchRoller.rotation.x = Math.PI / 2;
  pinchRoller.position.set(-0.108 * S, L.headY - 0.006 * S, L.faceZ + 0.008 * S);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  const pinchCapGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const pinchCap = makeMesh('pinch_roller_cap', pinchCapGeo, matBrass);
  pinchCap.rotation.x = Math.PI / 2;
  pinchCap.position.set(-0.108 * S, L.headY - 0.006 * S, L.faceZ + 0.008 * S);
  animGroup.add(pinchCap);
  pinchCapGeo.dispose();

  // Continuous magnetic tape ribbon threaded from left supply reel -> rollers -> head -> right take-up reel
  const tapeZ = L.reelZ;
  const tapePathPts = [
    [L.reelX + L.rReel * 0.72, L.reelY - L.rReel * 0.36, tapeZ],
    [0.180 * S, L.headY + 0.010 * S, tapeZ],
    [0.102 * S, L.headY - 0.026 * S, tapeZ],
    [0.0, L.headY - 0.032 * S, tapeZ],
    [-0.108 * S, L.headY - 0.026 * S, tapeZ],
    [-0.180 * S, L.headY + 0.010 * S, tapeZ],
    [-L.reelX - L.rReel * 0.52, L.reelY - L.rReel * 0.28, tapeZ]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePathPts, 0.007 * S, 36, 6, {
    profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1]
  });
  const tapeRibbon = markNamedPart(makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matTape, false));
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 5. Twin Backlit Analog VU Meters, Chunky Rotary Knobs, Transport Buttons & Articulated Lever
  const vuFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const vuGlassGeo = makeRoundedBox(0.102 * S, 0.056 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const vuY = L.ctrlY + L.lowerH * 0.22;
  for (const [side, sx, vuMat] of [['l', 1, matVuL], ['r', -1, matVuR]]) {
    const vuFrame = markNamedPart(makeMesh(`vu_meter_frame_${side}`, vuFrameGeo, matRubber));
    vuFrame.position.set(sx * 0.078 * S, vuY, L.faceZ + 0.016 * S);
    animGroup.add(vuFrame);

    mountSurfaceDecal(`vu_meter_face_${side}`, vuFrame, vuMat, [0.098 * S, 0.054 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const vuGlass = makeMesh(`vu_meter_glass_${side}`, vuGlassGeo, matGlass, false);
    vuGlass.position.set(sx * 0.078 * S, vuY, L.faceZ + 0.032 * S);
    animGroup.add(vuGlass);
  }
  vuFrameGeo.dispose();
  vuGlassGeo.dispose();

  const rKnob = 0.019 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.05, 0.008 * S],
    [rKnob * 0.94, 0.026 * S], [rKnob * 0.78, 0.030 * S], [0, 0.030 * S]
  ], 16);
  const knobTickGeo = makeRoundedBox(0.004 * S, 0.012 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  const knobY = L.ctrlY - L.lowerH * 0.24;
  for (const [ki, kx] of [[1, 0.165], [2, 0.112], [3, -0.112], [4, -0.165]]) {
    const knob = makeMesh(`rotary_gain_knob_${ki}`, knobGeo, matAluminum);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(kx * S, knobY, L.faceZ + 0.010 * S);
    animGroup.add(knob);

    const tick = makeMesh(`knob_indicator_${ki}`, knobTickGeo, matAccent, false);
    tick.position.set(kx * S, knobY + 0.006 * S, L.faceZ + 0.041 * S);
    animGroup.add(tick);
  }
  knobGeo.dispose();
  knobTickGeo.dispose();

  // 5 Chunky Transport Piano-Key Buttons
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  for (let bi = 0; bi < 5; bi++) {
    const bx = (bi - 2) * 0.034 * S;
    const isRec = bi === 4;
    const isPlay = bi === 2;
    const kMat = isRec ? matAccent : (isPlay ? matBrass : matAluminum);
    const btn = makeMesh(`transport_key_${bi + 1}`, keyGeo, kMat);
    btn.position.set(bx, knobY, L.faceZ + 0.018 * S);
    animGroup.add(btn);
  }
  keyGeo.dispose();

  // Articulated Mechanical Speed / Transport Selector Lever (lever_pivot)
  const leverBaseGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.013 * S, 0.014 * S], [0, 0.014 * S]], 12);
  const leverBase = makeMesh('transport_lever_bezel', leverBaseGeo, matBrass);
  leverBase.rotation.x = Math.PI / 2;
  leverBase.position.set(-0.178 * S, vuY, L.faceZ + 0.010 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.178 * S, vuY, L.faceZ + 0.018 * S], {
    role: 'transport_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.3) * 0.35, 0, 0] });
  const leverStemGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0045 * S, 0.036 * S], [0, 0.036 * S]], 10);
  const leverStem = makeMesh('transport_lever_stem', leverStemGeo, matAluminum);
  leverStem.rotation.x = Math.PI / 2;
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTipGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const leverTip = makeMesh('transport_lever_tip', leverTipGeo, matAccent);
  leverTip.position.set(0, 0, 0.038 * S);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // Glowing Power & REC Pilot Jewel LEDs
  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 1)));
  for (const [li, lx] of [[1, 0.178], [2, 0.154]]) {
    const led = makeMesh(`status_pilot_led_${li}`, ledGeo, matEmissive, false);
    led.position.set(lx * S, vuY + 0.010 * S, L.faceZ + 0.022 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 6. Back-3/4 & Top-Down Detail: Rear Louvers, Spec Plate, Audio Jacks & Power Cleats
  const rearBayGeo = makeRecessedPanel(L.innerW * 0.84, L.cabH * 0.38, 0.022 * S, 0.014 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_vent_bay', rearBayGeo, matRubber));
  rearBay.position.set(0, L.footH + L.cabH * 0.70, -L.faceZ + 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.innerW * 0.76, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let vi = 0; vi < 5; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, louverGeo, matChassis);
    slat.position.set(0, L.footH + L.cabH * 0.58 + vi * 0.032 * S, -L.faceZ - 0.004 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const rearSpecPlateGeo = makeRoundedBox(0.22 * S, 0.11 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const rearSpecPlate = makeMesh('rear_spec_plate', rearSpecPlateGeo, matAluminum);
  rearSpecPlate.position.set(0, L.footH + L.cabH * 0.28, -L.faceZ - 0.004 * S);
  animGroup.add(rearSpecPlate);
  rearSpecPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', rearSpecPlate, matRearSpecDecal, [0.195 * S, 0.092 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.009 * S, 0.016 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 10);
  for (const [ji, jx, jMat] of [[1, -0.155, matAccent], [2, -0.125, matAluminum], [3, 0.125, matBrass], [4, 0.155, matBrass]]) {
    const jack = makeMesh(`rear_audio_jack_${ji}`, jackGeo, jMat);
    jack.rotation.x = -Math.PI / 2;
    jack.position.set(jx * S, L.footH + L.cabH * 0.28, -L.faceZ - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // 7. Hinged Tinted Acrylic Dust Hood (lid_pivot — Mandatory hinge_mechanism Baseline)
  const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.042 * S], [0, 0.042 * S]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.innerW * 0.36) + 0.021 * S, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const hoodTopGeo = makeRoundedBox(L.cabW, 0.014 * S, L.hoodFrontZ, 0.005 * S, 1, 2.4);
  const hoodTop = markNamedPart(makeMesh('dust_hood_top', hoodTopGeo, matGlass, false));
  hoodTop.position.set(0, L.hoodTopY, L.hoodFrontZ * 0.5);
  lidOffset.add(hoodTop);
  hoodTopGeo.dispose();

  const hoodFrontGeo = makeRoundedBox(L.cabW, L.hoodDropH, 0.014 * S, 0.005 * S, 1, 2.4);
  const hoodFront = markNamedPart(makeMesh('dust_hood_front', hoodFrontGeo, matGlass, false));
  hoodFront.position.set(0, L.hoodTopY - L.hoodDropH * 0.5, L.hoodFrontZ - 0.007 * S);
  lidOffset.add(hoodFront);
  hoodFrontGeo.dispose();

  const hoodLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const hoodLip = markNamedPart(makeMesh('dust_hood_handle_lip', hoodLipGeo, matAluminum));
  hoodLip.position.set(0, L.hoodTopY - L.hoodDropH, L.hoodFrontZ + 0.003 * S);
  lidOffset.add(hoodLip);
  hoodLipGeo.dispose();

  // 8. Structure Knob: hasStudioRack (Side Chrome Rack Handles, Clip-On Studio Mic & Spare Tape Box)
  if (hasStudioRack) {
    for (const sx of [-1, 1]) {
      const sideX = sx * (L.cabW * 0.5);
      const handlePts = [
        [sideX - sx * 0.010 * S, L.footH + L.cabH * 0.72, 0.015 * S],
        [sideX + sx * 0.044 * S, L.footH + L.cabH * 0.70, 0.015 * S],
        [sideX + sx * 0.046 * S, L.footH + L.cabH * 0.30, 0.015 * S],
        [sideX - sx * 0.010 * S, L.footH + L.cabH * 0.28, 0.015 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 18, 8);
      const handle = markNamedPart(makeMesh(`studio_rack_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matAluminum));
      animGroup.add(handle);
      handleGeo.dispose();
    }

    // Asymmetric Studio Dynamic Microphone clipped on right (-X) side
    const micX = -L.cabW * 0.5 - 0.056 * S;
    const micY = L.footH + L.cabH * 0.52;
    const micZ = 0.036 * S;
    const micClamp = makeStrutBetween('mic_holster_arm', [-L.cabW * 0.5 + 0.008 * S, micY - 0.018 * S, micZ], [micX, micY - 0.018 * S, micZ], 0.008 * S, matRubber, { embed: 0.010 * S, parent: animGroup });
    markNamedPart(micClamp);

    const micBodyGeo = makeLatheProfile([
      [0, -0.068 * S], [0.010 * S, -0.068 * S], [0.014 * S, 0.020 * S],
      [0.018 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const micBody = markNamedPart(makeMesh('studio_mic_body', micBodyGeo, matChassis));
    micBody.position.set(micX, micY, micZ);
    micBody.rotation.z = -0.14;
    animGroup.add(micBody);
    micBodyGeo.dispose();

    const rMic = 0.022 * S;
    const micGrilleGeo = new THREE.SphereGeometry(rMic, 14, 10);
    const micGrille = makeMesh('studio_mic_grille', micGrilleGeo, matAluminum);
    micGrille.position.set(micX + 0.007 * S, micY + 0.052 * S, micZ);
    animGroup.add(micGrille);
    micGrilleGeo.dispose();

    const cablePts = [
      [micX - 0.010 * S, micY - 0.068 * S, micZ],
      [micX - 0.018 * S, L.footH + 0.08 * S, micZ + 0.04 * S],
      [-L.cabW * 0.5 - 0.010 * S, L.footH + 0.06 * S, L.faceZ + 0.012 * S],
      [-0.196 * S, knobY, L.faceZ + 0.008 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0045 * S, 20, 6);
    const micCable = makeMesh('studio_mic_cable', cableGeo, matRubber);
    animGroup.add(micCable);
    cableGeo.dispose();

    // Spare 7-inch Tape Reel Box tucked into left (+X) rack handle
    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.195 * S, 0.195 * S, 0.005 * S, 1, 2.4));
    const tapeBox = markNamedPart(makeMesh('spare_tape_reel_box', boxGeo, matBox));
    tapeBox.position.set(L.cabW * 0.5 + 0.016 * S, L.footH + L.cabH * 0.46, 0.004 * S);
    tapeBox.rotation.z = -0.05;
    animGroup.add(tapeBox);
    boxGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.hoodTopY + 0.007 * S, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.headY + 0.036 * S, L.faceZ + 0.028 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.5 - 0.045 * S, L.footH + L.cabH * 0.5, 0.02 * S], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_recorder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_dust_hood',
    type: 'box',
    parentNode: lidPivot,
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