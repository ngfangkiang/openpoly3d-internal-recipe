// Asset: isometric_dungeon_door | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Isometric arched dungeon door prop with zeroed Y-hinge leaf, recessed peep grille, and toggleable pier lanterns.

export const meta = {
  id: 'isometric_dungeon_door',
  name: 'Isometric Dungeon Door Prop',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'portal_passage', 'customizable_colorway'],
  sceneTags: ['isometric', 'door', 'prop', 'dungeon', 'archway', 'fantasy', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of doorway threshold for portal VFX, key triggers, or floor traps',
    top_stack: 'Top keystone plinth above the archway for banners, gargoyles, or signage',
    wall_mount: 'Front right archway pier for hanging plaques or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'arcane_slate', 'gilded_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    doorWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    hasLanternSconces: {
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
      label: 'Ironbound Oak Portal',
      values: { colorway: 'ironbound_oak', accentColor: '', doorWidth: 1.12, hasLanternSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Crypt Door',
      values: { colorway: 'arcane_slate', accentColor: '', doorWidth: 0.90, hasLanternSconces: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Gate',
      values: { colorway: 'gilded_citadel', accentColor: '', doorWidth: 1.40, hasLanternSconces: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Portal',
      values: { colorway: 'arcane_slate', accentColor: '#00E5FF', doorWidth: 1.18, hasLanternSconces: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Cellar Door',
      values: { colorway: 'gilded_citadel', accentColor: '#FF9E2C', doorWidth: 1.30, hasLanternSconces: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'stone_floor_pressure_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'arcane_slate', 'gilded_citadel'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const doorWidth = clamp(options.doorWidth, 0.90, 1.40, 1.12);
  const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, doorWidth, hasLanternSconces, openAmount, nightMode, scale: scaleVal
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
    ironbound_oak: {
      stone: '#7A828E', stoneDark: '#525964', wood: '#9C6B3F', woodDark: '#6E4726',
      iron: '#3A414A', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C'
    },
    arcane_slate: {
      stone: '#5E687A', stoneDark: '#3E4656', wood: '#5B4A3E', woodDark: '#3D3129',
      iron: '#2F3642', brass: '#9AB0C4', glass: '#7CE4FF', glow: '#00E5FF'
    },
    gilded_citadel: {
      stone: '#9C9486', stoneDark: '#726B5E', wood: '#7D4829', woodDark: '#522E1A',
      iron: '#453B34', brass: '#E4B34C', glass: '#B5E4F7', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const doorW = doorWidth * S;
  const doorH = 1.56 * S;
  const archRise = 0.36 * S;
  const thresholdH = 0.088 * S;
  const thresholdD = 0.56 * S;
  const pillarW = 0.30 * S;
  const pillarD = 0.44 * S;
  const jambW = 0.064 * S;
  const jambD = 0.24 * S;
  const doorThick = 0.10 * S;
  const leafW = doorW - jambW * 2 - 0.018 * S;
  const leafH = doorH - 0.016 * S;
  const leafArchRise = archRise - jambW - 0.012 * S;
  const frameW = doorW + pillarW * 2;
  const pillarCenterX = doorW * 0.5 + pillarW * 0.5;
  const archCenterY = thresholdH + doorH;
  const rArchOuter = doorW * 0.5 + pillarW * 0.72;
  const rArchInner = doorW * 0.5;
  const keystoneTopY = archCenterY + rArchOuter + 0.095 * S;
  const hingeX = -leafW * 0.5;
  const hingeY = thresholdH + 0.012 * S;
  const hingeZ = jambD * 0.5 - 0.012 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, doorW, doorH, archRise, thresholdH, thresholdD,
    pillarW, pillarD, jambW, jambD, doorThick,
    leafW, leafH, leafArchRise, frameW, pillarCenterX,
    archCenterY, rArchOuter, rArchInner, keystoneTopY,
    hingeX, hingeY, hingeZ, smooth
  });

  const matStone = makeMat('mat_door_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_door_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_door_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_door_wood_dark', 'primary_surface', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_door_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_door_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_door_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
    if (matByName.mat_door_stone_dark) matByName.mat_door_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
    if (matByName.mat_door_wood_dark) matByName.mat_door_wood_dark.color.set(p.woodDark);
    if (matByName.mat_door_iron) matByName.mat_door_iron.color.set(p.iron);
    if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
    if (matByName.mat_door_glass) matByName.mat_door_glass.color.set(p.glass);
    if (matByName.mat_door_glow) {
      matByName.mat_door_glow.color.set(gHex);
      setDayEmissive(matByName.mat_door_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_door_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Threshold & Flanking Pillars
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.14 * S, L.thresholdH, L.thresholdD, 0.018 * S, 2, L.smooth));
  const threshMesh = markNamedPart(makeMesh('door_threshold', threshGeo, matStoneDark));
  threshMesh.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const sillStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04 * S, 0.022 * S, L.jambD + 0.06 * S, 0.008 * S, 1, 2.4));
  const sillStep = makeMesh('door_threshold_sill', sillStepGeo, matStone);
  sillStep.position.set(0, L.thresholdH + 0.005 * S, 0);
  animGroup.add(sillStep);
  sillStepGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.doorH, L.pillarD, 0.024 * S, 2, L.smooth, 0.96));
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.056 * S, 0.16 * S, L.pillarD + 0.056 * S, 0.018 * S, 2, L.smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.068 * S, 0.12 * S, L.pillarD + 0.068 * S, 0.018 * S, 2, L.smooth));
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.19 * S, L.pillarD + 0.032 * S, 0.014 * S, 1, 2.4));
  const jambSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH + 0.015 * S, L.jambD, 0.012 * S, 1, 2.4));

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const px = sx * L.pillarCenterX;
    const pillar = markNamedPart(makeMesh(`door_pillar_${sideTag}`, pillarGeo, matStone));
    pillar.position.set(px, L.thresholdH + L.doorH * 0.5 - 0.01 * S, 0);
    animGroup.add(pillar);

    const plinth = makeMesh(`door_plinth_${sideTag}`, plinthGeo, matStoneDark);
    plinth.position.set(px, L.thresholdH + 0.072 * S, 0);
    animGroup.add(plinth);

    const cap = makeMesh(`door_capital_${sideTag}`, capGeo, matStoneDark);
    cap.position.set(px, L.archCenterY - 0.048 * S, 0);
    animGroup.add(cap);

    for (const [qi, qFrac] of [[1, 0.25], [2, 0.52], [3, 0.78]]) {
      const quoin = makeMesh(`door_quoin_${sideTag}_${qi}`, quoinGeo, qi === 2 ? matStoneDark : matStone);
      quoin.position.set(px + sx * (L.pillarW * 0.5 - 0.012 * S), L.thresholdH + L.doorH * qFrac, 0);
      quoin.rotation.z = (rand() - 0.5) * 0.04;
      animGroup.add(quoin);
    }

    const jamb = makeMesh(`door_jamb_${sideTag}`, jambSideGeo, matWoodDark);
    jamb.position.set(sx * (L.doorW * 0.5 - L.jambW * 0.5 + 0.008 * S), L.thresholdH + L.doorH * 0.5 - 0.006 * S, 0);
    animGroup.add(jamb);
  }
  pillarGeo.dispose(); plinthGeo.dispose(); capGeo.dispose(); quoinGeo.dispose(); jambSideGeo.dispose();

  // 2. Arched Stone Voussoirs, Inner Timber Arch Liner & Sculpted Keystone
  const voussoirCount = 7;
  const rMidArch = (L.rArchInner + L.rArchOuter) * 0.5;
  const archSpanThick = L.rArchOuter - L.rArchInner;
  const vStepAng = Math.PI / voussoirCount;
  const vWBot = 2 * L.rArchInner * Math.sin(vStepAng * 0.48);
  const vWTop = 2 * L.rArchOuter * Math.sin(vStepAng * 0.48);

  for (let i = 0; i < voussoirCount; i++) {
    const isKey = i === 3;
    const ang = Math.PI - (i + 0.5) * vStepAng;
    const rScale = isKey ? 1.18 : (i % 2 === 0 ? 1.03 : 0.98);
    const hBlock = archSpanThick * rScale;
    const wB = vWBot * (isKey ? 1.08 : 0.98);
    const wT = vWTop * (isKey ? 1.16 : 0.98);
    const dBlock = L.pillarD * (isKey ? 1.12 : 0.98);
    const vPts = [
      [-wB * 0.5, -hBlock * 0.5],
      [wB * 0.5, -hBlock * 0.5],
      [wT * 0.5, hBlock * 0.5],
      [-wT * 0.5, hBlock * 0.5]
    ];
    const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, dBlock, 0.014 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const vMesh = markNamedPart(makeMesh(isKey ? 'door_keystone' : `door_voussoir_${i + 1}`, vGeo, isKey ? matStoneDark : (i % 2 === 0 ? matStone : matStoneDark)));
    const rPos = rMidArch + (isKey ? 0.025 * S : 0);
    vMesh.position.set(Math.cos(ang) * rPos, L.archCenterY + Math.sin(ang) * rPos, 0);
    vMesh.rotation.z = ang - Math.PI * 0.5;
    animGroup.add(vMesh);
    vGeo.dispose();
  }

  const keyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const keyGem = markNamedPart(makeMesh('door_keystone_gem', keyGemGeo, matGlow, false));
  keyGem.position.set(0, L.archCenterY + rMidArch + 0.028 * S, L.pillarD * 0.56 + 0.014 * S);
  keyGem.scale.set(0.85, 1.25, 0.65);
  animGroup.add(keyGem);
  keyGemGeo.dispose();

  const archJambPts = [];
  const archJambSegs = 12;
  const rJambArch = L.doorW * 0.5 - L.jambW * 0.5;
  for (let i = 0; i <= archJambSegs; i++) {
    const a = Math.PI - (i / archJambSegs) * Math.PI;
    archJambPts.push([Math.cos(a) * rJambArch, L.archCenterY + Math.sin(a) * (L.archRise - L.jambW * 0.45), 0]);
  }
  const archJambGeo = bakeConvexEdgeHighlight(makeTaperedTube(archJambPts, L.jambW * 0.62, 16, 8, {
    profile: 'rect', aspect: L.jambD / L.jambW, normalHint: [0, 0, 1]
  }));
  const archJambMesh = makeMesh('door_jamb_arch', archJambGeo, matWoodDark);
  animGroup.add(archJambMesh);
  archJambGeo.dispose();

  // Asymmetric Pier Tie-Down Ring (right pier) & Corner Bollard (left pier)
  const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.092 * S, 0.14 * S], [0.072 * S, 0.24 * S],
    [0.082 * S, 0.28 * S], [0.055 * S, 0.34 * S], [0, 0.36 * S]
  ], 10));
  const bollard = makeMesh('door_corner_bollard', bollardGeo, matStoneDark);
  bollard.position.set(-L.pillarCenterX - L.pillarW * 0.5 - 0.03 * S, 0, L.pillarD * 0.36);
  animGroup.add(bollard);
  bollardGeo.dispose();

  const tieRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  const tieRing = makeMesh('door_pier_ring_r', tieRingGeo, matIron);
  tieRing.position.set(L.pillarCenterX + L.pillarW * 0.5 + 0.018 * S, L.thresholdH + 0.52 * S, 0);
  tieRing.rotation.y = Math.PI * 0.5;
  animGroup.add(tieRing);
  tieRingGeo.dispose();

  // 3. Articulated Door Leaf (Zeroed Y-Hinge Pivot -> Offset Group)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-88, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.42, 0] });

  const leafPts = [[0, 0], [L.leafW, 0], [L.leafW, L.leafH]];
  const leafArchSegs = 12;
  for (let i = 1; i < leafArchSegs; i++) {
    const a = (i / leafArchSegs) * Math.PI;
    leafPts.push([
      L.leafW * 0.5 + Math.cos(a) * (L.leafW * 0.5),
      L.leafH + Math.sin(a) * L.leafArchRise
    ]);
  }
  leafPts.push([0, L.leafH]);
  const leafGeo = makeBeveledExtrude(leafPts, L.doorThick, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const leafMesh = markNamedPart(makeMesh('door_leaf_body', leafGeo, matWood));
  leafMesh.position.set(0, 0, -L.doorThick * 0.5);
  doorOffset.add(leafMesh);
  leafGeo.dispose();

  // Vertical Plank Trim Battens & Horizontal Crossbars (Both Front +Z and Back -Z for 4-View Polish)
  const battenCount = 3;
  const battenGeo = makeRoundedBox(0.024 * S, L.leafH * 0.94, 0.016 * S, 0.005 * S, 1, 2.4);
  for (let i = 1; i <= battenCount; i++) {
    const bx = (i / (battenCount + 1)) * L.leafW;
    for (const [fTag, fz] of [['f', 0.004 * S], ['b', -L.doorThick - 0.004 * S]]) {
      const batten = makeMesh(`door_batten_${fTag}_${i}`, battenGeo, matWoodDark);
      batten.position.set(bx, L.leafH * 0.5, fz);
      doorOffset.add(batten);
    }
  }
  battenGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.036 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  for (const [cTag, cy] of [['bot', 0.28 * S], ['top', L.leafH - 0.24 * S]]) {
    for (const [fTag, fz] of [['f', 0.008 * S], ['b', -L.doorThick - 0.008 * S]]) {
      const bar = makeMesh(`door_crossbar_${cTag}_${fTag}`, crossbarGeo, matIron);
      bar.position.set(L.leafW * 0.5, cy, fz);
      doorOffset.add(bar);
    }
  }
  crossbarGeo.dispose();

  // Back-side Wooden Drop-Bar Latch Bracket (Back-3/4 Focal Detail)
  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.72, 0.068 * S, 0.042 * S, 0.010 * S, 1, 2.4));
  const backBar = makeMesh('door_back_dropbar', backBarGeo, matWoodDark);
  backBar.position.set(L.leafW * 0.5, L.leafH * 0.48, -L.doorThick - 0.024 * S);
  doorOffset.add(backBar);
  backBarGeo.dispose();

  const backHandleGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 12, Math.PI);
  const backHandle = makeMesh('door_back_handle', backHandleGeo, matIron);
  backHandle.position.set(L.leafW * 0.80, L.leafH * 0.56, -L.doorThick - 0.012 * S);
  backHandle.rotation.set(0, Math.PI * 0.5, Math.PI * 0.5);
  doorOffset.add(backHandle);
  backHandleGeo.dispose();

  // Recessed Peep Grille Window (Upper Door Center)
  const peepFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.26 * S, 0.034 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }));
  const peepFrame = markNamedPart(makeMesh('door_peep_grille', peepFrameGeo, matIron));
  peepFrame.position.set(L.leafW * 0.5, L.leafH * 0.80, 0.008 * S);
  doorOffset.add(peepFrame);
  peepFrameGeo.dispose();

  const peepBarGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.19 * S, 6);
  for (const [bi, bxOff] of [[1, -0.045 * S], [2, 0], [3, 0.045 * S]]) {
    const pBar = makeMesh(`door_peep_bar_${bi}`, peepBarGeo, matBrass);
    pBar.position.set(L.leafW * 0.5 + bxOff, L.leafH * 0.80, 0.016 * S);
    doorOffset.add(pBar);
  }
  peepBarGeo.dispose();

  // Forged Strap Hinges & Knuckles along Local X = 0
  const strapLen = L.leafW * 0.44;
  const strapPts = [
    [0.004 * S, -0.046 * S],
    [strapLen * 0.78, -0.036 * S],
    [strapLen, 0],
    [strapLen * 0.78, 0.036 * S],
    [0.004 * S, 0.046 * S]
  ];
  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strapPts, 0.020 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.062 * S], [0.024 * S, -0.062 * S], [0.028 * S, -0.045 * S],
    [0.024 * S, 0.045 * S], [0.028 * S, 0.062 * S], [0, 0.062 * S]
  ], 10));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const [hTag, hy] of [['bot', 0.28 * S], ['top', L.leafH - 0.24 * S]]) {
    const strap = markNamedPart(makeMesh(`door_hinge_strap_${hTag}`, strapGeo, matIron));
    strap.position.set(0, hy, 0.014 * S);
    doorOffset.add(strap);

    const knuckle = makeMesh(`door_hinge_knuckle_${hTag}`, knuckleGeo, matBrass);
    knuckle.position.set(0, hy, 0.006 * S);
    doorOffset.add(knuckle);

    for (const [ri, rxFrac] of [[1, 0.22], [2, 0.54], [3, 0.80]]) {
      const riv = makeMesh(`door_rivet_${hTag}_${ri}`, rivetGeo, matBrass);
      riv.position.set(strapLen * rxFrac, hy, 0.026 * S);
      doorOffset.add(riv);
    }
  }
  strapGeo.dispose(); knuckleGeo.dispose(); rivetGeo.dispose();

  // Brass Lock Escutcheon, Glowing Rune Gem & Heavy Knocker Ring
  const lockPts = [
    [-0.068 * S, 0.095 * S], [0.068 * S, 0.095 * S],
    [0.058 * S, -0.085 * S], [0, -0.125 * S], [-0.058 * S, -0.085 * S]
  ];
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const lockMesh = markNamedPart(makeMesh('door_lock_plate', lockGeo, matBrass));
  lockMesh.position.set(L.leafW * 0.82, L.leafH * 0.50, 0.012 * S);
  doorOffset.add(lockMesh);
  lockGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('door_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(L.leafW * 0.82, L.leafH * 0.515, 0.028 * S);
  doorOffset.add(lockGem);
  lockGemGeo.dispose();

  const knockerBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.044 * S, 0.020 * S], [0.026 * S, 0.032 * S], [0, 0.036 * S]
  ], 10));
  const knockerBoss = makeMesh('door_knocker_boss', knockerBossGeo, matBrass);
  knockerBoss.rotation.x = Math.PI * 0.5;
  knockerBoss.position.set(L.leafW * 0.82, L.leafH * 0.43, 0.012 * S);
  doorOffset.add(knockerBoss);
  knockerBossGeo.dispose();

  const rKnocker = 0.062 * S;
  const knockerGeo = new THREE.TorusGeometry(rKnocker, 0.014 * S, 8, 16);
  const knockerRing = markNamedPart(makeMesh('door_knocker_ring', knockerGeo, matBrass));
  knockerRing.position.set(L.leafW * 0.82, L.leafH * 0.43 - rKnocker * 0.72, 0.032 * S);
  knockerRing.rotation.x = 0.14;
  doorOffset.add(knockerRing);
  knockerGeo.dispose();

  // Heraldic Crest Decal on Front Door Panel
  const matCrestDecal = makeCanvasDecal('mat_door_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3E2B14', primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('door_front_crest', leafMesh, matCrestDecal, [0.30 * S, 0.30 * S], {
    face: '+z',
    offsetUV: [0, -0.16 * S],
    surfaceOffset: 0.005 * S,
    parent: doorOffset
  });

  // 4. Toggleable Flanking Pier Lantern Sconces (Structure Knob)
  if (hasLanternSconces) {
    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.18 * S, 0.024 * S, 0.010 * S, 1, 2.4));
    const capLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.088 * S, 0.022 * S], [0.045 * S, 0.072 * S], [0.022 * S, 0.095 * S], [0, 0.105 * S]
    ], 8));
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.076 * S, 0.028 * S], [0.082 * S, 0.044 * S], [0, 0.044 * S]
    ], 8));
    const glassCageGeo = new THREE.CylinderGeometry(0.068 * S, 0.056 * S, 0.145 * S, 6);
    const flameCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const px = sx * L.pillarCenterX;
      const sy = L.thresholdH + L.doorH * 0.72;
      const wallFrontZ = L.pillarD * 0.5;
      const lanternZ = wallFrontZ + 0.17 * S;

      const plate = makeMesh(`sconce_plate_${sTag}`, backplateGeo, matIron);
      plate.position.set(px, sy, wallFrontZ + 0.008 * S);
      animGroup.add(plate);

      makeStrutBetween(
        `sconce_arm_${sTag}`,
        [px, sy - 0.03 * S, wallFrontZ + 0.005 * S],
        [px, sy + 0.04 * S, lanternZ],
        0.014 * S,
        matIron,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `sconce_brace_${sTag}`,
        [px, sy - 0.07 * S, wallFrontZ + 0.005 * S],
        [px, sy + 0.01 * S, wallFrontZ + 0.11 * S],
        0.010 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );

      const capM = markNamedPart(makeMesh(`sconce_lantern_cap_${sTag}`, capLanternGeo, matIron));
      capM.position.set(px, sy + 0.11 * S, lanternZ);
      animGroup.add(capM);

      const saucer = makeMesh(`sconce_lantern_base_${sTag}`, saucerGeo, matBrass);
      saucer.position.set(px, sy - 0.078 * S, lanternZ);
      animGroup.add(saucer);

      const flame = makeMesh(`sconce_flame_core_${sTag}`, flameCoreGeo, matGlow, false);
      flame.position.set(px, sy + 0.025 * S, lanternZ);
      flame.scale.set(0.85, 1.45, 0.85);
      animGroup.add(flame);

      const glass = makeMesh(`sconce_lantern_glass_${sTag}`, glassCageGeo, matGlass, false);
      glass.position.set(px, sy + 0.036 * S, lanternZ);
      animGroup.add(glass);
    }
    backplateGeo.dispose(); capLanternGeo.dispose(); saucerGeo.dispose(); glassCageGeo.dispose(); flameCoreGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders (Passable Doorway Architecture)
  addSocket('interior_socket', animGroup, [0, L.thresholdH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.keystoneTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [L.pillarCenterX, L.thresholdH + L.doorH * 0.45, L.pillarD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_threshold',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.thresholdH * 0.5, 0],
    halfExtents: [L.frameW * 0.5 + 0.07 * S, L.thresholdH * 0.5, L.thresholdD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pillarCenterX, L.thresholdH + (L.doorH + L.archRise) * 0.5, 0],
    halfExtents: [L.pillarW * 0.5 + 0.02 * S, (L.doorH + L.archRise) * 0.5, L.pillarD * 0.5 + 0.02 * S],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.pillarCenterX, L.thresholdH + (L.doorH + L.archRise) * 0.5, 0],
    halfExtents: [L.pillarW * 0.5 + 0.02 * S, (L.doorH + L.archRise) * 0.5, L.pillarD * 0.5 + 0.02 * S],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_door_leaf',
    type: 'box',
    parentNode: doorOffset,
    center: [L.leafW * 0.5, (L.leafH + L.leafArchRise) * 0.5, -L.doorThick * 0.5],
    halfExtents: [L.leafW * 0.5, (L.leafH + L.leafArchRise) * 0.5, L.doorThick * 0.5 + 0.015 * S],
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