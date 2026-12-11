// Asset: diving_flippers | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Pair of stylized scuba/snorkeling flippers with articulated spring heel straps,
// dual-compound power rails, switchable vented split or paddle blades, and dive-safety glow accents.

export const meta = {
  id: 'diving_flippers',
  name: 'Diving Flippers',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_straps', 'diving_gear', 'customizable_colorway'],
  sceneTags: ['diving', 'flippers', 'fins', 'snorkeling', 'beach', 'outdoor', 'water_sports', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left flipper foot pocket interior for tucked diving socks or small gear',
    slot_2: 'Right flipper foot pocket interior for tucked diving socks or small gear',
    top_stack: 'Upper center resting spot for stacking a diving mask or snorkel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_teal',
      options: ['coral_teal', 'sunburst_yellow', 'deep_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.34,
      max: 0.62,
      step: 0.02
    },
    finStyle: {
      type: 'select',
      group: 'structure',
      default: 'vented_split',
      options: ['vented_split', 'classic_paddle']
    },
    strapOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Coral Reef Split Fins',
      values: { colorway: 'coral_teal', accentColor: '', bladeLength: 0.46, finStyle: 'vented_split', strapOpenAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Snorkel Fins',
      values: { colorway: 'sunburst_yellow', accentColor: '', bladeLength: 0.34, finStyle: 'classic_paddle', strapOpenAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Freedive Long Fins',
      values: { colorway: 'deep_navy', accentColor: '', bladeLength: 0.62, finStyle: 'vented_split', strapOpenAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dive Glow Fins',
      values: { colorway: 'deep_navy', accentColor: '#00E5FF', bladeLength: 0.50, finStyle: 'vented_split', strapOpenAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Sunburst Paddle Fins',
      values: { colorway: 'sunburst_yellow', accentColor: '#FF6B35', bladeLength: 0.54, finStyle: 'classic_paddle', strapOpenAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'diving_mask_snorkel',
    'scuba_oxygen_tank',
    'waterproof_dive_flashlight',
    'beach_gear_duffel_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_teal', 'sunburst_yellow', 'deep_navy'], 'coral_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.34, 0.62, 0.46);
  const finStyle = pick(options.finStyle, ['vented_split', 'classic_paddle'], 'vented_split');
  const strapOpenAmount = clamp(options.strapOpenAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, finStyle, strapOpenAmount, nightMode, scale: scaleVal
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
    coral_teal:      { blade: '#18A999', rubber: '#263038', sole: '#1B2228', accent: '#FF6B57', metal: '#C4CFD9', glow: '#00E5FF' },
    sunburst_yellow: { blade: '#F2B830', rubber: '#2B313B', sole: '#1E232A', accent: '#2A7DE1', metal: '#CBD4DD', glow: '#FFE45E' },
    deep_navy:       { blade: '#2B5EA8', rubber: '#232833', sole: '#181C24', accent: '#FF9E2C', metal: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_teal;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const soleH = 0.018 * S;
  const pocketLen = 0.25 * S;
  const pocketHalfW = 0.064 * S;
  const pocketH = 0.092 * S;
  const bladeLen = bladeLength * S;
  const bladeRootHalfW = 0.068 * S;
  const bladeTipHalfW = 0.118 * S;
  const bladeThick = 0.018 * S;
  const totalLen = pocketLen + bladeLen;
  const pocketCenterZ = -totalLen * 0.5 + pocketLen * 0.5;
  const bladeStartZ = pocketCenterZ + pocketLen * 0.36;
  const buckleY = soleH + pocketH * 0.52;
  const buckleZ = pocketCenterZ - pocketLen * 0.34;
  const pairHalfX = bladeTipHalfW + 0.036 * S;
  const rRail = 0.0125 * S;
  const rPin = 0.009 * S;
  const isSplit = finStyle === 'vented_split';

  const L = strictLayout({
    S, soleH, pocketLen, pocketHalfW, pocketH, bladeLen,
    bladeRootHalfW, bladeTipHalfW, bladeThick, totalLen,
    pocketCenterZ, bladeStartZ, buckleY, buckleZ, pairHalfX,
    rRail, rPin, isSplit
  });

  const matBlade = makeMat('mat_fin_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.42,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_fin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matSole = makeMat('mat_fin_sole', 'secondary_trim', {
    color: pal.sole,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_fin_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.48,
    metalness: 0.04
  });
  const matMetal = makeMat('mat_fin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_fin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_fin_blade) matByName.mat_fin_blade.color.set(p.blade);
    if (matByName.mat_fin_rubber) matByName.mat_fin_rubber.color.set(p.rubber);
    if (matByName.mat_fin_sole) matByName.mat_fin_sole.color.set(p.sole);
    if (matByName.mat_fin_accent) matByName.mat_fin_accent.color.set(aHex);
    if (matByName.mat_fin_metal) matByName.mat_fin_metal.color.set(p.metal);
    if (matByName.mat_fin_glow) {
      matByName.mat_fin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fin_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_fin_glow, gHex, 1.35);
    }
  });

  const matBladeDecal = makeCanvasDecal('mat_fin_blade_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E252D';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E63946';
    ctx2d.fillRect(30, 32, 48, 36);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(30, 32);
    ctx2d.lineTo(78, 68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HYDRO', 92, h * 0.42, w - 116);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRO-FIN 01', 92, h * 0.68, w - 116);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

  // Hoisted cross-sections for lofted foot pocket & hydrodynamic fin blades
  const sPocketArch = [
    [-1.0, -0.35], [-0.95, 0.25], [-0.65, 0.82], [0.0, 1.0],
    [0.65, 0.82], [0.95, 0.25], [1.0, -0.35], [0.75, -0.52], [-0.75, -0.52]
  ];
  const sBladeFoil = [
    [-1.0, 0.0], [-0.88, 0.48], [-0.45, 0.54], [0.0, 0.56],
    [0.45, 0.54], [0.88, 0.48], [1.0, 0.0], [0.85, -0.46],
    [0.0, -0.50], [-0.85, -0.46]
  ];

  // Shared geometries
  const pocketPath = [
    [0, L.soleH + L.pocketH * 0.48, L.pocketCenterZ - L.pocketLen * 0.48],
    [0, L.soleH + L.pocketH * 0.52, L.pocketCenterZ - L.pocketLen * 0.14],
    [0, L.soleH + L.pocketH * 0.44, L.pocketCenterZ + L.pocketLen * 0.20],
    [0, L.soleH + L.pocketH * 0.28, L.pocketCenterZ + L.pocketLen * 0.50]
  ];
  const pocketGeo = makeLoftSurface(pocketPath, [
    { t: 0.00, profile: sPocketArch, scaleX: L.pocketHalfW * 0.90, scaleY: L.pocketH * 0.56 },
    { t: 0.36, profile: sPocketArch, scaleX: L.pocketHalfW * 1.02, scaleY: L.pocketH * 0.58 },
    { t: 0.72, profile: sPocketArch, scaleX: L.pocketHalfW * 1.06, scaleY: L.pocketH * 0.46 },
    { t: 1.00, profile: sPocketArch, scaleX: L.pocketHalfW * 0.86, scaleY: L.pocketH * 0.26 }
  ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

  const cavityGeo = makeRoundedBox(L.pocketHalfW * 1.44, L.pocketH * 0.66, L.pocketLen * 0.44, 0.014 * S, 2, 2.3);
  const soleGeo = makeRoundedBox(L.pocketHalfW * 1.98, L.soleH, L.pocketLen * 1.04, 0.008 * S, 2, 2.4);
  const treadGeo = makeRoundedBox(L.pocketHalfW * 1.62, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  const drainGeo = makeRoundedBox(L.pocketHalfW * 0.72, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.4);

  const collarPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const cx = Math.cos(a) * L.pocketHalfW * 0.84;
    const cy = L.soleH + L.pocketH * 0.50 + Math.sin(a) * L.pocketH * 0.42;
    const cz = L.pocketCenterZ - L.pocketLen * 0.44 + Math.sin(a) * 0.018 * S;
    collarPts.push([cx, cy, cz]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.010 * S, 18, 8, { closed: true, profile: 'd_trim', aspect: 1.15 });

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.040 * S, 0.006 * S, 2, 2.4));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.026 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);

  // Heel strap curve in strapOffset local space (origin at [0, buckleY, buckleZ])
  const strapReachZ = -0.115 * S;
  const strapPts = [
    [-L.pocketHalfW * 1.02, 0, 0],
    [-L.pocketHalfW * 1.08, 0.004 * S, strapReachZ * 0.58],
    [-L.pocketHalfW * 0.62, 0.008 * S, strapReachZ * 0.96],
    [0, 0.010 * S, strapReachZ],
    [L.pocketHalfW * 0.62, 0.008 * S, strapReachZ * 0.96],
    [L.pocketHalfW * 1.08, 0.004 * S, strapReachZ * 0.58],
    [L.pocketHalfW * 1.02, 0, 0]
  ];
  const strapBandGeo = makeTaperedTube(strapPts, 0.0085 * S, 20, 8, {
    profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0], capEnds: true
  });
  const heelPadGeo = makeRoundedBox(L.pocketHalfW * 1.12, 0.038 * S, 0.024 * S, 0.009 * S, 2, 2.3);
  const pullLoopPts = [
    [-0.018 * S, 0.008 * S, strapReachZ - 0.006 * S],
    [-0.022 * S, 0.010 * S, strapReachZ - 0.044 * S],
    [0, 0.010 * S, strapReachZ - 0.056 * S],
    [0.022 * S, 0.010 * S, strapReachZ - 0.044 * S],
    [0.018 * S, 0.008 * S, strapReachZ - 0.006 * S]
  ];
  const pullLoopGeo = makeTaperedTube(pullLoopPts, 0.0065 * S, 14, 8, { profile: 'round', capEnds: true });
  const safetyGlowGeo = makeRoundedBox(L.pocketHalfW * 0.78, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4);

  // Blade geometries (split vs classic paddle)
  const zB0 = L.bladeStartZ;
  const zB1 = L.bladeStartZ + L.bladeLen * 0.32;
  const zB2 = L.bladeStartZ + L.bladeLen * 0.68;
  const zB3 = L.bladeStartZ + L.bladeLen;
  const yB0 = L.soleH + 0.012 * S;
  const yB1 = L.soleH + 0.010 * S;
  const yB2 = L.soleH + 0.009 * S;
  const yB3 = L.soleH + 0.008 * S;

  let paddleBladeGeo = null;
  let throatGeo = null;
  let splitLobeLGeo = null;
  let splitLobeRGeo = null;
  let ventBarGeo = null;

  if (L.isSplit) {
    throatGeo = makeLoftSurface(
      [[0, yB0, zB0], [0, yB1, zB0 + L.bladeLen * 0.24]],
      [
        { t: 0.0, profile: sBladeFoil, scaleX: L.bladeRootHalfW * 0.96, scaleY: L.bladeThick * 1.15 },
        { t: 1.0, profile: sBladeFoil, scaleX: L.bladeRootHalfW * 1.18, scaleY: L.bladeThick * 0.92 }
      ],
      { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );

    const makeSplitLobe = (sideSign) => makeLoftSurface(
      [
        [sideSign * L.bladeRootHalfW * 0.44, yB0, zB0 + L.bladeLen * 0.14],
        [sideSign * L.bladeTipHalfW * 0.48, yB1, zB1],
        [sideSign * L.bladeTipHalfW * 0.56, yB2, zB2],
        [sideSign * L.bladeTipHalfW * 0.60, yB3, zB3]
      ],
      [
        { t: 0.00, profile: sBladeFoil, scaleX: L.bladeRootHalfW * 0.48, scaleY: L.bladeThick * 0.95 },
        { t: 0.35, profile: sBladeFoil, scaleX: L.bladeTipHalfW * 0.38, scaleY: L.bladeThick * 0.80 },
        { t: 0.75, profile: sBladeFoil, scaleX: L.bladeTipHalfW * 0.40, scaleY: L.bladeThick * 0.62 },
        { t: 1.00, profile: sBladeFoil, scaleX: L.bladeTipHalfW * 0.30, scaleY: L.bladeThick * 0.44 }
      ],
      { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    splitLobeLGeo = makeSplitLobe(-1);
    splitLobeRGeo = makeSplitLobe(1);
    ventBarGeo = makeRoundedBox(L.bladeRootHalfW * 1.45, 0.011 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  } else {
    paddleBladeGeo = makeLoftSurface(
      [[0, yB0, zB0], [0, yB1, zB1], [0, yB2, zB2], [0, yB3, zB3]],
      [
        { t: 0.00, profile: sBladeFoil, scaleX: L.bladeRootHalfW * 0.96, scaleY: L.bladeThick * 1.15 },
        { t: 0.35, profile: sBladeFoil, scaleX: L.bladeRootHalfW * 1.28, scaleY: L.bladeThick * 0.86 },
        { t: 0.78, profile: sBladeFoil, scaleX: L.bladeTipHalfW * 0.98, scaleY: L.bladeThick * 0.64 },
        { t: 1.00, profile: sBladeFoil, scaleX: L.bladeTipHalfW * 0.92, scaleY: L.bladeThick * 0.46 }
      ],
      { tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
  }

  const tipGlowGeo = makeRoundedBox(L.bladeTipHalfW * (L.isSplit ? 0.44 : 1.18), 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.3);
  const decalHostGeo = makeRoundedBox(L.bladeRootHalfW * 1.32, 0.010 * S, 0.095 * S, 0.004 * S, 1, 2.4);

  const buildFlipper = (side) => {
    const isLeft = side === 'l';
    const xPos = isLeft ? -L.pairHalfX : L.pairHalfX;
    const yaw = isLeft ? 0.08 : -0.11;
    const zShift = isLeft ? 0.022 * S : -0.022 * S;

    const finGroup = markNamedPart(makeGroup(`flipper_${side}`));
    finGroup.position.set(xPos, 0, zShift);
    finGroup.rotation.y = yaw;
    animGroup.add(finGroup);

    // 1. Foot pocket, cavity, collar, sole, cleats, toe drain
    const pocketMesh = markNamedPart(makeMesh(`pocket_shell_${side}`, pocketGeo, matRubber));
    finGroup.add(pocketMesh);

    const cavityMesh = makeMesh(`pocket_cavity_${side}`, cavityGeo, matSole);
    cavityMesh.position.set(0, L.soleH + L.pocketH * 0.44, L.pocketCenterZ - L.pocketLen * 0.28);
    finGroup.add(cavityMesh);

    const collarMesh = makeMesh(`pocket_collar_${side}`, collarGeo, matAccent);
    finGroup.add(collarMesh);

    const soleMesh = markNamedPart(makeMesh(`pocket_sole_${side}`, soleGeo, matSole));
    soleMesh.position.set(0, L.soleH * 0.5, L.pocketCenterZ);
    finGroup.add(soleMesh);

    for (const [ti, tzFrac] of [-0.30, 0.0, 0.30].entries()) {
      const tread = makeMesh(`sole_tread_${side}_${ti + 1}`, treadGeo, matRubber);
      tread.position.set(0, 0.004 * S, L.pocketCenterZ + L.pocketLen * tzFrac);
      finGroup.add(tread);
    }

    const drainMesh = makeMesh(`toe_drain_${side}`, drainGeo, matSole);
    drainMesh.position.set(0, L.soleH + 0.018 * S, L.pocketCenterZ + L.pocketLen * 0.46);
    finGroup.add(drainMesh);

    // 2. Hydrodynamic blade(s) + flow ribs + decal plaque
    let decalHostMesh = null;
    if (L.isSplit) {
      const throatMesh = markNamedPart(makeMesh(`blade_throat_${side}`, throatGeo, matBlade));
      finGroup.add(throatMesh);

      const lobeL = markNamedPart(makeMesh(`blade_lobe_l_${side}`, splitLobeLGeo, matBlade));
      const lobeR = markNamedPart(makeMesh(`blade_lobe_r_${side}`, splitLobeRGeo, matBlade));
      finGroup.add(lobeL, lobeR);

      for (const [vi, vzFrac] of [0.10, 0.19].entries()) {
        const ventBar = makeMesh(`blade_vent_${side}_${vi + 1}`, ventBarGeo, matAccent);
        ventBar.position.set(0, yB0 + 0.007 * S, zB0 + L.bladeLen * vzFrac);
        ventBar.rotation.x = 0.26;
        finGroup.add(ventBar);
      }

      for (const sx of [-1, 1]) {
        const ribTag = sx < 0 ? 'in' : 'out';
        const innerRibPts = [
          [sx * L.bladeRootHalfW * 0.14, yB0 + 0.008 * S, zB0 + L.bladeLen * 0.18],
          [sx * L.bladeTipHalfW * 0.18, yB1 + 0.007 * S, zB1 + L.bladeLen * 0.10],
          [sx * L.bladeTipHalfW * 0.28, yB2 + 0.006 * S, zB2],
          [sx * L.bladeTipHalfW * 0.34, yB3 + 0.005 * S, zB3 - 0.015 * S]
        ];
        const innerRibGeo = makeTaperedTube(innerRibPts, [0.007 * S, 0.006 * S, 0.005 * S, 0.004 * S], 14, 8, {
          profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
        });
        finGroup.add(makeMesh(`blade_split_rib_${side}_${ribTag}`, innerRibGeo, matRubber));
        innerRibGeo.dispose();

        const glowTip = makeMesh(`blade_tip_glow_${side}_${ribTag}`, tipGlowGeo, matGlow, false);
        glowTip.position.set(sx * L.bladeTipHalfW * 0.56, yB3 + 0.004 * S, zB3 - 0.035 * S);
        finGroup.add(glowTip);
      }

      decalHostMesh = makeMesh(`blade_badge_pad_${side}`, decalHostGeo, matBlade);
      decalHostMesh.position.set(0, yB0 + 0.008 * S, zB0 + L.bladeLen * 0.08);
      finGroup.add(decalHostMesh);
    } else {
      const paddleMesh = markNamedPart(makeMesh(`blade_paddle_${side}`, paddleBladeGeo, matBlade));
      finGroup.add(paddleMesh);

      for (const [ri, xFrac] of [-0.42, 0.0, 0.42].entries()) {
        const ribPts = [
          [xFrac * L.bladeRootHalfW, yB0 + 0.008 * S, zB0 + 0.02 * S],
          [xFrac * L.bladeTipHalfW * 0.78, yB1 + 0.007 * S, zB1],
          [xFrac * L.bladeTipHalfW * 0.88, yB2 + 0.006 * S, zB2],
          [xFrac * L.bladeTipHalfW * 0.84, yB3 + 0.004 * S, zB3 - 0.02 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.0075 * S, 0.0065 * S, 0.0055 * S, 0.004 * S], 14, 8, {
          profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0], capEnds: true
        });
        finGroup.add(makeMesh(`blade_flex_rib_${side}_${ri + 1}`, ribGeo, ri === 1 ? matAccent : matRubber));
        ribGeo.dispose();
      }

      const glowTip = makeMesh(`blade_tip_glow_${side}`, tipGlowGeo, matGlow, false);
      glowTip.position.set(0, yB3 + 0.004 * S, zB3 - 0.032 * S);
      finGroup.add(glowTip);

      decalHostMesh = makeMesh(`blade_badge_pad_${side}`, decalHostGeo, matBlade);
      decalHostMesh.position.set(0, yB1 + 0.007 * S, zB0 + L.bladeLen * 0.22);
      finGroup.add(decalHostMesh);
    }

    mountSurfaceDecal(`blade_crest_${side}`, decalHostMesh, matBladeDecal, [0.095 * S, 0.048 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: finGroup
    });

    // 3. Reinforced Dual-Compound Side Power Rails
    for (const sx of [-1, 1]) {
      const railTag = sx < 0 ? 'in' : 'out';
      const railPts = [
        [sx * L.pocketHalfW * 0.96, L.soleH + 0.024 * S, L.pocketCenterZ + 0.01 * S],
        [sx * L.bladeRootHalfW * 0.98, yB0 + 0.006 * S, zB0 + 0.01 * S],
        [sx * L.bladeTipHalfW * 0.86, yB1 + 0.005 * S, zB1],
        [sx * L.bladeTipHalfW * 0.98, yB2 + 0.004 * S, zB2],
        [sx * L.bladeTipHalfW * 0.92, yB3 + 0.003 * S, zB3 - 0.006 * S]
      ];
      const railGeo = makeTaperedTube(railPts, [L.rRail * 1.15, L.rRail * 1.05, L.rRail * 0.95, L.rRail * 0.85, L.rRail * 0.65], 18, 8, {
        profile: 'd_trim', aspect: 1.2, normalHint: [sx, 0, 0], capEnds: true
      });
      finGroup.add(makeMesh(`power_rail_${side}_${railTag}`, railGeo, matRubber));
      railGeo.dispose();

      // Side Quick-Release Buckle Housing + Steel Pivot Pin
      const buckle = makeMesh(`buckle_housing_${side}_${railTag}`, buckleGeo, matAccent);
      buckle.position.set(sx * (L.pocketHalfW * 0.98), L.buckleY, L.buckleZ);
      finGroup.add(buckle);

      const pin = makeMesh(`buckle_pin_${side}_${railTag}`, pinGeo, matMetal);
      pin.position.set(sx * (L.pocketHalfW * 1.06), L.buckleY, L.buckleZ);
      finGroup.add(pin);
    }

    // 4. Articulated Heel Strap Pivot (Zeroed Rest Pose + Offset Sink)
    const strapPivot = markNamedPart(mountPivotAtLocal(`strap_${side}_pivot`, finGroup, [0, L.buckleY, L.buckleZ], {
      role: 'heel_strap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 15] },
      defaultOpenRatio: strapOpenAmount
    }));
    const strapOffset = makeOffsetGroup(strapPivot, `strap_${side}_open_offset`, {
      rot: [-strapOpenAmount * 1.35, 0, 0]
    });

    strapOffset.add(markNamedPart(makeMesh(`heel_strap_${side}`, strapBandGeo, matRubber)));

    const heelPad = makeMesh(`heel_pad_${side}`, heelPadGeo, matAccent);
    heelPad.position.set(0, 0.010 * S, strapReachZ);
    strapOffset.add(heelPad);

    strapOffset.add(makeMesh(`heel_pull_loop_${side}`, pullLoopGeo, matRubber));

    const safetyGlow = makeMesh(`heel_safety_glow_${side}`, safetyGlowGeo, matGlow, false);
    safetyGlow.position.set(0, 0.010 * S, strapReachZ - 0.014 * S);
    strapOffset.add(safetyGlow);

    // 5. Asymmetric narrative detail: stainless carabiner clip on left flipper's pull loop
    if (isLeft) {
      const clipGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 16);
      const clipMesh = markNamedPart(makeMesh('lanyard_carabiner_l', clipGeo, matMetal));
      clipMesh.position.set(0.016 * S, 0.010 * S, strapReachZ - 0.062 * S);
      clipMesh.rotation.set(Math.PI * 0.38, 0.25, 0.15);
      strapOffset.add(clipMesh);
      clipGeo.dispose();
    }

    addAutoCollider(finGroup, {
      name: `col_flipper_${side}`,
      type: 'box',
      parentNode: finGroup,
      layer: 'prop'
    });

    return finGroup;
  };

  buildFlipper('l');
  buildFlipper('r');

  pocketGeo.dispose();
  cavityGeo.dispose();
  soleGeo.dispose();
  treadGeo.dispose();
  drainGeo.dispose();
  collarGeo.dispose();
  buckleGeo.dispose();
  pinGeo.dispose();
  strapBandGeo.dispose();
  heelPadGeo.dispose();
  pullLoopGeo.dispose();
  safetyGlowGeo.dispose();
  tipGlowGeo.dispose();
  decalHostGeo.dispose();
  if (paddleBladeGeo) paddleBladeGeo.dispose();
  if (throatGeo) throatGeo.dispose();
  if (splitLobeLGeo) splitLobeLGeo.dispose();
  if (splitLobeRGeo) splitLobeRGeo.dispose();
  if (ventBarGeo) ventBarGeo.dispose();

  addSocket('slot_1', animGroup, [-L.pairHalfX, L.soleH + L.pocketH * 0.55, L.pocketCenterZ + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.pairHalfX, L.soleH + L.pocketH * 0.55, L.pocketCenterZ - 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.soleH + L.pocketH + 0.01 * S, L.pocketCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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