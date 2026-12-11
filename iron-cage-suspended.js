// Asset: iron_cage_suspended | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Suspended dungeon iron cage with pendulum chain rig, hinged barred door, padlock rune, and interior soul-lantern.

export const meta = {
  id: 'iron_cage_suspended',
  name: 'Suspended Iron Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'openable_container', 'sway_pendulum', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'iron', 'suspended', 'gibbet', 'chain', 'prison', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of wooden cage floor for placing prisoner props, relics, or pickups',
    slot_1: 'Upper interior crown hook for hanging small lanterns or status VFX',
    top_stack: 'Top face of ceiling mounting plate for beam or ceiling attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'gilded_inquisition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    chainLinks: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 8,
      step: 1
    },
    hasInteriorLantern: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Cage',
      values: { colorway: 'forged_iron', accentColor: '', cageRadius: 0.52, chainLinks: 5, hasInteriorLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Gibbet',
      values: { colorway: 'rusted_crypt', accentColor: '', cageRadius: 0.42, chainLinks: 3, hasInteriorLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Inquisition Cage',
      values: { colorway: 'gilded_inquisition', accentColor: '', cageRadius: 0.68, chainLinks: 8, hasInteriorLantern: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Haunted Crypt Cage',
      values: { colorway: 'rusted_crypt', accentColor: '#00E5FF', cageRadius: 0.54, chainLinks: 6, hasInteriorLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Gibbet',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', cageRadius: 0.62, chainLinks: 4, hasInteriorLantern: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_wall_shackles',
    'iron_floor_grate',
    'hanging_brazier_chain',
    'dungeon_warden_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'gilded_inquisition'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageRadius = clamp(options.cageRadius, 0.42, 0.68, 0.52);
  const chainLinks = clampInt(options.chainLinks, 3, 8, 5);
  const hasInteriorLantern = options.hasInteriorLantern !== undefined ? Boolean(options.hasInteriorLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cageRadius, chainLinks, hasInteriorLantern, openAmount, nightMode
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
    forged_iron:        { iron: '#3A414A', trim: '#8B96A4', wood: '#7C5432', bone: '#D8D0BE', glass: '#8FD3F4', glow: '#FF9E2C' },
    rusted_crypt:       { iron: '#4B3A32', trim: '#8C6B54', wood: '#5B402B', bone: '#CBC1AD', glass: '#7FC8C0', glow: '#00E5FF' },
    gilded_inquisition: { iron: '#2F333B', trim: '#D4A24C', wood: '#6A4226', bone: '#E0D8C8', glass: '#9CD8F8', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rCage = cageRadius;
  const rBar = 0.017;
  const finialH = 0.13;
  const floorBandH = 0.068;
  const floorY = finialH + floorBandH * 0.5;
  const floorTopY = finialH + floorBandH * 0.62;
  const cageH = 1.28;
  const topRingY = floorY + cageH;
  const midBandY = floorY + cageH * 0.50;
  const crownH = 0.34;
  const crownHubY = topRingY + crownH;
  const eyeRingY = crownHubY + 0.09;
  const linkLen = 0.135;
  const linkWidth = 0.072;
  const linkPitch = 0.088;
  const rLink = 0.014;
  const chainStartY = eyeRingY + 0.055;
  const shackleY = chainStartY + (chainLinks - 1) * linkPitch + linkLen * 0.42;
  const plateH = 0.044;
  const plateY = shackleY + 0.065;
  const mountTopY = plateY + plateH * 0.5;
  const doorHalfAng = Math.PI / 6;
  const doorChordW = 2 * rCage * Math.sin(doorHalfAng);
  const doorZ = rCage * Math.cos(doorHalfAng);
  const doorHingeX = -doorChordW * 0.5;
  const doorBotY = floorY + floorBandH * 0.42;
  const doorTopY = topRingY - floorBandH * 0.42;
  const doorH = doorTopY - doorBotY;
  const rRivet = 0.014;

  const L = strictLayout({
    rCage, rBar, finialH, floorBandH, floorY, floorTopY, cageH,
    topRingY, midBandY, crownH, crownHubY, eyeRingY,
    linkLen, linkWidth, linkPitch, rLink, chainStartY,
    shackleY, plateH, plateY, mountTopY,
    doorHalfAng, doorChordW, doorZ, doorHingeX, doorBotY, doorTopY, doorH, rRivet,
    chainLinks, hasInteriorLantern: hasInteriorLantern ? 1 : 0
  });

  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: Math.max(0.32, roleProfile.roughnessLadder.metal || 0.34),
    metalness: 0.55,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_cage_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.25,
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
  const matBone = makeMat('mat_cage_bone', 'stone_mineral', {
    color: pal.bone,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'horn_bone'
  });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cage_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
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
    if (matByName.mat_cage_bone) matByName.mat_cage_bone.color.set(p.bone);
    if (matByName.mat_cage_glass) matByName.mat_cage_glass.color.set(p.glass);
    if (matByName.mat_cage_emissive) {
      matByName.mat_cage_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_cage_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_cage_emissive, gHex, 1.45);
    }
  });

  // ---- Static Ceiling Anchor Plate & Shackle ----
  const platePts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    platePts.push([Math.cos(a) * 0.21, Math.sin(a) * 0.21]);
  }
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateH, 0.008, {
    axis: 'y', cornerRadius: 0.012, bevelSegments: 2
  }));
  const ceilingPlate = markNamedPart(makeMesh('ceiling_anchor_plate', plateGeo, matIron));
  ceilingPlate.position.set(0, L.plateY, 0);
  animGroup.add(ceilingPlate);
  plateGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0], [0.095, 0], [0.095, 0.018], [0.072, 0.032], [0, 0.032]
  ], 12);
  const ceilingBoss = makeMesh('ceiling_anchor_boss', bossGeo, matTrim);
  ceilingBoss.position.set(0, L.plateY + L.plateH * 0.5 - 0.004, 0);
  animGroup.add(ceilingBoss);
  bossGeo.dispose();

  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.020, 0.022, 0.030, 6));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bolt = makeMesh(`ceiling_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(a) * 0.145, L.plateY - L.plateH * 0.35, Math.sin(a) * 0.145);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const shackleGeo = makeTaperedTube([
    [-0.042, L.plateY - 0.01, 0],
    [-0.042, L.shackleY, 0],
    [0, L.shackleY - 0.032, 0],
    [0.042, L.shackleY, 0],
    [0.042, L.plateY - 0.01, 0]
  ], 0.016, 14, 8, { capEnds: true });
  const ceilingShackle = markNamedPart(makeMesh('ceiling_shackle', shackleGeo, matTrim));
  animGroup.add(ceilingShackle);
  shackleGeo.dispose();

  // ---- Pendulum Sway Pivot (Zeroed Rest Pose at Shackle Pin) ----
  const swayPivot = markNamedPart(mountPivotAtLocal('cage_sway_pivot', animGroup, [0, L.shackleY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.2, swayHz: 0.32 }
  }));

  const toSwayY = (worldY) => worldY - L.shackleY;

  // ---- Heavy Interlocking Chain ----
  const linkLoopPts = [];
  const halfStraight = (L.linkLen - L.linkWidth) * 0.5;
  const rArc = L.linkWidth * 0.5;
  for (let i = 0; i < 12; i++) {
    const t = i / 12;
    let lx = 0;
    let ly = 0;
    if (t < 0.5) {
      const ang = t * 2 * Math.PI;
      lx = Math.cos(ang) * rArc;
      ly = halfStraight + Math.sin(ang) * rArc;
    } else {
      const ang = Math.PI + (t - 0.5) * 2 * Math.PI;
      lx = Math.cos(ang) * rArc;
      ly = -halfStraight + Math.sin(ang) * rArc;
    }
    linkLoopPts.push([lx, ly, 0]);
  }
  const chainLinkGeo = makeTaperedTube(linkLoopPts, L.rLink, 18, 8, { closed: true });
  for (let i = 0; i < L.chainLinks; i++) {
    const linkMesh = makeMesh(`chain_link_${i + 1}`, chainLinkGeo, i % 2 === 0 ? matIron : matTrim);
    linkMesh.position.set(0, toSwayY(L.chainStartY + i * L.linkPitch), 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
    swayPivot.add(linkMesh);
  }
  chainLinkGeo.dispose();

  // ---- Crown Hub, Swivel Ring & Conical Ribs ----
  const eyeRingGeo = new THREE.TorusGeometry(0.052, 0.015, 8, 14);
  const eyeRing = markNamedPart(makeMesh('cage_crown_eye', eyeRingGeo, matTrim));
  eyeRing.position.set(0, toSwayY(L.eyeRingY), 0);
  swayPivot.add(eyeRing);
  eyeRingGeo.dispose();

  const crownHubGeo = makeLatheProfile([
    [0, -0.055], [0.068, -0.055], [0.095, -0.020], [0.088, 0.028], [0.052, 0.055], [0, 0.055]
  ], 12);
  const crownHub = markNamedPart(makeMesh('cage_crown_hub', crownHubGeo, matIron));
  crownHub.position.set(0, toSwayY(L.crownHubY), 0);
  swayPivot.add(crownHub);
  crownHubGeo.dispose();

  const crownCollarGeo = new THREE.TorusGeometry(0.092, 0.014, 8, 14);
  const crownCollar = makeMesh('cage_crown_collar', crownCollarGeo, matTrim);
  crownCollar.rotation.x = Math.PI * 0.5;
  crownCollar.position.set(0, toSwayY(L.crownHubY - 0.012), 0);
  swayPivot.add(crownCollar);
  crownCollarGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const sx = Math.sin(a);
    const cz = Math.cos(a);
    const ribPts = [
      [sx * (L.rCage + 0.008), toSwayY(L.topRingY - 0.015), cz * (L.rCage + 0.008)],
      [sx * (L.rCage * 0.78), toSwayY(L.topRingY + L.crownH * 0.48), cz * (L.rCage * 0.78)],
      [sx * (L.rCage * 0.36), toSwayY(L.topRingY + L.crownH * 0.86), cz * (L.rCage * 0.36)],
      [sx * 0.065, toSwayY(L.crownHubY - 0.010), cz * 0.065]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.020, 0.018, 0.016, 0.015], 12, 8, { profile: 'rect', capEnds: true });
    const rib = makeMesh(`cage_crown_rib_${i + 1}`, ribGeo, matIron);
    swayPivot.add(rib);
    ribGeo.dispose();
  }

  // ---- Horizontal Structural Rings (Bottom, Split Mid-Waist, Top) ----
  const ringPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    ringPts.push([Math.sin(a) * (L.rCage + 0.012), 0, Math.cos(a) * (L.rCage + 0.012)]);
  }
  const fullBandGeo = makeTaperedTube(ringPts, 0.032, 24, 8, { closed: true, profile: 'strap', aspect: 1.85, normalHint: [0, 1, 0] });

  const bottomBand = markNamedPart(makeMesh('cage_bottom_band', fullBandGeo, matIron));
  bottomBand.position.set(0, toSwayY(L.floorY), 0);
  swayPivot.add(bottomBand);

  const topBand = markNamedPart(makeMesh('cage_top_band', fullBandGeo, matIron));
  topBand.position.set(0, toSwayY(L.topRingY), 0);
  swayPivot.add(topBand);
  fullBandGeo.dispose();

  const midBandPts = [];
  const midSteps = 18;
  const startAng = L.doorHalfAng;
  const endAng = Math.PI * 2 - L.doorHalfAng;
  for (let i = 0; i <= midSteps; i++) {
    const a = startAng + (i / midSteps) * (endAng - startAng);
    midBandPts.push([Math.sin(a) * (L.rCage + 0.022), toSwayY(L.midBandY), Math.cos(a) * (L.rCage + 0.022)]);
  }
  const midBandGeo = makeTaperedTube(midBandPts, 0.026, 20, 8, { profile: 'strap', aspect: 1.75, normalHint: [0, 1, 0], capEnds: true });
  const midBand = markNamedPart(makeMesh('cage_mid_band', midBandGeo, matIron));
  swayPivot.add(midBand);
  midBandGeo.dispose();

  // ---- Vertical Iron Bars & Chunky Rivets (10 Static Bars, Open +Z Doorway) ----
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBar * 1.9, L.cageH + 0.024, L.rBar * 1.9, 0.005, 1, 2.4));
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBar * 2.5, L.cageH + 0.032, L.rBar * 2.5, 0.006, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);

  for (let i = 1; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const isJamb = i === 1 || i === 11;
    const bx = Math.sin(a) * L.rCage;
    const bz = Math.cos(a) * L.rCage;
    const bar = makeMesh(isJamb ? `cage_jamb_${i === 1 ? 'l' : 'r'}` : `cage_bar_${i}`, isJamb ? jambGeo : barGeo, isJamb ? matTrim : matIron);
    bar.position.set(bx, toSwayY(L.floorY + L.cageH * 0.5), bz);
    bar.rotation.y = a;
    swayPivot.add(bar);

    const rx = Math.sin(a) * (L.rCage + 0.034);
    const rz = Math.cos(a) * (L.rCage + 0.034);
    for (const [ryIdx, ry] of [[1, L.floorY], [2, L.midBandY], [3, L.topRingY]]) {
      const riv = makeMesh(`cage_rivet_${i}_${ryIdx}`, rivetGeo, matTrim);
      riv.position.set(rx, toSwayY(ry), rz);
      swayPivot.add(riv);
    }
  }
  barGeo.dispose();
  jambGeo.dispose();
  rivetGeo.dispose();

  // ---- Back Spine Reinforcement & Side Lifting Rings (4-View Detail) ----
  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.cageH * 0.88, 0.024, 0.006, 1, 2.6));
  const backSpine = markNamedPart(makeMesh('cage_back_spine', backSpineGeo, matTrim));
  backSpine.position.set(0, toSwayY(L.midBandY), -(L.rCage + 0.030));
  swayPivot.add(backSpine);
  backSpineGeo.dispose();

  const sideRingGeo = new THREE.TorusGeometry(0.056, 0.012, 8, 14);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.048, 0.036, 0.008, 1, 2.5));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`cage_side_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matTrim);
    lug.position.set(sx * (L.rCage + 0.034), toSwayY(L.midBandY), 0);
    swayPivot.add(lug);

    const ring = makeMesh(`cage_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matTrim);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rCage + 0.054), toSwayY(L.midBandY - 0.036), 0);
    swayPivot.add(ring);
  }
  sideRingGeo.dispose();
  lugGeo.dispose();

  // ---- Sculpted Bottom Finial & Aged Oak Floorboards ----
  const finialGeo = makeLatheProfile([
    [0, 0], [0.022, 0.018], [0.048, 0.055], [0.034, 0.088], [0.092, 0.118], [L.rCage * 0.55, L.finialH + 0.015], [0, L.finialH + 0.015]
  ], 14);
  const bottomFinial = markNamedPart(makeMesh('cage_bottom_finial', finialGeo, matIron));
  bottomFinial.position.set(0, toSwayY(0), 0);
  swayPivot.add(bottomFinial);
  finialGeo.dispose();

  const plankCount = 5;
  const plankPitch = (L.rCage * 1.72) / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const px = -L.rCage * 0.86 + plankPitch * (i + 0.5);
    const chord = Math.sqrt(Math.max(0.04, (L.rCage - 0.024) * (L.rCage - 0.024) - px * px)) * 1.92;
    const plankGeo = makeRoundedBox(plankPitch * 0.88, 0.034, chord, 0.007, 1, 2.4);
    const plank = makeMesh(`cage_floor_plank_${i + 1}`, plankGeo, matWood);
    plank.position.set(px, toSwayY(L.floorTopY - 0.017), (rand() - 0.5) * 0.012);
    plank.rotation.set((rand() - 0.5) * 0.035, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03);
    swayPivot.add(plank);
    plankGeo.dispose();
  }

  // ---- Front Cell Nameplate & Decal ----
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.082, 0.024, 0.006, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('cage_cell_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, toSwayY(L.topRingY), L.rCage + 0.030);
  swayPivot.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A258';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL 07', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('cage_cell_decal', plaqueMesh, matPlaqueDecal, [0.21, 0.068], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: swayPivot
  });

  // ---- Hinged Front Iron Door (door_l_pivot, Zeroed Rest Pose, Opens Outward +Z) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', swayPivot, [L.doorHingeX, toSwayY(L.doorBotY), L.doorZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorChordW, 0.044, 0.028, 0.006, 1, 2.5));
  for (const [rIdx, ry] of [[1, 0.032], [2, L.doorH * 0.50], [3, L.doorH - 0.032]]) {
    const rail = makeMesh(`door_rail_${rIdx}`, railGeo, matIron);
    rail.position.set(L.doorChordW * 0.5, ry, 0);
    doorOffset.add(rail);
  }
  railGeo.dispose();

  const doorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBar * 1.8, L.doorH - 0.024, L.rBar * 1.8, 0.005, 1, 2.4));
  const doorBarFracs = [0.06, 0.35, 0.65, 0.94];
  for (const [bi, frac] of doorBarFracs.entries()) {
    const dBar = makeMesh(`door_bar_${bi + 1}`, doorBarGeo, bi === 0 || bi === 3 ? matTrim : matIron);
    dBar.position.set(L.doorChordW * frac, L.doorH * 0.5, 0);
    doorOffset.add(dBar);
  }
  doorBarGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.072, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
    const pin = makeMesh(`door_hinge_barrel_${hi}`, hingePinGeo, matTrim);
    pin.position.set(0.004, hy, 0.008);
    doorOffset.add(pin);
  }
  hingePinGeo.dispose();

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.095, 0.042, 0.010, 2, 2.6));
  const lockBody = markNamedPart(makeMesh('door_padlock_body', lockBodyGeo, matTrim));
  lockBody.position.set(L.doorChordW - 0.042, L.doorH * 0.50 - 0.022, 0.026);
  doorOffset.add(lockBody);
  lockBodyGeo.dispose();

  const lockShackleGeo = new THREE.TorusGeometry(0.028, 0.008, 8, 12, Math.PI);
  const lockShackle = makeMesh('door_padlock_shackle', lockShackleGeo, matIron);
  lockShackle.position.set(L.doorChordW - 0.042, L.doorH * 0.50 + 0.022, 0.026);
  doorOffset.add(lockShackle);
  lockShackleGeo.dispose();

  const lockRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0)));
  const lockRune = makeMesh('door_padlock_rune', lockRuneGeo, matGlow, false);
  lockRune.position.set(L.doorChordW - 0.042, L.doorH * 0.50 - 0.022, 0.050);
  doorOffset.add(lockRune);
  lockRuneGeo.dispose();

  // ---- Optional Interior Soul-Lantern & Dungeon Floor Relics ----
  if (hasInteriorLantern) {
    const lanTopY = L.topRingY - 0.08;
    const lanBotY = lanTopY - 0.24;
    const lanMidY = (lanTopY + lanBotY) * 0.5;

    makeStrutBetween('lantern_hang_rod',
      [0, toSwayY(L.crownHubY - 0.03), 0],
      [0, toSwayY(lanTopY + 0.02), 0],
      0.009, matTrim, { embed: 0.015, radialSeg: 8, parent: swayPivot }
    );

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.095, 0], [0.075, 0.032], [0.032, 0.058], [0, 0.068]
    ], 8);
    const lanCap = markNamedPart(makeMesh('interior_lantern_cap', lanCapGeo, matTrim));
    lanCap.position.set(0, toSwayY(lanTopY - 0.02), 0);
    swayPivot.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.024], [0.056, -0.014], [0.088, 0.016], [0, 0.016]
    ], 8);
    const lanBase = makeMesh('interior_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(0, toSwayY(lanBotY), 0);
    swayPivot.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.068, 0.058, 0.165, 8);
    const lanGlass = makeMesh('interior_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(0, toSwayY(lanMidY - 0.015), 0);
    swayPivot.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const lanCore = markNamedPart(makeMesh('interior_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(0, toSwayY(lanMidY - 0.015), 0);
    swayPivot.add(lanCore);
    lanCoreGeo.dispose();

    const boneGeo = makeTaperedTube([
      [-0.14, 0, 0], [-0.06, 0.006, 0.01], [0.06, 0.004, -0.01], [0.14, 0, 0]
    ], [0.022, 0.011, 0.011, 0.022], 10, 8, { capEnds: true });
    const boneA = makeMesh('interior_floor_bone_1', boneGeo, matBone);
    boneA.position.set(-0.12, toSwayY(L.floorTopY + 0.014), -0.08);
    boneA.rotation.set(0.04, 0.55, 0.02);
    swayPivot.add(boneA);

    const boneB = makeMesh('interior_floor_bone_2', boneGeo, matBone);
    boneB.position.set(0.11, toSwayY(L.floorTopY + 0.014), 0.05);
    boneB.rotation.set(-0.03, -0.82, 0.02);
    swayPivot.add(boneB);
    boneGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('interior_socket', swayPivot, [0, toSwayY(L.floorTopY + 0.08), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', swayPivot, [0, toSwayY(L.topRingY - 0.16), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mountTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(swayPivot, {
    name: 'col_cage_body',
    type: 'capsule',
    parentNode: swayPivot,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_ceiling_anchor',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plateY, 0],
    halfExtents: [0.22, 0.05, 0.22],
    layer: 'architecture'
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