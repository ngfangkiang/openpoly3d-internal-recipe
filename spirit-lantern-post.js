// Asset: spirit_lantern_post | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'spirit_lantern_post',
  name: 'Spirit Lantern Post',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lantern', 'spirit', 'shrine', 'lamp', 'post', 'fantasy', 'lighting', 'mystical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lantern_vfx: 'Center of the primary spirit lantern chamber for aura or flame VFX',
    slot_1: 'Front stone plinth offering ledge for small relics, candles, or pickups',
    top_stack: 'Crown plinth cap behind the finial for small perches or spirit charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_shrine',
      options: ['vermilion_shrine', 'mossy_jade', 'obsidian_wisp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    armLayout: {
      type: 'select',
      group: 'structure',
      default: 'single_arm',
      options: ['single_arm', 'twin_arm', 'shrine_arch']
    },
    hasSpiritCharms: {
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
      label: 'Vermilion Shrine Post',
      values: { colorway: 'vermilion_shrine', accentColor: '', postHeight: 2.8, armLayout: 'single_arm', hasSpiritCharms: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mossy Lantern',
      values: { colorway: 'mossy_jade', accentColor: '', postHeight: 2.2, armLayout: 'single_arm', hasSpiritCharms: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Twin-Arm Beacon',
      values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', postHeight: 3.5, armLayout: 'twin_arm', hasSpiritCharms: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Spirit Glow',
      values: { colorway: 'obsidian_wisp', accentColor: '#00E5FF', postHeight: 2.9, armLayout: 'single_arm', hasSpiritCharms: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shrine Archway Lantern',
      values: { colorway: 'mossy_jade', accentColor: '#FF3B6B', postHeight: 3.1, armLayout: 'shrine_arch', hasSpiritCharms: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'shrine_stone_torii',
    'floating_spirit_brazier',
    'wooden_talisman_signpost',
    'mossy_offering_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_shrine', 'mossy_jade', 'obsidian_wisp'], 'vermilion_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.2, 3.6, 2.8);
  const armLayout = pick(options.armLayout, ['single_arm', 'twin_arm', 'shrine_arch'], 'single_arm');
  const hasSpiritCharms = options.hasSpiritCharms !== undefined ? Boolean(options.hasSpiritCharms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, armLayout, hasSpiritCharms, nightMode, scale: scaleVal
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
    vermilion_shrine: {
      wood: '#A63A2E',
      woodDark: '#5A2B24',
      stone: '#7A828E',
      iron: '#363D47',
      brass: '#D8A648',
      cloth: '#FFF3DC',
      tassel: '#C93B4B',
      glass: '#D6F5FF',
      wisp: '#00E5FF'
    },
    mossy_jade: {
      wood: '#6B523B',
      woodDark: '#473626',
      stone: '#6B7B72',
      iron: '#3A4248',
      brass: '#C9A452',
      cloth: '#F2ECD8',
      tassel: '#3B8C5A',
      glass: '#CCFCE8',
      wisp: '#4DFFBE'
    },
    obsidian_wisp: {
      wood: '#3E3A4A',
      woodDark: '#262330',
      stone: '#525866',
      iron: '#2B303A',
      brass: '#B8C4D0',
      cloth: '#EAE4F2',
      tassel: '#8A4FFF',
      glass: '#CBE8FF',
      wisp: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
  const wispHex = resolveHex(accentColor, pal.wisp);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH1 = 0.24 * S;
  const plinthH2 = 0.16 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.22 * S;
  const postW = 0.17 * S;
  const postTopY = plinthTopY + postH - plinthTopY;
  const armY = postTopY - 0.34 * S;
  const armReach = (armLayout === 'shrine_arch' ? 0.66 : 0.62) * S;
  const capRoofW = (armLayout === 'shrine_arch' ? 1.52 : 0.62) * S;
  const capRoofD = 0.56 * S;
  const capRoofH = 0.24 * S;
  const lanternW = (armLayout === 'shrine_arch' ? 0.36 : 0.30) * S;
  const lanternH = (armLayout === 'shrine_arch' ? 0.44 : 0.38) * S;
  const chainLen = 0.18 * S;
  const rChain = 0.011 * S;
  const rCore = lanternW * 0.24;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, postH, plinthH1, plinthH2, plinthTopY, rPlinthBot, rPlinthTop,
    postW, postTopY, armY, armReach, capRoofW, capRoofD, capRoofH,
    lanternW, lanternH, chainLen, rChain, rCore, smooth
  });

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_post_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
  });
  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_post_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_post_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    dayEmissive: wispHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: wispHex,
    nightEmissiveIntensity: 0.55,
    emissive: wispHex,
    emissiveIntensity: nightMode ? 0.55 : 0.08,
    nightUseAccent: true
  });
  const matSpiritCore = makeMat('mat_spirit_core', 'emissive_core', {
    color: wispHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: wispHex,
    emissiveIntensity: nightMode ? 1.85 : 0.42,
    dayEmissive: wispHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: wispHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  registerMaterialEffect(matSpiritCore, {
    pulseHz: 0.85,
    pulseAmpRange: [0.82, 1.18]
  });

  const matPlaqueDecal = makeCanvasDecal('mat_shrine_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9E7330';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPIRIT', w * 0.5, h * 0.34, w - 48);
    ctx2d.fillStyle = '#D8A648';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.68, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.68, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.12 });

  const matStoneCrestDecal = makeCanvasDecal('mat_stone_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#525864',
      primaryColor: '#D8A648',
      accentColor: '#FFF3DC',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.18, clipCircle: true });

  const matTalismanDecal = makeCanvasDecal('mat_talisman_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF5DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.moveTo(w * 0.28, h * 0.32);
    ctx2d.lineTo(w * 0.72, h * 0.32);
    ctx2d.moveTo(w * 0.30, h * 0.52);
    ctx2d.lineTo(w * 0.70, h * 0.46);
    ctx2d.moveTo(w * 0.32, h * 0.68);
    ctx2d.lineTo(w * 0.68, h * 0.74);
    ctx2d.stroke();
  }, {
    width: 128,
    height: 256,
    roughness: 0.78,
    metalness: 0.0,
    dayEmissive: wispHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: wispHex,
    nightEmissiveIntensity: 0.32,
    emissive: wispHex,
    emissiveIntensity: nightMode ? 0.32 : 0.0,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
    const wHex = rHex(applied.accentColor, p.wisp);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_wood_dark) matByName.mat_post_wood_dark.color.set(p.woodDark);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_post_cloth) matByName.mat_post_cloth.color.set(p.cloth);
    if (matByName.mat_post_tassel) matByName.mat_post_tassel.color.set(p.tassel);
    if (matByName.mat_lantern_glass) {
      matByName.mat_lantern_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lantern_glass, wHex, 0.08);
      setNightEmissive(matByName.mat_lantern_glass, wHex, 0.55);
    }
    if (matByName.mat_spirit_core) {
      matByName.mat_spirit_core.color.set(wHex);
      setDayEmissive(matByName.mat_spirit_core, wHex, 0.42);
      setNightEmissive(matByName.mat_spirit_core, wHex, 1.85);
    }
    if (matByName.mat_talisman_decal) {
      setDayEmissive(matByName.mat_talisman_decal, wHex, 0.0);
      setNightEmissive(matByName.mat_talisman_decal, wHex, 0.32);
    }
  });

  // ---- 1. Stepped Stone Plinth Base ----
  const plinthGroup = makeGroup('stone_plinth_group');
  animGroup.add(plinthGroup);

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot * 1.04, 0],
    [L.rPlinthBot, L.plinthH1 * 0.78],
    [L.rPlinthBot * 0.88, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('plinth_lower_base', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  plinthGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rPlinthTop * 1.08, L.plinthH1 - 0.015 * S],
    [L.rPlinthTop * 0.98, L.plinthTopY * 0.92],
    [L.rPlinthTop * 0.84, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper_collar', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  plinthGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const stoneBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH1 * 0.84, 0.14 * S, 0.016 * S, 2, L.smooth, 0.88));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const bx = Math.sin(ang) * (L.rPlinthBot * 0.82);
    const bz = Math.cos(ang) * (L.rPlinthBot * 0.82);
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, stoneBlockGeo, matStone);
    buttress.position.set(bx, L.plinthH1 * 0.42, bz);
    buttress.rotation.y = ang;
    plinthGroup.add(buttress);
  }
  stoneBlockGeo.dispose();

  const frontMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.028 * S, 0.010 * S, 2, 2.4));
  const frontMedallion = makeMesh('plinth_front_medallion', frontMedallionGeo, matBrass);
  frontMedallion.position.set(0, L.plinthH1 * 0.50, L.rPlinthBot * 0.96);
  plinthGroup.add(frontMedallion);
  frontMedallionGeo.dispose();

  mountSurfaceDecal('plinth_crest_decal', frontMedallion, matStoneCrestDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  for (let i = 0; i < 3; i++) {
    const pebbleR = (0.042 + i * 0.012) * S;
    const pebbleGeo = makeSmoothBlob(pebbleR, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 11 + i * 7
    });
    const ang = -0.85 + i * 2.15;
    const dist = L.rPlinthBot * 0.98 + pebbleR * 0.42;
    const pebble = makeMesh(`base_accent_stone_${i + 1}`, pebbleGeo, matStone);
    pebble.position.set(Math.sin(ang) * dist, pebbleR * 0.56, Math.cos(ang) * dist);
    pebble.rotation.set((rand() - 0.5) * 0.06, ang + rand() * 0.4, (rand() - 0.5) * 0.06);
    plinthGroup.add(pebble);
    pebbleGeo.dispose();
  }

  // ---- 2. Main Timber Post, Hardware Collars & Service Box ----
  const shaftGroup = makeGroup('post_shaft_group');
  animGroup.add(shaftGroup);

  const shaftH = L.postTopY - L.plinthTopY + 0.05 * S;
  const mainPostGeo = makeRoundedBox(L.postW, shaftH, L.postW, 0.022 * S, 2, L.smooth, 0.84);
  const mainPost = markNamedPart(makeMesh('post_main_shaft', mainPostGeo, matWood));
  mainPost.position.set(0, L.plinthTopY - 0.04 * S + shaftH * 0.5, 0);
  shaftGroup.add(mainPost);
  mainPostGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.14 * S, L.postW + 0.036 * S, 0.014 * S, 2, 2.4, 0.92));
  const baseShoe = markNamedPart(makeMesh('post_base_collar', shoeGeo, matIron));
  baseShoe.position.set(0, L.plinthTopY + 0.055 * S, 0);
  shaftGroup.add(baseShoe);
  shoeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const midBandY = L.plinthTopY + shaftH * 0.46;
  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.11 * S, L.postW + 0.026 * S, 0.010 * S, 2, 2.5));
  const midBand = markNamedPart(makeMesh('post_mid_band', midBandGeo, matIron));
  midBand.position.set(0, midBandY, 0);
  shaftGroup.add(midBand);
  midBandGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rx = Math.sin(ang) * (L.postW * 0.5 + 0.019 * S);
    const rz = Math.cos(ang) * (L.postW * 0.5 + 0.019 * S);
    const rvBot = makeMesh(`collar_rivet_bot_${i + 1}`, rivetGeo, matBrass);
    rvBot.position.set(rx, L.plinthTopY + 0.06 * S, rz);
    shaftGroup.add(rvBot);

    const rvMid = makeMesh(`collar_rivet_mid_${i + 1}`, rivetGeo, matBrass);
    rvMid.position.set(rx * 0.97, midBandY, rz * 0.97);
    shaftGroup.add(rvMid);
  }
  rivetGeo.dispose();

  // Front Spirit Plaque & Back Incense Service Box (4-View Detail)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.034 * S, 0.010 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('post_front_plaque', plaqueFrameGeo, matWoodDark));
  frontPlaque.position.set(0, midBandY + 0.22 * S, L.postW * 0.5 + 0.012 * S);
  shaftGroup.add(frontPlaque);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('post_plaque_decal', frontPlaque, matPlaqueDecal, [0.145 * S, 0.235 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: shaftGroup
  });

  const backBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.19 * S, 0.085 * S, 0.012 * S, 2, 2.5));
  const backBox = markNamedPart(makeMesh('post_back_incense_box', backBoxGeo, matWoodDark));
  backBox.position.set(0, midBandY - 0.18 * S, -(L.postW * 0.5 + 0.032 * S));
  shaftGroup.add(backBox);
  backBoxGeo.dispose();

  const backLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const backLatch = makeMesh('post_back_box_latch', backLatchGeo, matBrass);
  backLatch.position.set(0, midBandY - 0.16 * S, -(L.postW * 0.5 + 0.078 * S));
  shaftGroup.add(backLatch);
  backLatchGeo.dispose();

  // ---- 3. Post Crown Roof & Finial ----
  const roofBaseY = L.postTopY - 0.02 * S;
  const crownCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.38, 0.075 * S, L.postW * 1.38, 0.012 * S, 2, 2.3));
  const crownCollar = makeMesh('post_crown_collar', crownCollarGeo, matWoodDark);
  crownCollar.position.set(0, roofBaseY - 0.03 * S, 0);
  shaftGroup.add(crownCollar);
  crownCollarGeo.dispose();

  const capRoofGeo = makeFlaredRoof(L.capRoofW, L.capRoofH, L.capRoofD, 0.042 * S, 0.22, { ridgeAxis: 'x' });
  const capRoof = markNamedPart(makeMesh('post_crown_roof', capRoofGeo, matWoodDark));
  capRoof.position.set(0, roofBaseY, 0);
  shaftGroup.add(capRoof);
  capRoofGeo.dispose();

  const ridgeTopY = roofBaseY + evalFlaredRoofY(0, 0, L.capRoofW, L.capRoofH, L.capRoofD, 0.22, 'x');
  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capRoofW * 0.94, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  const ridgeBeam = makeMesh('post_roof_ridge', ridgeBeamGeo, matBrass);
  ridgeBeam.position.set(0, ridgeTopY + 0.014 * S, 0);
  shaftGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.044 * S, 0.04 * S],
    [0.062 * S, 0.095 * S],
    [0.028 * S, 0.155 * S],
    [0.008 * S, 0.215 * S],
    [0, 0.23 * S]
  ], 10));
  const finial = markNamedPart(makeMesh('post_crown_finial', finialGeo, matBrass));
  finial.position.set(0, ridgeTopY + 0.028 * S, 0);
  shaftGroup.add(finial);
  finialGeo.dispose();

  // ---- 4. Cantilevered Arm(s) & Lantern Builder ----
  const lanternMounts = [];

  if (armLayout === 'single_arm') {
    const armPts = [
      [0, L.armY, -0.02 * S],
      [0, L.armY + 0.015 * S, L.armReach * 0.45],
      [0, L.armY + 0.055 * S, L.armReach * 0.86],
      [0, L.armY + 0.115 * S, L.armReach + 0.06 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.052 * S, 0.046 * S, 0.038 * S, 0.024 * S], 14, 8, {
      profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('cantilever_arm_main', armGeo, matWood));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'cantilever_knee_brace',
      [0, L.armY - 0.36 * S, L.postW * 0.35],
      [0, L.armY + 0.015 * S, L.armReach * 0.56],
      [0.028 * S, 0.024 * S],
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.09 * S, 0.08 * S, 0.012 * S, 2, 2.5));
    const hookCollar = makeMesh('arm_tip_collar', hookCollarGeo, matBrass);
    hookCollar.position.set(0, L.armY + 0.058 * S, L.armReach * 0.88);
    animGroup.add(hookCollar);
    hookCollarGeo.dispose();

    lanternMounts.push({
      tag: 'main',
      anchor: [0, L.armY + 0.022 * S, L.armReach * 0.88],
      scaleMul: 1.0,
      isPrimary: true
    });
  } else if (armLayout === 'twin_arm') {
    for (const [idx, sx] of [[-1, -1], [1, 1]]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [0, L.armY, 0],
        [sx * L.armReach * 0.48, L.armY + 0.018 * S, 0],
        [sx * L.armReach * 0.88, L.armY + 0.055 * S, 0],
        [sx * (L.armReach + 0.06 * S), L.armY + 0.11 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.050 * S, 0.044 * S, 0.036 * S, 0.022 * S], 14, 8, {
        profile: 'rect', aspect: 1.12, normalHint: [0, 1, 0], capEnds: true
      });
      const armMesh = markNamedPart(makeMesh(`cantilever_arm_${sideTag}`, armGeo, matWood));
      animGroup.add(armMesh);
      armGeo.dispose();

      makeStrutBetween(
        `cantilever_brace_${sideTag}`,
        [sx * L.postW * 0.35, L.armY - 0.36 * S, 0],
        [sx * L.armReach * 0.56, L.armY + 0.018 * S, 0],
        [0.026 * S, 0.022 * S],
        matWoodDark,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.09 * S, 0.09 * S, 0.012 * S, 2, 2.5));
      const collar = makeMesh(`arm_tip_collar_${sideTag}`, collarGeo, matBrass);
      collar.position.set(sx * L.armReach * 0.88, L.armY + 0.055 * S, 0);
      animGroup.add(collar);
      collarGeo.dispose();

      lanternMounts.push({
        tag: sideTag,
        anchor: [sx * L.armReach * 0.88, L.armY + 0.020 * S, 0],
        scaleMul: 0.92,
        isPrimary: idx === 1
      });
    }
  } else {
    // shrine_arch: Wide curved overhead lintel beam + central hero hanging lantern
    const lintelPts = [
      [-L.armReach * 1.12, L.armY + 0.14 * S, 0],
      [-L.armReach * 0.55, L.armY + 0.05 * S, 0],
      [0, L.armY + 0.03 * S, 0],
      [L.armReach * 0.55, L.armY + 0.05 * S, 0],
      [L.armReach * 1.12, L.armY + 0.14 * S, 0]
    ];
    const lintelGeo = makeTaperedTube(lintelPts, [0.032 * S, 0.048 * S, 0.054 * S, 0.048 * S, 0.032 * S], 18, 8, {
      profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0], capEnds: true
    });
    const lintelMesh = markNamedPart(makeMesh('shrine_arch_lintel', lintelGeo, matWood));
    animGroup.add(lintelMesh);
    lintelGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `shrine_arch_brace_${sideTag}`,
        [sx * L.postW * 0.36, L.armY - 0.38 * S, 0],
        [sx * L.armReach * 0.62, L.armY + 0.05 * S, 0],
        [0.028 * S, 0.024 * S],
        matWoodDark,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
      const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, 0.055 * S], [0.018 * S, 0.095 * S], [0, 0.105 * S]
      ], 10));
      const bell = makeMesh(`shrine_side_bell_${sideTag}`, bellGeo, matBrass);
      bell.position.set(sx * L.armReach * 0.92, L.armY - 0.06 * S, 0);
      animGroup.add(bell);
      bellGeo.dispose();

      makeStrutBetween(
        `shrine_bell_cord_${sideTag}`,
        [sx * L.armReach * 0.92, L.armY + 0.10 * S, 0],
        [sx * L.armReach * 0.92, L.armY + 0.04 * S, 0],
        0.008 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Forward cantilevered stub from center of arch for clear hanging hero lantern
    makeStrutBetween(
      'shrine_arch_center_hook',
      [0, L.armY + 0.03 * S, 0],
      [0, L.armY + 0.03 * S, 0.42 * S],
      [0.040 * S, 0.030 * S],
      matWoodDark,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    lanternMounts.push({
      tag: 'main',
      anchor: [0, L.armY + 0.005 * S, 0.40 * S],
      scaleMul: 1.05,
      isPrimary: true
    });
  }

  let primaryLanternPivot = null;
  let primaryCorePivot = null;

  for (const mount of lanternMounts) {
    const mS = mount.scaleMul;
    const lw = L.lanternW * mS;
    const lh = L.lanternH * mS;
    const [ax, ay, az] = mount.anchor;

    const pivotName = mount.isPrimary ? 'lantern_pivot' : `lantern_${mount.tag}_pivot`;
    const lPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [ax, ay, az], {
      role: 'pendulum_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
    }));
    if (mount.isPrimary) primaryLanternPivot = lPivot;

    // Suspension ring & forged iron chain bridge (zero gap)
    const topRing = makeMesh(`lantern_hang_ring_${mount.tag}`, new THREE.TorusGeometry(0.026 * S * mS, 0.008 * S * mS, 6, 12), matIron);
    topRing.position.set(0, -0.014 * S * mS, 0);
    lPivot.add(topRing);

    const hoodTopY = -L.chainLen * mS;
    makeStrutBetween(
      `lantern_chain_${mount.tag}`,
      [0, -0.012 * S * mS, 0],
      [0, hoodTopY - 0.01 * S * mS, 0],
      L.rChain * mS,
      matIron,
      { embed: 0.014 * S * mS, radialSeg: 6, parent: lPivot }
    );

    // Lantern Hexagonal Pagoda Hood
    const hoodH = 0.13 * S * mS;
    const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [lw * 0.78, 0],
      [lw * 0.64, hoodH * 0.28],
      [lw * 0.36, hoodH * 0.72],
      [lw * 0.14, hoodH],
      [0, hoodH]
    ], 6)));
    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${mount.tag}`, hoodGeo, matIron));
    hoodMesh.position.set(0, hoodTopY - hoodH, 0);
    lPivot.add(hoodMesh);
    hoodGeo.dispose();

    const chamberTopY = hoodTopY - hoodH + 0.012 * S * mS;
    const chamberBotY = chamberTopY - lh;
    const chamberMidY = (chamberTopY + chamberBotY) * 0.5;

    // Upper & Lower Lantern Frame Collars
    const frameRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(lw * 1.04, 0.036 * S * mS, lw * 1.04, 0.008 * S * mS, 2, 2.5));
    const upperFrame = makeMesh(`lantern_frame_top_${mount.tag}`, frameRingGeo, matBrass);
    upperFrame.position.set(0, chamberTopY - 0.014 * S * mS, 0);
    lPivot.add(upperFrame);

    const lowerFrame = makeMesh(`lantern_frame_bot_${mount.tag}`, frameRingGeo, matBrass);
    lowerFrame.position.set(0, chamberBotY + 0.014 * S * mS, 0);
    lPivot.add(lowerFrame);
    frameRingGeo.dispose();

    // 4 Corner Mullion Struts
    const cornerOff = lw * 0.44;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_mullion_${mount.tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * cornerOff, chamberTopY - 0.01 * S * mS, sz * cornerOff],
          [sx * cornerOff, chamberBotY + 0.01 * S * mS, sz * cornerOff],
          0.012 * S * mS,
          matIron,
          { embed: 0.012 * S * mS, radialSeg: 6, parent: lPivot }
        );
      }
    }

    // Translucent Frosted Spirit Glass Chamber
    const glassGeo = makeRoundedBox(lw * 0.80, lh * 0.86, lw * 0.80, 0.022 * S * mS, 2, 2.2);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${mount.tag}`, glassGeo, matGlass, false));
    glassMesh.position.set(0, chamberMidY, 0);
    lPivot.add(glassMesh);
    glassGeo.dispose();

    // Standard Energy Core Node (core_pivot) & Spirit Flame Wisp
    const corePivotName = mount.isPrimary ? 'core_pivot' : `core_${mount.tag}_pivot`;
    const cPivot = markNamedPart(mountPivotAtLocal(corePivotName, lPivot, [0, chamberMidY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.1 }
    }));
    if (mount.isPrimary) primaryCorePivot = cPivot;

    const rFlame = L.rCore * mS;
    const flameGeo = makeFaceted(makeLatheProfile([
      [0, -rFlame * 1.15],
      [rFlame * 0.72, -rFlame * 0.65],
      [rFlame * 1.05, -rFlame * 0.10],
      [rFlame * 0.68, rFlame * 0.68],
      [rFlame * 0.20, rFlame * 1.35],
      [0, rFlame * 1.55]
    ], 7));
    const flameMesh = markNamedPart(makeMesh(`spirit_flame_core_${mount.tag}`, flameGeo, matSpiritCore, false));
    cPivot.add(flameMesh);
    flameGeo.dispose();

    // Bottom Brass Drop Finial & Silk Tassel
    const dropCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.075 * S * mS],
      [0.028 * S * mS, -0.045 * S * mS],
      [lw * 0.36, 0],
      [0, 0]
    ], 8));
    const dropCup = makeMesh(`lantern_drop_cup_${mount.tag}`, dropCupGeo, matBrass);
    dropCup.position.set(0, chamberBotY + 0.004 * S * mS, 0);
    lPivot.add(dropCup);
    dropCupGeo.dispose();

    const tasselLen = 0.22 * S * mS;
    const tasselGeo = makeTaperedTube(
      [
        [0, chamberBotY - 0.065 * S * mS, 0],
        [0.008 * S * mS, chamberBotY - 0.065 * S * mS - tasselLen * 0.5, 0.006 * S * mS],
        [0, chamberBotY - 0.065 * S * mS - tasselLen, 0]
      ],
      [0.014 * S * mS, 0.028 * S * mS, 0.018 * S * mS],
      10, 8, { capEnds: true }
    );
    const tasselMesh = makeMesh(`lantern_tassel_${mount.tag}`, tasselGeo, matTassel);
    lPivot.add(tasselMesh);
    tasselGeo.dispose();
  }

  // ---- 5. Optional Spirit Charms (Shimenawa Rope, Ofuda Talismans & Floating Wisps) ----
  if (hasSpiritCharms) {
    const ropeY = L.armY - 0.56 * S;
    const ropePts = [];
    const ropeSegs = 12;
    const rRopeRing = L.postW * 0.66;
    for (let i = 0; i < ropeSegs; i++) {
      const a = (i / ropeSegs) * Math.PI * 2;
      ropePts.push([Math.sin(a) * rRopeRing, ropeY + Math.sin(a * 3) * 0.008 * S, Math.cos(a) * rRopeRing]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.024 * S, 18, 7, { closed: true });
    const ropeMesh = markNamedPart(makeMesh('spirit_shimenawa_rope', ropeGeo, matCloth));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const shidePts = [
      [-0.020 * S, 0], [0.020 * S, 0],
      [0.032 * S, -0.055 * S], [0.006 * S, -0.055 * S],
      [0.026 * S, -0.115 * S], [-0.012 * S, -0.115 * S],
      [0.010 * S, -0.175 * S], [-0.026 * S, -0.175 * S],
      [-0.006 * S, -0.115 * S], [-0.030 * S, -0.055 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 3; i++) {
      const ang = -0.65 + i * 0.65;
      const shide = makeMesh(`spirit_shide_charm_${i + 1}`, shideGeo, matCloth);
      shide.position.set(Math.sin(ang) * (rRopeRing + 0.012 * S), ropeY - 0.012 * S, Math.cos(ang) * (rRopeRing + 0.012 * S));
      shide.rotation.y = ang;
      animGroup.add(shide);
    }
    shideGeo.dispose();

    // Twin Ofuda Paper Talismans hanging from the upper arm
    const ofudaGeo = makeRoundedBox(0.068 * S, 0.165 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [oi, ox, oy, oz] of [[1, 0.065 * S, L.armY - 0.095 * S, L.postW * 0.52], [2, -0.065 * S, L.armY - 0.115 * S, -L.postW * 0.52]]) {
      const ofuda = makeMesh(`spirit_ofuda_scroll_${oi}`, ofudaGeo, matCloth);
      ofuda.position.set(ox, oy, oz);
      ofuda.rotation.set(0.05 * oi, oi === 1 ? 0.18 : Math.PI - 0.18, (oi === 1 ? -1 : 1) * 0.08);
      animGroup.add(ofuda);

      mountSurfaceDecal(`spirit_ofuda_sigil_${oi}`, ofuda, matTalismanDecal, [0.056 * S, 0.145 * S], {
        face: '+z',
        surfaceOffset: 0.003 * S,
        parent: ofuda
      });
    }
    ofudaGeo.dispose();

    // Levitating Spirit Wisp Orbs (marked allowFloat for VFX)
    const rWisp = 0.036 * S;
    const wispGeo = makeFaceted(new THREE.OctahedronGeometry(rWisp, 0));
    const wispOffsets = [
      [0.34 * S, L.armY - 0.24 * S, 0.34 * S],
      [-0.30 * S, L.armY + 0.16 * S, 0.22 * S]
    ];
    for (let i = 0; i < wispOffsets.length; i++) {
      const [wx, wy, wz] = wispOffsets[i];
      const wisp = makeMesh(`floating_spirit_wisp_${i + 1}`, wispGeo, matSpiritCore, false);
      wisp.position.set(wx, wy, wz);
      wisp.rotation.set(0.4 * i, 0.8 * i, 0.3);
      wisp.userData.allowFloat = true;
      animGroup.add(wisp);
    }
    wispGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  if (primaryCorePivot) {
    addSocket('lantern_vfx', primaryCorePivot, [0, 0, 0], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_trail']
    });
  }
  addSocket('slot_1', animGroup, [0, L.plinthH1, L.rPlinthBot * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, ridgeTopY + 0.035 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_post_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftGroup, {
    name: 'col_post_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (primaryLanternPivot) {
    addAutoCollider(primaryLanternPivot, {
      name: 'col_lantern_head',
      type: 'sphere',
      parentNode: primaryLanternPivot,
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