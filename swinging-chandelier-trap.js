// Asset: swinging_chandelier_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pendulum Gothic Chandelier Trap
// Blueprint: Stone Ceiling Boss + Ratchet Trip Lever (lever_pivot) + Swinging Iron Wheel (pendulum_pivot)

export const meta = {
  id: 'swinging_chandelier_trap',
  name: 'Swinging Chandelier Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['kinetic_trap', 'pendulum_hazard', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'chandelier', 'pendulum', 'gothic', 'hazard', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling stone boss for snapping to vaulted beams or dungeon ceilings',
    interior_socket: 'Central chandelier cage core for arcane relics or glowing status VFX',
    slot_1: 'Bottom drop-finial tip for hazard sweep trails or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_crypt',
      options: ['forged_crypt', 'gilded_cathedral', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.92,
      step: 0.05
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasTrapBlades: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Crypt Chandelier Trap',
      values: { colorway: 'forged_crypt', accentColor: '', wheelRadius: 0.68, candleCount: 6, hasTrapBlades: true, swingAngle: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Sanctuary Chandelier',
      values: { colorway: 'gilded_cathedral', accentColor: '', wheelRadius: 0.52, candleCount: 4, hasTrapBlades: false, swingAngle: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cathedral Scythe Wheel',
      values: { colorway: 'gilded_cathedral', accentColor: '', wheelRadius: 0.92, candleCount: 8, hasTrapBlades: true, swingAngle: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Midnight Pendulum',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', wheelRadius: 0.72, candleCount: 6, hasTrapBlades: true, swingAngle: -0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Four-Blade Guillotine Ring',
      values: { colorway: 'forged_crypt', accentColor: '#FF3B6B', wheelRadius: 0.80, candleCount: 4, hasTrapBlades: true, swingAngle: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_spike_floor_trap',
    'iron_portcullis_gate',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_crypt', 'gilded_cathedral', 'cursed_obsidian'], 'forged_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.52, 0.92, 0.68);
  const candleCount = clampInt(options.candleCount, 4, 8, 6);
  const evenCandles = candleCount % 2 === 0 ? candleCount : candleCount - 1;
  const hasTrapBlades = options.hasTrapBlades !== undefined ? Boolean(options.hasTrapBlades) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, candleCount: evenCandles, hasTrapBlades, swingAngle, nightMode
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
    forged_crypt:     { stone: '#6D747E', iron: '#383F49', brass: '#D4A24C', steel: '#AEB9C6', wax: '#F5EBD6', grip: '#B83A3A', flame: '#FF9E2C', rune: '#FF9E2C' },
    gilded_cathedral: { stone: '#8B857B', iron: '#4B443E', brass: '#E2B44F', steel: '#C2CCD6', wax: '#FFF6E5', grip: '#9E2B3B', flame: '#FFB340', rune: '#FFD25A' },
    cursed_obsidian:  { stone: '#4B505E', iron: '#2B303B', brass: '#8E99A8', steel: '#95A5B8', wax: '#D8DDE6', grip: '#6E2B5C', flame: '#00E5FF', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_crypt;
  const flameHex = resolveHex(accentColor, pal.flame);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = 1.0;
  const rWheel = wheelRadius * S;
  const wheelThick = 0.085 * S;
  const wheelHeight = 0.115 * S;
  const chainLen = 1.08 * S;
  const hubH = 0.34 * S;
  const rHub = 0.145 * S;
  const finialDrop = (hasTrapBlades ? 0.38 : 0.22) * S;
  const bossH = 0.16 * S;
  const rBoss = 0.36 * S;
  const collarDrop = 0.22 * S;
  const totalDropBelowHinge = chainLen + hubH * 0.55 + finialDrop;
  const hingeY = totalDropBelowHinge + 0.08 * S;
  const anchorY = hingeY + collarDrop;
  const swingRad = swingAngle * 0.72;
  const leverPullRad = Math.abs(swingAngle) * 0.65;
  const rCandle = 0.036 * S;
  const rFlame = 0.026 * S;
  const rRivet = 0.015 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, wheelHeight, chainLen, hubH, rHub, finialDrop,
    bossH, rBoss, collarDrop, totalDropBelowHinge, hingeY, anchorY,
    swingRad, leverPullRad, rCandle, rFlame, rRivet,
    evenCandles, hasTrapBlades: hasTrapBlades ? 1 : 0
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.56, metalness: 0.02
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_trigger_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_crypt;
    const fHex = rHex(applied.accentColor, p.flame);
    const rnHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.55);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.65);
    }
    if (matByName.mat_trigger_rune) {
      matByName.mat_trigger_rune.color.set(rnHex);
      setDayEmissive(matByName.mat_trigger_rune, rnHex, 0.25);
      setNightEmissive(matByName.mat_trigger_rune, rnHex, 1.55);
    }
  });

  // ---- 1. Ceiling Anchor Boss, Ratchet Housing & Trip Lever (Stationary) ----
  const mountGroup = makeGroup('ceiling_mount_group');
  animGroup.add(mountGroup);

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
  }
  const bossGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(octPts, L.bossH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1
  })));
  const bossMesh = markNamedPart(makeMesh('ceiling_stone_boss', bossGeo, matStone));
  bossMesh.position.set(0, L.anchorY + L.bossH * 0.5, 0);
  mountGroup.add(bossMesh);
  bossGeo.dispose();

  const bossCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoss * 1.48, 0.055 * S, L.rBoss * 1.48, 0.016 * S, 2, 2.4));
  const bossCap = makeMesh('ceiling_boss_plinth', bossCapGeo, matStone);
  bossCap.position.set(0, L.anchorY + L.bossH + 0.018 * S, 0);
  mountGroup.add(bossCap);
  bossCapGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.14 * S, -0.02 * S],
    [0.16 * S, 0.02 * S],
    [0.13 * S, 0.07 * S],
    [0.22 * S, 0.13 * S],
    [0.24 * S, 0.19 * S],
    [0, 0.19 * S]
  ], lodSeg(18, 12));
  const collarMesh = markNamedPart(makeMesh('anchor_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.hingeY + 0.05 * S, 0);
  mountGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rv = makeMesh(`anchor_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * 0.215 * S, L.anchorY - 0.012 * S, Math.sin(a) * 0.215 * S);
    mountGroup.add(rv);
  }

  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.145 * S, 0.12 * S, 0.012 * S, 1, 2.6));
  for (const [sideTag, sz] of [['f', 0.072 * S], ['b', -0.072 * S]]) {
    const ear = makeMesh(`hinge_trunnion_${sideTag}`, trunnionGeo, matIron);
    ear.position.set(0, L.hingeY + 0.028 * S, sz);
    mountGroup.add(ear);
  }
  trunnionGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.115 * S], [0.028 * S, -0.115 * S], [0.032 * S, -0.095 * S],
    [0.024 * S, -0.095 * S], [0.024 * S, 0.095 * S],
    [0.032 * S, 0.095 * S], [0.028 * S, 0.115 * S], [0, 0.115 * S]
  ], lodSeg(14, 10));
  const axleMesh = markNamedPart(makeMesh('pendulum_hinge_axle', axleGeo, matBrass));
  axleMesh.rotation.x = Math.PI / 2;
  axleMesh.position.set(0, L.hingeY, 0);
  mountGroup.add(axleMesh);
  axleGeo.dispose();

  const ratchetGeo = makeRecessedPanel(0.18 * S, 0.14 * S, 0.13 * S, 0.022 * S, 0.024 * S, 0.010 * S, { face: '+z' });
  const ratchetBox = markNamedPart(makeMesh('ratchet_trigger_box', ratchetGeo, matIron));
  ratchetBox.position.set(0.20 * S, L.anchorY - 0.035 * S, 0.03 * S);
  mountGroup.add(ratchetBox);
  ratchetGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_trap_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w - 30, h - 32);
    ctx2d.lineTo(30, h - 32);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP', w * 0.5, h * 0.64, w - 68);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('ratchet_rune_plate', ratchetBox, matWarningDecal, [0.13 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.024 * S,
    parent: mountGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', mountGroup, [0.29 * S, L.anchorY - 0.035 * S, 0.03 * S], {
    role: 'trap_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] },
    defaultOpenRatio: Math.abs(swingAngle)
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [L.leverPullRad, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.19 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const leverArm = makeMesh('release_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0.012 * S, -0.075 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, -0.045 * S], [0.026 * S, -0.042 * S], [0.032 * S, 0], [0.026 * S, 0.042 * S], [0, 0.045 * S]
  ], lodSeg(12, 8));
  const leverKnob = markNamedPart(makeMesh('release_lever_grip', leverKnobGeo, matGrip));
  leverKnob.position.set(0.012 * S, -0.175 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const counterweightGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const counterweight = makeMesh('ratchet_counterweight_tag', counterweightGeo, matBrass);
  counterweight.position.set(-0.22 * S, L.anchorY - 0.16 * S, -0.04 * S);
  mountGroup.add(counterweight);
  counterweightGeo.dispose();
  mountGroup.add(makeStrutBetween('counterweight_chain', [-0.20 * S, L.anchorY - 0.02 * S, -0.04 * S], [-0.22 * S, L.anchorY - 0.13 * S, -0.04 * S], 0.011 * S, matIron, { embed: 0.012 * S }));

  // ---- 2. Swinging Pendulum Chandelier Assembly ----
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-55, 55] },
    defaultOpenRatio: swingAngle,
    idleMotion: { swayAmpDeg: 36, swayHz: 0.45 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.095 * S, 0.016 * S, 1, 2.6));
  const clevisTop = makeMesh('pendulum_top_clevis', clevisGeo, matIron);
  clevisTop.position.set(0, -0.032 * S, 0);
  pendulumOffset.add(clevisTop);
  clevisGeo.dispose();

  const linkCount = 7;
  const linkSpan = (L.chainLen - 0.12 * S) / linkCount;
  const linkPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    linkPts.push([Math.cos(a) * 0.036 * S, Math.sin(a) * (linkSpan * 0.68), 0]);
  }
  const linkGeo = makeTaperedTube(linkPts, 0.015 * S, 16, 6, { closed: true });
  for (let i = 0; i < linkCount; i++) {
    const lk = makeMesh(`suspension_chain_link_${i + 1}`, linkGeo, matIron);
    lk.position.set(0, -0.09 * S - (i + 0.5) * linkSpan, 0);
    lk.rotation.y = (i % 2) * (Math.PI * 0.5);
    pendulumOffset.add(lk);
  }
  linkGeo.dispose();

  pendulumOffset.add(makeStrutBetween('pendulum_core_rod', [0, -0.03 * S, 0], [0, -L.chainLen - 0.04 * S, 0], 0.014 * S, matIron, { embed: 0.015 * S }));

  const crownY = -L.chainLen;
  const wheelY = crownY - L.hubH * 0.56;

  const hubGeo = makeLatheProfile([
    [0, -L.hubH * 0.62],
    [0.085 * S, -L.hubH * 0.58],
    [L.rHub, -L.hubH * 0.34],
    [L.rHub * 0.86, -L.hubH * 0.10],
    [L.rHub * 0.65, L.hubH * 0.16],
    [L.rHub * 0.92, L.hubH * 0.36],
    [0.072 * S, L.hubH * 0.52],
    [0, L.hubH * 0.56]
  ], lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('chandelier_crown_hub', hubGeo, matIron));
  hubMesh.position.set(0, wheelY + L.hubH * 0.12, 0);
  pendulumOffset.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [L.rHub * 0.72, -0.022 * S],
    [L.rHub * 1.06, -0.022 * S],
    [L.rHub * 1.06, 0.022 * S],
    [L.rHub * 0.72, 0.022 * S],
    [L.rHub * 0.72, -0.022 * S]
  ], lodSeg(18, 12));
  const hubCollar = makeMesh('chandelier_hub_brass_ring', hubCollarGeo, matBrass);
  hubCollar.position.set(0, wheelY, 0);
  pendulumOffset.add(hubCollar);
  hubCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pendulumOffset, [0, wheelY + L.hubH * 0.06, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0)));
  const coreGem = markNamedPart(makeMesh('chandelier_rune_core', coreGemGeo, matRune, false));
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ribPts = [
      [ca * 0.06 * S, wheelY + L.hubH * 0.42, sa * 0.06 * S],
      [ca * (L.rHub + 0.045 * S), wheelY + L.hubH * 0.14, sa * (L.rHub + 0.045 * S)],
      [ca * (L.rHub + 0.032 * S), wheelY - L.hubH * 0.18, sa * (L.rHub + 0.032 * S)],
      [ca * 0.06 * S, wheelY - L.hubH * 0.44, sa * 0.06 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.015 * S, 12, 6);
    pendulumOffset.add(makeMesh(`hub_cage_rib_${i + 1}`, ribGeo, matBrass));
    ribGeo.dispose();
  }

  // ---- 3. Main Gothic Wagon-Wheel Hoop, Spokes & Suspension Struts ----
  const rIn = L.rWheel - L.wheelThick * 0.5;
  const rOut = L.rWheel + L.wheelThick * 0.5;
  const hh = L.wheelHeight * 0.5;
  const ch = 0.014 * S;
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rIn + ch, -hh],
    [rOut - ch, -hh],
    [rOut, -hh + ch],
    [rOut, hh - ch],
    [rOut - ch, hh],
    [rIn + ch, hh],
    [rIn, hh - ch],
    [rIn, -hh + ch],
    [rIn + ch, -hh]
  ], lodSeg(30, 20)));
  const hoopMesh = markNamedPart(makeMesh('chandelier_iron_wheel', hoopGeo, matIron));
  hoopMesh.position.set(0, wheelY, 0);
  pendulumOffset.add(hoopMesh);
  hoopGeo.dispose();

  const trimLipGeo = makeLatheProfile([
    [rOut - 0.004 * S, -0.016 * S],
    [rOut + 0.012 * S, -0.012 * S],
    [rOut + 0.012 * S, 0.012 * S],
    [rOut - 0.004 * S, 0.016 * S],
    [rOut - 0.004 * S, -0.016 * S]
  ], lodSeg(30, 20));
  const trimLipTop = makeMesh('wheel_brass_band_top', trimLipGeo, matBrass);
  trimLipTop.position.set(0, wheelY + hh - 0.018 * S, 0);
  pendulumOffset.add(trimLipTop);
  const trimLipBot = makeMesh('wheel_brass_band_bot', trimLipGeo, matBrass);
  trimLipBot.position.set(0, wheelY - hh + 0.018 * S, 0);
  pendulumOffset.add(trimLipBot);
  trimLipGeo.dispose();

  const suspensionY = crownY + 0.14 * S;
  const suspCollarGeo = makeLatheProfile([
    [0, -0.045 * S], [0.068 * S, -0.045 * S], [0.078 * S, 0], [0.068 * S, 0.045 * S], [0, 0.045 * S]
  ], lodSeg(14, 10));
  const suspCollar = makeMesh('suspension_split_collar', suspCollarGeo, matBrass);
  suspCollar.position.set(0, suspensionY, 0);
  pendulumOffset.add(suspCollar);
  suspCollarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    pendulumOffset.add(makeStrutBetween(
      `wheel_spoke_${i + 1}`,
      [ca * (L.rHub * 0.72), wheelY, sa * (L.rHub * 0.72)],
      [ca * (L.rWheel - 0.01 * S), wheelY, sa * (L.rWheel - 0.01 * S)],
      [0.022 * S, 0.018 * S],
      matIron,
      { embed: 0.018 * S }
    ));
    pendulumOffset.add(makeStrutBetween(
      `wheel_hang_chain_${i + 1}`,
      [ca * 0.048 * S, suspensionY, sa * 0.048 * S],
      [ca * L.rWheel, wheelY + hh * 0.85, sa * L.rWheel],
      0.014 * S,
      matIron,
      { embed: 0.016 * S }
    ));
  }

  // ---- 4. Candles, Brass Sconces & Stylized Emissive Flames ----
  const panGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.042 * S, 0.025 * S],
    [0.078 * S, 0.042 * S], [0.084 * S, 0.056 * S],
    [0.064 * S, 0.056 * S], [0.052 * S, 0.038 * S], [0, 0.036 * S]
  ], lodSeg(14, 10));
  const candleGeo = makeLatheProfile([
    [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, 0.13 * S],
    [L.rCandle * 1.06, 0.155 * S], [L.rCandle * 0.88, 0.17 * S], [0, 0.165 * S]
  ], lodSeg(12, 8));
  const flameGeo = makeLatheProfile([
    [0, 0], [L.rFlame * 0.85, 0.022 * S], [L.rFlame, 0.048 * S],
    [L.rFlame * 0.58, 0.085 * S], [0, 0.118 * S]
  ], lodSeg(10, 8));
  const sconceBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.6));

  for (let i = 0; i < L.evenCandles; i++) {
    const a = (i / L.evenCandles) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const rPos = L.rWheel;
    const cx = ca * rPos;
    const cz = sa * rPos;
    const candleScaleY = i === 1 ? 0.82 : (0.94 + rand() * 0.16);
    const tiltX = (rand() - 0.5) * 0.06;
    const tiltZ = (rand() - 0.5) * 0.06;

    const pan = makeMesh(`candle_sconce_${i + 1}`, panGeo, matBrass);
    pan.position.set(cx, wheelY + hh - 0.006 * S, cz);
    pendulumOffset.add(pan);

    const candle = makeMesh(`candle_wax_${i + 1}`, candleGeo, matWax);
    candle.position.set(cx, wheelY + hh + 0.030 * S, cz);
    candle.scale.set(1, candleScaleY, 1);
    candle.rotation.set(tiltX, a, tiltZ);
    pendulumOffset.add(candle);

    const flame = makeMesh(`candle_flame_${i + 1}`, flameGeo, matFlame, false);
    flame.position.set(cx, wheelY + hh + 0.030 * S + 0.162 * S * candleScaleY, cz);
    pendulumOffset.add(flame);

    const rv = makeMesh(`wheel_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(ca * (rOut + 0.012 * S), wheelY, sa * (rOut + 0.012 * S));
    pendulumOffset.add(rv);

    const bracket = makeMesh(`wheel_sconce_collar_${i + 1}`, sconceBracketGeo, matIron);
    bracket.position.set(ca * (rOut - 0.015 * S), wheelY + hh - 0.022 * S, sa * (rOut - 0.015 * S));
    bracket.rotation.y = Math.atan2(ca, sa);
    pendulumOffset.add(bracket);
  }
  panGeo.dispose(); candleGeo.dispose(); flameGeo.dispose(); sconceBracketGeo.dispose(); rivetGeo.dispose();

  // ---- 5. Trap Blades & Bottom Finial (Structure Knob: hasTrapBlades) ----
  if (hasTrapBlades) {
    const bladePts = [
      [0.0, -0.024 * S],
      [0.14 * S, -0.052 * S],
      [0.24 * S, -0.018 * S],
      [0.27 * S, 0.042 * S],
      [0.16 * S, 0.018 * S],
      [0.0, 0.034 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.020 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const bladeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.056 * S, 0.008 * S, 1, 2.8));

    for (let i = 0; i < L.evenCandles; i++) {
      const a = ((i + 0.5) / L.evenCandles) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const bladeWrap = makeGroup(`trap_blade_wrap_${i + 1}`);
      bladeWrap.position.set(ca * (rOut - 0.012 * S), wheelY - 0.010 * S, sa * (rOut - 0.012 * S));
      bladeWrap.rotation.y = -a;
      pendulumOffset.add(bladeWrap);

      const sock = makeMesh(`trap_blade_mount_${i + 1}`, bladeSocketGeo, matBrass);
      sock.position.set(0.010 * S, 0, 0);
      bladeWrap.add(sock);

      const blade = markNamedPart(makeMesh(`trap_scythe_blade_${i + 1}`, bladeGeo, matSteel));
      blade.position.set(0.016 * S, 0, 0);
      bladeWrap.add(blade);
    }
    bladeGeo.dispose(); bladeSocketGeo.dispose();

    const spikeFinialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -L.finialDrop],
      [0.046 * S, -L.finialDrop * 0.52],
      [0.088 * S, -L.finialDrop * 0.22],
      [0.068 * S, -0.02 * S],
      [0.095 * S, 0.02 * S],
      [0, 0.03 * S]
    ], 8)));
    const spikeFinial = markNamedPart(makeMesh('bottom_drop_spike', spikeFinialGeo, matSteel));
    spikeFinial.position.set(0, wheelY - L.hubH * 0.45, 0);
    pendulumOffset.add(spikeFinial);
    spikeFinialGeo.dispose();

    const finPts = [
      [0.02 * S, 0], [0.115 * S, -0.08 * S], [0.065 * S, -0.22 * S], [0.01 * S, -0.26 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, {
      axis: 'z', bevelSegments: 1
    }));
    for (let i = 0; i < 4; i++) {
      const fin = makeMesh(`drop_spike_fin_${i + 1}`, finGeo, matIron);
      fin.position.set(0, wheelY - L.hubH * 0.46, 0);
      fin.rotation.y = (i / 4) * Math.PI * 2;
      pendulumOffset.add(fin);
    }
    finGeo.dispose();
  } else {
    const acornGeo = makeLatheProfile([
      [0, -L.finialDrop],
      [0.048 * S, -L.finialDrop * 0.72],
      [0.082 * S, -L.finialDrop * 0.36],
      [0.056 * S, -0.02 * S],
      [0.084 * S, 0.02 * S],
      [0, 0.03 * S]
    ], lodSeg(14, 10));
    const acornFinial = markNamedPart(makeMesh('bottom_ornate_finial', acornGeo, matBrass));
    acornFinial.position.set(0, wheelY - L.hubH * 0.45, 0);
    pendulumOffset.add(acornFinial);
    acornGeo.dispose();

    const scrollGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.35, scaleY: 0.75, scaleZ: 0.75, seed: 11 });
    for (let i = 0; i < L.evenCandles; i++) {
      const a = ((i + 0.5) / L.evenCandles) * Math.PI * 2;
      const sc = makeMesh(`wheel_ornament_knob_${i + 1}`, scrollGeo, matBrass);
      sc.position.set(Math.cos(a) * (rOut + 0.024 * S), wheelY, Math.sin(a) * (rOut + 0.024 * S));
      sc.rotation.y = -a;
      pendulumOffset.add(sc);
    }
    scrollGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.anchorY + L.bossH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('interior_socket', pendulumOffset, [0, wheelY + L.hubH * 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', pendulumOffset, [0, wheelY - L.hubH * 0.45 - L.finialDrop, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(mountGroup, {
    name: 'col_ceiling_mount',
    type: 'box',
    parentNode: mountGroup,
    layer: 'mechanism'
  });
  addAutoCollider(pendulumOffset, {
    name: 'col_chandelier_wheel',
    type: 'box',
    parentNode: pendulumOffset,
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