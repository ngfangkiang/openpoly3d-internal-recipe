// Asset: cafe_planter_pot | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi bistro planter pot on walnut stand with olive-ficus shrub, trailing vines, plaque & optional lantern/chalk sign.

export const meta = {
  id: 'cafe_planter_pot',
  name: 'Cafe Planter Pot',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_planter', 'ambient_lighting', 'customizable_colorway'],
  sceneTags: ['cafe', 'planter', 'pot', 'plant', 'retail', 'patio', 'cozy', 'botanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Soil crown center for mounting seasonal botanical toppers or garden stakes',
    tabletop_center: 'Front-rim perch for small cafe table numbers, birds, or clip-on ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_bistro',
      options: ['terracotta_bistro', 'sage_ceramic', 'espresso_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasCafeSignAndLantern: {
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
      label: 'Terracotta Bistro Planter',
      values: { colorway: 'terracotta_bistro', accentColor: '', potWidth: 0.48, hasCafeSignAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Pot',
      values: { colorway: 'sage_ceramic', accentColor: '', potWidth: 0.36, hasCafeSignAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Espresso Patio Pot',
      values: { colorway: 'espresso_slate', accentColor: '', potWidth: 0.64, hasCafeSignAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Patio Lantern',
      values: { colorway: 'terracotta_bistro', accentColor: '#FF9E2C', potWidth: 0.52, hasCafeSignAndLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Sage',
      values: { colorway: 'sage_ceramic', accentColor: '#FFE082', potWidth: 0.56, hasCafeSignAndLantern: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'cafe_bistro_table',
    'cafe_wicker_chair',
    'sidewalk_menu_board',
    'potted_herb_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_bistro', 'sage_ceramic', 'espresso_slate'], 'terracotta_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.36, 0.64, 0.48);
  const hasCafeSignAndLantern = options.hasCafeSignAndLantern !== undefined ? Boolean(options.hasCafeSignAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, potWidth, hasCafeSignAndLantern, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    terracotta_bistro: {
      pot: '#C66B47', saucer: '#9B4F33', wood: '#7E512E', brass: '#D4A24C', iron: '#353C46',
      soil: '#463325', bark: '#6E4B31', leafMain: '#3B7D48', leafTip: '#68AC52', blossom: '#FFF1D6', glow: '#FF9E2C'
    },
    sage_ceramic: {
      pot: '#7FA08B', saucer: '#5C7767', wood: '#B98D5B', brass: '#DFB664', iron: '#3E474F',
      soil: '#423328', bark: '#77563A', leafMain: '#2F6F49', leafTip: '#5FA663', blossom: '#F9D8D6', glow: '#FFE082'
    },
    espresso_slate: {
      pot: '#474B54', saucer: '#31353D', wood: '#643E24', brass: '#CFA052', iron: '#272C33',
      soil: '#3D2E23', bark: '#5F412C', leafMain: '#346E42', leafTip: '#65A34E', blossom: '#F6E7CB', glow: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_bistro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPotRim = potWidth * 0.5 * S;
  const rPotBelly = rPotRim * 0.96;
  const rPotBot = rPotRim * 0.68;
  const rSaucer = rPotBot * 1.18;
  const standH = 0.13 * S;
  const saucerH = 0.042 * S;
  const potH = 0.44 * S;
  const potBaseY = standH + saucerH * 0.42;
  const potTopY = potBaseY + potH;
  const soilY = potTopY - 0.045 * S;
  const trunkH = 0.42 * S;
  const canopyBaseY = soilY + trunkH * 0.72;
  const L = strictLayout({
    S, rPotRim, rPotBelly, rPotBot, rSaucer,
    standH, saucerH, potH, potBaseY, potTopY, soilY, trunkH, canopyBaseY,
    hasCafeSignAndLantern
  });

  const matPot = makeMat('mat_planter_pot', 'primary_surface', {
    color: pal.pot, roughness: 0.44, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.36,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSaucer = makeMat('mat_planter_saucer', 'stone_mineral', {
    color: pal.saucer, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_planter_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_planter_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matBark = makeMat('mat_planter_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.80, metalness: 0.0, microKind: 'bark'
  });
  const matLeafMain = makeMat('mat_planter_leaf_main', 'organic_skin', {
    color: pal.leafMain, roughness: 0.54, metalness: 0.02
  });
  const matLeafTip = makeMat('mat_planter_leaf_tip', 'organic_skin', {
    color: pal.leafTip, roughness: 0.48, metalness: 0.02
  });
  const matBlossom = makeMat('mat_planter_blossom', 'cloth_accent', {
    color: pal.blossom, roughness: 0.42, metalness: 0.02
  });
  const matGlass = makeMat('mat_planter_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_planter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_bistro;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_pot) matByName.mat_planter_pot.color.set(p.pot);
    if (matByName.mat_planter_saucer) matByName.mat_planter_saucer.color.set(p.saucer);
    if (matByName.mat_planter_wood) matByName.mat_planter_wood.color.set(p.wood);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_iron) matByName.mat_planter_iron.color.set(p.iron);
    if (matByName.mat_planter_leaf_main) matByName.mat_planter_leaf_main.color.set(p.leafMain);
    if (matByName.mat_planter_leaf_tip) matByName.mat_planter_leaf_tip.color.set(p.leafTip);
    if (matByName.mat_planter_blossom) matByName.mat_planter_blossom.color.set(p.blossom);
    if (matByName.mat_planter_glow) {
      matByName.mat_planter_glow.color.set(g);
      setDayEmissive(matByName.mat_planter_glow, g, 0.20);
      setNightEmissive(matByName.mat_planter_glow, g, 1.65);
    }
  });

  // 1. Mid-century wooden stand with crossed stretchers and brass ferrules
  const legSpread = L.rPotBot * 0.96;
  const legGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.019 * S, 0.03 * S], [0.024 * S, L.standH + 0.055 * S], [0, L.standH + 0.055 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.0165 * S, 0], [0.0205 * S, 0.038 * S], [0, 0.038 * S]
  ], 10);

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const lx = Math.cos(ang) * legSpread;
    const lz = Math.sin(ang) * legSpread;
    const leg = markNamedPart(makeMesh(`stand_leg_${i + 1}`, legGeo, matWood));
    leg.position.set(lx, 0, lz);
    const ferrule = makeMesh(`stand_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(lx, 0, lz);
    animGroup.add(leg, ferrule);
  }
  legGeo.dispose();
  ferruleGeo.dispose();

  const barY = L.standH * 0.78;
  makeStrutBetween('stand_crossbar_a', [-legSpread * 0.707, barY, -legSpread * 0.707], [legSpread * 0.707, barY, legSpread * 0.707], 0.016 * S, matWood, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('stand_crossbar_b', [legSpread * 0.707, barY, -legSpread * 0.707], [-legSpread * 0.707, barY, legSpread * 0.707], 0.016 * S, matWood, { parent: animGroup, embed: 0.016 * S });

  const standHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.045 * S, 0.032 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
  ], 12));
  const standHub = makeMesh('stand_center_hub', standHubGeo, matBrass);
  standHub.position.set(0, barY - 0.020 * S, 0);
  animGroup.add(standHub);
  standHubGeo.dispose();

  // 2. Ceramic drip saucer & hero sculpted planter vessel
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.86, 0],
    [L.rSaucer, L.saucerH * 0.78],
    [L.rSaucer * 0.98, L.saucerH],
    [L.rSaucer * 0.90, L.saucerH],
    [L.rSaucer * 0.84, L.saucerH * 0.36],
    [0, L.saucerH * 0.36]
  ], 20);
  const saucerMesh = markNamedPart(makeMesh('planter_saucer', saucerGeo, matSaucer));
  saucerMesh.position.set(0, L.standH - 0.006 * S, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot * 0.94, 0],
    [L.rPotBot, 0.025 * S],
    [L.rPotBelly * 0.92, L.potH * 0.28],
    [L.rPotBelly, L.potH * 0.56],
    [L.rPotBelly * 0.97, L.potH * 0.78],
    [L.rPotRim * 0.93, L.potH * 0.84],
    [L.rPotRim * 1.03, L.potH * 0.89],
    [L.rPotRim * 1.04, L.potH * 0.97],
    [L.rPotRim * 0.99, L.potH],
    [L.rPotRim * 0.87, L.potH],
    [L.rPotRim * 0.84, L.potH * 0.85],
    [0, L.potH * 0.85]
  ], 24);
  const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  // Twin brass belly hoops + 6 radial rivets for 360-degree polish
  const hoopUpGeo = new THREE.TorusGeometry(L.rPotBelly * 0.975, 0.0095 * S, 8, 24);
  const hoopLowGeo = new THREE.TorusGeometry(L.rPotBelly * 0.915, 0.0085 * S, 8, 24);
  const hoopUp = markNamedPart(makeMesh('planter_hoop_upper', hoopUpGeo, matBrass));
  hoopUp.rotation.x = Math.PI * 0.5;
  hoopUp.position.set(0, L.potBaseY + L.potH * 0.76, 0);
  const hoopLow = makeMesh('planter_hoop_lower', hoopLowGeo, matBrass);
  hoopLow.rotation.x = Math.PI * 0.5;
  hoopLow.position.set(0, L.potBaseY + L.potH * 0.26, 0);
  animGroup.add(hoopUp, hoopLow);
  hoopUpGeo.dispose();
  hoopLowGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rBand = L.rPotBelly * 0.982;
    const riv = makeMesh(`planter_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(a) * rBand, L.potBaseY + L.potH * 0.76, Math.sin(a) * rBand);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // Front cafe brass plaque (+Z) + rear craft medallion (-Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.072 * S, 0.022 * S, 0.008 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('planter_front_plaque', plaqueGeo, matBrass));
  plaqueFrame.position.set(0, L.potBaseY + L.potH * 0.54, L.rPotBelly + 0.004 * S);
  animGroup.add(plaqueFrame);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB664';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#DFB664';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BOTANICA', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('planter_plaque_art', plaqueFrame, matPlaqueDecal, [0.132 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.012 * S, 2, 2.4));
  const rearMedallion = makeMesh('planter_rear_medallion', rearMedallionGeo, matBrass);
  rearMedallion.position.set(0, L.potBaseY + L.potH * 0.54, -(L.rPotBelly + 0.002 * S));
  rearMedallion.rotation.z = Math.PI * 0.25;
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // 3. Organic soil crown & river pebbles (top-down polish)
  const soilGeo = makeSmoothBlob(L.rPotRim * 0.86, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleCoords = [
    [-0.08, 0.07, 0.030], [0.09, 0.06, 0.026], [-0.04, -0.09, 0.032],
    [0.07, -0.07, 0.024], [0.01, 0.11, 0.022], [-0.11, -0.02, 0.025]
  ];
  for (const [idx, [px, pz, pr]] of pebbleCoords.entries()) {
    const pGeo = makeSmoothBlob(pr * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 30 + idx
    });
    const pebble = makeMesh(`planter_pebble_${idx + 1}`, pGeo, idx % 2 === 0 ? matSaucer : matIron);
    pebble.position.set(px * S * (L.rPotRim / (0.24 * S)), L.soilY + 0.034 * S, pz * S * (L.rPotRim / (0.24 * S)));
    pebble.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
    animGroup.add(pebble);
    pGeo.dispose();
  }

  // 4. Sculpted gnarled olive-ficus trunk, branches, foliage puffs & trailing vines
  const mainTrunkGeo = makeTaperedTube([
    [0, L.soilY - 0.03 * S, 0],
    [0.018 * S, L.soilY + L.trunkH * 0.34, 0.012 * S],
    [-0.016 * S, L.soilY + L.trunkH * 0.72, -0.010 * S],
    [0.010 * S, L.soilY + L.trunkH * 1.06, 0.008 * S]
  ], [0.034 * S, 0.026 * S, 0.020 * S, 0.012 * S], 12, 8);
  const mainTrunk = markNamedPart(makeMesh('plant_trunk_main', mainTrunkGeo, matBark));
  animGroup.add(mainTrunk);
  mainTrunkGeo.dispose();

  const branchSpecs = [
    [[0.006 * S, L.soilY + L.trunkH * 0.48, 0.006 * S], [0.095 * S, L.soilY + L.trunkH * 0.76, 0.065 * S], [0.155 * S, L.soilY + L.trunkH * 0.96, 0.095 * S]],
    [[-0.008 * S, L.soilY + L.trunkH * 0.56, -0.006 * S], [-0.105 * S, L.soilY + L.trunkH * 0.84, 0.045 * S], [-0.150 * S, L.soilY + L.trunkH * 1.05, 0.070 * S]],
    [[-0.004 * S, L.soilY + L.trunkH * 0.62, -0.008 * S], [0.035 * S, L.soilY + L.trunkH * 0.90, -0.105 * S], [0.060 * S, L.soilY + L.trunkH * 1.12, -0.145 * S]],
    [[0.004 * S, L.soilY + L.trunkH * 0.74, 0.002 * S], [-0.055 * S, L.soilY + L.trunkH * 1.02, -0.075 * S], [-0.085 * S, L.soilY + L.trunkH * 1.22, -0.095 * S]]
  ];
  for (const [bIdx, pts] of branchSpecs.entries()) {
    const bGeo = makeTaperedTube(pts, [0.018 * S, 0.013 * S, 0.008 * S], 8, 7);
    const bMesh = makeMesh(`plant_branch_${bIdx + 1}`, bGeo, matBark);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const canopyClusters = [
    [0.01, 0.24, 0.01, 0.165, 1.12, 0.86, 1.08, false],
    [0.14, 0.12, 0.09, 0.135, 1.10, 0.82, 1.02, false],
    [-0.14, 0.16, 0.06, 0.140, 1.08, 0.88, 1.05, false],
    [0.06, 0.18, -0.13, 0.138, 1.12, 0.86, 1.04, false],
    [-0.09, 0.22, -0.09, 0.128, 1.05, 0.90, 1.02, true],
    [0.03, 0.34, 0.03, 0.118, 1.06, 0.88, 1.06, true],
    [0.12, 0.25, -0.03, 0.105, 1.04, 0.85, 1.04, true],
    [-0.05, 0.08, 0.13, 0.112, 1.15, 0.78, 0.98, false]
  ];
  for (const [cIdx, [cx, cy, cz, cr, sx, sy, sz, isTip]] of canopyClusters.entries()) {
    const cGeo = makeSmoothBlob(cr * S, {
      wSeg: 12, hSeg: 9, amp: 0.11, freq: 3.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 60 + cIdx
    });
    const puff = markNamedPart(makeMesh(`plant_canopy_${cIdx + 1}`, cGeo, isTip ? matLeafTip : matLeafMain));
    puff.position.set(cx * S, L.canopyBaseY + cy * S, cz * S);
    puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(puff);
    cGeo.dispose();
  }

  // Dainty asymmetric blossoms tucked into foliage
  const blossomPts = [
    [0.15, 0.20, 0.13], [-0.14, 0.25, 0.11], [0.05, 0.38, 0.09],
    [0.09, 0.26, -0.15], [-0.08, 0.14, 0.18], [-0.11, 0.28, -0.11]
  ];
  const blossomGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 4.0, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1, seed: 91 });
  for (const [fIdx, [fx, fy, fz]] of blossomPts.entries()) {
    const flower = makeMesh(`plant_blossom_${fIdx + 1}`, blossomGeo, matBlossom);
    flower.position.set(fx * S, L.canopyBaseY + fy * S, fz * S);
    flower.rotation.set(0.3 * fIdx, 0.9 * fIdx, 0.2 * fIdx);
    animGroup.add(flower);
  }
  blossomGeo.dispose();

  // Cascading trailing ivy vines draping over pot lip (front-left & rear-right)
  const vineDefs = [
    {
      pts: [
        [-L.rPotRim * 0.42, L.soilY + 0.02 * S, L.rPotRim * 0.45],
        [-L.rPotRim * 0.76, L.potTopY + 0.025 * S, L.rPotRim * 0.74],
        [-L.rPotRim * 0.84, L.potTopY - 0.08 * S, L.rPotRim * 0.78],
        [-L.rPotRim * 0.78, L.potTopY - 0.20 * S, L.rPotRim * 0.74]
      ],
      leafMat: matLeafTip
    },
    {
      pts: [
        [L.rPotRim * 0.40, L.soilY + 0.02 * S, -L.rPotRim * 0.46],
        [L.rPotRim * 0.74, L.potTopY + 0.022 * S, -L.rPotRim * 0.74],
        [L.rPotRim * 0.82, L.potTopY - 0.09 * S, -L.rPotRim * 0.76],
        [L.rPotRim * 0.76, L.potTopY - 0.18 * S, -L.rPotRim * 0.70]
      ],
      leafMat: matLeafMain
    }
  ];
  const vineLeafGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.3, scaleY: 0.42, scaleZ: 0.95, seed: 44 });
  for (const [vIdx, vDef] of vineDefs.entries()) {
    const vGeo = makeTaperedTube(vDef.pts, [0.009 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6);
    const vMesh = makeMesh(`plant_trailing_vine_${vIdx + 1}`, vGeo, matLeafMain);
    animGroup.add(vMesh);
    vGeo.dispose();

    for (let li = 1; li < vDef.pts.length; li++) {
      const p = vDef.pts[li];
      const vl = makeMesh(`plant_vine_leaf_${vIdx + 1}_${li}`, vineLeafGeo, vDef.leafMat);
      vl.position.set(p[0], p[1] - 0.006 * S, p[2]);
      vl.rotation.set(0.35, vIdx * 2.4 + li * 0.7, 0.25);
      animGroup.add(vl);
    }
  }
  vineLeafGeo.dispose();

  // 5. Optional Structure: Wrought-iron cafe lantern shepherd hook + tilted chalkboard stake
  if (L.hasCafeSignAndLantern) {
    const hookX = -L.rPotRim * 0.56;
    const hookZ = -L.rPotRim * 0.16;
    const hookTopY = L.canopyBaseY + 0.46 * S;
    const lanternDropX = hookX - 0.16 * S;
    const lanternDropY = hookTopY - 0.055 * S;

    const hookGeo = makeTaperedTube([
      [hookX, L.soilY - 0.04 * S, hookZ],
      [hookX - 0.015 * S, L.canopyBaseY + 0.18 * S, hookZ],
      [hookX - 0.035 * S, hookTopY - 0.04 * S, hookZ],
      [hookX - 0.105 * S, hookTopY + 0.025 * S, hookZ],
      [lanternDropX, lanternDropY, hookZ]
    ], [0.010 * S, 0.009 * S, 0.008 * S, 0.0075 * S, 0.0065 * S], 16, 7);
    const hookMesh = markNamedPart(makeMesh('cafe_lantern_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = lanternDropY - 0.042 * S;
    makeStrutBetween('cafe_lantern_chain', [lanternDropX, lanternDropY + 0.006 * S, hookZ], [lanternDropX, lanternTopY, hookZ], 0.005 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

    const capGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.044 * S, 0.024 * S], [0.018 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('cafe_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lanternDropX, lanternTopY - 0.034 * S, hookZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const lanternBotY = lanternTopY - 0.125 * S;
    const baseCapGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.046 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const lanternBase = makeMesh('cafe_lantern_base', baseCapGeo, matBrass);
    lanternBase.position.set(lanternDropX, lanternBotY, hookZ);
    animGroup.add(lanternBase);
    baseCapGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.045 * S, 0.036 * S], [0.044 * S, 0.068 * S], [0.032 * S, 0.082 * S], [0, 0.082 * S]
    ], 14);
    const lanternGlass = makeMesh('cafe_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternDropX, lanternBotY + 0.014 * S, hookZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const bulbMesh = makeMesh('cafe_lantern_bulb', new THREE.SphereGeometry(0.021 * S, 10, 8), matGlow, false);
    bulbMesh.position.set(lanternDropX, lanternBotY + 0.056 * S, hookZ);
    animGroup.add(bulbMesh);

    for (let ci = 0; ci < 3; ci++) {
      const ca = (ci / 3) * Math.PI * 2;
      const rCage = 0.046 * S;
      const cx = lanternDropX + Math.cos(ca) * rCage;
      const cz = hookZ + Math.sin(ca) * rCage;
      makeStrutBetween(`cafe_lantern_rib_${ci + 1}`, [cx, lanternBotY + 0.012 * S, cz], [cx, lanternTopY - 0.028 * S, cz], 0.004 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }

    // Tilted chalkboard cafe sign on front-right soil
    const signX = L.rPotRim * 0.46;
    const signZ = L.rPotRim * 0.42;
    const signTopY = L.potTopY + 0.165 * S;
    makeStrutBetween('cafe_sign_stake', [signX, L.soilY - 0.03 * S, signZ], [signX + 0.012 * S, signTopY, signZ + 0.010 * S], 0.008 * S, matWood, { parent: animGroup, embed: 0.012 * S });

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.112 * S, 0.018 * S, 0.007 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('cafe_chalk_sign', signFrameGeo, matWood));
    signBoard.position.set(signX + 0.014 * S, signTopY + 0.040 * S, signZ + 0.012 * S);
    signBoard.rotation.set(-0.08, 0.34, -0.05);
    animGroup.add(signBoard);
    signFrameGeo.dispose();

    const matChalkDecal = makeCanvasDecal('mat_cafe_chalk_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#24292E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH', w * 0.5, h * 0.36, w - 36);
      ctx2d.fillStyle = '#FFD180';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('BREW', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 192, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('cafe_chalk_art', signBoard, matChalkDecal, [0.132 * S, 0.090 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: signBoard
    });
  }

  addSocket('top_stack', animGroup, [0, L.soilY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, L.potTopY, L.rPotRim * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([saucerMesh, potMesh], {
    name: 'col_planter_pot',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_planter_full',
    type: 'box',
    parentNode: animGroup,
    layer: 'foliage'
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