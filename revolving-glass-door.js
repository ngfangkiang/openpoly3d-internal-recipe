// Asset: revolving_glass_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked architectural revolving glass door with curved drum enclosure & 360-deg rotor_pivot.

export const meta = {
  id: 'revolving_glass_door',
  name: 'Revolving Glass Door',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'revolving_entry', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['building', 'modular', 'door', 'revolving', 'glass', 'lobby', 'hotel', 'office'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular wall mating face at X=-1.0m',
    snap_right: 'Right 2m modular wall mating face at X=+1.0m',
    roof_mount: 'Top center of canopy drum for signage, awnings, or upper facade modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_brass',
      options: ['grand_brass', 'brushed_steel', 'obsidian_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    wingCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasCanopySign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spinPhase: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.125
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Brass Hotel Lobby',
      values: { colorway: 'grand_brass', accentColor: '', wallHeight: 3.0, wingCount: 4, hasCanopySign: true, spinPhase: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 3-Wing Steel Entry',
      values: { colorway: 'brushed_steel', accentColor: '', wallHeight: 2.6, wingCount: 3, hasCanopySign: false, spinPhase: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Corporate Atrium',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', wallHeight: 3.4, wingCount: 4, hasCanopySign: true, spinPhase: 0.25, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Evening Hotel Entry',
      values: { colorway: 'obsidian_modern', accentColor: '#FF9E2C', wallHeight: 3.0, wingCount: 4, hasCanopySign: false, spinPhase: 0.375, nightMode: true }
    },
    alt_silhouette: {
      label: 'Obsidian 3-Wing Boutique',
      values: { colorway: 'obsidian_modern', accentColor: '#00E5FF', wallHeight: 3.2, wingCount: 3, hasCanopySign: true, spinPhase: 0.125, nightMode: false }
    }
  },
  relatedAssets: [
    'modular_lobby_window_wall',
    'hotel_concierge_desk',
    'brass_stanchion_barrier',
    'lobby_canopy_awning'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_brass', 'brushed_steel', 'obsidian_modern'], 'grand_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const wingCount = clampInt(options.wingCount, 3, 4, 4);
  const hasCanopySign = options.hasCanopySign !== undefined ? Boolean(options.hasCanopySign) : true;
  const spinPhase = clamp(options.spinPhase, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, wingCount, hasCanopySign, spinPhase, nightMode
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
    grand_brass: {
      stone: '#D8D1C5',
      frame: '#D4A24C',
      trim: '#4A3F35',
      floor: '#383D45',
      glass: '#A9DCF4',
      glow: '#FFAE42',
      signBg: '#2B241D'
    },
    brushed_steel: {
      stone: '#C8CFD8',
      frame: '#B8C4D0',
      trim: '#3D4652',
      floor: '#2F353E',
      glass: '#9AD4F5',
      glow: '#E6F4FF',
      signBg: '#1F2630'
    },
    obsidian_modern: {
      stone: '#5B626E',
      frame: '#3A414A',
      trim: '#C89B54',
      floor: '#262B32',
      glass: '#88C8E8',
      glow: '#FF9E2C',
      signBg: '#1A1E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const doorH = Math.min(2.24, wallHeight - 0.36);
  const canopyH = wallHeight - doorH;
  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    wallD: 0.34,
    pierW: 0.22,
    dadoH: 0.36,
    corniceH: 0.14,
    doorH,
    canopyH,
    rDrumOuter: 0.86,
    rDrumInner: 0.80,
    rGlassMid: 0.83,
    rSpindle: 0.075,
    rWing: 0.775,
    baseRingH: 0.042,
    wingBotY: 0.052,
    wingTopY: doorH - 0.022,
    wingCount,
    hasCanopySign,
    spinRad: spinPhase * Math.PI * 0.5,
    arcHalfRad: (43 * Math.PI) / 180
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matStone = makeMat('mat_door_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    aoYRange: [0, L.wallH]
  });
  const matFrame = makeMat('mat_door_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_door_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.44,
    hdrMetalness: 0.74,
    aoYRange: [0, L.wallH]
  });
  const matFloor = makeMat('mat_door_floor', 'stone_mineral', {
    color: pal.floor,
    roughness: 0.78,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_door_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_door_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.frame;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.glow;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAND LOBBY', w * 0.5, h * 0.52, w - 64);
  }, {
    width: 512,
    height: 128,
    roughness: 0.34,
    metalness: 0.18,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
    if (matByName.mat_door_frame) matByName.mat_door_frame.color.set(p.frame);
    if (matByName.mat_door_trim) matByName.mat_door_trim.color.set(p.trim);
    if (matByName.mat_door_floor) matByName.mat_door_floor.color.set(p.floor);
    if (matByName.mat_door_glass) matByName.mat_door_glass.color.set(p.glass);
    if (matByName.mat_door_glow) {
      matByName.mat_door_glow.color.set(gHex);
      setDayEmissive(matByName.mat_door_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_door_glow, gHex, 1.55);
    }
    if (matByName.mat_door_sign_decal) {
      setDayEmissive(matByName.mat_door_sign_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_door_sign_decal, gHex, 0.65);
    }
  });

  const makeArcPts = (rIn, rOut, centerAng, halfSpan, steps) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = centerAng - halfSpan + (2 * halfSpan * i) / steps;
      pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    for (let i = steps; i >= 0; i--) {
      const a = centerAng - halfSpan + (2 * halfSpan * i) / steps;
      pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    return pts;
  };

  // --- 1. Modular 2.000m Wall Piers, Cornice & Threshold Base ---
  const pierH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.036, 0.010, 1, smoothVal);
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.doorH, L.wallD + 0.056, 0.010, 1, smoothVal));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, pierH * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matFrame);
    pilaster.position.set(sgn * (L.wallW * 0.5 - L.pierW + 0.03), L.doorH * 0.5, 0);
    animGroup.add(pilaster);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  pilasterGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matStone));
  cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const corniceTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.036, L.wallD + 0.085, 0.008, 1, smoothVal));
  const corniceTrim = makeMesh('wall_cornice_trim', corniceTrimGeo, matFrame);
  corniceTrim.position.set(0, L.wallH - L.corniceH - 0.018, 0);
  animGroup.add(corniceTrim);
  corniceTrimGeo.dispose();

  const floorDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rDrumOuter + 0.055, 0],
    [L.rDrumOuter + 0.055, 0.018],
    [L.rDrumOuter + 0.032, L.baseRingH],
    [0, L.baseRingH]
  ], lodSeg(28, 18));
  const floorDisc = markNamedPart(makeMesh('door_threshold_floor', floorDiscGeo, matFloor));
  animGroup.add(floorDisc);
  floorDiscGeo.dispose();

  const brassTrackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.002],
    [L.rDrumOuter + 0.068, 0.002],
    [L.rDrumOuter + 0.068, 0.022],
    [L.rDrumOuter + 0.044, 0.032],
    [0, 0.032]
  ], lodSeg(28, 18)));
  const brassTrack = makeMesh('door_threshold_bezel', brassTrackGeo, matFrame);
  animGroup.add(brassTrack);
  brassTrackGeo.dispose();

  // --- 2. Curved Cylindrical Glass Drum Enclosure (+X / -X Arcs; +Z / -Z Open) ---
  const arcSteps = lodSeg(10, 6);
  const kickH = 0.14;
  const topRingH = 0.075;
  const glassH = L.doorH - kickH - topRingH - L.baseRingH;
  const glassBotY = L.baseRingH + kickH;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const centerAng = sgn > 0 ? 0 : Math.PI;

    const kickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeArcPts(L.rDrumInner, L.rDrumOuter, centerAng, L.arcHalfRad, arcSteps),
      kickH, 0.006, { axis: 'y', bevelSegments: 1 }
    ));
    const kickMesh = markNamedPart(makeMesh(`drum_kickrail_${tag}`, kickGeo, matTrim));
    kickMesh.position.set(0, L.baseRingH + kickH * 0.5, 0);
    animGroup.add(kickMesh);
    kickGeo.dispose();

    const topGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeArcPts(L.rDrumInner, L.rDrumOuter, centerAng, L.arcHalfRad, arcSteps),
      topRingH, 0.006, { axis: 'y', bevelSegments: 1 }
    ));
    const topMesh = markNamedPart(makeMesh(`drum_top_rail_${tag}`, topGeo, matFrame));
    topMesh.position.set(0, L.doorH - topRingH * 0.5, 0);
    animGroup.add(topMesh);
    topGeo.dispose();

    const midGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeArcPts(L.rDrumInner + 0.008, L.rDrumOuter + 0.006, centerAng, L.arcHalfRad, arcSteps),
      0.036, 0.004, { axis: 'y', bevelSegments: 1 }
    ));
    const midMesh = makeMesh(`drum_mid_transom_${tag}`, midGeo, matFrame);
    midMesh.position.set(0, L.baseRingH + L.doorH * 0.50, 0);
    animGroup.add(midMesh);
    midGeo.dispose();

    const drumGlassGeo = makeBeveledExtrude(
      makeArcPts(L.rGlassMid - 0.009, L.rGlassMid + 0.009, centerAng, L.arcHalfRad - 0.025, arcSteps),
      glassH + 0.012, 0.002, { axis: 'y', bevelSegments: 1 }
    );
    const drumGlass = markNamedPart(makeMesh(`drum_glass_${tag}`, drumGlassGeo, matGlass, false));
    drumGlass.position.set(0, glassBotY + glassH * 0.5, 0);
    animGroup.add(drumGlass);
    drumGlassGeo.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.doorH - L.baseRingH + 0.012, 0.056, 0.008, 1, smoothVal));
    for (const [mIdx, angOff] of [[1, -L.arcHalfRad], [2, 0], [3, L.arcHalfRad]]) {
      const a = centerAng + angOff;
      const mul = makeMesh(`drum_mullion_${tag}_${mIdx}`, mullionGeo, matFrame);
      mul.position.set(Math.cos(a) * L.rGlassMid, L.baseRingH + (L.doorH - L.baseRingH) * 0.5, Math.sin(a) * L.rGlassMid);
      mul.rotation.y = -a;
      animGroup.add(mul);
    }
    mullionGeo.dispose();
  }

  // --- 3. Cylindrical Canopy Drum, Soffit Downlights & Roof Mechanical Housing ---
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.doorH],
    [L.rDrumOuter + 0.028, L.doorH],
    [L.rDrumOuter + 0.042, L.doorH + 0.032],
    [L.rDrumOuter + 0.032, L.doorH + 0.064],
    [L.rDrumOuter + 0.032, L.wallH - 0.085],
    [L.rDrumOuter + 0.054, L.wallH - 0.048],
    [L.rDrumOuter + 0.054, L.wallH - 0.016],
    [L.rDrumOuter + 0.020, L.wallH - 0.016],
    [0, L.wallH - 0.016]
  ], lodSeg(28, 18)));
  const canopyMesh = markNamedPart(makeMesh('door_canopy_drum', canopyGeo, matFrame));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyBandGeo = makeLatheProfile([
    [0, L.doorH + 0.072],
    [L.rDrumOuter + 0.038, L.doorH + 0.072],
    [L.rDrumOuter + 0.038, L.wallH - 0.095],
    [0, L.wallH - 0.095]
  ], lodSeg(28, 18));
  const canopyBand = makeMesh('door_canopy_fascia_band', canopyBandGeo, matTrim);
  animGroup.add(canopyBand);
  canopyBandGeo.dispose();

  const roofHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.055, 0.44, 0.012, 1, smoothVal));
  const roofHousing = markNamedPart(makeMesh('canopy_motor_housing', roofHousingGeo, matTrim));
  roofHousing.position.set(0, L.wallH - 0.016 + 0.022, 0);
  animGroup.add(roofHousing);
  roofHousingGeo.dispose();

  const louverGeo = makeRoundedBox(0.42, 0.014, 0.042, 0.004, 1, smoothVal);
  for (const [li, lz] of [[1, -0.11], [2, 0], [3, 0.11]]) {
    const louver = makeMesh(`roof_vent_louver_${li}`, louverGeo, matFrame);
    louver.position.set(0, L.wallH + 0.034, lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, -0.012],
    [0.052, -0.012],
    [0.052, 0.004],
    [0, 0.004]
  ], lodSeg(12, 8));
  const lensGeo = makeLatheProfile([
    [0, -0.016],
    [0.036, -0.016],
    [0.036, -0.004],
    [0, -0.004]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const lx = Math.cos(a) * 0.52;
    const lz = Math.sin(a) * 0.52;
    const bezel = makeMesh(`soffit_light_bezel_${i + 1}`, bezelGeo, matTrim);
    bezel.position.set(lx, L.doorH, lz);
    const lens = makeMesh(`soffit_light_lens_${i + 1}`, lensGeo, matGlow, false);
    lens.position.set(lx, L.doorH, lz);
    animGroup.add(bezel, lens);
  }
  bezelGeo.dispose();
  lensGeo.dispose();

  if (L.hasCanopySign) {
    const signH = Math.min(0.22, L.canopyH * 0.58);
    const signY = L.doorH + L.canopyH * 0.52;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, signH, 0.052, 0.010, 1, smoothVal));

    const frontSign = markNamedPart(makeMesh('canopy_front_sign', signGeo, matFrame));
    frontSign.position.set(0, signY, L.rDrumOuter + 0.048);
    animGroup.add(frontSign);

    const rearSign = markNamedPart(makeMesh('canopy_rear_sign', signGeo, matFrame));
    rearSign.position.set(0, signY, -(L.rDrumOuter + 0.048));
    animGroup.add(rearSign);
    signGeo.dispose();

    mountSurfaceDecal('canopy_front_sign_decal', frontSign, matSignDecal, [0.76, signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('canopy_rear_sign_decal', rearSign, matSignDecal, [0.76, signH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const sconceBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.24, 0.062, 0.010, 1, smoothVal));
    const sconceGlowGeo = makeRoundedBox(0.042, 0.16, 0.022, 0.006, 1, smoothVal);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * (L.wallW * 0.5 - L.pierW * 0.52);
      const sconce = makeMesh(`pier_sconce_${tag}`, sconceBodyGeo, matFrame);
      sconce.position.set(sx, L.doorH * 0.84, L.wallD * 0.5 + 0.026);
      const sGlow = makeMesh(`pier_sconce_glow_${tag}`, sconceGlowGeo, matGlow, false);
      sGlow.position.set(sx, L.doorH * 0.84, L.wallD * 0.5 + 0.052);
      animGroup.add(sconce, sGlow);
    }
    sconceBodyGeo.dispose();
    sconceGlowGeo.dispose();
  }

  // --- 4. Central 360-Deg Rotating Door Assembly (rotor_pivot -> rotor_spin_offset) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
    role: 'revolving_door_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, L.spinRad, 0] });

  const spindleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseRingH - 0.005],
    [L.rSpindle + 0.036, L.baseRingH - 0.005],
    [L.rSpindle + 0.036, L.baseRingH + 0.048],
    [L.rSpindle, L.baseRingH + 0.068],
    [L.rSpindle, L.doorH * 0.50 - 0.04],
    [L.rSpindle + 0.016, L.doorH * 0.50],
    [L.rSpindle, L.doorH * 0.50 + 0.04],
    [L.rSpindle, L.doorH - 0.055],
    [L.rSpindle + 0.036, L.doorH - 0.036],
    [L.rSpindle + 0.036, L.doorH + 0.015],
    [0, L.doorH + 0.015]
  ], lodSeg(16, 12)));
  const spindleMesh = markNamedPart(makeMesh('rotor_spindle_column', spindleGeo, matFrame));
  rotorOffset.add(spindleMesh);
  spindleGeo.dispose();

  const wingInnerX = L.rSpindle - 0.012;
  const wingSpan = L.rWing - wingInnerX;
  const wingCenterX = wingInnerX + wingSpan * 0.5;
  const wingH = L.wingTopY - L.wingBotY;
  const wingKickH = 0.16;
  const wingTopRailH = 0.065;
  const wingStileW = 0.046;
  const wingGlassW = wingSpan - wingStileW - 0.016;
  const wingGlassH = wingH - wingKickH - wingTopRailH + 0.012;

  const wTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingSpan, wingTopRailH, 0.044, 0.006, 1, smoothVal));
  const wKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingSpan, wingKickH, 0.048, 0.006, 1, smoothVal));
  const wStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingStileW, wingH, 0.044, 0.006, 1, smoothVal));
  const wSealGeo = makeRoundedBox(0.014, wingH - 0.016, 0.022, 0.004, 1, smoothVal);
  const wGlassGeo = makeRoundedBox(wingGlassW, wingGlassH, 0.014, 0.002, 1, 2.2);
  const wBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingSpan * 0.62, 0.028, 0.024, 0.008, 1, smoothVal));
  const wPostGeo = makeRoundedBox(0.022, 0.024, 0.048, 0.004, 1, smoothVal);
  const wStripeGeo = makeRoundedBox(wingGlassW - 0.008, 0.042, 0.019, 0.002, 1, 2.2);

  for (let i = 0; i < L.wingCount; i++) {
    const wingAngle = (i / L.wingCount) * Math.PI * 2 + Math.PI / 4;
    const wg = makeGroup(`door_wing_${i + 1}_group`);
    wg.rotation.y = wingAngle;
    rotorOffset.add(wg);

    const topRail = makeMesh(`wing_${i + 1}_top_rail`, wTopGeo, matFrame);
    topRail.position.set(wingCenterX, L.wingTopY - wingTopRailH * 0.5, 0);
    wg.add(topRail);

    const kickPlate = makeMesh(`wing_${i + 1}_kickplate`, wKickGeo, matTrim);
    kickPlate.position.set(wingCenterX, L.wingBotY + wingKickH * 0.5, 0);
    wg.add(kickPlate);

    const outerStile = markNamedPart(makeMesh(`wing_${i + 1}_outer_stile`, wStileGeo, matFrame));
    outerStile.position.set(L.rWing - wingStileW * 0.5, L.wingBotY + wingH * 0.5, 0);
    wg.add(outerStile);

    const sweepSeal = makeMesh(`wing_${i + 1}_rubber_seal`, wSealGeo, matTrim);
    sweepSeal.position.set(L.rWing + 0.005, L.wingBotY + wingH * 0.5, 0);
    wg.add(sweepSeal);

    const pane = markNamedPart(makeMesh(`wing_${i + 1}_glass_pane`, wGlassGeo, matGlass, false));
    pane.position.set(wingInnerX + wingGlassW * 0.5 + 0.008, L.wingBotY + wingKickH + wingGlassH * 0.5 - 0.006, 0);
    wg.add(pane);

    const safetyBar = makeMesh(`wing_${i + 1}_mid_bar`, wStripeGeo, matFrame);
    safetyBar.position.set(wingInnerX + wingGlassW * 0.5 + 0.008, 1.04, 0);
    wg.add(safetyBar);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const pushBar = makeMesh(`wing_${i + 1}_pushbar_${fTag}`, wBarGeo, matFrame);
      pushBar.position.set(wingCenterX + 0.04, 1.04, sz * 0.056);
      wg.add(pushBar);

      for (const [pi, px] of [[1, wingCenterX - 0.14], [2, wingCenterX + 0.22]]) {
        const post = makeMesh(`wing_${i + 1}_bar_post_${fTag}_${pi}`, wPostGeo, matTrim);
        post.position.set(px, 1.04, sz * 0.032);
        wg.add(post);
      }
    }
  }
  wTopGeo.dispose();
  wKickGeo.dispose();
  wStileGeo.dispose();
  wSealGeo.dispose();
  wGlassGeo.dispose();
  wBarGeo.dispose();
  wPostGeo.dispose();
  wStripeGeo.dispose();

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('roof_mount', animGroup, [0, L.wallH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_drum_left',
    type: 'box',
    parentNode: animGroup,
    center: [0.84, L.doorH * 0.5, 0],
    halfExtents: [0.16, L.doorH * 0.5, 0.62],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_drum_right',
    type: 'box',
    parentNode: animGroup,
    center: [-0.84, L.doorH * 0.5, 0],
    halfExtents: [0.16, L.doorH * 0.5, 0.62],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_canopy_top',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.doorH + L.canopyH * 0.5, 0],
    halfExtents: [1.0, L.canopyH * 0.5, L.rDrumOuter + 0.05],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_rotor_spindle',
    type: 'capsule',
    parentNode: rotorPivot,
    center: [0, L.doorH * 0.5, 0],
    radius: L.rSpindle + 0.03,
    height: L.doorH,
    axis: 'y',
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}