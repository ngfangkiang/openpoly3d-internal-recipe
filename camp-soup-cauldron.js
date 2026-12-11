// Asset: camp_soup_cauldron | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan cast-iron soup cauldron over stone firepit with A-frame timber rack, hinged domed lid, bubbling stew, and camp props.

export const meta = {
  id: 'camp_soup_cauldron',
  name: 'Camp Soup Cauldron',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cooking_station', 'openable_lid', 'light_source', 'customizable_colorway'],
  sceneTags: ['camp', 'cauldron', 'soup', 'campfire', 'cooking', 'outdoor', 'cozy', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of simmering soup basin for ladles, ingredients, or steam VFX',
    top_stack: 'Top handle of cauldron lid for small stacked camping utensils',
    slot_1: 'Ground spot beside fire ring for placing a camp mug or extra bowl'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearty_stew',
      options: ['hearty_stew', 'forest_herb', 'spiced_pumpkin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.40,
      step: 0.02
    },
    hasTripodFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hearty Campfire Stew',
      values: { colorway: 'hearty_stew', accentColor: '', cauldronRadius: 0.34, hasTripodFrame: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Kettle',
      values: { colorway: 'forest_herb', accentColor: '', cauldronRadius: 0.28, hasTripodFrame: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Harvest Feast Pot',
      values: { colorway: 'spiced_pumpkin', accentColor: '', cauldronRadius: 0.40, hasTripodFrame: true, openAmount: 0.55, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Hearth Simmer',
      values: { colorway: 'hearty_stew', accentColor: '#FF9E2C', cauldronRadius: 0.34, hasTripodFrame: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low Firepit Herb Cauldron',
      values: { colorway: 'forest_herb', accentColor: '#56A846', cauldronRadius: 0.38, hasTripodFrame: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_camp_stool',
    'camp_brass_lantern',
    'stacked_firewood_rack',
    'canvas_scout_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearty_stew', 'forest_herb', 'spiced_pumpkin'], 'hearty_stew');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.28, 0.40, 0.34);
  const hasTripodFrame = options.hasTripodFrame !== undefined ? Boolean(options.hasTripodFrame) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasTripodFrame, openAmount, nightMode, scale: scaleVal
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
    hearty_stew:    { iron: '#3A414A', brass: '#D4A24C', timber: '#7E522E', wood: '#A47144', stone: '#767E8A', soup: '#C86428', veggie: '#E8852E', herb: '#4F9A48', fire: '#FF9E2C', ember: '#E84A1F' },
    forest_herb:    { iron: '#363E44', brass: '#C8A355', timber: '#6B492C', wood: '#966A3E', stone: '#6D777E', soup: '#5D8E42', veggie: '#E5C66B', herb: '#3A7D44', fire: '#FF8C24', ember: '#D94B26' },
    spiced_pumpkin: { iron: '#413B44', brass: '#E0AD46', timber: '#86532D', wood: '#B07846', stone: '#7D7A82', soup: '#E27D24', veggie: '#F2C14E', herb: '#5A9E4B', fire: '#FFA733', ember: '#F05023' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearty_stew;
  const fireHex = resolveHex(accentColor, pal.fire);

  const S = scaleVal;
  const rCauldron = cauldronRadius * S;
  const rRim = rCauldron * 0.92;
  const cauldronH = rCauldron * 1.16;
  const ashH = 0.055 * S;
  const cauldronBotY = hasTripodFrame ? 0.25 * S : 0.16 * S;
  const rimY = cauldronBotY + cauldronH;
  const soupY = rimY - 0.055 * S;
  const rStoneRing = Math.max(rCauldron * 1.50, 0.48 * S);
  const stoneCount = 10;
  const rackHalfW = rStoneRing + 0.16 * S;
  const rackFootZ = 0.44 * S;
  const ridgeY = rimY + rCauldron * 2.35;
  const rPole = 0.036 * S;
  const lidH = rCauldron * 0.34;
  const lidHingeZ = -rRim * 0.96;
  const rBowl = 0.125 * S;
  const crateW = 0.26 * S;
  const crateH = 0.18 * S;
  const crateD = 0.20 * S;

  const L = strictLayout({
    S, rCauldron, rRim, cauldronH, ashH, cauldronBotY, rimY, soupY,
    rStoneRing, stoneCount, rackHalfW, rackFootZ, ridgeY, rPole,
    lidH, lidHingeZ, rBowl, crateW, crateH, crateD,
    hasTripodFrame
  });

  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTimber = makeMat('mat_rack_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_lashing_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matStone = makeMat('mat_firepit_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_firepit_ash', 'stone_mineral', {
    color: '#3F4248', roughness: 0.92, metalness: 0.0
  });
  const matSoup = makeMat('mat_stew_broth', 'organic_skin', {
    color: pal.soup, roughness: 0.14, metalness: 0.06,
    emissive: pal.soup, emissiveIntensity: nightMode ? 0.26 : 0.06,
    dayEmissive: pal.soup, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.soup, nightEmissiveIntensity: 0.26
  });
  const matVeggie = makeMat('mat_stew_veggie', 'secondary_trim', {
    color: pal.veggie, roughness: 0.42, metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.50, metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'secondary_trim', {
    color: '#F3DFB4', roughness: 0.48, metalness: 0.02
  });
  const matFire = makeMat('mat_campfire_flame', 'emissive_core', {
    color: fireHex, roughness: 0.18, metalness: 0.04,
    emissive: fireHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: fireHex, dayEmissiveIntensity: 0.45,
    nightEmissive: fireHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_campfire_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.62, metalness: 0.02,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.25 : 0.28,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearty_stew;
    const fHex = rHex(applied.accentColor, p.fire);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_rack_timber) matByName.mat_rack_timber.color.set(p.timber);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_firepit_stone) matByName.mat_firepit_stone.color.set(p.stone);
    if (matByName.mat_stew_veggie) matByName.mat_stew_veggie.color.set(p.veggie);
    if (matByName.mat_stew_herb) matByName.mat_stew_herb.color.set(p.herb);
    if (matByName.mat_stew_broth) {
      matByName.mat_stew_broth.color.set(p.soup);
      setDayEmissive(matByName.mat_stew_broth, p.soup, 0.06);
      setNightEmissive(matByName.mat_stew_broth, p.soup, 0.26);
    }
    if (matByName.mat_campfire_flame) {
      matByName.mat_campfire_flame.color.set(fHex);
      setDayEmissive(matByName.mat_campfire_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_campfire_flame, fHex, 1.55);
    }
    if (matByName.mat_campfire_ember) {
      matByName.mat_campfire_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_campfire_ember, p.ember, 0.28);
      setNightEmissive(matByName.mat_campfire_ember, p.ember, 1.25);
    }
  });

  // 1. Firepit Ash Bed, Stone Ring, Crossed Firewood & Glowing Embers
  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rStoneRing * 1.02, 0],
    [L.rStoneRing * 0.95, L.ashH * 0.55],
    [L.rStoneRing * 0.55, L.ashH],
    [0, L.ashH * 1.08]
  ], lodSeg(18, 12));
  const ashMesh = markNamedPart(makeMesh('firepit_ash_bed', ashGeo, matAsh));
  animGroup.add(ashMesh);
  ashGeo.dispose();

  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
    const rStone = (0.095 + rand() * 0.028) * S;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.02, seed: 21 + i * 7
    })));
    const stone = makeMesh(`firepit_stone_${i + 1}`, stoneGeo, matStone);
    const radialDist = L.rStoneRing + (rand() - 0.5) * 0.025 * S;
    stone.position.set(Math.cos(ang) * radialDist, rStone * 0.62, Math.sin(ang) * radialDist);
    stone.rotation.set((rand() - 0.5) * 0.10, -ang + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.10);
    animGroup.add(stone);
    stoneGeo.dispose();
  }

  const fireLogGeo = makeRoundedBox(0.38 * S, 0.068 * S, 0.072 * S, 0.024 * S, 2, 2.2);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI + 0.35;
    const logMesh = makeMesh(`firepit_log_${i + 1}`, fireLogGeo, matTimber);
    logMesh.position.set(Math.cos(ang) * 0.04 * S, L.ashH + 0.026 * S + (i % 2) * 0.028 * S, Math.sin(ang) * 0.04 * S);
    logMesh.rotation.set((i % 2 === 0 ? 0.12 : -0.10), ang, (i % 2 === 0 ? 0.08 : -0.08));
    animGroup.add(logMesh);
  }
  fireLogGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.rCauldron * 0.42, {
    wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.40, scaleZ: 1.12, seed: 44
  });
  const emberMound = markNamedPart(makeMesh('campfire_ember_bed', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, L.ashH + 0.03 * S, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const flameSpecs = [
    { x: 0, z: 0, r: 0.068 * S, h: 0.17 * S, tiltX: 0.05, tiltZ: -0.04 },
    { x: 0.065 * S, z: 0.045 * S, r: 0.048 * S, h: 0.13 * S, tiltX: -0.12, tiltZ: 0.14 },
    { x: -0.06 * S, z: 0.04 * S, r: 0.046 * S, h: 0.125 * S, tiltX: -0.10, tiltZ: -0.16 },
    { x: 0.015 * S, z: -0.065 * S, r: 0.050 * S, h: 0.135 * S, tiltX: 0.15, tiltZ: 0.06 }
  ];
  flameSpecs.forEach((f, idx) => {
    const fGeo = makeLatheProfile([
      [0, 0],
      [f.r * 0.95, f.h * 0.18],
      [f.r * 0.80, f.h * 0.48],
      [f.r * 0.35, f.h * 0.80],
      [0, f.h]
    ], lodSeg(10, 8));
    const fMesh = makeMesh(`campfire_flame_${idx + 1}`, fGeo, matFire, false);
    fMesh.position.set(f.x, L.ashH + 0.032 * S, f.z);
    fMesh.rotation.set(f.tiltX, idx * 1.1, f.tiltZ);
    animGroup.add(fMesh);
    fGeo.dispose();
  });

  // 2. Hero Hollow Cast-Iron Cauldron, Belly Band, Rivets, Lugs & Forged Feet
  const wallT = 0.028 * S;
  const cauldronGeo = makeLatheProfile([
    [0, L.cauldronBotY],
    [L.rCauldron * 0.56, L.cauldronBotY + 0.018 * S],
    [L.rCauldron * 0.88, L.cauldronBotY + L.cauldronH * 0.18],
    [L.rCauldron * 1.00, L.cauldronBotY + L.cauldronH * 0.46],
    [L.rCauldron * 0.92, L.cauldronBotY + L.cauldronH * 0.74],
    [L.rRim * 0.93, L.cauldronBotY + L.cauldronH * 0.88],
    [L.rRim * 1.02, L.rimY - 0.018 * S],
    [L.rRim * 1.00, L.rimY],
    [L.rRim * 0.91, L.rimY],
    [L.rRim * 0.86, L.rimY - 0.032 * S],
    [L.rCauldron - wallT, L.soupY - 0.035 * S],
    [0, L.soupY - 0.045 * S]
  ], lodSeg(26, 18));
  const cauldronMesh = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
  animGroup.add(cauldronMesh);
  cauldronGeo.dispose();

  const bandY = L.cauldronBotY + L.cauldronH * 0.50;
  const bellyBandGeo = makeLatheProfile([
    [L.rCauldron * 0.985, bandY - 0.024 * S],
    [L.rCauldron * 1.028, bandY - 0.020 * S],
    [L.rCauldron * 1.028, bandY + 0.020 * S],
    [L.rCauldron * 0.985, bandY + 0.024 * S]
  ], lodSeg(24, 16));
  const bellyBand = makeMesh('cauldron_belly_band', bellyBandGeo, matBrass);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * (L.rCauldron * 1.028), bandY, Math.sin(a) * (L.rCauldron * 1.028));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const lugRingGeo = new THREE.TorusGeometry(0.042 * S, 0.013 * S, 8, 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lugBase = makeMesh(`cauldron_lug_base_${sideTag}`, makeRoundedBox(0.048 * S, 0.056 * S, 0.056 * S, 0.012 * S, 1, 2.4), matIron);
    lugBase.position.set(sx * (L.rRim * 0.99), L.rimY - 0.042 * S, 0);
    animGroup.add(lugBase);

    const lugRing = makeMesh(`cauldron_lug_ring_${sideTag}`, lugRingGeo, matBrass);
    lugRing.rotation.y = Math.PI / 2;
    lugRing.position.set(sx * (L.rRim * 1.05), L.rimY - 0.012 * S, 0);
    animGroup.add(lugRing);
  }
  lugRingGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const footTop = [Math.cos(a) * L.rCauldron * 0.54, L.cauldronBotY + 0.03 * S, Math.sin(a) * L.rCauldron * 0.54];
    const footBotY = L.hasTripodFrame ? L.cauldronBotY - 0.075 * S : 0.01 * S;
    const footBot = [Math.cos(a) * L.rCauldron * 0.68, footBotY, Math.sin(a) * L.rCauldron * 0.68];
    makeStrutBetween(`cauldron_foot_${i + 1}`, footTop, footBot, [0.026 * S, 0.019 * S], matIron, {
      embedA: 0.02 * S, embedB: 0.005 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 3. Simmering Soup Surface & Chunky Floating Ingredients
  const rSoup = L.rRim * 0.87;
  const soupGeo = makeLatheProfile([
    [0, L.soupY - 0.02 * S],
    [rSoup, L.soupY - 0.02 * S],
    [rSoup, L.soupY],
    [rSoup * 0.55, L.soupY + 0.008 * S],
    [0, L.soupY + 0.004 * S]
  ], lodSeg(22, 16));
  const soupMesh = markNamedPart(makeMesh('cauldron_soup_surface', soupGeo, matSoup, false));
  animGroup.add(soupMesh);
  soupGeo.dispose();

  const carrotGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.009 * S], [0.028 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const carrotPos = [
    [-0.09 * S, 0.08 * S, 0.14],
    [0.11 * S, -0.05 * S, -0.18],
    [-0.02 * S, -0.12 * S, 0.10]
  ];
  carrotPos.forEach(([cx, cz, tilt], i) => {
    const c = makeMesh(`soup_carrot_${i + 1}`, carrotGeo, matVeggie, false);
    c.position.set(cx, L.soupY - 0.002 * S, cz);
    c.rotation.set(tilt, i * 1.2, -tilt * 0.7);
    animGroup.add(c);
  });
  carrotGeo.dispose();

  const potatoGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.15, scaleY: 0.75, scaleZ: 0.95, seed: 73 });
  for (const [idx, px, pz] of [[1, 0.07 * S, 0.09 * S], [2, -0.11 * S, -0.04 * S], [3, 0.02 * S, 0.02 * S]]) {
    const pot = makeMesh(`soup_potato_${idx}`, potatoGeo, matPotato, false);
    pot.position.set(px, L.soupY - 0.003 * S, pz);
    pot.rotation.set(0.12 * idx, 0.8 * idx, -0.1 * idx);
    animGroup.add(pot);
  }
  potatoGeo.dispose();

  const herbGeo = makeRoundedBox(0.042 * S, 0.009 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (const [idx, hx, hz, ry] of [[1, -0.04 * S, 0.11 * S, 0.5], [2, 0.10 * S, 0.03 * S, 1.9], [3, -0.08 * S, -0.10 * S, -0.8]]) {
    const hMesh = makeMesh(`soup_herb_${idx}`, herbGeo, matHerb, false);
    hMesh.position.set(hx, L.soupY + 0.004 * S, hz);
    hMesh.rotation.set(0.08, ry, -0.06);
    animGroup.add(hMesh);
  }
  herbGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (const [idx, bx, bz, sc] of [[1, 0.04 * S, -0.03 * S, 1.1], [2, -0.06 * S, 0.02 * S, 0.85], [3, 0.01 * S, 0.10 * S, 0.95], [4, 0.09 * S, -0.09 * S, 0.75]]) {
    const bub = makeMesh(`soup_bubble_${idx}`, bubbleGeo, matSoup, false);
    bub.position.set(bx, L.soupY + 0.002 * S, bz);
    bub.scale.setScalar(sc);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 4. Hinged Domed Cast-Iron Lid (Zeroed Rest Pose + Full Sweep Clearance)
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', makeRoundedBox(0.085 * S, 0.038 * S, 0.042 * S, 0.010 * S, 1, 2.4), matBrass);
  hingeKnuckle.position.set(0, L.rimY - 0.006 * S, L.lidHingeZ - 0.012 * S);
  animGroup.add(hingeKnuckle);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rRim * 0.86, 0.006 * S],
    [L.rRim * 0.98, 0],
    [L.rRim * 1.03, 0.016 * S],
    [L.rRim * 0.94, L.lidH * 0.36],
    [L.rRim * 0.62, L.lidH * 0.78],
    [L.rRim * 0.28, L.lidH * 0.96],
    [0, L.lidH]
  ], lodSeg(24, 16));
  const lidMesh = markNamedPart(makeMesh('cauldron_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimRing = makeMesh('lid_rim_band', new THREE.TorusGeometry(L.rRim * 0.66, 0.011 * S, 8, lodSeg(22, 14)), matBrass);
  lidTrimRing.rotation.x = Math.PI / 2;
  lidTrimRing.position.set(0, L.lidH * 0.72, -L.lidHingeZ);
  lidOffset.add(lidTrimRing);

  const lidHandlePts = [
    [-0.068 * S, L.lidH * 0.92, -L.lidHingeZ],
    [-0.062 * S, L.lidH + 0.056 * S, -L.lidHingeZ],
    [0, L.lidH + 0.072 * S, -L.lidHingeZ],
    [0.062 * S, L.lidH + 0.056 * S, -L.lidHingeZ],
    [0.068 * S, L.lidH * 0.92, -L.lidHingeZ]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.015 * S, 12, 8);
  const lidHandle = markNamedPart(makeMesh('lid_top_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const lidStrap = makeMesh('lid_hinge_strap', makeRoundedBox(0.058 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.4), matBrass);
  lidStrap.position.set(0, 0.022 * S, 0.048 * S);
  lidOffset.add(lidStrap);

  // 5. Optional A-Frame Timber Cooking Rack & Twin Iron Suspension Chains
  let rackGroup = null;
  if (L.hasTripodFrame) {
    rackGroup = makeGroup('aframe_cooking_rack');
    animGroup.add(rackGroup);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.rackHalfW;
      makeStrutBetween(`rack_pole_${sideTag}_f`, [px, 0, L.rackFootZ], [px, L.ridgeY + 0.11 * S, -0.05 * S], [L.rPole * 1.12, L.rPole * 0.84], matTimber, {
        embedA: 0.01 * S, embedB: 0, radialSeg: 10, parent: rackGroup
      });
      makeStrutBetween(`rack_pole_${sideTag}_b`, [px, 0, -L.rackFootZ], [px, L.ridgeY + 0.11 * S, 0.05 * S], [L.rPole * 1.12, L.rPole * 0.84], matTimber, {
        embedA: 0.01 * S, embedB: 0, radialSeg: 10, parent: rackGroup
      });

      const lashGeo = new THREE.TorusGeometry(L.rPole * 1.48, 0.014 * S, 8, 14);
      const lash = makeMesh(`rack_lashing_${sideTag}`, lashGeo, matLeather);
      lash.position.set(px, L.ridgeY - 0.02 * S, 0);
      lash.rotation.y = Math.PI / 2;
      rackGroup.add(lash);
      lashGeo.dispose();

      // Side vertical suspension chain from horizontal ridge bar down to cauldron +/-X rim lug
      const chainX = sx * (L.rRim * 1.05);
      const collarRing = makeMesh(`rack_chain_collar_${sideTag}`, new THREE.TorusGeometry(L.rPole * 1.25, 0.012 * S, 8, 12), matBrass);
      collarRing.rotation.y = Math.PI / 2;
      collarRing.position.set(chainX, L.ridgeY, 0);
      rackGroup.add(collarRing);

      const chainTopY = L.ridgeY - L.rPole * 1.15;
      const chainBotY = L.rimY + 0.018 * S;
      const linkCount = 6;
      const linkStep = (chainTopY - chainBotY) / linkCount;
      const linkGeo = new THREE.TorusGeometry(linkStep * 0.42, 0.0085 * S, 6, 10);
      for (let li = 0; li < linkCount; li++) {
        const link = makeMesh(`chain_link_${sideTag}_${li + 1}`, linkGeo, matIron);
        link.position.set(chainX, chainBotY + linkStep * (li + 0.5), 0);
        link.rotation.y = (li % 2) * (Math.PI / 2);
        rackGroup.add(link);
      }
      linkGeo.dispose();
    }

    // Horizontal timber ridge crossbar resting in both A-frame cradles
    makeStrutBetween('rack_ridge_bar', [-L.rackHalfW - 0.16 * S, L.ridgeY, 0], [L.rackHalfW + 0.16 * S, L.ridgeY, 0], [L.rPole * 0.96, L.rPole * 0.92], matTimber, {
      embedA: 0, embedB: 0, radialSeg: 10, parent: rackGroup
    });

    // Hanging wooden camp ladle suspended from a brass hook on the right side of the ridge bar
    const ladleX = -L.rackHalfW * 0.68;
    const hookRing = makeMesh('ladle_hang_hook', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12), matBrass);
    hookRing.position.set(ladleX, L.ridgeY - L.rPole * 1.15, 0);
    rackGroup.add(hookRing);

    const ladleTopY = L.ridgeY - L.rPole * 1.45;
    const ladleBotY = ladleTopY - 0.34 * S;
    makeStrutBetween('hanging_ladle_handle', [ladleX, ladleTopY, 0], [ladleX, ladleBotY, 0.018 * S], [0.011 * S, 0.013 * S], matWood, {
      embedA: 0.005 * S, embedB: 0.015 * S, radialSeg: 8, parent: rackGroup
    });
    const ladleCupGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0.010 * S], [0.056 * S, 0.038 * S],
      [0.046 * S, 0.042 * S], [0.034 * S, 0.016 * S], [0, 0.010 * S]
    ], 12);
    const ladleCup = makeMesh('hanging_ladle_cup', ladleCupGeo, matWood);
    ladleCup.position.set(ladleX, ladleBotY - 0.030 * S, 0.035 * S);
    ladleCup.rotation.x = 0.25;
    rackGroup.add(ladleCup);
    ladleCupGeo.dispose();
  }

  // 6. Cozy Asymmetric Ground Props (Spaced strictly outside stone ring by Sum-of-Radii)
  const bowlDist = L.rStoneRing + 0.11 * S + L.rBowl + 0.04 * S;
  const bowlAng = 0.62;
  const bowlX = Math.cos(bowlAng) * bowlDist;
  const bowlZ = Math.sin(bowlAng) * bowlDist;
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.66, 0],
    [L.rBowl * 0.96, 0.042 * S],
    [L.rBowl * 1.00, 0.088 * S],
    [L.rBowl * 0.86, 0.088 * S],
    [L.rBowl * 0.76, 0.035 * S],
    [0, 0.025 * S]
  ], 16);
  const bowlMesh = markNamedPart(makeMesh('side_soup_bowl', bowlGeo, matWood));
  bowlMesh.position.set(bowlX, 0, bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bowlSoupGeo = makeLatheProfile([
    [0, 0.055 * S], [L.rBowl * 0.84, 0.055 * S], [L.rBowl * 0.84, 0.068 * S], [0, 0.070 * S]
  ], 14);
  const bowlSoup = makeMesh('side_bowl_soup', bowlSoupGeo, matSoup, false);
  bowlSoup.position.set(bowlX, 0, bowlZ);
  animGroup.add(bowlSoup);
  bowlSoupGeo.dispose();

  makeStrutBetween('side_bowl_spoon', [bowlX - 0.02 * S, 0.062 * S, bowlZ], [bowlX + 0.10 * S, 0.135 * S, bowlZ + 0.06 * S], [0.010 * S, 0.008 * S], matWood, {
    embedA: 0.01 * S, embedB: 0, radialSeg: 8, parent: animGroup
  });

  // Rustic Camp Spice Crate on rear-left (-X, +Z/-Z outside stone ring) with crisp canvas label
  const crateDist = L.rStoneRing + 0.12 * S + Math.hypot(L.crateW * 0.5, L.crateD * 0.5) + 0.04 * S;
  const crateAng = 2.42;
  const crateX = Math.cos(crateAng) * crateDist;
  const crateZ = Math.sin(crateAng) * crateDist;
  const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.014 * S, 2, 2.3));
  const crateMesh = markNamedPart(makeMesh('camp_spice_crate', crateGeo, matWood));
  crateMesh.position.set(crateX, L.crateH * 0.5, crateZ);
  crateMesh.rotation.y = 0.42;
  animGroup.add(crateMesh);
  crateGeo.dispose();

  const crateStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.016 * S, 0.026 * S, L.crateD + 0.016 * S, 0.006 * S, 1, 2.8));
  const crateStrap = makeMesh('camp_spice_crate_band', crateStrapGeo, matIron);
  crateStrap.position.set(crateX, L.crateH * 0.80, crateZ);
  crateStrap.rotation.y = 0.42;
  animGroup.add(crateStrap);
  crateStrapGeo.dispose();

  const matCrateDecal = makeCanvasDecal('mat_camp_stew_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E7C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A2C16';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP STEW', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#C86428';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HERBS & SPICE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02 });
  mountSurfaceDecal('camp_crate_label', crateMesh, matCrateDecal, [L.crateW * 0.74, L.crateH * 0.48], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.soupY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.072 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [bowlX + 0.22 * S, 0.005 * S, bowlZ - 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ashMesh, cauldronMesh], {
    name: 'col_cauldron_firepit',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_aframe_rack',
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