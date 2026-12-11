// Asset: primitive_anvil_stump | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Primitive blacksmith anvil strapped to a root-flared oak stump with optional forge tools & quenching bucket.
// 360-degree diorama detail: iron binding hoops, driven wedges, side tongs rack, hot ingot, and nightMode ember glow.

export const meta = {
  id: 'primitive_anvil_stump',
  name: 'Primitive Anvil Stump',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'blacksmith_anvil', 'customizable_colorway'],
  sceneTags: ['crafting', 'anvil', 'blacksmith', 'stump', 'primitive', 'forge', 'station', 'wood', 'iron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Hardened anvil striking face for forging weapons, ingots, or small craftable props',
    slot_1: 'Wooden stump rim resting spot for hammers, tongs, or smithing tools',
    interior_socket: 'Forge strike VFX anchor above the anvil face for sparks or heat shimmer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_iron',
      options: ['oak_iron', 'charred_basalt', 'pine_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.45,
      max: 0.78,
      step: 0.03
    },
    hasForgeTools: {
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
      label: 'Oak & Iron Anvil Stump',
      values: { colorway: 'oak_iron', accentColor: '', stumpHeight: 0.58, hasForgeTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: { colorway: 'pine_bronze', accentColor: '', stumpHeight: 0.45, hasForgeTools: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Master Forge Block',
      values: { colorway: 'charred_basalt', accentColor: '', stumpHeight: 0.75, hasForgeTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Glowing Forge',
      values: { colorway: 'charred_basalt', accentColor: '#FF6A1A', stumpHeight: 0.60, hasForgeTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Timber Stump',
      values: { colorway: 'oak_iron', accentColor: '#FF9E2C', stumpHeight: 0.72, hasForgeTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'primitive_stone_forge',
    'blacksmith_weapon_rack',
    'charcoal_bellows_hearth',
    'wooden_timber_log_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_iron', 'charred_basalt', 'pine_bronze'], 'oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stumpHeight = clamp(options.stumpHeight, 0.45, 0.78, 0.58);
  const hasForgeTools = options.hasForgeTools !== undefined ? Boolean(options.hasForgeTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stumpHeight, hasForgeTools, nightMode, scale: scaleVal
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
    oak_iron: {
      bark: '#6B4628',
      heartwood: '#B07B4B',
      handleWood: '#966238',
      leather: '#5A3620',
      iron: '#3C434D',
      steel: '#9AA6B4',
      rivet: '#5A6370',
      water: '#244A5E',
      ember: '#FF7B29'
    },
    charred_basalt: {
      bark: '#3F352E',
      heartwood: '#7A5B43',
      handleWood: '#6E4A30',
      leather: '#3E281C',
      iron: '#2E333B',
      steel: '#8A96A6',
      rivet: '#C89B4B',
      water: '#1F3B4D',
      ember: '#FF5E1A'
    },
    pine_bronze: {
      bark: '#825834',
      heartwood: '#C89660',
      handleWood: '#A87444',
      leather: '#6A4226',
      iron: '#54473A',
      steel: '#C99A52',
      rivet: '#D9AE5F',
      water: '#2C5C68',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const stumpH = stumpHeight * S;
  const rStumpBase = 0.335 * S;
  const rStumpWaist = 0.278 * S;
  const rStumpTop = 0.305 * S;
  const capH = 0.016 * S;
  const stumpTopY = stumpH + capH - 0.004 * S;

  const anvilBaseW = 0.33 * S;
  const anvilBaseH = 0.072 * S;
  const anvilBaseD = 0.22 * S;
  const anvilBaseY = stumpTopY - 0.010 * S + anvilBaseH * 0.5;
  const anvilBaseTopY = anvilBaseY + anvilBaseH * 0.5;

  const anvilWaistW = 0.225 * S;
  const anvilWaistH = 0.105 * S;
  const anvilWaistD = 0.155 * S;
  const anvilWaistY = anvilBaseTopY - 0.012 * S + anvilWaistH * 0.5;
  const anvilWaistTopY = anvilWaistY + anvilWaistH * 0.5;

  const anvilBodyW = 0.36 * S;
  const anvilBodyH = 0.125 * S;
  const anvilBodyD = 0.208 * S;
  const anvilBodyY = anvilWaistTopY - 0.014 * S + anvilBodyH * 0.5;
  const anvilBodyTopY = anvilBodyY + anvilBodyH * 0.5;

  const anvilFaceW = 0.344 * S;
  const anvilFaceH = 0.022 * S;
  const anvilFaceD = 0.192 * S;
  const anvilFaceY = anvilBodyTopY - 0.004 * S + anvilFaceH;

  const hornLen = 0.245 * S;
  const rHornBase = 0.064 * S;
  const rHornTip = 0.012 * S;
  const heelLen = 0.145 * S;

  const rBucketBot = 0.128 * S;
  const rBucketTop = 0.156 * S;
  const bucketH = 0.255 * S;
  const bucketDist = rStumpBase + rBucketTop + 0.058 * S;
  const bucketAng = -0.68;
  const bucketX = Math.sin(bucketAng) * bucketDist;
  const bucketZ = Math.cos(bucketAng) * bucketDist;

  const L = strictLayout({
    S,
    stumpH,
    rStumpBase,
    rStumpWaist,
    rStumpTop,
    capH,
    stumpTopY,
    anvilBaseW,
    anvilBaseH,
    anvilBaseD,
    anvilBaseY,
    anvilBaseTopY,
    anvilWaistW,
    anvilWaistH,
    anvilWaistD,
    anvilWaistY,
    anvilWaistTopY,
    anvilBodyW,
    anvilBodyH,
    anvilBodyD,
    anvilBodyY,
    anvilBodyTopY,
    anvilFaceW,
    anvilFaceH,
    anvilFaceD,
    anvilFaceY,
    hornLen,
    rHornBase,
    rHornTip,
    heelLen,
    rBucketBot,
    rBucketTop,
    bucketH,
    bucketDist,
    bucketAng,
    bucketX,
    bucketZ,
    hasForgeTools: hasForgeTools ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBark = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matHeartwood = makeMat('mat_stump_heartwood', 'wood_natural', {
    color: pal.heartwood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handleWood, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_anvil_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matRivet = makeMat('mat_iron_rivet', 'metal_hardware', {
    color: pal.rivet, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWater = makeMat('mat_quench_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.16, surfaceFinish: 'glossy'
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.32,
    metalness: 0.14,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
    if (matByName.mat_stump_heartwood) matByName.mat_stump_heartwood.color.set(p.heartwood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handleWood);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_iron_rivet) matByName.mat_iron_rivet.color.set(p.rivet);
    if (matByName.mat_quench_water) matByName.mat_quench_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.45);
    }
  });

  const mainCluster = makeGroup('anvil_stump_assembly');
  animGroup.add(mainCluster);

  // 1. Primary Tree Stump Trunk (Watertight Lathe Profile)
  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpBase, 0],
    [L.rStumpBase * 0.99, L.stumpH * 0.08],
    [L.rStumpBase * 0.91, L.stumpH * 0.24],
    [L.rStumpWaist, L.stumpH * 0.52],
    [L.rStumpTop * 0.98, L.stumpH * 0.84],
    [L.rStumpTop, L.stumpH * 0.97],
    [L.rStumpTop * 0.97, L.stumpH],
    [0, L.stumpH]
  ], 18, null, 28);
  const stumpMesh = markNamedPart(makeMesh('stump_trunk', stumpGeo, matBark));
  mainCluster.add(stumpMesh);
  stumpGeo.dispose();

  // Saw-cut Heartwood Top Cap
  const capGeo = makeLatheProfile([
    [0, L.stumpH - 0.004 * S],
    [L.rStumpTop * 0.955, L.stumpH - 0.004 * S],
    [L.rStumpTop * 0.955, L.stumpTopY - 0.004 * S],
    [L.rStumpTop * 0.925, L.stumpTopY],
    [0, L.stumpTopY]
  ], 18, null, 28);
  const capMesh = markNamedPart(makeMesh('stump_top_cap', capGeo, matHeartwood));
  mainCluster.add(capMesh);
  capGeo.dispose();

  // Circular Tree-Ring Canvas Decal on Stump Crown
  const matRingDecal = makeCanvasDecal('mat_stump_rings_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.47;
    ctx2d.fillStyle = '#BA8552';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();
    for (let i = 1; i <= 7; i++) {
      ctx2d.strokeStyle = i % 2 === 0 ? 'rgba(92, 54, 24, 0.55)' : 'rgba(130, 82, 42, 0.38)';
      ctx2d.lineWidth = i === 7 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * (i / 7.4), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(56, 32, 14, 0.65)';
    ctx2d.lineWidth = 3.5;
    for (const ang of [0.35, 2.25, 4.4]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * maxR * 0.22, cy + Math.sin(ang) * maxR * 0.22);
      ctx2d.lineTo(cx + Math.cos(ang) * maxR * 0.92, cy + Math.sin(ang) * maxR * 0.92);
      ctx2d.stroke();
    }
  }, { size: 256, roughness: 0.76, metalness: 0.02, clipCircle: true });
  const ringDia = L.rStumpTop * 1.66;
  mountSurfaceDecal('stump_growth_rings', capMesh, matRingDecal, [ringDia, ringDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: mainCluster
  });

  // 5 Organic Flared Root Buttresses (avoiding bucket angle -0.68 rad)
  const rootAngles = [0.22, 1.48, 2.62, 3.88, 4.95];
  for (const [rIdx, baseAng] of rootAngles.entries()) {
    const ang = baseAng + (rand() - 0.5) * 0.14;
    const reach = L.rStumpBase + (0.095 + rand() * 0.045) * S;
    const rootTopY = L.stumpH * (0.34 + rand() * 0.08);
    const rTip = 0.032 * S;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const pts = [
      [dx * L.rStumpWaist * 0.68, rootTopY, dz * L.rStumpWaist * 0.68],
      [dx * L.rStumpBase * 0.96, rootTopY * 0.56, dz * L.rStumpBase * 0.96],
      [dx * (L.rStumpBase + (reach - L.rStumpBase) * 0.62), rTip * 1.15, dz * (L.rStumpBase + (reach - L.rStumpBase) * 0.62)],
      [dx * reach, rTip * 0.92, dz * reach]
    ];
    const rootGeo = makeTaperedTube(pts, [0.068 * S, 0.058 * S, 0.044 * S, rTip], 10, 7, {
      profile: 'round', capEnds: true
    });
    const rootMesh = makeMesh(`stump_root_${rIdx + 1}`, rootGeo, matBark);
    mainCluster.add(rootMesh);
    rootGeo.dispose();
  }

  // Twin Forged Iron Binding Hoops + Chunky Rivets + Clasps
  const hoopSpecs = [
    { name: 'lower', y: L.stumpH * 0.34, r: L.rStumpWaist * 1.035, h: 0.050 * S },
    { name: 'upper', y: L.stumpH * 0.78, r: L.rStumpTop * 1.005, h: 0.054 * S }
  ];
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, 0.030 * S, 0.008 * S, 1, 2.6));

  for (const [hIdx, hs] of hoopSpecs.entries()) {
    const t = 0.016 * S;
    const hh = hs.h * 0.5;
    const hoopGeo = makeLatheProfile([
      [hs.r - 0.008 * S, hs.y - hh],
      [hs.r + t - 0.004 * S, hs.y - hh],
      [hs.r + t, hs.y - hh + 0.005 * S],
      [hs.r + t, hs.y + hh - 0.005 * S],
      [hs.r + t - 0.004 * S, hs.y + hh],
      [hs.r - 0.008 * S, hs.y + hh],
      [hs.r - 0.008 * S, hs.y - hh]
    ], 22, null, 28);
    const hoopMesh = markNamedPart(makeMesh(`stump_hoop_${hs.name}`, hoopGeo, matIron));
    mainCluster.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 8;
    for (let ri = 0; ri < rivetCount; ri++) {
      const a = (ri / rivetCount) * Math.PI * 2 + hIdx * 0.35;
      const rv = makeMesh(`stump_hoop_${hs.name}_rivet_${ri + 1}`, rivetGeo, matRivet);
      rv.position.set(Math.sin(a) * (hs.r + t + 0.002 * S), hs.y, Math.cos(a) * (hs.r + t + 0.002 * S));
      mainCluster.add(rv);
    }

    const claspAng = hIdx === 0 ? 0.58 : -2.42;
    const clasp = makeMesh(`stump_hoop_${hs.name}_clasp`, claspGeo, matRivet);
    clasp.position.set(Math.sin(claspAng) * (hs.r + t + 0.005 * S), hs.y, Math.cos(claspAng) * (hs.r + t + 0.005 * S));
    clasp.rotation.y = claspAng;
    mainCluster.add(clasp);
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // Front Blacksmith Guild Brand Plate + Rear Iron Tie-Ring & Splitting Wedges (360-deg detail)
  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const brandPlate = markNamedPart(makeMesh('stump_brand_plate', brandPlateGeo, matIron));
  brandPlate.position.set(0, L.stumpH * 0.56, L.rStumpWaist + 0.014 * S);
  mainCluster.add(brandPlate);
  brandPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_anvil_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.36);
    ctx2d.lineTo(w * 0.76, h * 0.36);
    ctx2d.lineTo(w * 0.66, h * 0.56);
    ctx2d.lineTo(w * 0.72, h * 0.74);
    ctx2d.lineTo(w * 0.28, h * 0.74);
    ctx2d.lineTo(w * 0.34, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.28, w - 28);
  }, { width: 160, height: 112, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('stump_front_brand', brandPlate, matBrandDecal, [0.128 * S, 0.080 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: mainCluster
  });

  // Rear forged tie-ring & driven timber wedges for back_34 richness
  const rearRingMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const rearRingMount = makeMesh('stump_rear_ring_mount', rearRingMountGeo, matIron);
  rearRingMount.position.set(0, L.stumpH * 0.56, -(L.rStumpWaist + 0.010 * S));
  mainCluster.add(rearRingMount);
  rearRingMountGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
  const rearRing = makeMesh('stump_rear_tie_ring', rearRingGeo, matRivet);
  rearRing.position.set(0, L.stumpH * 0.51, -(L.rStumpWaist + 0.024 * S));
  rearRing.rotation.x = 0.22;
  mainCluster.add(rearRing);
  rearRingGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.042 * S], [0.028 * S, 0.042 * S], [0.006 * S, -0.042 * S], [-0.006 * S, -0.042 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [wIdx, wAng, wy] of [[1, 2.55, L.stumpH * 0.64], [2, 3.65, L.stumpH * 0.44]]) {
    const wedge = makeMesh(`stump_rear_wedge_${wIdx}`, wedgeGeo, matIron);
    wedge.position.set(Math.sin(wAng) * (L.rStumpWaist + 0.004 * S), wy, Math.cos(wAng) * (L.rStumpWaist + 0.004 * S));
    wedge.rotation.set(0.15, wAng, 0.22 * (wIdx === 1 ? 1 : -1));
    mainCluster.add(wedge);
  }
  wedgeGeo.dispose();

  // 2. Primary Primitive Forged Anvil
  const anvilGroup = markNamedPart(makeGroup('primitive_anvil_body'));
  mainCluster.add(anvilGroup);

  const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.anvilBaseW, L.anvilBaseH, L.anvilBaseD, 0.016 * S, 2, L.smoothness, 0.86
  ));
  const baseFootMesh = markNamedPart(makeMesh('anvil_base_foot', baseFootGeo, matIron));
  baseFootMesh.position.set(0, L.anvilBaseY, 0);
  anvilGroup.add(baseFootMesh);
  baseFootGeo.dispose();

  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.anvilWaistW, L.anvilWaistH, L.anvilWaistD, 0.018 * S, 2, L.smoothness, 0.92
  ));
  const waistMesh = markNamedPart(makeMesh('anvil_waist', waistGeo, matIron));
  waistMesh.position.set(0, L.anvilWaistY, 0);
  anvilGroup.add(waistMesh);
  waistGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.anvilBodyW, L.anvilBodyH, L.anvilBodyD, 0.018 * S, 2, L.smoothness, 1.04
  ));
  const bodyMesh = markNamedPart(makeMesh('anvil_main_body', bodyGeo, matIron));
  bodyMesh.position.set(0, L.anvilBodyY, 0);
  anvilGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Hardened Polished Striking Face Plate (inset 8mm vs body to eliminate coplanar Z-fighting)
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.anvilFaceW, L.anvilFaceH, L.anvilFaceD, 0.008 * S, 2, 2.55
  ));
  const faceMesh = markNamedPart(makeMesh('anvil_face_plate', faceGeo, matSteel));
  faceMesh.position.set(0, L.anvilFaceY - L.anvilFaceH * 0.5, 0);
  anvilGroup.add(faceMesh);
  faceGeo.dispose();

  // Conical Forged Horn extending along +X
  const hornGeo = makeLatheProfile([
    [0, 0],
    [L.rHornBase, 0],
    [L.rHornBase * 0.90, L.hornLen * 0.22],
    [L.rHornBase * 0.64, L.hornLen * 0.56],
    [L.rHornBase * 0.34, L.hornLen * 0.85],
    [L.rHornTip, L.hornLen * 0.97],
    [0, L.hornLen]
  ], 16, [1.0, 1.0, 0.88], 28);
  const hornMesh = markNamedPart(makeMesh('anvil_horn', hornGeo, matSteel));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(L.anvilBodyW * 0.5 - 0.030 * S, L.anvilBodyTopY - 0.050 * S, 0);
  anvilGroup.add(hornMesh);
  hornGeo.dispose();

  // Stepped Cutting Table between Body and Horn
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.142 * S, 0.008 * S, 2, 2.4));
  const stepMesh = makeMesh('anvil_cutting_step', stepGeo, matIron);
  stepMesh.position.set(L.anvilBodyW * 0.5 + 0.012 * S, L.anvilBodyTopY - 0.036 * S, 0);
  anvilGroup.add(stepMesh);
  stepGeo.dispose();

  // Cantilevered Heel extending along -X with Hardy & Pritchel Holes
  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.heelLen, 0.088 * S, 0.172 * S, 0.014 * S, 2, L.smoothness, 0.88
  ));
  const heelMesh = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  heelMesh.position.set(-(L.anvilBodyW * 0.5 + L.heelLen * 0.5 - 0.028 * S), L.anvilBodyTopY - 0.046 * S, 0);
  anvilGroup.add(heelMesh);
  heelGeo.dispose();

  const hardyRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.6));
  const hardyRim = makeMesh('anvil_hardy_hole_rim', hardyRimGeo, matIron);
  hardyRim.position.set(-(L.anvilBodyW * 0.5 + L.heelLen * 0.34), L.anvilBodyTopY - 0.001 * S, 0);
  anvilGroup.add(hardyRim);
  hardyRimGeo.dispose();

  const pritchelGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 10);
  const pritchel = makeMesh('anvil_pritchel_hole', pritchelGeo, matIron);
  pritchel.position.set(-(L.anvilBodyW * 0.5 + L.heelLen * 0.08), L.anvilBodyTopY - 0.001 * S, 0.038 * S);
  anvilGroup.add(pritchel);
  pritchelGeo.dispose();

  // 4 Forged U-Staple Hold-Down Spikes Straddling Anvil Foot into Stump
  for (const [spIdx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
    const px = sx * (L.anvilBaseW * 0.38);
    const pz = sz * (L.anvilBaseD * 0.48);
    const staplePts = [
      [px - sx * 0.022 * S, L.stumpTopY - 0.022 * S, pz + sz * 0.018 * S],
      [px - sx * 0.022 * S, L.anvilBaseTopY + 0.010 * S, pz + sz * 0.014 * S],
      [px + sx * 0.022 * S, L.anvilBaseTopY + 0.010 * S, pz + sz * 0.014 * S],
      [px + sx * 0.022 * S, L.stumpTopY - 0.022 * S, pz + sz * 0.018 * S]
    ];
    const stapleGeo = makeTaperedTube(staplePts, 0.012 * S, 10, 6, { profile: 'round', capEnds: true });
    const stapleMesh = makeMesh(`anvil_hold_staple_${spIdx}`, stapleGeo, matRivet);
    anvilGroup.add(stapleMesh);
    stapleGeo.dispose();
  }

  // Heated Forged Iron Ingot Resting on Anvil Face (Focal Affordance + Night Mode Glow)
  const ingotGroup = markNamedPart(makeGroup('forge_hot_ingot_group'));
  ingotGroup.position.set(0.045 * S, L.anvilFaceY + 0.012 * S, 0.018 * S);
  ingotGroup.rotation.y = 0.28;
  anvilGroup.add(ingotGroup);

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, 2.35, 0.88));
  const ingotMesh = markNamedPart(makeMesh('forge_hot_ingot', ingotGeo, matEmber, false));
  ingotGroup.add(ingotMesh);
  ingotGeo.dispose();

  const ingotClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  const ingotClamp = makeMesh('forge_ingot_collar', ingotClampGeo, matIron);
  ingotClamp.position.set(-0.045 * S, 0, 0);
  ingotGroup.add(ingotClamp);
  ingotClampGeo.dispose();

  // Side Tool Loop Bolted onto Upper Hoop (+X/+Z flank)
  const loopAng = 0.92;
  const loopR = L.rStumpTop * 1.02;
  const loopY = L.stumpH * 0.78;
  const loopMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.038 * S, 0.026 * S, 0.007 * S, 1, 2.5));
  const loopMount = makeMesh('stump_tool_loop_mount', loopMountGeo, matIron);
  loopMount.position.set(Math.sin(loopAng) * loopR, loopY, Math.cos(loopAng) * loopR);
  loopMount.rotation.y = loopAng;
  mainCluster.add(loopMount);
  loopMountGeo.dispose();

  const loopBarPts = [
    [-0.042 * S, 0, 0],
    [-0.042 * S, 0, 0.058 * S],
    [0.042 * S, 0, 0.058 * S],
    [0.042 * S, 0, 0]
  ];
  const loopBarGeo = makeTaperedTube(loopBarPts, 0.009 * S, 10, 6, { profile: 'round', capEnds: true });
  const loopBar = makeMesh('stump_tool_loop_bar', loopBarGeo, matRivet);
  loopBar.position.set(Math.sin(loopAng) * (loopR + 0.005 * S), loopY, Math.cos(loopAng) * (loopR + 0.005 * S));
  loopBar.rotation.y = loopAng;
  mainCluster.add(loopBar);
  loopBarGeo.dispose();

  // 3. Optional Structure Group: Blacksmith Hammer, Hanging Tongs & Quenching Bucket
  let bucketGroup = null;
  if (hasForgeTools) {
    // A. Cross-Peen Blacksmith Hammer Resting on Anvil Face/Heel
    const hammerGroup = markNamedPart(makeGroup('blacksmith_hammer'));
    hammerGroup.position.set(-L.anvilBodyW * 0.34, L.anvilFaceY + 0.024 * S, -0.020 * S);
    hammerGroup.rotation.y = -0.36;
    anvilGroup.add(hammerGroup);

    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.050 * S, 0.052 * S, 0.010 * S, 2, 2.35));
    const hammerHead = markNamedPart(makeMesh('forge_hammer_head', hammerHeadGeo, matIron));
    hammerGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    const hammerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.046 * S, 0.006 * S, 1, 2.5));
    const hammerFace = makeMesh('forge_hammer_face', hammerFaceGeo, matSteel);
    hammerFace.position.set(0.058 * S, 0, 0);
    hammerGroup.add(hammerFace);
    hammerFaceGeo.dispose();

    const hammerPeenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.026 * S, 0.022 * S], [0.008 * S, 0.022 * S], [0.008 * S, -0.022 * S], [-0.026 * S, -0.010 * S]],
      0.044 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const hammerPeen = makeMesh('forge_hammer_peen', hammerPeenGeo, matSteel);
    hammerPeen.position.set(-0.062 * S, 0, 0);
    hammerGroup.add(hammerPeen);
    hammerPeenGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.014 * S, -0.028 * S],
      [0.015 * S, 0.055 * S],
      [0.013 * S, 0.145 * S],
      [0.019 * S, 0.255 * S],
      [0.016 * S, 0.285 * S],
      [0, 0.292 * S]
    ], 12, [0.85, 1.0, 1.15], 28);
    const handleMesh = markNamedPart(makeMesh('forge_hammer_handle', handleGeo, matHandleWood));
    handleMesh.rotation.x = Math.PI * 0.5;
    hammerGroup.add(handleMesh);
    handleGeo.dispose();

    const gripWrapGeo = makeLatheProfile([
      [0, 0.175 * S],
      [0.020 * S, 0.175 * S],
      [0.021 * S, 0.250 * S],
      [0, 0.250 * S]
    ], 12, [0.88, 1.0, 1.15], 28);
    const gripWrap = makeMesh('forge_hammer_leather_grip', gripWrapGeo, matLeather);
    gripWrap.rotation.x = Math.PI * 0.5;
    hammerGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // B. Hanging Forged Iron Tongs inside the Side Tool Loop
    const tongsGroup = markNamedPart(makeGroup('blacksmith_tongs'));
    tongsGroup.position.set(
      Math.sin(loopAng) * (loopR + 0.036 * S),
      loopY + 0.006 * S,
      Math.cos(loopAng) * (loopR + 0.036 * S)
    );
    tongsGroup.rotation.y = loopAng;
    mainCluster.add(tongsGroup);

    const tongPivotGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 10);
    const tongPivot = makeMesh('forge_tongs_rivet', tongPivotGeo, matRivet);
    tongPivot.rotation.x = Math.PI * 0.5;
    tongsGroup.add(tongPivot);
    tongPivotGeo.dispose();

    for (const [tIdx, sgn] of [[1, -1], [2, 1]]) {
      const reinPts = [
        [sgn * 0.008 * S, 0, 0],
        [sgn * 0.024 * S, -0.10 * S, 0.004 * S],
        [sgn * 0.030 * S, -0.23 * S, 0.008 * S],
        [sgn * 0.024 * S, -0.31 * S, 0.008 * S]
      ];
      const reinGeo = makeTaperedTube(reinPts, [0.008 * S, 0.007 * S, 0.0065 * S, 0.0075 * S], 10, 6, {
        profile: 'round', capEnds: true
      });
      const reinMesh = makeMesh(`forge_tongs_rein_${tIdx}`, reinGeo, matIron);
      tongsGroup.add(reinMesh);
      reinGeo.dispose();

      const jawPts = [
        [sgn * 0.006 * S, 0, 0],
        [sgn * 0.022 * S, 0.042 * S, 0],
        [sgn * 0.010 * S, 0.088 * S, 0]
      ];
      const jawGeo = makeTaperedTube(jawPts, [0.009 * S, 0.010 * S, 0.007 * S], 8, 6, {
        profile: 'round', capEnds: true
      });
      const jawMesh = makeMesh(`forge_tongs_jaw_${tIdx}`, jawGeo, matSteel);
      tongsGroup.add(jawMesh);
      jawGeo.dispose();
    }

    // C. Ground-Resting Quenching Bucket (Sum-of-Radii Spaced, Flat on y = 0)
    bucketGroup = markNamedPart(makeGroup('quench_bucket'));
    bucketGroup.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(bucketGroup);

    const wallT = 0.018 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH],
      [L.rBucketTop - wallT, L.bucketH],
      [L.rBucketBot - wallT, 0.028 * S],
      [0, 0.028 * S]
    ], 16, null, 28);
    const bucketMesh = markNamedPart(makeMesh('quench_bucket_body', bucketGeo, matHandleWood));
    bucketGroup.add(bucketMesh);
    bucketGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, L.bucketH * 0.76],
      [L.rBucketTop * 0.88, L.bucketH * 0.76],
      [L.rBucketTop * 0.88, L.bucketH * 0.82],
      [0, L.bucketH * 0.82]
    ], 16, null, 28);
    const waterMesh = markNamedPart(makeMesh('quench_bucket_water', waterGeo, matWater));
    bucketGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [bhIdx, frac] of [[1, 0.26], [2, 0.76]]) {
      const rBand = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.004 * S;
      const yBand = L.bucketH * frac;
      const bHoopGeo = makeLatheProfile([
        [rBand - 0.006 * S, yBand - 0.014 * S],
        [rBand + 0.006 * S, yBand - 0.014 * S],
        [rBand + 0.006 * S, yBand + 0.014 * S],
        [rBand - 0.006 * S, yBand + 0.014 * S],
        [rBand - 0.006 * S, yBand - 0.014 * S]
      ], 16, null, 28);
      const bHoop = makeMesh(`quench_bucket_hoop_${bhIdx}`, bHoopGeo, matIron);
      bucketGroup.add(bHoop);
      bHoopGeo.dispose();
    }

    const bailPts = [
      [-L.rBucketTop * 0.96, L.bucketH * 0.90, 0],
      [-L.rBucketTop * 0.85, L.bucketH * 0.56, L.rBucketTop * 0.78],
      [0, L.bucketH * 0.44, L.rBucketTop * 1.12],
      [L.rBucketTop * 0.85, L.bucketH * 0.56, L.rBucketTop * 0.78],
      [L.rBucketTop * 0.96, L.bucketH * 0.90, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 12, 6, { profile: 'round', capEnds: true });
    const bailMesh = makeMesh('quench_bucket_handle', bailGeo, matRivet);
    bucketGroup.add(bailMesh);
    bailGeo.dispose();

    // Small Ember Coals Resting Beside Stump Base (Grounded at y >= 0, Localized Accent)
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.026 * S, {
      wSeg: 6, hSeg: 5, amp: 0.22, freq: 3.4, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.95, seed: 19
    })));
    const coalOffsets = [
      [0.09 * S, 0.014 * S, L.rStumpBase + 0.065 * S],
      [0.145 * S, 0.012 * S, L.rStumpBase + 0.038 * S],
      [0.055 * S, 0.011 * S, L.rStumpBase + 0.095 * S]
    ];
    for (const [cIdx, [cx, cy, cz]] of coalOffsets.entries()) {
      const coal = makeMesh(`forge_ember_coal_${cIdx + 1}`, coalGeo, cIdx === 0 ? matEmber : matIron, cIdx !== 0);
      coal.position.set(cx, cy, cz);
      coal.rotation.set(0.2 * cIdx, 0.9 * cIdx, 0.15 * cIdx);
      animGroup.add(coal);
    }
    coalGeo.dispose();
  }

  // Structural Iron Brace Strut under Anvil Horn (visual blacksmith reinforcement)
  makeStrutBetween(
    'anvil_horn_brace',
    [L.anvilWaistW * 0.42, L.anvilWaistY, 0],
    [L.anvilBodyW * 0.52, L.anvilBodyTopY - 0.072 * S, 0],
    [0.014 * S, 0.011 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: anvilGroup }
  );

  // 4. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.anvilFaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [L.rStumpTop * 0.68, L.stumpTopY, L.rStumpTop * 0.46], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.anvilFaceY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(mainCluster, {
    name: 'col_anvil_stump',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bucketGroup) {
    addAutoCollider(bucketGroup, {
      name: 'col_quench_bucket',
      type: 'box',
      parentNode: animGroup,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}