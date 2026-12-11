// Asset: camping_bug_coil | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized camping mosquito/bug repellent coil burner with enamel ash dish,
// spiral coil, glowing ember tip, optional wire safety cage, and smoke plume.

export const meta = {
  id: 'camping_bug_coil',
  name: 'Camping Bug Coil Burner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source_ambient', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bug_coil', 'mosquito_coil', 'incense', 'summer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_smoke: 'Anchored at glowing coil ember tip for rising repellent smoke or ember particle FX',
    top_stack: 'Top center of burner crown or open dish for stacking small camp tokens or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'terracotta_camp', 'copper_lantern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dishRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.11,
      max: 0.17,
      step: 0.01
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSmokePlume: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Camp Bug Coil',
      values: { colorway: 'classic_emerald', accentColor: '', dishRadius: 0.14, hasSafetyCage: true, hasSmokePlume: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Open Dish',
      values: { colorway: 'terracotta_camp', accentColor: '', dishRadius: 0.11, hasSafetyCage: false, hasSmokePlume: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Copper Burner',
      values: { colorway: 'copper_lantern', accentColor: '', dishRadius: 0.17, hasSafetyCage: true, hasSmokePlume: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Ember Glow',
      values: { colorway: 'classic_emerald', accentColor: '#FF5A1F', dishRadius: 0.15, hasSafetyCage: true, hasSmokePlume: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Patio Coil',
      values: { colorway: 'terracotta_camp', accentColor: '#FF9E2C', dishRadius: 0.16, hasSafetyCage: false, hasSmokePlume: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'enamel_camp_mug',
    'folding_camp_stool',
    'camp_matchbox_tin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'terracotta_camp', 'copper_lantern'], 'classic_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dishRadius = clamp(options.dishRadius, 0.11, 0.17, 0.14);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const hasSmokePlume = options.hasSmokePlume !== undefined ? Boolean(options.hasSmokePlume) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dishRadius, hasSafetyCage, hasSmokePlume, nightMode, scale: scaleVal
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
    classic_emerald: {
      coil: '#2E6F40',
      dish: '#D9E2DF',
      metal: '#C8A252',
      iron: '#3E4652',
      wood: '#9C6B3F',
      ash: '#B7BDC4',
      ember: '#FF6A1A',
      smoke: '#E8EFF5'
    },
    terracotta_camp: {
      coil: '#3B7A4A',
      dish: '#B85D3B',
      metal: '#D4A24C',
      iron: '#453B34',
      wood: '#7A4E2A',
      ash: '#C2BBB3',
      ember: '#FF8A24',
      smoke: '#F2ECE4'
    },
    copper_lantern: {
      coil: '#4A5D38',
      dish: '#4C5852',
      metal: '#D27D46',
      iron: '#2F363C',
      wood: '#6E4726',
      ash: '#AEB5BC',
      ember: '#FF521B',
      smoke: '#DCE6EE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rDishOuter = dishRadius * S;
  const rDishInner = rDishOuter * 0.86;
  const rBase = rDishOuter * 0.68;
  const footH = 0.014 * S;
  const dishWallH = 0.036 * S;
  const dishFloorY = footH + 0.011 * S;
  const dishRimY = footH + dishWallH;
  const standH = 0.038 * S;
  const rStandBase = 0.024 * S;
  const rStandTop = 0.0085 * S;
  const coilY = dishFloorY + standH - 0.004 * S;
  const rSpiralStart = rStandTop * 0.52;
  const rSpiralEnd = rDishInner * 0.82;
  const rCoilTube = Math.min(0.0064 * S, (rSpiralEnd - rSpiralStart) * 0.068);
  const cageTopY = dishRimY + rDishOuter * 0.56;
  const L = strictLayout({
    S,
    rDishOuter,
    rDishInner,
    rBase,
    footH,
    dishWallH,
    dishFloorY,
    dishRimY,
    standH,
    rStandBase,
    rStandTop,
    coilY,
    rSpiralStart,
    rSpiralEnd,
    rCoilTube,
    cageTopY
  });

  const matCoil = makeMat('mat_coil_body', 'primary_surface', {
    color: pal.coil,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.42
  });
  const matDish = makeMat('mat_coil_dish', 'secondary_trim', {
    color: pal.dish,
    roughness: 0.42,
    metalness: 0.16,
    hdrMetalness: 0.32,
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_coil_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_coil_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_coil_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matAsh = makeMat('mat_coil_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_coil_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.24,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 2.15 : 0.48,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matSmoke = makeMat('mat_coil_smoke', 'glass_clear', {
    color: pal.smoke,
    roughness: 0.90,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.42 : 0.54,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_coil_body) matByName.mat_coil_body.color.set(p.coil);
    if (matByName.mat_coil_dish) matByName.mat_coil_dish.color.set(p.dish);
    if (matByName.mat_coil_metal) matByName.mat_coil_metal.color.set(p.metal);
    if (matByName.mat_coil_iron) matByName.mat_coil_iron.color.set(p.iron);
    if (matByName.mat_coil_wood) matByName.mat_coil_wood.color.set(p.wood);
    if (matByName.mat_coil_ash) matByName.mat_coil_ash.color.set(p.ash);
    if (matByName.mat_coil_smoke) {
      matByName.mat_coil_smoke.color.set(p.smoke);
      matByName.mat_coil_smoke.opacity = applied.nightMode ? 0.42 : 0.54;
    }
    if (matByName.mat_coil_ember) {
      matByName.mat_coil_ember.color.set(eHex);
      setDayEmissive(matByName.mat_coil_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_coil_ember, eHex, 2.15);
    }
  });

  // 1. Primary Enamel Ash Dish (watertight double-walled lathe profile)
  const dishProfile = [
    [0, L.footH],
    [L.rBase * 0.92, L.footH],
    [L.rBase, L.footH + 0.005 * S],
    [L.rDishOuter * 0.93, L.footH + L.dishWallH * 0.52],
    [L.rDishOuter, L.dishRimY - 0.003 * S],
    [L.rDishOuter + 0.004 * S, L.dishRimY + 0.002 * S],
    [L.rDishOuter - 0.003 * S, L.dishRimY + 0.007 * S],
    [L.rDishInner + 0.004 * S, L.dishRimY + 0.002 * S],
    [L.rDishInner, L.dishFloorY + 0.012 * S],
    [L.rBase * 0.82, L.dishFloorY],
    [0, L.dishFloorY]
  ];
  const dishGeo = makeLatheProfile(dishProfile, lodSeg(28, 16));
  const dishMesh = markNamedPart(makeMesh('ash_dish', dishGeo, matDish));
  animGroup.add(dishMesh);
  dishGeo.dispose();

  // Three chunky rubber/iron dish feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.015 * S, L.footH * 0.45],
    [0.013 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const fMesh = makeMesh(`dish_foot_${i + 1}`, footGeo, matIron);
    fMesh.position.set(Math.cos(ang) * L.rBase * 0.78, 0, Math.sin(ang) * L.rBase * 0.78);
    animGroup.add(fMesh);
  }
  footGeo.dispose();

  // 2. Center Metal Coil Stand, Fins & Prong
  const standProfile = [
    [0, L.dishFloorY - 0.004 * S],
    [L.rStandBase, L.dishFloorY - 0.004 * S],
    [L.rStandBase * 0.92, L.dishFloorY + 0.006 * S],
    [L.rStandTop * 1.45, L.dishFloorY + L.standH * 0.58],
    [L.rStandTop, L.dishFloorY + L.standH],
    [0, L.dishFloorY + L.standH]
  ];
  const standGeo = bakeConvexEdgeHighlight(makeLatheProfile(standProfile, lodSeg(16, 10)));
  const standMesh = markNamedPart(makeMesh('coil_stand_base', standGeo, matMetal));
  animGroup.add(standMesh);
  standGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0055 * S, 0.022 * S, 0.010 * S, 0.0018 * S, 1, roleProfile.smoothness));
  const prongMesh = markNamedPart(makeMesh('coil_stand_prong', prongGeo, matMetal));
  prongMesh.position.set(0, L.dishFloorY + L.standH + 0.005 * S, 0);
  animGroup.add(prongMesh);
  prongGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.rStandBase * 1.35, 0], [L.rStandBase * 0.45, L.standH * 0.65], [0, L.standH * 0.78]],
    0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`coil_stand_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.dishFloorY - 0.002 * S, 0);
    fin.rotation.y = (i * Math.PI * 2) / 3;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Hero Spiral Bug Coil (Archimedean spiral anchored on center prong)
  const spiralTurns = 3.25;
  const spiralSamples = lodSeg(68, 38);
  const coilPts = [];
  const coilRadii = [];
  for (let i = 0; i <= spiralSamples; i++) {
    const t = i / spiralSamples;
    const theta = t * spiralTurns * Math.PI * 2 + 0.45;
    const r = L.rSpiralStart + (L.rSpiralEnd - L.rSpiralStart) * t;
    const microWave = Math.sin(t * Math.PI * 6) * 0.0008 * S;
    coilPts.push([Math.cos(theta) * r, L.coilY + microWave, Math.sin(theta) * r]);
    const tipTaper = t > 0.94 ? 1.0 - (t - 0.94) * 2.2 : 1.0;
    coilRadii.push(L.rCoilTube * Math.max(0.76, tipTaper));
  }
  const coilGeo = makeTaperedTube(coilPts, coilRadii, spiralSamples, lodSeg(8, 6), {
    profile: 'rect',
    squareness: 0.72,
    aspect: 1.28,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('bug_coil_spiral', coilGeo, matCoil));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 4. Glowing Ember Tip & Ash Collar (core_pivot)
  const emberPos = coilPts[coilPts.length - 1];
  const prevPos = coilPts[coilPts.length - 2];
  const tangentX = emberPos[0] - prevPos[0];
  const tangentZ = emberPos[2] - prevPos[2];
  const tangentLen = Math.hypot(tangentX, tangentZ) || 1;
  const dirX = tangentX / tangentLen;
  const dirZ = tangentZ / tangentLen;

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, emberPos, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const emberGeo = makeSmoothBlob(L.rCoilTube * 1.18, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 1.05, scaleZ: 1.15, seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('ember_tip_core', emberGeo, matEmber, false));
  emberMesh.position.set(dirX * L.rCoilTube * 0.35, 0, dirZ * L.rCoilTube * 0.35);
  corePivot.add(emberMesh);
  emberGeo.dispose();

  const ashTipGeo = makeSmoothBlob(L.rCoilTube * 0.92, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.0, scaleX: 1.2, scaleY: 0.88, scaleZ: 1.2, seed: 23
  });
  const ashTipMesh = makeMesh('ash_tip_collar', ashTipGeo, matAsh);
  ashTipMesh.position.set(dirX * L.rCoilTube * 1.15, -0.001 * S, dirZ * L.rCoilTube * 1.15);
  corePivot.add(ashTipMesh);
  ashTipGeo.dispose();

  // 5. Ash Dust Mound & Fallen Ash Flakes inside dish
  const ashMoundGeo = makeSmoothBlob(L.rDishInner * 0.56, {
    wSeg: 14, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.0, scaleY: 0.14, scaleZ: 0.94, seed: 11
  });
  const ashMound = markNamedPart(makeMesh('ash_mound', ashMoundGeo, matAsh));
  ashMound.position.set(0.012 * S, L.dishFloorY + 0.002 * S, 0.008 * S);
  animGroup.add(ashMound);
  ashMoundGeo.dispose();

  const flakeGeo = makeSmoothBlob(0.0085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.6, scaleX: 1.8, scaleY: 0.38, scaleZ: 0.85, seed: 31
  });
  const flakeSpots = [
    [L.rDishInner * 0.45, L.rDishInner * 0.32, 0.4],
    [-L.rDishInner * 0.38, L.rDishInner * 0.42, -0.8],
    [L.rDishInner * 0.52, -L.rDishInner * 0.28, 1.3]
  ];
  for (let i = 0; i < flakeSpots.length; i++) {
    const [fx, fz, frot] = flakeSpots[i];
    const flake = makeMesh(`ash_flake_${i + 1}`, flakeGeo, matAsh);
    flake.position.set(fx, L.dishFloorY + 0.003 * S, fz);
    flake.rotation.set((rand() - 0.5) * 0.08, frot, (rand() - 0.5) * 0.08);
    animGroup.add(flake);
  }
  flakeGeo.dispose();

  // 6. Asymmetric Side Carrying Handle with Wooden Grip (-X side)
  const handlePts = [
    [-L.rDishOuter + 0.004 * S, L.dishRimY - 0.012 * S, -0.026 * S],
    [-L.rDishOuter - 0.036 * S, L.dishRimY + 0.004 * S, -0.022 * S],
    [-L.rDishOuter - 0.044 * S, L.dishRimY + 0.008 * S, 0],
    [-L.rDishOuter - 0.036 * S, L.dishRimY + 0.004 * S, 0.022 * S],
    [-L.rDishOuter + 0.004 * S, L.dishRimY - 0.012 * S, 0.026 * S]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, 0.0042 * S, lodSeg(18, 10), 8, { capEnds: true });
  const handleBar = markNamedPart(makeMesh('carry_handle_bar', handleBarGeo, matIron));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.021 * S],
    [0.0075 * S, -0.021 * S],
    [0.0102 * S, -0.012 * S],
    [0.0108 * S, 0],
    [0.0102 * S, 0.012 * S],
    [0.0075 * S, 0.021 * S],
    [0, 0.021 * S]
  ], lodSeg(14, 8));
  const gripMesh = markNamedPart(makeMesh('carry_handle_grip', gripGeo, matWood));
  gripMesh.rotation.x = Math.PI / 2;
  gripMesh.position.set(-L.rDishOuter - 0.043 * S, L.dishRimY + 0.008 * S, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.0082 * S, -0.004 * S],
    [0.0082 * S, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(12, 8));
  for (const [fIdx, sz] of [[1, -1], [2, 1]]) {
    const ferr = makeMesh(`carry_handle_ferrule_${fIdx}`, ferruleGeo, matMetal);
    ferr.rotation.x = Math.PI / 2;
    ferr.position.set(-L.rDishOuter - 0.042 * S, L.dishRimY + 0.007 * S, sz * 0.021 * S);
    animGroup.add(ferr);
  }
  ferruleGeo.dispose();

  // 7. Front Brass Name Plaque + Brand Decal (+Z) & Rim Rivets
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('dish_brand_plaque', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, L.footH + L.dishWallH * 0.56, L.rDishOuter - 0.001 * S);
  plaqueMesh.rotation.x = -0.22;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_coil_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.strokeStyle = '#6BCB77';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let a = 0; a < Math.PI * 4.2; a += 0.25) {
      const rr = 3 + a * 1.9;
      const px = 48 + Math.cos(a) * rr;
      const py = h * 0.5 + Math.sin(a) * rr;
      if (a === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP COIL', 90, h * 0.52, w - 104);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('dish_brand_decal', plaqueMesh, matBrandDecal, [0.054 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  const rivetPositions = [
    [-0.024 * S, L.footH + L.dishWallH * 0.56, L.rDishOuter + 0.0035 * S],
    [0.024 * S, L.footH + L.dishWallH * 0.56, L.rDishOuter + 0.0035 * S],
    [-L.rDishOuter + 0.001 * S, L.dishRimY - 0.012 * S, -0.026 * S],
    [-L.rDishOuter + 0.001 * S, L.dishRimY - 0.012 * S, 0.026 * S]
  ];
  for (let i = 0; i < rivetPositions.length; i++) {
    const rMesh = makeMesh(`dish_rivet_${i + 1}`, rivetGeo, matMetal);
    rMesh.position.set(rivetPositions[i][0], rivetPositions[i][1], rivetPositions[i][2]);
    animGroup.add(rMesh);
  }
  rivetGeo.dispose();

  // 8. Optional Protective Wire Safety Cage (structure knob)
  if (hasSafetyCage) {
    const rCageRing = L.rDishOuter - 0.004 * S;
    const ringGeo = new THREE.TorusGeometry(rCageRing, 0.0042 * S, 8, lodSeg(28, 16));
    const ringMesh = markNamedPart(makeMesh('cage_rim_ring', ringGeo, matMetal));
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0, L.dishRimY + 0.008 * S, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const archPts = [
        [ca * rCageRing, L.dishRimY + 0.006 * S, sa * rCageRing],
        [ca * rCageRing * 0.88, L.dishRimY + (L.cageTopY - L.dishRimY) * 0.52, sa * rCageRing * 0.88],
        [ca * rCageRing * 0.50, L.dishRimY + (L.cageTopY - L.dishRimY) * 0.90, sa * rCageRing * 0.50],
        [ca * 0.010 * S, L.cageTopY, sa * 0.010 * S]
      ];
      const archGeo = makeTaperedTube(archPts, 0.0038 * S, lodSeg(14, 8), 8, { capEnds: true });
      const archMesh = makeMesh(`cage_arch_${i + 1}`, archGeo, matMetal);
      animGroup.add(archMesh);
      archGeo.dispose();

      const clasp = makeMesh(`cage_clasp_${i + 1}`, claspGeo, matIron);
      clasp.position.set(ca * (L.rDishOuter - 0.002 * S), L.dishRimY + 0.003 * S, sa * (L.rDishOuter - 0.002 * S));
      clasp.rotation.y = -ang;
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.cageTopY - 0.008 * S],
      [0.017 * S, L.cageTopY - 0.008 * S],
      [0.019 * S, L.cageTopY],
      [0.012 * S, L.cageTopY + 0.010 * S],
      [0, L.cageTopY + 0.012 * S]
    ], lodSeg(16, 10)));
    const crownCap = markNamedPart(makeMesh('cage_crown_cap', crownCapGeo, matMetal));
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0036 * S, 8, lodSeg(16, 10));
    const crownRing = markNamedPart(makeMesh('cage_crown_ring', crownRingGeo, matMetal));
    crownRing.position.set(0, L.cageTopY + 0.024 * S, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();
  }

  // 9. Optional Curling Smoke Plume (structure knob)
  if (hasSmokePlume) {
    const smokeH = (hasSafetyCage ? 0.145 : 0.115) * S;
    const smokePts = [
      [0, 0.002 * S, 0],
      [0.010 * S, smokeH * 0.24, -0.006 * S],
      [-0.012 * S, smokeH * 0.54, 0.008 * S],
      [0.014 * S, smokeH * 0.80, -0.005 * S],
      [-0.004 * S, smokeH, 0.004 * S]
    ];
    const smokeRadii = [0.0028 * S, 0.0052 * S, 0.0078 * S, 0.0105 * S, 0.0055 * S];
    const smokeGeo = makeTaperedTube(smokePts, smokeRadii, lodSeg(22, 12), 8, {
      capEnds: true,
      vfxFadeEnds: true
    });
    const smokeWisp = markNamedPart(makeMesh('smoke_wisp_main', smokeGeo, matSmoke, false));
    smokeWisp.userData.allowFloat = true;
    corePivot.add(smokeWisp);
    smokeGeo.dispose();

    const puffGeo1 = makeSmoothBlob(0.0125 * S, {
      wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.6, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05, seed: 41
    });
    const puff1 = makeMesh('smoke_puff_1', puffGeo1, matSmoke, false);
    puff1.position.set(-0.008 * S, smokeH * 1.10, 0.005 * S);
    puff1.userData.allowFloat = true;
    corePivot.add(puff1);
    puffGeo1.dispose();

    const puffGeo2 = makeSmoothBlob(0.0095 * S, {
      wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.0, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1, seed: 53
    });
    const puff2 = makeMesh('smoke_puff_2', puffGeo2, matSmoke, false);
    puff2.position.set(0.010 * S, smokeH * 1.28, -0.004 * S);
    puff2.userData.allowFloat = true;
    corePivot.add(puff2);
    puffGeo2.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('vfx_smoke', corePivot, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasSafetyCage ? L.cageTopY + 0.042 * S : L.dishRimY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bug_coil_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}