// Asset: kinetic_brass_pendulum | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'kinetic_brass_pendulum',
  name: 'Kinetic Brass Pendulum',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'kinetic_pendulum', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['steampunk', 'pendulum', 'brass', 'clockwork', 'machinery', 'kinetic', 'chronometer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged steam-drive intake port on the plinth manifold',
    port_b: 'Right flanged exhaust port on the plinth manifold'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'oxidized_bronze', 'obsidian_clockwork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pendulumLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasCounterweightCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngleDeg: {
      type: 'number',
      group: 'state',
      default: 16,
      min: -28,
      max: 28,
      step: 2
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
      label: 'Royal Brass Chronometer',
      values: { colorway: 'royal_brass', accentColor: '', pendulumLength: 0.88, hasCounterweightCage: true, swingAngleDeg: 16, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Regulator',
      values: { colorway: 'obsidian_clockwork', accentColor: '', pendulumLength: 0.68, hasCounterweightCage: false, swingAngleDeg: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Observatory Pendulum',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', pendulumLength: 1.12, hasCounterweightCage: true, swingAngleDeg: 24, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Aetheric Night Pulse',
      values: { colorway: 'oxidized_bronze', accentColor: '#00E5FF', pendulumLength: 0.92, hasCounterweightCage: true, swingAngleDeg: -20, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Frame Bronze Escapement',
      values: { colorway: 'oxidized_bronze', accentColor: '#FF3B6B', pendulumLength: 1.04, hasCounterweightCage: false, swingAngleDeg: 12, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steampunk_pressure_boiler',
    'brass_orrery_astrolabe',
    'clockwork_pipe_manifold',
    'aetheric_telegraph_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'oxidized_bronze', 'obsidian_clockwork'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pendulumLength = clamp(options.pendulumLength, 0.68, 1.12, 0.88);
  const hasCounterweightCage = options.hasCounterweightCage !== undefined ? Boolean(options.hasCounterweightCage) : true;
  const swingAngleDeg = clamp(options.swingAngleDeg, -28, 28, 16);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pendulumLength, hasCounterweightCage, swingAngleDeg, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_brass:        { slate: '#2B3038', wood: '#6B4024', iron: '#383F48', brass: '#D6A44B', copper: '#B86A3B', glow: '#FF9E2C' },
    oxidized_bronze:    { slate: '#283236', wood: '#533827', iron: '#2F4345', brass: '#C49A52', copper: '#4A8B7A', glow: '#00E5FF' },
    obsidian_clockwork: { slate: '#1E222A', wood: '#463428', iron: '#2A2F3A', brass: '#C9B382', copper: '#8E5840', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rodLen = pendulumLength * S;
  const rBob = 0.135 * S;
  const stoneH = 0.10 * S;
  const woodH = 0.12 * S;
  const deckY = stoneH + woodH;
  const bobClearance = 0.16 * S;
  const pivotY = deckY + bobClearance + rBob + rodLen;
  const archHalfW = Math.max(0.46 * S, rodLen * 0.48 + rBob + 0.06 * S);
  const baseW = archHalfW * 2 + 0.34 * S;
  const baseD = 0.80 * S;
  const zArch = -0.06 * S;
  const zPend = 0.17 * S;
  const rGear = 0.24 * S;
  const rPinion = 0.135 * S;
  const rCol = 0.048 * S;
  const rDial = 0.088 * S;
  const gearBoxW = 0.44 * S;
  const gearBoxH = 0.30 * S;
  const gearBoxD = 0.24 * S;
  const swingRad = THREE.MathUtils.degToRad(swingAngleDeg);

  const L = strictLayout({
    S, rodLen, rBob, stoneH, woodH, deckY, bobClearance, pivotY,
    archHalfW, baseW, baseD, zArch, zPend, rGear, rPinion, rCol, rDial,
    gearBoxW, gearBoxH, gearBoxD, swingRad,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matSlate = makeMat('mat_pendulum_slate', 'stone_mineral', { color: pal.slate, roughness: 0.88, metalness: 0.04 });
  const matWood = makeMat('mat_pendulum_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matIron = makeMat('mat_pendulum_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines' });
  const matBrass = makeMat('mat_pendulum_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matGear = makeMat('mat_pendulum_gear', 'metal_hardware', { color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
  const matCopper = makeMat('mat_pendulum_copper', 'metal_hardware', { color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
  const matGlass = makeMat('mat_pendulum_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pendulum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matNameplate = makeCanvasDecal('mat_pendulum_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A44B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONO-KINETIC MK.IV', w * 0.5, h * 0.5, w - 40);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.45 });

  const matDial = makeCanvasDecal('mat_pendulum_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F4EBD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#383F48';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.strokeStyle = '#2A2520';
      ctx2d.lineWidth = i % 3 === 0 ? 7 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D6A44B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pendulum_slate) matByName.mat_pendulum_slate.color.set(p.slate);
    if (matByName.mat_pendulum_wood) matByName.mat_pendulum_wood.color.set(p.wood);
    if (matByName.mat_pendulum_iron) matByName.mat_pendulum_iron.color.set(p.iron);
    if (matByName.mat_pendulum_brass) matByName.mat_pendulum_brass.color.set(p.brass);
    if (matByName.mat_pendulum_gear) matByName.mat_pendulum_gear.color.set(p.brass);
    if (matByName.mat_pendulum_copper) matByName.mat_pendulum_copper.color.set(p.copper);
    if (matByName.mat_pendulum_glow) {
      matByName.mat_pendulum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pendulum_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_pendulum_glow, gHex, 1.55);
    }
    if (matByName.mat_pendulum_dial) {
      setDayEmissive(matByName.mat_pendulum_dial, gHex, 0.10);
      setNightEmissive(matByName.mat_pendulum_dial, gHex, 0.85);
    }
  });

  // 1. Stepped Plinth Base & Front Degree Scale
  const slateGeo = makeRoundedBox(L.baseW, L.stoneH, L.baseD, 0.024 * S, 2, L.smoothness, 0.96);
  const slatePlinth = markNamedPart(makeMesh('pendulum_slate_plinth', slateGeo, matSlate));
  slatePlinth.position.set(0, L.stoneH * 0.5, 0);
  animGroup.add(slatePlinth);
  slateGeo.dispose();

  const woodGeo = makeRoundedBox(L.baseW - 0.12 * S, L.woodH, L.baseD - 0.10 * S, 0.022 * S, 2, L.smoothness, 0.95);
  const woodDeck = markNamedPart(makeMesh('pendulum_wood_deck', woodGeo, matWood));
  woodDeck.position.set(0, L.stoneH + L.woodH * 0.5, 0);
  animGroup.add(woodDeck);
  woodGeo.dispose();

  mountSurfaceDecal('pendulum_front_nameplate', woodDeck, matNameplate, [0.34 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cornerBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pendulum_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBoltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.stoneH - 0.008 * S, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(bolt);
    }
  }
  cornerBoltGeo.dispose();

  // Brass Vernier Degree Arc beneath pendulum bob
  const arcPts = [];
  const arcRadius = L.rodLen + L.rBob + 0.065 * S;
  const arcSpanDeg = 28;
  for (let i = 0; i <= 10; i++) {
    const a = THREE.MathUtils.degToRad(-arcSpanDeg + (2 * arcSpanDeg * i) / 10);
    arcPts.push([Math.sin(a) * arcRadius, L.pivotY - Math.cos(a) * arcRadius, L.zPend]);
  }
  const arcRailGeo = makeTaperedTube(arcPts, 0.015 * S, 16, 8, { profile: 'rect', aspect: 0.7, normalHint: [0, 0, 1] });
  const arcRail = markNamedPart(makeMesh('pendulum_degree_arc', arcRailGeo, matBrass));
  animGroup.add(arcRail);
  arcRailGeo.dispose();

  for (const [idx, pt] of [[1, arcPts[1]], [2, arcPts[5]], [3, arcPts[9]]]) {
    makeStrutBetween(`pendulum_arc_stanchion_${idx}`, [pt[0], L.deckY, pt[2]], pt, 0.012 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // Side Pipe Flange Ports (port_a / port_b)
  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.048 * S, 0.024 * S], [0.048 * S, 0.11 * S], [0.062 * S, 0.11 * S], [0.062 * S, 0.13 * S], [0, 0.13 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`pendulum_pipe_port_${sgn > 0 ? 'b' : 'a'}`, portFlangeGeo, matIron);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.baseW * 0.5 - 0.10 * S), L.stoneH + L.woodH * 0.55, L.zArch);
    animGroup.add(flange);
  }
  portFlangeGeo.dispose();

  // 2. Twin Fluted Gantry Columns, Buttresses & Crown Arch
  const colH = L.pivotY - L.deckY;
  const colPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.18 * S, 0.016 * S, 1, 2.6, 0.92));
  const colProfile = [
    [0, 0], [L.rCol * 1.45, 0], [L.rCol * 1.45, 0.05 * S], [L.rCol * 1.15, 0.09 * S],
    [L.rCol * 1.05, colH * 0.45], [L.rCol * 1.25, colH * 0.48], [L.rCol * 1.0, colH * 0.51],
    [L.rCol * 0.90, colH - 0.08 * S], [L.rCol * 1.38, colH - 0.04 * S], [L.rCol * 1.38, colH], [0, colH]
  ];
  const colGeo = makeLatheProfile(colProfile, 14);
  const colCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.09 * S, 0.18 * S, 0.014 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const ped = makeMesh(`pendulum_col_pedestal_${side}`, colPedestalGeo, matIron);
    ped.position.set(sgn * L.archHalfW, L.deckY + 0.05 * S, L.zArch);
    animGroup.add(ped);

    const col = markNamedPart(makeMesh(`pendulum_column_${side}`, colGeo, matBrass));
    col.position.set(sgn * L.archHalfW, L.deckY, L.zArch);
    animGroup.add(col);

    const cap = makeMesh(`pendulum_col_cap_${side}`, colCapGeo, matIron);
    cap.position.set(sgn * L.archHalfW, L.pivotY + 0.02 * S, L.zArch);
    animGroup.add(cap);

    makeStrutBetween(
      `pendulum_buttress_${side}`,
      [sgn * (L.archHalfW + 0.11 * S), L.deckY + 0.02 * S, L.zArch],
      [sgn * (L.archHalfW - 0.01 * S), L.deckY + colH * 0.34, L.zArch],
      0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  colPedestalGeo.dispose(); colGeo.dispose(); colCapGeo.dispose();

  // Crown Crossbeam & Pediment Finial
  const crownW = L.archHalfW * 2 + 0.24 * S;
  const crownBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.11 * S, 0.20 * S, 0.020 * S, 2, 2.5));
  const crownBeam = markNamedPart(makeMesh('pendulum_crown_beam', crownBeamGeo, matIron));
  crownBeam.position.set(0, L.pivotY + 0.13 * S, L.zArch);
  animGroup.add(crownBeam);
  crownBeamGeo.dispose();

  const crownTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW + 0.06 * S, 0.042 * S, 0.24 * S, 0.012 * S, 1, 2.6));
  const crownTrim = makeMesh('pendulum_crown_trim', crownTrimGeo, matBrass);
  crownTrim.position.set(0, L.pivotY + 0.20 * S, L.zArch);
  animGroup.add(crownTrim);
  crownTrimGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.080 * S, 0.04 * S], [0.042 * S, 0.08 * S],
    [0.056 * S, 0.12 * S], [0.026 * S, 0.18 * S], [0.010 * S, 0.24 * S], [0, 0.25 * S]
  ], 12);
  const finial = markNamedPart(makeMesh('pendulum_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.pivotY + 0.21 * S, L.zArch);
  animGroup.add(finial);
  finialGeo.dispose();

  // 3. Central Escapement Gearbox, Pressure Dial & Asymmetric Aetheric Beacon
  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gearBoxW, L.gearBoxH, L.gearBoxD, 0.028 * S, 2, 2.5));
  const gearBox = markNamedPart(makeMesh('pendulum_gearbox', gearBoxGeo, matIron));
  gearBox.position.set(0, L.pivotY, L.zArch);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  // Rear cast-iron inspection plate & cooling ribs (Back-3/4 Polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gearBoxW * 0.78, L.gearBoxH * 0.74, 0.036 * S, 0.010 * S, 1, 2.6));
  const backPlate = makeMesh('pendulum_rear_plate', backPlateGeo, matBrass);
  backPlate.position.set(0, L.pivotY, L.zArch - L.gearBoxD * 0.5 - 0.012 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // Circular Brass Tension Dial on Left Front Shoulder of Crown
  const dialX = -L.archHalfW * 0.54;
  const dialY = L.pivotY + 0.13 * S;
  const dialBodyGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.048 * S], [L.rDial * 0.90, 0.056 * S], [0, 0.056 * S]
  ], 16);
  dialBodyGeo.rotateX(Math.PI * 0.5);
  const dialBody = markNamedPart(makeMesh('pendulum_dial_housing', dialBodyGeo, matBrass));
  dialBody.position.set(dialX, dialY, L.zArch + 0.09 * S);
  animGroup.add(dialBody);
  dialBodyGeo.dispose();

  mountSurfaceDecal('pendulum_tension_dial', dialBody, matDial, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Hero Accent: Left Aetheric Conduit + Glowing Chronometer Beacon
  const conduitPts = [
    [-L.archHalfW - 0.09 * S, L.deckY + 0.02 * S, L.zArch + 0.06 * S],
    [-L.archHalfW - 0.11 * S, L.deckY + colH * 0.45, L.zArch + 0.07 * S],
    [-L.archHalfW - 0.08 * S, L.pivotY + 0.10 * S, L.zArch + 0.04 * S],
    [-L.archHalfW, L.pivotY + 0.21 * S, L.zArch]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 16, 8);
  const conduit = makeMesh('pendulum_aether_conduit', conduitGeo, matCopper);
  animGroup.add(conduit);
  conduitGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.064 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const beaconBase = makeMesh('pendulum_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.position.set(-L.archHalfW, L.pivotY + 0.215 * S, L.zArch);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCore = makeMesh('pendulum_beacon_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matGlow, false);
  beaconCore.position.set(-L.archHalfW, L.pivotY + 0.305 * S, L.zArch);
  animGroup.add(beaconCore);

  const beaconDome = makeMesh('pendulum_beacon_dome', new THREE.SphereGeometry(0.062 * S, 12, 10), matGlass, false);
  beaconDome.position.set(-L.archHalfW, L.pivotY + 0.305 * S, L.zArch);
  animGroup.add(beaconDome);

  // Mechanical Axle Bridge from Gearbox to Pendulum Plane
  const axleShaftGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, L.zPend - L.zArch + 0.04 * S], [0, L.zPend - L.zArch + 0.04 * S]
  ], 12);
  axleShaftGeo.rotateX(Math.PI * 0.5);
  const axleShaft = makeMesh('pendulum_axle_bridge', axleShaftGeo, matIron);
  axleShaft.position.set(0, L.pivotY, L.zArch - 0.02 * S);
  animGroup.add(axleShaft);
  axleShaftGeo.dispose();

  // 4. Rotary & Kinetic Joints (Zeroed Rest Pose)
  // 4A. Primary Escapement Gear (`gear_pivot`)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.pivotY, L.zArch + 0.14 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.80, 0.44), 0.038 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  gearPivot.add(markNamedPart(makeMesh('pendulum_escapement_gear', mainCogGeo, matGear)));
  mainCogGeo.dispose();
  const gearHubGeo = makeLatheProfile([[0, -0.028 * S], [0.068 * S, -0.028 * S], [0.068 * S, 0.028 * S], [0, 0.028 * S]], 12);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('pendulum_gear_hub', gearHubGeo, matIron));
  gearHubGeo.dispose();

  // 4B. Meshing Secondary Pinion Gear (`ring_outer_pivot`)
  const pinionY = L.pivotY - (L.rGear + L.rPinion) * 0.88;
  const pinionPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, pinionY, L.zArch + 0.14 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rPinion, L.rPinion * 0.76, 0.46), 0.034 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));
  pinionPivot.add(markNamedPart(makeMesh('pendulum_pinion_gear', pinionGeo, matCopper)));
  pinionGeo.dispose();
  makeStrutBetween('pendulum_pinion_post', [0, pinionY, L.zArch], [0, pinionY, L.zArch + 0.14 * S], 0.022 * S, matIron, {
    embed: 0.02 * S, radialSeg: 10, parent: animGroup
  });

  // 4C. Side Winding Valve Wheel (`rotor_pivot`)
  const windPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.gearBoxW * 0.5 + 0.07 * S, L.pivotY, L.zArch], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const windRimGeo = new THREE.TorusGeometry(0.088 * S, 0.014 * S, 8, 16);
  windRimGeo.rotateY(Math.PI * 0.5);
  windPivot.add(makeMesh('pendulum_winder_rim', windRimGeo, matBrass));
  windRimGeo.dispose();
  const windSpokeGeo = makeRoundedBox(0.016 * S, 0.165 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const wSpoke1 = makeMesh('pendulum_winder_spoke_1', windSpokeGeo, matIron);
  const wSpoke2 = makeMesh('pendulum_winder_spoke_2', windSpokeGeo, matIron);
  wSpoke2.rotation.x = Math.PI * 0.5;
  windPivot.add(wSpoke1, wSpoke2);
  windSpokeGeo.dispose();
  makeStrutBetween('pendulum_winder_shaft', [L.gearBoxW * 0.46, L.pivotY, L.zArch], [L.gearBoxW * 0.5 + 0.07 * S, L.pivotY, L.zArch], 0.016 * S, matIron, {
    embed: 0.015 * S, radialSeg: 8, parent: animGroup
  });

  // 4D. Swinging Kinetic Brass Pendulum (`pendulum_pivot` -> `pendulum_offset`)
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pivotY, L.zPend], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    idleMotion: { swayAmpDeg: 18, swayHz: 0.65 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_offset', { rot: [0, 0, L.swingRad] });

  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.075 * S, 0.045 * S], [0.075 * S, 0.045 * S], [0.055 * S, -0.085 * S], [-0.055 * S, -0.085 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  pendulumOffset.add(markNamedPart(makeMesh('pendulum_yoke', yokeGeo, matBrass)));
  yokeGeo.dispose();

  // Gridiron Twin Compensation Rods + Cross Ties
  const rodOffsetX = 0.028 * S;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `pendulum_rod_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * rodOffsetX, -0.04 * S, 0],
      [sgn * rodOffsetX, -L.rodLen + L.rBob * 0.65, 0],
      0.011 * S, matBrass, { embed: 0.02 * S, radialSeg: 10, parent: pendulumOffset }
    );
  }
  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.6));
  for (const [ti, frac] of [[1, 0.34], [2, 0.68]]) {
    const tie = makeMesh(`pendulum_rod_tie_${ti}`, tieGeo, matIron);
    tie.position.set(0, -L.rodLen * frac, 0);
    pendulumOffset.add(tie);
  }
  tieGeo.dispose();

  // Heavy Lenticular Brass Pendulum Bob + Glowing Core + Crystal Lenses
  const bobGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rBob * 0.62, -0.048 * S], [L.rBob * 0.94, -0.024 * S],
    [L.rBob, 0], [L.rBob * 0.94, 0.024 * S], [L.rBob * 0.62, 0.048 * S], [0, 0.055 * S]
  ], 22);
  bobGeo.rotateX(Math.PI * 0.5);
  const bobMesh = markNamedPart(makeMesh('pendulum_brass_bob', bobGeo, matBrass));
  bobMesh.position.set(0, -L.rodLen, 0);
  pendulumOffset.add(bobMesh);
  bobGeo.dispose();

  const bobRingGeo = new THREE.TorusGeometry(L.rBob * 0.72, 0.012 * S, 8, 20);
  const bobLensGeo = new THREE.SphereGeometry(L.rBob * 0.44, 12, 8);
  bobLensGeo.scale(1, 1, 0.35);
  const bobCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBob * 0.34, 0)));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const ring = makeMesh(`pendulum_bob_ring_${tag}`, bobRingGeo, matCopper);
    ring.position.set(0, -L.rodLen, sz * 0.044 * S);
    pendulumOffset.add(ring);

    const core = makeMesh(`pendulum_bob_core_${tag}`, bobCoreGeo, matGlow, false);
    core.position.set(0, -L.rodLen, sz * 0.046 * S);
    pendulumOffset.add(core);

    const lens = makeMesh(`pendulum_bob_lens_${tag}`, bobLensGeo, matGlass, false);
    lens.position.set(0, -L.rodLen, sz * 0.056 * S);
    pendulumOffset.add(lens);
  }
  bobRingGeo.dispose(); bobLensGeo.dispose(); bobCoreGeo.dispose();

  const ratingNutGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, -0.025 * S], [0.016 * S, -0.052 * S], [0, -0.068 * S]
  ], 10);
  const ratingNut = makeMesh('pendulum_rating_nut', ratingNutGeo, matIron);
  ratingNut.position.set(0, -L.rodLen - L.rBob + 0.012 * S, 0);
  pendulumOffset.add(ratingNut);
  ratingNutGeo.dispose();

  // 5. Structure Knob: Rear Counterweight Cage & Pulley Assembly
  if (hasCounterweightCage) {
    const zCage = L.zArch - 0.22 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.062 * S, 0.24 * S, 0.014 * S, 1, 2.6));
    const bracket = markNamedPart(makeMesh('pendulum_cw_bracket', bracketGeo, matIron));
    bracket.position.set(0, L.pivotY + 0.13 * S, L.zArch - 0.14 * S);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const catchGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.095 * S, 0.042 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const catchCup = makeMesh('pendulum_cw_catch', catchGeo, matIron);
    catchCup.position.set(0, L.deckY - 0.01 * S, zCage);
    animGroup.add(catchCup);
    catchGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `pendulum_cw_guide_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * 0.088 * S, L.deckY + 0.01 * S, zCage],
        [sgn * 0.088 * S, L.pivotY + 0.12 * S, zCage],
        0.011 * S, matBrass, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const cwY = L.deckY + colH * 0.46;
    const cwGeo = makeLatheProfile([
      [0, -0.14 * S], [0.062 * S, -0.14 * S], [0.072 * S, -0.11 * S],
      [0.072 * S, 0.11 * S], [0.062 * S, 0.14 * S], [0, 0.14 * S]
    ], 16);
    const cwMesh = markNamedPart(makeMesh('pendulum_counterweight', cwGeo, matCopper));
    cwMesh.position.set(0, cwY, zCage);
    animGroup.add(cwMesh);
    cwGeo.dispose();

    makeStrutBetween(
      'pendulum_cw_cable',
      [0, cwY + 0.12 * S, zCage],
      [0, L.pivotY + 0.12 * S, zCage],
      0.008 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-L.baseW * 0.5 - 0.02 * S, L.stoneH + L.woodH * 0.55, L.zArch], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.02 * S, L.stoneH + L.woodH * 0.55, L.zArch], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_pendulum_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}