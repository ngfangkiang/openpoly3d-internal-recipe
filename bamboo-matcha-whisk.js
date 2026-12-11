// Asset: bamboo_matcha_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bamboo_matcha_whisk',
  name: 'Bamboo Matcha Whisk',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'tea_ceremony_prop', 'customizable_colorway'],
  sceneTags: ['matcha', 'whisk', 'chasen', 'bamboo', 'tea', 'japanese', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass pickup anchor for collecting or placing the matcha whisk',
    grip: 'Bamboo handle grip center for holding and whisking in a character hand'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_bamboo',
      options: ['golden_bamboo', 'smoked_kurotake', 'jade_ceremonial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tineCount: {
      type: 'number',
      group: 'structure',
      default: 24,
      min: 16,
      max: 32,
      step: 4
    },
    whiskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.46,
      step: 0.02
    },
    hasCeramicStand: {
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
      label: 'Classic Golden Chasen',
      values: { colorway: 'golden_bamboo', accentColor: '', tineCount: 24, whiskHeight: 0.38, hasCeramicStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Bamboo Whisk',
      values: { colorway: 'golden_bamboo', accentColor: '', tineCount: 16, whiskHeight: 0.32, hasCeramicStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Ceremonial Set',
      values: { colorway: 'jade_ceremonial', accentColor: '', tineCount: 32, whiskHeight: 0.46, hasCeramicStand: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Moonlit Tea Ceremony',
      values: { colorway: 'smoked_kurotake', accentColor: '#76FF03', tineCount: 24, whiskHeight: 0.40, hasCeramicStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Smoked Kurotake Standalone',
      values: { colorway: 'smoked_kurotake', accentColor: '#FF9E2C', tineCount: 20, whiskHeight: 0.42, hasCeramicStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_matcha_chawan',
    'bamboo_chashaku_scoop',
    'lacquered_tea_caddy',
    'matcha_mochi_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_bamboo', 'smoked_kurotake', 'jade_ceremonial'], 'golden_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tineCount = clampInt(options.tineCount, 16, 32, 24);
  const whiskHeight = clamp(options.whiskHeight, 0.32, 0.46, 0.38);
  const hasCeramicStand = options.hasCeramicStand !== undefined ? Boolean(options.hasCeramicStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tineCount, whiskHeight, hasCeramicStand, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    golden_bamboo: {
      bamboo: '#D8B67A',
      bambooInner: '#EAD3A4',
      nodeDark: '#A57B45',
      thread: '#2B2523',
      ceramic: '#2D3834',
      matcha: '#5FA83B',
      gold: '#D4A24C',
      glow: '#76FF03'
    },
    smoked_kurotake: {
      bamboo: '#63412B',
      bambooInner: '#BD925E',
      nodeDark: '#3E2618',
      thread: '#C93B4B',
      ceramic: '#E7E0D2',
      matcha: '#69B540',
      gold: '#E6B84C',
      glow: '#FF9E2C'
    },
    jade_ceremonial: {
      bamboo: '#7A9C5A',
      bambooInner: '#CEE0A6',
      nodeDark: '#4F6C39',
      thread: '#D4A24C',
      ceramic: '#85AFA4',
      matcha: '#4F9C30',
      gold: '#E8C15A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = whiskHeight * S;
  const plinthH = hasCeramicStand ? 0.032 * S : 0;
  const wellFloorY = hasCeramicStand ? 0.015 * S : 0;
  const whiskBaseY = hasCeramicStand ? wellFloorY - 0.003 * S : 0;
  const handleH = totalH * 0.42;
  const tineH = totalH - handleH;
  const rHandleFoot = 0.044 * S;
  const rHandle = 0.049 * S;
  const rNode = 0.056 * S;
  const rThroat = 0.046 * S;
  const rBelly = 0.098 * S;
  const rTipOuter = 0.056 * S;
  const rPlinthOuter = 0.152 * S;
  const innerCount = Math.max(8, Math.round(tineCount * 0.45));

  const L = strictLayout({
    S, totalH, plinthH, wellFloorY, whiskBaseY, handleH, tineH,
    rHandleFoot, rHandle, rNode, rThroat, rBelly, rTipOuter,
    rPlinthOuter, tineCount, innerCount
  });

  const matBamboo = makeMat('mat_whisk_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.68,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTine = makeMat('mat_whisk_tine', 'wood_natural', {
    color: pal.bambooInner,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matNode = makeMat('mat_whisk_node', 'wood_natural', {
    color: pal.nodeDark,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matThread = makeMat('mat_whisk_thread', 'cloth_accent', {
    color: pal.thread,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matMatcha = makeMat('mat_whisk_matcha', 'organic_skin', {
    color: pal.matcha,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_stand_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.18,
    metalness: 0.06,
    surfaceFinish: 'glossy'
  });
  const matGold = makeMat('mat_stand_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSealGlow = makeMat('mat_whisk_seal_glow', 'emissive_core', {
    color: pal.gold,
    roughness: 0.16,
    metalness: 0.45,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: pal.gold,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_whisk_bamboo) matByName.mat_whisk_bamboo.color.set(p.bamboo);
    if (matByName.mat_whisk_tine) matByName.mat_whisk_tine.color.set(p.bambooInner);
    if (matByName.mat_whisk_node) matByName.mat_whisk_node.color.set(p.nodeDark);
    if (matByName.mat_whisk_thread) matByName.mat_whisk_thread.color.set(p.thread);
    if (matByName.mat_whisk_matcha) matByName.mat_whisk_matcha.color.set(p.matcha);
    if (matByName.mat_stand_ceramic) matByName.mat_stand_ceramic.color.set(p.ceramic);
    if (matByName.mat_stand_gold) matByName.mat_stand_gold.color.set(p.gold);
    if (matByName.mat_whisk_seal_glow) {
      matByName.mat_whisk_seal_glow.color.set(p.gold);
      setDayEmissive(matByName.mat_whisk_seal_glow, p.gold, 0.12);
      setNightEmissive(matByName.mat_whisk_seal_glow, gHex, 1.25);
    }
  });

  const whiskGroup = makeGroup('whisk_body_group');
  animGroup.add(whiskGroup);

  const y0 = L.whiskBaseY;
  const hH = L.handleH;
  const handleGeo = makeLatheProfile([
    [0, y0],
    [L.rHandleFoot * 0.88, y0],
    [L.rHandleFoot, y0 + 0.008 * S],
    [L.rHandle, y0 + hH * 0.24],
    [L.rHandle * 0.96, y0 + hH * 0.48],
    [L.rNode * 0.96, y0 + hH * 0.54],
    [L.rNode, y0 + hH * 0.57],
    [L.rNode * 0.93, y0 + hH * 0.60],
    [L.rNode * 1.02, y0 + hH * 0.63],
    [L.rHandle * 0.95, y0 + hH * 0.68],
    [L.rHandle * 0.98, y0 + hH * 0.84],
    [L.rThroat, y0 + hH * 0.95],
    [L.rThroat * 0.92, y0 + hH],
    [0, y0 + hH]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('whisk_bamboo_handle', handleGeo, matBamboo));
  whiskGroup.add(handleMesh);
  handleGeo.dispose();

  const pithGeo = makeLatheProfile([
    [0, y0 + 0.001 * S],
    [L.rHandleFoot * 0.72, y0 + 0.001 * S],
    [L.rHandleFoot * 0.78, y0 + 0.012 * S],
    [0, y0 + 0.012 * S]
  ], 14);
  whiskGroup.add(makeMesh('whisk_handle_pith', pithGeo, matNode));
  pithGeo.dispose();

  const nodeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandle * 0.94, y0 + hH * 0.545],
    [L.rNode * 1.045, y0 + hH * 0.568],
    [L.rNode * 0.97, y0 + hH * 0.598],
    [L.rNode * 1.055, y0 + hH * 0.628],
    [L.rHandle * 0.94, y0 + hH * 0.652]
  ], 20));
  whiskGroup.add(markNamedPart(makeMesh('whisk_bamboo_node', nodeRingGeo, matNode)));
  nodeRingGeo.dispose();

  const splitCollarGeo = makeLatheProfile([
    [0, y0 + hH * 0.94],
    [L.rThroat * 0.96, y0 + hH * 0.94],
    [L.rThroat * 1.03, y0 + hH * 1.02],
    [L.rThroat * 0.86, y0 + hH * 1.04],
    [0, y0 + hH * 0.99]
  ], 18);
  whiskGroup.add(makeMesh('whisk_split_collar', splitCollarGeo, matTine));
  splitCollarGeo.dispose();

  const matHankoDecal = makeCanvasDecal('mat_whisk_hanko_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B8332A';
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#F6E7C8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F6E7C8';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('茶', w * 0.5, h * 0.36, w - 64);
    ctx2d.fillText('筅', w * 0.5, h * 0.68, w - 64);
  }, { width: 128, height: 192, roughness: 0.64, metalness: 0.02 });

  mountSurfaceDecal('whisk_hanko_stamp', handleMesh, matHankoDecal, [0.028 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, -hH * 0.22],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: whiskGroup
  });

  const threadBaseY = y0 + hH * 0.96;
  for (let i = 0; i < 3; i++) {
    const ty = threadBaseY + (i - 1) * 0.0085 * S;
    const rRing = L.rThroat * (1.03 + i * 0.018);
    const ringPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      ringPts.push([Math.cos(a) * rRing, ty + Math.sin(a * 2 + i) * 0.0012 * S, Math.sin(a) * rRing]);
    }
    const threadGeo = makeTaperedTube(ringPts, 0.0042 * S, 16, 6, { closed: true, profile: 'round' });
    whiskGroup.add(makeMesh(`whisk_silk_wrap_${i + 1}`, threadGeo, matThread));
    threadGeo.dispose();
  }

  const knotAng = 0.52;
  const kCos = Math.cos(knotAng);
  const kSin = Math.sin(knotAng);
  const rKnot = L.rThroat * 1.12;
  const knotCenter = [kSin * rKnot, threadBaseY + 0.004 * S, kCos * rKnot];

  const knotBeadGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.0095 * S, 10, 8));
  const knotBead = markNamedPart(makeMesh('whisk_silk_knot_seal', knotBeadGeo, matSealGlow));
  knotBead.position.set(knotCenter[0], knotCenter[1], knotCenter[2]);
  knotBead.scale.set(1.15, 0.92, 0.85);
  knotBead.rotation.y = knotAng;
  whiskGroup.add(knotBead);
  knotBeadGeo.dispose();

  for (const [ti, sideDir, tailLen] of [[1, -1, 0.044], [2, 1, 0.056]]) {
    const tPts = [];
    for (let s = 0; s <= 4; s++) {
      const f = s / 4;
      const a = knotAng + sideDir * f * 0.24;
      const rOut = rKnot + Math.sin(f * Math.PI) * 0.008 * S + f * 0.005 * S;
      tPts.push([Math.sin(a) * rOut, knotCenter[1] - f * tailLen * S, Math.cos(a) * rOut]);
    }
    const tailGeo = makeTaperedTube(tPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 6, 5, { profile: 'round' });
    whiskGroup.add(makeMesh(`whisk_silk_tail_${ti}`, tailGeo, matThread));
    tailGeo.dispose();
  }

  const tineBaseY = y0 + hH * 0.92;
  for (let i = 0; i < L.tineCount; i++) {
    const ang = (i / L.tineCount) * Math.PI * 2 + (rand() - 0.5) * 0.025;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const hVar = 1.0 + (rand() - 0.5) * 0.03;
    const rVar = 1.0 + (rand() - 0.5) * 0.035;
    const pts = [];
    const steps = 8;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      let r;
      let py;
      if (t <= 0.78) {
        const u = t / 0.78;
        const swell = Math.sin(u * Math.PI * 0.78);
        r = (L.rThroat * 0.88 + (L.rBelly * rVar - L.rThroat * 0.88) * Math.pow(swell, 0.85));
        py = tineBaseY + u * L.tineH * 0.94 * hVar;
      } else {
        const u = (t - 0.78) / 0.22;
        const rStart = L.rThroat * 0.88 + (L.rBelly * rVar - L.rThroat * 0.88) * Math.pow(Math.sin(Math.PI * 0.78), 0.85);
        r = rStart + (L.rTipOuter * rVar - rStart) * Math.pow(u, 1.15);
        const archLift = Math.sin(u * Math.PI) * 0.016 * S;
        const tipDip = u * u * 0.012 * S;
        py = tineBaseY + L.tineH * 0.94 * hVar + archLift - tipDip;
      }
      pts.push([c * r, py, s * r]);
    }
    const tineGeo = makeTaperedTube(
      pts,
      [0.0038 * S, 0.0032 * S, 0.0024 * S, 0.0017 * S],
      8,
      5,
      { profile: 'strap', aspect: 0.44, normalHint: [c, 0, s] }
    );
    whiskGroup.add(makeMesh(`whisk_outer_tine_${i + 1}`, tineGeo, matTine));
    tineGeo.dispose();
  }

  for (let i = 0; i < L.innerCount; i++) {
    const ang = ((i + 0.5) / L.innerCount) * Math.PI * 2 + (rand() - 0.5) * 0.06;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const pts = [];
    const steps = 6;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const r = (0.016 * S) + Math.sin(t * Math.PI) * (0.032 * S) * (1.0 - t * 0.38);
      const py = tineBaseY + 0.008 * S + t * L.tineH * 0.82 - (t > 0.8 ? (t - 0.8) * 0.035 * S : 0);
      pts.push([c * r, py, s * r]);
    }
    const innerGeo = makeTaperedTube(
      pts,
      [0.0032 * S, 0.0024 * S, 0.0016 * S],
      6,
      4,
      { profile: 'round' }
    );
    whiskGroup.add(makeMesh(`whisk_inner_tine_${i + 1}`, innerGeo, matTine));
    innerGeo.dispose();
  }

  const frothCoreGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.08, scaleY: 0.82, scaleZ: 1.04, seed: 19
  });
  const frothCore = markNamedPart(makeMesh('whisk_matcha_froth_core', frothCoreGeo, matMatcha));
  frothCore.position.set(0, tineBaseY + L.tineH * 0.66, 0);
  whiskGroup.add(frothCore);
  frothCoreGeo.dispose();

  for (const [fi, fx, fy, fz, fr] of [
    [1, 0.022, 0.74, 0.016, 0.011],
    [2, -0.019, 0.72, 0.020, 0.009],
    [3, 0.004, 0.78, -0.022, 0.010]
  ]) {
    const speckGeo = makeSmoothBlob(fr * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, seed: fi * 11 });
    const speck = makeMesh(`whisk_matcha_droplet_${fi}`, speckGeo, matMatcha);
    speck.position.set(fx * S, tineBaseY + L.tineH * fy, fz * S);
    whiskGroup.add(speck);
    speckGeo.dispose();
  }

  if (hasCeramicStand) {
    const standGroup = makeGroup('ceramic_stand_group');
    animGroup.add(standGroup);

    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinthOuter * 0.68, 0],
      [L.rPlinthOuter * 0.72, 0.006 * S],
      [L.rPlinthOuter * 0.94, 0.018 * S],
      [L.rPlinthOuter, L.plinthH * 0.92],
      [L.rPlinthOuter * 0.96, L.plinthH],
      [L.rPlinthOuter * 0.84, L.plinthH * 0.82],
      [L.rPlinthOuter * 0.62, L.wellFloorY],
      [L.rHandle * 1.18, L.wellFloorY + 0.003 * S],
      [L.rHandle * 1.06, L.wellFloorY],
      [0, L.wellFloorY]
    ], 24);
    const saucerMesh = markNamedPart(makeMesh('stand_ceramic_saucer', saucerGeo, matCeramic));
    standGroup.add(saucerMesh);
    saucerGeo.dispose();

    const kintsugiPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      const a = -0.68 + u * 0.42 + Math.sin(u * Math.PI * 3) * 0.03;
      const r = L.rPlinthOuter * (0.64 + u * 0.34);
      const y = L.wellFloorY + u * (L.plinthH - L.wellFloorY) + 0.0018 * S;
      kintsugiPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
    const kintsugiGeo = makeTaperedTube(kintsugiPts, [0.0026 * S, 0.0034 * S, 0.0022 * S], 10, 5, { profile: 'strap', aspect: 0.45 });
    standGroup.add(markNamedPart(makeMesh('stand_kintsugi_vein', kintsugiGeo, matSealGlow)));
    kintsugiGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rPlinthOuter * 0.955, L.plinthH - 0.003 * S],
      [L.rPlinthOuter * 1.006, L.plinthH - 0.002 * S],
      [L.rPlinthOuter * 0.995, L.plinthH + 0.0025 * S],
      [L.rPlinthOuter * 0.950, L.plinthH + 0.002 * S]
    ], 24));
    standGroup.add(makeMesh('stand_gold_rim_accent', rimBandGeo, matGold));
    rimBandGeo.dispose();

    const powderGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.10, seed: 29
    });
    const powderMound = markNamedPart(makeMesh('stand_matcha_powder_mound', powderGeo, matMatcha));
    powderMound.position.set(-0.088 * S, L.wellFloorY + 0.008 * S, 0.048 * S);
    standGroup.add(powderMound);
    powderGeo.dispose();

    const scoopPts = [
      [0.086 * S, L.plinthH + 0.006 * S, -0.072 * S],
      [0.088 * S, L.plinthH + 0.007 * S, -0.010 * S],
      [0.086 * S, L.plinthH + 0.008 * S, 0.048 * S],
      [0.082 * S, L.plinthH + 0.016 * S, 0.084 * S],
      [0.078 * S, L.plinthH + 0.006 * S, 0.104 * S]
    ];
    const scoopGeo = makeTaperedTube(
      scoopPts,
      [0.0065 * S, 0.0068 * S, 0.0078 * S, 0.0095 * S, 0.0082 * S],
      10,
      6,
      { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] }
    );
    standGroup.add(markNamedPart(makeMesh('stand_chashaku_scoop', scoopGeo, matBamboo)));
    scoopGeo.dispose();

    const scoopPinchGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleY: 0.65, seed: 41 });
    const scoopPinch = makeMesh('stand_scoop_matcha_pinch', scoopPinchGeo, matMatcha);
    scoopPinch.position.set(0.081 * S, L.plinthH + 0.017 * S, 0.088 * S);
    standGroup.add(scoopPinch);
    scoopPinchGeo.dispose();

    addAutoCollider(standGroup, {
      name: 'col_ceramic_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'pickup'
    });
  }

  addSocket('pickup_center', animGroup, [0, L.whiskBaseY + L.totalH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.whiskBaseY + L.handleH * 0.52, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(whiskGroup, {
    name: 'col_whisk_main',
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