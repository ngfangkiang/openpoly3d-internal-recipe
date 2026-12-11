// Asset: bamboo_fountain | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Zen Shishi-Odoshi bamboo water fountain diorama with articulated rocker hinge & optional stone lantern
// Archetype: nature_structure | Rig: static_diorama | Shading: hybrid

export const meta = {
  id: 'bamboo_fountain',
  name: 'Zen Bamboo Fountain',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_feature', 'garden_diorama', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['japan', 'zen', 'bamboo', 'fountain', 'shishi_odoshi', 'garden', 'water', 'feudal_japan', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front gravel approach edge for stepping stones or garden frogs',
    basin_water_fx: 'Center of the carved stone water basin for ripples, mist, or floating petals',
    plinth_accent_slot: 'Front-left zen gravel corner for bonsai pots, incense burners, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spring_jade',
      options: ['spring_jade', 'autumn_maple', 'moss_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasStoneLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockerTilt: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spring Jade Shishi-Odoshi',
      values: { colorway: 'spring_jade', accentColor: '', basinWidth: 1.15, hasStoneLantern: true, rockerTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Courtyard Basin',
      values: { colorway: 'moss_granite', accentColor: '', basinWidth: 0.90, hasStoneLantern: false, rockerTilt: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Autumn Garden',
      values: { colorway: 'autumn_maple', accentColor: '', basinWidth: 1.45, hasStoneLantern: true, rockerTilt: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Lantern Fountain',
      values: { colorway: 'spring_jade', accentColor: '#FF9E2C', basinWidth: 1.20, hasStoneLantern: true, rockerTilt: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Pouring Basin',
      values: { colorway: 'autumn_maple', accentColor: '#FF8A80', basinWidth: 1.30, hasStoneLantern: false, rockerTilt: 0.9, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'japanese_stone_lantern',
    'zen_koi_pond_bridge',
    'bonsai_maple_planter',
    'bamboo_garden_fence'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFlaredRoof,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spring_jade', 'autumn_maple', 'moss_granite'], 'spring_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinWidth = clamp(options.basinWidth, 0.90, 1.45, 1.15);
  const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
  const rockerTilt = clamp(options.rockerTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinWidth, hasStoneLantern, rockerTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    spring_jade: {
      bamboo: '#6DA848',
      bambooNode: '#8BC25E',
      stone: '#7A828C',
      stoneDark: '#575E68',
      plinthWood: '#6E4726',
      gravel: '#DDD5C7',
      moss: '#4D8E40',
      foliage: '#58A644',
      water: '#68C8D4',
      waterDeep: '#2A7885',
      blossom: '#FF9EB5',
      glow: '#FF9E2C'
    },
    autumn_maple: {
      bamboo: '#8AA048',
      bambooNode: '#B0BA5E',
      stone: '#7D7670',
      stoneDark: '#59534E',
      plinthWood: '#5E3820',
      gravel: '#E2D4C0',
      moss: '#6A843B',
      foliage: '#C94A38',
      water: '#62BCC8',
      waterDeep: '#2B6875',
      blossom: '#FFB347',
      glow: '#FF8A2B'
    },
    moss_granite: {
      bamboo: '#5B8F46',
      bambooNode: '#76A65C',
      stone: '#6E777A',
      stoneDark: '#4B5357',
      plinthWood: '#564233',
      gravel: '#CFCBC2',
      moss: '#3E7A3C',
      foliage: '#448248',
      water: '#5BB6BE',
      waterDeep: '#245F69',
      blossom: '#F5EFE0',
      glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.spring_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = (basinWidth + 0.50) * S;
  const plinthH = 0.095 * S;
  const plinthD = 1.28 * S;
  const gravelH = 0.032 * S;
  const plinthTopY = plinthH + gravelH - 0.008 * S;
  const rBasin = basinWidth * 0.30 * S;
  const basinH = 0.32 * S;
  const basinZ = 0.14 * S;
  const waterY = plinthTopY + basinH * 0.76;
  const feederZ = basinZ - rBasin - 0.13 * S;
  const feederH = 0.78 * S;
  const spoutY = plinthTopY + feederH - 0.11 * S;
  const rockerPivotY = plinthTopY + 0.42 * S;
  const rockerPivotZ = basinZ - rBasin * 0.42;
  const supportSpanX = 0.165 * S;
  const rRocker = 0.036 * S;
  const tiltRad = -0.24 + rockerTilt * 0.56;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD, gravelH, plinthTopY,
    rBasin, basinH, basinZ, waterY,
    feederZ, feederH, spoutY,
    rockerPivotY, rockerPivotZ, supportSpanX, rRocker, tiltRad,
    hasStoneLantern
  });

  const matPlinthWood = makeMat('mat_fountain_wood', 'wood_natural', { color: pal.plinthWood, roughness: 0.74, metalness: 0.03 });
  const matGravel = makeMat('mat_fountain_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.90, metalness: 0.01 });
  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
  const matStoneDark = makeMat('mat_fountain_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.88, metalness: 0.02 });
  const matBamboo = makeMat('mat_fountain_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.44, metalness: 0.04 });
  const matBambooNode = makeMat('mat_fountain_bamboo_node', 'secondary_trim', { color: pal.bambooNode, roughness: 0.56, metalness: 0.03 });
  const matTwine = makeMat('mat_fountain_twine', 'cloth_accent', { color: '#2B2623', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
  const matMoss = makeMat('mat_fountain_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
  const matFoliage = makeMat('mat_fountain_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.68, metalness: 0.02 });
  const matBlossom = makeMat('mat_fountain_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.46, metalness: 0.02 });
  const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matWaterDeep = makeMat('mat_fountain_water_deep', 'primary_surface', { color: pal.waterDeep, roughness: 0.18, metalness: 0.08 });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_fountain_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spring_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_wood) matByName.mat_fountain_wood.color.set(p.plinthWood);
    if (matByName.mat_fountain_gravel) matByName.mat_fountain_gravel.color.set(p.gravel);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_stone_dark) matByName.mat_fountain_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_fountain_bamboo) matByName.mat_fountain_bamboo.color.set(p.bamboo);
    if (matByName.mat_fountain_bamboo_node) matByName.mat_fountain_bamboo_node.color.set(p.bambooNode);
    if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
    if (matByName.mat_fountain_foliage) matByName.mat_fountain_foliage.color.set(p.foliage);
    if (matByName.mat_fountain_blossom) matByName.mat_fountain_blossom.color.set(p.blossom);
    if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
    if (matByName.mat_fountain_water_deep) matByName.mat_fountain_water_deep.color.set(p.waterDeep);
    if (matByName.mat_fountain_lantern_glow) {
      matByName.mat_fountain_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_fountain_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Zen Garden Plinth & Raked Gravel Bed
  const plinthMesh = markNamedPart(makeMesh(
    'fountain_plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, roleProfile.smoothness || 2.45, 0.96),
    matPlinthWood
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const gravelW = L.plinthW - 0.10 * S;
  const gravelD = L.plinthD - 0.10 * S;
  const gravelMesh = markNamedPart(makeMesh(
    'fountain_gravel_bed',
    makeRoundedBox(gravelW, L.gravelH, gravelD, 0.014 * S, 2, 2.4),
    matGravel
  ));
  gravelMesh.position.set(0, L.plinthH + L.gravelH * 0.5 - 0.008 * S, 0);
  animGroup.add(gravelMesh);

  const rakedSandMat = makeCanvasDecal('mat_zen_raked_sand', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 120, 106, 0.42)';
    ctx2d.lineWidth = 5;
    for (let y = 26; y < h - 20; y += 26) {
      ctx2d.beginPath();
      for (let x = 16; x <= w - 16; x += 16) {
        const wave = Math.sin((x / w) * Math.PI * 4) * 5;
        if (x === 16) ctx2d.moveTo(x, y + wave);
        else ctx2d.lineTo(x, y + wave);
      }
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(115, 106, 94, 0.52)';
    ctx2d.lineWidth = 4;
    for (const r of [90, 118, 146]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.56, r, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0 });
  mountSurfaceDecal('zen_raked_sand_decal', gravelMesh, rakedSandMat, [gravelW * 0.88, gravelD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front Wood Plaque with East Asian Wadang Motif
  const plaqueFrame = makeMesh('fountain_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.5)), matBrass);
  plaqueFrame.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(plaqueFrame);

  const wadangMat = makeCanvasDecal('mat_fountain_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.plinthWood, primaryColor: '#E6B84C', accentColor: pal.bamboo });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('fountain_wadang_crest', plaqueFrame, wadangMat, [0.20 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Carved Hollow Tsukubai Stone Water Basin
  const rInner = L.rBasin * 0.76;
  const basinProfile = [
    [0, 0],
    [L.rBasin * 0.78, 0],
    [L.rBasin * 0.94, L.basinH * 0.18],
    [L.rBasin * 1.02, L.basinH * 0.52],
    [L.rBasin * 0.98, L.basinH * 0.88],
    [L.rBasin * 0.88, L.basinH],
    [rInner * 1.03, L.basinH * 0.98],
    [rInner * 0.96, L.basinH * 0.72],
    [rInner * 0.88, L.basinH * 0.28],
    [0, L.basinH * 0.24]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, 18));
  const basinMesh = markNamedPart(makeMesh('stone_water_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.plinthTopY - 0.015 * S, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const deepBedGeo = makeLatheProfile([[0, 0], [rInner * 0.90, 0], [rInner * 0.92, 0.025 * S], [0, 0.025 * S]], 16);
  const deepBedMesh = makeMesh('basin_water_bed', deepBedGeo, matWaterDeep, false);
  deepBedMesh.position.set(0, L.plinthTopY + L.basinH * 0.24, L.basinZ);
  animGroup.add(deepBedMesh);
  deepBedGeo.dispose();

  const waterGeo = makeLatheProfile([[0, 0], [rInner * 0.97, 0], [rInner * 0.97, 0.018 * S], [0, 0.018 * S]], 18);
  const waterMesh = markNamedPart(makeMesh('basin_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.012 * S, L.basinZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  for (const [ri, rRad] of [[1, 0.055 * S], [2, 0.105 * S]]) {
    const rip = makeMesh(`water_ripple_${ri}`, new THREE.TorusGeometry(rRad, 0.0055 * S, 6, 16), matWater, false);
    rip.rotation.x = Math.PI * 0.5;
    rip.position.set(0, L.waterY + 0.007 * S, L.basinZ + 0.07 * S);
    animGroup.add(rip);
  }

  // Floating lotus/maple leaf + tiny blossom on water surface
  const leafGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.14, scaleZ: 1.05, seed: 11 });
  const leafMesh = makeMesh('basin_floating_leaf', leafGeo, matFoliage, false);
  leafMesh.position.set(L.rBasin * 0.34, L.waterY + 0.006 * S, L.basinZ - 0.05 * S);
  leafMesh.rotation.y = 0.55;
  animGroup.add(leafMesh);
  leafGeo.dispose();

  const blossomGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 17 });
  const blossomMesh = makeMesh('basin_floating_blossom', blossomGeo, matBlossom, false);
  blossomMesh.position.set(L.rBasin * 0.36, L.waterY + 0.016 * S, L.basinZ - 0.04 * S);
  animGroup.add(blossomMesh);
  blossomGeo.dispose();

  // 3. Rear Bamboo Water Feeder Post, Spout, Lashings & Pouring Water Arc
  const rFeeder = 0.044 * S;
  const feederProfile = [
    [0, 0], [rFeeder * 1.08, 0],
    [rFeeder, L.feederH * 0.24], [rFeeder * 1.14, L.feederH * 0.27], [rFeeder, L.feederH * 0.30],
    [rFeeder * 0.96, L.feederH * 0.58], [rFeeder * 1.11, L.feederH * 0.61], [rFeeder * 0.96, L.feederH * 0.64],
    [rFeeder * 0.94, L.feederH * 0.94], [rFeeder * 1.06, L.feederH * 0.97], [rFeeder * 0.90, L.feederH],
    [0, L.feederH]
  ];
  const feederGeo = makeLatheProfile(feederProfile, 14);
  const feederPost = markNamedPart(makeMesh('bamboo_feeder_post', feederGeo, matBamboo));
  feederPost.position.set(0, L.plinthTopY - 0.025 * S, L.feederZ);
  animGroup.add(feederPost);
  feederGeo.dispose();

  const spoutLen = (L.rockerPivotZ + 0.14 * S) - L.feederZ;
  const rSpout = 0.026 * S;
  const spoutProfile = [
    [0, -0.06 * S], [rSpout, -0.06 * S],
    [rSpout, spoutLen * 0.42], [rSpout * 1.15, spoutLen * 0.46], [rSpout, spoutLen * 0.50],
    [rSpout * 0.96, spoutLen * 0.92], [rSpout * 0.72, spoutLen],
    [0, spoutLen]
  ];
  const spoutGeo = makeLatheProfile(spoutProfile, 12);
  const spoutMesh = markNamedPart(makeMesh('bamboo_spout_tube', spoutGeo, matBamboo));
  spoutMesh.position.set(0, L.spoutY, L.feederZ);
  spoutMesh.rotation.x = Math.PI * 0.5 + 0.10;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Rear intake elbow & stone drain detail (back_34 polish)
  const backElbowGeo = makeTaperedTube(
    [[0, L.plinthTopY - 0.01 * S, L.feederZ - 0.14 * S], [0, L.plinthTopY + 0.14 * S, L.feederZ - 0.10 * S], [0, L.plinthTopY + 0.22 * S, L.feederZ + 0.01 * S]],
    [0.026 * S, 0.024 * S, 0.022 * S],
    10, 10
  );
  animGroup.add(makeMesh('bamboo_rear_intake', backElbowGeo, matBambooNode));
  backElbowGeo.dispose();

  const lashRingGeo = new THREE.TorusGeometry(rFeeder * 1.16, 0.0085 * S, 6, 14);
  for (const [li, ly, rx, rz] of [[1, L.spoutY + 0.015 * S, 0.45, 0], [2, L.spoutY - 0.015 * S, -0.45, 0]]) {
    const lash = makeMesh(`spout_twine_lash_${li}`, lashRingGeo, matTwine);
    lash.position.set(0, ly, L.feederZ + 0.01 * S);
    lash.rotation.set(rx, 0, rz);
    animGroup.add(lash);
  }
  lashRingGeo.dispose();

  const spoutTipZ = L.feederZ + Math.cos(0.10) * spoutLen;
  const spoutTipY = L.spoutY - Math.sin(0.10) * spoutLen;
  const streamGeo = makeTaperedTube(
    [
      [0, spoutTipY - 0.005 * S, spoutTipZ - 0.01 * S],
      [0, (spoutTipY + L.rockerPivotY) * 0.5 + 0.02 * S, spoutTipZ + 0.035 * S],
      [0, L.rockerPivotY + 0.01 * S, spoutTipZ + 0.055 * S]
    ],
    [0.012 * S, 0.010 * S, 0.014 * S],
    10, 8
  );
  const waterStream = markNamedPart(makeMesh('water_stream_spout', streamGeo, matWater, false));
  animGroup.add(waterStream);
  streamGeo.dispose();

  // 4. Twin Forked Bamboo Support Posts & Brass Axle Pin
  const supH = (L.rockerPivotY - L.plinthTopY) + 0.065 * S;
  const rSup = 0.024 * S;
  const supProfile = [
    [0, 0], [rSup * 1.08, 0],
    [rSup, supH * 0.44], [rSup * 1.16, supH * 0.48], [rSup, supH * 0.52],
    [rSup * 0.96, supH * 0.94], [rSup * 1.10, supH], [0, supH]
  ];
  const supGeo = makeLatheProfile(supProfile, 12);
  const supCollarGeo = new THREE.TorusGeometry(rSup * 1.14, 0.007 * S, 6, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`support_post_${tag}`, supGeo, matBamboo));
    post.position.set(sgn * L.supportSpanX, L.plinthTopY - 0.02 * S, L.rockerPivotZ);
    animGroup.add(post);

    const collar = makeMesh(`support_twine_${tag}`, supCollarGeo, matTwine);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(sgn * L.supportSpanX, L.rockerPivotY - 0.028 * S, L.rockerPivotZ);
    animGroup.add(collar);
  }
  supGeo.dispose();
  supCollarGeo.dispose();

  makeStrutBetween(
    'rocker_axle_pin',
    [-L.supportSpanX - 0.015 * S, L.rockerPivotY, L.rockerPivotZ],
    [L.supportSpanX + 0.015 * S, L.rockerPivotY, L.rockerPivotZ],
    0.011 * S, matBrass, { parent: animGroup, embed: 0.01 * S }
  );

  // 5. Articulated Shishi-Odoshi Rocking Bamboo Tube (Zeroed Pivot + Offset Sink)
  const rockerPivot = markNamedPart(mountPivotAtLocal('bamboo_rocker_pivot', animGroup, [0, L.rockerPivotY, L.rockerPivotZ], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 28] },
    defaultOpenRatio: rockerTilt
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const rearLen = 0.24 * S;
  const frontLen = 0.28 * S;
  const rockerProfile = [
    [0, -rearLen], [L.rRocker * 0.94, -rearLen],
    [L.rRocker * 1.02, -rearLen * 0.85], [L.rRocker * 1.14, -rearLen * 0.36], [L.rRocker, -rearLen * 0.28],
    [L.rRocker, frontLen * 0.36], [L.rRocker * 1.15, frontLen * 0.42], [L.rRocker, frontLen * 0.48],
    [L.rRocker * 0.96, frontLen * 0.88], [L.rRocker * 0.72, frontLen],
    [0, frontLen * 0.86]
  ];
  const rockerGeo = makeLatheProfile(rockerProfile, 14);
  const rockerTube = markNamedPart(makeMesh('bamboo_rocker_tube', rockerGeo, matBamboo));
  rockerTube.rotation.x = Math.PI * 0.5;
  rockerOffset.add(rockerTube);
  rockerGeo.dispose();

  const rockerBand = makeMesh('rocker_pivot_band', new THREE.TorusGeometry(L.rRocker * 1.12, 0.008 * S, 6, 14), matTwine);
  rockerOffset.add(rockerBand);

  const rockerCap = makeMesh('rocker_rear_cap', makeRoundedBox(L.rRocker * 1.7, L.rRocker * 1.7, 0.018 * S, 0.006 * S, 1, 2.5), matBambooNode);
  rockerCap.position.set(0, 0, -rearLen - 0.004 * S);
  rockerOffset.add(rockerCap);

  if (rockerTilt > 0.35) {
    const pourGeo = makeTaperedTube(
      [[0, -0.01 * S, frontLen - 0.01 * S], [0, -0.09 * S, frontLen + 0.05 * S], [0, -0.20 * S, frontLen + 0.08 * S]],
      [0.014 * S, 0.012 * S, 0.018 * S],
      8, 8
    );
    rockerOffset.add(makeMesh('rocker_pour_stream', pourGeo, matWater, false));
    pourGeo.dispose();
  }

  // Basalt Strike Stone (Kakei) cleanly beneath rear heel of rocker at rest
  const strikeRestY = L.rockerPivotY - rearLen * Math.sin(0.24) - L.rRocker;
  const strikeH = Math.max(0.14 * S, strikeRestY - L.plinthTopY + 0.01 * S);
  const strikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: (strikeH / (0.16 * S)), scaleZ: 1.05, seed: 23
  })));
  const strikeStone = markNamedPart(makeMesh('kakei_strike_stone', strikeGeo, matStoneDark));
  strikeStone.position.set(0, L.plinthTopY + strikeH * 0.46, L.rockerPivotZ - rearLen * 0.84);
  animGroup.add(strikeStone);
  strikeGeo.dispose();

  // 6. Hero Asymmetric Left-Rear Live Bamboo Stalk Cluster & River Stones
  const stalkBaseX = L.plinthW * 0.32;
  const stalkBaseZ = -L.plinthD * 0.25;
  const leafPuffGeo = makeSmoothBlob(0.085 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.05, seed: 31 });
  for (const [si, dx, dz, hMult, rMult, leanX, leanZ] of [
    [1, 0, 0, 1.05, 1.0, 0.04, -0.03],
    [2, -0.075 * S, 0.055 * S, 0.86, 0.82, -0.05, 0.04],
    [3, 0.065 * S, 0.048 * S, 0.72, 0.76, 0.06, 0.05]
  ]) {
    const sh = 0.84 * hMult * S;
    const rSt = 0.020 * rMult * S;
    const stProf = [
      [0, 0], [rSt * 1.1, 0],
      [rSt, sh * 0.30], [rSt * 1.16, sh * 0.33], [rSt, sh * 0.36],
      [rSt * 0.94, sh * 0.65], [rSt * 1.12, sh * 0.68], [rSt * 0.94, sh * 0.71],
      [rSt * 0.86, sh], [0, sh]
    ];
    const stGeo = makeLatheProfile(stProf, 10);
    const stMesh = makeMesh(`bamboo_stalk_${si}`, stGeo, matBamboo);
    stMesh.position.set(stalkBaseX + dx, L.plinthTopY - 0.02 * S, stalkBaseZ + dz);
    stMesh.rotation.set(leanZ, 0, leanX);
    animGroup.add(stMesh);
    stGeo.dispose();

    for (const [fi, fOffY, fOffX, fOffZ, fScale] of [[1, 0.92, -0.04, 0.03, 1.0], [2, 0.76, 0.05, -0.02, 0.82]]) {
      const puff = makeMesh(`bamboo_leaf_puff_${si}_${fi}`, leafPuffGeo, matFoliage);
      puff.position.set(
        stalkBaseX + dx - Math.sin(leanX) * sh * fOffY + fOffX * S,
        L.plinthTopY + sh * fOffY,
        stalkBaseZ + dz + Math.sin(leanZ) * sh * fOffY + fOffZ * S
      );
      puff.scale.setScalar(fScale);
      puff.rotation.set(0.15 * fi, 0.9 * si + fi, -0.12 * si);
      animGroup.add(puff);
    }
  }
  leafPuffGeo.dispose();

  // River Stones & Moss Cushions around Basin (Front, Sides & Back-3/4)
  const stoneSpecs = [
    [1, L.rBasin + 0.14 * S, L.basinZ + 0.18 * S, 0.095 * S, 1.25, 0.62, 1.05, true],
    [2, -L.rBasin - 0.12 * S, L.basinZ + 0.22 * S, 0.082 * S, 1.18, 0.56, 0.95, true],
    [3, L.rBasin * 0.82, L.feederZ - 0.08 * S, 0.088 * S, 1.20, 0.68, 1.12, true],
    [4, -L.rBasin * 0.52, L.feederZ - 0.11 * S, 0.076 * S, 1.15, 0.58, 1.02, false]
  ];
  for (const [bi, bx, bz, br, sx, sy, sz, hasMoss] of stoneSpecs) {
    const cx = clamp(bx, -gravelW * 0.44, gravelW * 0.44, bx);
    const cz = clamp(bz, -gravelD * 0.44, gravelD * 0.44, bz);
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + bi * 7
    })));
    const rock = makeMesh(`river_stone_${bi}`, rGeo, bi % 2 === 0 ? matStoneDark : matStone);
    rock.position.set(cx, L.plinthTopY + br * sy * 0.48, cz);
    rock.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(rock);
    rGeo.dispose();

    if (hasMoss) {
      const mGeo = makeSmoothBlob(br * 0.72, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: sx * 0.9, scaleY: sy * 0.48, scaleZ: sz * 0.85, seed: 70 + bi });
      const moss = makeMesh(`stone_moss_${bi}`, mGeo, matMoss, false);
      moss.position.set(cx, L.plinthTopY + br * sy * 0.92, cz);
      animGroup.add(moss);
      mGeo.dispose();
    }
  }

  // 7. Optional Asymmetric Miniature Stone Garden Lantern (Toro) on Right-Rear Quadrant
  if (L.hasStoneLantern) {
    const lanX = clamp(-L.plinthW * 0.30, -gravelW * 0.38, -L.rBasin - 0.14 * S, -L.plinthW * 0.30);
    const lanZ = clamp(-L.plinthD * 0.23, -gravelD * 0.36, -0.10 * S, -L.plinthD * 0.23);

    const lanBase = makeMesh('toro_lantern_base', makeRoundedBox(0.24 * S, 0.065 * S, 0.24 * S, 0.016 * S, 2, 2.5, 0.90), matStone);
    lanBase.position.set(lanX, L.plinthTopY + 0.028 * S, lanZ);
    animGroup.add(lanBase);

    const pilH = 0.24 * S;
    const pilGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.056 * S, pilH * 0.25], [0.046 * S, pilH * 0.55], [0.062 * S, pilH * 0.92], [0.075 * S, pilH], [0, pilH]
    ], 12);
    const pilMesh = makeMesh('toro_lantern_pillar', pilGeo, matStone);
    pilMesh.position.set(lanX, L.plinthTopY + 0.052 * S, lanZ);
    animGroup.add(pilMesh);
    pilGeo.dispose();

    const fireY = L.plinthTopY + 0.052 * S + pilH;
    const firePlatform = makeMesh('toro_lantern_platform', makeRoundedBox(0.22 * S, 0.042 * S, 0.22 * S, 0.012 * S, 2, 2.5), matStone);
    firePlatform.position.set(lanX, fireY + 0.018 * S, lanZ);
    animGroup.add(firePlatform);

    const glowCore = markNamedPart(makeMesh('toro_lantern_glow_core', makeRoundedBox(0.115 * S, 0.125 * S, 0.115 * S, 0.016 * S, 1, 2.5), matLanternGlow, false));
    glowCore.position.set(lanX, fireY + 0.095 * S, lanZ);
    animGroup.add(glowCore);

    const cornerGeo = makeRoundedBox(0.028 * S, 0.135 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`toro_firebox_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matStoneDark);
        post.position.set(lanX + sx * 0.066 * S, fireY + 0.095 * S, lanZ + sz * 0.066 * S);
        animGroup.add(post);
      }
    }
    cornerGeo.dispose();

    const capRoof = markNamedPart(makeMesh('toro_lantern_roof', makeFlaredRoof(0.30 * S, 0.11 * S, 0.30 * S, 0.032 * S, 0.028 * S, { ridgeAxis: 'x' }), matStone));
    capRoof.position.set(lanX, fireY + 0.155 * S, lanZ);
    animGroup.add(capRoof);

    const finialGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.040 * S, 0.022 * S], [0.018 * S, 0.048 * S], [0, 0.064 * S]], 10);
    const finial = makeMesh('toro_lantern_finial', finialGeo, matStoneDark);
    finial.position.set(lanX, fireY + 0.258 * S, lanZ);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 8. Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('basin_water_fx', animGroup, [0, L.waterY + 0.02 * S, L.basinZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('plinth_accent_slot', animGroup, [L.plinthW * 0.34, L.plinthTopY, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bamboo_fountain_main',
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