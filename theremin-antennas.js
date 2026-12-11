// Asset: theremin_antennas | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage tabletop/tripod theremin with vertical pitch rod (+X), horizontal volume loop (-X),
// recessed analog frequency meter, rotary tuning knobs, exposed vacuum tubes, and rear I/O jack plate.

export const meta = {
  id: 'theremin_antennas',
  name: 'Theremin Antennas',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'musical_instrument', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'theremin', 'antenna', 'synthesizer', 'music', 'analog', 'prop', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the theremin cabinet for small studio props or tuning accessories',
    pitch_field_fx: 'Midpoint of the vertical pitch antenna rod for electromagnetic wave VFX',
    volume_field_fx: 'Center of the horizontal volume loop antenna for amplitude field VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ebony_chrome', 'atomic_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    antennaHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.34,
      max: 0.72,
      step: 0.02
    },
    hasFloorStand: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasVacuumTubes: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut Tabletop',
      values: { colorway: 'walnut_brass', accentColor: '', antennaHeight: 0.52, hasFloorStand: false, hasVacuumTubes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Ebony',
      values: { colorway: 'ebony_chrome', accentColor: '', antennaHeight: 0.36, hasFloorStand: false, hasVacuumTubes: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Concert Tripod Walnut',
      values: { colorway: 'walnut_brass', accentColor: '', antennaHeight: 0.70, hasFloorStand: true, hasVacuumTubes: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Session',
      values: { colorway: 'atomic_teal', accentColor: '#00E5FF', antennaHeight: 0.56, hasFloorStand: true, hasVacuumTubes: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Atomic Stage Stand',
      values: { colorway: 'atomic_teal', accentColor: '#FF9E2C', antennaHeight: 0.62, hasFloorStand: true, hasVacuumTubes: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'analog_oscilloscope_monitor',
    'vintage_reel_to_reel_deck',
    'retro_tube_amplifier_combo',
    'modular_patch_bay_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ebony_chrome', 'atomic_teal'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const antennaHeight = clamp(options.antennaHeight, 0.34, 0.72, 0.52);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : false;
  const hasVacuumTubes = options.hasVacuumTubes !== undefined ? Boolean(options.hasVacuumTubes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, antennaHeight, hasFloorStand, hasVacuumTubes, nightMode, scale: scaleVal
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
    walnut_brass: { cabinet: '#7D4E2D', cheek: '#5E381E', faceplate: '#2C313A', metal: '#D4A24C', darkMetal: '#39404A', rubber: '#262A30', glow: '#FF9E2C' },
    ebony_chrome: { cabinet: '#2D3138', cheek: '#1F2329', faceplate: '#404752', metal: '#C4CFD9', darkMetal: '#333A44', rubber: '#1C2026', glow: '#FF3B6B' },
    atomic_teal:  { cabinet: '#2E7D82', cheek: '#215C61', faceplate: '#EDE3CF', metal: '#D8C29D', darkMetal: '#37414B', rubber: '#2A3038', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = 0.54 * S;
  const cabH = 0.17 * S;
  const cabD = 0.26 * S;
  const cheekW = 0.032 * S;
  const standH = hasFloorStand ? 0.72 * S : 0.0;
  const footH = hasFloorStand ? 0.0 : 0.028 * S;
  const cabBaseY = hasFloorStand ? standH : footH;
  const cabCenterY = cabBaseY + cabH * 0.5;
  const cabTopY = cabBaseY + cabH;
  const pitchH = antennaHeight * S;
  const pitchX = cabW * 0.36;
  const loopSpanX = (0.20 + (antennaHeight - 0.34) * 0.28) * S;
  const loopSpanZ = (0.15 + (antennaHeight - 0.34) * 0.15) * S;
  const rAntennaTube = 0.0085 * S;
  const rPitchBase = 0.025 * S;
  const rKnob = 0.024 * S;
  const rTubeGlass = 0.022 * S;
  const rLegSpread = 0.27 * S;
  const rFoot = 0.020 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, cabW, cabH, cabD, cheekW, standH, footH, cabBaseY, cabCenterY, cabTopY,
    pitchH, pitchX, loopSpanX, loopSpanZ, rAntennaTube, rPitchBase, rKnob,
    rTubeGlass, rLegSpread, rFoot, smooth
  });

  const matCabinet = makeMat('mat_theremin_cabinet', 'wood_natural', {
    color: pal.cabinet, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matCheek = makeMat('mat_theremin_cheek', 'wood_natural', {
    color: pal.cheek, roughness: 0.76, metalness: 0.02
  });
  const matFaceplate = makeMat('mat_theremin_faceplate', 'primary_surface', {
    color: pal.faceplate, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_theremin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_theremin_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_theremin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_theremin_glass', 'glass_clear', {
    color: '#A9DCF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_theremin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_theremin_cabinet) matByName.mat_theremin_cabinet.color.set(p.cabinet);
    if (matByName.mat_theremin_cheek) matByName.mat_theremin_cheek.color.set(p.cheek);
    if (matByName.mat_theremin_faceplate) matByName.mat_theremin_faceplate.color.set(p.faceplate);
    if (matByName.mat_theremin_metal) matByName.mat_theremin_metal.color.set(p.metal);
    if (matByName.mat_theremin_dark_metal) matByName.mat_theremin_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_theremin_rubber) matByName.mat_theremin_rubber.color.set(p.rubber);
    if (matByName.mat_theremin_glow) {
      matByName.mat_theremin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_theremin_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_theremin_glow, gHex, 1.45);
    }
  });

  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, {
    segments: 3, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
  });
  const cabMesh = markNamedPart(makeMesh('theremin_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cheekGeo = makeRoundedBox(L.cheekW, L.cabH + 0.010 * S, L.cabD + 0.012 * S, 0.014 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.95, taperAnchor: 'bottom'
  });
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const cheek = markNamedPart(makeMesh(`theremin_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.cabW * 0.5 - 0.004 * S), L.cabCenterY, 0);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`theremin_cheek_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.cabW * 0.5 + L.cheekW * 0.44), L.cabCenterY + 0.045 * S, sz * (L.cabD * 0.36));
      animGroup.add(rivet);
    }
  }
  cheekGeo.dispose();
  rivetGeo.dispose();

  const panelW = L.cabW * 0.84;
  const panelH = L.cabH * 0.72;
  const panelD = 0.032 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('theremin_front_panel', panelGeo, matFaceplate));
  const panelZ = L.cabD * 0.5 + 0.002 * S;
  panelMesh.position.set(0, L.cabCenterY, panelZ);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const recessBackZ = panelZ + panelD * 0.5 - 0.016 * S;

  const vuBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.078 * S, 0.016 * S, 0.008 * S, 2, 2.4));
  const vuBezel = markNamedPart(makeMesh('theremin_vu_bezel', vuBezelGeo, matDarkMetal));
  vuBezel.position.set(-0.125 * S, L.cabCenterY + 0.006 * S, recessBackZ + 0.007 * S);
  animGroup.add(vuBezel);
  vuBezelGeo.dispose();

  const matVuDecal = makeCanvasDecal('mat_theremin_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#332C24';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.86, w * 0.36, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.strokeStyle = '#2B2620';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.86, w * 0.36, Math.PI * 1.65, Math.PI * 1.85);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * (1.15 + (i / 6) * 0.70);
      const x1 = w * 0.5 + Math.cos(a) * w * 0.30;
      const y1 = h * 0.86 + Math.sin(a) * w * 0.30;
      const x2 = w * 0.5 + Math.cos(a) * w * 0.39;
      const y2 = h * 0.86 + Math.sin(a) * w * 0.39;
      ctx2d.beginPath();
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
      ctx2d.strokeStyle = i >= 5 ? '#C93B4B' : '#2B2620';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.86);
    ctx2d.lineTo(w * 0.64, h * 0.24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PITCH Hz', w * 0.5, h * 0.82, w - 36);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.05,
    dayEmissive: '#FFF1CC', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('theremin_vu_dial', vuBezel, matVuDecal, [0.122 * S, 0.058 * S], {
    face: '+z', surfaceOffset: 0.002 * S, parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(0.128 * S, 0.062 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const vuGlass = makeMesh('theremin_vu_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(-0.125 * S, L.cabCenterY + 0.006 * S, recessBackZ + 0.020 * S);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  const knobSkirtGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.08, 0], [L.rKnob * 1.02, 0.010 * S],
    [L.rKnob * 0.82, 0.013 * S], [L.rKnob * 0.78, 0.028 * S],
    [L.rKnob * 0.66, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const knobCapGeo = makeLatheProfile([
    [0, 0.030 * S], [L.rKnob * 0.60, 0.030 * S], [L.rKnob * 0.56, 0.035 * S], [0, 0.035 * S]
  ], 14);
  const knobPointerGeo = makeRoundedBox(0.005 * S, L.rKnob * 0.85, 0.008 * S, 0.0015 * S, 1, 2.2);

  const knobDefs = [
    ['knob_pitch_pivot', 'PITCH', 0.015 * S, 0.35],
    ['knob_volume_pivot', 'VOL', 0.088 * S, -0.45],
    ['knob_timbre_pivot', 'WAVE', 0.161 * S, 0.15]
  ];
  for (const [pivName, tag, kx, initAngle] of knobDefs) {
    const kPivot = markNamedPart(mountPivotAtLocal(pivName, animGroup, [kx, L.cabCenterY - 0.004 * S, recessBackZ + 0.002 * S], {
      role: 'rotary_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-135, 135] }
    }));
    const skirt = makeMesh(`theremin_knob_skirt_${tag.toLowerCase()}`, knobSkirtGeo, matRubber);
    skirt.rotation.x = Math.PI * 0.5;
    kPivot.add(skirt);
    const cap = makeMesh(`theremin_knob_cap_${tag.toLowerCase()}`, knobCapGeo, matMetal);
    cap.rotation.x = Math.PI * 0.5;
    kPivot.add(cap);
    const ptr = makeMesh(`theremin_knob_ptr_${tag.toLowerCase()}`, knobPointerGeo, matFaceplate);
    ptr.position.set(Math.sin(initAngle) * L.rKnob * 0.32, Math.cos(initAngle) * L.rKnob * 0.32, 0.033 * S);
    ptr.rotation.z = -initAngle;
    kPivot.add(ptr);
  }
  knobSkirtGeo.dispose();
  knobCapGeo.dispose();
  knobPointerGeo.dispose();

  const swBushingGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const swBushing = makeMesh('theremin_switch_bushing', swBushingGeo, matMetal);
  swBushing.rotation.x = Math.PI * 0.5;
  swBushing.position.set(-0.036 * S, L.cabCenterY - 0.020 * S, recessBackZ + 0.001 * S);
  animGroup.add(swBushing);
  swBushingGeo.dispose();

  const swPivot = markNamedPart(mountPivotAtLocal('power_switch_pivot', animGroup, [-0.036 * S, L.cabCenterY - 0.020 * S, recessBackZ + 0.012 * S], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const swBatGeo = makeLatheProfile([
    [0, 0], [0.0038 * S, 0], [0.0055 * S, 0.024 * S], [0.0042 * S, 0.028 * S], [0, 0.029 * S]
  ], 10);
  const swBat = makeMesh('theremin_switch_bat', swBatGeo, matMetal);
  swBat.rotation.x = Math.PI * 0.40;
  swPivot.add(swBat);
  swBatGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.036 * S, L.cabCenterY + 0.024 * S, recessBackZ + 0.006 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.009 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const jewelBezel = makeMesh('theremin_pilot_bezel', jewelBezelGeo, matMetal);
  jewelBezel.rotation.x = Math.PI * 0.5;
  corePivot.add(jewelBezel);
  jewelBezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 1)));
  const jewelMesh = markNamedPart(makeMesh('theremin_pilot_jewel', jewelGeo, matGlow, false));
  jewelMesh.position.set(0, 0, 0.012 * S);
  corePivot.add(jewelMesh);
  jewelGeo.dispose();

  const pitchBaseGeo = makeLatheProfile([
    [0, 0], [L.rPitchBase * 1.18, 0], [L.rPitchBase * 1.12, 0.014 * S],
    [L.rPitchBase * 0.86, 0.018 * S], [L.rPitchBase * 0.86, 0.038 * S],
    [L.rPitchBase * 0.68, 0.044 * S], [L.rPitchBase * 0.62, 0.060 * S],
    [0, 0.060 * S]
  ], 16);
  const pitchBase = markNamedPart(makeMesh('theremin_pitch_bushing', pitchBaseGeo, matMetal));
  pitchBase.position.set(L.pitchX, L.cabTopY - 0.010 * S, 0);
  animGroup.add(pitchBase);
  pitchBaseGeo.dispose();

  const pitchInsulatorGeo = makeLatheProfile([
    [0, 0], [L.rPitchBase * 1.32, 0], [L.rPitchBase * 1.28, 0.010 * S],
    [L.rPitchBase * 1.18, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const pitchInsulator = makeMesh('theremin_pitch_insulator', pitchInsulatorGeo, matRubber);
  pitchInsulator.position.set(L.pitchX, L.cabTopY - 0.008 * S, 0);
  animGroup.add(pitchInsulator);
  pitchInsulatorGeo.dispose();

  const pitchRodGeo = makeTaperedTube(
    [
      [L.pitchX, L.cabTopY + 0.035 * S, 0],
      [L.pitchX, L.cabTopY + L.pitchH * 0.38, 0],
      [L.pitchX, L.cabTopY + L.pitchH * 0.78, 0],
      [L.pitchX, L.cabTopY + L.pitchH, 0]
    ],
    [L.rAntennaTube * 1.15, L.rAntennaTube * 0.98, L.rAntennaTube * 0.86, L.rAntennaTube * 0.78],
    18, 12, { capEnds: true }
  );
  const pitchRod = markNamedPart(makeMesh('theremin_pitch_antenna', pitchRodGeo, matMetal));
  animGroup.add(pitchRod);
  pitchRodGeo.dispose();

  const pitchTipGeo = makeLatheProfile([
    [0, -0.014 * S], [0.009 * S, -0.011 * S], [0.0165 * S, 0],
    [0.0155 * S, 0.008 * S], [0.009 * S, 0.015 * S], [0, 0.0175 * S]
  ], 16);
  const pitchTip = markNamedPart(makeMesh('theremin_pitch_tip', pitchTipGeo, matMetal));
  pitchTip.position.set(L.pitchX, L.cabTopY + L.pitchH + 0.004 * S, 0);
  animGroup.add(pitchTip);
  pitchTipGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rAntennaTube * 1.65, 0.0038 * S, 8, 16);
  for (const [idx, yFrac] of [[1, 0.14], [2, 0.20]]) {
    const ring = makeMesh(`theremin_pitch_collar_${idx}`, collarRingGeo, matDarkMetal);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(L.pitchX, L.cabTopY + L.pitchH * yFrac, 0);
    animGroup.add(ring);
  }
  collarRingGeo.dispose();

  const loopY = L.cabCenterY + 0.014 * S;
  const loopMountX = -L.cabW * 0.5 - L.cheekW * 0.35;
  const loopBushGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.017 * S, 0.014 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  for (const [bTag, bz] of [['f', L.loopSpanZ * 0.34], ['b', -L.loopSpanZ * 0.34]]) {
    const bush = makeMesh(`theremin_vol_bushing_${bTag}`, loopBushGeo, matMetal);
    bush.rotation.z = Math.PI * 0.5;
    bush.position.set(loopMountX + 0.010 * S, loopY, bz);
    animGroup.add(bush);
  }
  loopBushGeo.dispose();

  const loopOuterX = loopMountX - L.loopSpanX;
  const loopPts = [
    [loopMountX + 0.012 * S, loopY, L.loopSpanZ * 0.34],
    [loopMountX - L.loopSpanX * 0.36, loopY, L.loopSpanZ * 0.42],
    [loopMountX - L.loopSpanX * 0.78, loopY, L.loopSpanZ * 0.50],
    [loopOuterX, loopY, L.loopSpanZ * 0.32],
    [loopOuterX - 0.010 * S, loopY, 0],
    [loopOuterX, loopY, -L.loopSpanZ * 0.32],
    [loopMountX - L.loopSpanX * 0.78, loopY, -L.loopSpanZ * 0.50],
    [loopMountX - L.loopSpanX * 0.36, loopY, -L.loopSpanZ * 0.42],
    [loopMountX + 0.012 * S, loopY, -L.loopSpanZ * 0.34]
  ];
  const volLoopGeo = makeTaperedTube(loopPts, L.rAntennaTube * 0.96, 36, 12, { capEnds: true });
  const volLoop = markNamedPart(makeMesh('theremin_volume_loop', volLoopGeo, matMetal));
  animGroup.add(volLoop);
  volLoopGeo.dispose();

  const braceX = loopMountX - L.loopSpanX * 0.24;
  makeStrutBetween(
    'theremin_volume_brace',
    [braceX, loopY, L.loopSpanZ * 0.39],
    [braceX, loopY, -L.loopSpanZ * 0.39],
    0.0052 * S, matRubber, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  const grilleFrameGeo = makeRoundedBox(0.20 * S, 0.010 * S, 0.105 * S, 0.004 * S, 1, 2.4);
  const grilleFrame = markNamedPart(makeMesh('theremin_top_grille', grilleFrameGeo, matDarkMetal));
  grilleFrame.position.set(0.055 * S, L.cabTopY + 0.001 * S, -0.025 * S);
  animGroup.add(grilleFrame);
  grilleFrameGeo.dispose();

  const slatGeo = makeRoundedBox(0.175 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`theremin_grille_slat_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0.055 * S, L.cabTopY + 0.005 * S, -0.056 * S + i * 0.021 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  if (hasVacuumTubes) {
    const tubeBaseGeo = makeLatheProfile([
      [0, 0], [L.rTubeGlass * 1.15, 0], [L.rTubeGlass * 1.12, 0.016 * S],
      [L.rTubeGlass * 0.96, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const tubeGlassGeo = makeLatheProfile([
      [0, 0.016 * S], [L.rTubeGlass * 0.92, 0.016 * S], [L.rTubeGlass, 0.032 * S],
      [L.rTubeGlass * 0.98, 0.068 * S], [L.rTubeGlass * 0.72, 0.086 * S],
      [L.rTubeGlass * 0.24, 0.094 * S], [0, 0.097 * S]
    ], 16);
    const filamentGeo = makeLatheProfile([
      [0, 0.022 * S], [0.0075 * S, 0.022 * S], [0.0085 * S, 0.062 * S],
      [0.004 * S, 0.072 * S], [0, 0.074 * S]
    ], 10);

    for (const [ti, tx] of [[1, -0.175 * S], [2, -0.105 * S]]) {
      const tz = -0.025 * S;
      const tBase = makeMesh(`theremin_tube_base_${ti}`, tubeBaseGeo, matRubber);
      tBase.position.set(tx, L.cabTopY - 0.006 * S, tz);
      animGroup.add(tBase);

      const fil = makeMesh(`theremin_tube_filament_${ti}`, filamentGeo, matGlow, false);
      fil.position.set(tx, L.cabTopY - 0.006 * S, tz);
      animGroup.add(fil);

      const tGlass = markNamedPart(makeMesh(`theremin_vacuum_tube_${ti}`, tubeGlassGeo, matGlass, false));
      tGlass.position.set(tx, L.cabTopY - 0.006 * S, tz);
      animGroup.add(tGlass);

      const cageGeo = makeTaperedTube([
        [tx - L.rTubeGlass * 1.25, L.cabTopY - 0.004 * S, tz],
        [tx - L.rTubeGlass * 1.25, L.cabTopY + 0.078 * S, tz],
        [tx, L.cabTopY + 0.106 * S, tz],
        [tx + L.rTubeGlass * 1.25, L.cabTopY + 0.078 * S, tz],
        [tx + L.rTubeGlass * 1.25, L.cabTopY - 0.004 * S, tz]
      ], 0.0035 * S, 18, 8, { capEnds: true });
      const cage = makeMesh(`theremin_tube_cage_${ti}`, cageGeo, matMetal);
      animGroup.add(cage);
      cageGeo.dispose();
    }
    tubeBaseGeo.dispose();
    tubeGlassGeo.dispose();
    filamentGeo.dispose();
  }

  const rearPlateGeo = makeRoundedBox(L.cabW * 0.72, L.cabH * 0.56, 0.014 * S, 0.006 * S, 1, 2.4);
  const rearPlate = markNamedPart(makeMesh('theremin_rear_panel', rearPlateGeo, matDarkMetal));
  rearPlate.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.0075 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  for (const [ji, jx] of [[1, -0.115 * S], [2, -0.075 * S], [3, -0.035 * S]]) {
    const jack = makeMesh(`theremin_rear_jack_${ji}`, jackGeo, matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.cabCenterY, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const cordReliefGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.011 * S, 0.014 * S], [0.0075 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const cordRelief = makeMesh('theremin_power_grommet', cordReliefGeo, matRubber);
  cordRelief.rotation.x = -Math.PI * 0.5;
  cordRelief.position.set(0.145 * S, L.cabCenterY - 0.012 * S, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(cordRelief);
  cordReliefGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_theremin_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ETHERWAVE MK-IV', w * 0.5, 48, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('110-240V AC  50/60Hz', w * 0.5, 86, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('theremin_serial_plate', rearPlate, matRearBadge, [0.13 * S, 0.062 * S], {
    face: '-z', offsetUV: [0.048 * S, 0], surfaceOffset: 0.003 * S, parent: animGroup
  });

  if (hasFloorStand) {
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const flange = markNamedPart(makeMesh('theremin_stand_flange', flangeGeo, matDarkMetal));
    flange.position.set(0, L.cabBaseY - 0.020 * S, 0);
    animGroup.add(flange);
    flangeGeo.dispose();

    const colGeo = makeLatheProfile([
      [0, 0.095 * S], [0.018 * S, 0.095 * S], [0.018 * S, L.standH * 0.50],
      [0.026 * S, L.standH * 0.50], [0.026 * S, L.standH * 0.58],
      [0.014 * S, L.standH * 0.58], [0.014 * S, L.standH + 0.008 * S], [0, L.standH + 0.008 * S]
    ], 16);
    const colMesh = markNamedPart(makeMesh('theremin_stand_column', colGeo, matMetal));
    animGroup.add(colMesh);
    colGeo.dispose();

    const hubY = L.standH * 0.26;
    const hubGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.042 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]
    ], 16);
    const hubMesh = markNamedPart(makeMesh('theremin_tripod_hub', hubGeo, matDarkMetal));
    hubMesh.position.set(0, hubY - 0.024 * S, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const legFootGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 1.15, 0], [L.rFoot, 0.014 * S], [L.rFoot * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 12);
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const fx = Math.cos(ang) * L.rLegSpread;
      const fz = Math.sin(ang) * L.rLegSpread;

      makeStrutBetween(
        `theremin_tripod_leg_${i + 1}`,
        [Math.cos(ang) * 0.022 * S, hubY, Math.sin(ang) * 0.022 * S],
        [fx, 0.012 * S, fz],
        [0.0115 * S, 0.0095 * S], matMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `theremin_tripod_brace_${i + 1}`,
        [Math.cos(ang) * 0.016 * S, 0.11 * S, Math.sin(ang) * 0.016 * S],
        [fx * 0.56, hubY * 0.46, fz * 0.56],
        0.0068 * S, matDarkMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );

      const footPad = makeMesh(`theremin_tripod_foot_${i + 1}`, legFootGeo, matRubber);
      footPad.position.set(fx, 0, fz);
      animGroup.add(footPad);
    }
    legFootGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 1.18, 0], [L.rFoot * 1.05, L.footH * 0.65],
      [L.rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`theremin_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.cabW * 0.40), 0, sz * (L.cabD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0.055 * S, L.cabTopY + 0.008 * S, -0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pitch_field_fx', animGroup, [L.pitchX, L.cabTopY + L.pitchH * 0.65, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('volume_field_fx', animGroup, [loopMountX - L.loopSpanX * 0.52, loopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addCollider({
    name: 'col_theremin_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabCenterY, 0],
    halfExtents: [L.cabW * 0.5 + L.cheekW * 0.5, L.cabH * 0.5 + (hasVacuumTubes ? 0.05 * S : 0), L.cabD * 0.5 + 0.02 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pitch_antenna',
    type: 'capsule',
    parentNode: animGroup,
    center: [L.pitchX, L.cabTopY + L.pitchH * 0.5, 0],
    radius: 0.032 * S,
    height: L.pitchH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_volume_loop',
    type: 'box',
    parentNode: animGroup,
    center: [loopMountX - L.loopSpanX * 0.5, loopY, 0],
    halfExtents: [L.loopSpanX * 0.52, 0.025 * S, L.loopSpanZ * 0.54],
    layer: 'prop'
  });
  if (hasFloorStand) {
    addCollider({
      name: 'col_theremin_stand',
      type: 'capsule',
      parentNode: animGroup,
      center: [0, L.standH * 0.5, 0],
      radius: L.rLegSpread * 0.65,
      height: L.standH,
      axis: 'y',
      layer: 'prop'
    });
  }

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