// Asset: scales_of_justice_brass | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated antique brass balance scale with counter-weighted plumb pans, pointer gauge & calibration weights.

export const meta = {
  id: 'scales_of_justice_brass',
  name: 'Brass Scales of Justice',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_balance_beam', 'weight_comparison', 'customizable_colorway'],
  sceneTags: ['scales', 'justice', 'brass', 'balance', 'legal', 'courtroom', 'antique', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of left hanging brass weighing pan for weights, coins, or small evidence props',
    slot_2: 'Center of right hanging brass weighing pan for weights, coins, or small evidence props',
    top_stack: 'Crown finial apex for status signifiers or subtle ambient VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'aged_bronze', 'obsidian_gilt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasCalibrationWeights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltBalance: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Polished Brass Hero',
      values: { colorway: 'polished_brass', accentColor: '', beamSpan: 0.48, hasCalibrationWeights: true, tiltBalance: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apothecary Scale',
      values: { colorway: 'aged_bronze', accentColor: '', beamSpan: 0.38, hasCalibrationWeights: false, tiltBalance: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Courtroom Balance',
      values: { colorway: 'polished_brass', accentColor: '', beamSpan: 0.60, hasCalibrationWeights: true, tiltBalance: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Chamber Night Vigil',
      values: { colorway: 'obsidian_gilt', accentColor: '#FF9E2C', beamSpan: 0.50, hasCalibrationWeights: true, tiltBalance: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Bronze',
      values: { colorway: 'aged_bronze', accentColor: '#00E5FF', beamSpan: 0.56, hasCalibrationWeights: false, tiltBalance: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'courtroom_wooden_gavel',
    'brass_bankers_desk_lamp',
    'leather_bound_law_codex',
    'antique_inkwell_quill_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'aged_bronze', 'obsidian_gilt'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.38, 0.60, 0.48);
  const hasCalibrationWeights = options.hasCalibrationWeights !== undefined ? Boolean(options.hasCalibrationWeights) : true;
  const tiltBalance = clamp(options.tiltBalance, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasCalibrationWeights, tiltBalance, nightMode, scale: scaleVal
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
    polished_brass: { brass: '#D4A24C', trim: '#A87830', plinth: '#5C3820', velvet: '#7E1E2B', steel: '#C2CCD6', gem: '#FF9E2C' },
    aged_bronze:    { brass: '#A9834C', trim: '#6F5432', plinth: '#463325', velvet: '#274C3C', steel: '#9AA4B0', gem: '#00E5FF' },
    obsidian_gilt:  { brass: '#E2B654', trim: '#8C6828', plinth: '#2F343D', velvet: '#1F3A68', steel: '#B8C4D0', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rPlinth = 0.132 * S;
  const plinthH = 0.068 * S;
  const collarH = 0.028 * S;
  const colBaseY = 0.084 * S;
  const colH = 0.354 * S;
  const rColUpper = 0.017 * S;
  const yokeBaseY = colBaseY + colH - 0.008 * S;
  const fulcrumY = yokeBaseY + 0.036 * S;
  const yokeTopY = fulcrumY + 0.042 * S;
  const finialTopY = yokeTopY + 0.064 * S;
  const beamHalfW = (beamSpan * 0.5) * S;
  const hookDropY = -0.012 * S;
  const chainDropH = 0.232 * S;
  const rPan = clamp(beamSpan * 0.20, 0.076, 0.112, 0.096) * S;
  const panDepth = 0.030 * S;
  const panRimY = -chainDropH;
  const panInnerY = panRimY - panDepth + 0.009 * S;

  const L = strictLayout({
    S, rPlinth, plinthH, collarH, colBaseY, colH, rColUpper,
    yokeBaseY, fulcrumY, yokeTopY, finialTopY,
    beamHalfW, hookDropY, chainDropH, rPan, panDepth, panRimY, panInnerY,
    hasCalibrationWeights
  });

  const matBrass = makeMat('mat_scales_brass', 'primary_surface', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_scales_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_scales_plinth', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matVelvet = makeMat('mat_scales_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_scales_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_scales_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scales_brass) matByName.mat_scales_brass.color.set(p.brass);
    if (matByName.mat_scales_trim) matByName.mat_scales_trim.color.set(p.trim);
    if (matByName.mat_scales_plinth) matByName.mat_scales_plinth.color.set(p.plinth);
    if (matByName.mat_scales_velvet) matByName.mat_scales_velvet.color.set(p.velvet);
    if (matByName.mat_scales_steel) matByName.mat_scales_steel.color.set(p.steel);
    if (matByName.mat_scales_gem) {
      matByName.mat_scales_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scales_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_scales_gem, gHex, 1.35);
    }
  });

  const segLathe = lodSeg(24, 12);
  const segSmall = lodSeg(14, 8);

  // 1. Stepped Pedestal Plinth + Brass Feet + Nameplate & Rear Medallion
  const plinthGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rPlinth * 0.96, 0.008 * S],
    [L.rPlinth, 0.015 * S],
    [L.rPlinth, 0.028 * S],
    [L.rPlinth * 0.90, 0.036 * S],
    [L.rPlinth * 0.87, 0.056 * S],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], segLathe, null, 40);
  const plinthMesh = markNamedPart(makeMesh('scales_plinth_base', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetRingGeo = makeLatheProfile([
    [0, L.plinthH - 0.002 * S],
    [L.rPlinth * 0.70, L.plinthH - 0.002 * S],
    [L.rPlinth * 0.69, L.plinthH + 0.004 * S],
    [0, L.plinthH + 0.004 * S]
  ], segLathe, null, 35);
  const velvetRing = makeMesh('scales_plinth_felt', velvetRingGeo, matVelvet);
  animGroup.add(velvetRing);
  velvetRingGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.007 * S],
    [0.016 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10, null, 35);
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`scales_foot_${fi + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * L.rPlinth * 0.82, 0, Math.sin(ang) * L.rPlinth * 0.82);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.005 * S, -0.012 * S],
    [0.005 * S, 0.004 * S],
    [0.012 * S, 0.005 * S],
    [0.012 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 10, null, 35);
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const screw = makeMesh(`scales_level_screw_${sideTag}`, screwGeo, matBrass);
    screw.rotation.z = -sgn * Math.PI * 0.5;
    screw.position.set(sgn * (L.rPlinth * 0.96), 0.021 * S, 0);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.030 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('scales_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.044 * S, L.rPlinth * 0.86);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_scales_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6D782';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JUSTITIA', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('scales_front_inscription', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const backMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.014 * S, 0.016 * S, 2, 2.2));
  const backMedallion = makeMesh('scales_back_medallion', backMedallionGeo, matTrim);
  backMedallion.position.set(0, 0.044 * S, -L.rPlinth * 0.85);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const matBackSeal = makeCanvasDecal('mat_scales_back_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, cx - 2, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, cx - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1892', cx, cy + 2, w - 34);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('scales_back_seal_decal', backMedallion, matBackSeal, [0.036 * S, 0.036 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Turned Brass Collar, Baluster Column, Graduation Arc & Fulcrum Yoke
  const collarGeo = makeLatheProfile([
    [0, L.plinthH - 0.004 * S],
    [0.068 * S, L.plinthH - 0.004 * S],
    [0.066 * S, L.plinthH + 0.009 * S],
    [0.052 * S, L.plinthH + 0.017 * S],
    [0.046 * S, L.plinthH + L.collarH],
    [0, L.plinthH + L.collarH]
  ], segLathe, null, 36);
  const collarMesh = markNamedPart(makeMesh('scales_base_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.colBaseY],
    [0.042 * S, L.colBaseY],
    [0.036 * S, L.colBaseY + 0.028 * S],
    [0.023 * S, L.colBaseY + 0.065 * S],
    [0.032 * S, L.colBaseY + 0.095 * S],
    [0.034 * S, L.colBaseY + 0.112 * S],
    [0.021 * S, L.colBaseY + 0.138 * S],
    [0.019 * S, L.colBaseY + 0.245 * S],
    [0.029 * S, L.colBaseY + 0.272 * S],
    [0.017 * S, L.colBaseY + 0.296 * S],
    [L.rColUpper, L.colBaseY + 0.330 * S],
    [0.028 * S, L.colBaseY + L.colH],
    [0, L.colBaseY + L.colH]
  ], segLathe, null, 34);
  const colMesh = markNamedPart(makeMesh('scales_center_column', colGeo, matBrass));
  animGroup.add(colMesh);
  colGeo.dispose();

  const knopRingGeo = new THREE.TorusGeometry(0.034 * S, 0.006 * S, 8, segSmall);
  const knopRing = makeMesh('scales_column_knop_ring', knopRingGeo, matTrim);
  knopRing.rotation.x = Math.PI * 0.5;
  knopRing.position.set(0, L.colBaseY + 0.104 * S, 0);
  animGroup.add(knopRing);
  knopRingGeo.dispose();

  const dialPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, 0.014 * S],
    [0.048 * S, 0.014 * S],
    [0.042 * S, -0.024 * S],
    [0, -0.032 * S],
    [-0.042 * S, -0.024 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const dialPlate = markNamedPart(makeMesh('scales_pointer_dial', dialPlateGeo, matTrim));
  dialPlate.position.set(0, L.fulcrumY - 0.088 * S, L.rColUpper + 0.006 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scales_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B654';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    for (let ti = -4; ti <= 4; ti++) {
      const tx = w * 0.5 + ti * 22;
      const major = ti === 0 || Math.abs(ti) === 2 || Math.abs(ti) === 4;
      ctx2d.strokeStyle = ti === 0 ? '#FF9E2C' : '#F4D58D';
      ctx2d.lineWidth = ti === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 18);
      ctx2d.lineTo(tx, major ? 58 : 42);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F4D58D';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EQUILIBRIUM', w * 0.5, h - 18, w - 24);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('scales_dial_ticks', dialPlate, matDialDecal, [0.078 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const zeroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const zeroGem = makeMesh('scales_zero_gem', zeroGemGeo, matGem, false);
  zeroGem.position.set(0, L.fulcrumY - 0.114 * S, L.rColUpper + 0.017 * S);
  animGroup.add(zeroGem);
  zeroGemGeo.dispose();

  const yokeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.044 * S],
    [0.012 * S, 0.078 * S],
    [-0.012 * S, 0.078 * S],
    [-0.022 * S, 0.044 * S]
  ], 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
    const cheek = makeMesh(`scales_yoke_${zTag}`, yokeCheekGeo, matTrim);
    cheek.position.set(0, L.yokeBaseY, zSgn * 0.016 * S);
    animGroup.add(cheek);
  }
  yokeCheekGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.yokeTopY - 0.008 * S],
    [0.020 * S, L.yokeTopY - 0.008 * S],
    [0.014 * S, L.yokeTopY + 0.008 * S],
    [0.022 * S, L.yokeTopY + 0.026 * S],
    [0.010 * S, L.yokeTopY + 0.044 * S],
    [0.004 * S, L.finialTopY - 0.006 * S],
    [0, L.finialTopY]
  ], segSmall, null, 34);
  const finialMesh = markNamedPart(makeMesh('scales_crown_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Articulated Balance Beam (Zeroed lever_pivot -> lever_tilt_offset)
  const maxTiltDeg = 16;
  const tiltRad = -tiltBalance * (maxTiltDeg * Math.PI / 180);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: (tiltBalance + 1.0) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0, 0, tiltRad] });

  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0],
    [0, 0.026 * S],
    [0.028 * S, 0],
    [0, -0.026 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const beamBoss = markNamedPart(makeMesh('scales_fulcrum_boss', bossGeo, matBrass));
  leverOffset.add(beamBoss);
  bossGeo.dispose();

  const axlePinGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.009 * S, -0.028 * S],
    [0.009 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 10, null, 35);
  const axlePin = makeMesh('scales_fulcrum_axle', axlePinGeo, matSteel);
  axlePin.rotation.x = Math.PI * 0.5;
  leverOffset.add(axlePin);
  axlePinGeo.dispose();

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.007 * S, 0],
    [0.007 * S, 0],
    [0.003 * S, -0.072 * S],
    [0, -0.092 * S],
    [-0.003 * S, -0.072 * S]
  ], 0.006 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('scales_pointer_needle', needleGeo, matSteel));
  needleMesh.position.set(0, -0.008 * S, L.rColUpper + 0.019 * S);
  leverOffset.add(needleMesh);
  needleGeo.dispose();

  const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
  const tipGem = makeMesh('scales_needle_gem', tipGemGeo, matGem, false);
  tipGem.position.set(0, -0.088 * S, L.rColUpper + 0.023 * S);
  leverOffset.add(tipGem);
  tipGemGeo.dispose();

  const armEndRingGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 12);
  const panOffsets = {};

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const armPts = [
      [sgn * 0.018 * S, 0.002 * S, 0],
      [sgn * (L.beamHalfW * 0.30), 0.020 * S, 0],
      [sgn * (L.beamHalfW * 0.65), 0.008 * S, 0],
      [sgn * (L.beamHalfW * 0.92), -0.004 * S, 0],
      [sgn * L.beamHalfW, L.hookDropY + 0.008 * S, 0]
    ];
    const armGeo = makeTaperedTube(
      armPts,
      [0.014 * S, 0.012 * S, 0.010 * S, 0.0085 * S, 0.0075 * S],
      lodSeg(16, 10),
      lodSeg(10, 6),
      { profile: 'round', capEnds: true }
    );
    const armMesh = markNamedPart(makeMesh(`scales_beam_arm_${sideTag}`, armGeo, matBrass));
    leverOffset.add(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [sgn * 0.022 * S, -0.014 * S, 0],
      [sgn * (L.beamHalfW * 0.24), -0.024 * S, 0],
      [sgn * (L.beamHalfW * 0.44), -0.006 * S, 0],
      [sgn * (L.beamHalfW * 0.56), 0.007 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(
      scrollPts,
      [0.006 * S, 0.0055 * S, 0.0045 * S, 0.004 * S],
      lodSeg(12, 8),
      6,
      { profile: 'round', capEnds: true }
    );
    const scrollMesh = makeMesh(`scales_beam_scroll_${sideTag}`, scrollGeo, matTrim);
    leverOffset.add(scrollMesh);
    scrollGeo.dispose();

    const tipRing = makeMesh(`scales_beam_ring_${sideTag}`, armEndRingGeo, matTrim);
    tipRing.position.set(sgn * L.beamHalfW, L.hookDropY + 0.004 * S, 0);
    leverOffset.add(tipRing);

    // 4. Gravity-Plumb Hanging Pan Assembly (Zeroed pan_*_pivot -> counter-rotated offset)
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${sideTag}_pivot`, leverOffset, [sgn * L.beamHalfW, L.hookDropY, 0], {
      role: 'pan_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-22, 22] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${sideTag}_plumb_offset`, { rot: [0, 0, -tiltRad] });
    panOffsets[sideTag] = panOffset;

    const clevisGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
    const clevis = makeMesh(`scales_pan_clevis_${sideTag}`, clevisGeo, matSteel);
    clevis.rotation.y = Math.PI * 0.5;
    clevis.position.set(0, -0.008 * S, 0);
    panOffset.add(clevis);
    clevisGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const lugGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let ci = 0; ci < 3; ci++) {
      const a = (ci * Math.PI * 2) / 3 + (sideTag === 'l' ? Math.PI / 6 : -Math.PI / 6);
      const lugX = Math.cos(a) * (L.rPan * 0.94);
      const lugZ = Math.sin(a) * (L.rPan * 0.94);
      const pTop = [0, -0.014 * S, 0];
      const pBot = [lugX, L.panRimY + 0.002 * S, lugZ];

      makeStrutBetween(`scales_chain_${sideTag}_${ci + 1}`, pTop, pBot, 0.0032 * S, matTrim, {
        embed: 0.006 * S,
        radialSeg: 6,
        parent: panOffset
      });

      const bead = makeMesh(`scales_chain_bead_${sideTag}_${ci + 1}`, beadGeo, matBrass);
      bead.position.set(
        (pTop[0] + pBot[0]) * 0.5,
        (pTop[1] + pBot[1]) * 0.5,
        (pTop[2] + pBot[2]) * 0.5
      );
      panOffset.add(bead);

      const lug = makeMesh(`scales_pan_lug_${sideTag}_${ci + 1}`, lugGeo, matTrim);
      lug.position.set(lugX, L.panRimY + 0.003 * S, lugZ);
      panOffset.add(lug);
    }
    beadGeo.dispose();
    lugGeo.dispose();

    // Watertight Double-Walled Concave Brass Dish
    const dishGeo = makeLatheProfile([
      [0, L.panRimY - L.panDepth],
      [L.rPan * 0.55, L.panRimY - L.panDepth + 0.003 * S],
      [L.rPan * 0.88, L.panRimY - L.panDepth * 0.42],
      [L.rPan * 1.03, L.panRimY - 0.003 * S],
      [L.rPan * 1.04, L.panRimY + 0.005 * S],
      [L.rPan * 0.94, L.panRimY + 0.006 * S],
      [L.rPan * 0.82, L.panRimY - L.panDepth * 0.36],
      [L.rPan * 0.48, L.panRimY - L.panDepth + 0.009 * S],
      [0, L.panRimY - L.panDepth + 0.009 * S]
    ], segLathe, null, 34);
    const dishMesh = markNamedPart(makeMesh(`scales_pan_dish_${sideTag}`, dishGeo, matBrass));
    panOffset.add(dishMesh);
    dishGeo.dispose();

    const panInlayGeo = makeLatheProfile([
      [0, L.panInnerY - 0.002 * S],
      [L.rPan * 0.50, L.panInnerY - 0.002 * S],
      [L.rPan * 0.48, L.panInnerY + 0.003 * S],
      [0, L.panInnerY + 0.003 * S]
    ], segSmall, null, 35);
    const panInlay = makeMesh(`scales_pan_felt_${sideTag}`, panInlayGeo, matVelvet);
    panOffset.add(panInlay);
    panInlayGeo.dispose();
  }
  armEndRingGeo.dispose();

  // 5. Optional Turned Brass Calibration Weights (Structure Knob)
  if (L.hasCalibrationWeights) {
    const makeWeightGeo = (rBody, hBody) => makeLatheProfile([
      [0, 0],
      [rBody, 0],
      [rBody * 0.96, hBody * 0.72],
      [rBody * 0.58, hBody * 0.80],
      [rBody * 0.42, hBody * 0.88],
      [rBody * 0.62, hBody * 0.96],
      [rBody * 0.38, hBody],
      [0, hBody]
    ], segSmall, null, 36);

    const wLargeGeo = makeWeightGeo(0.022 * S, 0.044 * S);
    const wMedGeo = makeWeightGeo(0.016 * S, 0.032 * S);
    const wSmallGeo = makeWeightGeo(0.012 * S, 0.024 * S);

    const wLeft = markNamedPart(makeMesh('scales_weight_pan_l_1', wLargeGeo, matSteel));
    wLeft.position.set(0, L.panInnerY + 0.001 * S, 0);
    panOffsets.l.add(wLeft);

    const wRight1 = markNamedPart(makeMesh('scales_weight_pan_r_1', wMedGeo, matBrass));
    wRight1.position.set(-0.016 * S, L.panInnerY + 0.001 * S, 0.008 * S);
    panOffsets.r.add(wRight1);

    const wRight2 = makeMesh('scales_weight_pan_r_2', wSmallGeo, matSteel);
    wRight2.position.set(0.017 * S, L.panInnerY + 0.001 * S, -0.009 * S);
    panOffsets.r.add(wRight2);

    const wPlinth = makeMesh('scales_weight_reserve', wSmallGeo, matTrim);
    wPlinth.position.set(L.rPlinth * 0.52, L.plinthH + 0.002 * S, L.rPlinth * 0.38);
    animGroup.add(wPlinth);

    wLargeGeo.dispose();
    wMedGeo.dispose();
    wSmallGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Colliders
  addSocket('slot_1', panOffsets.l, [0, L.panInnerY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', panOffsets.r, [0, L.panInnerY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, colMesh], {
    name: 'col_scales_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_scales_beam_envelope',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.fulcrumY + (L.fulcrumY + L.panRimY - L.panDepth)) * 0.5, 0],
    halfExtents: [L.beamHalfW + L.rPan, (L.chainDropH + L.panDepth + 0.04 * S) * 0.5, L.rPan + 0.015 * S],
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