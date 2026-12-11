// Asset: camp_bowl | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'camp_bowl',
  name: 'Camp Bowl',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'camp_cookware', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bowl', 'enamelware', 'cookware', 'stew', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of bowl cavity for serving food, soup, or campfire stew',
    top_stack: 'Top rim center for stacking additional camp bowls or a lid',
    slot_1: 'Side rim rest for spoon, spork, or camp utensil'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'speckled_cobalt',
      options: ['speckled_cobalt', 'forest_enamel', 'campfire_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasStewAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrivetMat: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Speckled Cobalt Stew Bowl',
      values: { colorway: 'speckled_cobalt', accentColor: '', bowlDiameter: 0.24, hasStewAndSpoon: true, hasTrivetMat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Bowl',
      values: { colorway: 'forest_enamel', accentColor: '', bowlDiameter: 0.18, hasStewAndSpoon: false, hasTrivetMat: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Hearty Campfire Feast Bowl',
      values: { colorway: 'campfire_crimson', accentColor: '', bowlDiameter: 0.32, hasStewAndSpoon: true, hasTrivetMat: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Fireside Warm Broth',
      values: { colorway: 'speckled_cobalt', accentColor: '#FF9E2C', bowlDiameter: 0.26, hasStewAndSpoon: true, hasTrivetMat: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Enamel Bowl on Trivet',
      values: { colorway: 'forest_enamel', accentColor: '#D4A24C', bowlDiameter: 0.28, hasStewAndSpoon: false, hasTrivetMat: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'enamel_camp_mug',
    'cast_iron_skillet',
    'camping_gas_lantern',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['speckled_cobalt', 'forest_enamel', 'campfire_crimson'], 'speckled_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.18, 0.32, 0.24);
  const hasStewAndSpoon = options.hasStewAndSpoon !== undefined ? Boolean(options.hasStewAndSpoon) : true;
  const hasTrivetMat = options.hasTrivetMat !== undefined ? Boolean(options.hasTrivetMat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasStewAndSpoon, hasTrivetMat, nightMode, scale: scaleVal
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
    speckled_cobalt:  { enamel: '#2F6FD6', steel: '#C2CDD8', brass: '#D4A24C', leather: '#5A3A22', wood: '#9C6B3F', trivet: '#B98D5A', stew: '#8C4321', glow: '#FF9E2C' },
    forest_enamel:    { enamel: '#2E6F40', steel: '#B8C4D0', brass: '#D9A74A', leather: '#4F321E', wood: '#A47144', trivet: '#C49A68', stew: '#7E3C1D', glow: '#FFB142' },
    campfire_crimson: { enamel: '#B83644', steel: '#C6D0DA', brass: '#E0AE52', leather: '#52341F', wood: '#95643A', trivet: '#BA8F5C', stew: '#843B1B', glow: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.speckled_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBowlOuter = bowlDiameter * 0.5 * S;
  const bowlH = bowlDiameter * 0.44 * S;
  const trivetH = hasTrivetMat ? 0.016 * S : 0;
  const rTrivet = rBowlOuter * 1.18;
  const bowlBaseY = hasTrivetMat ? trivetH - 0.002 * S : 0;
  const rimY = bowlBaseY + bowlH;
  const stewY = bowlBaseY + bowlH * 0.68;
  const rStew = rBowlOuter * 0.885;
  const rRimTube = 0.0095 * S;
  const rWire = 0.0046 * S;
  const rRivet = 0.0062 * S;

  const L = strictLayout({
    S, rBowlOuter, bowlH, trivetH, rTrivet, bowlBaseY, rimY, stewY, rStew,
    rRimTube, rWire, rRivet, hasStewAndSpoon, hasTrivetMat
  });

  const matEnamel = makeMat('mat_bowl_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.34, metalness: 0.08,
    clearcoat: 0.35, clearcoatRoughness: 0.22, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_bowl_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bowl_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_bowl_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_spoon_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matTrivet = makeMat('mat_trivet_woven', 'wood_natural', {
    color: pal.trivet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matStew = makeMat('mat_stew_broth', 'organic_skin', {
    color: pal.stew, roughness: 0.16, metalness: 0.05
  });
  const matPotato = makeMat('mat_stew_potato', 'organic_skin', {
    color: '#D9AE6C', roughness: 0.58, metalness: 0.02
  });
  const matCarrot = makeMat('mat_stew_carrot', 'organic_skin', {
    color: '#E06D2B', roughness: 0.48, metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#4E9A3F', roughness: 0.62, metalness: 0.02
  });
  const matEmberGlow = makeMat('mat_ember_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.speckled_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bowl_enamel) matByName.mat_bowl_enamel.color.set(p.enamel);
    if (matByName.mat_bowl_steel) matByName.mat_bowl_steel.color.set(p.steel);
    if (matByName.mat_bowl_brass) matByName.mat_bowl_brass.color.set(p.brass);
    if (matByName.mat_bowl_leather) matByName.mat_bowl_leather.color.set(p.leather);
    if (matByName.mat_spoon_wood) matByName.mat_spoon_wood.color.set(p.wood);
    if (matByName.mat_trivet_woven) matByName.mat_trivet_woven.color.set(p.trivet);
    if (matByName.mat_stew_broth) matByName.mat_stew_broth.color.set(p.stew);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ember_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_ember_glow, gHex, 1.25);
    }
  });

  // 1. Primary Watertight Hollow Enamel Bowl Shell
  const bowlProfile = [
    [0, 0],
    [L.rBowlOuter * 0.54, 0],
    [L.rBowlOuter * 0.60, 0.006 * S],
    [L.rBowlOuter * 0.78, L.bowlH * 0.18],
    [L.rBowlOuter * 0.93, L.bowlH * 0.48],
    [L.rBowlOuter * 0.98, L.bowlH * 0.78],
    [L.rBowlOuter * 1.03, L.bowlH * 0.94],
    [L.rBowlOuter * 1.01, L.bowlH],
    [L.rBowlOuter * 0.94, L.bowlH * 0.97],
    [L.rBowlOuter * 0.89, L.bowlH * 0.78],
    [L.rBowlOuter * 0.82, L.bowlH * 0.48],
    [L.rBowlOuter * 0.65, L.bowlH * 0.22],
    [L.rBowlOuter * 0.46, L.bowlH * 0.12],
    [0, L.bowlH * 0.11]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(28, 16), null, 38);
  const bowlMesh = markNamedPart(makeMesh('camp_bowl_shell', bowlGeo, matEnamel));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 2. Rolled Steel Rim Collar, Base Foot Ring, Waist Bead & Inner Measure Ring
  const rimGeo = new THREE.TorusGeometry(L.rBowlOuter * 1.01, L.rRimTube, lodSeg(10, 6), lodSeg(28, 16));
  const rimMesh = markNamedPart(makeMesh('camp_bowl_rim_collar', rimGeo, matSteel));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.rimY - L.rRimTube * 0.25, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const footGeo = new THREE.TorusGeometry(L.rBowlOuter * 0.57, 0.0055 * S, 8, lodSeg(24, 14));
  const footMesh = markNamedPart(makeMesh('camp_bowl_foot_ring', footGeo, matSteel));
  footMesh.rotation.x = Math.PI * 0.5;
  footMesh.position.set(0, L.bowlBaseY + 0.0055 * S, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const waistGeo = new THREE.TorusGeometry(L.rBowlOuter * 0.935, 0.0042 * S, 8, lodSeg(24, 14));
  const waistMesh = makeMesh('camp_bowl_waist_band', waistGeo, matBrass);
  waistMesh.rotation.x = Math.PI * 0.5;
  waistMesh.position.set(0, L.bowlBaseY + L.bowlH * 0.48, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const measureGeo = new THREE.TorusGeometry(L.rBowlOuter * 0.815, 0.003 * S, 6, lodSeg(22, 12));
  const measureMesh = makeMesh('camp_bowl_inner_measure_ring', measureGeo, matSteel);
  measureMesh.rotation.x = Math.PI * 0.5;
  measureMesh.position.set(0, L.bowlBaseY + L.bowlH * 0.46, 0);
  animGroup.add(measureMesh);
  measureGeo.dispose();

  // 3. Twin Side Handle Lugs, Brass Rivets, Curved Wire Bail Handles & Leather Heat-Guard Wraps
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.056 * S, 0.005 * S, 2, roleProfile.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earX = sx * (L.rBowlOuter * 0.96);
    const earY = L.bowlBaseY + L.bowlH * 0.72;

    const ear = markNamedPart(makeMesh(`camp_bowl_ear_${tag}`, earGeo, matSteel));
    ear.position.set(earX, earY, 0);
    ear.rotation.z = sx * -0.14;
    animGroup.add(ear);

    for (const [rzTag, sz] of [['f', 1], ['b', -1]]) {
      const riv = makeMesh(`camp_bowl_rivet_${tag}_${rzTag}`, rivetGeo, matBrass);
      riv.position.set(earX + sx * 0.0075 * S, earY, sz * 0.017 * S);
      animGroup.add(riv);
    }

    const handlePts = [
      [earX - sx * 0.004 * S, earY, 0.016 * S],
      [earX + sx * 0.034 * S, earY + 0.008 * S, 0.022 * S],
      [earX + sx * 0.044 * S, earY + 0.012 * S, 0],
      [earX + sx * 0.034 * S, earY + 0.008 * S, -0.022 * S],
      [earX - sx * 0.004 * S, earY, -0.016 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rWire, lodSeg(14, 10), 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`camp_bowl_handle_${tag}`, handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [earX + sx * 0.036 * S, earY + 0.009 * S, 0.016 * S],
      [earX + sx * 0.044 * S, earY + 0.012 * S, 0],
      [earX + sx * 0.036 * S, earY + 0.009 * S, -0.016 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, L.rWire * 1.85, 8, 8, { capEnds: true });
    const gripMesh = makeMesh(`camp_bowl_handle_grip_${tag}`, gripGeo, matLeather);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }
  earGeo.dispose();

  // 4. Front Enamel Mountain Crest Decal & Back-3/4 Maker Plate + Carabiner Hang Ring
  const matCrestDecal = makeCanvasDecal('mat_camp_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.64);
    ctx2d.lineTo(w * 0.44, h * 0.30);
    ctx2d.lineTo(w * 0.60, h * 0.52);
    ctx2d.lineTo(w * 0.70, h * 0.38);
    ctx2d.lineTo(w * 0.84, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.83, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });

  mountSurfaceDecal('camp_bowl_front_emblem', bowlMesh, matCrestDecal, [L.rBowlOuter * 0.56, L.rBowlOuter * 0.56], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, roleProfile.smoothness));
  const rearPlate = markNamedPart(makeMesh('camp_bowl_rear_stamp', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.bowlBaseY + L.bowlH * 0.68, -(L.rBowlOuter * 0.96));
  rearPlate.rotation.x = -0.14;
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    const rRiv = makeMesh(`camp_bowl_rear_rivet_${rTag}`, rivetGeo, matSteel);
    rRiv.position.set(sx * 0.019 * S, L.bowlBaseY + L.bowlH * 0.68, -(L.rBowlOuter * 0.96 + 0.0055 * S));
    animGroup.add(rRiv);
  }
  rivetGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0036 * S, 8, 16);
  const hangRing = makeMesh('camp_bowl_rear_lanyard_ring', hangRingGeo, matSteel);
  hangRing.position.set(0, L.bowlBaseY + L.bowlH * 0.56, -(L.rBowlOuter * 0.96 + 0.006 * S));
  hangRing.rotation.x = 0.22;
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  // 5. Optional Woven Camp Trivet Coaster Mat with Asymmetric Leather Carry Tab
  if (L.hasTrivetMat) {
    const trivetProfile = [
      [0, 0],
      [L.rTrivet * 0.96, 0],
      [L.rTrivet, L.trivetH * 0.28],
      [L.rTrivet, L.trivetH * 0.72],
      [L.rTrivet * 0.95, L.trivetH],
      [0, L.trivetH]
    ];
    const trivetGeo = makeLatheProfile(trivetProfile, lodSeg(28, 16), null, 34);
    const trivetMesh = markNamedPart(makeMesh('camp_trivet_base', trivetGeo, matTrivet));
    animGroup.add(trivetMesh);
    trivetGeo.dispose();

    const stitchGeo = new THREE.TorusGeometry(L.rTrivet * 0.99, 0.0048 * S, 8, lodSeg(28, 16));
    const stitchMesh = makeMesh('camp_trivet_rim_stitch', stitchGeo, matLeather);
    stitchMesh.rotation.x = Math.PI * 0.5;
    stitchMesh.position.set(0, L.trivetH * 0.52, 0);
    animGroup.add(stitchMesh);
    stitchGeo.dispose();

    const inlayGeo = new THREE.TorusGeometry(L.rTrivet * 0.84, 0.0032 * S, 6, lodSeg(24, 14));
    const inlayMesh = makeMesh('camp_trivet_inlay_ring', inlayGeo, matBrass);
    inlayMesh.rotation.x = Math.PI * 0.5;
    inlayMesh.position.set(0, L.trivetH + 0.0012 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const tabAngle = 0.62;
    const tabDist = L.rTrivet + 0.014 * S;
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.009 * S, 0.044 * S, 0.0035 * S, 2, roleProfile.smoothness));
    const tabMesh = markNamedPart(makeMesh('camp_trivet_tab', tabGeo, matLeather));
    tabMesh.position.set(Math.sin(tabAngle) * tabDist, L.trivetH * 0.55, Math.cos(tabAngle) * tabDist);
    tabMesh.rotation.y = tabAngle;
    animGroup.add(tabMesh);
    tabGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.0075 * S, 0.0026 * S, 8, 14);
    const grommet = makeMesh('camp_trivet_grommet', grommetGeo, matBrass);
    grommet.rotation.x = Math.PI * 0.5;
    const gromDist = L.rTrivet + 0.024 * S;
    grommet.position.set(Math.sin(tabAngle) * gromDist, L.trivetH * 0.55 + 0.0032 * S, Math.cos(tabAngle) * gromDist);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const emberStudGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
    const emberStud = makeMesh('camp_trivet_ember_stud', emberStudGeo, matEmberGlow, false);
    const studDist = L.rTrivet + 0.004 * S;
    emberStud.position.set(Math.sin(tabAngle) * studDist, L.trivetH * 0.55 + 0.0045 * S, Math.cos(tabAngle) * studDist);
    animGroup.add(emberStud);
    emberStudGeo.dispose();
  }

  // 6. Optional Hearty Campfire Stew, Chunky Garnishes & Carved Wooden Camp Spoon
  if (L.hasStewAndSpoon) {
    const stewProfile = [
      [0, -0.006 * S],
      [L.rStew, -0.006 * S],
      [L.rStew, 0.002 * S],
      [L.rStew * 0.65, 0.005 * S],
      [0, 0.006 * S]
    ];
    const stewGeo = makeLatheProfile(stewProfile, lodSeg(24, 14), null, 30);
    const stewMesh = markNamedPart(makeMesh('camp_stew_broth', stewGeo, matStew));
    stewMesh.position.set(0, L.stewY, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const shimmerGeo = new THREE.TorusGeometry(L.rStew * 0.42, 0.0028 * S, 6, lodSeg(18, 12));
    const shimmerMesh = makeMesh('camp_stew_warm_shimmer', shimmerGeo, matEmberGlow, false);
    shimmerMesh.rotation.x = Math.PI * 0.5;
    shimmerMesh.position.set(L.rStew * 0.06, L.stewY + 0.0045 * S, L.rStew * 0.04);
    animGroup.add(shimmerMesh);
    shimmerGeo.dispose();

    const potatoConfigs = [
      [1, -0.32, 0.18, 0.019, 11],
      [2, 0.24, -0.26, 0.017, 23],
      [3, -0.06, -0.36, 0.016, 37]
    ];
    for (const [idx, px, pz, rPot, pSeed] of potatoConfigs) {
      const potGeo = makeSmoothBlob(rPot * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.18, scaleY: 0.68, scaleZ: 0.96, seed: pSeed
      });
      const pot = makeMesh(`camp_stew_potato_${idx}`, potGeo, matPotato);
      pot.position.set(px * L.rStew, L.stewY + 0.005 * S, pz * L.rStew);
      pot.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(pot);
      potGeo.dispose();
    }

    const carrotGeo = makeLatheProfile([
      [0, -0.005 * S],
      [0.013 * S, -0.005 * S],
      [0.015 * S, 0],
      [0.013 * S, 0.005 * S],
      [0, 0.005 * S]
    ], 12, null, 35);
    const carrotConfigs = [
      [1, 0.34, 0.22, 0.24],
      [2, -0.36, -0.18, -0.28],
      [3, 0.08, 0.42, 0.19]
    ];
    for (const [idx, cx, cz, tilt] of carrotConfigs) {
      const car = makeMesh(`camp_stew_carrot_${idx}`, carrotGeo, matCarrot);
      car.position.set(cx * L.rStew, L.stewY + 0.006 * S, cz * L.rStew);
      car.rotation.set(tilt, idx * 1.1, tilt * 0.6);
      animGroup.add(car);
    }
    carrotGeo.dispose();

    const herbGeo = makeSmoothBlob(0.011 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.35, scaleY: 0.24, scaleZ: 0.82, seed: 51
    });
    for (const [idx, hx, hz] of [[1, -0.10, 0.08], [2, 0.14, 0.04], [3, -0.02, -0.14]]) {
      const herb = makeMesh(`camp_stew_herb_${idx}`, herbGeo, matHerb);
      herb.position.set(hx * L.rStew, L.stewY + 0.008 * S, hz * L.rStew);
      herb.rotation.set(0.08, idx * 1.6, -0.06);
      animGroup.add(herb);
    }
    herbGeo.dispose();

    const spoonGroup = new THREE.Group();
    spoonGroup.name = 'camp_spoon_assembly';
    spoonGroup.rotation.y = -0.58;
    animGroup.add(spoonGroup);

    const spoonPts = [
      [L.rBowlOuter * 0.14, L.stewY - 0.006 * S, 0],
      [L.rBowlOuter * 0.56, L.stewY + 0.016 * S, 0],
      [L.rBowlOuter * 0.98, L.rimY + 0.014 * S, 0],
      [L.rBowlOuter * 1.44, L.rimY + 0.056 * S, 0]
    ];
    const spoonShaftGeo = makeTaperedTube(spoonPts, [0.0075 * S, 0.007 * S, 0.0082 * S, 0.0105 * S], 14, 8, {
      profile: 'strap', aspect: 0.52, normalHint: [0, 1, 0], capEnds: true
    });
    const spoonShaft = markNamedPart(makeMesh('camp_spoon_handle', spoonShaftGeo, matWood));
    spoonGroup.add(spoonShaft);
    spoonShaftGeo.dispose();

    const spoonScoopGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 1.32, scaleY: 0.36, scaleZ: 0.92, seed: 19
    });
    const spoonScoop = makeMesh('camp_spoon_scoop', spoonScoopGeo, matWood);
    spoonScoop.position.set(L.rBowlOuter * 0.10, L.stewY - 0.008 * S, 0);
    spoonScoop.rotation.z = 0.28;
    spoonGroup.add(spoonScoop);
    spoonScoopGeo.dispose();

    const spoonBeadGeo = new THREE.SphereGeometry(0.0082 * S, 8, 6);
    const spoonBead = makeMesh('camp_spoon_end_bead', spoonBeadGeo, matBrass);
    spoonBead.position.set(L.rBowlOuter * 1.46, L.rimY + 0.058 * S, 0);
    spoonGroup.add(spoonBead);
    spoonBeadGeo.dispose();
  }

  // 7. Standard Hardware Interface Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.stewY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimY + L.rRimTube * 0.75, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBowlOuter * 0.85, L.rimY + 0.01 * S, -L.rBowlOuter * 0.52], [0, -0.58, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_camp_bowl_body',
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