// Asset: winnowing_basket | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional woven bamboo winnowing basket (nyiru/tampi) with rattan lashings, optional grain mound, carved scoop, and bamboo stand.

export const meta = {
  id: 'winnowing_basket',
  name: 'Woven Winnowing Basket',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'resource_container', 'customizable_colorway'],
  sceneTags: ['winnowing', 'basket', 'bamboo', 'rattan', 'rice', 'grain', 'harvest', 'crafting', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the woven basket dish for grain mounds, herbs, or harvested produce',
    top_stack: 'Top rim center for stacking a second basket or small harvest props',
    slot_1: 'Rear hanging loop for mounting on a wall peg or tying a small charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_bamboo',
      options: ['golden_bamboo', 'aged_rattan', 'indigo_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.98,
      step: 0.04
    },
    hasGrainAndScoop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBambooStand: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Golden Harvest Basket',
      values: { colorway: 'golden_bamboo', accentColor: '', basketDiameter: 0.76, hasGrainAndScoop: true, hasBambooStand: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Sifter',
      values: { colorway: 'aged_rattan', accentColor: '', basketDiameter: 0.56, hasGrainAndScoop: false, hasBambooStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Market Winnowing Tray',
      values: { colorway: 'golden_bamboo', accentColor: '#C93B4B', basketDiameter: 0.96, hasGrainAndScoop: true, hasBambooStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Harvest Lamp Basket',
      values: { colorway: 'indigo_artisan', accentColor: '#FF9E2C', basketDiameter: 0.78, hasGrainAndScoop: true, hasBambooStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Raised Empty Artisan Tray',
      values: { colorway: 'indigo_artisan', accentColor: '#2F6FD6', basketDiameter: 0.84, hasGrainAndScoop: false, hasBambooStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_rice_steamer',
    'woven_harvest_creel',
    'wooden_grain_mortar',
    'bundled_paddy_sheaf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_bamboo', 'aged_rattan', 'indigo_artisan'], 'golden_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketDiameter = clamp(options.basketDiameter, 0.56, 0.98, 0.76);
  const hasGrainAndScoop = options.hasGrainAndScoop !== undefined ? Boolean(options.hasGrainAndScoop) : true;
  const hasBambooStand = options.hasBambooStand !== undefined ? Boolean(options.hasBambooStand) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketDiameter, hasGrainAndScoop, hasBambooStand, nightMode, scale: scaleVal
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
    golden_bamboo:  { weave: '#CFA361', rim: '#A9783D', lashing: '#6A4322', cloth: '#C93B4B', grain: '#F1D48A', scoop: '#7D4E2A', brass: '#D4A24C', glow: '#FF9E2C' },
    aged_rattan:    { weave: '#A88255', rim: '#7E5A34', lashing: '#4F341D', cloth: '#3B8C5A', grain: '#E6C67C', scoop: '#5E3B21', brass: '#C49445', glow: '#FF9E2C' },
    indigo_artisan: { weave: '#C8A56E', rim: '#8C6239', lashing: '#3E3630', cloth: '#2F5FA8', grain: '#F4DCA0', scoop: '#694326', brass: '#D9AE54', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBasket = basketDiameter * 0.5 * S;
  const ovalZ = 1.08;
  const dishH = clamp(basketDiameter * 0.145, 0.085, 0.145, 0.11) * S;
  const wallT = 0.018 * S;
  const rInnerMat = rBasket * 0.62;
  const rRimHoop = 0.017 * S;
  const standH = hasBambooStand ? 0.15 * S : 0;
  const baseY = standH;
  const rimTopY = baseY + dishH;
  const innerFloorY = baseY + wallT;

  const L = strictLayout({
    S, rBasket, ovalZ, dishH, wallT, rInnerMat, rRimHoop,
    standH, baseY, rimTopY, innerFloorY, hasGrainAndScoop, hasBambooStand
  });

  const matWeave = makeMat('mat_basket_weave', 'wood_natural', {
    color: pal.weave, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.75,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_bamboo_rim', 'primary_surface', {
    color: pal.rim, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.55
  });
  const matLashing = makeMat('mat_rattan_binding', 'secondary_trim', {
    color: pal.lashing, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matCloth = makeMat('mat_cloth_accent', 'cloth_accent', {
    color: clothHex, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matGrain = makeMat('mat_grain_rice', 'organic_skin', {
    color: pal.grain, roughness: 0.62, metalness: 0.02
  });
  const matScoop = makeMat('mat_wood_scoop', 'wood_natural', {
    color: pal.scoop, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.5
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCharmGlow = makeMat('mat_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_weave) matByName.mat_basket_weave.color.set(p.weave);
    if (matByName.mat_bamboo_rim) matByName.mat_bamboo_rim.color.set(p.rim);
    if (matByName.mat_rattan_binding) matByName.mat_rattan_binding.color.set(p.lashing);
    if (matByName.mat_cloth_accent) matByName.mat_cloth_accent.color.set(cHex);
    if (matByName.mat_grain_rice) matByName.mat_grain_rice.color.set(p.grain);
    if (matByName.mat_wood_scoop) matByName.mat_wood_scoop.color.set(p.scoop);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_charm_glow) {
      matByName.mat_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_charm_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_charm_glow, gHex, 1.35);
    }
  });

  const dishSeg = lodSeg(30, 18);
  const dishProfile = [
    [0, 0],
    [L.rBasket * 0.42, 0.002 * S],
    [L.rBasket * 0.72, L.dishH * 0.22],
    [L.rBasket * 0.93, L.dishH * 0.66],
    [L.rBasket, L.dishH * 0.96],
    [L.rBasket * 0.98, L.dishH],
    [L.rBasket * 0.93, L.dishH * 0.92],
    [L.rBasket * 0.85, L.dishH * 0.56],
    [L.rBasket * 0.64, L.dishH * 0.24],
    [L.rBasket * 0.36, L.wallT],
    [0, L.wallT]
  ];
  const dishGeo = makeLatheProfile(dishProfile, dishSeg, [1.0, 1.0, L.ovalZ], 38);
  const dishMesh = markNamedPart(makeMesh('basket_dish', dishGeo, matWeave));
  dishMesh.position.set(0, L.baseY, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const innerMatGeo = makeLatheProfile(
    [[0, 0], [L.rInnerMat, 0], [L.rInnerMat, 0.008 * S], [0, 0.008 * S]],
    lodSeg(24, 16), [1.0, 1.0, L.ovalZ], 35
  );
  const innerMatMesh = markNamedPart(makeMesh('basket_inner_mat', innerMatGeo, matWeave));
  innerMatMesh.position.set(0, L.innerFloorY - 0.002 * S, 0);
  animGroup.add(innerMatMesh);
  innerMatGeo.dispose();

  const matWeaveDecal = makeCanvasDecal('mat_weave_pattern_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#C89B58';
    ctx2d.fillRect(0, 0, w, h);
    const step = 28;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const alt = ((Math.floor(x / step) + Math.floor(y / step)) % 2) === 0;
        ctx2d.fillStyle = alt ? '#DFB876' : '#A9783E';
        ctx2d.fillRect(x + 2, y + 2, step - 4, step - 4);
        ctx2d.strokeStyle = '#7C5427';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
    ctx2d.strokeStyle = '#6E4722';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8B5C2E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { size: 512, roughness: 0.78, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('basket_weave_decal', innerMatMesh, matWeaveDecal, [L.rInnerMat * 1.76, L.rInnerMat * 1.76 * L.ovalZ], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rimPts = [];
  const lowerPts = [];
  const ringSeg = lodSeg(32, 20);
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    rimPts.push([L.rBasket * 0.985 * ca, L.rimTopY, L.rBasket * 0.985 * L.ovalZ * sa]);
    lowerPts.push([L.rBasket * 0.955 * ca, L.baseY + L.dishH * 0.68, L.rBasket * 0.955 * L.ovalZ * sa]);
  }
  const rimHoopGeo = makeTaperedTube(rimPts, L.rRimHoop, ringSeg, lodSeg(10, 8), { closed: true, profile: 'round' });
  const rimHoopMesh = markNamedPart(makeMesh('rim_outer_hoop', rimHoopGeo, matRim));
  animGroup.add(rimHoopMesh);
  rimHoopGeo.dispose();

  const lowerBandGeo = makeTaperedTube(lowerPts, 0.011 * S, ringSeg, lodSeg(8, 6), { closed: true, profile: 'round' });
  const lowerBandMesh = markNamedPart(makeMesh('rim_lower_band', lowerBandGeo, matRim));
  animGroup.add(lowerBandMesh);
  lowerBandGeo.dispose();

  const lashingGeo = new THREE.TorusGeometry(L.rRimHoop * 1.18, 0.0065 * S, 6, 12);
  const lashCount = 12;
  for (let i = 0; i < lashCount; i++) {
    const a = (i / lashCount) * Math.PI * 2;
    const rx = L.rBasket * 0.985;
    const rz = rx * L.ovalZ;
    const px = rx * Math.cos(a);
    const pz = rz * Math.sin(a);
    const tx = -rx * Math.sin(a);
    const tz = rz * Math.cos(a);
    const lash = makeMesh(`rim_lashing_${i + 1}`, lashingGeo, matLashing);
    lash.position.set(px, L.rimTopY, pz);
    lash.rotation.y = Math.atan2(tx, tz);
    animGroup.add(lash);
  }
  lashingGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const cardinalAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
  for (const [idx, a] of cardinalAngles.entries()) {
    const rx = L.rBasket * 0.985;
    const rz = rx * L.ovalZ;
    const px = rx * Math.cos(a);
    const pz = rz * Math.sin(a);
    const outX = Math.cos(a);
    const outZ = Math.sin(a);
    const plate = makeMesh(`rim_plate_${idx + 1}`, plateGeo, matLashing);
    plate.position.set(px, L.rimTopY - 0.004 * S, pz);
    plate.rotation.y = Math.atan2(outX, outZ);
    animGroup.add(plate);

    const rivet = makeMesh(`rim_rivet_${idx + 1}`, rivetGeo, matBrass);
    rivet.position.set(px + outX * 0.020 * S, L.rimTopY - 0.002 * S, pz + outZ * 0.020 * S);
    animGroup.add(rivet);
  }
  plateGeo.dispose();
  rivetGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI;
    const ribPts = [];
    for (let k = -4; k <= 4; k++) {
      const f = k / 4;
      const af = Math.abs(f);
      const rad = L.rBasket * 0.84 * f;
      const yCurve = af < 0.48 ? 0.002 * S : L.dishH * (0.04 + 0.44 * Math.pow((af - 0.48) / 0.52, 1.5));
      ribPts.push([rad * Math.cos(a), L.baseY + yCurve + 0.002 * S, rad * L.ovalZ * Math.sin(a)]);
    }
    const ribGeo = makeTaperedTube(ribPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0] });
    const rib = makeMesh(`under_rib_${i + 1}`, ribGeo, matRim);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const hubGeo = makeLatheProfile(
    [[0, 0], [0.075 * S, 0], [0.068 * S, 0.014 * S], [0, 0.016 * S]],
    lodSeg(14, 10), null, 35
  );
  const hubMesh = markNamedPart(makeMesh('base_hub_medallion', hubGeo, matLashing));
  hubMesh.position.set(0, L.baseY - 0.004 * S, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const rearRimZ = -L.rBasket * 0.985 * L.ovalZ;
  const loopPts = [
    [-0.024 * S, L.rimTopY - 0.004 * S, rearRimZ + 0.008 * S],
    [-0.036 * S, L.rimTopY + 0.008 * S, rearRimZ - 0.036 * S],
    [0, L.rimTopY + 0.016 * S, rearRimZ - 0.058 * S],
    [0.036 * S, L.rimTopY + 0.008 * S, rearRimZ - 0.036 * S],
    [0.024 * S, L.rimTopY - 0.004 * S, rearRimZ + 0.008 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0085 * S, 12, 8, { profile: 'round' });
  const loopMesh = markNamedPart(makeMesh('hanging_loop', loopGeo, matLashing));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  const clothAng = Math.PI * 0.22;
  const clothRx = L.rBasket * 0.985;
  const clothRz = clothRx * L.ovalZ;
  const clothX = clothRx * Math.cos(clothAng);
  const clothZ = clothRz * Math.sin(clothAng);
  const clothOutX = Math.cos(clothAng);
  const clothOutZ = Math.sin(clothAng);

  const clothWrapGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.3);
  const clothWrap = markNamedPart(makeMesh('cloth_tie_wrap', clothWrapGeo, matCloth));
  clothWrap.position.set(clothX, L.rimTopY - 0.004 * S, clothZ);
  clothWrap.rotation.y = Math.atan2(clothOutX, clothOutZ);
  animGroup.add(clothWrap);
  clothWrapGeo.dispose();

  const clothTailGeo = makeRoundedBox(0.064 * S, 0.062 * S, 0.016 * S, 0.006 * S, 2, 2.2, 1.18);
  const clothTail = makeMesh('cloth_tie_tail', clothTailGeo, matCloth);
  clothTail.position.set(clothX + clothOutX * 0.026 * S, L.rimTopY - 0.036 * S, clothZ + clothOutZ * 0.026 * S);
  clothTail.rotation.set(0.18, Math.atan2(clothOutX, clothOutZ), -0.14);
  animGroup.add(clothTail);
  clothTailGeo.dispose();

  const charmX = clothX + clothOutX * 0.034 * S;
  const charmZ = clothZ + clothOutZ * 0.034 * S;
  const charmRing = makeMesh('harvest_charm_ring', new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12), matBrass);
  charmRing.position.set(charmX, L.rimTopY - 0.020 * S, charmZ);
  charmRing.rotation.y = Math.atan2(clothOutX, clothOutZ);
  animGroup.add(charmRing);

  const charmCapGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.012 * S], [0, 0.014 * S]], 10);
  const charmCap = makeMesh('harvest_charm_cap', charmCapGeo, matBrass);
  charmCap.position.set(charmX, L.rimTopY - 0.034 * S, charmZ);
  animGroup.add(charmCap);
  charmCapGeo.dispose();

  const charmBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const charmBead = markNamedPart(makeMesh('harvest_charm_bead', charmBeadGeo, matCharmGlow, false));
  charmBead.position.set(charmX, L.rimTopY - 0.048 * S, charmZ);
  animGroup.add(charmBead);
  charmBeadGeo.dispose();

  if (L.hasGrainAndScoop) {
    const moundGeo = makeSmoothBlob(L.rBasket * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.1, scaleX: 1.04, scaleY: 0.30, scaleZ: 0.92, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('grain_mound_main', moundGeo, matGrain));
    moundMesh.position.set(-L.rBasket * 0.14, L.innerFloorY + 0.018 * S, -L.rBasket * 0.10);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const sideMoundGeo = makeSmoothBlob(L.rBasket * 0.24, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.4, scaleX: 1.12, scaleY: 0.26, scaleZ: 0.88, seed: 23
    });
    const sideMoundMesh = makeMesh('grain_mound_side', sideMoundGeo, matGrain);
    sideMoundMesh.position.set(L.rBasket * 0.14, L.innerFloorY + 0.013 * S, -L.rBasket * 0.20);
    animGroup.add(sideMoundMesh);
    sideMoundGeo.dispose();

    const grainTuftGeo = makeSmoothBlob(0.028 * S, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.5, scaleX: 1.5, scaleY: 0.48, scaleZ: 0.72, seed: 31
    });
    const tuftSpots = [
      [-0.36, -0.24], [-0.42, 0.10], [0.02, -0.40], [-0.14, 0.26]
    ];
    for (const [idx, [fx, fz]] of tuftSpots.entries()) {
      const tuft = makeMesh(`grain_tuft_${idx + 1}`, grainTuftGeo, matGrain);
      tuft.position.set(L.rBasket * fx, L.innerFloorY + 0.010 * S, L.rBasket * fz);
      tuft.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(tuft);
    }
    grainTuftGeo.dispose();

    const scoopBowlGeo = makeRoundedBox(0.115 * S, 0.044 * S, 0.145 * S, 0.016 * S, 2, 2.3, 1.12);
    const scoopBowl = markNamedPart(makeMesh('scoop_bowl', scoopBowlGeo, matScoop));
    const scoopBaseX = L.rBasket * 0.24;
    const scoopBaseY = L.innerFloorY + 0.028 * S;
    const scoopBaseZ = L.rBasket * 0.18;
    scoopBowl.position.set(scoopBaseX, scoopBaseY, scoopBaseZ);
    scoopBowl.rotation.set(-0.18, -0.58, 0.08);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const handlePts = [
      [scoopBaseX + 0.032 * S, scoopBaseY + 0.008 * S, scoopBaseZ + 0.052 * S],
      [scoopBaseX + 0.072 * S, scoopBaseY + 0.030 * S, scoopBaseZ + 0.116 * S],
      [scoopBaseX + 0.112 * S, scoopBaseY + 0.054 * S, scoopBaseZ + 0.178 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.015 * S, 0.013 * S, 0.016 * S], 8, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh('scoop_handle', handleGeo, matScoop));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const ferruleMesh = makeMesh('scoop_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(scoopBaseX + 0.042 * S, scoopBaseY + 0.014 * S, scoopBaseZ + 0.068 * S);
    ferruleMesh.rotation.set(Math.PI * 0.42, 0, -0.52);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();
  }

  if (L.hasBambooStand) {
    const rStand = L.rBasket * 0.62;
    const standRingPts = [];
    const standSeg = lodSeg(24, 16);
    for (let i = 0; i < standSeg; i++) {
      const a = (i / standSeg) * Math.PI * 2;
      standRingPts.push([rStand * Math.cos(a), L.standH + 0.004 * S, rStand * L.ovalZ * Math.sin(a)]);
    }
    const standRingGeo = makeTaperedTube(standRingPts, 0.016 * S, standSeg, 8, { closed: true, profile: 'round' });
    const standRingMesh = markNamedPart(makeMesh('stand_ring', standRingGeo, matRim));
    animGroup.add(standRingMesh);
    standRingGeo.dispose();

    const footPadGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.014 * S], [0, 0.016 * S]], 10);
    const wrapGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legBottoms = [];
    for (const [idx, a] of legAngles.entries()) {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const topX = rStand * ca;
      const topZ = rStand * L.ovalZ * sa;
      const botX = rStand * 1.18 * ca;
      const botZ = rStand * 1.18 * L.ovalZ * sa;
      legBottoms.push([botX, botZ]);

      makeStrutBetween(
        `stand_leg_${idx + 1}`,
        [botX, 0.008 * S, botZ],
        [topX, L.standH + 0.012 * S, topZ],
        [0.016 * S, 0.015 * S],
        matRim,
        { embedA: 0.004 * S, embedB: 0.010 * S, radialSeg: 8, parent: animGroup }
      );

      const footPad = makeMesh(`stand_foot_${idx + 1}`, footPadGeo, matLashing);
      footPad.position.set(botX, 0, botZ);
      animGroup.add(footPad);

      const wrap = makeMesh(`stand_joint_wrap_${idx + 1}`, wrapGeo, matLashing);
      wrap.position.set(topX, L.standH - 0.004 * S, topZ);
      wrap.rotation.x = Math.PI * 0.5;
      animGroup.add(wrap);
    }
    footPadGeo.dispose();
    wrapGeo.dispose();

    const midY1 = L.standH * 0.44;
    const midY2 = L.standH * 0.44 + 0.016 * S;
    makeStrutBetween(
      'stand_cross_1',
      [legBottoms[0][0] * 0.90, midY1, legBottoms[0][1] * 0.90],
      [legBottoms[2][0] * 0.90, midY1, legBottoms[2][1] * 0.90],
      0.012 * S, matRim,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'stand_cross_2',
      [legBottoms[1][0] * 0.90, midY2, legBottoms[1][1] * 0.90],
      [legBottoms[3][0] * 0.90, midY2, legBottoms[3][1] * 0.90],
      0.012 * S, matRim,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + L.rRimHoop, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.rimTopY + 0.012 * S, rearRimZ - 0.048 * S], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_winnowing_basket',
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