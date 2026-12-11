// Asset: tabletop_fm_radio | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century vinyl-chibi tabletop FM radio with backlit analog dial, louvered speaker grille, rotary knobs & telescoping whip antenna.

export const meta = {
  id: 'tabletop_fm_radio',
  name: 'Tabletop FM Radio',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_audio', 'tactile_controls', 'customizable_colorway'],
  sceneTags: ['retro', 'radio', 'fm_radio', 'audio', 'tabletop', 'electronics', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of radio cabinet for stacking small props, coasters, or cassette tapes',
    slot_1: 'Rear auxiliary audio and power port facing backward'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_cream',
      options: ['walnut_cream', 'atomic_teal', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    antennaExtend: {
      type: 'number',
      group: 'structure',
      default: 0.6,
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
      min: 0.75,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Classic FM',
      values: { colorway: 'walnut_cream', accentColor: '', cabinetWidth: 0.38, hasCarryHandle: true, antennaExtend: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bedside Mono',
      values: { colorway: 'atomic_teal', accentColor: '', cabinetWidth: 0.30, hasCarryHandle: false, antennaExtend: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Studio Wide Hi-Fi',
      values: { colorway: 'walnut_cream', accentColor: '', cabinetWidth: 0.48, hasCarryHandle: true, antennaExtend: 1.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Glow Tuner',
      values: { colorway: 'matte_charcoal', accentColor: '#FF9E2C', cabinetWidth: 0.40, hasCarryHandle: true, antennaExtend: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Atomic Diner Edition',
      values: { colorway: 'atomic_teal', accentColor: '#00E5FF', cabinetWidth: 0.44, hasCarryHandle: false, antennaExtend: 0.4, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'cassette_tape_deck',
    'vinyl_record_player',
    'retro_crt_television',
    'vintage_desk_fan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_cream', 'atomic_teal', 'matte_charcoal'], 'walnut_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.30, 0.48, 0.38);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const antennaExtend = clamp(options.antennaExtend, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasCarryHandle, antennaExtend, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_cream:   { cabinet: '#8A5632', faceplate: '#F2E8D5', cloth: '#3D352E', chrome: '#C8D1DA', brass: '#D4A24C', leather: '#5A3A22', rubber: '#2B2F36', glow: '#FF9E2C' },
    atomic_teal:    { cabinet: '#3A8F99', faceplate: '#F7F1E1', cloth: '#2F3D42', chrome: '#D5DEE6', brass: '#E2B659', leather: '#8C5230', rubber: '#262B32', glow: '#00E5FF' },
    matte_charcoal: { cabinet: '#39404A', faceplate: '#545E6B', cloth: '#252930', chrome: '#B8C4D0', brass: '#D4A24C', leather: '#463122', rubber: '#1F2329', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.22 * S;
  const cabD = 0.165 * S;
  const footH = 0.018 * S;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabRearZ = -cabD * 0.5;
  const recessBorder = 0.016 * S;
  const recessDepth = 0.022 * S;
  const faceW = cabW - recessBorder * 2.1;
  const faceH = cabH - recessBorder * 2.1;
  const faceThick = 0.010 * S;
  const faceFrontZ = cabFrontZ - recessDepth + faceThick + 0.002 * S;
  const speakerW = faceW * 0.50;
  const speakerH = faceH * 0.84;
  const speakerX = -faceW * 0.22;
  const ctrlW = faceW * 0.42;
  const ctrlX = faceW * 0.26;
  const dialW = ctrlW * 0.94;
  const dialH = faceH * 0.34;
  const dialY = cabCenterY + faceH * 0.22;
  const knobY = cabCenterY - faceH * 0.20;
  const rKnobTuner = 0.028 * S;
  const rKnobVol = 0.020 * S;
  const rFoot = 0.018 * S;
  const rPort = 0.026 * S;
  const antLen = (0.14 + 0.28 * antennaExtend) * S;
  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cabCenterY, cabTopY, cabFrontZ, cabRearZ,
    recessBorder, recessDepth, faceW, faceH, faceThick, faceFrontZ,
    speakerW, speakerH, speakerX, ctrlW, ctrlX, dialW, dialH, dialY, knobY,
    rKnobTuner, rKnobVol, rFoot, rPort, antLen, hasCarryHandle, antennaExtend
  });

  const matCabinet = makeMat('mat_radio_cabinet', 'wood_natural', {
    color: pal.cabinet,
    roughness: colorway === 'walnut_cream' ? 0.72 : 0.46,
    metalness: 0.03,
    microKind: colorway === 'walnut_cream' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFaceplate = makeMat('mat_radio_faceplate', 'primary_surface', {
    color: pal.faceplate,
    roughness: 0.42,
    metalness: 0.08,
    microKind: 'panel_lines'
  });
  const matCloth = makeMat('mat_radio_grille_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matChrome = makeMat('mat_radio_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.90
  });
  const matKnobGrip = makeMat('mat_radio_knob_grip', 'secondary_trim', {
    color: pal.chrome,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matLeather = makeMat('mat_radio_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_radio_dial_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_radio_power_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#FFF4DA');
    grad.addColorStop(0.55, '#F5DFB0');
    grad.addColorStop(1, '#E5C68A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#3B2F23';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.strokeStyle = '#4A3C2C';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.46);
    ctx2d.lineTo(w - 28, h * 0.46);
    ctx2d.moveTo(28, h * 0.72);
    ctx2d.lineTo(w - 28, h * 0.72);
    ctx2d.stroke();

    const fmLabels = ['88', '92', '96', '100', '104', '108'];
    ctx2d.fillStyle = '#2B2219';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < fmLabels.length; i++) {
      const tx = 44 + (i / (fmLabels.length - 1)) * (w - 88);
      ctx2d.fillRect(tx - 1.5, h * 0.34, 3, h * 0.12);
      ctx2d.fillText(fmLabels[i], tx, h * 0.28, 56);
    }
    for (let j = 0; j < 25; j++) {
      const sx = 44 + (j / 24) * (w - 88);
      ctx2d.fillRect(sx - 1, h * 0.40, 2, h * 0.06);
      ctx2d.fillRect(sx - 1, h * 0.72, 2, h * 0.05);
    }

    ctx2d.fillStyle = '#7A4B22';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FM MHz', 26, h * 0.64, 110);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('STEREO', w - 26, h * 0.64, 110);

    const amLabels = ['530', '700', '1000', '1400', '1700'];
    ctx2d.fillStyle = '#5C4B38';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < amLabels.length; i++) {
      const tx = 54 + (i / (amLabels.length - 1)) * (w - 108);
      ctx2d.fillText(amLabels[i], tx, h * 0.89, 64);
    }

    const needleX = w * 0.56;
    ctx2d.fillStyle = '#D93829';
    ctx2d.fillRect(needleX - 3, 12, 6, h - 24);
  }, {
    width: 512,
    height: 192,
    transparent: false,
    roughness: 0.28,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_radio_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D1DA';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FM-88 TABLETOP RECEIVER', 20, 38, w - 40);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('AC 240V ~ 50Hz   DC 6V 1.5A', 20, 68, w - 40);
    ctx2d.fillText('FM 88-108 MHz | AM 530-1700 kHz', 20, 92, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('SER. NO. RT-0492-MY', 20, 114, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_cabinet) {
      matByName.mat_radio_cabinet.color.set(p.cabinet);
      setBasePbr(matByName.mat_radio_cabinet, { roughness: applied.colorway === 'walnut_cream' ? 0.72 : 0.46 });
    }
    if (matByName.mat_radio_faceplate) matByName.mat_radio_faceplate.color.set(p.faceplate);
    if (matByName.mat_radio_grille_cloth) matByName.mat_radio_grille_cloth.color.set(p.cloth);
    if (matByName.mat_radio_chrome) matByName.mat_radio_chrome.color.set(p.chrome);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_knob_grip) matByName.mat_radio_knob_grip.color.set(p.chrome);
    if (matByName.mat_radio_leather) matByName.mat_radio_leather.color.set(p.leather);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_power_led) {
      matByName.mat_radio_power_led.color.set(gHex);
      setDayEmissive(matByName.mat_radio_power_led, gHex, 0.25);
      setNightEmissive(matByName.mat_radio_power_led, gHex, 1.55);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_radio_dial_decal, gHex, 1.05);
    }
  });

  // 1. Primary Cabinet Shell (Recessed Front Bay)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.recessBorder, L.recessDepth, 0.010 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('radio_cabinet_body', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // 4 Tapered Isolation Feet (Watertight Lathe)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.78, 0],
    [L.rFoot * 0.92, L.footH * 0.35],
    [L.rFoot, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.04, 0],
    [L.rFoot * 1.04, 0.005 * S],
    [0, 0.005 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.042 * S);
      const fz = sz * (L.cabD * 0.5 - 0.036 * S);
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const fRing = makeMesh(`radio_foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matBrass);
      fRing.position.set(fx, L.footH - 0.003 * S, fz);
      animGroup.add(fRing);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // Front Inset Faceplate
  const faceGeo = makeRoundedBox(L.faceW, L.faceH, L.faceThick, 0.005 * S, 1, 2.4);
  const faceMesh = markNamedPart(makeMesh('radio_front_faceplate', faceGeo, matFaceplate));
  faceMesh.position.set(0, L.cabCenterY, L.faceFrontZ - L.faceThick * 0.5);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // 2. Speaker Grille Assembly (Viewer-Left / -X)
  const spkFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.speakerW, L.speakerH, 0.011 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }));
  const spkFrame = markNamedPart(makeMesh('radio_speaker_frame', spkFrameGeo, matBrass));
  spkFrame.position.set(L.speakerX, L.cabCenterY, L.faceFrontZ + 0.003 * S);
  animGroup.add(spkFrame);
  spkFrameGeo.dispose();

  const clothGeo = makeRoundedBox(L.speakerW - 0.015 * S, L.speakerH - 0.015 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const clothMesh = markNamedPart(makeMesh('radio_speaker_cloth', clothGeo, matCloth));
  clothMesh.position.set(L.speakerX, L.cabCenterY, L.faceFrontZ + 0.004 * S);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const slatCount = 5;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.speakerW - 0.014 * S, 0.0055 * S, 0.0055 * S, 0.0018 * S, 1, 2.6));
  for (let i = 0; i < slatCount; i++) {
    const frac = (i / (slatCount - 1)) - 0.5;
    const slat = makeMesh(`radio_grille_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(L.speakerX, L.cabCenterY + frac * (L.speakerH * 0.68), L.faceFrontZ + 0.0085 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.005 * S, 0.003 * S, 1, 2.6));
  const badge = makeMesh('radio_brand_badge', badgeGeo, matBrass);
  badge.position.set(L.speakerX, L.cabCenterY - L.speakerH * 0.34, L.faceFrontZ + 0.010 * S);
  animGroup.add(badge);
  badgeGeo.dispose();

  // 3. Backlit Analog FM/AM Tuning Window (Upper-Right / +X)
  const dialBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.dialW, L.dialH, 0.014 * S, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }));
  const dialBezel = markNamedPart(makeMesh('radio_dial_bezel', dialBezelGeo, matChrome));
  dialBezel.position.set(L.ctrlX, L.dialY, L.faceFrontZ + 0.004 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const dialBackGeo = makeRoundedBox(L.dialW - 0.013 * S, L.dialH - 0.013 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const dialBack = makeMesh('radio_dial_backing', dialBackGeo, matRubber, false);
  dialBack.position.set(L.ctrlX, L.dialY, L.faceFrontZ + 0.003 * S);
  animGroup.add(dialBack);
  dialBackGeo.dispose();

  mountSurfaceDecal('radio_dial_scale', dialBack, matDialDecal, [L.dialW - 0.014 * S, L.dialH - 0.014 * S], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.dialW - 0.012 * S, L.dialH - 0.012 * S, 0.0028 * S, 0.001 * S, 1, 2.2);
  const dialGlass = markNamedPart(makeMesh('radio_dial_glass', glassGeo, matGlass, false));
  dialGlass.position.set(L.ctrlX, L.dialY, L.faceFrontZ + 0.0098 * S);
  animGroup.add(dialGlass);
  glassGeo.dispose();

  // 4. Rotary Tuning & Volume Knobs + Tactile Toggle Lever + LED
  const tunerPivot = markNamedPart(mountPivotAtLocal('tuner_dial_pivot', animGroup, [L.ctrlX - L.ctrlW * 0.20, L.knobY, L.faceFrontZ], {
    role: 'tuner_knob',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const tunerGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rKnobTuner * 1.08, -0.004 * S],
    [L.rKnobTuner * 1.08, 0.004 * S],
    [L.rKnobTuner * 0.96, 0.007 * S],
    [L.rKnobTuner * 0.92, 0.024 * S],
    [L.rKnobTuner * 0.80, 0.028 * S],
    [0, 0.028 * S]
  ], 20);
  tunerGeo.rotateX(Math.PI * 0.5);
  const tunerMesh = makeMesh('radio_tuner_knob', tunerGeo, matKnobGrip);
  tunerPivot.add(tunerMesh);
  tunerGeo.dispose();

  const tunerCapGeo = makeLatheProfile([
    [0, 0],
    [L.rKnobTuner * 0.66, 0],
    [L.rKnobTuner * 0.62, 0.0035 * S],
    [0, 0.0035 * S]
  ], 16);
  tunerCapGeo.rotateX(Math.PI * 0.5);
  const tunerCap = makeMesh('radio_tuner_cap', tunerCapGeo, matBrass);
  tunerCap.position.set(0, 0, 0.027 * S);
  tunerPivot.add(tunerCap);
  tunerCapGeo.dispose();

  const tunerTickGeo = makeRoundedBox(0.0035 * S, L.rKnobTuner * 0.42, 0.003 * S, 0.001 * S, 1, 2.4);
  const tunerTick = makeMesh('radio_tuner_indicator', tunerTickGeo, matRubber);
  tunerTick.position.set(0, L.rKnobTuner * 0.34, 0.030 * S);
  tunerPivot.add(tunerTick);
  tunerTickGeo.dispose();

  const volPivot = markNamedPart(mountPivotAtLocal('volume_dial_pivot', animGroup, [L.ctrlX + L.ctrlW * 0.25, L.knobY + 0.012 * S, L.faceFrontZ], {
    role: 'volume_knob',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const volGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rKnobVol * 1.08, -0.004 * S],
    [L.rKnobVol * 1.08, 0.004 * S],
    [L.rKnobVol * 0.94, 0.006 * S],
    [L.rKnobVol * 0.90, 0.021 * S],
    [L.rKnobVol * 0.76, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  volGeo.rotateX(Math.PI * 0.5);
  const volMesh = makeMesh('radio_volume_knob', volGeo, matKnobGrip);
  volPivot.add(volMesh);
  volGeo.dispose();

  const volCapGeo = makeLatheProfile([
    [0, 0],
    [L.rKnobVol * 0.62, 0],
    [L.rKnobVol * 0.58, 0.003 * S],
    [0, 0.003 * S]
  ], 14);
  volCapGeo.rotateX(Math.PI * 0.5);
  const volCap = makeMesh('radio_volume_cap', volCapGeo, matBrass);
  volCap.position.set(0, 0, 0.023 * S);
  volPivot.add(volCap);
  volCapGeo.dispose();

  // Tactile Power / Band Toggle Switch (hinge_mechanism baseline lever_pivot)
  const leverX = L.ctrlX + L.ctrlW * 0.25;
  const leverY = L.knobY - 0.026 * S;
  const switchNutGeo = makeLatheProfile([
    [0, -0.003 * S],
    [0.0085 * S, -0.003 * S],
    [0.0085 * S, 0.005 * S],
    [0.005 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 6);
  switchNutGeo.rotateX(Math.PI * 0.5);
  const switchNut = makeMesh('radio_toggle_nut', switchNutGeo, matChrome);
  switchNut.position.set(leverX, leverY, L.faceFrontZ);
  animGroup.add(switchNut);
  switchNutGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, L.faceFrontZ + 0.005 * S], {
    role: 'band_toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.42 : 0.42, 0, 0] });
  const leverGeo = makeLatheProfile([
    [0, -0.002 * S],
    [0.0026 * S, -0.002 * S],
    [0.0038 * S, 0.015 * S],
    [0.0046 * S, 0.019 * S],
    [0, 0.021 * S]
  ], 10);
  leverGeo.rotateX(Math.PI * 0.5);
  const leverMesh = makeMesh('radio_toggle_bat', leverGeo, matChrome);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  // Stereo / Power Indicator LED
  const ledX = L.ctrlX + L.ctrlW * 0.05;
  const ledBezelGeo = makeLatheProfile([
    [0, -0.002 * S],
    [0.0075 * S, -0.002 * S],
    [0.0075 * S, 0.004 * S],
    [0.0055 * S, 0.005 * S],
    [0, 0.005 * S]
  ], 12);
  ledBezelGeo.rotateX(Math.PI * 0.5);
  const ledBezel = makeMesh('radio_led_bezel', ledBezelGeo, matBrass);
  ledBezel.position.set(ledX, leverY, L.faceFrontZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.005 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('radio_power_led', ledGeo, matLed, false));
  ledMesh.position.set(ledX, leverY, L.faceFrontZ + 0.005 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 5. Top-Down Detail: Vent Grille, Optional Carry Handle & Telescoping Whip Antenna
  const ventPlateGeo = makeRoundedBox(L.cabW * 0.42, 0.004 * S, 0.036 * S, 0.0015 * S, 1, 2.4);
  const ventPlate = makeMesh('radio_top_vent_plate', ventPlateGeo, matRubber);
  ventPlate.position.set(L.cabW * 0.06, L.cabTopY + 0.001 * S, -0.026 * S);
  animGroup.add(ventPlate);
  ventPlateGeo.dispose();

  const ventBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.36, 0.0035 * S, 0.0045 * S, 0.001 * S, 1, 2.4));
  for (let vi = -1; vi <= 1; vi++) {
    const vBar = makeMesh(`radio_top_vent_bar_${vi + 2}`, ventBarGeo, matChrome);
    vBar.position.set(L.cabW * 0.06, L.cabTopY + 0.0038 * S, -0.026 * S + vi * 0.010 * S);
    animGroup.add(vBar);
  }
  ventBarGeo.dispose();

  if (L.hasCarryHandle) {
    const handleSpanX = L.cabW * 0.30;
    const handleArchH = 0.056 * S;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const st = makeMesh(`radio_handle_mount_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matChrome);
      st.position.set(sx * handleSpanX, L.cabTopY + 0.006 * S, 0.016 * S);
      animGroup.add(st);
    }
    stanchionGeo.dispose();

    const handlePts = [
      [-handleSpanX, L.cabTopY + 0.008 * S, 0.016 * S],
      [-handleSpanX * 0.92, L.cabTopY + handleArchH * 0.86, 0.016 * S],
      [-handleSpanX * 0.45, L.cabTopY + handleArchH, 0.016 * S],
      [handleSpanX * 0.45, L.cabTopY + handleArchH, 0.016 * S],
      [handleSpanX * 0.92, L.cabTopY + handleArchH * 0.86, 0.016 * S],
      [handleSpanX, L.cabTopY + 0.008 * S, 0.016 * S]
    ];
    const handleRodGeo = makeTaperedTube(handlePts, 0.0065 * S, 24, 10, { profile: 'round', capEnds: true });
    const handleRod = markNamedPart(makeMesh('radio_carry_handle_rod', handleRodGeo, matChrome));
    animGroup.add(handleRod);
    handleRodGeo.dispose();

    const gripPts = [
      [-handleSpanX * 0.44, L.cabTopY + handleArchH, 0.016 * S],
      [0, L.cabTopY + handleArchH + 0.002 * S, 0.016 * S],
      [handleSpanX * 0.44, L.cabTopY + handleArchH, 0.016 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.0115 * S, 14, 10, { profile: 'round', capEnds: true });
    const gripMesh = makeMesh('radio_handle_leather_grip', gripGeo, matLeather);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  // Articulated Telescoping Whip Antenna (Rear-Left Top Corner)
  const antBaseX = -L.cabW * 0.37;
  const antBaseZ = L.cabRearZ + 0.026 * S;
  const antCollarGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.013 * S, -0.006 * S],
    [0.012 * S, 0.008 * S],
    [0.008 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 14);
  const antCollar = makeMesh('radio_antenna_collar', antCollarGeo, matBrass);
  antCollar.position.set(antBaseX, L.cabTopY, antBaseZ);
  animGroup.add(antCollar);
  antCollarGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [antBaseX, L.cabTopY + 0.011 * S, antBaseZ], {
    role: 'antenna_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-85, 20] },
    defaultOpenRatio: L.antennaExtend
  }));
  const antTiltZ = L.antennaExtend > 0.05 ? 0.24 : -1.48;
  const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_pose_offset', { rot: [0, 0, antTiltZ] });

  const seg1Len = Math.min(L.antLen, 0.14 * S);
  const antSeg1Geo = makeLatheProfile([
    [0, -0.004 * S],
    [0.0048 * S, -0.004 * S],
    [0.0044 * S, seg1Len],
    [0, seg1Len]
  ], 10);
  const antSeg1 = makeMesh('radio_antenna_base_tube', antSeg1Geo, matChrome);
  antennaOffset.add(antSeg1);
  antSeg1Geo.dispose();

  if (L.antennaExtend > 0.05) {
    const seg2Len = L.antLen - seg1Len;
    const antSeg2Geo = makeLatheProfile([
      [0, seg1Len - 0.008 * S],
      [0.0032 * S, seg1Len - 0.008 * S],
      [0.0024 * S, L.antLen],
      [0, L.antLen]
    ], 10);
    const antSeg2 = makeMesh('radio_antenna_ext_rod', antSeg2Geo, matChrome);
    antennaOffset.add(antSeg2);
    antSeg2Geo.dispose();
  }

  const rAntTip = 0.0068 * S;
  const antTipGeo = new THREE.SphereGeometry(rAntTip, 10, 8);
  const antTip = makeMesh('radio_antenna_tip', antTipGeo, matChrome);
  antTip.position.set(0, L.antLen, 0);
  antennaOffset.add(antTip);
  antTipGeo.dispose();

  // 6. Back-3/4 Detail: Rear Service Plate, Bass-Reflex Port, Spec Decal & Aux/Power Jacks
  const rearPlateW = L.cabW * 0.84;
  const rearPlateH = L.cabH * 0.78;
  const rearPlateGeo = makeRoundedBox(rearPlateW, rearPlateH, 0.008 * S, 0.003 * S, 1, 2.4);
  const rearPlate = markNamedPart(makeMesh('radio_rear_panel', rearPlateGeo, matRubber));
  rearPlate.position.set(0, L.cabCenterY, L.cabRearZ - 0.001 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sc = makeMesh(`radio_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
      sc.position.set(sx * (rearPlateW * 0.44), L.cabCenterY + sy * (rearPlateH * 0.42), L.cabRearZ - 0.0055 * S);
      animGroup.add(sc);
    }
  }
  screwGeo.dispose();

  // Flared Bass-Reflex Port (behind speaker on -X)
  const portGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rPort * 0.76, -0.010 * S],
    [L.rPort * 0.82, 0.004 * S],
    [L.rPort * 1.06, 0.009 * S],
    [L.rPort * 0.80, 0.009 * S],
    [L.rPort * 0.70, 0.002 * S],
    [0, 0.002 * S]
  ], 18);
  portGeo.rotateX(-Math.PI * 0.5);
  const bassPort = markNamedPart(makeMesh('radio_bass_reflex_port', portGeo, matChrome));
  bassPort.position.set(L.speakerX * 0.92, L.cabCenterY + 0.012 * S, L.cabRearZ - 0.004 * S);
  animGroup.add(bassPort);
  portGeo.dispose();

  // Rear Specification Decal (right-rear)
  mountSurfaceDecal('radio_rear_spec_plate', rearPlate, matRearSpecDecal, [rearPlateW * 0.42, rearPlateH * 0.46], {
    face: '-z',
    offsetUV: [-rearPlateW * 0.22, rearPlateH * 0.14],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Rear Aux & Power Jacks
  const jackGeo = makeLatheProfile([
    [0, -0.005 * S],
    [0.009 * S, -0.005 * S],
    [0.009 * S, 0.006 * S],
    [0.006 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  jackGeo.rotateX(-Math.PI * 0.5);
  for (const [ji, jx] of [[1, L.cabW * 0.14], [2, L.cabW * 0.24]]) {
    const jack = makeMesh(`radio_rear_jack_${ji}`, jackGeo, ji === 1 ? matBrass : matChrome);
    jack.position.set(jx, L.cabCenterY - rearPlateH * 0.24, L.cabRearZ - 0.005 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.cabTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.24, L.cabCenterY - rearPlateH * 0.24, L.cabRearZ - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tabletop_fm_radio',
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