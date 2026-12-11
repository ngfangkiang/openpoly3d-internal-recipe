// Asset: bakery_apron_hook | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan bakery apron hook rack with top flour shelf, sconce, J-hooks & swaying apron.
// Rig: static_diorama (hybrid skinned apron cloth) | Alignment: wall-back | Forward: +Z

export const meta = {
  id: 'bakery_apron_hook',
  name: 'Bakery Apron Hook',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'hanging_storage', 'decorative_shelf', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['bakery', 'apron', 'hook', 'kitchen', 'wall', 'cozy', 'artisan', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of wooden bakery shelf for flour jars, timers, or small kitchen props',
    slot_1: 'Primary wall hook anchor for hanging tools, mitts, or towels',
    slot_2: 'Secondary wall hook anchor for hanging aprons or utensils',
    slot_3: 'Tertiary wall hook anchor for hanging utensils or towels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_boulangerie',
      options: ['warm_boulangerie', 'rustic_sourdough', 'pastel_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.92,
      step: 0.04
    },
    hookCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasApron: {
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
      label: 'Warm Boulangerie Rack',
      values: { colorway: 'warm_boulangerie', accentColor: '', rackWidth: 0.68, hookCount: 3, hasApron: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Dual Hook',
      values: { colorway: 'rustic_sourdough', accentColor: '', rackWidth: 0.52, hookCount: 2, hasApron: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Four-Hook Bakery Rack',
      values: { colorway: 'warm_boulangerie', accentColor: '#FF9E2C', rackWidth: 0.92, hookCount: 4, hasApron: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Early-Morning Warm Sconce',
      values: { colorway: 'rustic_sourdough', accentColor: '#FF9E2C', rackWidth: 0.72, hookCount: 3, hasApron: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Patisserie Empty Rack',
      values: { colorway: 'pastel_patisserie', accentColor: '#FF6B8B', rackWidth: 0.80, hookCount: 4, hasApron: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_rolling_pin_rack',
    'artisan_bread_basket',
    'vintage_flour_canister',
    'bakery_chalkboard_menu'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_boulangerie', 'rustic_sourdough', 'pastel_patisserie'], 'warm_boulangerie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.52, 0.92, 0.68);
  const hookCount = clampInt(options.hookCount, 2, 4, 3);
  const hasApron = options.hasApron !== undefined ? Boolean(options.hasApron) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hookCount, hasApron, nightMode, scale: scaleVal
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
    warm_boulangerie: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      brass: '#D4A24C',
      iron: '#3E454F',
      apron: '#F6EFE2',
      pocket: '#C94B4B',
      mitt: '#D97B48',
      ceramic: '#FFF6E5',
      cork: '#B5895A',
      glow: '#FF9E2C'
    },
    rustic_sourdough: {
      wood: '#7A5233',
      woodDark: '#4F3420',
      brass: '#C29246',
      iron: '#2F353D',
      apron: '#E5DBC8',
      pocket: '#4C6B53',
      mitt: '#8C4A32',
      ceramic: '#EDE4D3',
      cork: '#9E744B',
      glow: '#FFAE42'
    },
    pastel_patisserie: {
      wood: '#B8875A',
      woodDark: '#8A5E3B',
      brass: '#E2B866',
      iron: '#555E6B',
      apron: '#FFF8F2',
      pocket: '#E27D8E',
      mitt: '#7EB3A8',
      ceramic: '#FCEBF0',
      cork: '#C49A6C',
      glow: '#FFD17A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_boulangerie;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const plaqueH = 0.24 * S;
  const plaqueD = 0.032 * S;
  const crestH = 0.056 * S;
  const plaqueCenterY = 0.56 * S;
  const plaqueBotY = plaqueCenterY - plaqueH * 0.5;
  const plaqueTopY = plaqueCenterY + plaqueH * 0.5;
  const shelfW = rackW * 0.94;
  const shelfH = 0.026 * S;
  const shelfD = 0.135 * S;
  const shelfCenterY = plaqueTopY - 0.022 * S;
  const shelfTopY = shelfCenterY + shelfH * 0.5;
  const shelfCenterZ = plaqueD + shelfD * 0.5 - 0.012 * S;
  const hookRowY = plaqueCenterY - 0.028 * S;
  const hookSpan = rackW * (hookCount >= 4 ? 0.74 : 0.68);
  const apronWTop = 0.175 * S;
  const apronWBot = 0.255 * S;
  const apronH = 0.44 * S;
  const apronTopY = hookRowY - 0.115 * S;
  const apronZ = plaqueD + 0.058 * S;
  const rHook = 0.0075 * S;
  const rFinial = 0.0145 * S;
  const rRivet = 0.0055 * S;
  const rCrock = 0.044 * S;
  const rBulb = 0.019 * S;

  const L = strictLayout({
    S, rackW, plaqueH, plaqueD, crestH, plaqueCenterY, plaqueBotY, plaqueTopY,
    shelfW, shelfH, shelfD, shelfCenterY, shelfTopY, shelfCenterZ,
    hookRowY, hookSpan, apronWTop, apronWBot, apronH, apronTopY, apronZ,
    rHook, rFinial, rRivet, rCrock, rBulb, hookCount, hasApron
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matApron = makeMat('mat_apron_cloth', 'cloth_accent', {
    color: pal.apron,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPocket = makeMat('mat_apron_pocket', 'cloth_accent', {
    color: pal.pocket,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matMitt = makeMat('mat_oven_mitt', 'cloth_accent', {
    color: pal.mitt,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.38,
    metalness: 0.04,
    surfaceFinish: 'glossy'
  });
  const matCork = makeMat('mat_cork_lid', 'secondary_trim', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matBulb = makeMat('mat_sconce_bulb', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_boulangerie;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_apron_cloth) matByName.mat_apron_cloth.color.set(p.apron);
    if (matByName.mat_apron_pocket) matByName.mat_apron_pocket.color.set(p.pocket);
    if (matByName.mat_oven_mitt) matByName.mat_oven_mitt.color.set(p.mitt);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.ceramic);
    if (matByName.mat_cork_lid) matByName.mat_cork_lid.color.set(p.cork);
    if (matByName.mat_sconce_bulb) {
      matByName.mat_sconce_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_sconce_bulb, gHex, 0.15);
      setNightEmissive(matByName.mat_sconce_bulb, gHex, 1.45);
    }
  });

  const rackGroup = markNamedPart(mountPivotAtLocal('rack_body_group', animGroup, [0, 0, 0]));

  // 1. Primary sculpted arched wooden backboard plaque (back face at z = 0)
  const hw = L.rackW * 0.5;
  const hh = L.plaqueH * 0.5;
  const plaquePts = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh],
    [hw * 0.62, hh],
    [hw * 0.36, hh + L.crestH],
    [-hw * 0.36, hh + L.crestH],
    [-hw * 0.62, hh],
    [-hw, hh]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('plaque_body', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.plaqueCenterY, L.plaqueD * 0.5);
  rackGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  // Lower horizontal trim rail along plaque bottom edge
  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW * 0.96, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const trimRail = markNamedPart(makeMesh('plaque_bottom_trim', trimRailGeo, matWoodDark));
  trimRail.position.set(0, L.plaqueBotY + 0.018 * S, L.plaqueD + 0.004 * S);
  rackGroup.add(trimRail);
  trimRailGeo.dispose();

  // Back-3/4 authentic wall-mount keyhole plates & cleat (recessed flush at z = 0.003*S)
  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const kh = makeMesh(`back_keyhole_${sx > 0 ? 'l' : 'r'}`, keyholeGeo, matIron);
    kh.position.set(sx * (hw - 0.065 * S), L.plaqueCenterY + 0.028 * S, 0.003 * S);
    rackGroup.add(kh);
  }
  keyholeGeo.dispose();

  // Front decorative brass mounting rosettes near plaque outer corners
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.005 * S], [0.009 * S, 0.011 * S], [0, 0.013 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const ros = makeMesh(`plaque_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matBrass);
    ros.rotation.x = Math.PI * 0.5;
    ros.position.set(sx * (hw - 0.038 * S), L.hookRowY + 0.024 * S, L.plaqueD - 0.002 * S);
    rackGroup.add(ros);
  }
  rosetteGeo.dispose();

  // 2. Top cantilevered bakery shelf + supporting corbels + brass gallery rail
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.007 * S, 2, 2.4));
  const shelfMesh = markNamedPart(makeMesh('plaque_top_shelf', shelfGeo, matWoodDark));
  shelfMesh.position.set(0, L.shelfCenterY, L.shelfCenterZ);
  rackGroup.add(shelfMesh);
  shelfGeo.dispose();

  const corbelPts = [
    [0, 0],
    [L.shelfD * 0.72, 0],
    [L.shelfD * 0.62, -0.024 * S],
    [0.022 * S, -0.072 * S],
    [0, -0.078 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.024 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const corb = makeMesh(`shelf_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark);
    corb.position.set(sx * (L.shelfW * 0.36), L.shelfCenterY - L.shelfH * 0.42, L.plaqueD - 0.006 * S);
    rackGroup.add(corb);
  }
  corbelGeo.dispose();

  // Brass shelf gallery rail to hold jars safely
  const railY = L.shelfTopY + 0.034 * S;
  const railZ = L.shelfCenterZ + L.shelfD * 0.42;
  const railBar = makeStrutBetween('shelf_rail_bar', [-L.shelfW * 0.44, railY, railZ], [L.shelfW * 0.44, railY, railZ], 0.005 * S, matBrass, {
    embed: 0.006 * S, radialSeg: 8, parent: rackGroup
  });
  markNamedPart(railBar);
  for (const [pi, px] of [[1, -L.shelfW * 0.43], [2, 0], [3, L.shelfW * 0.43]]) {
    makeStrutBetween(`shelf_rail_post_${pi}`, [px, L.shelfTopY - 0.006 * S, railZ], [px, railY + 0.004 * S, railZ], 0.005 * S, matBrass, {
      embed: 0.003 * S, radialSeg: 8, parent: rackGroup
    });
  }

  // Upper bakery crest nameplate decal (mounted cleanly on unobstructed arch crest above shelf)
  const matSignDecal = makeCanvasDecal('mat_bakery_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B866';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('plaque_crest_sign', plaqueMesh, matSignDecal, [L.rackW * 0.38, 0.044 * S], {
    face: '+z',
    offsetUV: [0, L.plaqueH * 0.5 + L.crestH * 0.44],
    surfaceOffset: 0.0045 * S,
    parent: rackGroup
  });

  // 3. Top shelf props: Glazed Ceramic Flour Crock + Cork Lid (left) & Warm Brass Bakery Sconce (right)
  const crockX = -L.shelfW * 0.24;
  const crockZ = L.shelfCenterZ - 0.004 * S;
  const crockGeo = makeLatheProfile([
    [0, 0],
    [L.rCrock * 0.84, 0],
    [L.rCrock, 0.025 * S],
    [L.rCrock * 0.96, 0.072 * S],
    [L.rCrock * 0.78, 0.092 * S],
    [L.rCrock * 0.85, 0.102 * S],
    [L.rCrock * 0.72, 0.104 * S],
    [0, 0.096 * S]
  ], 16);
  const crockMesh = markNamedPart(makeMesh('shelf_flour_crock', crockGeo, matCeramic));
  crockMesh.position.set(crockX, L.shelfTopY - 0.003 * S, crockZ);
  rackGroup.add(crockMesh);
  crockGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rCrock * 0.68, 0],
    [L.rCrock * 0.76, 0.022 * S],
    [L.rCrock * 0.64, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const corkMesh = makeMesh('shelf_flour_cork', corkGeo, matCork);
  corkMesh.position.set(crockX, L.shelfTopY + 0.092 * S, crockZ);
  rackGroup.add(corkMesh);
  corkGeo.dispose();

  // Miniature brass counter-top bakery lantern/sconce on right side of shelf (localized <=10% nightEmissive)
  const lampX = L.shelfW * 0.26;
  const lampZ = L.shelfCenterZ - 0.004 * S;
  const lampBaseGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.014 * S, 0.024 * S],
    [0.012 * S, 0.056 * S],
    [0.022 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 14);
  const lampBase = markNamedPart(makeMesh('sconce_base', lampBaseGeo, matBrass));
  lampBase.position.set(lampX, L.shelfTopY - 0.003 * S, lampZ);
  rackGroup.add(lampBase);
  lampBaseGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
  const bulbMesh = markNamedPart(makeMesh('sconce_bulb', bulbGeo, matBulb, false));
  bulbMesh.position.set(lampX, L.shelfTopY + 0.074 * S, lampZ);
  rackGroup.add(bulbMesh);
  bulbGeo.dispose();

  const shadeGeo = makeLatheProfile([
    [0, 0.036 * S],
    [0.016 * S, 0.036 * S],
    [0.044 * S, 0.008 * S],
    [0.048 * S, 0],
    [0.042 * S, 0],
    [0.014 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  const shadeMesh = markNamedPart(makeMesh('sconce_shade', shadeGeo, matIron));
  shadeMesh.position.set(lampX, L.shelfTopY + 0.082 * S, lampZ);
  rackGroup.add(shadeMesh);
  shadeGeo.dispose();

  // 4. Sculpted J-Curved Brass Hooks (hookCount: 2..4)
  const hookXs = [];
  for (let i = 0; i < L.hookCount; i++) {
    const t = L.hookCount === 1 ? 0.5 : i / (L.hookCount - 1);
    hookXs.push(-L.hookSpan * 0.5 + t * L.hookSpan);
  }

  const escutcheonPts = [
    [0, 0.034 * S],
    [0.019 * S, 0.016 * S],
    [0.019 * S, -0.016 * S],
    [0, -0.034 * S],
    [-0.019 * S, -0.016 * S],
    [-0.019 * S, 0.016 * S]
  ];
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escutcheonPts, 0.012 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const hookCurvePts = [
    [0, -0.006 * S, -0.008 * S],
    [0, -0.008 * S, 0.024 * S],
    [0, -0.026 * S, 0.042 * S],
    [0, -0.052 * S, 0.052 * S],
    [0, -0.054 * S, 0.072 * S],
    [0, -0.024 * S, 0.082 * S]
  ];
  const hookArmGeo = makeTaperedTube(hookCurvePts, [
    L.rHook * 1.18, L.rHook * 1.05, L.rHook, L.rHook * 0.96, L.rHook * 0.92, L.rHook * 0.85
  ], 18, 10, { capEnds: true });
  const finialGeo = makeLatheProfile([
    [0, -L.rFinial],
    [L.rFinial * 0.85, -L.rFinial * 0.55],
    [L.rFinial, 0],
    [L.rFinial * 0.82, L.rFinial * 0.65],
    [0, L.rFinial]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < hookXs.length; i++) {
    const hx = hookXs[i];
    const plate = makeMesh(`hook_plate_${i + 1}`, escutcheonGeo, matBrass);
    plate.position.set(hx, L.hookRowY, L.plaqueD + 0.004 * S);
    rackGroup.add(plate);

    const arm = markNamedPart(makeMesh(`hook_arm_${i + 1}`, hookArmGeo, matIron));
    arm.position.set(hx, L.hookRowY, L.plaqueD);
    rackGroup.add(arm);

    const finial = makeMesh(`hook_finial_${i + 1}`, finialGeo, matCeramic);
    finial.position.set(hx, L.hookRowY - 0.018 * S, L.plaqueD + 0.083 * S);
    rackGroup.add(finial);

    for (const [ri, ry] of [['top', 0.020 * S], ['bot', -0.020 * S]]) {
      const riv = makeMesh(`hook_rivet_${i + 1}_${ri}`, rivetGeo, matIron);
      riv.position.set(hx, L.hookRowY + ry, L.plaqueD + 0.010 * S);
      rackGroup.add(riv);
    }

    addSocket(`slot_${i + 1}`, animGroup, [hx, L.hookRowY - 0.048 * S, L.plaqueD + 0.062 * S], [0, 0, 0], {
      accepts: ['tool', 'prop_small', 'pickup']
    });
  }
  escutcheonGeo.dispose();
  hookArmGeo.dispose();
  finialGeo.dispose();
  rivetGeo.dispose();

  // 5. Hanging Artisan Bakery Apron (structure toggle: hasApron)
  const apronHookIdx = L.hasApron ? Math.floor(L.hookCount / 2) : -1;
  let apronPivot = null;

  if (L.hasApron && apronHookIdx >= 0) {
    const apronX = hookXs[apronHookIdx];
    const saddleY = L.hookRowY - 0.046 * S;
    const saddleZ = L.plaqueD + 0.060 * S;

    apronPivot = markNamedPart(mountPivotAtLocal('apron_pivot', animGroup, [apronX, L.apronTopY, L.apronZ], {
      role: 'cloth_hang',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-12, 18], z: [-14, 14] },
      idleMotion: { swayAmpDeg: 2.2, swayHz: 0.42 }
    }));

    // Neck strap looping cleanly around the J-hook saddle down to top bib corners
    const strapTopY = saddleY - L.apronTopY;
    const strapTopZ = saddleZ - L.apronZ;
    const strapPts = [
      [-L.apronWTop * 0.36, -0.014 * S, 0.002 * S],
      [-L.apronWTop * 0.24, strapTopY * 0.55, strapTopZ * 0.55],
      [0, strapTopY + 0.008 * S, strapTopZ],
      [L.apronWTop * 0.24, strapTopY * 0.55, strapTopZ * 0.55],
      [L.apronWTop * 0.36, -0.014 * S, 0.002 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 18, 8, {
      profile: 'strap', aspect: 0.45, capEnds: true
    });
    const strapMesh = markNamedPart(makeMesh('apron_neck_strap', strapGeo, matPocket));
    apronPivot.add(strapMesh);
    strapGeo.dispose();

    // Skinned pleated canvas apron body hanging from y = 0 down to -L.apronH
    const apronGeo = makeSubdividedSheet(L.apronWBot, L.apronH, 0.010 * S, {
      segX: 10,
      segY: 12,
      topWidthRatio: L.apronWTop / L.apronWBot,
      bottomWidthRatio: 1.0,
      curveZ: 0.018 * S,
      wrapCurvX: 0.65,
      pleatAmp: 0.007 * S,
      pleatCount: 3,
      centered: false
    });
    const apronRig = bindAutoSkinByAxis('bakery_apron_cloth', apronGeo, matApron, {
      boneCount: 3,
      bonePrefix: 'apron',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: apronPivot
    });
    markNamedPart(apronRig.mesh);

    // Waist band & draped side ties attached to mid-apron bone (bones[1])
    const midBone = apronRig.bones[1] || apronPivot;
    const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronWBot * 0.86, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    const waistBand = makeMesh('apron_waist_band', waistBandGeo, matPocket);
    waistBand.position.set(0, -0.012 * S, 0.008 * S);
    midBone.add(waistBand);
    waistBandGeo.dispose();

    for (const sx of [-1, 1]) {
      const tiePts = [
        [sx * L.apronWBot * 0.40, -0.012 * S, 0.008 * S],
        [sx * (L.apronWBot * 0.45 + 0.012 * S), -0.068 * S, 0.014 * S],
        [sx * (L.apronWBot * 0.42 + 0.008 * S), -0.145 * S, 0.004 * S]
      ];
      const tieGeo = makeTaperedTube(tiePts, [0.008 * S, 0.009 * S, 0.006 * S], 10, 6, {
        profile: 'strap', aspect: 0.4, capEnds: true
      });
      const tie = makeMesh(`apron_tie_${sx > 0 ? 'l' : 'r'}`, tieGeo, matPocket);
      midBone.add(tie);
      tieGeo.dispose();
    }

    // Front stitched canvas pocket on mid-apron holding a miniature rolling pin
    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronWBot * 0.56, 0.115 * S, 0.022 * S, 0.007 * S, 2, 2.4));
    const pocketMesh = markNamedPart(makeMesh('apron_front_pocket', pocketGeo, matPocket));
    pocketMesh.position.set(0, -0.095 * S, 0.018 * S);
    midBone.add(pocketMesh);
    pocketGeo.dispose();

    // Wooden rolling pin tucked diagonally inside the apron pocket
    const rPin = 0.016 * S;
    const pinGeo = makeLatheProfile([
      [0, -0.095 * S],
      [rPin * 0.42, -0.092 * S],
      [rPin * 0.48, -0.065 * S],
      [rPin * 0.36, -0.058 * S],
      [rPin, -0.052 * S],
      [rPin, 0.052 * S],
      [rPin * 0.36, 0.058 * S],
      [rPin * 0.48, 0.065 * S],
      [rPin * 0.42, 0.092 * S],
      [0, 0.095 * S]
    ], 14);
    const pinMesh = markNamedPart(makeMesh('pocket_rolling_pin', pinGeo, matWood));
    pinMesh.position.set(-0.024 * S, -0.048 * S, 0.022 * S);
    pinMesh.rotation.set(0.08, 0, 0.34);
    midBone.add(pinMesh);
    pinGeo.dispose();

    // Brass pastry brush handle peeking out the opposite side of the pocket
    const brushHandle = makeStrutBetween('pocket_pastry_brush', [0.024 * S, -0.105 * S, 0.020 * S], [0.046 * S, 0.018 * S, 0.026 * S], [0.006 * S, 0.008 * S], matBrass, {
      embed: 0.004 * S, radialSeg: 8, parent: midBone
    });
    markNamedPart(brushHandle);
  }

  // 6. Side Hook Bakery Accessories (Quilted Oven Mitt on leftmost free hook)
  const mittHookIdx = apronHookIdx !== 0 ? 0 : -1;
  if (mittHookIdx >= 0) {
    const mx = hookXs[mittHookIdx];
    const mittTopY = L.hookRowY - 0.082 * S;
    const mittZ = L.plaqueD + 0.060 * S;

    const mittLoopGeo = makeTaperedTube([
      [0, 0.036 * S, 0],
      [-0.014 * S, 0.012 * S, 0],
      [0, -0.010 * S, 0],
      [0.014 * S, 0.012 * S, 0]
    ], 0.005 * S, 12, 6, { closed: true });
    const mittLoop = makeMesh('mitt_hang_loop', mittLoopGeo, matPocket);
    mittLoop.position.set(mx, mittTopY + 0.004 * S, mittZ);
    rackGroup.add(mittLoop);
    mittLoopGeo.dispose();

    const mittBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.165 * S, 0.036 * S, 0.016 * S, 2, 2.2, 0.88));
    const mittBody = markNamedPart(makeMesh('oven_mitt_body', mittBodyGeo, matMitt));
    mittBody.position.set(mx, mittTopY - 0.086 * S, mittZ);
    mittBody.rotation.set(0, 0.12, (rand() - 0.5) * 0.08);
    rackGroup.add(mittBody);
    mittBodyGeo.dispose();

    const mittThumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.030 * S, 0.013 * S, 2, 2.2));
    const mittThumb = makeMesh('oven_mitt_thumb', mittThumbGeo, matMitt);
    mittThumb.position.set(mx + 0.042 * S, mittTopY - 0.088 * S, mittZ + 0.004 * S);
    mittThumb.rotation.set(0, 0.12, -0.58);
    rackGroup.add(mittThumb);
    mittThumbGeo.dispose();

    const mittCuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, 2.4));
    const mittCuff = makeMesh('oven_mitt_cuff', mittCuffGeo, matApron);
    mittCuff.position.set(mx, mittTopY - 0.014 * S, mittZ);
    mittCuff.rotation.y = 0.12;
    rackGroup.add(mittCuff);
    mittCuffGeo.dispose();
  }

  // Rightmost free hook: Hanging wooden baker's tasting spoon (when hookCount >= 3 or empty rack)
  const spoonHookIdx = (L.hookCount - 1 !== apronHookIdx && L.hookCount - 1 !== mittHookIdx) ? L.hookCount - 1 : -1;
  if (spoonHookIdx >= 0) {
    const sx = hookXs[spoonHookIdx];
    const sTopY = L.hookRowY - 0.048 * S;
    const sZ = L.plaqueD + 0.060 * S;

    const cordGeo = makeTaperedTube([
      [0, 0.006 * S, 0],
      [-0.008 * S, -0.018 * S, 0],
      [0, -0.038 * S, 0],
      [0.008 * S, -0.018 * S, 0]
    ], 0.0035 * S, 10, 6, { closed: true });
    const cord = makeMesh('spoon_hang_cord', cordGeo, matCork);
    cord.position.set(sx, sTopY, sZ);
    rackGroup.add(cord);
    cordGeo.dispose();

    const handleMesh = makeStrutBetween('bakery_spoon_handle', [sx, sTopY - 0.032 * S, sZ], [sx + 0.006 * S, sTopY - 0.215 * S, sZ + 0.004 * S], [0.007 * S, 0.009 * S], matWood, {
      embed: 0.004 * S, radialSeg: 8, parent: rackGroup
    });
    markNamedPart(handleMesh);

    const bowlGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.022 * S, -0.022 * S],
      [0.026 * S, 0],
      [0.018 * S, 0.026 * S],
      [0, 0.036 * S]
    ], 12, [1.0, 1.0, 0.45]);
    const bowlMesh = markNamedPart(makeMesh('bakery_spoon_bowl', bowlGeo, matWood));
    bowlMesh.position.set(sx + 0.006 * S, sTopY - 0.242 * S, sZ + 0.004 * S);
    rackGroup.add(bowlMesh);
    bowlGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.shelfTopY, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(rackGroup, {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (apronPivot) {
    addAutoCollider(apronPivot, {
      name: 'col_apron_cloth',
      type: 'box',
      parentNode: apronPivot,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}