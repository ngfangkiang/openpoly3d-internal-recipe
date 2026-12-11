// Asset: stylized_planter_pot | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan vinyl-chibi ceramic planter pot with optional mid-century wood stand, sculpted foliage, and arched brass trellis.
// Rigid static_diorama prop with bottom-center pivot, 5 distinct presets, and localized night fairy-light accents.

export const meta = {
  id: 'stylized_planter_pot',
  name: 'Stylized Planter Pot',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interior_decor', 'customizable_colorway'],
  sceneTags: ['interior', 'planter', 'pot', 'plant', 'ceramic', 'botanical', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the potting soil bed for small garden stakes, moisture sensors, or status VFX',
    top_stack: 'Upper canopy crown anchor for floating ambient spores, fireflies, or small perched accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_sage',
      options: ['terracotta_sage', 'ceramic_cobalt', 'cream_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasWoodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrellisArch: {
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
      label: 'Terracotta Stand Planter',
      values: { colorway: 'terracotta_sage', accentColor: '', potWidth: 0.42, hasWoodStand: true, hasTrellisArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Pot',
      values: { colorway: 'cream_olive', accentColor: '', potWidth: 0.32, hasWoodStand: false, hasTrellisArch: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Conservatory',
      values: { colorway: 'ceramic_cobalt', accentColor: '', potWidth: 0.56, hasWoodStand: true, hasTrellisArch: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Fairy Trellis',
      values: { colorway: 'ceramic_cobalt', accentColor: '#FF9E2C', potWidth: 0.44, hasWoodStand: true, hasTrellisArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Floor Trellis Pot',
      values: { colorway: 'terracotta_sage', accentColor: '#00E5FF', potWidth: 0.50, hasWoodStand: false, hasTrellisArch: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_watering_can',
    'wooden_plant_shelf',
    'hanging_macrame_planter',
    'ceramic_garden_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_sage', 'ceramic_cobalt', 'cream_olive'], 'terracotta_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potWidth = clamp(options.potWidth, 0.32, 0.56, 0.42);
  const hasWoodStand = options.hasWoodStand !== undefined ? Boolean(options.hasWoodStand) : true;
  const hasTrellisArch = options.hasTrellisArch !== undefined ? Boolean(options.hasTrellisArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potWidth, hasWoodStand, hasTrellisArch, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    terracotta_sage: {
      pot: '#C86D4B', trim: '#E8D6BE', wood: '#8B5A32', brass: '#D4A24C',
      leaf: '#4E9A51', stem: '#3B7440', bud: '#FF8A80', soil: '#4A3728',
      pebble: '#8D857B', glow: '#FF9E2C'
    },
    ceramic_cobalt: {
      pot: '#2F5FA8', trim: '#EEF4FA', wood: '#6E4726', brass: '#E2B659',
      leaf: '#3B8C5A', stem: '#2A6342', bud: '#F5C451', soil: '#3F3126',
      pebble: '#7D8794', glow: '#00E5FF'
    },
    cream_olive: {
      pot: '#E9DFCE', trim: '#6B8258', wood: '#B88D5E', brass: '#C99A48',
      leaf: '#56A846', stem: '#3F7D38', bud: '#F29F6D', soil: '#523E2D',
      pebble: '#9C9488', glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPotBelly = potWidth * 0.5 * S;
  const rPotBot = rPotBelly * 0.68;
  const rPotNeck = rPotBelly * 0.90;
  const rPotRim = rPotBelly * 0.98;
  const rPotInner = rPotNeck * 0.86;
  const hPot = (0.34 + (potWidth - 0.32) * 0.42) * S;
  const saucerH = 0.044 * S;
  const saucerFloorThick = 0.016 * S;
  const rSaucerBot = rPotBot * 1.08;
  const rSaucerTop = rPotBot * 1.24;
  const rSaucerInner = rSaucerTop - 0.016 * S;
  const padH = 0.008 * S;
  const standH = hasWoodStand ? 0.21 * S : padH;
  const saucerY = standH;
  const potBotY = saucerY + saucerFloorThick - 0.004 * S;
  const potTopY = potBotY + hPot;
  const soilY = potBotY + hPot * 0.84;
  const rStandLeg = rSaucerTop + 0.024 * S;
  const standLegTopY = potBotY + hPot * 0.44;
  const stretcherY = standH - 0.014 * S;
  const trellisH = hPot * 1.42;
  const rTrellis = rPotInner * 0.82;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rPotBelly, rPotBot, rPotNeck, rPotRim, rPotInner, hPot,
    saucerH, saucerFloorThick, rSaucerBot, rSaucerTop, rSaucerInner,
    padH, standH, saucerY, potBotY, potTopY, soilY,
    rStandLeg, standLegTopY, stretcherY, trellisH, rTrellis, smooth
  });

  const matPot = makeMat('mat_pot_body', 'primary_surface', {
    color: pal.pot, roughness: 0.48, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.06
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'cork'
  });
  const matPebble = makeMat('mat_pot_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.78, metalness: 0.02, microKind: 'stone'
  });
  const matLeaf = makeMat('mat_plant_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.42, metalness: 0.02
  });
  const matStem = makeMat('mat_plant_stem', 'organic_skin', {
    color: pal.stem, roughness: 0.62, metalness: 0.02
  });
  const matBud = makeMat('mat_plant_bud', 'cloth_accent', {
    color: pal.bud, roughness: 0.38, metalness: 0.04
  });
  const matGlow = makeMat('mat_pot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_body) matByName.mat_pot_body.color.set(p.pot);
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
    if (matByName.mat_pot_pebble) matByName.mat_pot_pebble.color.set(p.pebble);
    if (matByName.mat_plant_leaf) matByName.mat_plant_leaf.color.set(p.leaf);
    if (matByName.mat_plant_stem) matByName.mat_plant_stem.color.set(p.stem);
    if (matByName.mat_plant_bud) matByName.mat_plant_bud.color.set(p.bud);
    if (matByName.mat_pot_glow) {
      matByName.mat_pot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pot_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pot_glow, gHex, 1.45);
    }
  });

  // 1. Drip Saucer & Floor Pads / Mid-Century Wood Stand
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucerBot, 0],
    [L.rSaucerTop, L.saucerH * 0.78],
    [L.rSaucerTop - 0.005 * S, L.saucerH],
    [L.rSaucerInner, L.saucerH],
    [L.rSaucerInner - 0.012 * S, L.saucerFloorThick],
    [0, L.saucerFloorThick]
  ], 24);
  const saucerMesh = markNamedPart(makeMesh('pot_saucer', saucerGeo, matTrim));
  saucerMesh.position.set(0, L.saucerY, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  if (hasWoodStand) {
    const legGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.018 * S, 0.055 * S],
      [0.022 * S, L.standLegTopY - 0.014 * S],
      [0.015 * S, L.standLegTopY],
      [0, L.standLegTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.019 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of legAngles.entries()) {
      const lx = Math.cos(ang) * L.rStandLeg;
      const lz = Math.sin(ang) * L.rStandLeg;
      const leg = markNamedPart(makeMesh(`stand_leg_${idx + 1}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`stand_ferrule_${idx + 1}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      animGroup.add(leg, ferrule);

      const armY = L.standLegTopY - 0.036 * S;
      const inX = Math.cos(ang) * (L.rPotBelly - 0.016 * S);
      const inZ = Math.sin(ang) * (L.rPotBelly - 0.016 * S);
      makeStrutBetween(`stand_cradle_arm_${idx + 1}`, [lx, armY, lz], [inX, armY, inZ], 0.011 * S, matBrass, {
        parent: animGroup, embed: 0.012 * S
      });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const diagSpan = L.rStandLeg * 2.02;
    const stretcherAGeo = bakeConvexEdgeHighlight(makeRoundedBox(diagSpan, 0.024 * S, 0.026 * S, 0.006 * S, 1, L.smooth));
    const stretcherA = markNamedPart(makeMesh('stand_stretcher_a', stretcherAGeo, matWood));
    stretcherA.position.set(0, L.stretcherY, 0);
    stretcherA.rotation.y = Math.PI * 0.25;
    animGroup.add(stretcherA);

    const stretcherB = markNamedPart(makeMesh('stand_stretcher_b', stretcherAGeo, matWood));
    stretcherB.position.set(0, L.stretcherY - 0.010 * S, 0);
    stretcherB.rotation.y = -Math.PI * 0.25;
    animGroup.add(stretcherB);
    stretcherAGeo.dispose();
  } else {
    const padGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, L.padH + 0.005 * S], [0, L.padH + 0.005 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const pad = makeMesh(`pot_floor_pad_${i + 1}`, padGeo, matWood);
      pad.position.set(Math.cos(ang) * L.rSaucerBot * 0.72, 0, Math.sin(ang) * L.rSaucerBot * 0.72);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // 2. Primary Ceramic / Terracotta Pot Vessel & Secondary Hardware Trim
  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotBot * 1.08, L.hPot * 0.14],
    [L.rPotBelly, L.hPot * 0.48],
    [L.rPotBelly * 0.98, L.hPot * 0.72],
    [L.rPotNeck, L.hPot * 0.85],
    [L.rPotRim, L.hPot * 0.90],
    [L.rPotRim, L.hPot * 0.97],
    [L.rPotRim - 0.014 * S, L.hPot],
    [L.rPotInner, L.hPot],
    [L.rPotInner, L.hPot * 0.86],
    [L.rPotInner * 0.90, L.hPot * 0.62],
    [0, L.hPot * 0.62]
  ], 28);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  potMesh.position.set(0, L.potBotY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const rimCollarGeo = new THREE.TorusGeometry(L.rPotRim - 0.004 * S, 0.013 * S, 10, 28);
  const rimCollar = markNamedPart(makeMesh('pot_rim_collar', rimCollarGeo, matTrim));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.potBotY + L.hPot * 0.93, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rPotBelly + 0.004 * S, 0.009 * S, 8, 28);
  const bellyBand = markNamedPart(makeMesh('pot_belly_band', bandGeo, matTrim));
  bellyBand.rotation.x = Math.PI * 0.5;
  bellyBand.position.set(0, L.potBotY + L.hPot * 0.50, 0);
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const bossGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hY = L.potBotY + L.hPot * 0.68;
    const wallX = L.rPotBelly * 0.95;
    const handlePts = [
      [sgn * (wallX - 0.012 * S), hY + 0.042 * S, 0],
      [sgn * (wallX + 0.036 * S), hY + 0.032 * S, 0],
      [sgn * (wallX + 0.046 * S), hY, 0],
      [sgn * (wallX + 0.036 * S), hY - 0.032 * S, 0],
      [sgn * (wallX - 0.012 * S), hY - 0.042 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8, { profile: 'round', capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const bossTop = makeMesh(`pot_handle_boss_top_${tag}`, bossGeo, matBrass);
    bossTop.position.set(sgn * (wallX + 0.004 * S), hY + 0.042 * S, 0);
    const bossBot = makeMesh(`pot_handle_boss_bot_${tag}`, bossGeo, matBrass);
    bossBot.position.set(sgn * (wallX + 0.004 * S), hY - 0.042 * S, 0);
    animGroup.add(bossTop, bossBot);
  }
  bossGeo.dispose();

  // Front & Back Artisan Botanical Kiln Medallions
  const matMedallionDecal = makeCanvasDecal('mat_pot_kiln_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A32';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8D6BE';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.74, h * 0.48, w * 0.5, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.26, h * 0.48, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3A32';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

  const decalSize = L.hPot * 0.24;
  mountSurfaceDecal('pot_front_crest', potMesh, matMedallionDecal, [decalSize, decalSize], {
    face: '+z', shape: 'circle', offsetUV: [0, L.hPot * 0.04],
    surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('pot_back_stamp', potMesh, matMedallionDecal, [decalSize * 0.68, decalSize * 0.68], {
    face: '-z', shape: 'circle', offsetUV: [0, -L.hPot * 0.12],
    surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 3. Organic Soil Mound, River Pebbles & Asymmetric Garden Label Stake
  const soilGeo = makeSmoothBlob(L.rPotInner * 0.98, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = L.rPotInner * (0.56 + (i % 2) * 0.18);
    const peb = makeMesh(`pot_pebble_${i + 1}`, pebbleGeo, matPebble);
    peb.scale.set(0.9 + rand() * 0.45, 0.52 + rand() * 0.2, 0.85 + rand() * 0.4);
    peb.position.set(Math.cos(ang) * dist, L.soilY + 0.012 * S, Math.sin(ang) * dist);
    peb.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Hero Asymmetry: Wooden Botanical Label Stake tucked into right-front soil
  const tagStakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.125 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const tagStake = markNamedPart(makeMesh('pot_plant_tag', tagStakeGeo, matWood));
  tagStake.position.set(L.rPotInner * 0.48, L.soilY + 0.048 * S, L.rPotInner * 0.36);
  tagStake.rotation.set(0.14, -0.42, -0.18);
  animGroup.add(tagStake);
  tagStakeGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_pot_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6ECDC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B8258';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B5238';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLORA', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.68, w - 28);
  }, { width: 128, height: 128, roughness: 0.68, metalness: 0.0 });
  mountSurfaceDecal('pot_plant_tag_label', tagStake, matTagDecal, [0.042 * S, 0.052 * S], {
    face: '+z', offsetUV: [0, 0.018 * S], surfaceOffset: 0.0035 * S, parent: tagStake
  });

  // 4. Sculpted Botanical Foliage (Crown Hub + 7 Curved Stems + 7 Vinyl Leaves + 3 Buds)
  const crownGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 23
  });
  const crownMesh = markNamedPart(makeMesh('plant_stem_base', crownGeo, matStem));
  crownMesh.position.set(0, L.soilY + 0.022 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const leafPts2D = [
    [0, 0],
    [0.032 * S, 0.018 * S],
    [0.062 * S, 0.056 * S],
    [0.058 * S, 0.105 * S],
    [0.032 * S, 0.145 * S],
    [0, 0.172 * S],
    [-0.032 * S, 0.145 * S],
    [-0.058 * S, 0.105 * S],
    [-0.062 * S, 0.056 * S],
    [-0.032 * S, 0.018 * S]
  ];
  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts2D, 0.012 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  const stemConfigs = [
    { az: 0.15, h: 0.30, spread: 0.14, leafScale: 1.12, tilt: 0.72 },
    { az: 1.05, h: 0.26, spread: 0.16, leafScale: 1.02, tilt: 0.88 },
    { az: 1.98, h: 0.34, spread: 0.13, leafScale: 1.16, tilt: 0.64 },
    { az: 2.92, h: 0.24, spread: 0.17, leafScale: 0.96, tilt: 0.94 },
    { az: 3.85, h: 0.32, spread: 0.15, leafScale: 1.08, tilt: 0.70 },
    { az: 4.78, h: 0.25, spread: 0.16, leafScale: 0.98, tilt: 0.86 },
    { az: 5.58, h: 0.37, spread: 0.08, leafScale: 0.92, tilt: 0.42 }
  ];

  for (const [idx, cfg] of stemConfigs.entries()) {
    const dx = Math.cos(cfg.az);
    const dz = Math.sin(cfg.az);
    const hSpan = cfg.h * S;
    const rOut = cfg.spread * (potWidth / 0.42) * S;
    const p0 = [dx * 0.014 * S, L.soilY + 0.010 * S, dz * 0.014 * S];
    const p1 = [dx * rOut * 0.42, L.soilY + hSpan * 0.56, dz * rOut * 0.42];
    const p2 = [dx * rOut, L.soilY + hSpan, dz * rOut];
    const stemGeo = makeTaperedTube([p0, p1, p2], [0.010 * S, 0.008 * S, 0.006 * S], 10, 7, { capEnds: true });
    const stemMesh = makeMesh(`plant_stem_${idx + 1}`, stemGeo, matStem);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const leaf = markNamedPart(makeMesh(`plant_leaf_${idx + 1}`, leafGeo, matLeaf));
    leaf.position.set(p2[0] - dx * 0.010 * S, p2[1] - 0.008 * S, p2[2] - dz * 0.010 * S);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = Math.atan2(dx, dz);
    leaf.rotation.x = cfg.tilt + (rand() - 0.5) * 0.08;
    leaf.rotation.z = (rand() - 0.5) * 0.14;
    leaf.scale.setScalar(cfg.leafScale);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const budGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 3.4, scaleX: 0.88, scaleY: 1.24, scaleZ: 0.88, seed: 31
  });
  const budCoords = [
    [-0.055, 0.21, 0.045],
    [0.062, 0.24, -0.032],
    [-0.012, 0.27, -0.052]
  ];
  for (const [bi, [bx, by, bz]] of budCoords.entries()) {
    const pBot = [bx * 0.25 * S, L.soilY + 0.015 * S, bz * 0.25 * S];
    const pTop = [bx * S, L.soilY + by * S, bz * S];
    makeStrutBetween(`plant_bud_stalk_${bi + 1}`, pBot, pTop, [0.006 * S, 0.005 * S], matStem, { parent: animGroup });
    const bud = makeMesh(`plant_bud_${bi + 1}`, budGeo, matBud);
    bud.position.set(pTop[0], pTop[1] + 0.014 * S, pTop[2]);
    bud.rotation.set(0.18 * (bi - 1), bi * 1.1, -0.15 * (bi - 1));
    animGroup.add(bud);
  }
  budGeo.dispose();

  // 5. Optional Arched Brass Trellis, Twining Vine & Localized Night Dewdrop Lights
  if (hasTrellisArch) {
    const archPts = [];
    const archZ = -L.rPotInner * 0.34;
    const archSteps = 16;
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const ang = Math.PI * (1 - t);
      const ax = Math.cos(ang) * L.rTrellis;
      const ay = L.soilY - 0.030 * S + Math.sin(ang) * (L.trellisH + 0.030 * S);
      archPts.push([ax, ay, archZ]);
    }
    const trellisGeo = makeTaperedTube(archPts, 0.008 * S, 24, 8, { profile: 'round', capEnds: true });
    const trellisMesh = markNamedPart(makeMesh('pot_trellis_arch', trellisGeo, matBrass));
    animGroup.add(trellisMesh);
    trellisGeo.dispose();

    for (const [ri, frac] of [0.46, 0.72].entries()) {
      const sinV = frac;
      const cosV = Math.sqrt(Math.max(0.05, 1 - sinV * sinV));
      const ry = L.soilY - 0.030 * S + sinV * (L.trellisH + 0.030 * S);
      const rx = cosV * L.rTrellis;
      makeStrutBetween(`pot_trellis_rung_${ri + 1}`, [-rx, ry, archZ], [rx, ry, archZ], 0.0055 * S, matBrass, {
        parent: animGroup, embed: 0.006 * S
      });
    }

    const vinePts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const ang = Math.PI * (1 - t * 0.68);
      const rTwist = 0.015 * S;
      const vx = Math.cos(ang) * L.rTrellis + Math.cos(t * Math.PI * 5) * rTwist;
      const vy = L.soilY - 0.015 * S + Math.sin(ang) * (L.trellisH + 0.018 * S);
      const vz = archZ + Math.sin(t * Math.PI * 5) * rTwist;
      vinePts.push([vx, vy, vz]);
    }
    const vineGeo = makeTaperedTube(vinePts, [0.0065 * S, 0.005 * S, 0.004 * S], 18, 6, { capEnds: true });
    const vineMesh = makeMesh('pot_trellis_vine', vineGeo, matStem);
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const miniLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.022 * S, 0.018 * S], [0.018 * S, 0.048 * S], [0, 0.062 * S], [-0.018 * S, 0.048 * S], [-0.022 * S, 0.018 * S]
    ], 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const [li, ptIdx] of [3, 6, 9, 12].entries()) {
      const vp = vinePts[ptIdx];
      const mLeaf = makeMesh(`pot_vine_leaf_${li + 1}`, miniLeafGeo, matLeaf);
      mLeaf.position.set(vp[0], vp[1], vp[2]);
      mLeaf.rotation.set(0.35, (li % 2 === 0 ? 0.65 : -0.65), (li % 2 === 0 ? -0.45 : 0.45));
      animGroup.add(mLeaf);
    }
    miniLeafGeo.dispose();

    const orbGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [oi, frac] of [0.18, 0.34, 0.50, 0.66, 0.82].entries()) {
      const ang = Math.PI * (1 - frac);
      const ox = Math.cos(ang) * L.rTrellis;
      const oy = L.soilY - 0.030 * S + Math.sin(ang) * (L.trellisH + 0.030 * S) - 0.012 * S;
      const orb = makeMesh(`pot_trellis_light_${oi + 1}`, orbGeo, matGlow, false);
      orb.position.set(ox, oy, archZ + 0.010 * S);
      animGroup.add(orb);
    }
    orbGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.soilY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.soilY + (hasTrellisArch ? L.trellisH : 0.36 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_planter_main',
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