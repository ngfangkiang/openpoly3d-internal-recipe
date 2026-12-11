// Asset: potted_desk_plant | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted ceramic desk planter with drip saucer, optional mid-century wood stand,
// spiral-arranged cupped botanical foliage, river pebbles, care tag, and LED grow-light halo.

export const meta = {
  id: 'potted_desk_plant',
  name: 'Potted Desk Plant',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'office_decor', 'botanical_prop', 'customizable_colorway'],
  sceneTags: ['plant', 'desk', 'office', 'pot', 'foliage', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pot_base: 'Bottom mounting anchor for snapping onto desks, shelves, or tabletop_center sockets',
    canopy_top: 'Above foliage crown for floating status indicators or cozy ambient VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_warm',
      options: ['terracotta_warm', 'nordic_cream', 'slate_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    leafCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 5,
      max: 11,
      step: 1
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGrowLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Studio Plant',
      values: { colorway: 'terracotta_warm', accentColor: '', scale: 1.0, leafCount: 8, hasWoodStand: true, hasGrowLight: true, nightMode: false }
    },
    compact_min: {
      label: 'Minimal Desk Sprout',
      values: { colorway: 'nordic_cream', accentColor: '', scale: 0.75, leafCount: 5, hasWoodStand: false, hasGrowLight: false, nightMode: false }
    },
    grand_max: {
      label: 'Lush Canopy Planter',
      values: { colorway: 'slate_studio', accentColor: '', scale: 1.30, leafCount: 11, hasWoodStand: true, hasGrowLight: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Grow-Light Desk',
      values: { colorway: 'slate_studio', accentColor: '#FF9E2C', scale: 1.05, leafCount: 9, hasWoodStand: true, hasGrowLight: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Nordic Wood Stand',
      values: { colorway: 'nordic_cream', accentColor: '#00E5FF', scale: 0.95, leafCount: 7, hasWoodStand: true, hasGrowLight: false, nightMode: false }
    }
  },
  relatedAssets: [
    'minimalist_desk_lamp',
    'ceramic_coffee_mug',
    'ergonomic_office_chair',
    'wooden_desk_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_warm', 'nordic_cream', 'slate_studio'], 'terracotta_warm');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const S = clamp(options.scale, 0.75, 1.35, 1.0);
  const leafCount = clampInt(options.leafCount, 5, 11, 8);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasGrowLight = options.hasGrowLight !== undefined ? Boolean(options.hasGrowLight) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: S, leafCount, hasWoodStand, hasGrowLight, nightMode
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
    terracotta_warm: {
      pot: '#C96D4B', saucer: '#A95538', wood: '#8E5F36', brass: '#D4A24C',
      leafMature: '#2E7D4A', leafYoung: '#5EB85C', soil: '#463325', pebble: '#A79E92',
      stake: '#D6B88D', glow: '#FFF0C2', tagBg: '#F7EFE1', tagInk: '#5E3A24'
    },
    nordic_cream: {
      pot: '#EDE5D8', saucer: '#D6CCB9', wood: '#C49A6C', brass: '#C8A35A',
      leafMature: '#347A53', leafYoung: '#6CC070', soil: '#4B3A2C', pebble: '#B8B5AD',
      stake: '#DFC7A0', glow: '#FFF6D6', tagBg: '#FAF6EE', tagInk: '#3E5245'
    },
    slate_studio: {
      pot: '#47505E', saucer: '#343B47', wood: '#6B482C', brass: '#B8C4D0',
      leafMature: '#2A7248', leafYoung: '#52B368', soil: '#3D2E23', pebble: '#8E96A2',
      stake: '#C9B18A', glow: '#8CF0FF', tagBg: '#2C333E', tagInk: '#E3ECF5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_warm;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standLift = hasWoodStand ? 0.056 * S : 0.0;
  const saucerH = 0.022 * S;
  const potH = 0.145 * S;
  const rSaucerBot = 0.072 * S;
  const rSaucerTop = 0.088 * S;
  const rPotBot = 0.064 * S;
  const rPotBelly = 0.088 * S;
  const rPotTop = 0.092 * S;
  const saucerBaseY = standLift;
  const potBaseY = saucerBaseY + 0.010 * S;
  const potTopY = potBaseY + potH;
  const soilY = potTopY - 0.018 * S;
  const canopyTopY = potTopY + (hasGrowLight ? 0.275 * S : 0.215 * S);

  const L = strictLayout({
    S, leafCount, hasWoodStand, hasGrowLight,
    standLift, saucerH, potH,
    rSaucerBot, rSaucerTop, rPotBot, rPotBelly, rPotTop,
    saucerBaseY, potBaseY, potTopY, soilY, canopyTopY
  });

  const matPot = makeMat('mat_pot_ceramic', 'primary_surface', {
    color: pal.pot, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matSaucer = makeMat('mat_pot_saucer', 'secondary_trim', {
    color: pal.saucer, roughness: 0.52, metalness: 0.03
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matPebble = makeMat('mat_river_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matLeafMature = makeMat('mat_leaf_mature', 'organic_skin', {
    color: pal.leafMature, roughness: 0.36, metalness: 0.02
  });
  const matLeafYoung = makeMat('mat_leaf_young', 'organic_skin', {
    color: pal.leafYoung, roughness: 0.34, metalness: 0.02
  });
  const matStake = makeMat('mat_care_stake', 'wood_natural', {
    color: pal.stake, roughness: 0.74, metalness: 0.02
  });
  const matGlow = makeMat('mat_grow_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_warm;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.pot);
    if (matByName.mat_pot_saucer) matByName.mat_pot_saucer.color.set(p.saucer);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_potting_soil) matByName.mat_potting_soil.color.set(p.soil);
    if (matByName.mat_river_pebble) matByName.mat_river_pebble.color.set(p.pebble);
    if (matByName.mat_leaf_mature) matByName.mat_leaf_mature.color.set(p.leafMature);
    if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_care_stake) matByName.mat_care_stake.color.set(p.stake);
    if (matByName.mat_grow_led) {
      matByName.mat_grow_led.color.set(g);
      setDayEmissive(matByName.mat_grow_led, g, 0.18);
      setNightEmissive(matByName.mat_grow_led, g, 1.45);
    }
  });

  // 1. Optional Mid-Century Wooden Tripod Stand
  if (L.hasWoodStand) {
    const standTopY = L.saucerBaseY + 0.048 * S;
    const standCrossY = L.saucerBaseY + 0.004 * S;
    const rStandTop = L.rPotBelly + 0.016 * S;
    const rStandFoot = L.rPotBelly + 0.026 * S;

    const ringGeo = new THREE.TorusGeometry(rStandTop, 0.0085 * S, 8, 22);
    ringGeo.rotateX(Math.PI * 0.5);
    const standRing = markNamedPart(makeMesh('stand_cradle_ring', ringGeo, matWood));
    standRing.position.set(0, standTopY, 0);
    animGroup.add(standRing);
    ringGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const footPt = [cosA * rStandFoot, 0.006 * S, sinA * rStandFoot];
      const topPt = [cosA * rStandTop, standTopY + 0.006 * S, sinA * rStandTop];
      const leg = markNamedPart(makeStrutBetween(
        `stand_leg_${i + 1}`, footPt, topPt, [0.009 * S, 0.011 * S], matWood,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      ));
      const crossPt = [cosA * (rStandTop * 0.96), standCrossY, sinA * (rStandTop * 0.96)];
      makeStrutBetween(
        `stand_cross_${i + 1}`, [0, standCrossY, 0], crossPt, 0.0075 * S, matWood,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
      const footCap = makeMesh(`stand_foot_cap_${i + 1}`, new THREE.SphereGeometry(0.0095 * S, 8, 6), matBrass);
      footCap.position.set(cosA * rStandFoot, 0.008 * S, sinA * rStandFoot);
      animGroup.add(footCap);
      void leg;
    }
  }

  // 2. Watertight Ceramic Drip Saucer & Planter Pot
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucerBot, 0],
    [L.rSaucerTop, L.saucerH * 0.72],
    [L.rSaucerTop - 0.004 * S, L.saucerH],
    [L.rSaucerTop - 0.012 * S, L.saucerH],
    [L.rSaucerBot - 0.006 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 20);
  const saucerMesh = markNamedPart(makeMesh('pot_saucer', saucerGeo, matSaucer));
  saucerMesh.position.set(0, L.saucerBaseY, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotBot + 0.010 * S, L.potH * 0.14],
    [L.rPotBelly, L.potH * 0.48],
    [L.rPotTop, L.potH * 0.86],
    [L.rPotTop + 0.005 * S, L.potH * 0.94],
    [L.rPotTop + 0.002 * S, L.potH],
    [L.rPotTop - 0.012 * S, L.potH],
    [L.rPotTop - 0.015 * S, L.potH * 0.78],
    [0, L.potH * 0.78]
  ], 22);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const rimCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPotTop + 0.007 * S, 0],
    [L.rPotTop + 0.009 * S, 0.011 * S],
    [L.rPotTop + 0.005 * S, 0.022 * S],
    [L.rPotTop - 0.006 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 22);
  const rimCollar = markNamedPart(makeMesh('pot_rim_collar', rimCollarGeo, matSaucer));
  rimCollar.position.set(0, L.potTopY - 0.021 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const brassBandGeo = new THREE.TorusGeometry(L.rPotTop + 0.0025 * S, 0.0042 * S, 8, 24);
  brassBandGeo.rotateX(Math.PI * 0.5);
  const brassBand = makeMesh('pot_brass_band', brassBandGeo, matBrass);
  brassBand.position.set(0, L.potBaseY + L.potH * 0.76, 0);
  animGroup.add(brassBand);
  brassBandGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pot_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 20);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = pal.leafMature;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.28, h * 0.5, 16, 26, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.tagInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLORA', w * 0.62, h * 0.52, w * 0.48);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });
  mountSurfaceDecal('pot_front_badge', potMesh, matBadgeDecal, [0.062 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Potting Soil Mound & River Pebbles
  const soilGeo = makeSmoothBlob(L.rPotTop * 0.85, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleSpecs = [
    [-0.038, 0.032, 0.013, 1.3, 0.65, 1.0],
    [0.042, -0.022, 0.012, 1.2, 0.60, 0.9],
    [-0.015, -0.046, 0.014, 1.35, 0.62, 1.05],
    [0.018, 0.046, 0.011, 1.15, 0.68, 0.95],
    [-0.048, -0.010, 0.010, 1.25, 0.62, 0.92]
  ];
  for (let i = 0; i < pebbleSpecs.length; i++) {
    const [px, pz, rPeb, sx, sy, sz] = pebbleSpecs[i];
    const pGeo = makeFaceted(makeSmoothBlob(rPeb * S, {
      wSeg: 7, hSeg: 5, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 21 + i * 7
    }));
    const pebble = makeMesh(`river_pebble_${i + 1}`, pGeo, matPebble);
    pebble.position.set(px * S, L.soilY + 0.010 * S, pz * S);
    pebble.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(pebble);
    pGeo.dispose();
  }

  // 4. Sculpted Botanical Foliage (Spiral Phyllotaxis Stems + Cupped 3D Leaves)
  const leafCrossSection = [
    [-1.0, 0.34], [-0.52, 0.08], [0, -0.10], [0.52, 0.08], [1.0, 0.34],
    [0.52, -0.16], [0, -0.34], [-0.52, -0.16]
  ];
  const goldenAngle = 2.3999632;

  for (let i = 0; i < L.leafCount; i++) {
    const tRank = L.leafCount > 1 ? i / (L.leafCount - 1) : 0.5;
    const isInner = tRank < 0.38;
    const az = i * goldenAngle + 0.35;
    const radialReach = (0.048 + tRank * 0.068) * S;
    const stemH = (0.145 - tRank * 0.045) * S;
    const baseRad = (0.008 + tRank * 0.018) * S;
    const cosA = Math.cos(az);
    const sinA = Math.sin(az);

    const p0 = [cosA * baseRad, L.soilY - 0.014 * S, sinA * baseRad];
    const p1 = [cosA * (baseRad + radialReach * 0.32), L.soilY + stemH * 0.52, sinA * (baseRad + radialReach * 0.32)];
    const p2 = [cosA * (baseRad + radialReach * 0.74), L.soilY + stemH * 0.94, sinA * (baseRad + radialReach * 0.74)];
    const p3 = [cosA * (baseRad + radialReach), L.soilY + stemH, sinA * (baseRad + radialReach)];

    const stemGeo = makeTaperedTube([p0, p1, p2, p3], [0.0062 * S, 0.0052 * S, 0.0042 * S, 0.0034 * S], 8, 6);
    const stemMat = isInner ? matLeafYoung : matLeafMature;
    const stemMesh = makeMesh(`plant_stem_${i + 1}`, stemGeo, stemMat);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const leafLen = (isInner ? 0.085 : 0.118 + (i % 3) * 0.010) * S;
    const leafHalfW = leafLen * (isInner ? 0.36 : 0.42);
    const leafThick = 0.0046 * S;
    const leafPath = [
      [0, 0, -0.006 * S],
      [0, 0.012 * S, leafLen * 0.24],
      [0, 0.016 * S, leafLen * 0.54],
      [0, 0.006 * S, leafLen * 0.82],
      [0, -0.014 * S, leafLen]
    ];
    const leafStations = [
      { t: 0.0, profile: leafCrossSection, scaleX: leafHalfW * 0.16, scaleY: leafThick * 0.90 },
      { t: 0.24, profile: leafCrossSection, scaleX: leafHalfW * 0.82, scaleY: leafThick * 1.05 },
      { t: 0.54, profile: leafCrossSection, scaleX: leafHalfW * 1.00, scaleY: leafThick * 0.95 },
      { t: 0.82, profile: leafCrossSection, scaleX: leafHalfW * 0.58, scaleY: leafThick * 0.70 },
      { t: 1.0, profile: leafCrossSection, scaleX: leafHalfW * 0.08, scaleY: leafThick * 0.35 }
    ];
    const leafGeo = makeLoftSurface(leafPath, leafStations, {
      tubularSeg: 7, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const leafMesh = markNamedPart(makeMesh(`plant_leaf_${i + 1}`, leafGeo, stemMat));
    leafMesh.position.set(p3[0], p3[1], p3[2]);
    const pitchDrop = (isInner ? -0.32 : 0.18 + tRank * 0.24) + (rand() - 0.5) * 0.08;
    const rollTilt = (rand() - 0.5) * 0.14;
    leafMesh.rotation.order = 'YXZ';
    leafMesh.rotation.set(pitchDrop, Math.atan2(cosA, sinA), rollTilt);
    animGroup.add(leafMesh);
    leafGeo.dispose();
  }

  // Central unfurling baby sprout
  const shootGeo = makeTaperedTube(
    [[0, L.soilY - 0.012 * S, 0], [0.004 * S, L.soilY + 0.062 * S, 0.003 * S], [0.009 * S, L.soilY + 0.125 * S, 0.008 * S]],
    [0.0048 * S, 0.0038 * S, 0.0028 * S], 6, 6
  );
  const shootMesh = makeMesh('baby_shoot_stem', shootGeo, matLeafYoung);
  animGroup.add(shootMesh);
  shootGeo.dispose();

  const budGeo = makeLoftSurface(
    [[0, 0, 0], [0, 0.022 * S, 0.006 * S], [0, 0.048 * S, 0.012 * S]],
    [
      { t: 0.0, profile: leafCrossSection, scaleX: 0.004 * S, scaleY: 0.003 * S },
      { t: 0.5, profile: leafCrossSection, scaleX: 0.014 * S, scaleY: 0.004 * S },
      { t: 1.0, profile: leafCrossSection, scaleX: 0.003 * S, scaleY: 0.002 * S }
    ],
    { tubularSeg: 5, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );
  const budMesh = markNamedPart(makeMesh('baby_shoot_leaf', budGeo, matLeafYoung));
  budMesh.position.set(0.009 * S, L.soilY + 0.120 * S, 0.008 * S);
  budMesh.rotation.set(0.16, 0.45, -0.08);
  animGroup.add(budMesh);
  budGeo.dispose();

  // 5. Asymmetric Wooden Care Tag (Front-Right) & Smart Moisture Sensor (Rear-Right)
  const stakeX = 0.052 * S;
  const stakeZ = 0.036 * S;
  const stakePost = makeStrutBetween(
    'care_stake_post',
    [stakeX, L.soilY - 0.014 * S, stakeZ],
    [stakeX + 0.006 * S, L.soilY + 0.068 * S, stakeZ + 0.004 * S],
    0.0036 * S, matStake, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
  );
  void stakePost;
  const stakePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.007 * S, 0.003 * S, 1, 2.6));
  const stakePlate = markNamedPart(makeMesh('care_stake_plate', stakePlateGeo, matStake));
  stakePlate.position.set(stakeX + 0.007 * S, L.soilY + 0.072 * S, stakeZ + 0.005 * S);
  stakePlate.rotation.set(-0.14, 0.42, -0.08);
  animGroup.add(stakePlate);
  stakePlateGeo.dispose();

  const matStakeDecal = makeCanvasDecal('mat_care_stake_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tagBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.wood;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.tagInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FICUS', w * 0.5, h * 0.52, w - 28);
  }, { width: 128, height: 64, roughness: 0.65, metalness: 0.02 });
  mountSurfaceDecal('care_stake_decal', stakePlate, matStakeDecal, [0.040 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: stakePlate
  });

  const probeX = 0.042 * S;
  const probeZ = -0.042 * S;
  makeStrutBetween(
    'moisture_probe_stem',
    [probeX, L.soilY - 0.015 * S, probeZ],
    [probeX, L.soilY + 0.046 * S, probeZ],
    0.0040 * S, matBrass, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  const probeCap = makeMesh('moisture_probe_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matSaucer);
  probeCap.position.set(probeX, L.soilY + 0.052 * S, probeZ);
  const probeLed = makeMesh('moisture_probe_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
  probeLed.position.set(probeX, L.soilY + 0.058 * S, probeZ);
  animGroup.add(probeCap, probeLed);

  // 6. Optional Arching Brass LED Grow-Light Halo (Rear-Left Asymmetry + Night Affordance)
  if (L.hasGrowLight) {
    const rodX = -0.052 * S;
    const rodZ = -0.042 * S;
    const haloY = L.potTopY + 0.245 * S;
    const rHalo = 0.068 * S;

    const rodCollarGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.010 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const rodCollar = makeMesh('grow_light_collar', rodCollarGeo, matBrass);
    rodCollar.position.set(rodX, L.soilY - 0.004 * S, rodZ);
    animGroup.add(rodCollar);
    rodCollarGeo.dispose();

    const rodGeo = makeTaperedTube([
      [rodX, L.soilY - 0.012 * S, rodZ],
      [rodX - 0.006 * S, L.potTopY + 0.115 * S, rodZ - 0.006 * S],
      [rodX - 0.002 * S, haloY - 0.010 * S, rodZ - 0.002 * S],
      [-rHalo * 0.72, haloY, -rHalo * 0.58]
    ], [0.0052 * S, 0.0046 * S, 0.0042 * S, 0.0040 * S], 12, 8);
    const rodMesh = markNamedPart(makeMesh('grow_light_rod', rodGeo, matBrass));
    animGroup.add(rodMesh);
    rodGeo.dispose();

    const haloHousingGeo = new THREE.TorusGeometry(rHalo, 0.0075 * S, 8, 26);
    haloHousingGeo.rotateX(Math.PI * 0.5);
    const haloHousing = markNamedPart(makeMesh('grow_light_halo', haloHousingGeo, matBrass));
    haloHousing.position.set(0, haloY, 0);
    animGroup.add(haloHousing);
    haloHousingGeo.dispose();

    const haloLedGeo = new THREE.TorusGeometry(rHalo - 0.002 * S, 0.0046 * S, 6, 26);
    haloLedGeo.rotateX(Math.PI * 0.5);
    const haloLed = markNamedPart(makeMesh('grow_light_led_ring', haloLedGeo, matGlow, false));
    haloLed.position.set(0, haloY - 0.0048 * S, 0);
    animGroup.add(haloLed);
    haloLedGeo.dispose();
  }

  addSocket('pot_base', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
  addSocket('canopy_top', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addAutoCollider(animGroup, {
    name: 'col_potted_plant',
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