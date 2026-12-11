// Asset: hanging_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hanging_cage',
  name: 'Dungeon Hanging Iron Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'suspended_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'hanging', 'prison', 'iron', 'prop', 'fantasy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside cage floor center for prisoner props, loot, or arcane relics',
    slot_1: 'Right-side upper hook point for hanging lanterns or chains',
    top_stack: 'Top ceiling anchor plate mounting point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'verdigris_bronze', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasSideLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Forged Iron Cage',
      values: { colorway: 'forged_iron', accentColor: '', cageRadius: 0.48, hasSideLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bronze Gibbet',
      values: { colorway: 'verdigris_bronze', accentColor: '', cageRadius: 0.38, hasSideLantern: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Open Iron Cage',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', cageRadius: 0.62, hasSideLantern: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Arcane Cage',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', cageRadius: 0.50, hasSideLantern: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Bronze Cage',
      values: { colorway: 'verdigris_bronze', accentColor: '#3FB950', cageRadius: 0.56, hasSideLantern: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'wall_mounted_torch',
    'wooden_dungeon_crate',
    'iron_prison_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'verdigris_bronze', 'cursed_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageRadius = clamp(options.cageRadius, 0.38, 0.62, 0.48);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageRadius, hasSideLantern, openAmount, nightMode, scale: scaleVal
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
    forged_iron:      { iron: '#3A414A', trim: '#B88942', wood: '#7D5432', rope: '#A6895B', glass: '#B5D8EB', glow: '#FF9E2C' },
    verdigris_bronze: { iron: '#4B5B56', trim: '#C6934B', wood: '#6B482C', rope: '#9E8560', glass: '#A8DEC8', glow: '#3FB950' },
    cursed_obsidian:  { iron: '#2A2D38', trim: '#7F8C9E', wood: '#4E3A2F', rope: '#766A5E', glass: '#8FD3F4', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCage = cageRadius * S;
  const cageH = 1.16 * S;
  const crownH = 0.32 * S;
  const chainLen = 0.50 * S;
  const finialH = 0.12 * S;
  const bandH = 0.064 * S;
  const bandThick = 0.036 * S;
  const rBar = 0.014 * S;
  const floorY = finialH;
  const yBotRing = floorY + bandH * 0.5;
  const yMidRing = floorY + cageH * 0.50;
  const yTopRing = floorY + cageH - bandH * 0.5;
  const yCrownTop = floorY + cageH + crownH;
  const ySwivel = yCrownTop + 0.065 * S;
  const ySwingPivot = ySwivel + chainLen;
  const yCeiling = ySwingPivot + 0.062 * S;
  const doorAngleRad = Math.PI / 6;
  const doorHingeX = -rCage * Math.sin(doorAngleRad);
  const doorHingeZ = rCage * Math.cos(doorAngleRad);
  const doorSpan = 2 * rCage * Math.sin(doorAngleRad);
  const doorBotY = yBotRing + bandH * 0.5 + 0.008 * S;
  const doorTopY = yTopRing - bandH * 0.5 - 0.008 * S;
  const doorH = doorTopY - doorBotY;

  const L = strictLayout({
    S, rCage, cageH, crownH, chainLen, finialH, bandH, bandThick, rBar,
    floorY, yBotRing, yMidRing, yTopRing, yCrownTop, ySwivel, ySwingPivot, yCeiling,
    doorAngleRad, doorHingeX, doorHingeZ, doorSpan, doorBotY, doorTopY, doorH
  });

  const toSwingY = (yWorld) => yWorld - L.ySwingPivot;
  const roughMeta = roleProfile.roughnessLadder || { primary: 0.78, trim: 0.28, fabricOrWood: 0.86, metal: 0.34, glass: 0.12 };

  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: clamp(roughMeta.metal, 0.30, 0.38, 0.34),
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: clamp(roughMeta.trim, 0.24, 0.32, 0.27),
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_cage_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRope = makeMat('mat_cage_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.15,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_trim) matByName.mat_cage_trim.color.set(p.trim);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_rope) matByName.mat_cage_rope.color.set(p.rope);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_cage_glow) {
      matByName.mat_cage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cage_glow, gHex, 1.45);
    }
  });

  // ---- 1. Stationary Ceiling Anchor Bracket ----
  const octagonPts = (rad, sides = 8) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    octagonPts(0.16 * S, 8), 0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const ceilingPlate = markNamedPart(makeMesh('ceiling_anchor_plate', plateGeo, matIron));
  ceilingPlate.position.set(0, L.yCeiling - 0.018 * S, 0);
  animGroup.add(ceilingPlate);
  plateGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 6));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bolt = makeMesh(`ceiling_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(a) * 0.11 * S, L.yCeiling - 0.036 * S, Math.sin(a) * 0.11 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const clevisPts = [
    [-0.044 * S, L.yCeiling - 0.022 * S, 0],
    [-0.044 * S, L.ySwingPivot - 0.018 * S, 0],
    [0, L.ySwingPivot - 0.032 * S, 0],
    [0.044 * S, L.ySwingPivot - 0.018 * S, 0],
    [0.044 * S, L.yCeiling - 0.022 * S, 0]
  ];
  const clevisGeo = makeTaperedTube(clevisPts, 0.014 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'rect', aspect: 1.2 });
  const clevisMesh = markNamedPart(makeMesh('ceiling_clevis', clevisGeo, matIron));
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.118 * S, 8);
  const clevisPin = makeMesh('ceiling_clevis_pin', pinGeo, matTrim);
  clevisPin.rotation.z = Math.PI / 2;
  clevisPin.position.set(0, L.ySwingPivot, 0);
  animGroup.add(clevisPin);
  pinGeo.dispose();

  // ---- 2. Swinging Pendulum Pivot & Interlocking Chain ----
  const cageSwingPivot = markNamedPart(mountPivotAtLocal('cage_swing_pivot', animGroup, [0, L.ySwingPivot, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.35 }
  }));

  const linkCount = 5;
  const linkStep = L.chainLen / linkCount;
  const rLinkY = linkStep * 0.72;
  const rLinkX = rLinkY * 0.58;
  const rLinkTube = 0.013 * S;
  const linkGeo = new THREE.TorusGeometry(1.0, rLinkTube / rLinkY, lodSeg(8, 6), lodSeg(14, 10));
  linkGeo.scale(rLinkX, rLinkY, rLinkY);

  for (let i = 0; i < linkCount; i++) {
    const yLink = L.ySwingPivot - (i + 0.5) * linkStep;
    const linkMesh = makeMesh(`chain_link_${i + 1}`, linkGeo, matIron);
    linkMesh.position.set(0, toSwingY(yLink), 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI / 2);
    cageSwingPivot.add(linkMesh);
  }
  linkGeo.dispose();

  // ---- 3. Crown Swivel Ring, Finial Cap & Dome Ribs ----
  const swivelRingGeo = new THREE.TorusGeometry(0.056 * S, 0.015 * S, lodSeg(8, 6), lodSeg(16, 10));
  const swivelRing = markNamedPart(makeMesh('crown_swivel_ring', swivelRingGeo, matTrim));
  swivelRing.position.set(0, toSwingY(L.ySwivel), 0);
  cageSwingPivot.add(swivelRing);
  swivelRingGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.095 * S, -0.025 * S],
    [0.105 * S, 0.0],
    [0.072 * S, 0.036 * S],
    [0.038 * S, 0.068 * S],
    [0, 0.078 * S]
  ], lodSeg(12, 8));
  const crownCap = markNamedPart(makeMesh('cage_crown_cap', crownCapGeo, matIron));
  crownCap.position.set(0, toSwingY(L.yCrownTop - 0.02 * S), 0);
  cageSwingPivot.add(crownCap);
  crownCapGeo.dispose();

  const ribCount = 6;
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2 + Math.PI / 6;
    const ca = Math.sin(a);
    const sa = Math.cos(a);
    const pts = [
      [ca * (L.rCage - 0.005 * S), toSwingY(L.yTopRing - 0.01 * S), sa * (L.rCage - 0.005 * S)],
      [ca * (L.rCage * 0.86), toSwingY(L.yTopRing + L.crownH * 0.48), sa * (L.rCage * 0.86)],
      [ca * (L.rCage * 0.46), toSwingY(L.yTopRing + L.crownH * 0.86), sa * (L.rCage * 0.46)],
      [ca * (0.052 * S), toSwingY(L.yCrownTop), sa * (0.052 * S)]
    ];
    const ribGeo = makeTaperedTube(pts, [0.016 * S, 0.015 * S, 0.013 * S, 0.012 * S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'rect', aspect: 1.25 });
    const ribMesh = makeMesh(`crown_rib_${i + 1}`, ribGeo, matIron);
    cageSwingPivot.add(ribMesh);
    ribGeo.dispose();
  }

  // ---- 4. Hollow Forged Iron Hoop Rings & Rivets ----
  const ringSides = 12;
  const rRingOuter = L.rCage + L.bandThick * 0.5;
  const rRingInner = L.rCage - L.bandThick * 0.5;
  const ringOuterPts = [];
  const ringInnerPts = [];
  for (let i = 0; i < ringSides; i++) {
    const a = (i / ringSides) * Math.PI * 2;
    ringOuterPts.push([Math.cos(a) * rRingOuter, Math.sin(a) * rRingOuter]);
    ringInnerPts.push([Math.cos(a) * rRingInner, Math.sin(a) * rRingInner]);
  }
  const fullRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    ringOuterPts, L.bandH, 0.007 * S, { axis: 'y', holes: [ringInnerPts], cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));

  const botRingMesh = markNamedPart(makeMesh('cage_bottom_ring', fullRingGeo, matIron));
  botRingMesh.position.set(0, toSwingY(L.yBotRing), 0);
  cageSwingPivot.add(botRingMesh);

  const topRingMesh = markNamedPart(makeMesh('cage_top_ring', fullRingGeo, matIron));
  topRingMesh.position.set(0, toSwingY(L.yTopRing), 0);
  cageSwingPivot.add(topRingMesh);
  fullRingGeo.dispose();

  // Mid C-band leaving the front doorway (-30 deg .. +30 deg) completely open
  const midArcPts = [];
  const midSamples = 18;
  const aStart = L.doorAngleRad;
  const aEnd = Math.PI * 2 - L.doorAngleRad;
  for (let i = 0; i <= midSamples; i++) {
    const t = i / midSamples;
    const a = aStart + (aEnd - aStart) * t;
    midArcPts.push([Math.sin(a) * L.rCage, toSwingY(L.yMidRing), Math.cos(a) * L.rCage]);
  }
  const midRingGeo = makeTaperedTube(midArcPts, L.bandThick * 0.52, lodSeg(20, 14), lodSeg(8, 6), {
    profile: 'rect',
    aspect: 1.45,
    normalHint: [0, 1, 0]
  });
  const midRingMesh = markNamedPart(makeMesh('cage_mid_ring', midRingGeo, matIron));
  cageSwingPivot.add(midRingMesh);
  midRingGeo.dispose();

  // Domed rivets around bottom and top rings
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const rx = Math.sin(a) * (rRingOuter + 0.003 * S);
    const rz = Math.cos(a) * (rRingOuter + 0.003 * S);
    const rTop = makeMesh(`ring_top_rivet_${i + 1}`, rivetGeo, matTrim);
    rTop.position.set(rx, toSwingY(L.yTopRing), rz);
    cageSwingPivot.add(rTop);
    const rBot = makeMesh(`ring_bot_rivet_${i + 1}`, rivetGeo, matTrim);
    rBot.position.set(rx, toSwingY(L.yBotRing), rz);
    cageSwingPivot.add(rBot);
  }
  rivetGeo.dispose();

  // ---- 5. Vertical Forged Iron Bars (Skipping k=0 Front Door Aperture) ----
  const barCollarGeo = new THREE.CylinderGeometry(L.rBar * 1.65, L.rBar * 1.65, 0.024 * S, 8);
  for (let k = 1; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const bx = Math.sin(a) * L.rCage;
    const bz = Math.cos(a) * L.rCage;
    const isDoorPost = (k === 1 || k === 11);
    const barRad = isDoorPost ? L.rBar * 1.32 : L.rBar;
    makeStrutBetween(
      isDoorPost ? `cage_doorpost_${k === 1 ? 'r' : 'l'}` : `cage_bar_${k}`,
      [bx, toSwingY(L.yBotRing), bz],
      [bx, toSwingY(L.yTopRing), bz],
      barRad,
      matIron,
      { embed: 0.012 * S, radialSeg: lodSeg(8, 6), parent: cageSwingPivot }
    );
    const midCollar = makeMesh(`cage_bar_collar_${k}`, barCollarGeo, matTrim);
    midCollar.position.set(bx, toSwingY(L.yMidRing), bz);
    cageSwingPivot.add(midCollar);
  }
  barCollarGeo.dispose();

  // Rear structural spine plate for strong back-3/4 visual anchor
  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.cageH - L.bandH * 0.6, 0.026 * S, 0.006 * S, 1, 2.8));
  const rearSpine = markNamedPart(makeMesh('cage_rear_spine', rearSpineGeo, matIron));
  rearSpine.position.set(0, toSwingY(L.yMidRing), -(L.rCage + 0.006 * S));
  cageSwingPivot.add(rearSpine);
  rearSpineGeo.dispose();

  // Front upper cell placard + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.082 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('cage_cell_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, toSwingY(L.yTopRing), rRingOuter + 0.008 * S);
  cageSwingPivot.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D399';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL IV', w * 0.5, h * 0.54, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('cage_cell_label', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cageSwingPivot
  });

  // ---- 6. Timber Slatted Floor Deck, Under-Straps & Bottom Drop Finial ----
  const plankCount = 5;
  const plankD = (rRingInner * 1.72) / plankCount;
  const plankH = 0.032 * S;
  for (let i = 0; i < plankCount; i++) {
    const pz = -rRingInner * 0.86 + (i + 0.5) * plankD;
    const halfChord = Math.sqrt(Math.max(0.01, rRingInner * rRingInner - pz * pz));
    const plankW = Math.max(0.12 * S, halfChord * 2 - 0.010 * S);
    const pGeo = makeRoundedBox(plankW, plankH, plankD - 0.009 * S, 0.006 * S, 1, 2.4);
    const plank = makeMesh(`cage_floor_plank_${i + 1}`, pGeo, matWood);
    plank.position.set(0, toSwingY(L.yBotRing - 0.004 * S), pz);
    plank.rotation.z = (rand() - 0.5) * 0.025;
    cageSwingPivot.add(plank);
    pGeo.dispose();
  }

  const underStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(rRingInner * 2.04, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.8));
  for (const [si, rotY] of [[1, 0], [2, Math.PI / 2]]) {
    const strap = makeMesh(`cage_under_strap_${si}`, underStrapGeo, matIron);
    strap.position.set(0, toSwingY(L.floorY + 0.008 * S), 0);
    strap.rotation.y = rotY;
    cageSwingPivot.add(strap);
  }
  underStrapGeo.dispose();

  const bottomFinialGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0.026 * S],
    [0.042 * S, 0.064 * S],
    [0.028 * S, 0.092 * S],
    [0.068 * S, 0.116 * S],
    [0.072 * S, 0.132 * S],
    [0, 0.132 * S]
  ], lodSeg(12, 8));
  const bottomFinial = markNamedPart(makeMesh('cage_bottom_finial', bottomFinialGeo, matIron));
  bottomFinial.position.set(0, toSwingY(0), 0);
  cageSwingPivot.add(bottomFinial);
  bottomFinialGeo.dispose();

  // Interior coiled hemp rope on rear-left floor
  const coilPts = [];
  const coilSamples = 28;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * Math.PI * 5.2;
    const rad = (0.042 + 0.068 * t) * S;
    coilPts.push([
      -L.rCage * 0.30 + Math.cos(ang) * rad,
      toSwingY(L.yBotRing + plankH * 0.5 + 0.014 * S + t * 0.026 * S),
      -L.rCage * 0.24 + Math.sin(ang) * rad
    ]);
  }
  const ropeGeo = makeTaperedTube(coilPts, 0.016 * S, lodSeg(26, 16), lodSeg(8, 6));
  const ropeCoil = markNamedPart(makeMesh('interior_rope_coil', ropeGeo, matRope));
  cageSwingPivot.add(ropeCoil);
  ropeGeo.dispose();

  // ---- 7. Articulated Hinged Front Door (door_l_pivot -> door_l_open_offset) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', cageSwingPivot, [L.doorHingeX, toSwingY(L.doorBotY), L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const dW = L.doorSpan - 0.028 * S;
  const dH = L.doorH;
  const dX0 = 0.014 * S;
  const dZ = 0.016 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.8));

  for (const [ri, ry] of [[1, 0.018 * S], [2, dH * 0.50], [3, dH - 0.018 * S]]) {
    const rail = makeMesh(`door_rail_${ri}`, railGeo, matIron);
    rail.position.set(dX0 + dW * 0.5, ry, dZ);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, dH, 0.028 * S, 0.006 * S, 1, 2.8));
  const hingeStile = makeMesh('door_hinge_stile', stileGeo, matIron);
  hingeStile.position.set(dX0 + 0.014 * S, dH * 0.5, dZ);
  doorOffset.add(hingeStile);

  const latchStile = makeMesh('door_latch_stile', stileGeo, matIron);
  latchStile.position.set(dX0 + dW - 0.014 * S, dH * 0.5, dZ);
  doorOffset.add(latchStile);
  stileGeo.dispose();

  for (let b = 1; b <= 2; b++) {
    const bx = dX0 + (dW * b) / 3;
    makeStrutBetween(`door_inner_bar_${b}`, [bx, 0.018 * S, dZ], [bx, dH - 0.018 * S, dZ], L.rBar * 0.92, matIron, {
      embed: 0.008 * S, radialSeg: lodSeg(8, 6), parent: doorOffset
    });
  }

  // Hinge knuckles wrapping around hinge pin
  const knuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.056 * S, 8);
  for (const [hi, hy] of [[1, dH * 0.22], [2, dH * 0.78]]) {
    const kn = makeMesh(`door_hinge_knuckle_${hi}`, knuckleGeo, matTrim);
    kn.position.set(0, hy, 0);
    doorOffset.add(kn);
  }
  knuckleGeo.dispose();

  // Heavy Padlock & Glowing Arcane Ward Gem (focal affordance)
  const lockX = dX0 + dW - 0.036 * S;
  const lockY = dH * 0.50;
  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.092 * S, 0.042 * S, 0.012 * S, 1, 2.6));
  const padlockBody = markNamedPart(makeMesh('door_padlock_body', padlockBodyGeo, matTrim));
  padlockBody.position.set(lockX, lockY - 0.035 * S, dZ + 0.026 * S);
  doorOffset.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12, Math.PI);
  const shackle = makeMesh('door_padlock_shackle', shackleGeo, matIron);
  shackle.position.set(lockX, lockY + 0.010 * S, dZ + 0.026 * S);
  doorOffset.add(shackle);
  shackleGeo.dispose();

  const wardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const wardGem = markNamedPart(makeMesh('door_ward_gem', wardGemGeo, matGlow, false));
  wardGem.position.set(lockX, lockY - 0.035 * S, dZ + 0.050 * S);
  doorOffset.add(wardGem);
  wardGemGeo.dispose();

  // ---- 8. Asymmetric Side Hanging Lantern (Structure Knob) ----
  const hookX = L.rCage + 0.23 * S;
  const hookY = L.yTopRing + 0.05 * S;
  if (hasSideLantern) {
    const armPts = [
      [L.rCage - 0.018 * S, toSwingY(L.yTopRing - 0.14 * S), 0],
      [L.rCage + 0.075 * S, toSwingY(L.yTopRing - 0.04 * S), 0],
      [L.rCage + 0.155 * S, toSwingY(L.yTopRing + 0.06 * S), 0],
      [hookX, toSwingY(hookY), 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S], lodSeg(14, 10), lodSeg(8, 6), { profile: 'rect', aspect: 1.2 });
    const lanternArm = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    cageSwingPivot.add(lanternArm);
    armGeo.dispose();

    const lanternTopY = hookY - 0.055 * S;
    const lanternH = 0.20 * S;
    const rLantern = 0.076 * S;

    const lRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
    const lRing = makeMesh('lantern_hang_ring', lRingGeo, matTrim);
    lRing.position.set(hookX, toSwingY(hookY - 0.026 * S), 0);
    cageSwingPivot.add(lRing);
    lRingGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0],
      [rLantern * 0.92, 0.038 * S],
      [rLantern * 0.36, 0.068 * S],
      [0, 0.076 * S]
    ], lodSeg(8, 6));
    const lCap = markNamedPart(makeMesh('lantern_cap', lCapGeo, matIron));
    lCap.position.set(hookX, toSwingY(lanternTopY - 0.055 * S), 0);
    cageSwingPivot.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, -0.028 * S],
      [rLantern * 0.68, -0.022 * S],
      [rLantern * 1.08, 0],
      [rLantern * 0.96, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(8, 6));
    const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
    lBase.position.set(hookX, toSwingY(lanternTopY - 0.055 * S - lanternH), 0);
    cageSwingPivot.add(lBase);
    lBaseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(rLantern * 0.84, rLantern * 0.72, lanternH - 0.012 * S, 6);
    const lGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
    lGlass.position.set(hookX, toSwingY(lanternTopY - 0.055 * S - lanternH * 0.5), 0);
    cageSwingPivot.add(lGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lCore = markNamedPart(makeMesh('lantern_ember_core', coreGeo, matGlow, false));
    lCore.position.set(hookX, toSwingY(lanternTopY - 0.055 * S - lanternH * 0.52), 0);
    lCore.scale.set(0.85, 1.35, 0.85);
    cageSwingPivot.add(lCore);
    coreGeo.dispose();

    for (let m = 0; m < 4; m++) {
      const a = (m / 4) * Math.PI * 2 + Math.PI / 4;
      makeStrutBetween(
        `lantern_mullion_${m + 1}`,
        [hookX + Math.cos(a) * rLantern * 0.94, toSwingY(lanternTopY - 0.055 * S), Math.sin(a) * rLantern * 0.94],
        [hookX + Math.cos(a) * rLantern * 0.84, toSwingY(lanternTopY - 0.055 * S - lanternH), Math.sin(a) * rLantern * 0.84],
        0.008 * S,
        matTrim,
        { embed: 0.008 * S, radialSeg: 6, parent: cageSwingPivot }
      );
    }
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', cageSwingPivot, [0, toSwingY(L.yBotRing + plankH * 0.5 + 0.01 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', cageSwingPivot, [hookX, toSwingY(hookY), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yCeiling, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cageSwingPivot, {
    name: 'col_hanging_cage_body',
    type: 'box',
    parentNode: cageSwingPivot,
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