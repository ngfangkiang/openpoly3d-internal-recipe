// Asset: rotatable_stone_crank | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rotatable_stone_crank',
  name: 'Rotatable Stone Crank',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_trigger', 'puzzle_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crank', 'stone', 'puzzle', 'trigger', 'mechanism', 'rotary', 'temple'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left mechanical linkage conduit port on pedestal flank',
    port_b: 'Right mechanical linkage conduit port on pedestal flank',
    top_stack: 'Top center anchor on stone crown or rune arch for small props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_granite',
      options: ['ancient_granite', 'mossy_temple', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelSize: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasRuneArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    turnAmount: {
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
      label: 'Ancient Granite Crank',
      values: { colorway: 'ancient_granite', accentColor: '', wheelSize: 0.34, hasRuneArch: true, turnAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Temple Winch',
      values: { colorway: 'mossy_temple', accentColor: '', wheelSize: 0.26, hasRuneArch: false, turnAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Crank',
      values: { colorway: 'obsidian_forge', accentColor: '', wheelSize: 0.42, hasRuneArch: true, turnAmount: 0.3, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Activated Rune Crank',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', wheelSize: 0.36, hasRuneArch: true, turnAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Mossy Pedestal',
      values: { colorway: 'mossy_temple', accentColor: '#FF9E2C', wheelSize: 0.38, hasRuneArch: false, turnAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'stone_wall_lever',
    'iron_portcullis_gate',
    'arcane_rune_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_granite', 'mossy_temple', 'obsidian_forge'], 'ancient_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelSize = clamp(options.wheelSize, 0.26, 0.42, 0.34);
  const hasRuneArch = options.hasRuneArch !== undefined ? Boolean(options.hasRuneArch) : true;
  const turnAmount = clamp(options.turnAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelSize, hasRuneArch, turnAmount, nightMode, scale: scaleVal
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
    ancient_granite: { stone: '#7A828E', stoneDark: '#525964', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', rune: '#00E5FF' },
    mossy_temple:    { stone: '#6E7D70', stoneDark: '#48544B', iron: '#3F4640', brass: '#C89B4B', wood: '#7D512C', rune: '#3FB950' },
    obsidian_forge:  { stone: '#464B57', stoneDark: '#2C303A', iron: '#2A2F38', brass: '#E09F3E', wood: '#633B22', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rWheel = wheelSize * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.68 * S;
  const stepW = 0.62 * S;
  const stepH = 0.09 * S;
  const stepD = 0.54 * S;
  const pedW = 0.44 * S;
  const pedH = 0.68 * S;
  const pedD = 0.38 * S;
  const plinthTopY = plinthH;
  const stepTopY = plinthTopY + stepH;
  const pedTopY = stepTopY + pedH;
  const axleY = pedTopY - 0.08 * S;
  const axleZ = pedD * 0.5 + 0.125 * S;
  const rearGearZ = -pedD * 0.5 - 0.068 * S;
  const rAxle = 0.044 * S;
  const rHub = 0.105 * S;
  const rPinion = 0.092 * S;
  const rRatchet = 0.152 * S;
  const meshDist = rPinion + rRatchet - 0.014 * S;
  const ratchetX = meshDist * 0.80;
  const ratchetY = axleY - meshDist * 0.60;
  const archSpanX = plinthW * 0.5 - 0.09 * S;
  const archTopY = axleY + rWheel + 0.16 * S;
  const turnRad = turnAmount * Math.PI * 2;

  const L = strictLayout({
    S, rWheel, plinthW, plinthH, plinthD, stepW, stepH, stepD,
    pedW, pedH, pedD, plinthTopY, stepTopY, pedTopY,
    axleY, axleZ, rearGearZ, rAxle, rHub, rPinion, rRatchet,
    meshDist, ratchetX, ratchetY, archSpanX, archTopY, turnRad
  });

  const matStone = makeMat('mat_crank_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_crank_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_crank_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crank_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_crank_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matRune = makeMat('mat_crank_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crank_stone) matByName.mat_crank_stone.color.set(p.stone);
    if (matByName.mat_crank_stone_dark) matByName.mat_crank_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_crank_iron) matByName.mat_crank_iron.color.set(p.iron);
    if (matByName.mat_crank_brass) matByName.mat_crank_brass.color.set(p.brass);
    if (matByName.mat_crank_wood) matByName.mat_crank_wood.color.set(p.wood);
    if (matByName.mat_crank_rune) {
      matByName.mat_crank_rune.color.set(rColor);
      setDayEmissive(matByName.mat_crank_rune, rColor, 0.18);
      setNightEmissive(matByName.mat_crank_rune, rColor, 1.35);
    }
  });

  // 1. Stepped Carved Stone Plinth & Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.35, 0.96)));
  const plinthMesh = markNamedPart(makeMesh('crank_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.018 * S, 2, 2.4, 0.94)));
  const stepMesh = markNamedPart(makeMesh('crank_plinth_step', stepGeo, matStone));
  stepMesh.position.set(0, L.plinthTopY + L.stepH * 0.5 - 0.004 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.014 * S, 1, 2.5, 0.90)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cBlock = makeMesh(`crank_plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matStone);
      cBlock.position.set(sx * (L.plinthW * 0.5 - 0.058 * S), 0.06 * S, sz * (L.plinthD * 0.5 - 0.058 * S));
      cBlock.rotation.y = (rand() - 0.5) * 0.04;
      animGroup.add(cBlock);
    }
  }
  cornerGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, 2.35, 0.90)));
  const pedMesh = markNamedPart(makeMesh('crank_pedestal_body', pedGeo, matStone));
  pedMesh.position.set(0, L.stepTopY + L.pedH * 0.5 - 0.012 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.pedW * 1.06, 0.075 * S, L.pedD * 1.06, 0.016 * S, 2, 2.4, 0.94)));
  const crownMesh = markNamedPart(makeMesh('crank_pedestal_crown', crownGeo, matStoneDark));
  crownMesh.position.set(0, L.pedTopY + 0.016 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Twin side buttress cheeks for silhouette taper
  const cheekPts = [
    [-0.14 * S, 0], [0.14 * S, 0], [0.10 * S, 0.36 * S], [-0.08 * S, 0.42 * S], [-0.14 * S, 0.24 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(cheekPts, 0.065 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
  })));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`crank_buttress_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStoneDark);
    cheek.position.set(sx * (L.pedW * 0.5 + 0.014 * S), L.stepTopY - 0.01 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Rear recessed gear housing & side conduit ports (back_34 detail)
  const rearBayGeo = makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.56, 0.075 * S, 0.042 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('crank_rear_bay', rearBayGeo, matStoneDark));
  rearBay.position.set(0, L.stepTopY + L.pedH * 0.44, -L.pedD * 0.5 - 0.018 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.042 * S, 0.032 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const port = makeMesh(`crank_conduit_port_${sx > 0 ? 'l' : 'r'}`, portFlangeGeo, matIron);
    port.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    port.position.set(sx * (L.pedW * 0.5 + 0.022 * S), L.stepTopY + L.pedH * 0.34, -0.02 * S);
    animGroup.add(port);
  }
  portFlangeGeo.dispose();

  // Front & rear brass bearing collars + pedestal rivets
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.024 * S], [0.072 * S, 0.048 * S], [0.068 * S, 0.088 * S], [0, 0.088 * S]
  ], 16));
  const frontBearing = markNamedPart(makeMesh('crank_bearing_front', bearingGeo, matBrass));
  frontBearing.rotation.x = Math.PI * 0.5;
  frontBearing.position.set(0, L.axleY, L.pedD * 0.5 - 0.016 * S);
  animGroup.add(frontBearing);

  const rearBearing = makeMesh('crank_bearing_rear', bearingGeo, matBrass);
  rearBearing.rotation.x = -Math.PI * 0.5;
  rearBearing.position.set(0, L.axleY, -L.pedD * 0.5 + 0.016 * S);
  animGroup.add(rearBearing);
  bearingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rx = Math.cos(ang) * 0.078 * S;
    const ry = Math.sin(ang) * 0.078 * S;
    const rFront = makeMesh(`crank_bearing_rivet_f_${i + 1}`, rivetGeo, matIron);
    rFront.position.set(rx, L.axleY + ry, L.pedD * 0.5 + 0.012 * S);
    animGroup.add(rFront);
  }

  // Front carved rune plaque decal on pedestal lower face
  const matPlaqueDecal = makeCanvasDecal('mat_crank_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333942';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.15,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.08,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('crank_pedestal_plaque', pedMesh, matPlaqueDecal, [0.24 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, -0.16 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Primary Rotary Crank Assembly (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'crank_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: turnAmount
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_turn_offset', { rot: [0, 0, -L.turnRad] });

  // Through-pedestal forged iron axle shaft (spans front hub to rear pinion)
  const axleLen = (L.axleZ - L.rearGearZ) + 0.14 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5], [L.rAxle, -axleLen * 0.5], [L.rAxle, axleLen * 0.5], [0, axleLen * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('crank_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, 0, -(L.axleZ - L.rearGearZ) * 0.5);
  rotorOffset.add(axleMesh);
  axleGeo.dispose();

  // Carved Stone Crank Cogwheel
  const wheelCogPts = makeCogPoints(12, L.rWheel, L.rWheel * 0.84, 0.46);
  const wheelGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(wheelCogPts, 0.078 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  })));
  const wheelMesh = markNamedPart(makeMesh('crank_stone_wheel', wheelGeo, matStone));
  wheelMesh.position.set(0, 0, 0);
  rotorOffset.add(wheelMesh);
  wheelGeo.dispose();

  // Iron rim clamp bands & 4 radial spoke straps
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.rWheel * 0.82, 0.022 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const spoke = makeMesh(`crank_wheel_spoke_${i + 1}`, spokeGeo, matIron);
    spoke.rotation.z = ang;
    spoke.position.set(-Math.sin(ang) * (L.rWheel * 0.42), Math.cos(ang) * (L.rWheel * 0.42), 0.044 * S);
    rotorOffset.add(spoke);

    const sRivet = makeMesh(`crank_wheel_rivet_${i + 1}`, rivetGeo, matBrass);
    sRivet.position.set(-Math.sin(ang) * (L.rWheel * 0.72), Math.cos(ang) * (L.rWheel * 0.72), 0.056 * S);
    rotorOffset.add(sRivet);
  }
  spokeGeo.dispose();

  // Central bronze/iron hub boss + glowing rune core crystal + circular rune dial
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.028 * S], [L.rHub * 0.84, 0.046 * S], [L.rHub * 0.76, 0.054 * S], [0, 0.054 * S]
  ], 16));
  const hubMesh = markNamedPart(makeMesh('crank_hub_boss', hubGeo, matBrass));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, 0, 0.032 * S);
  rotorOffset.add(hubMesh);
  hubGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreGem = markNamedPart(makeMesh('crank_core_gem', coreGemGeo, matRune, false));
  coreGem.position.set(0, 0, 0.092 * S);
  coreGem.scale.set(1.0, 1.0, 0.55);
  rotorOffset.add(coreGem);
  coreGemGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_crank_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * h * 0.24);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.10,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.70,
    nightUseAccent: true
  });
  mountSurfaceDecal('crank_hub_dial', hubMesh, matDialDecal, [L.rHub * 1.48, L.rHub * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorOffset
  });

  // Forged Crank Arm, Counterweight Lug & Turned Wooden Grip Handle
  const armLen = L.rWheel * 0.78;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, armLen + 0.06 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const crankArm = markNamedPart(makeMesh('crank_arm_bar', crankArmGeo, matIron));
  crankArm.position.set(0, armLen * 0.5, 0.056 * S);
  rotorOffset.add(crankArm);
  crankArmGeo.dispose();

  const counterLugGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.095 * S, 0.085 * S, 0.044 * S, 0.012 * S, 1, 2.4)));
  const counterLug = makeMesh('crank_counterweight_lug', counterLugGeo, matStoneDark);
  counterLug.position.set(0, -L.rWheel * 0.58, 0.046 * S);
  rotorOffset.add(counterLug);
  counterLugGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.025 * S], [0.038 * S, 0.055 * S],
    [0.044 * S, 0.115 * S], [0.036 * S, 0.175 * S], [0.028 * S, 0.205 * S], [0, 0.205 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('crank_handle_grip', gripGeo, matWood));
  gripMesh.rotation.x = Math.PI * 0.5;
  gripMesh.position.set(0, armLen, 0.062 * S);
  rotorOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 12));
  const ferruleBase = makeMesh('crank_handle_ferrule_base', ferruleGeo, matBrass);
  ferruleBase.rotation.x = Math.PI * 0.5;
  ferruleBase.position.set(0, armLen, 0.058 * S);
  rotorOffset.add(ferruleBase);

  const ferruleTip = makeMesh('crank_handle_ferrule_tip', ferruleGeo, matBrass);
  ferruleTip.rotation.x = Math.PI * 0.5;
  ferruleTip.position.set(0, armLen, 0.246 * S);
  rotorOffset.add(ferruleTip);
  ferruleGeo.dispose();

  // Rear Pinion Gear mounted on rotorOffset so it spins with the crank
  const pinionPts = makeCogPoints(8, L.rPinion, L.rPinion * 0.76, 0.45);
  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pinionPts, 0.052 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const pinionMesh = markNamedPart(makeMesh('crank_rear_pinion', pinionGeo, matIron));
  pinionMesh.position.set(0, 0, L.rearGearZ - L.axleZ);
  rotorOffset.add(pinionMesh);
  pinionGeo.dispose();

  // 3. Meshing Secondary Ratchet Gear (gear_pivot) & Pawl
  const ratchetMountGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.042 * S, 0.082 * S], [0, 0.082 * S]
  ], 12));
  const ratchetMount = makeMesh('crank_ratchet_mount', ratchetMountGeo, matIron);
  ratchetMount.rotation.x = -Math.PI * 0.5;
  ratchetMount.position.set(L.ratchetX, L.ratchetY, -L.pedD * 0.5 + 0.015 * S);
  animGroup.add(ratchetMount);
  ratchetMountGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.ratchetX, L.ratchetY, L.rearGearZ], {
    role: 'ratchet_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: turnAmount
  }));
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_turn_offset', { rot: [0, 0, L.turnRad * 1.5] });

  const ratchetPts = makeCogPoints(12, L.rRatchet, L.rRatchet * 0.80, 0.44);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.046 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const ratchetMesh = markNamedPart(makeMesh('crank_ratchet_gear', ratchetGeo, matBrass));
  gearOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  const ratchetCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.044 * S, 0.032 * S], [0, 0.032 * S]
  ], 12));
  const ratchetCap = makeMesh('crank_ratchet_cap', ratchetCapGeo, matIron);
  ratchetCap.rotation.x = -Math.PI * 0.5;
  ratchetCap.position.set(0, 0, -0.022 * S);
  gearOffset.add(ratchetCap);
  ratchetCapGeo.dispose();

  // Ratchet Pawl bolted to pedestal side
  const pawlMesh = makeStrutBetween(
    'crank_ratchet_pawl',
    [L.pedW * 0.44, L.ratchetY + 0.175 * S, L.rearGearZ],
    [L.ratchetX + 0.02 * S, L.ratchetY + L.rRatchet * 0.86, L.rearGearZ],
    [0.018 * S, 0.012 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(pawlMesh);

  // 4. Optional Carved Rune Pillar Arch & Keystone Crystal
  if (hasRuneArch) {
    const pillarH = L.archTopY - L.plinthTopY;
    const pillarGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.125 * S, pillarH, 0.135 * S, 0.016 * S, 2, 2.35, 0.92)));
    const pCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.155 * S, 0.055 * S, 0.165 * S, 0.012 * S, 1, 2.4)));
    for (const sx of [-1, 1]) {
      const px = sx * L.archSpanX;
      const pillar = markNamedPart(makeMesh(`crank_arch_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matStone));
      pillar.position.set(px, L.plinthTopY + pillarH * 0.5 - 0.012 * S, -0.02 * S);
      animGroup.add(pillar);

      const pCap = makeMesh(`crank_arch_cap_${sx > 0 ? 'l' : 'r'}`, pCapGeo, matStoneDark);
      pCap.position.set(px, L.archTopY - 0.015 * S, -0.02 * S);
      animGroup.add(pCap);

      makeStrutBetween(
        `crank_arch_brace_${sx > 0 ? 'l' : 'r'}`,
        [px - sx * 0.04 * S, L.archTopY - 0.12 * S, -0.02 * S],
        [sx * (L.pedW * 0.46), L.pedTopY - 0.04 * S, -0.02 * S],
        0.016 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
    pillarGeo.dispose();
    pCapGeo.dispose();

    const lintelW = L.archSpanX * 2 + 0.22 * S;
    const lintelGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(lintelW, 0.12 * S, 0.16 * S, 0.018 * S, 2, 2.35, 0.90)));
    const lintel = markNamedPart(makeMesh('crank_arch_lintel', lintelGeo, matStoneDark));
    lintel.position.set(0, L.archTopY + 0.055 * S, -0.02 * S);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const keyFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, 0.075 * S], [0.085 * S, 0.075 * S], [0.062 * S, -0.085 * S], [0, -0.105 * S], [-0.062 * S, -0.085 * S]],
      0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const keyFrame = makeMesh('crank_arch_keystone_frame', keyFrameGeo, matBrass);
    keyFrame.position.set(0, L.archTopY + 0.052 * S, 0.065 * S);
    animGroup.add(keyFrame);
    keyFrameGeo.dispose();

    const keyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const keyGem = markNamedPart(makeMesh('crank_arch_keystone', keyGemGeo, matRune, false));
    keyGem.position.set(0, L.archTopY + 0.052 * S, 0.092 * S);
    keyGem.scale.set(0.85, 1.25, 0.55);
    animGroup.add(keyGem);
    keyGemGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Standard Sockets & Colliders
  addSocket('port_a', animGroup, [-L.pedW * 0.5 - 0.065 * S, L.stepTopY + L.pedH * 0.34, -0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pedW * 0.5 + 0.065 * S, L.stepTopY + L.pedH * 0.34, -0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, hasRuneArch ? L.archTopY + 0.115 * S : L.pedTopY + 0.054 * S, hasRuneArch ? -0.02 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, stepMesh, pedMesh, crownMesh], {
    name: 'col_crank_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([wheelMesh, gripMesh], {
    name: 'col_crank_rotor',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'mechanism'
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