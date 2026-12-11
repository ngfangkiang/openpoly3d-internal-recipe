// Asset: woodworking_vise | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Benchtop woodworking vise with prismatic sliding jaw, Acme lead screw, rotary tommy bar, pop-up bench dog, and optional clamped timber workpiece.
// Rig: hinge_mechanism (jaw_slide_pivot -> handle_pivot, lever_pivot, dog_pivot) | Align: bottom-only

export const meta = {
  id: 'woodworking_vise',
  name: 'Woodworking Vise',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['workshop', 'woodworking', 'vise', 'carpentry', 'crafting', 'tool', 'bench'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Clamping gap between fixed and sliding hardwood jaw liners for lumber or craftable workpieces',
    top_stack: 'Top deck of the fixed jaw and anvil pad for resting chisels, planes, or small tools',
    slot_1: 'Right-side mounting flange slot for an oil can or bench clamp accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_cobalt',
      options: ['heritage_cobalt', 'workshop_crimson', 'cast_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasWorkpiece: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Cobalt Vise',
      values: { colorway: 'heritage_cobalt', accentColor: '', jawWidth: 0.42, hasWorkpiece: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Graphite Vise',
      values: { colorway: 'cast_graphite', accentColor: '', jawWidth: 0.32, hasWorkpiece: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Crimson Cabinetmaker Vise',
      values: { colorway: 'workshop_crimson', accentColor: '', jawWidth: 0.56, hasWorkpiece: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Workshop Alignment Mode',
      values: { colorway: 'cast_graphite', accentColor: '#00E5FF', jawWidth: 0.44, hasWorkpiece: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Open Crimson Vise',
      values: { colorway: 'workshop_crimson', accentColor: '#FF9E2C', jawWidth: 0.50, hasWorkpiece: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hand_wood_plane',
    'carpenter_workbench',
    'brass_wood_chisel_set',
    'wooden_mallet_tool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_cobalt', 'workshop_crimson', 'cast_graphite'], 'heritage_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawWidth = clamp(options.jawWidth, 0.32, 0.56, 0.42);
  const hasWorkpiece = options.hasWorkpiece !== undefined ? Boolean(options.hasWorkpiece) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawWidth, hasWorkpiece, openAmount, nightMode, scale: scaleVal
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
    heritage_cobalt:  { cast: '#2E5D88', wood: '#B88652', darkWood: '#6E4726', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', rubber: '#2C3138', glow: '#FF9E2C' },
    workshop_crimson: { cast: '#A63A3E', wood: '#A47244', darkWood: '#5E3B20', steel: '#C2CCD6', iron: '#383E47', brass: '#DFAC4E', rubber: '#2B2F36', glow: '#FFAA33' },
    cast_graphite:    { cast: '#3E4652', wood: '#C8A679', darkWood: '#5C4028', steel: '#BCC8D4', iron: '#2A3038', brass: '#D18A4A', rubber: '#24282E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const jawW = jawWidth * S;
  const baseH = 0.048 * S;
  const baseW = jawW * 1.12;
  const baseD = 0.24 * S;
  const baseCenterZ = -0.145 * S;
  const screwY = baseH + 0.076 * S;
  const jawH = 0.195 * S;
  const jawBotY = baseH + 0.014 * S;
  const jawTopY = jawBotY + jawH;
  const jawThick = 0.048 * S;
  const linerThick = 0.022 * S;
  const fixedJawCenterZ = -0.088 * S;
  const fixedJawFrontZ = fixedJawCenterZ + jawThick * 0.5 + linerThick;
  const closedGap = 0.004 * S;
  const frontJawClosedZ = fixedJawFrontZ + closedGap + linerThick + jawThick * 0.5;
  const maxSlide = 0.13 * S;
  const rodX = jawW * 0.33;
  const rRod = 0.0155 * S;
  const rScrew = 0.020 * S;
  const rHub = 0.038 * S;
  const hubLocalZ = jawThick * 0.5 + 0.042 * S;
  const barLen = jawW * 0.84;
  const rBar = 0.0115 * S;
  const rKnob = 0.024 * S;
  const rBumper = 0.018 * S;
  const rBolt = 0.014 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, jawW, baseH, baseW, baseD, baseCenterZ, screwY,
    jawH, jawBotY, jawTopY, jawThick, linerThick,
    fixedJawCenterZ, fixedJawFrontZ, closedGap, frontJawClosedZ,
    maxSlide, rodX, rRod, rScrew, rHub, hubLocalZ,
    barLen, rBar, rKnob, rBumper, rBolt, sm
  });

  const matCast = makeMat('mat_vise_cast', 'primary_surface', {
    color: pal.cast, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.62,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matWood = makeMat('mat_vise_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_vise_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matSteel = makeMat('mat_vise_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_vise_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_vise_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_vise_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matIndicator = makeMat('mat_vise_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vise_cast) matByName.mat_vise_cast.color.set(p.cast);
    if (matByName.mat_vise_wood) matByName.mat_vise_wood.color.set(p.wood);
    if (matByName.mat_vise_dark_wood) matByName.mat_vise_dark_wood.color.set(p.darkWood);
    if (matByName.mat_vise_steel) matByName.mat_vise_steel.color.set(p.steel);
    if (matByName.mat_vise_iron) matByName.mat_vise_iron.color.set(p.iron);
    if (matByName.mat_vise_brass) matByName.mat_vise_brass.color.set(p.brass);
    if (matByName.mat_vise_rubber) matByName.mat_vise_rubber.color.set(p.rubber);
    if (matByName.mat_vise_indicator) {
      matByName.mat_vise_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_vise_indicator, gHex, 0.16);
      setNightEmissive(matByName.mat_vise_indicator, gHex, 1.35);
    }
  });

  // --- 1. Base Plate, Mounting Flanges & Lag Bolts ---
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, L.sm));
  const baseMesh = markNamedPart(makeMesh('vise_base_plate', baseGeo, matCast));
  baseMesh.position.set(0, L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.72, 0.072 * S, 0.010 * S, 2, L.sm));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6)));
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.42, L.rBolt * 1.42, 0.008 * S, lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const ex = sx * (L.baseW * 0.5 + 0.016 * S);
      const ez = L.baseCenterZ + sz * (L.baseD * 0.32);
      const ear = makeMesh(`vise_mount_ear_${tag}`, earGeo, matCast);
      ear.position.set(ex, L.baseH * 0.36, ez);
      animGroup.add(ear);

      const washer = makeMesh(`vise_bolt_washer_${tag}`, washerGeo, matBrass);
      washer.position.set(ex + sx * 0.010 * S, L.baseH * 0.72 + 0.003 * S, ez);
      animGroup.add(washer);

      const bolt = makeMesh(`vise_mount_bolt_${tag}`, boltGeo, matIron);
      bolt.position.set(ex + sx * 0.010 * S, L.baseH * 0.72 + 0.014 * S, ez);
      animGroup.add(bolt);
    }
  }
  earGeo.dispose();
  boltGeo.dispose();
  washerGeo.dispose();

  // --- 2. Under-Slide Cast Chassis, Rear Bulkhead & Bronze Bushings ---
  const spineW = L.jawW * 0.86;
  const spineH = 0.098 * S;
  const spineD = 0.19 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, spineH, spineD, 0.012 * S, 2, L.sm));
  const spineMesh = markNamedPart(makeMesh('vise_chassis_spine', spineGeo, matCast));
  spineMesh.position.set(0, L.baseH + spineH * 0.5 - 0.008 * S, L.baseCenterZ - 0.005 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const pocketGeoL = makeRecessedPanel(0.022 * S, spineH * 0.62, spineD * 0.68, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  const pocketL = makeMesh('vise_chassis_pocket_l', pocketGeoL, matIron);
  pocketL.position.set(spineW * 0.5 + 0.002 * S, L.baseH + spineH * 0.5 - 0.008 * S, L.baseCenterZ - 0.005 * S);
  animGroup.add(pocketL);
  pocketGeoL.dispose();

  const pocketGeoR = makeRecessedPanel(0.022 * S, spineH * 0.62, spineD * 0.68, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' });
  const pocketR = makeMesh('vise_chassis_pocket_r', pocketGeoR, matIron);
  pocketR.position.set(-spineW * 0.5 - 0.002 * S, L.baseH + spineH * 0.5 - 0.008 * S, L.baseCenterZ - 0.005 * S);
  animGroup.add(pocketR);
  pocketGeoR.dispose();

  const bulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.94, 0.116 * S, 0.044 * S, 0.012 * S, 2, L.sm));
  const rearBulkhead = markNamedPart(makeMesh('vise_rear_bulkhead', bulkheadGeo, matCast));
  rearBulkhead.position.set(0, L.baseH + 0.056 * S, L.baseCenterZ - L.baseD * 0.36);
  animGroup.add(rearBulkhead);
  bulkheadGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rRod * 1.55, -0.014 * S], [L.rRod * 1.62, -0.008 * S],
    [L.rRod * 1.62, 0.008 * S], [L.rRod * 1.45, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const bRear = makeMesh(`vise_rear_bushing_${sx > 0 ? 'l' : 'r'}`, bushingGeo, matBrass);
    bRear.rotation.x = Math.PI * 0.5;
    bRear.position.set(sx * L.rodX, L.screwY, L.baseCenterZ - L.baseD * 0.36 - 0.022 * S);
    animGroup.add(bRear);

    const bFront = makeMesh(`vise_front_bushing_${sx > 0 ? 'l' : 'r'}`, bushingGeo, matBrass);
    bFront.rotation.x = Math.PI * 0.5;
    bFront.position.set(sx * L.rodX, L.screwY, L.fixedJawCenterZ + L.jawThick * 0.5 + 0.008 * S);
    animGroup.add(bFront);
  }
  bushingGeo.dispose();

  const nutCollarGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rScrew * 1.52, -0.018 * S], [L.rScrew * 1.60, -0.010 * S],
    [L.rScrew * 1.60, 0.010 * S], [L.rScrew * 1.40, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(16, 10));
  const rearNutCollar = makeMesh('vise_rear_screw_collar', nutCollarGeo, matIron);
  rearNutCollar.rotation.x = Math.PI * 0.5;
  rearNutCollar.position.set(0, L.screwY, L.baseCenterZ - L.baseD * 0.36 - 0.024 * S);
  animGroup.add(rearNutCollar);
  nutCollarGeo.dispose();

  // --- 3. Fixed Rear Jaw, Buttress Gussets, Anvil Pad & Hardwood Liner ---
  const fixedJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW, L.jawH, L.jawThick, 0.014 * S, 2, L.sm, 0.96));
  const fixedJaw = markNamedPart(makeMesh('vise_fixed_jaw', fixedJawGeo, matCast));
  fixedJaw.position.set(0, L.jawBotY + L.jawH * 0.5, L.fixedJawCenterZ);
  animGroup.add(fixedJaw);
  fixedJawGeo.dispose();

  const gussetPts = [
    [-0.125 * S, 0], [0.015 * S, 0], [0.015 * S, 0.145 * S],
    [-0.025 * S, 0.145 * S], [-0.125 * S, 0.032 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.024 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`vise_rear_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matCast);
    gusset.position.set(sx * (L.jawW * 0.36), L.baseH + 0.028 * S, L.fixedJawCenterZ - L.jawThick * 0.5 + 0.008 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW * 0.54, 0.034 * S, 0.095 * S, 0.008 * S, 2, 2.5));
  const anvilPad = markNamedPart(makeMesh('vise_anvil_pad', anvilGeo, matIron));
  anvilPad.position.set(0, L.baseH + spineH + 0.006 * S, L.fixedJawCenterZ - L.jawThick * 0.5 - 0.044 * S);
  animGroup.add(anvilPad);
  anvilGeo.dispose();

  const linerW = L.jawW + 0.028 * S;
  const linerH = L.jawH * 0.64;
  const linerY = L.jawTopY - linerH * 0.5 + 0.008 * S;
  const linerGeo = bakeConvexEdgeHighlight(makeRoundedBox(linerW, linerH, L.linerThick, 0.007 * S, 2, 2.5));
  const rearLiner = markNamedPart(makeMesh('vise_rear_liner', linerGeo, matWood));
  rearLiner.position.set(0, linerY, L.fixedJawCenterZ + L.jawThick * 0.5 + L.linerThick * 0.5 - 0.002 * S);
  animGroup.add(rearLiner);

  const jawScrewGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [si, sx, sy] of [[1, -0.38, 0.24], [2, 0.38, 0.24], [3, -0.38, -0.24], [4, 0.38, -0.24]]) {
    const sc = makeMesh(`vise_rear_liner_screw_${si}`, jawScrewGeo, matBrass);
    sc.scale.set(1, 1, 0.55);
    sc.position.set(sx * linerW, linerY + sy * linerH, L.fixedJawFrontZ - 0.002 * S);
    animGroup.add(sc);
  }

  // Circular brass patent badge on back (-Z) of fixed jaw for back_34 hero polish
  const matRearBadge = makeCanvasDecal('mat_vise_rear_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#3B2C18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B054';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2CA74';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAT. 52', cx, cy - 18, w * 0.66);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FORGED', cx, cy + 22, w * 0.66);
  }, { size: 256, roughness: 0.28, metalness: 0.45, clipCircle: true });
  mountSurfaceDecal('vise_rear_badge', fixedJaw, matRearBadge, [0.088 * S, 0.088 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 4. Prismatic Sliding Front Jaw, Guide Rods & Acme Lead Screw ---
  const jawSlidePivot = markNamedPart(mountPivotAtLocal('jaw_slide_pivot', animGroup, [0, L.screwY, L.frontJawClosedZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlide] },
    defaultOpenRatio: openAmount
  }));
  const jawSlideOffset = makeOffsetGroup(jawSlidePivot, 'jaw_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.maxSlide]
  });

  const frontJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW, L.jawH, L.jawThick, 0.014 * S, 2, L.sm, 0.96));
  const frontJaw = markNamedPart(makeMesh('vise_front_jaw', frontJawGeo, matCast));
  frontJaw.position.set(0, L.jawBotY + L.jawH * 0.5 - L.screwY, 0);
  jawSlideOffset.add(frontJaw);
  frontJawGeo.dispose();

  const frontLiner = markNamedPart(makeMesh('vise_front_liner', linerGeo, matWood));
  frontLiner.position.set(0, linerY - L.screwY, -L.jawThick * 0.5 - L.linerThick * 0.5 + 0.002 * S);
  jawSlideOffset.add(frontLiner);
  linerGeo.dispose();

  for (const [si, sx, sy] of [[1, -0.38, 0.24], [2, 0.38, 0.24], [3, -0.38, -0.24], [4, 0.38, -0.24]]) {
    const sc = makeMesh(`vise_front_liner_screw_${si}`, jawScrewGeo, matBrass);
    sc.scale.set(1, 1, 0.55);
    sc.position.set(sx * linerW, linerY - L.screwY + sy * linerH, -L.jawThick * 0.5 - L.linerThick + 0.002 * S);
    jawSlideOffset.add(sc);
  }
  jawScrewGeo.dispose();

  // Twin steel guide rods + brass rear retaining caps (travel with sliding jaw)
  const rodBackZ = -0.36 * S;
  const rodFrontZ = 0.016 * S;
  const rodGeo = makeLatheProfile([
    [0, rodBackZ],
    [L.rRod * 1.18, rodBackZ],
    [L.rRod * 1.18, rodBackZ + 0.012 * S],
    [L.rRod, rodBackZ + 0.014 * S],
    [L.rRod, rodFrontZ],
    [0, rodFrontZ]
  ], lodSeg(14, 10));
  const bossGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rRod * 1.68, -0.012 * S], [L.rRod * 1.56, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const rod = markNamedPart(makeMesh(`vise_guide_rod_${sx > 0 ? 'l' : 'r'}`, rodGeo, matSteel));
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx * L.rodX, 0, 0);
    jawSlideOffset.add(rod);

    const boss = makeMesh(`vise_front_rod_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matCast);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(sx * L.rodX, 0, L.jawThick * 0.5 + 0.004 * S);
    jawSlideOffset.add(boss);
  }
  rodGeo.dispose();
  bossGeo.dispose();

  // Ribbed Acme lead screw running along Z through the center
  const screwPts = [[0, rodBackZ + 0.010 * S], [L.rScrew * 0.85, rodBackZ + 0.010 * S]];
  const threadCount = 16;
  const tStart = rodBackZ + 0.022 * S;
  const tEnd = L.hubLocalZ - 0.012 * S;
  for (let i = 0; i < threadCount; i++) {
    const z0 = tStart + (i / threadCount) * (tEnd - tStart);
    const z1 = tStart + ((i + 0.45) / threadCount) * (tEnd - tStart);
    const z2 = tStart + ((i + 0.55) / threadCount) * (tEnd - tStart);
    const z3 = tStart + ((i + 0.92) / threadCount) * (tEnd - tStart);
    screwPts.push([L.rScrew * 0.78, z0], [L.rScrew, z1], [L.rScrew, z2], [L.rScrew * 0.78, z3]);
  }
  screwPts.push([L.rScrew * 0.85, tEnd], [0, tEnd]);
  const acmeGeo = makeLatheProfile(screwPts, lodSeg(14, 10));
  const acmeScrew = markNamedPart(makeMesh('vise_acme_screw', acmeGeo, matSteel));
  acmeScrew.rotation.x = Math.PI * 0.5;
  jawSlideOffset.add(acmeScrew);
  acmeGeo.dispose();

  // Front cast-iron maker's nameplate decal (+Z)
  const matFrontPlate = makeCanvasDecal('mat_vise_front_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFAC4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA74';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 52½', w * 0.5, h * 0.38, w - 44);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('BENCH VISE', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('vise_front_nameplate', frontJaw, matFrontPlate, [L.jawW * 0.46, 0.064 * S], {
    face: '+z',
    offsetUV: [0, 0.044 * S],
    surfaceOffset: 0.0045 * S,
    parent: jawSlideOffset
  });

  // Precision alignment/tension indicator bezel + localized emissive jewel (top-left of front jaw)
  const bezelGeo = makeLatheProfile([
    [0, -0.006 * S], [0.017 * S, -0.006 * S], [0.017 * S, 0.006 * S], [0.013 * S, 0.010 * S], [0, 0.010 * S]
  ], lodSeg(12, 8));
  const indBezel = makeMesh('vise_indicator_bezel', bezelGeo, matBrass);
  indBezel.rotation.x = Math.PI * 0.5;
  indBezel.position.set(L.jawW * 0.35, L.jawTopY - L.screwY - 0.036 * S, L.jawThick * 0.5 + 0.002 * S);
  jawSlideOffset.add(indBezel);
  bezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const indJewel = markNamedPart(makeMesh('vise_indicator_jewel', jewelGeo, matIndicator, false));
  indJewel.position.set(L.jawW * 0.35, L.jawTopY - L.screwY - 0.036 * S, L.jawThick * 0.5 + 0.011 * S);
  jawSlideOffset.add(indJewel);
  jewelGeo.dispose();

  // --- 5. Pop-Up Brass Bench Dog (Prismatic Y Slide on Front Jaw Top) ---
  const dogPivot = markNamedPart(mountPivotAtLocal('dog_pivot', jawSlideOffset, [0, L.jawTopY - L.screwY, 0], {
    role: 'bench_dog_stop',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, 0.048 * S] },
    defaultOpenRatio: 0.65
  }));
  const dogOffset = makeOffsetGroup(dogPivot, 'dog_offset', { rot: [0, 0, 0], pos: [0, 0.028 * S, 0] });

  const dogCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.034 * S, 0.004 * S, 2, 2.4));
  const dogCollar = makeMesh('vise_dog_collar', dogCollarGeo, matIron);
  dogCollar.position.set(0, -0.024 * S, 0);
  dogOffset.add(dogCollar);
  dogCollarGeo.dispose();

  const dogPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.022 * S, 0.005 * S, 2, 2.5));
  const dogPost = markNamedPart(makeMesh('vise_bench_dog', dogPostGeo, matBrass));
  dogPost.position.set(0, 0.002 * S, 0);
  dogOffset.add(dogPost);
  dogPostGeo.dispose();

  // --- 6. Quick-Release Half-Nut Lever (Hinged on Right Side of Front Jaw) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', jawSlideOffset, [-L.jawW * 0.42, -0.036 * S, L.jawThick * 0.5 - 0.006 * S], {
    role: 'quick_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0.18, 0, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, -0.010 * S],
    [-0.012 * S, -0.014 * S, 0.035 * S],
    [-0.022 * S, -0.018 * S, 0.072 * S]
  ], [0.009 * S, 0.0075 * S, 0.0065 * S], lodSeg(10, 6), lodSeg(8, 6));
  const leverArm = markNamedPart(makeMesh('vise_release_lever', leverArmGeo, matSteel));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.014 * S, lodSeg(12, 8), lodSeg(10, 6));
  const leverKnob = makeMesh('vise_release_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(-0.022 * S, -0.018 * S, 0.074 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // --- 7. Rotary Tommy-Bar Handle Assembly (Z-Axis Spin on Front Hub) ---
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', jawSlideOffset, [0, 0, L.hubLocalZ], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_spin_offset', {
    rot: [0, 0, 0.28 + openAmount * Math.PI * 2.5],
    pos: [0, 0, 0]
  });

  const hubGeo = makeLatheProfile([
    [0, -0.044 * S],
    [L.rHub * 0.72, -0.044 * S],
    [L.rHub * 0.86, -0.028 * S],
    [L.rHub, -0.018 * S],
    [L.rHub, 0.024 * S],
    [L.rHub * 0.84, 0.034 * S],
    [L.rHub * 0.42, 0.040 * S],
    [0, 0.040 * S]
  ], lodSeg(18, 12));
  const handleHub = markNamedPart(makeMesh('vise_handle_hub', hubGeo, matCast));
  handleHub.rotation.x = Math.PI * 0.5;
  handleOffset.add(handleHub);
  hubGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, 0], [L.rHub * 0.46, 0], [L.rHub * 0.42, 0.008 * S], [0, 0.012 * S]
  ], lodSeg(14, 8));
  const hubCap = makeMesh('vise_handle_hub_cap', hubCapGeo, matBrass);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0, 0.036 * S);
  handleOffset.add(hubCap);
  hubCapGeo.dispose();

  // Tommy bar slides slightly asymmetrically through the hub for authentic carpenter silhouette
  const barOffsetX = 0.038 * S;
  const barGeo = makeLatheProfile([
    [0, -L.barLen * 0.5],
    [L.rBar, -L.barLen * 0.5],
    [L.rBar, L.barLen * 0.5],
    [0, L.barLen * 0.5]
  ], lodSeg(14, 10));
  const tommyBar = markNamedPart(makeMesh('vise_tommy_bar', barGeo, matSteel));
  tommyBar.rotation.z = -Math.PI * 0.5;
  tommyBar.position.set(barOffsetX, 0, 0.004 * S);
  handleOffset.add(tommyBar);
  barGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rBumper, -0.012 * S], [L.rBumper * 1.06, 0], [L.rBumper, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(14, 10));
  const knobGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rBar * 1.25, -0.016 * S],
    [L.rKnob * 0.92, -0.006 * S],
    [L.rKnob, 0.008 * S],
    [L.rKnob * 0.78, 0.022 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10));
  const ferruleGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rBar * 1.38, -0.006 * S], [L.rBar * 1.38, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endX = barOffsetX + sx * (L.barLen * 0.5);

    const bumper = makeMesh(`vise_handle_bumper_${tag}`, bumperGeo, matRubber);
    bumper.rotation.z = -sx * Math.PI * 0.5;
    bumper.position.set(endX - sx * 0.026 * S, 0, 0.004 * S);
    handleOffset.add(bumper);

    const ferrule = makeMesh(`vise_handle_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = -sx * Math.PI * 0.5;
    ferrule.position.set(endX - sx * 0.010 * S, 0, 0.004 * S);
    handleOffset.add(ferrule);

    const knob = markNamedPart(makeMesh(`vise_handle_knob_${tag}`, knobGeo, matDarkWood));
    knob.rotation.z = -sx * Math.PI * 0.5;
    knob.position.set(endX + sx * 0.004 * S, 0, 0.004 * S);
    handleOffset.add(knob);
  }
  bumperGeo.dispose();
  knobGeo.dispose();
  ferruleGeo.dispose();

  // --- 8. Optional Clamped Timber Workpiece & Shaving Curls ---
  const currentGap = L.closedGap + openAmount * L.maxSlide;
  if (hasWorkpiece) {
    const plankW = L.jawW * 1.18;
    if (currentGap >= 0.024 * S) {
      const plankD = Math.min(currentGap - 0.002 * S, 0.044 * S);
      const plankH = 0.138 * S;
      const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, plankH, plankD, 0.005 * S, 2, 2.5));
      const plankMesh = markNamedPart(makeMesh('vise_workpiece_plank', plankGeo, matDarkWood));
      plankMesh.position.set(0.036 * S, L.jawTopY + 0.006 * S, L.fixedJawFrontZ + plankD * 0.5 + 0.001 * S);
      plankMesh.rotation.z = (rand() - 0.5) * 0.025;
      animGroup.add(plankMesh);
      plankGeo.dispose();
    } else {
      const plankD = 0.042 * S;
      const plankH = 0.036 * S;
      const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW * 0.92, plankH, plankD, 0.005 * S, 2, 2.5));
      const plankMesh = markNamedPart(makeMesh('vise_workpiece_plank', plankGeo, matDarkWood));
      plankMesh.position.set(0.024 * S, L.jawTopY + plankH * 0.5 + 0.006 * S, L.fixedJawCenterZ);
      plankMesh.rotation.y = 0.05;
      animGroup.add(plankMesh);
      plankGeo.dispose();
    }

    const curlPts = [
      [0, 0, 0],
      [0.018 * S, 0.010 * S, 0.012 * S],
      [0.028 * S, 0.022 * S, 0.004 * S],
      [0.016 * S, 0.028 * S, -0.008 * S],
      [0.006 * S, 0.018 * S, -0.002 * S]
    ];
    const curlGeo = makeTaperedTube(curlPts, [0.006 * S, 0.0055 * S, 0.005 * S, 0.004 * S, 0.003 * S], lodSeg(12, 8), 6, {
      profile: 'ribbon', aspect: 0.25, normalHint: [0, 1, 0]
    });
    for (const [ci, cx, cy, cz, ry] of [
      [1, -L.jawW * 0.22, L.baseH + 0.004 * S, L.baseCenterZ + L.baseD * 0.28, 0.6],
      [2, L.jawW * 0.16, L.baseH + spineH + 0.024 * S, L.fixedJawCenterZ - L.jawThick * 0.5 - 0.032 * S, -1.1]
    ]) {
      const curl = makeMesh(`vise_wood_curl_${ci}`, curlGeo, matWood);
      curl.position.set(cx, cy, cz);
      curl.rotation.y = ry;
      animGroup.add(curl);
    }
    curlGeo.dispose();
  }

  // --- 9. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.jawTopY - 0.035 * S, L.fixedJawFrontZ + currentGap * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.jawTopY + 0.008 * S, L.fixedJawCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.44, L.baseH, L.baseCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider([baseMesh, spineMesh, fixedJaw, rearBulkhead, anvilPad], {
    name: 'col_vise_fixed_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frontJaw, frontLiner, handleHub], {
    name: 'col_vise_sliding_jaw',
    type: 'box',
    parentNode: jawSlideOffset,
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