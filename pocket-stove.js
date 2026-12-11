// Asset: pocket_stove | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pocket_stove',
  name: 'Pocket Stove',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'stove', 'outdoor', 'survival', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of pot-support arms for camping mugs, kettles, or skillets',
    interior_socket: 'Center of burner flame dish for cooking fire VFX or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campfire_amber',
      options: ['campfire_amber', 'alpine_titanium', 'ranger_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.185,
      min: 0.15,
      max: 0.24,
      step: 0.01
    },
    hasStabilizerStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.9,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campfire Amber Pocket Stove',
      values: { colorway: 'campfire_amber', accentColor: '', canisterHeight: 0.185, hasStabilizerStand: true, openAmount: 0.9, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Ultralight Titanium',
      values: { colorway: 'alpine_titanium', accentColor: '', canisterHeight: 0.15, hasStabilizerStand: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Tall Canister Stove',
      values: { colorway: 'ranger_olive', accentColor: '', canisterHeight: 0.24, hasStabilizerStand: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Blue-Flame Mode',
      values: { colorway: 'campfire_amber', accentColor: '#00E5FF', canisterHeight: 0.20, hasStabilizerStand: true, openAmount: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Canister Alpine Burner',
      values: { colorway: 'alpine_titanium', accentColor: '#FF9E2C', canisterHeight: 0.22, hasStabilizerStand: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_enamel_mug',
    'camp_cooking_kettle',
    'folding_camp_lantern',
    'trail_supply_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeVaultedChestBox,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campfire_amber', 'alpine_titanium', 'ranger_olive'], 'campfire_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.15, 0.24, 0.185);
  const hasStabilizerStand = options.hasStabilizerStand !== undefined ? Boolean(options.hasStabilizerStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.9);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasStabilizerStand, openAmount, nightMode, scale: scaleVal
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
    campfire_amber:  { canister: '#D96B27', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#323842', igniter: '#E04338', flame: '#00E5FF' },
    alpine_titanium: { canister: '#3B7EA8', steel: '#C4CDD6', brass: '#C8A45D', rubber: '#2C313A', igniter: '#FF7A2F', flame: '#38D9FF' },
    ranger_olive:    { canister: '#4E6B47', steel: '#A8B3BC', brass: '#CC9B44', rubber: '#2E332E', igniter: '#D94B3D', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.campfire_amber;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const standBaseY = hasStabilizerStand ? 0.016 * S : 0.0;
  const rCanister = 0.125 * S;
  const canisterH = canisterHeight * S;
  const canisterCylTopY = standBaseY + canisterH * 0.68;
  const canisterTopY = standBaseY + canisterH;

  const rValve = 0.036 * S;
  const valveH = 0.068 * S;
  const valveBaseY = canisterTopY - 0.012 * S;
  const valveCenterY = valveBaseY + valveH * 0.52;
  const valveTopY = valveBaseY + valveH;

  const stemH = 0.048 * S;
  const rStem = 0.018 * S;
  const burnerBaseY = valveTopY + stemH - 0.010 * S;
  const burnerH = 0.044 * S;
  const rBurner = 0.056 * S;
  const burnerTopY = burnerBaseY + burnerH;

  const potArmBaseY = burnerBaseY + 0.008 * S;
  const potArmTopY = burnerTopY + 0.024 * S;
  const potArmSpan = 0.118 * S;

  const hingeY = potArmTopY + 0.004 * S;
  const hingeZ = -0.074 * S;
  const lidW = 0.146 * S;
  const lidD = 0.148 * S;
  const lidH = 0.022 * S;
  const lidArchH = 0.026 * S;

  const L = strictLayout({
    S,
    standBaseY,
    rCanister,
    canisterH,
    canisterCylTopY,
    canisterTopY,
    rValve,
    valveH,
    valveBaseY,
    valveCenterY,
    valveTopY,
    stemH,
    rStem,
    burnerBaseY,
    burnerH,
    rBurner,
    burnerTopY,
    potArmBaseY,
    potArmTopY,
    potArmSpan,
    hingeY,
    hingeZ,
    lidW,
    lidD,
    lidH,
    lidArchH,
    hasStabilizerStand
  });

  const matCanister = makeMat('mat_stove_canister', 'primary_surface', {
    color: pal.canister,
    roughness: 0.44,
    metalness: 0.16,
    hdrMetalness: 0.30,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_stove_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_stove_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_stove_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIgniter = makeMat('mat_stove_igniter', 'cloth_accent', {
    color: pal.igniter,
    roughness: 0.36,
    metalness: 0.08
  });
  const matFlame = makeMat('mat_stove_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campfire_amber;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stove_canister) matByName.mat_stove_canister.color.set(p.canister);
    if (matByName.mat_stove_steel) matByName.mat_stove_steel.color.set(p.steel);
    if (matByName.mat_stove_brass) matByName.mat_stove_brass.color.set(p.brass);
    if (matByName.mat_stove_rubber) matByName.mat_stove_rubber.color.set(p.rubber);
    if (matByName.mat_stove_igniter) matByName.mat_stove_igniter.color.set(p.igniter);
    if (matByName.mat_stove_flame) {
      matByName.mat_stove_flame.color.set(fHex);
      setDayEmissive(matByName.mat_stove_flame, fHex, 0.18);
      setNightEmissive(matByName.mat_stove_flame, fHex, 1.45);
    }
  });

  const canPts = [
    [0, 0],
    [L.rCanister * 0.92, 0],
    [L.rCanister * 1.03, 0.008 * S],
    [L.rCanister * 1.03, 0.018 * S],
    [L.rCanister, 0.024 * S],
    [L.rCanister, L.canisterH * 0.68],
    [L.rCanister * 0.94, L.canisterH * 0.80],
    [L.rCanister * 0.72, L.canisterH * 0.92],
    [L.rCanister * 0.42, L.canisterH * 0.98],
    [L.rCanister * 0.34, L.canisterH],
    [0, L.canisterH]
  ];
  const canisterGeo = makeLatheProfile(canPts, 24);
  const canisterMesh = markNamedPart(makeMesh('stove_canister', canisterGeo, matCanister));
  canisterMesh.position.set(0, L.standBaseY, 0);
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_stove_label_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, h * 0.28, w, h * 0.08);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ALPINE FUEL', w * 0.5, h * 0.21, w - 24);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ISO-BUTANE', w * 0.5, h * 0.64, w - 24);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('ALL-SEASON · 230G', w * 0.5, h * 0.88, w - 24);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });

  mountSurfaceDecal('stove_label_front', canisterMesh, matFrontDecal, [0.155 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_stove_label_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OUTDOOR USE ONLY', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('LOCK VALVE BEFORE IGNITION', w * 0.5, h * 0.64, w - 28);
    ctx2d.fillText('KEEP CLEAR OF FLAME', w * 0.5, h * 0.84, w - 28);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('stove_label_back', canisterMesh, matBackDecal, [0.135 * S, 0.062 * S], {
    face: '-z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasStabilizerStand) {
    const ringPts = [
      [0, 0],
      [L.rCanister * 0.86, 0],
      [L.rCanister * 1.08, 0.006 * S],
      [L.rCanister * 1.08, 0.028 * S],
      [L.rCanister * 0.96, 0.028 * S],
      [L.rCanister * 0.94, 0.014 * S],
      [0, 0.014 * S]
    ];
    const standRingGeo = makeLatheProfile(ringPts, 18);
    const standRing = markNamedPart(makeMesh('stove_stand_ring', standRingGeo, matRubber));
    standRing.position.set(0, 0.004 * S, 0);
    animGroup.add(standRing);
    standRingGeo.dispose();

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.072 * S, 0.005 * S, 2, roleProfile.smoothness));
    const footGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.042 * S, 0.006 * S, 2, 2.3);
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];

    for (let i = 0; i < legAngles.length; i++) {
      const ang = legAngles[i];
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);

      const leg = makeMesh(`stove_stand_leg_${i + 1}`, legGeo, matSteel);
      leg.position.set(cx * (L.rCanister + 0.024 * S), 0.015 * S, cz * (L.rCanister + 0.024 * S));
      leg.rotation.y = Math.atan2(cx, cz);
      animGroup.add(leg);

      const foot = makeMesh(`stove_stand_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(cx * (L.rCanister + 0.052 * S), 0.008 * S, cz * (L.rCanister + 0.052 * S));
      foot.rotation.y = Math.atan2(cx, cz);
      animGroup.add(foot);

      const rivet = makeMesh(`stove_stand_rivet_${i + 1}`, rivetGeo, matBrass);
      rivet.position.set(cx * (L.rCanister + 0.006 * S), 0.025 * S, cz * (L.rCanister + 0.006 * S));
      animGroup.add(rivet);
    }
    legGeo.dispose();
    footGeo.dispose();
    rivetGeo.dispose();
  }

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rValve * 1.28, Math.sin(a) * L.rValve * 1.28]);
  }
  const collarNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.020 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const collarNut = markNamedPart(makeMesh('stove_collar_nut', collarNutGeo, matBrass));
  collarNut.position.set(0, L.valveBaseY + 0.010 * S, 0);
  animGroup.add(collarNut);
  collarNutGeo.dispose();

  const valvePts = [
    [0, 0],
    [L.rValve * 1.05, 0],
    [L.rValve * 1.08, 0.014 * S],
    [L.rValve * 0.94, 0.022 * S],
    [L.rValve * 0.94, L.valveH * 0.72],
    [L.rValve * 1.12, L.valveH * 0.80],
    [L.rValve * 1.12, L.valveH * 0.94],
    [L.rValve * 0.82, L.valveH],
    [0, L.valveH]
  ];
  const valveGeo = makeLatheProfile(valvePts, 18);
  const valveBody = markNamedPart(makeMesh('stove_valve_body', valveGeo, matBrass));
  valveBody.position.set(0, L.valveBaseY, 0);
  animGroup.add(valveBody);
  valveGeo.dispose();

  const stemPts = [
    [0, 0],
    [L.rStem * 1.25, 0],
    [L.rStem * 0.95, L.stemH * 0.25],
    [L.rStem * 0.88, L.stemH * 0.78],
    [L.rStem * 1.18, L.stemH],
    [0, L.stemH]
  ];
  const stemGeo = makeLatheProfile(stemPts, 14);
  const mixingTube = markNamedPart(makeMesh('stove_mixing_tube', stemGeo, matSteel));
  mixingTube.position.set(0, L.valveTopY - 0.008 * S, 0);
  animGroup.add(mixingTube);
  stemGeo.dispose();

  const portGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, L.rStem * 2.15, 8);
  portGeo.rotateZ(Math.PI * 0.5);
  const intakePort = makeMesh('stove_air_intake_port', portGeo, matRubber);
  intakePort.position.set(0, L.valveTopY + L.stemH * 0.42, 0);
  animGroup.add(intakePort);
  portGeo.dispose();

  const burnerPts = [
    [0, 0],
    [L.rStem * 1.15, 0],
    [L.rBurner * 0.72, L.burnerH * 0.28],
    [L.rBurner, L.burnerH * 0.72],
    [L.rBurner * 1.04, L.burnerH * 0.92],
    [L.rBurner * 0.92, L.burnerH],
    [L.rBurner * 0.76, L.burnerH * 0.80],
    [0, L.burnerH * 0.78]
  ];
  const burnerGeo = makeLatheProfile(burnerPts, 24);
  const burnerBowl = markNamedPart(makeMesh('stove_burner_bowl', burnerGeo, matSteel));
  burnerBowl.position.set(0, L.burnerBaseY, 0);
  animGroup.add(burnerBowl);
  burnerGeo.dispose();

  const diffPts = [
    [0, 0],
    [L.rBurner * 0.66, 0],
    [L.rBurner * 0.68, 0.010 * S],
    [L.rBurner * 0.54, 0.016 * S],
    [0, 0.018 * S]
  ];
  const diffGeo = makeLatheProfile(diffPts, 18);
  const burnerDiffuser = markNamedPart(makeMesh('stove_burner_diffuser', diffGeo, matBrass));
  burnerDiffuser.position.set(0, L.burnerBaseY + L.burnerH * 0.72, 0);
  animGroup.add(burnerDiffuser);
  diffGeo.dispose();

  const flameCrownGroup = makeOffsetGroup(animGroup, 'stove_flame_crown', { pos: [0, L.burnerTopY - 0.006 * S, 0] });
  const petalGeo = makeFaceted(new THREE.ConeGeometry(0.011 * S, 0.022 * S, 5));
  const petalCount = 8;
  for (let i = 0; i < petalCount; i++) {
    const a = (i / petalCount) * Math.PI * 2;
    const petal = makeMesh(`stove_flame_jet_${i + 1}`, petalGeo, matFlame, false);
    petal.position.set(Math.cos(a) * L.rBurner * 0.46, 0.008 * S, Math.sin(a) * L.rBurner * 0.46);
    petal.rotation.set(Math.sin(a) * 0.24, 0, -Math.cos(a) * 0.24);
    flameCrownGroup.add(petal);
  }
  petalGeo.dispose();

  const armPts = [
    [0, 0],
    [0.068 * S, 0.010 * S],
    [0.072 * S, 0.044 * S],
    [0.056 * S, 0.052 * S],
    [0.048 * S, 0.045 * S],
    [0.036 * S, 0.052 * S],
    [0.028 * S, 0.045 * S],
    [0.016 * S, 0.052 * S],
    [0, 0.036 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
  const knuckleGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.020 * S, 0.004 * S, 2, 2.3);
  const armAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

  for (let i = 0; i < armAngles.length; i++) {
    const ang = armAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const knuckle = makeMesh(`stove_arm_knuckle_${i + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(ca * (L.rBurner * 0.84), L.potArmBaseY + 0.014 * S, sa * (L.rBurner * 0.84));
    knuckle.rotation.y = -ang;
    animGroup.add(knuckle);

    const arm = markNamedPart(makeMesh(`stove_pot_arm_${i + 1}`, armGeo, matSteel));
    arm.position.set(ca * (L.rBurner * 0.80), L.potArmBaseY + 0.004 * S, sa * (L.rBurner * 0.80));
    arm.rotation.y = -ang;
    animGroup.add(arm);
  }
  armGeo.dispose();
  knuckleGeo.dispose();

  const valveStem = makeStrutBetween(
    'stove_valve_stem',
    [L.rValve * 0.72, L.valveCenterY, 0],
    [L.rValve + 0.046 * S, L.valveCenterY, 0],
    [0.010 * S, 0.009 * S],
    matBrass,
    { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(valveStem);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rValve + 0.046 * S, L.valveCenterY, 0], {
    role: 'fuel_valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-10, 95] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 0.92] });

  const wireLoopPts = [
    [0, 0, -0.008 * S],
    [0.036 * S, 0, -0.022 * S],
    [0.064 * S, 0, -0.016 * S],
    [0.070 * S, 0, 0],
    [0.064 * S, 0, 0.016 * S],
    [0.036 * S, 0, 0.022 * S],
    [0, 0, 0.008 * S]
  ];
  const wireLoopGeo = makeTaperedTube(wireLoopPts, 0.0048 * S, 18, 8);
  const valveLever = markNamedPart(makeMesh('stove_valve_lever', wireLoopGeo, matSteel));
  leverOffset.add(valveLever);
  wireLoopGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.034 * S, 0.005 * S, 2, 2.3);
  const leverGrip = makeMesh('stove_valve_grip', leverGripGeo, matIgniter);
  leverGrip.position.set(0.066 * S, 0, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const piezoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.028 * S, 0.006 * S, 2, roleProfile.smoothness));
  const piezoBox = markNamedPart(makeMesh('stove_piezo_housing', piezoBoxGeo, matRubber));
  piezoBox.position.set(-(L.rValve + 0.014 * S), L.valveCenterY, 0.012 * S);
  animGroup.add(piezoBox);
  piezoBoxGeo.dispose();

  const piezoBtnGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const piezoBtn = markNamedPart(makeMesh('stove_piezo_button', piezoBtnGeo, matIgniter));
  piezoBtn.position.set(-(L.rValve + 0.024 * S), L.valveCenterY - 0.004 * S, 0.012 * S);
  animGroup.add(piezoBtn);
  piezoBtnGeo.dispose();

  const sparkWirePts = [
    [-(L.rValve + 0.012 * S), L.valveCenterY + 0.018 * S, 0.012 * S],
    [-(L.rValve + 0.022 * S), L.valveTopY + L.stemH * 0.55, 0.010 * S],
    [-(L.rBurner * 0.88), L.burnerBaseY + L.burnerH * 0.55, 0.006 * S],
    [-(L.rBurner * 0.68), L.burnerTopY + 0.002 * S, 0.004 * S]
  ];
  const sparkWireGeo = makeTaperedTube(sparkWirePts, 0.0038 * S, 14, 6);
  const sparkWire = makeMesh('stove_spark_electrode', sparkWireGeo, matBrass);
  animGroup.add(sparkWire);
  sparkWireGeo.dispose();

  const hingeSpine = makeStrutBetween(
    'stove_hinge_spine',
    [0, L.valveCenterY + 0.008 * S, -L.rValve * 0.88],
    [0, L.hingeY, L.hingeZ],
    [0.012 * S, 0.010 * S],
    matSteel,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(hingeSpine);

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 12);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeBarrel = makeMesh('stove_hinge_barrel', hingeBarrelGeo, matBrass);
  hingeBarrel.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'windscreen_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.94, L.lidArchH, {
    hollow: true,
    wallThickness: 0.012 * S
  });
  const lidMesh = markNamedPart(makeMesh('stove_windscreen_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.028 * S, 0.026 * S, L.lidH + 0.008 * S, L.lidD + 0.010 * S, L.lidD + 0.008 * S, L.lidArchH + 0.008 * S,
    { hollow: true, wallThickness: 0.010 * S }
  ));
  const lidBand = makeMesh('stove_windscreen_band', lidBandGeo, matBrass);
  lidBand.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.3));
  const lidLatch = makeMesh('stove_windscreen_latch', lidLatchGeo, matIgniter);
  lidLatch.position.set(0, 0.008 * S, L.lidD + 0.008 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.potArmTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.burnerTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pocket_stove_body',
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