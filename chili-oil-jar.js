// Asset: chili_oil_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'chili_oil_jar',
  name: 'Artisan Chili Oil Jar',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_condiment', 'customizable_colorway'],
  sceneTags: ['chili_oil', 'condiment', 'jar', 'food', 'culinary', 'asian_cuisine', 'spice', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for carrying or placing the chili oil jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sichuan_crimson',
      options: ['sichuan_crimson', 'golden_garlic', 'black_bean_mala']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 0.90,
      step: 0.05
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.03
    },
    hasGarnishSet: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sichuan Chili Crisp',
      values: { colorway: 'sichuan_crimson', accentColor: '', fillRatio: 0.78, jarHeight: 0.38, hasGarnishSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Garlic Oil Jar',
      values: { colorway: 'golden_garlic', accentColor: '', fillRatio: 0.50, jarHeight: 0.30, hasGarnishSet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Mala Reserve',
      values: { colorway: 'black_bean_mala', accentColor: '', fillRatio: 0.90, jarHeight: 0.48, hasGarnishSet: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Market Lantern Glow',
      values: { colorway: 'sichuan_crimson', accentColor: '#FF6B2B', fillRatio: 0.80, jarHeight: 0.40, hasGarnishSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Chili Oil',
      values: { colorway: 'golden_garlic', accentColor: '#FFB830', fillRatio: 0.65, jarHeight: 0.44, hasGarnishSet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_dim_sum_steamer',
    'ceramic_soy_sauce_cruet',
    'steaming_ramen_bowl',
    'chopstick_rest_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sichuan_crimson', 'golden_garlic', 'black_bean_mala'], 'sichuan_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.78);
  const jarHeight = clamp(options.jarHeight, 0.30, 0.48, 0.38);
  const hasGarnishSet = options.hasGarnishSet !== undefined ? Boolean(options.hasGarnishSet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, jarHeight, hasGarnishSet, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    sichuan_crimson: {
      oil: '#B81D18', sediment: '#6E140E', chili: '#D92B21', lid: '#B92522',
      brass: '#D8A648', wood: '#9C6B3F', paper: '#FFF3DC', accent: '#FF6B2B', labelBg: '#8F1814'
    },
    golden_garlic: {
      oil: '#D45A16', sediment: '#8C3B10', chili: '#E04422', lid: '#C87D28',
      brass: '#E2B854', wood: '#A87646', paper: '#FFF7E6', accent: '#FFB830', labelBg: '#9B4612'
    },
    black_bean_mala: {
      oil: '#8E1614', sediment: '#3A1714', chili: '#B8221C', lid: '#2F343D',
      brass: '#D4A24C', wood: '#6E4726', paper: '#F7EBD5', accent: '#FF4B3E', labelBg: '#2B2222'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sichuan_crimson;
  const glowHex = resolveHex(accentColor, pal.accent);

  const totalH = jarHeight * S;
  const coasterH = hasGarnishSet ? 0.024 * S : 0;
  const jarBaseY = hasGarnishSet ? coasterH - 0.002 * S : 0;
  const bodyH = totalH * 0.72;
  const neckH = totalH * 0.15;
  const lidH = totalH * 0.14;
  const rBelly = Math.min(0.145 * S, totalH * 0.34);
  const rFoot = rBelly * 0.84;
  const rNeck = rBelly * 0.70;
  const rLid = rNeck * 1.18;
  const rCoaster = rBelly * 1.54;
  const labelBotY = jarBaseY + bodyH * 0.22;
  const labelTopY = jarBaseY + bodyH * 0.68;
  const rLabelIn = rBelly + 0.0012 * S;
  const rLabelOut = rBelly + 0.0042 * S;

  const L = strictLayout({
    S, totalH, coasterH, jarBaseY, bodyH, neckH, lidH,
    rBelly, rFoot, rNeck, rLid, rCoaster, labelBotY, labelTopY, rLabelIn, rLabelOut
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#EEF8FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matOil = makeMat('mat_jar_oil', 'emissive_core', {
    color: pal.oil, roughness: 0.12, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.78 : 0.08,
    dayEmissive: pal.oil, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });
  const matSediment = makeMat('mat_jar_sediment', 'organic_skin', {
    color: pal.sediment, roughness: 0.44, metalness: 0.02
  });
  const matChili = makeMat('mat_jar_chili', 'organic_skin', {
    color: pal.chili, roughness: 0.30, metalness: 0.03
  });
  const matSesame = makeMat('mat_jar_sesame', 'organic_skin', {
    color: '#E9C57A', roughness: 0.54, metalness: 0.02
  });
  const matStem = makeMat('mat_jar_stem', 'organic_skin', {
    color: '#4E7A38', roughness: 0.68, metalness: 0.0
  });
  const matLid = makeMat('mat_jar_lid', 'metal_hardware', {
    color: pal.lid, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_jar_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
    color: '#B89365', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matCeramic = makeMat('mat_jar_ceramic', 'secondary_trim', {
    color: '#FFF6E8', roughness: 0.18, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sichuan_crimson;
    const g = rHex(applied.accentColor, p.accent);
    if (matByName.mat_jar_oil) {
      matByName.mat_jar_oil.color.set(p.oil);
      setDayEmissive(matByName.mat_jar_oil, p.oil, 0.08);
      setNightEmissive(matByName.mat_jar_oil, g, 0.78);
    }
    if (matByName.mat_jar_sediment) matByName.mat_jar_sediment.color.set(p.sediment);
    if (matByName.mat_jar_chili) matByName.mat_jar_chili.color.set(p.chili);
    if (matByName.mat_jar_lid) matByName.mat_jar_lid.color.set(p.lid);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_paper) matByName.mat_jar_paper.color.set(p.paper);
  });

  const evalJarOuterR = (yWorld) => {
    const y = yWorld - L.jarBaseY;
    if (y <= 0) return L.rFoot;
    if (y <= L.bodyH * 0.14) {
      const t = y / (L.bodyH * 0.14);
      return L.rFoot + (L.rBelly - L.rFoot) * Math.sin(t * Math.PI * 0.5);
    }
    if (y <= L.bodyH * 0.74) return L.rBelly;
    if (y <= L.bodyH) {
      const t = (y - L.bodyH * 0.74) / (L.bodyH * 0.26);
      return L.rBelly - (L.rBelly - L.rNeck) * (0.5 - 0.5 * Math.cos(t * Math.PI));
    }
    return L.rNeck;
  };

  const glassGeo = makeLatheProfile([
    [0, L.jarBaseY],
    [L.rFoot * 0.92, L.jarBaseY],
    [L.rFoot, L.jarBaseY + 0.008 * S],
    [L.rBelly, L.jarBaseY + L.bodyH * 0.14],
    [L.rBelly, L.jarBaseY + L.bodyH * 0.74],
    [L.rBelly * 0.94, L.jarBaseY + L.bodyH * 0.86],
    [L.rNeck, L.jarBaseY + L.bodyH],
    [L.rNeck, L.jarBaseY + L.bodyH + L.neckH * 0.82],
    [L.rNeck * 1.08, L.jarBaseY + L.bodyH + L.neckH],
    [0, L.jarBaseY + L.bodyH + L.neckH]
  ], 22);
  const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const puntGeo = makeLatheProfile([
    [0, L.jarBaseY + 0.004 * S],
    [L.rFoot * 0.86, L.jarBaseY + 0.004 * S],
    [L.rFoot * 0.88, L.jarBaseY + 0.015 * S],
    [0, L.jarBaseY + 0.014 * S]
  ], 18);
  animGroup.add(makeMesh('jar_glass_punt', puntGeo, matGlass, false));
  puntGeo.dispose();

  const innerBotY = L.jarBaseY + 0.016 * S;
  const oilTopY = innerBotY + (L.bodyH - 0.032 * S) * fillRatio;
  const sedTopY = innerBotY + (oilTopY - innerBotY) * 0.42;

  const sedGeo = makeLatheProfile([
    [0, innerBotY],
    [L.rFoot * 0.80, innerBotY],
    [L.rBelly * 0.87, innerBotY + (sedTopY - innerBotY) * 0.35],
    [evalJarOuterR(sedTopY) * 0.86, sedTopY],
    [0, sedTopY + 0.004 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('jar_chili_sediment', sedGeo, matSediment, false)));
  sedGeo.dispose();

  const oilGeo = makeLatheProfile([
    [0, sedTopY - 0.003 * S],
    [evalJarOuterR(sedTopY) * 0.87, sedTopY - 0.003 * S],
    [evalJarOuterR(oilTopY * 0.5 + sedTopY * 0.5) * 0.89, oilTopY * 0.5 + sedTopY * 0.5],
    [evalJarOuterR(oilTopY) * 0.88, oilTopY],
    [evalJarOuterR(oilTopY) * 0.78, oilTopY - 0.004 * S],
    [0, oilTopY - 0.003 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_chili_oil', oilGeo, matOil, false)));
  oilGeo.dispose();

  const flakeGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.4, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.92, seed: 11
  });
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.35;
    const fy = sedTopY + (oilTopY - sedTopY) * (0.22 + (i % 3) * 0.28);
    const fr = evalJarOuterR(fy) * (0.58 + (i % 2) * 0.14);
    const flake = makeMesh(`jar_chili_flake_${i + 1}`, flakeGeo, matChili, false);
    flake.position.set(Math.cos(ang) * fr, Math.min(oilTopY - 0.012 * S, fy), Math.sin(ang) * fr);
    flake.rotation.set((rand() - 0.5) * 0.8, ang, (rand() - 0.5) * 0.6);
    animGroup.add(flake);
  }
  flakeGeo.dispose();

  const sesameGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 1.1;
    const sy = oilTopY - 0.010 * S - i * 0.006 * S;
    const sr = evalJarOuterR(sy) * 0.62;
    const seedMesh = makeMesh(`jar_sesame_cluster_${i + 1}`, sesameGeo, matSesame, false);
    seedMesh.position.set(Math.cos(ang) * sr, Math.max(sedTopY + 0.010 * S, sy), Math.sin(ang) * sr);
    seedMesh.scale.set(1.3, 0.6, 0.9);
    animGroup.add(seedMesh);
  }
  sesameGeo.dispose();

  const labelSleeveGeo = makeLatheProfile([
    [L.rLabelIn, L.labelBotY],
    [L.rLabelOut, L.labelBotY],
    [L.rLabelOut, L.labelTopY],
    [L.rLabelIn, L.labelTopY],
    [L.rLabelIn, L.labelBotY]
  ], 24);
  const labelSleeve = markNamedPart(makeMesh('jar_label_sleeve', labelSleeveGeo, matPaper));
  animGroup.add(labelSleeve);
  labelSleeveGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_jar_front_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF3DC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D92B21';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.31, 20, 11, -0.35, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHILI CRISP', w * 0.5, h * 0.62, w - 76);

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ARTISAN SPICY OIL', w * 0.5, h * 0.82, w - 90);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

  const labelH = L.labelTopY - L.labelBotY;
  mountSurfaceDecal('jar_front_label_decal', labelSleeve, matFrontLabel, [L.rLabelOut * 1.48, labelH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_jar_back_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelBg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAT LVL 4', w * 0.5, h * 0.34, w - 40);
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ROASTED GARLIC', w * 0.5, h * 0.60, w - 40);
    ctx2d.fillText('BATCH NO. 08', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 192, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('jar_back_stamp_decal', labelSleeve, matBackStamp, [L.rLabelOut * 0.96, labelH * 0.76], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const neckRingY = L.jarBaseY + L.bodyH + L.neckH * 0.24;
  const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.98, neckRingY - 0.008 * S],
    [L.rNeck * 1.12, neckRingY - 0.008 * S],
    [L.rNeck * 1.12, neckRingY + 0.012 * S],
    [L.rNeck * 0.98, neckRingY + 0.012 * S],
    [L.rNeck * 0.98, neckRingY - 0.008 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('jar_neck_ring', neckRingGeo, matBrass)));
  neckRingGeo.dispose();

  const claspRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const claspRear = makeMesh('jar_neck_clasp_rear', claspRearGeo, matBrass);
  claspRear.position.set(0, neckRingY + 0.002 * S, -(L.rNeck * 1.10));
  animGroup.add(claspRear);
  claspRearGeo.dispose();

  const lidBotY = L.jarBaseY + L.bodyH + L.neckH * 0.52;
  const lidTopY = lidBotY + L.lidH;
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, lidBotY + 0.008 * S],
    [L.rNeck * 0.96, lidBotY + 0.008 * S],
    [L.rLid, lidBotY],
    [L.rLid, lidTopY - 0.012 * S],
    [L.rLid * 0.92, lidTopY],
    [0, lidTopY]
  ], 22));
  const lidMesh = markNamedPart(makeMesh('jar_metal_lid', lidGeo, matLid));
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.lidH * 0.68, 0.010 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const knurl = makeMesh(`jar_lid_knurl_${i + 1}`, knurlGeo, matBrass);
    knurl.position.set(Math.cos(a) * (L.rLid - 0.001 * S), lidBotY + L.lidH * 0.48, Math.sin(a) * (L.rLid - 0.001 * S));
    knurl.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(knurl);
  }
  knurlGeo.dispose();

  const matLidSeal = makeCanvasDecal('mat_jar_lid_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelBg;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT', w * 0.5, h * 0.40, w * 0.62);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CRISP OIL', w * 0.5, h * 0.64, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.08 });

  const flatLidCapDiam = L.rLid * 1.84;
  mountSurfaceDecal('jar_lid_top_seal', lidMesh, matLidSeal, [flatLidCapDiam * 0.86, flatLidCapDiam * 0.86], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasGarnishSet) {
    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.94, 0],
      [L.rCoaster, L.coasterH * 0.38],
      [L.rCoaster * 0.98, L.coasterH],
      [L.rFoot * 1.05, L.coasterH],
      [L.rFoot * 1.02, L.coasterH - 0.005 * S],
      [0, L.coasterH - 0.005 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('jar_wood_coaster', coasterGeo, matWood)));
    coasterGeo.dispose();

    const twinePts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const rT = L.rNeck * 1.13;
      twinePts.push([Math.cos(a) * rT, neckRingY + 0.002 * S, Math.sin(a) * rT]);
    }
    const twineGeo = makeTaperedTube(twinePts, 0.0075 * S, 20, 6, { closed: true });
    animGroup.add(makeMesh('jar_twine_wrap', twineGeo, matTwine));
    twineGeo.dispose();

    const bowAz = 0.88;
    const bowR = L.rNeck * 1.16;
    const bowX = Math.cos(bowAz) * bowR;
    const bowZ = Math.sin(bowAz) * bowR;
    for (const [bIdx, sgn] of [[1, 1], [2, -1]]) {
      const a1 = bowAz + sgn * 0.32;
      const loopGeo = makeTaperedTube([
        [bowX, neckRingY + 0.002 * S, bowZ],
        [Math.cos(a1) * (bowR + 0.026 * S), neckRingY + 0.012 * S, Math.sin(a1) * (bowR + 0.026 * S)],
        [Math.cos(a1) * (bowR + 0.024 * S), neckRingY - 0.010 * S, Math.sin(a1) * (bowR + 0.024 * S)],
        [bowX, neckRingY - 0.002 * S, bowZ]
      ], 0.0055 * S, 10, 6, { closed: false });
      animGroup.add(makeMesh(`jar_twine_bow_${bIdx}`, loopGeo, matTwine));
      loopGeo.dispose();
    }

    const charmR = L.rBelly + 0.016 * S;
    const cX = Math.cos(bowAz) * charmR;
    const cZ = Math.sin(bowAz) * charmR;
    const charmTopY = L.jarBaseY + L.bodyH * 0.86;
    const cordGeo = makeTaperedTube([
      [bowX, neckRingY - 0.002 * S, bowZ],
      [Math.cos(bowAz) * (L.rBelly + 0.012 * S), L.jarBaseY + L.bodyH * 0.96, Math.sin(bowAz) * (L.rBelly + 0.012 * S)],
      [cX, charmTopY, cZ]
    ], 0.0038 * S, 8, 6);
    animGroup.add(makeMesh('jar_chili_charm_cord', cordGeo, matTwine));
    cordGeo.dispose();

    const charmPodGeo = makeTaperedTube([
      [cX, charmTopY, cZ],
      [cX + Math.cos(bowAz) * 0.006 * S, charmTopY - 0.028 * S, cZ + Math.sin(bowAz) * 0.006 * S],
      [cX + Math.cos(bowAz + 0.14) * 0.012 * S, charmTopY - 0.058 * S, cZ + Math.sin(bowAz + 0.14) * 0.012 * S]
    ], [0.009 * S, 0.011 * S, 0.0025 * S], 10, 8);
    animGroup.add(markNamedPart(makeMesh('jar_chili_charm_pod', charmPodGeo, matChili)));
    charmPodGeo.dispose();

    const charmStemGeo = makeTaperedTube([
      [cX, charmTopY + 0.010 * S, cZ],
      [cX, charmTopY - 0.002 * S, cZ]
    ], [0.003 * S, 0.0065 * S], 6, 6);
    animGroup.add(makeMesh('jar_chili_charm_stem', charmStemGeo, matStem));
    charmStemGeo.dispose();

    const spoonR = L.rBelly + 0.032 * S;
    const spY = L.coasterH + 0.008 * S;
    const handleGeo = makeTaperedTube([
      [-spoonR * 0.86, spY + 0.002 * S, spoonR * 0.42],
      [-spoonR * 0.56, spY + 0.010 * S, spoonR * 0.84],
      [-spoonR * 0.14, spY + 0.022 * S, spoonR * 0.98]
    ], [0.0075 * S, 0.0065 * S, 0.0055 * S], 10, 8, { profile: 'strap', aspect: 0.55 });
    animGroup.add(markNamedPart(makeMesh('jar_spoon_handle', handleGeo, matWood)));
    handleGeo.dispose();

    const bowlX = -spoonR * 0.90;
    const bowlZ = spoonR * 0.34;
    const bowlGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.45, seed: 3
    });
    const spoonBowl = makeMesh('jar_spoon_bowl', bowlGeo, matCeramic);
    spoonBowl.position.set(bowlX, spY + 0.002 * S, bowlZ);
    spoonBowl.rotation.y = 0.55;
    animGroup.add(spoonBowl);
    bowlGeo.dispose();

    const dollopGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.6, scaleX: 1.05, scaleY: 0.38, scaleZ: 1.25, seed: 5
    });
    const dollop = makeMesh('jar_spoon_oil_dollop', dollopGeo, matOil, false);
    dollop.position.set(bowlX, spY + 0.008 * S, bowlZ);
    dollop.rotation.y = 0.55;
    animGroup.add(dollop);
    dollopGeo.dispose();

    for (const [ci, baseAng] of [[1, -0.78], [2, -1.28]]) {
      const cr = L.rBelly + 0.030 * S;
      const cy = L.coasterH + 0.009 * S;
      const p0 = [Math.cos(baseAng) * cr, cy, Math.sin(baseAng) * cr];
      const p1 = [Math.cos(baseAng + 0.24) * (cr + 0.008 * S), cy + 0.003 * S, Math.sin(baseAng + 0.24) * (cr + 0.008 * S)];
      const p2 = [Math.cos(baseAng + 0.50) * (cr - 0.002 * S), cy + 0.001 * S, Math.sin(baseAng + 0.50) * (cr - 0.002 * S)];
      const podGeo = makeTaperedTube([p0, p1, p2], [0.0095 * S, 0.0105 * S, 0.0025 * S], 10, 8);
      animGroup.add(makeMesh(`jar_coaster_chili_${ci}`, podGeo, matChili));
      podGeo.dispose();

      const stemGeo = makeTaperedTube([
        [Math.cos(baseAng - 0.09) * cr, cy + 0.005 * S, Math.sin(baseAng - 0.09) * cr],
        p0
      ], [0.0028 * S, 0.006 * S], 6, 6);
      animGroup.add(makeMesh(`jar_coaster_chili_stem_${ci}`, stemGeo, matStem));
      stemGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.jarBaseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_chili_jar_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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