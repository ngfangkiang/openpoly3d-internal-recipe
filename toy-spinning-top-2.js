// Asset: toy_spinning_top | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi turned-wood & brass toy spinning top with rotary gyro core, optional flywheel fins & launch cord.
// Rig: handheld_showcase + autonomous rotor_pivot (Y spin) & core_pivot | Pivot: bottom-center (auto-bottom).

export const meta = {
  id: 'toy_spinning_top',
  name: 'Toy Spinning Top',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'rotary_toy', 'customizable_colorway'],
  sceneTags: ['toy', 'spinning_top', 'boardgame', 'pickup', 'wood', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass grip point for character pickup or tabletop placement',
    vfx_trail: 'Equatorial rim anchor for high-speed spin ribbon or spark trails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'royal_lacquer', 'cyber_gyro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasFlywheelFins: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPullCord: {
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
      label: 'Classic Carnival Top',
      values: { colorway: 'classic_carnival', accentColor: '', bodyWidth: 1.0, hasFlywheelFins: true, hasPullCord: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Wooden Top',
      values: { colorway: 'royal_lacquer', accentColor: '', bodyWidth: 0.85, hasFlywheelFins: false, hasPullCord: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Gyro',
      values: { colorway: 'classic_carnival', accentColor: '', bodyWidth: 1.22, hasFlywheelFins: true, hasPullCord: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Cyber Gyro',
      values: { colorway: 'cyber_gyro', accentColor: '#00E5FF', bodyWidth: 1.05, hasFlywheelFins: true, hasPullCord: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Lacquer Cord Top',
      values: { colorway: 'royal_lacquer', accentColor: '#FF9E2C', bodyWidth: 1.15, hasFlywheelFins: false, hasPullCord: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_dice_set',
    'painted_chess_knight',
    'vintage_jack_in_box',
    'brass_windup_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'royal_lacquer', 'cyber_gyro'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.85, 1.25, 1.0);
  const hasFlywheelFins = options.hasFlywheelFins !== undefined ? Boolean(options.hasFlywheelFins) : true;
  const hasPullCord = options.hasPullCord !== undefined ? Boolean(options.hasPullCord) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasFlywheelFins, hasPullCord, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_carnival: {
      wood: '#A67242',
      paintMain: '#C93B4B',
      paintAccent: '#FFF6E5',
      brass: '#D4A24C',
      steel: '#4B5563',
      cord: '#E2C285',
      core: '#FF9E2C'
    },
    royal_lacquer: {
      wood: '#7A4C2A',
      paintMain: '#2F6FD6',
      paintAccent: '#E6B84C',
      brass: '#E2B454',
      steel: '#3A414A',
      cord: '#D4B483',
      core: '#FF3B6B'
    },
    cyber_gyro: {
      wood: '#4A5260',
      paintMain: '#283244',
      paintAccent: '#3B8C5A',
      brass: '#B8C4D0',
      steel: '#2E333B',
      cord: '#8E99A8',
      core: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const coreHex = resolveHex(accentColor, pal.core);

  const rBelly = 0.155 * S * bodyWidth;
  const rCollar = 0.042 * S * Math.sqrt(bodyWidth);
  const rCrown = rBelly * 0.68;
  const rStem = 0.028 * S;
  const rFinial = 0.044 * S;
  const rFlywheel = rBelly + 0.036 * S;
  const tipH = 0.048 * S;
  const collarH = 0.024 * S;
  const equatorY = 0.205 * S;
  const crownY = 0.275 * S;
  const stemTopY = 0.375 * S;
  const finialTopY = 0.435 * S;
  const L = strictLayout({
    S, bodyWidth, rBelly, rCollar, rCrown, rStem, rFinial, rFlywheel,
    tipH, collarH, equatorY, crownY, stemTopY, finialTopY,
    rOuter: hasFlywheelFins ? rFlywheel + 0.012 * S : rBelly + 0.012 * S
  });

  const matWood = makeMat('mat_top_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoAxis: 'y'
  });
  const matPaintMain = makeMat('mat_top_paint_main', 'primary_surface', {
    color: pal.paintMain, roughness: 0.36, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.20, aoAxis: 'y'
  });
  const matPaintAccent = makeMat('mat_top_paint_accent', 'secondary_trim', {
    color: pal.paintAccent, roughness: 0.38, metalness: 0.04, clearcoat: 0.38, clearcoatRoughness: 0.22, aoAxis: 'y'
  });
  const matBrass = makeMat('mat_top_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_top_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matCord = makeMat('mat_top_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCoreGem = makeMat('mat_top_core_gem', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCrownDecal = makeCanvasDecal('mat_top_crown_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    const wedges = 8;
    for (let i = 0; i < wedges; i++) {
      const a0 = (i / wedges) * Math.PI * 2;
      const a1 = ((i + 0.5) / wedges) * Math.PI * 2;
      ctx2d.fillStyle = i % 2 === 0 ? '#C93B4B' : '#2F6FD6';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rMax * 0.90, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const gHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_top_wood) matByName.mat_top_wood.color.set(p.wood);
    if (matByName.mat_top_paint_main) matByName.mat_top_paint_main.color.set(p.paintMain);
    if (matByName.mat_top_paint_accent) matByName.mat_top_paint_accent.color.set(p.paintAccent);
    if (matByName.mat_top_brass) matByName.mat_top_brass.color.set(p.brass);
    if (matByName.mat_top_steel) matByName.mat_top_steel.color.set(p.steel);
    if (matByName.mat_top_cord) matByName.mat_top_cord.color.set(p.cord);
    if (matByName.mat_top_core_gem) {
      matByName.mat_top_core_gem.color.set(gHex);
      setDayEmissive(matByName.mat_top_core_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_top_core_gem, gHex, 1.45);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
    role: 'top_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 140, spinAxis: 'y' }
  }));

  const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.004 * S],
    [0.015 * S, 0.015 * S],
    [L.rCollar * 0.76, L.tipH],
    [0, L.tipH + 0.012 * S]
  ], 16));
  rotorPivot.add(markNamedPart(makeMesh('top_bearing_tip', tipGeo, matSteel)));
  tipGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tipH - 0.006 * S],
    [L.rCollar * 0.88, L.tipH - 0.006 * S],
    [L.rCollar * 1.06, L.tipH + L.collarH * 0.45],
    [L.rCollar * 0.96, L.tipH + L.collarH],
    [0, L.tipH + L.collarH + 0.008 * S]
  ], 18));
  rotorPivot.add(markNamedPart(makeMesh('top_lower_collar', collarGeo, matBrass)));
  collarGeo.dispose();

  const evalBodyR = (y) => {
    const y0 = L.tipH + L.collarH * 0.65;
    const u = Math.max(0, Math.min(1, (y - y0) / (L.equatorY - y0)));
    return L.rCollar * 0.92 + (L.rBelly - L.rCollar * 0.92) * Math.pow(u, 0.78);
  };

  const bodyGeo = makeLatheProfile([
    [0, L.tipH + L.collarH * 0.60],
    [L.rCollar * 0.92, L.tipH + L.collarH * 0.65],
    [evalBodyR(0.105 * S), 0.105 * S],
    [evalBodyR(0.148 * S), 0.148 * S],
    [L.rBelly * 0.96, 0.184 * S],
    [L.rBelly, L.equatorY],
    [L.rBelly * 0.96, 0.228 * S],
    [L.rBelly * 0.84, 0.254 * S],
    [L.rCrown, L.crownY],
    [0, L.crownY]
  ], 24);
  const bodyMesh = markNamedPart(makeMesh('top_body_main', bodyGeo, matWood));
  rotorPivot.add(bodyMesh);
  bodyGeo.dispose();

  const lowerBandY0 = 0.132 * S;
  const lowerBandY1 = 0.160 * S;
  const lowerBandGeo = makeLatheProfile([
    [evalBodyR(lowerBandY0) - 0.004 * S, lowerBandY0],
    [evalBodyR(lowerBandY0) + 0.006 * S, lowerBandY0 + 0.004 * S],
    [evalBodyR(lowerBandY1) + 0.006 * S, lowerBandY1 - 0.004 * S],
    [evalBodyR(lowerBandY1) - 0.004 * S, lowerBandY1],
    [evalBodyR(lowerBandY0) - 0.004 * S, lowerBandY0]
  ], 24);
  rotorPivot.add(makeMesh('top_stripe_lower', lowerBandGeo, matPaintAccent));
  lowerBandGeo.dispose();

  const eqBandGeo = makeLatheProfile([
    [L.rBelly * 0.92, 0.180 * S],
    [L.rBelly + 0.006 * S, 0.188 * S],
    [L.rBelly + 0.008 * S, L.equatorY],
    [L.rBelly + 0.006 * S, 0.224 * S],
    [L.rBelly * 0.92, 0.232 * S],
    [L.rBelly * 0.92, 0.180 * S]
  ], 24);
  rotorPivot.add(markNamedPart(makeMesh('top_stripe_equator', eqBandGeo, matPaintMain)));
  eqBandGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly + 0.002 * S, L.equatorY - 0.011 * S],
    [L.rBelly + 0.014 * S, L.equatorY - 0.007 * S],
    [L.rBelly + 0.014 * S, L.equatorY + 0.007 * S],
    [L.rBelly + 0.002 * S, L.equatorY + 0.011 * S],
    [L.rBelly + 0.002 * S, L.equatorY - 0.011 * S]
  ], 24));
  rotorPivot.add(markNamedPart(makeMesh('top_rim_ring', rimGeo, matBrass)));
  rimGeo.dispose();

  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const riv = makeMesh(`top_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(a) * (L.rBelly + 0.013 * S), L.equatorY, Math.sin(a) * (L.rBelly + 0.013 * S));
    rotorPivot.add(riv);
  }
  rivetGeo.dispose();

  const crownDeckGeo = makeLatheProfile([
    [0, L.crownY - 0.006 * S],
    [L.rCrown * 0.96, L.crownY - 0.006 * S],
    [L.rCrown * 0.92, L.crownY + 0.010 * S],
    [0, L.crownY + 0.010 * S]
  ], 24);
  const crownDeckMesh = markNamedPart(makeMesh('top_crown_deck', crownDeckGeo, matPaintAccent));
  rotorPivot.add(crownDeckMesh);
  crownDeckGeo.dispose();

  const decalDiam = L.rCrown * 1.66;
  mountSurfaceDecal('top_crown_decal', crownDeckMesh, matCrownDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  const pipBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 10));
  const pipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rPip = L.rBelly * 0.88;
    const px = Math.cos(a) * rPip;
    const pz = Math.sin(a) * rPip;
    const bezel = makeMesh(`top_pip_bezel_${i + 1}`, pipBezelGeo, matBrass);
    bezel.position.set(px, 0.242 * S, pz);
    bezel.rotation.set(0, -a, -0.52);
    rotorPivot.add(bezel);

    const pip = makeMesh(`top_glow_pip_${i + 1}`, pipGemGeo, matCoreGem, false);
    pip.position.set(Math.cos(a) * (rPip + 0.006 * S), 0.250 * S, Math.sin(a) * (rPip + 0.006 * S));
    rotorPivot.add(pip);
  }
  pipBezelGeo.dispose();
  pipGemGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.crownY + 0.014 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rStem * 1.75, -0.008 * S],
    [L.rStem * 1.60, 0.016 * S],
    [L.rStem * 1.15, 0.022 * S],
    [0, 0.022 * S]
  ], 16));
  corePivot.add(makeMesh('top_core_bezel', coreBezelGeo, matBrass));
  coreBezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStem * 1.25, 0)));
  const coreGem = markNamedPart(makeMesh('top_core_gem', coreGemGeo, matCoreGem, false));
  coreGem.scale.set(1.0, 0.72, 1.0);
  coreGem.position.set(0, 0.018 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, L.crownY + 0.018 * S],
    [L.rStem * 1.05, L.crownY + 0.018 * S],
    [L.rStem * 0.86, L.crownY + 0.048 * S],
    [L.rStem * 0.98, L.crownY + 0.078 * S],
    [L.rStem * 0.88, L.stemTopY],
    [0, L.stemTopY + 0.008 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('top_spindle_stem', stemGeo, matWood)));
  stemGeo.dispose();

  const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStem * 0.80, -0.006 * S],
    [L.rStem * 1.18, -0.004 * S],
    [L.rStem * 1.18, 0.004 * S],
    [L.rStem * 0.80, 0.006 * S],
    [L.rStem * 0.80, -0.006 * S]
  ], 16));
  for (const [ri, ry] of [[1, L.crownY + 0.056 * S], [2, L.crownY + 0.082 * S]]) {
    const gr = makeMesh(`top_grip_ring_${ri}`, gripRingGeo, matBrass);
    gr.position.set(0, ry, 0);
    rotorPivot.add(gr);
  }
  gripRingGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.stemTopY - 0.008 * S],
    [L.rStem * 0.92, L.stemTopY - 0.004 * S],
    [L.rFinial, L.stemTopY + 0.024 * S],
    [L.rFinial * 0.84, L.finialTopY - 0.012 * S],
    [L.rFinial * 0.42, L.finialTopY],
    [0, L.finialTopY + 0.003 * S]
  ], 18);
  rotorPivot.add(markNamedPart(makeMesh('top_finial_knob', finialGeo, matPaintMain)));
  finialGeo.dispose();

  const finialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialTopY - 0.010 * S],
    [L.rFinial * 0.56, L.finialTopY - 0.008 * S],
    [L.rFinial * 0.44, L.finialTopY + 0.008 * S],
    [0, L.finialTopY + 0.012 * S]
  ], 14));
  rotorPivot.add(makeMesh('top_finial_cap', finialCapGeo, matBrass));
  finialCapGeo.dispose();

  if (hasFlywheelFins) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rFlywheel - 0.008 * S, L.equatorY - 0.014 * S],
      [L.rFlywheel + 0.010 * S, L.equatorY - 0.010 * S],
      [L.rFlywheel + 0.012 * S, L.equatorY],
      [L.rFlywheel + 0.010 * S, L.equatorY + 0.010 * S],
      [L.rFlywheel - 0.008 * S, L.equatorY + 0.014 * S],
      [L.rFlywheel - 0.008 * S, L.equatorY - 0.014 * S]
    ], 24));
    rotorPivot.add(markNamedPart(makeMesh('top_flywheel_ring', hoopGeo, matSteel)));
    hoopGeo.dispose();

    const finLen = (L.rFlywheel - L.rBelly) + 0.030 * S;
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.014 * S],
      [finLen, -0.010 * S],
      [finLen + 0.006 * S, 0.010 * S],
      [0, 0.018 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5) * Math.PI;
      const fin = makeMesh(`top_flywheel_fin_${i + 1}`, finGeo, matBrass);
      const rMid = L.rBelly - 0.016 * S;
      fin.position.set(Math.cos(a) * rMid, L.equatorY, Math.sin(a) * rMid);
      fin.rotation.set(0, -a, 0);
      rotorPivot.add(fin);

      const stud = makeMesh(`top_flywheel_stud_${i + 1}`, studGeo, matBrass);
      stud.position.set(Math.cos(a + Math.PI * 0.25) * (L.rFlywheel + 0.010 * S), L.equatorY, Math.sin(a + Math.PI * 0.25) * (L.rFlywheel + 0.010 * S));
      rotorPivot.add(stud);
    }
    finGeo.dispose();
    studGeo.dispose();
  }

  if (hasPullCord) {
    const cordY0 = L.tipH + L.collarH + 0.006 * S;
    const cordY1 = 0.126 * S;
    const cordGeo = wrapRibbonOnSurface(
      (y) => evalBodyR(y) + 0.003 * S,
      cordY0,
      cordY1,
      { turns: 4.2, samples: 84, thickness: 0.007 * S, width: 0.009 * S, embed: 0.001 * S, profile: 'round' }
    );
    rotorPivot.add(markNamedPart(makeMesh('top_launch_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const toggleGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const toggle = makeMesh('top_cord_toggle', toggleGeo, matWood);
    toggle.position.set(evalBodyR(cordY1) + 0.008 * S, cordY1, 0);
    toggle.rotation.set(0.18, 0.35, -0.22);
    rotorPivot.add(toggle);
    toggleGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.equatorY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('vfx_trail', rotorPivot, [L.rOuter, L.equatorY, 0], [0, 0, 0], { accepts: ['vfx_trail'] });
  addAutoCollider(animGroup, {
    name: 'col_spinning_top',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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