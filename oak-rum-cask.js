// Asset: oak_rum_cask | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Horizontal cradle-mounted stylized oak rum cask with forged iron hoops, articulated brass spigot lever, and tavern tankard kit.

export const meta = {
  id: 'oak_rum_cask',
  name: 'Oak Rum Cask',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'tavern_dispenser', 'customizable_colorway'],
  sceneTags: ['tavern', 'pirate', 'dungeon', 'barrel', 'cask', 'rum', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper rear crown of the oak cask for stacking candles, mugs, or small lanterns',
    slot_1: 'Front serving spot directly beneath the brass spigot nozzle for mugs or bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'blackbeard_char', 'royal_mahogany']
    },
    caskLength: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 4,
      max: 6,
      step: 2
    },
    hasTapAccessory: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tavern Oak Rum Cask',
      values: { colorway: 'aged_oak', caskLength: 0.94, hoopCount: 4, hasTapAccessory: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Shipboard Keg',
      values: { colorway: 'blackbeard_char', caskLength: 0.74, hoopCount: 4, hasTapAccessory: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Captains Reserve Tun',
      values: { colorway: 'royal_mahogany', caskLength: 1.18, hoopCount: 6, hasTapAccessory: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Tap Cask',
      values: { colorway: 'blackbeard_char', caskLength: 0.98, hoopCount: 6, hasTapAccessory: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reinforced Cellar Cask',
      values: { colorway: 'royal_mahogany', caskLength: 1.06, hoopCount: 6, hasTapAccessory: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tavern_tankard',
    'pirate_ship_lantern',
    'stacked_oak_barrels',
    'ironbound_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'blackbeard_char', 'royal_mahogany'], 'aged_oak');
  const caskLength = clamp(options.caskLength, 0.74, 1.18, 0.94);
  const hoopCount = clampInt(options.hoopCount, 4, 6, 4) >= 5 ? 6 : 4;
  const hasTapAccessory = options.hasTapAccessory !== undefined ? Boolean(options.hasTapAccessory) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, caskLength, hoopCount, hasTapAccessory, openAmount, nightMode, scale: scaleVal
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
    aged_oak: {
      wood: '#9C6B3F',
      cradle: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      wax: '#B8323B',
      cork: '#C8A27A',
      rum: '#FF9E2C',
      foam: '#FFF3DC'
    },
    blackbeard_char: {
      wood: '#5A4332',
      cradle: '#3D2B1F',
      iron: '#2D333B',
      brass: '#C99642',
      wax: '#8F2430',
      cork: '#B08D68',
      rum: '#FF8A1F',
      foam: '#F6E8CE'
    },
    royal_mahogany: {
      wood: '#7A3E2A',
      cradle: '#4F261A',
      iron: '#424954',
      brass: '#E2B454',
      wax: '#C93B4B',
      cork: '#CFA97E',
      rum: '#FFB038',
      foam: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;

  const S = scaleVal;
  const len = caskLength * S;
  const halfLen = len * 0.5;
  const rBelly = 0.34 * S;
  const rHead = 0.265 * S;
  const chimeDepth = 0.032 * S;
  const cradleClearY = 0.14 * S;
  const caskCenterY = cradleClearY + rBelly;
  const cradleZ = halfLen * 0.58;
  const cradleThick = 0.072 * S;
  const cradleHalfW = rBelly * 1.08;
  const spigotY = caskCenterY - rHead * 0.44;
  const spigotBaseZ = halfLen - chimeDepth;
  const spigotNozzleZ = halfLen + 0.14 * S;
  const dripTrayH = 0.044 * S;
  const dripTrayTopY = dripTrayH;
  const rMug = 0.056 * S;
  const mugH = 0.145 * S;

  const L = strictLayout({
    S, len, halfLen, rBelly, rHead, chimeDepth, cradleClearY, caskCenterY,
    cradleZ, cradleThick, cradleHalfW, spigotY, spigotBaseZ, spigotNozzleZ,
    dripTrayH, dripTrayTopY, rMug, mugH, hoopCount, hasTapAccessory
  });

  const evalBarrelR = (z) => {
    const u = clamp(Math.abs(z) / L.halfLen, 0, 1, 0);
    return L.rBelly - (L.rBelly - L.rHead) * Math.pow(u, 1.85);
  };

  const matWood = makeMat('mat_cask_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCradle = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.cradle,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_cask_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_cask_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_cask_cork', 'secondary_trim', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matWax = makeMat('mat_cask_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.38,
    metalness: 0.04
  });
  const matRum = makeMat('mat_rum_amber', 'emissive_core', {
    color: pal.rum,
    roughness: 0.10,
    metalness: 0.12,
    emissive: pal.rum,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.rum,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.rum,
    nightEmissiveIntensity: 1.25
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matFoam = makeMat('mat_rum_foam', 'secondary_trim', {
    color: pal.foam,
    roughness: 0.62,
    metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    if (matByName.mat_cask_wood) matByName.mat_cask_wood.color.set(p.wood);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.cradle);
    if (matByName.mat_cask_iron) matByName.mat_cask_iron.color.set(p.iron);
    if (matByName.mat_cask_brass) matByName.mat_cask_brass.color.set(p.brass);
    if (matByName.mat_cask_wax) matByName.mat_cask_wax.color.set(p.wax);
    if (matByName.mat_cask_cork) matByName.mat_cask_cork.color.set(p.cork);
    if (matByName.mat_rum_foam) matByName.mat_rum_foam.color.set(p.foam);
    if (matByName.mat_rum_amber) {
      matByName.mat_rum_amber.color.set(p.rum);
      setDayEmissive(matByName.mat_rum_amber, p.rum, 0.22);
      setNightEmissive(matByName.mat_rum_amber, p.rum, 1.25);
    }
  });

  // 1. Primary Sculpted Oak Barrel Shell (watertight lathe with recessed front/rear chimes)
  const bodyPairs = [];
  const rInnerRim = L.rHead - 0.022 * S;
  bodyPairs.push([0, -L.halfLen + L.chimeDepth]);
  bodyPairs.push([rInnerRim, -L.halfLen + L.chimeDepth]);
  bodyPairs.push([rInnerRim + 0.004 * S, -L.halfLen + 0.006 * S]);
  bodyPairs.push([L.rHead - 0.004 * S, -L.halfLen]);
  const staveSteps = 14;
  for (let i = 0; i <= staveSteps; i++) {
    const t = i / staveSteps;
    const zVal = -L.halfLen + t * L.len;
    bodyPairs.push([evalBarrelR(zVal), zVal]);
  }
  bodyPairs.push([L.rHead - 0.004 * S, L.halfLen]);
  bodyPairs.push([rInnerRim + 0.004 * S, L.halfLen - 0.006 * S]);
  bodyPairs.push([rInnerRim, L.halfLen - L.chimeDepth]);
  bodyPairs.push([0, L.halfLen - L.chimeDepth]);

  const barrelGeo = makeLatheProfile(bodyPairs, 28, null, 34);
  const barrelMesh = markNamedPart(makeMesh('cask_oak_body', barrelGeo, matWood));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, L.caskCenterY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Dedicated recessed front & rear head discs for crisp plank contrast + flush circular decals
  const headDiscGeo = new THREE.CylinderGeometry(rInnerRim * 0.985, rInnerRim * 0.985, 0.012 * S, 24);
  const frontHeadMesh = markNamedPart(makeMesh('cask_front_head', headDiscGeo, matCradle));
  frontHeadMesh.rotation.x = Math.PI * 0.5;
  frontHeadMesh.position.set(0, L.caskCenterY, L.halfLen - L.chimeDepth + 0.004 * S);
  animGroup.add(frontHeadMesh);

  const rearHeadMesh = markNamedPart(makeMesh('cask_rear_head', headDiscGeo, matCradle));
  rearHeadMesh.rotation.x = Math.PI * 0.5;
  rearHeadMesh.position.set(0, L.caskCenterY, -L.halfLen + L.chimeDepth - 0.004 * S);
  animGroup.add(rearHeadMesh);
  headDiscGeo.dispose();

  // Rear head horizontal reinforcing wooden cleats & forged iron strap for rich back_34 detail
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(rInnerRim * 1.48, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  for (const [ci, cy] of [[1, 0.095 * S], [2, -0.095 * S]]) {
    const cleat = makeMesh(`cask_rear_cleat_${ci}`, cleatGeo, matWood);
    cleat.position.set(0, L.caskCenterY + cy, -L.halfLen + L.chimeDepth - 0.010 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, rInnerRim * 1.62, 0.014 * S, 0.004 * S, 1, 2.6));
  const rearStrap = makeMesh('cask_rear_strap', rearStrapGeo, matIron);
  rearStrap.position.set(0, L.caskCenterY, -L.halfLen + L.chimeDepth - 0.018 * S);
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  // 2. Forged Iron Barrel Hoops, Clasp Plates & 1.5x Domed Rivets
  const hoopFracs = L.hoopCount === 6
    ? [-0.86, -0.52, -0.18, 0.18, 0.52, 0.86]
    : [-0.84, -0.34, 0.34, 0.84];
  const hoopW = 0.044 * S;
  const hoopThick = 0.015 * S;
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, hoopW + 0.010 * S, 0.005 * S, 1, 2.5));

  for (let i = 0; i < hoopFracs.length; i++) {
    const hz = hoopFracs[i] * L.halfLen;
    const zA = hz - hoopW * 0.5;
    const zB = hz + hoopW * 0.5;
    const rA = evalBarrelR(zA) - 0.004 * S;
    const rB = evalBarrelR(zB) - 0.004 * S;
    const rMid = evalBarrelR(hz);
    const hoopGeo = makeLatheProfile([
      [rA, zA],
      [rA + hoopThick * 0.85, zA + 0.005 * S],
      [rMid + hoopThick, hz],
      [rB + hoopThick * 0.85, zB - 0.005 * S],
      [rB, zB],
      [rA, zA]
    ], 28, null, 30);
    const hoopMesh = markNamedPart(makeMesh(`cask_iron_hoop_${i + 1}`, hoopGeo, matIron));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.caskCenterY, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const sideSign = i % 2 === 0 ? 1 : -1;
    const clasp = makeMesh(`cask_hoop_clasp_${i + 1}`, claspGeo, matIron);
    clasp.position.set(sideSign * (rMid + hoopThick + 0.003 * S), L.caskCenterY, hz);
    animGroup.add(clasp);

    for (const ry of [-0.014 * S, 0.014 * S]) {
      const rv = makeMesh(`cask_hoop_rivet_${i + 1}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sideSign * (rMid + hoopThick + 0.012 * S), L.caskCenterY + ry, hz);
      animGroup.add(rv);
    }
  }
  claspGeo.dispose();

  // Side forged iron lifting rings on oak bosses
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.088 * S, 0.088 * S, 0.012 * S, 1, 2.3));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`cask_side_boss_${tag}`, bossGeo, matIron);
    boss.position.set(sx * (L.rBelly + 0.004 * S), L.caskCenterY + 0.02 * S, 0);
    animGroup.add(boss);

    const ring = markNamedPart(makeMesh(`cask_lift_ring_${tag}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.14;
    ring.position.set(sx * (L.rBelly + 0.024 * S), L.caskCenterY - 0.014 * S, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  ringGeo.dispose();

  // 3. Sculpted Arched Timber Cradle Stand (concave saddle conforming to barrel belly)
  const rAtCradle = evalBarrelR(L.cradleZ);
  const rSaddle = rAtCradle - 0.008 * S;
  const saddlePts = [];
  const footW = 0.13 * S;
  const underArchY = 0.072 * S;
  const shoulderX = rAtCradle + 0.046 * S;
  const shoulderY = L.caskCenterY - 0.04 * S;

  saddlePts.push([-L.cradleHalfW, 0.008 * S]);
  saddlePts.push([-L.cradleHalfW + footW, 0.008 * S]);
  saddlePts.push([-L.cradleHalfW + footW + 0.045 * S, underArchY]);
  saddlePts.push([L.cradleHalfW - footW - 0.045 * S, underArchY]);
  saddlePts.push([L.cradleHalfW - footW, 0.008 * S]);
  saddlePts.push([L.cradleHalfW, 0.008 * S]);
  saddlePts.push([shoulderX, shoulderY]);
  const arcSegs = 12;
  for (let i = 0; i <= arcSegs; i++) {
    const ang = (-16 + (-148 * i) / arcSegs) * (Math.PI / 180);
    saddlePts.push([Math.cos(ang) * rSaddle, L.caskCenterY + Math.sin(ang) * rSaddle]);
  }
  saddlePts.push([-shoulderX, shoulderY]);

  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.cradleThick, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  for (const [tag, cz] of [['f', L.cradleZ], ['b', -L.cradleZ]]) {
    const cradle = markNamedPart(makeMesh(`cradle_frame_${tag}`, cradleGeo, matCradle));
    cradle.position.set(0, 0, cz);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // Twin timber stretcher rails & iron foot shoes
  const stretcherLen = L.cradleZ * 2 + L.cradleThick * 1.45;
  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, stretcherLen, 0.010 * S, 1, 2.4));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(footW + 0.016 * S, 0.032 * S, L.cradleThick + 0.022 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`cradle_stretcher_${tagX}`, stretcherGeo, matCradle));
    rail.position.set(sx * (L.cradleHalfW - footW * 0.65), 0.115 * S, 0);
    animGroup.add(rail);

    for (const [tagZ, cz] of [['f', L.cradleZ], ['b', -L.cradleZ]]) {
      const shoe = makeMesh(`cradle_foot_shoe_${tagX}_${tagZ}`, footShoeGeo, matIron);
      shoe.position.set(sx * (L.cradleHalfW - footW * 0.5), 0.016 * S, cz);
      animGroup.add(shoe);

      const bolt = makeMesh(`cradle_bolt_${tagX}_${tagZ}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.cradleHalfW - footW * 0.65), 0.115 * S, cz + (tagZ === 'f' ? 1 : -1) * (L.cradleThick * 0.5 + 0.008 * S));
      animGroup.add(bolt);
    }
  }
  stretcherGeo.dispose();
  footShoeGeo.dispose();

  // 4. Top-Crown Cork Bung, Brass Collar, Wax Seal & Pull Ring (asymmetric focal accent)
  const bungZ = L.halfLen * 0.16;
  const rAtBung = evalBarrelR(bungZ);
  const bungBaseY = L.caskCenterY + rAtBung - 0.012 * S;
  const rBung = 0.044 * S;

  const bungCollarGeo = makeLatheProfile([
    [0, 0],
    [rBung * 1.48, 0],
    [rBung * 1.42, 0.020 * S],
    [rBung * 1.05, 0.024 * S],
    [0, 0.024 * S]
  ], 18, null, 28);
  const bungCollar = markNamedPart(makeMesh('cask_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(0, bungBaseY, bungZ);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0],
    [rBung * 0.92, 0],
    [rBung * 1.06, 0.044 * S],
    [rBung * 0.96, 0.052 * S],
    [0, 0.052 * S]
  ], 16, null, 26);
  const corkMesh = markNamedPart(makeMesh('cask_bung_cork', corkGeo, matCork));
  corkMesh.position.set(0, bungBaseY + 0.014 * S, bungZ);
  corkMesh.rotation.z = (rand() - 0.5) * 0.06;
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const waxBlobGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.34, scaleZ: 1.18, seed: 19
  });
  const waxSeal = markNamedPart(makeMesh('cask_wax_seal', waxBlobGeo, matWax));
  waxSeal.position.set(0.034 * S, bungBaseY + 0.022 * S, bungZ + 0.028 * S);
  waxSeal.rotation.set(0.18, 0.4, -0.22);
  animGroup.add(waxSeal);
  waxBlobGeo.dispose();

  const bungRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
  const bungRing = makeMesh('cask_bung_ring', bungRingGeo, matIron);
  bungRing.position.set(0, bungBaseY + 0.072 * S, bungZ);
  bungRing.rotation.x = 0.42;
  animGroup.add(bungRing);
  bungRingGeo.dispose();

  // 5. Front Brass Spigot, Amber Sight-Level Gauge & Articulated Tap Lever (hinge_mechanism)
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.058 * S, 0.014 * S],
    [0.038 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 18, null, 28);
  const spigotFlange = markNamedPart(makeMesh('spigot_flange', flangeGeo, matBrass));
  spigotFlange.rotation.x = Math.PI * 0.5;
  spigotFlange.position.set(0, L.spigotY, L.spigotBaseZ - 0.004 * S);
  animGroup.add(spigotFlange);
  flangeGeo.dispose();

  const spigotLen = L.spigotNozzleZ - L.spigotBaseZ + 0.024 * S;
  const spigotTubeGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.026 * S, spigotLen * 0.45],
    [0.034 * S, spigotLen * 0.60],
    [0.034 * S, spigotLen * 0.78],
    [0.024 * S, spigotLen * 0.92],
    [0.018 * S, spigotLen],
    [0, spigotLen]
  ], 18, null, 28);
  const spigotBody = markNamedPart(makeMesh('spigot_body', spigotTubeGeo, matBrass));
  spigotBody.rotation.x = Math.PI * 0.5;
  spigotBody.position.set(0, L.spigotY, L.spigotBaseZ);
  animGroup.add(spigotBody);
  spigotTubeGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.017 * S, -0.058 * S],
    [0.021 * S, -0.044 * S],
    [0.018 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14, null, 28);
  const spigotNozzle = markNamedPart(makeMesh('spigot_nozzle', nozzleGeo, matBrass));
  spigotNozzle.position.set(0, L.spigotY, L.spigotNozzleZ);
  animGroup.add(spigotNozzle);
  nozzleGeo.dispose();

  // Glowing amber rum sight-level indicator mounted beside the spigot on the front head
  const gaugeX = -0.115 * S;
  const gaugeY = L.spigotY + 0.045 * S;
  const gaugeZ = L.spigotBaseZ + 0.018 * S;
  const gaugeCapGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.014 * S, 12);
  for (const [gt, gy] of [['top', 0.052 * S], ['bot', -0.052 * S]]) {
    const cap = makeMesh(`sight_gauge_cap_${gt}`, gaugeCapGeo, matBrass);
    cap.position.set(gaugeX, gaugeY + gy, gaugeZ);
    animGroup.add(cap);
  }
  gaugeCapGeo.dispose();

  const rumCoreGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.092 * S, 12);
  const rumCore = markNamedPart(makeMesh('sight_gauge_rum_core', rumCoreGeo, matRum, false));
  rumCore.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(rumCore);
  rumCoreGeo.dispose();

  const glassTubeGeo = new THREE.CylinderGeometry(0.0145 * S, 0.0145 * S, 0.096 * S, 14);
  const glassTube = makeMesh('sight_gauge_glass', glassTubeGeo, matGlass, false);
  glassTube.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  // Articulated Tap Valve Lever Pivot (Zeroed Rest Pose; +X pulls tap forward into open air)
  const leverZ = L.spigotBaseZ + spigotLen * 0.68;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.026 * S, leverZ], {
    role: 'tap_valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.15, 0, 0] });

  const stemGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.042 * S, 12);
  const valveStem = makeMesh('tap_valve_stem', stemGeo, matBrass);
  valveStem.position.set(0, 0.014 * S, 0);
  leverOffset.add(valveStem);
  stemGeo.dispose();

  const handleBarGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.009 * S, 0.048 * S],
    [0.020 * S, 0.068 * S],
    [0.022 * S, 0.102 * S],
    [0.014 * S, 0.118 * S],
    [0, 0.122 * S]
  ], 14, null, 28);
  const tapHandle = markNamedPart(makeMesh('tap_valve_handle', handleBarGeo, matCradle));
  tapHandle.position.set(0, 0.028 * S, 0);
  leverOffset.add(tapHandle);
  handleBarGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.015 * S, 12, 10);
  const tapFinial = makeMesh('tap_valve_finial', finialGeo, matBrass);
  tapFinial.position.set(0, 0.150 * S, 0);
  leverOffset.add(tapFinial);
  finialGeo.dispose();

  // 6. Front & Rear Circular Branded Decals (clipCircle: true + shape: 'circle')
  const matFrontCrest = makeCanvasDecal('mat_cask_front_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#3B2313';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E8C476';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C15A';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('OLD OAK', cx, cy - 34, w * 0.68);
    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.fillText('RUM', cx, cy + 16, w * 0.64);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('EST. 1718', cx, cy + 62, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });

  const crestDiam = L.rHead * 0.86;
  mountSurfaceDecal('cask_brand_crest', frontHeadMesh, matFrontCrest, [crestDiam, crestDiam], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.rHead * 0.25],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_cask_rear_stencil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.strokeStyle = '#D6B88C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6CCA2';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('NO. 07', cx, cy - 14, w * 0.64);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('RESERVE', cx, cy + 36, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.68, metalness: 0.04 });

  mountSurfaceDecal('cask_rear_stencil', rearHeadMesh, matRearStencil, [L.rHead * 0.62, L.rHead * 0.62], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Tavern Serving Kit: Floor-Linked Drip Tray Plinth, Oak Tankard & Active Rum Pour
  if (L.hasTapAccessory) {
    const trayZ = L.spigotNozzleZ;
    const trayW = 0.24 * S;
    const trayD = 0.22 * S;
    const trayBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, L.dripTrayH, trayD, 0.012 * S, 2, 2.3));
    const trayBase = markNamedPart(makeMesh('drip_tray_plinth', trayBaseGeo, matCradle));
    trayBase.position.set(0, L.dripTrayH * 0.5, trayZ);
    animGroup.add(trayBase);
    trayBaseGeo.dispose();

    const runnerLen = trayZ - L.cradleZ;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, runnerLen, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const runner = makeMesh(`drip_tray_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matIron);
      runner.position.set(sx * 0.075 * S, 0.014 * S, L.cradleZ + runnerLen * 0.5);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const trayRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW - 0.032 * S, 0.010 * S, trayD - 0.032 * S, 0.004 * S, 1, 2.6));
    const trayRim = makeMesh('drip_tray_grate', trayRimGeo, matBrass);
    trayRim.position.set(0, L.dripTrayTopY + 0.002 * S, trayZ);
    animGroup.add(trayRim);
    trayRimGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0],
      [L.rMug * 1.04, 0],
      [L.rMug * 1.12, L.mugH * 0.45],
      [L.rMug * 0.96, L.mugH],
      [L.rMug * 0.80, L.mugH],
      [L.rMug * 0.80, L.mugH * 0.84],
      [0, L.mugH * 0.84]
    ], 18, null, 28);
    const mugMesh = markNamedPart(makeMesh('rum_tankard_body', mugGeo, matWood));
    mugMesh.position.set(0, L.dripTrayTopY + 0.004 * S, trayZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = new THREE.TorusGeometry(L.rMug * 1.08, 0.007 * S, 8, 18);
    for (const [bi, by] of [[1, L.mugH * 0.24], [2, L.mugH * 0.74]]) {
      const band = makeMesh(`rum_tankard_band_${bi}`, mugBandGeo, matBrass);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(0, L.dripTrayTopY + 0.004 * S + by, trayZ);
      animGroup.add(band);
    }
    mugBandGeo.dispose();

    const handlePts = [
      [L.rMug * 0.92, L.dripTrayTopY + L.mugH * 0.80, trayZ],
      [L.rMug * 1.56, L.dripTrayTopY + L.mugH * 0.72, trayZ],
      [L.rMug * 1.62, L.dripTrayTopY + L.mugH * 0.44, trayZ],
      [L.rMug * 1.48, L.dripTrayTopY + L.mugH * 0.24, trayZ],
      [L.rMug * 0.94, L.dripTrayTopY + L.mugH * 0.20, trayZ]
    ];
    const mugHandleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 8, { profile: 'strap', aspect: 1.4 });
    const mugHandle = makeMesh('rum_tankard_handle', mugHandleGeo, matBrass);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const mugRumGeo = new THREE.CylinderGeometry(L.rMug * 0.82, L.rMug * 0.82, 0.012 * S, 16);
    const mugRum = makeMesh('rum_tankard_liquid', mugRumGeo, matRum, false);
    mugRum.position.set(0, L.dripTrayTopY + L.mugH * 0.87, trayZ);
    animGroup.add(mugRum);
    mugRumGeo.dispose();

    const foamGeo = makeSmoothBlob(L.rMug * 0.52, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.25, seed: 31
    });
    const mugFoam = makeMesh('rum_tankard_foam', foamGeo, matFoam, false);
    mugFoam.position.set(-0.008 * S, L.dripTrayTopY + L.mugH * 0.94, trayZ + 0.006 * S);
    animGroup.add(mugFoam);
    foamGeo.dispose();

    if (openAmount >= 0.35) {
      const pourTopY = L.spigotY - 0.052 * S;
      const pourBotY = L.dripTrayTopY + L.mugH * 0.86;
      const pourH = Math.max(0.02 * S, pourTopY - pourBotY);
      const pourGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0055 * S, pourH, 10);
      const pourStream = makeMesh('rum_pour_stream', pourGeo, matRum, false);
      pourStream.position.set(0, pourBotY + pourH * 0.5, trayZ);
      animGroup.add(pourStream);
      pourGeo.dispose();
    }
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.caskCenterY + evalBarrelR(-L.halfLen * 0.28) + 0.004 * S, -L.halfLen * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasTapAccessory ? L.dripTrayTopY + 0.004 * S : 0.004 * S, L.spigotNozzleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_cask_body',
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