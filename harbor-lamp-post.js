// Asset: harbor_lamp_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal stone quay plinth, cast-iron nautical column, cantilevered lantern(s), and harbor gear
// Rig: static_diorama (bottom-only), day/night emissive beacon core, 4-view coastal storytelling

export const meta = {
  id: 'harbor_lamp_post',
  name: 'Harbor Lamp Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['harbor', 'lamp', 'lantern', 'dock', 'maritime', 'coastal', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap of the lamp post for seagull perch or weathervane accent',
    slot_1: 'Primary lantern core mount for firefly, fog glow, or status VFX',
    slot_2: 'Secondary lantern core mount when double-arm configuration is active',
    wall_mount: 'Lower column bracket anchor for hanging lanterns, signs, or small maritime props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_iron',
      options: ['harbor_iron', 'patina_copper', 'coastal_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.5,
      max: 4.0,
      step: 0.1
    },
    lanternArms: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasHarborGear: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Harbor Lamp',
      values: { colorway: 'harbor_iron', accentColor: '', postHeight: 3.2, lanternArms: 'single', hasHarborGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Pier Post',
      values: { colorway: 'coastal_navy', accentColor: '', postHeight: 2.5, lanternArms: 'single', hasHarborGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Twin Quay Lamp',
      values: { colorway: 'patina_copper', accentColor: '', postHeight: 3.9, lanternArms: 'double', hasHarborGear: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Foggy Night Beacon',
      values: { colorway: 'harbor_iron', accentColor: '#FF9E2C', postHeight: 3.4, lanternArms: 'double', hasHarborGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Patina Promenade',
      values: { colorway: 'patina_copper', accentColor: '#00E5FF', postHeight: 2.9, lanternArms: 'double', hasHarborGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'brass_ship_lantern',
    'harbor_pier_signpost',
    'coiled_mooring_rope_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_iron', 'patina_copper', 'coastal_navy'], 'harbor_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.5, 4.0, 3.2);
  const lanternArms = pick(options.lanternArms, ['single', 'double'], 'single');
  const hasHarborGear = options.hasHarborGear !== undefined ? Boolean(options.hasHarborGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, lanternArms, hasHarborGear, nightMode, scale: scaleVal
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
    harbor_iron:   { post: '#3A424D', brass: '#D4A24C', stone: '#7C848F', wood: '#7E5432', rope: '#C8A878', buoy: '#C93B4B', glow: '#FF9E2C' },
    patina_copper: { post: '#3D6E6B', brass: '#C9894B', stone: '#8A8C88', wood: '#6E492B', rope: '#D1B384', buoy: '#D9533F', glow: '#FFB84D' },
    coastal_navy:  { post: '#2B4263', brass: '#E0B254', stone: '#88929E', wood: '#8B5E38', rope: '#CEB48A', buoy: '#C93B4B', glow: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.24 * S;
  const pedH = 0.62 * S;
  const colY0 = plinthH + pedH - 0.02 * S;
  const colTopY = totalH - 0.26 * S;
  const colH = colTopY - colY0;
  const rPlinth = 0.34 * S;
  const rPedBase = 0.24 * S;
  const rPedTop = 0.135 * S;
  const rColBot = 0.105 * S;
  const rColTop = 0.068 * S;
  const armMountY = colTopY - 0.22 * S;
  const armReach = 0.64 * S;
  const lanternH = 0.48 * S;
  const rLanternTop = 0.175 * S;
  const rLanternBot = 0.125 * S;
  const signW = 0.52 * S;
  const signH = 0.20 * S;
  const signD = 0.036 * S;
  const rBuoy = 0.21 * S;

  const L = strictLayout({
    S, totalH, plinthH, pedH, colY0, colTopY, colH,
    rPlinth, rPedBase, rPedTop, rColBot, rColTop,
    armMountY, armReach, lanternH, rLanternTop, rLanternBot,
    signW, signH, signD, rBuoy
  });

  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPost = makeMat('mat_iron_post', 'primary_surface', {
    color: pal.post, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_pier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBuoyRed = makeMat('mat_buoy_red', 'cloth_accent', {
    color: pal.buoy, roughness: 0.48, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matBuoyWhite = makeMat('mat_buoy_white', 'secondary_trim', {
    color: '#F4EFE4', roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_iron_post) matByName.mat_iron_post.color.set(p.post);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_buoy_red) matByName.mat_buoy_red.color.set(p.buoy);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.85);
    }
  });

  const postGroup = makeGroup('lamp_post_structure');
  animGroup.add(postGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.55],
    [L.rPlinth * 0.88, L.plinthH * 0.65],
    [L.rPlinth * 0.86, L.plinthH * 0.90],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('stone_quay_plinth', plinthGeo, matStone));
  postGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rPedBase, L.plinthH - 0.015 * S],
    [L.rPedBase, L.plinthH + 0.045 * S],
    [L.rPedBase * 0.86, L.plinthH + 0.08 * S],
    [L.rPedBase * 0.80, L.plinthH + L.pedH * 0.34],
    [L.rPedTop * 1.18, L.plinthH + L.pedH * 0.78],
    [L.rPedTop * 1.32, L.plinthH + L.pedH * 0.88],
    [L.rPedTop * 1.24, L.plinthH + L.pedH],
    [0, L.plinthH + L.pedH]
  ], 12));
  const pedMesh = markNamedPart(makeMesh('iron_base_pedestal', pedGeo, matPost));
  postGroup.add(pedMesh);
  pedGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.014 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]
  ], 6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rPedBase * 0.84, L.plinthH + 0.032 * S, Math.sin(ang) * L.rPedBase * 0.84);
    postGroup.add(bolt);
  }
  boltGeo.dispose();

  const hatchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const hatchBack = markNamedPart(makeMesh('pedestal_inspection_hatch', hatchPlateGeo, matPost));
  hatchBack.position.set(0, L.plinthH + L.pedH * 0.44, -L.rPedBase * 0.72);
  hatchBack.rotation.x = 0.14;
  postGroup.add(hatchBack);
  hatchPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`hatch_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.048 * S, L.plinthH + L.pedH * 0.44 + sy * 0.082 * S, -L.rPedBase * 0.72 - 0.014 * S + sy * 0.011 * S);
      postGroup.add(rv);
    }
  }
  const keyhole = makeMesh('hatch_brass_latch', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 8), matBrass);
  keyhole.rotation.x = Math.PI / 2;
  keyhole.position.set(0, L.plinthH + L.pedH * 0.44, -L.rPedBase * 0.72 - 0.016 * S);
  postGroup.add(keyhole);

  const badgeBackingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0.058 * S, 0.026 * S], [0, 0.026 * S]
  ], 16));
  const badgeMesh = markNamedPart(makeMesh('pedestal_crest_plate', badgeBackingGeo, matBrass));
  badgeMesh.rotation.x = Math.PI / 2 - 0.15;
  badgeMesh.position.set(0, L.plinthH + L.pedH * 0.46, L.rPedBase * 0.70);
  postGroup.add(badgeMesh);
  badgeBackingGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_harbor_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#263445';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7E09B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 36);
    ctx2d.lineTo(cx, cy + 38);
    ctx2d.moveTo(cx - 24, cy - 14);
    ctx2d.lineTo(cx + 24, cy - 14);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 12, 28, 0.18 * Math.PI, 0.82 * Math.PI);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 42, 9, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { size: 128, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('pedestal_anchor_medallion', badgeMesh, matMedallion, [0.105 * S, 0.105 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: postGroup
  });

  const colGeo = makeLatheProfile([
    [0, L.colY0],
    [L.rColBot * 1.18, L.colY0],
    [L.rColBot * 1.18, L.colY0 + 0.05 * S],
    [L.rColBot, L.colY0 + 0.09 * S],
    [L.rColBot * 0.88, L.colY0 + L.colH * 0.45],
    [L.rColBot * 0.98, L.colY0 + L.colH * 0.48],
    [L.rColBot * 0.86, L.colY0 + L.colH * 0.51],
    [L.rColTop, L.colTopY - 0.05 * S],
    [L.rColTop * 1.38, L.colTopY],
    [0, L.colTopY]
  ], 12);
  const colMesh = markNamedPart(makeMesh('lamp_column_shaft', colGeo, matPost));
  postGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rColBot * 0.94, 0.015 * S, 8, 16);
  for (const [ci, cyFrac, cScale] of [[1, 0.03, 1.12], [2, 0.48, 0.98], [3, 0.95, 0.86]]) {
    const ring = makeMesh(`column_brass_collar_${ci}`, collarGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.scale.set(cScale, cScale, 1.0);
    ring.position.set(0, L.colY0 + L.colH * cyFrac, 0);
    postGroup.add(ring);
  }
  collarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.colTopY - 0.015 * S],
    [L.rColTop * 1.48, L.colTopY - 0.015 * S],
    [L.rColTop * 1.56, L.colTopY + 0.03 * S],
    [L.rColTop * 1.12, L.colTopY + 0.08 * S],
    [L.rColTop * 0.65, L.colTopY + 0.14 * S],
    [L.rColTop * 0.82, L.colTopY + 0.18 * S],
    [L.rColTop * 0.24, L.colTopY + 0.24 * S],
    [0, L.totalH]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('post_top_finial', finialGeo, matBrass));
  postGroup.add(finialMesh);
  finialGeo.dispose();

  const lanternGroup = makeGroup('lantern_assemblies');
  animGroup.add(lanternGroup);

  const armConfigs = lanternArms === 'double'
    ? [{ idx: 1, yaw: Math.PI / 2 }, { idx: 2, yaw: -Math.PI / 2 }]
    : [{ idx: 1, yaw: 0 }];

  const buildLanternAssembly = (idx, yaw) => {
    const unit = makeGroup(`lantern_arm_unit_${idx}`);
    unit.position.set(0, L.armMountY, 0);
    unit.rotation.y = yaw;
    lanternGroup.add(unit);

    const mountHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.09 * S, 0.018 * S, 2, 2.4));
    const mountHub = makeMesh(`arm_mount_hub_${idx}`, mountHubGeo, matBrass);
    mountHub.position.set(0, 0, L.rColTop * 0.85);
    unit.add(mountHub);
    mountHubGeo.dispose();

    const armPts = [
      [0, 0.02 * S, 0],
      [0, 0.10 * S, L.armReach * 0.26],
      [0, 0.24 * S, L.armReach * 0.62],
      [0, 0.22 * S, L.armReach * 0.90],
      [0, 0.13 * S, L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.028 * S, 0.025 * S, 0.022 * S, 0.019 * S], 18, 10, {
      profile: 'round', capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`cantilever_arm_${idx}`, armGeo, matPost));
    unit.add(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [0, -0.26 * S, L.rColTop * 0.55],
      [0, -0.14 * S, L.armReach * 0.26],
      [0, 0.03 * S, L.armReach * 0.42],
      [0, 0.15 * S, L.armReach * 0.58]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.018 * S, 0.016 * S, 0.015 * S, 0.016 * S], 14, 8, {
      profile: 'round', capEnds: true
    });
    unit.add(makeMesh(`arm_scroll_brace_${idx}`, scrollGeo, matBrass));
    scrollGeo.dispose();

    const curlRing = makeMesh(`arm_scroll_curl_${idx}`, new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14), matBrass);
    curlRing.rotation.y = Math.PI / 2;
    curlRing.position.set(0, -0.02 * S, L.armReach * 0.28);
    unit.add(curlRing);

    const tipZ = L.armReach;
    const tipY = 0.13 * S;
    const bailTopY = tipY - 0.065 * S;
    const lanternTopY = bailTopY - 0.055 * S;
    const hoodBotY = lanternTopY - 0.13 * S;
    const cageBotY = hoodBotY - 0.25 * S;
    const finialBotY = cageBotY - 0.08 * S;

    const armHookRing = makeMesh(`arm_tip_ring_${idx}`, new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12), matBrass);
    armHookRing.position.set(0, tipY - 0.022 * S, tipZ);
    unit.add(armHookRing);

    makeStrutBetween(`lantern_chain_link_${idx}`, [0, tipY - 0.015 * S, tipZ], [0, bailTopY - 0.025 * S, tipZ], 0.012 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: unit
    });

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, bailTopY],
      [0.024 * S, bailTopY - 0.015 * S],
      [0.055 * S, lanternTopY],
      [0.085 * S, lanternTopY - 0.03 * S],
      [L.rLanternTop * 0.84, hoodBotY + 0.045 * S],
      [L.rLanternTop * 1.18, hoodBotY + 0.012 * S],
      [L.rLanternTop * 1.12, hoodBotY - 0.010 * S],
      [0, hoodBotY - 0.010 * S]
    ], 6));
    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${idx}`, hoodGeo, matBrass));
    hoodMesh.position.set(0, 0, tipZ);
    unit.add(hoodMesh);
    hoodGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cageBotY + 0.015 * S],
      [L.rLanternBot * 1.12, cageBotY + 0.015 * S],
      [L.rLanternBot * 1.06, cageBotY - 0.022 * S],
      [L.rLanternBot * 0.62, cageBotY - 0.048 * S],
      [0.026 * S, finialBotY + 0.024 * S],
      [0, finialBotY]
    ], 6));
    const baseCup = markNamedPart(makeMesh(`lantern_base_cup_${idx}`, baseCupGeo, matPost));
    baseCup.position.set(0, 0, tipZ);
    unit.add(baseCup);
    baseCupGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, cageBotY + 0.010 * S],
      [L.rLanternBot * 0.90, cageBotY + 0.010 * S],
      [L.rLanternTop * 0.88, hoodBotY - 0.005 * S],
      [0, hoodBotY - 0.005 * S]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${idx}`, glassGeo, matGlass, false));
    glassMesh.position.set(0, 0, tipZ);
    unit.add(glassMesh);
    glassGeo.dispose();

    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3;
      const xTop = Math.cos(ang) * L.rLanternTop * 0.96;
      const zTop = tipZ + Math.sin(ang) * L.rLanternTop * 0.96;
      const xBot = Math.cos(ang) * L.rLanternBot * 0.98;
      const zBot = tipZ + Math.sin(ang) * L.rLanternBot * 0.98;
      makeStrutBetween(`lantern_mullion_${idx}_${m + 1}`, [xBot, cageBotY, zBot], [xTop, hoodBotY, zTop], 0.010 * S, matPost, {
        embed: 0.014 * S, radialSeg: 6, parent: unit
      });
    }

    const guardRing = makeMesh(`lantern_guard_ring_${idx}`, new THREE.TorusGeometry((L.rLanternTop + L.rLanternBot) * 0.50, 0.009 * S, 6, 12), matBrass);
    guardRing.rotation.x = Math.PI / 2;
    guardRing.position.set(0, (cageBotY + hoodBotY) * 0.5, tipZ);
    unit.add(guardRing);

    const coreCenterY = (cageBotY + hoodBotY) * 0.49;
    const burnerGeo = makeLatheProfile([
      [0, cageBotY + 0.005 * S],
      [0.056 * S, cageBotY + 0.005 * S],
      [0.044 * S, cageBotY + 0.052 * S],
      [0, cageBotY + 0.052 * S]
    ], 10);
    const burner = makeMesh(`lantern_burner_${idx}`, burnerGeo, matBrass);
    burner.position.set(0, 0, tipZ);
    unit.add(burner);
    burnerGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, cageBotY + 0.046 * S],
      [0.042 * S, cageBotY + 0.068 * S],
      [0.068 * S, coreCenterY + 0.01 * S],
      [0.052 * S, hoodBotY - 0.065 * S],
      [0.018 * S, hoodBotY - 0.025 * S],
      [0, hoodBotY - 0.018 * S]
    ], 12);
    const coreName = idx === 1 ? 'beacon_core' : `beacon_core_${idx}`;
    const coreMesh = markNamedPart(makeMesh(coreName, coreGeo, matGlow, false));
    coreMesh.position.set(0, 0, tipZ);
    unit.add(coreMesh);
    coreGeo.dispose();

    const sockX = Math.sin(yaw) * tipZ;
    const sockZ = Math.cos(yaw) * tipZ;
    addSocket(`slot_${idx}`, animGroup, [sockX, L.armMountY + coreCenterY, sockZ], [0, yaw, 0], {
      accepts: ['vfx_status', 'pickup']
    });
  };

  for (const cfg of armConfigs) {
    buildLanternAssembly(cfg.idx, cfg.yaw);
  }

  if (hasHarborGear) {
    const ropeY0 = L.colY0 + 0.06 * S;
    const ropeY1 = L.colY0 + 0.36 * S;
    const ropeGeo = wrapRibbonOnSurface(
      (_y, t) => L.rColBot * (1.0 - t * 0.05) + 0.012 * S,
      ropeY0,
      ropeY1,
      { turns: 5.0, samples: 84, thickness: 0.024 * S, width: 0.028 * S, embed: 0.004 * S, profile: 'round' }
    );
    const ropeMesh = markNamedPart(makeMesh('coiled_mooring_rope', ropeGeo, matRope));
    postGroup.add(ropeMesh);
    ropeGeo.dispose();

    const cleatBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.16 * S, 0.048 * S, 0.010 * S, 2, 2.4));
    const cleatMesh = markNamedPart(makeMesh('mooring_cleat', cleatBarGeo, matBrass));
    cleatMesh.position.set(L.rColBot + 0.020 * S, L.colY0 + 0.42 * S, 0);
    postGroup.add(cleatMesh);
    cleatBarGeo.dispose();

    const signArmY = L.colY0 + L.colH * 0.68;
    const signCenterX = L.rColTop + L.signW * 0.56 + 0.06 * S;
    makeStrutBetween('sign_crossbar', [0, signArmY, 0], [signCenterX + L.signW * 0.46, signArmY, 0], 0.016 * S, matPost, {
      embed: 0.016 * S, radialSeg: 8, parent: postGroup
    });
    makeStrutBetween('sign_diagonal_brace', [L.rColTop * 0.6, signArmY - 0.18 * S, 0], [signCenterX - 0.06 * S, signArmY, 0], 0.011 * S, matBrass, {
      embed: 0.014 * S, radialSeg: 6, parent: postGroup
    });

    const signCenterY = signArmY - 0.06 * S - L.signH * 0.5;
    for (const [ci, dx] of [[1, -L.signW * 0.34], [2, L.signW * 0.34]]) {
      makeStrutBetween(
        `sign_chain_${ci}`,
        [signCenterX + dx, signArmY, 0],
        [signCenterX + dx, signCenterY + L.signH * 0.46, 0],
        0.009 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: postGroup }
      );
    }

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 2, 2.4));
    const signBoard = markNamedPart(makeMesh('harbor_pier_signboard', signGeo, matWood));
    signBoard.position.set(signCenterX, signCenterY, 0);
    postGroup.add(signBoard);
    signGeo.dispose();

    const matPierSign = makeCanvasDecal('mat_pier_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#243547';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B254';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIER 04', w * 0.5, h * 0.42, w - 44);
      ctx2d.fillStyle = '#E0B254';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('HARBOR QUAY', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

    mountSurfaceDecal('pier_sign_front_decal', signBoard, matPierSign, [L.signW * 0.88, L.signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: postGroup
    });
    mountSurfaceDecal('pier_sign_back_decal', signBoard, matPierSign, [L.signW * 0.88, L.signH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: postGroup
    });

    const buoyY = L.colY0 + L.colH * 0.40;
    const buoyX = -(L.rColBot + 0.082 * S);
    makeStrutBetween('buoy_wall_hook', [-L.rColBot * 0.5, buoyY + L.rBuoy * 0.78, 0], [buoyX - 0.03 * S, buoyY + L.rBuoy * 0.84, 0], 0.015 * S, matBrass, {
      embed: 0.015 * S, radialSeg: 8, parent: postGroup
    });

    const buoyGroup = makeGroup('harbor_lifebuoy_group');
    buoyGroup.position.set(buoyX, buoyY, 0);
    buoyGroup.rotation.y = Math.PI / 2;
    buoyGroup.rotation.z = 0.08;
    postGroup.add(buoyGroup);

    const buoyRing = markNamedPart(makeMesh('harbor_lifebuoy', new THREE.TorusGeometry(L.rBuoy, 0.056 * S, 12, 24), matBuoyRed));
    buoyGroup.add(buoyRing);

    const stripeGeo = new THREE.TorusGeometry(0.061 * S, 0.016 * S, 8, 12);
    for (let s = 0; s < 4; s++) {
      const ang = (s * Math.PI) / 2;
      const stripe = makeMesh(`lifebuoy_band_${s + 1}`, stripeGeo, matBuoyWhite);
      stripe.position.set(Math.cos(ang) * L.rBuoy, Math.sin(ang) * L.rBuoy, 0);
      stripe.rotation.z = ang;
      stripe.rotation.x = Math.PI / 2;
      buoyGroup.add(stripe);
    }
    stripeGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.colY0 + L.colH * 0.54, L.rColBot + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(postGroup, {
    name: 'col_lamp_post_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternGroup, {
    name: 'col_lantern_head',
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