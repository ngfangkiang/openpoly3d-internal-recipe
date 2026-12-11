// Asset: combo_guitar_amplifier | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Vinyl-stylized vintage tube combo guitar amplifier with recessed grille, tactile control panel, and open-back tube bay.
// Supports 1x12 / 2x12 speaker layouts, heavy-duty stage hardware, and stage night-mode tube & jewel pilot glow.

export const meta = {
  id: 'combo_guitar_amplifier',
  name: 'Combo Guitar Amplifier',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_equipment', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'amplifier', 'combo', 'tube_amp', 'audio', 'retro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cabinet surface beside carry handle for guitar pedals, tuners, or picks',
    custom_input_jack: 'Front 1/4-inch instrument input jack port for guitar cable plug-in'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tweed_vintage',
      options: ['tweed_vintage', 'blackface_stage', 'british_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.84,
      step: 0.04
    },
    dualSpeaker: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerGuards: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Tweed 2x12',
      values: { colorway: 'tweed_vintage', accentColor: '', cabinetWidth: 0.66, dualSpeaker: true, hasCornerGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Studio Practice 1x12',
      values: { colorway: 'british_cream', accentColor: '', cabinetWidth: 0.50, dualSpeaker: false, hasCornerGuards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Touring Blackface Twin',
      values: { colorway: 'blackface_stage', accentColor: '', cabinetWidth: 0.84, dualSpeaker: true, hasCornerGuards: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Stage Hot-Tubes Night',
      values: { colorway: 'blackface_stage', accentColor: '#FF3B6B', cabinetWidth: 0.68, dualSpeaker: true, hasCornerGuards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'British Cream 1x12',
      values: { colorway: 'british_cream', accentColor: '#00E5FF', cabinetWidth: 0.56, dualSpeaker: false, hasCornerGuards: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'electric_guitar_stand',
    'guitar_effects_pedalboard',
    'stage_wedge_monitor',
    'studio_microphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tweed_vintage', 'blackface_stage', 'british_cream'], 'tweed_vintage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.50, 0.84, 0.66);
  const dualSpeaker = options.dualSpeaker !== undefined ? Boolean(options.dualSpeaker) : true;
  const hasCornerGuards = options.hasCornerGuards !== undefined ? Boolean(options.hasCornerGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, dualSpeaker, hasCornerGuards, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tweed_vintage: {
      tolex: '#C99B58', grille: '#6A472B', piping: '#F4E6C8', metal: '#D4A24C',
      darkMetal: '#2D323A', leather: '#5A3A22', knob: '#FFF4DC', jewel: '#FF3B4E',
      plateBg: '#B8893A', plateInk: '#261A0E'
    },
    blackface_stage: {
      tolex: '#262A32', grille: '#58606E', piping: '#E8EDF2', metal: '#C6D0DA',
      darkMetal: '#1F232A', leather: '#1E2128', knob: '#1D2128', jewel: '#FF3B6B',
      plateBg: '#1C2026', plateInk: '#E8EFF5'
    },
    british_cream: {
      tolex: '#E6DAC4', grille: '#4A332A', piping: '#D4A24C', metal: '#D8B05C',
      darkMetal: '#30343D', leather: '#6E4528', knob: '#2C2623', jewel: '#00E5FF',
      plateBg: '#2B2522', plateInk: '#F5E8CC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tweed_vintage;
  const jewelHex = resolveHex(accentColor, pal.jewel);
  const tubeGlowHex = '#FF8A2B';

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = (dualSpeaker ? 0.54 : 0.48) * S;
  const cabD = 0.28 * S;
  const footH = 0.032 * S;
  const cabY = footH + cabH * 0.5;
  const topY = footH + cabH;
  const frontZ = cabD * 0.5;
  const backZ = -cabD * 0.5;
  const bodyD = cabD - 0.040 * S;
  const bodyZ = 0.020 * S;
  const ctrlH = 0.092 * S;
  const ctrlW = cabW - 0.064 * S;
  const ctrlY = topY - 0.032 * S - ctrlH * 0.5;
  const grilleH = cabH - ctrlH - 0.076 * S;
  const grilleW = cabW - 0.064 * S;
  const grilleY = footH + 0.032 * S + grilleH * 0.5;
  const rearFrameD = 0.056 * S;
  const rearRecessD = 0.032 * S;
  const rearFloorZ = backZ + rearRecessD;
  const rearBayW = cabW - 0.112 * S;
  const rearBayH = cabH - 0.112 * S;
  const knobCount = dualSpeaker ? 6 : 4;
  const tubeCount = dualSpeaker ? 4 : 2;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cabY, topY, frontZ, backZ, bodyD, bodyZ,
    ctrlH, ctrlW, ctrlY, grilleH, grilleW, grilleY,
    rearFrameD, rearRecessD, rearFloorZ, rearBayW, rearBayH,
    knobCount, tubeCount, dualSpeaker: dualSpeaker ? 1 : 0, hasCornerGuards: hasCornerGuards ? 1 : 0
  });

  const matTolex = makeMat('mat_amp_tolex', 'primary_surface', {
    color: pal.tolex, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matGrille = makeMat('mat_amp_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matPiping = makeMat('mat_amp_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.52, metalness: 0.04
  });
  const matMetal = makeMat('mat_amp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_amp_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matLeather = makeMat('mat_amp_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_amp_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_amp_tube_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matJewel = makeMat('mat_amp_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.12,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.28,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matTubeGlow = makeMat('mat_amp_tube_glow', 'emissive_core', {
    color: tubeGlowHex, roughness: 0.16, metalness: 0.05,
    emissive: tubeGlowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: tubeGlowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: tubeGlowHex, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tweed_vintage;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_amp_tolex) matByName.mat_amp_tolex.color.set(p.tolex);
    if (matByName.mat_amp_grille) matByName.mat_amp_grille.color.set(p.grille);
    if (matByName.mat_amp_piping) matByName.mat_amp_piping.color.set(p.piping);
    if (matByName.mat_amp_metal) matByName.mat_amp_metal.color.set(p.metal);
    if (matByName.mat_amp_dark_metal) matByName.mat_amp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_amp_leather) matByName.mat_amp_leather.color.set(p.leather);
    if (matByName.mat_amp_knob) matByName.mat_amp_knob.color.set(p.knob);
    if (matByName.mat_amp_jewel) {
      matByName.mat_amp_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_amp_jewel, jHex, 0.28);
      setNightEmissive(matByName.mat_amp_jewel, jHex, 1.55);
    }
    if (matByName.mat_amp_tube_glow) {
      setDayEmissive(matByName.mat_amp_tube_glow, tubeGlowHex, 0.18);
      setNightEmissive(matByName.mat_amp_tube_glow, tubeGlowHex, 1.45);
    }
  });

  // 1. Primary Cabinet Shell & Recessed Rear Open-Back Frame
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.bodyD, 0.022 * S, 2, 2.35);
  const cabMesh = markNamedPart(makeMesh('amp_cabinet_body', cabGeo, matTolex));
  cabMesh.position.set(0, L.cabY, L.bodyZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const rearFrameGeo = makeRecessedPanel(
    L.cabW - 0.010 * S, L.cabH - 0.010 * S, L.rearFrameD,
    0.050 * S, L.rearRecessD, 0.010 * S, { face: '-z' }
  );
  const rearFrame = markNamedPart(makeMesh('amp_rear_frame', rearFrameGeo, matTolex));
  rearFrame.position.set(0, L.cabY, L.backZ + L.rearFrameD * 0.5);
  animGroup.add(rearFrame);
  rearFrameGeo.dispose();

  // 2. Front Recessed Speaker Grille Bay + Woven Cloth & Script Badge
  const grilleFrameGeo = makeRecessedPanel(
    L.grilleW, L.grilleH, 0.032 * S, 0.016 * S, 0.016 * S, 0.006 * S, { face: '+z' }
  );
  const grilleFrame = markNamedPart(makeMesh('amp_grille_frame', grilleFrameGeo, matPiping));
  grilleFrame.position.set(0, L.grilleY, L.frontZ + 0.008 * S);
  animGroup.add(grilleFrame);
  grilleFrameGeo.dispose();

  const clothGeo = makeRoundedBox(L.grilleW - 0.036 * S, L.grilleH - 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const clothMesh = markNamedPart(makeMesh('amp_grille_cloth', clothGeo, matGrille));
  clothMesh.position.set(0, L.grilleY, L.frontZ + 0.013 * S);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const matGrilleDecal = makeCanvasDecal('mat_amp_grille_weave', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.grille;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,244,220,0.16)';
    ctx2d.lineWidth = 2;
    for (let x = 0; x < w; x += 12) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 0; y < h; y += 12) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    const centers = dualSpeaker ? [w * 0.28, w * 0.72] : [w * 0.50];
    const rCone = dualSpeaker ? Math.min(w * 0.20, h * 0.40) : Math.min(w * 0.34, h * 0.42);
    for (const cx of centers) {
      const grad = ctx2d.createRadialGradient(cx, h * 0.5, rCone * 0.16, cx, h * 0.5, rCone);
      grad.addColorStop(0, 'rgba(12,10,8,0.52)');
      grad.addColorStop(0.32, 'rgba(20,18,15,0.28)');
      grad.addColorStop(0.85, 'rgba(15,12,10,0.34)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath(); ctx2d.arc(cx, h * 0.5, rCone, 0, Math.PI * 2); ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.88, metalness: 0.01 });
  mountSurfaceDecal('amp_grille_weave_decal', clothMesh, matGrilleDecal, [L.grilleW - 0.044 * S, L.grilleH - 0.044 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const badgeW = 0.135 * S, badgeH = 0.036 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.010 * S, 0.004 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('amp_logo_badge', badgeGeo, matMetal));
  badgeMesh.position.set(-L.grilleW * 0.28, L.grilleY + L.grilleH * 0.30, L.frontZ + 0.022 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_amp_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.plateInk;
    ctx2d.font = 'italic bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLY-TONE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.26, metalness: 0.35 });
  mountSurfaceDecal('amp_logo_decal', badgeMesh, matLogoDecal, [badgeW - 0.008 * S, badgeH - 0.008 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 3. Front Recessed Control Panel + Tactile Knobs, Toggles, Pilot Jewel & Input Jacks
  const ctrlFrameGeo = makeRecessedPanel(
    L.ctrlW, L.ctrlH, 0.032 * S, 0.012 * S, 0.016 * S, 0.005 * S, { face: '+z' }
  );
  const ctrlFrame = markNamedPart(makeMesh('amp_ctrl_frame', ctrlFrameGeo, matMetal));
  ctrlFrame.position.set(0, L.ctrlY, L.frontZ + 0.008 * S);
  animGroup.add(ctrlFrame);
  ctrlFrameGeo.dispose();

  const ctrlPlateGeo = makeRoundedBox(L.ctrlW - 0.028 * S, L.ctrlH - 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const ctrlPlate = markNamedPart(makeMesh('amp_ctrl_plate', ctrlPlateGeo, matDarkMetal));
  ctrlPlate.position.set(0, L.ctrlY, L.frontZ + 0.011 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const matCtrlDecal = makeCanvasDecal('mat_amp_ctrl_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.plateInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.plateInk;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PWR', w * 0.11, h * 0.24, w * 0.12);
    ctx2d.fillText('STBY', w * 0.20, h * 0.24, w * 0.12);
    const labels = dualSpeaker ? ['VOL', 'GAIN', 'TREB', 'MID', 'BASS', 'REV'] : ['VOL', 'TREB', 'BASS', 'REV'];
    for (let i = 0; i < labels.length; i++) {
      const u = 0.32 + (i / Math.max(1, labels.length - 1)) * 0.46;
      ctx2d.fillText(labels[i], w * u, h * 0.24, w * 0.10);
    }
    ctx2d.fillText('INPUT', w * 0.90, h * 0.24, w * 0.14);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.28 });
  mountSurfaceDecal('amp_ctrl_faceplate_decal', ctrlPlate, matCtrlDecal, [L.ctrlW - 0.032 * S, L.ctrlH - 0.032 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  const ctrlFaceZ = L.frontZ + 0.015 * S;
  const jewelX = -L.ctrlW * 0.42;
  const jewelBezelGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 12);
  const jewelBezel = makeMesh('amp_pilot_bezel', jewelBezelGeo, matMetal);
  jewelBezel.rotation.x = Math.PI * 0.5;
  jewelBezel.position.set(jewelX, L.ctrlY - 0.004 * S, ctrlFaceZ - 0.002 * S);
  const jewelCore = markNamedPart(makeMesh('amp_pilot_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matJewel, false));
  jewelCore.position.set(jewelX, L.ctrlY - 0.004 * S, ctrlFaceZ + 0.013 * S);
  animGroup.add(jewelBezel, jewelCore);
  jewelBezelGeo.dispose();

  const toggleNutGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.008 * S, 6);
  const toggleBatGeo = makeLatheProfile([[0, 0], [0.003 * S, 0], [0.005 * S, 0.022 * S], [0, 0.024 * S]], 8);
  for (const [ti, tx, tilt] of [[1, -L.ctrlW * 0.34, -0.35], [2, -L.ctrlW * 0.27, 0.28]]) {
    const nut = makeMesh(`amp_toggle_nut_${ti}`, toggleNutGeo, matMetal);
    nut.rotation.x = Math.PI * 0.5;
    nut.position.set(tx, L.ctrlY - 0.006 * S, ctrlFaceZ + 0.002 * S);
    const bat = makeMesh(`amp_toggle_bat_${ti}`, toggleBatGeo, matMetal);
    bat.rotation.x = Math.PI * 0.5 + tilt;
    bat.position.set(tx, L.ctrlY - 0.006 * S, ctrlFaceZ + 0.004 * S);
    animGroup.add(nut, bat);
  }
  toggleNutGeo.dispose(); toggleBatGeo.dispose();

  const rKnob = 0.0155 * S;
  const knobBodyGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.15, 0], [rKnob * 1.15, 0.005 * S],
    [rKnob * 0.92, 0.007 * S], [rKnob * 0.82, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const knobCapGeo = new THREE.CylinderGeometry(rKnob * 0.68, rKnob * 0.68, 0.004 * S, 10);
  const knobPtrGeo = makeRoundedBox(0.0035 * S, rKnob * 0.90, 0.004 * S, 0.001 * S, 1, 2.6);
  const knobAngles = [-0.8, 0.45, -0.25, 0.9, -0.55, 0.2];
  for (let i = 0; i < L.knobCount; i++) {
    const u = i / Math.max(1, L.knobCount - 1);
    const kx = -L.ctrlW * 0.16 + u * (L.ctrlW * 0.46);
    const ky = L.ctrlY - 0.006 * S;
    const kb = markNamedPart(makeMesh(`amp_knob_${i + 1}`, knobBodyGeo, matKnob));
    kb.rotation.x = Math.PI * 0.5;
    kb.position.set(kx, ky, ctrlFaceZ - 0.001 * S);
    const kCap = makeMesh(`amp_knob_cap_${i + 1}`, knobCapGeo, matMetal);
    kCap.rotation.x = Math.PI * 0.5;
    kCap.position.set(kx, ky, ctrlFaceZ + 0.021 * S);
    const ang = knobAngles[i % knobAngles.length];
    const ptr = makeMesh(`amp_knob_ptr_${i + 1}`, knobPtrGeo, matPiping);
    ptr.position.set(kx + Math.sin(ang) * rKnob * 0.28, ky + Math.cos(ang) * rKnob * 0.28, ctrlFaceZ + 0.024 * S);
    ptr.rotation.z = -ang;
    animGroup.add(kb, kCap, ptr);
  }
  knobBodyGeo.dispose(); knobCapGeo.dispose(); knobPtrGeo.dispose();

  const rJack = 0.0085 * S;
  const jackRingGeo = makeLatheProfile([[0, 0], [rJack, 0], [rJack, 0.008 * S], [rJack * 0.52, 0.008 * S], [rJack * 0.52, 0.002 * S], [0, 0.002 * S]], 8);
  for (const [ji, jx] of [[1, L.ctrlW * 0.37], [2, L.ctrlW * 0.43]]) {
    const jk = makeMesh(`amp_input_jack_${ji}`, jackRingGeo, matMetal);
    jk.rotation.x = Math.PI * 0.5;
    jk.position.set(jx, L.ctrlY - 0.006 * S, ctrlFaceZ);
    animGroup.add(jk);
  }
  jackRingGeo.dispose();

  // 4. Top Carry Handle & Heat Dissipation Vent (Top-Down Polish)
  const handleHalfW = 0.105 * S;
  const handlePts = [
    [-handleHalfW, L.topY + 0.008 * S, 0.015 * S],
    [-handleHalfW * 0.62, L.topY + 0.044 * S, 0.015 * S],
    [0, L.topY + 0.052 * S, 0.015 * S],
    [handleHalfW * 0.62, L.topY + 0.044 * S, 0.015 * S],
    [handleHalfW, L.topY + 0.008 * S, 0.015 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const handleStrap = markNamedPart(makeMesh('amp_carry_handle', handleGeo, matLeather));
  animGroup.add(handleStrap);
  handleGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.040 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`amp_handle_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matMetal);
    cap.position.set(sx * (handleHalfW + 0.008 * S), L.topY + 0.006 * S, 0.015 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const ventW = L.cabW * 0.52, ventD = 0.068 * S;
  const topVentGeo = makeRecessedPanel(ventW, 0.018 * S, ventD, 0.010 * S, 0.010 * S, 0.004 * S, { face: '+y' });
  const topVent = markNamedPart(makeMesh('amp_top_vent', topVentGeo, matDarkMetal));
  topVent.position.set(0, L.topY - 0.002 * S, -L.cabD * 0.25);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.024 * S, 0.005 * S, 0.007 * S, 0.0015 * S, 1, 2.6);
  for (let si = 0; si < 4; si++) {
    const sz = -L.cabD * 0.25 - ventD * 0.30 + (si / 3) * (ventD * 0.60);
    const slat = makeMesh(`amp_top_vent_slat_${si + 1}`, slatGeo, matMetal);
    slat.position.set(0, L.topY + 0.002 * S, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 5. Rubber Feet & Optional Stage Corner Guards / Side Handles
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot * 0.85, 0], [rFoot, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = markNamedPart(makeMesh(`amp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLeather));
      foot.position.set(sx * (L.cabW * 0.5 - 0.062 * S), 0, sz * (L.cabD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  if (hasCornerGuards) {
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, 0.054 * S, 0.014 * S, 2, 2.5));
    const rRivet = 0.0055 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 5);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`;
          const cx = sx * (L.cabW * 0.5 - 0.018 * S);
          const cy = L.cabY + sy * (L.cabH * 0.5 - 0.018 * S);
          const cz = sz * (L.cabD * 0.5 - 0.018 * S);
          const cg = makeMesh(`amp_corner_${tag}`, cornerGeo, matMetal);
          cg.position.set(cx, cy, cz);
          const rv = makeMesh(`amp_corner_rivet_${tag}`, rivetGeo, matDarkMetal);
          rv.position.set(cx + sx * 0.025 * S, cy, cz);
          animGroup.add(cg, rv);
        }
      }
      const sideHdlGeo = makeRecessedPanel(0.024 * S, 0.088 * S, 0.115 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: sx > 0 ? '+x' : '-x' });
      const sideHdl = markNamedPart(makeMesh(`amp_side_handle_${sx > 0 ? 'l' : 'r'}`, sideHdlGeo, matDarkMetal));
      sideHdl.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabY + 0.02 * S, L.bodyZ);
      animGroup.add(sideHdl);
      sideHdlGeo.dispose();
      makeStrutBetween(
        `amp_side_bar_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.cabW * 0.5 + 0.010 * S), L.cabY + 0.02 * S, L.bodyZ - 0.044 * S],
        [sx * (L.cabW * 0.5 + 0.010 * S), L.cabY + 0.02 * S, L.bodyZ + 0.044 * S],
        0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S }
      );
    }
    cornerGeo.dispose(); rivetGeo.dispose();
  }

  // 6. Rear Open-Back Tube Chassis, Glowing Vacuum Tubes, Transformer & Speaker Magnets (Back-3/4 Polish)
  const chassisH = 0.056 * S;
  const chassisY = L.topY - 0.054 * S - chassisH * 0.5;
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearBayW - 0.012 * S, chassisH, 0.040 * S, 0.006 * S, 1, 2.8));
  const chassisMesh = markNamedPart(makeMesh('amp_rear_chassis', chassisGeo, matDarkMetal));
  chassisMesh.position.set(0, chassisY, L.rearFloorZ - 0.012 * S);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const xfrmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  const xfrmMesh = markNamedPart(makeMesh('amp_power_transformer', xfrmGeo, matDarkMetal));
  xfrmMesh.position.set(-L.rearBayW * 0.32, chassisY - chassisH * 0.5 - 0.032 * S, L.rearFloorZ - 0.012 * S);
  animGroup.add(xfrmMesh);
  xfrmGeo.dispose();

  const rTube = 0.014 * S;
  const tubeSockGeo = new THREE.CylinderGeometry(rTube * 1.15, rTube * 1.15, 0.014 * S, 8);
  const tubeCoreGeo = makeLatheProfile([[0, 0], [rTube * 0.52, 0], [rTube * 0.48, 0.052 * S], [0, 0.058 * S]], 8);
  const tubeBulbGeo = makeLatheProfile([[0, 0], [rTube, 0], [rTube, 0.058 * S], [rTube * 0.65, 0.072 * S], [0, 0.076 * S]], 10);
  const tubeStartX = -L.rearBayW * 0.06;
  const tubeSpanX = L.rearBayW * 0.40;
  for (let ti = 0; ti < L.tubeCount; ti++) {
    const u = L.tubeCount > 1 ? ti / (L.tubeCount - 1) : 0.5;
    const tx = tubeStartX + u * tubeSpanX;
    const ty = chassisY - chassisH * 0.5;
    const tz = L.rearFloorZ - 0.015 * S;
    const sock = makeMesh(`amp_tube_socket_${ti + 1}`, tubeSockGeo, matMetal);
    sock.position.set(tx, ty - 0.006 * S, tz);
    const core = makeMesh(`amp_tube_filament_${ti + 1}`, tubeCoreGeo, matTubeGlow, false);
    core.rotation.x = Math.PI;
    core.position.set(tx, ty - 0.010 * S, tz);
    const bulb = markNamedPart(makeMesh(`amp_vacuum_tube_${ti + 1}`, tubeBulbGeo, matGlass, false));
    bulb.rotation.x = Math.PI;
    bulb.position.set(tx, ty - 0.010 * S, tz);
    animGroup.add(sock, core, bulb);
  }
  tubeSockGeo.dispose(); tubeCoreGeo.dispose(); tubeBulbGeo.dispose();

  const rSpeaker = (dualSpeaker ? 0.072 : 0.092) * S;
  const basketGeo = makeLatheProfile([
    [0, 0], [rSpeaker, 0], [rSpeaker * 0.64, 0.022 * S], [rSpeaker * 0.56, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const magnetGeo = makeLatheProfile([
    [0, 0], [rSpeaker * 0.52, 0], [rSpeaker * 0.52, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const spkXs = dualSpeaker ? [-L.rearBayW * 0.24, L.rearBayW * 0.24] : [0];
  const spkY = L.grilleY - 0.012 * S;
  for (let si = 0; si < spkXs.length; si++) {
    const bsk = markNamedPart(makeMesh(`amp_speaker_basket_${si + 1}`, basketGeo, matDarkMetal));
    bsk.rotation.x = -Math.PI * 0.5;
    bsk.position.set(spkXs[si], spkY, L.rearFloorZ + 0.004 * S);
    const mag = makeMesh(`amp_speaker_magnet_${si + 1}`, magnetGeo, matMetal);
    mag.rotation.x = -Math.PI * 0.5;
    mag.position.set(spkXs[si], spkY, L.rearFloorZ - 0.026 * S);
    animGroup.add(bsk, mag);
  }
  basketGeo.dispose(); magnetGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.16 * S, 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const specPlate = markNamedPart(makeMesh('amp_rear_spec_plate', specPlateGeo, matMetal));
  specPlate.position.set(0, chassisY, L.rearFloorZ - 0.032 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_amp_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F5E8CC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(dualSpeaker ? '100W 2x12 TUBE • 8 OHM' : '40W 1x12 TUBE • 8 OHM', w * 0.5, h * 0.52, w - 20);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('amp_rear_spec_decal', specPlate, matRearDecal, [0.152 * S, 0.028 * S], {
    face: '-z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  if (hasCornerGuards) {
    for (const [gi, gy] of [[1, chassisY - 0.055 * S], [2, chassisY - 0.095 * S]]) {
      makeStrutBetween(
        `amp_tube_guard_${gi}`,
        [-L.rearBayW * 0.48, gy, L.backZ + 0.006 * S],
        [L.rearBayW * 0.48, gy, L.backZ + 0.006 * S],
        0.0055 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
      );
    }
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [L.cabW * 0.26, L.topY, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_input_jack', animGroup, [L.ctrlW * 0.37, L.ctrlY - 0.006 * S, ctrlFaceZ + 0.008 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_amp_cabinet',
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