// Asset: matcha_whisk_and_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Ceremonial Japanese chawan bowl with frothy matcha, bamboo chasen whisk on stand, chashaku scoop & cedar tray.
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
  id: 'matcha_whisk_and_bowl',
  name: 'Matcha Whisk and Bowl',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_beverage', 'customizable_colorway'],
  sceneTags: ['matcha', 'tea', 'bowl', 'chawan', 'whisk', 'chasen', 'japanese', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for holding or placing the ceremonial matcha set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kyoto_raku',
      options: ['kyoto_raku', 'celadon_jade', 'kintsugi_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.40,
      max: 0.88,
      step: 0.08
    },
    hasWhiskAndTray: {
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
      label: 'Kyoto Raku Tea Set',
      values: { colorway: 'kyoto_raku', accentColor: '', fillRatio: 0.72, hasWhiskAndTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Celadon Chawan',
      values: { colorway: 'celadon_jade', accentColor: '', fillRatio: 0.40, hasWhiskAndTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Kintsugi Ceremony',
      values: { colorway: 'kintsugi_obsidian', accentColor: '', fillRatio: 0.88, hasWhiskAndTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Tea House',
      values: { colorway: 'kintsugi_obsidian', accentColor: '#FF9E2C', fillRatio: 0.76, hasWhiskAndTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Raku Bowl',
      values: { colorway: 'kyoto_raku', accentColor: '#7BE85A', fillRatio: 0.64, hasWhiskAndTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bamboo_tea_caddy',
    'matcha_mochi_plate',
    'cast_iron_tetsubin_kettle',
    'ceramic_teacup_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeRecessedPanel, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kyoto_raku', 'celadon_jade', 'kintsugi_obsidian'], 'kyoto_raku');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.40, 0.88, 0.72);
  const hasWhiskAndTray = options.hasWhiskAndTray !== undefined ? Boolean(options.hasWhiskAndTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasWhiskAndTray, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    kyoto_raku: {
      glaze: '#433834',
      drip: '#6F5544',
      clay: '#B89B7C',
      matcha: '#4E8F36',
      foam: '#8CCB5E',
      cedar: '#9C6B3F',
      bamboo: '#D8BC82',
      matCloth: '#7E8F64',
      thread: '#2D2826',
      gold: '#D4A24C',
      glow: '#FF9E2C'
    },
    celadon_jade: {
      glaze: '#7DA898',
      drip: '#B8D4C5',
      clay: '#C9B8A3',
      matcha: '#468831',
      foam: '#88C95A',
      cedar: '#8B5E38',
      bamboo: '#E0C78E',
      matCloth: '#596A58',
      thread: '#3A312C',
      gold: '#D8B15A',
      glow: '#9CF278'
    },
    kintsugi_obsidian: {
      glaze: '#2A2D34',
      drip: '#404552',
      clay: '#6E6259',
      matcha: '#3E822B',
      foam: '#7FC252',
      cedar: '#6E4726',
      bamboo: '#CFAF72',
      matCloth: '#49423B',
      thread: '#1F1D1C',
      gold: '#E6B84C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kyoto_raku;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = 0.50 * S;
  const trayD = 0.34 * S;
  const trayH = 0.032 * S;
  const trayFootH = 0.012 * S;
  const trayRecess = 0.012 * S;
  const matH = 0.006 * S;
  const trayDeckY = trayFootH + trayH - trayRecess;
  const bowlBaseY = hasWhiskAndTray ? (trayDeckY + matH) : 0;
  const bowlX = hasWhiskAndTray ? -0.088 * S : 0;
  const bowlZ = hasWhiskAndTray ? 0.008 * S : 0;

  const bowlH = 0.172 * S;
  const rBowlFoot = 0.070 * S;
  const rBowlBelly = 0.142 * S;
  const rBowlRim = 0.132 * S;
  const bowlWallT = 0.015 * S;
  const bowlFloorY = 0.026 * S;

  const whiskX = 0.138 * S;
  const whiskZ = -0.028 * S;
  const standH = 0.128 * S;
  const rStandBase = 0.048 * S;
  const rStandWaist = 0.024 * S;
  const rStandCrown = 0.044 * S;
  const whiskTopY = bowlBaseY + standH + 0.082 * S;
  const rWhiskHandle = 0.020 * S;

  const scoopX = 0.118 * S;
  const scoopZ = 0.096 * S;

  const L = strictLayout({
    S,
    trayW, trayD, trayH, trayFootH, trayRecess, matH, trayDeckY,
    bowlBaseY, bowlX, bowlZ, bowlH, rBowlFoot, rBowlBelly, rBowlRim, bowlWallT, bowlFloorY,
    whiskX, whiskZ, standH, rStandBase, rStandWaist, rStandCrown, whiskTopY, rWhiskHandle,
    scoopX, scoopZ
  });

  const matGlaze = makeMat('mat_chawan_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.32, metalness: 0.06,
    clearcoat: 0.45, clearcoatRoughness: 0.22, hdrClearcoat: 0.65,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matDrip = makeMat('mat_chawan_drip', 'secondary_trim', {
    color: pal.drip, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.28, aoMode: 'warm'
  });
  const matClay = makeMat('mat_stoneware_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
  });
  const matMatcha = makeMat('mat_matcha_liquid', 'organic_skin', {
    color: pal.matcha, roughness: 0.14, metalness: 0.04,
    clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm'
  });
  const matFoam = makeMat('mat_matcha_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.54, metalness: 0.0, aoMode: 'warm'
  });
  const matCedar = makeMat('mat_cedar_tray', 'wood_natural', {
    color: pal.cedar, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matBamboo = makeMat('mat_bamboo_natural', 'wood_natural', {
    color: pal.bamboo, roughness: 0.62, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matMatCloth = makeMat('mat_woven_mat', 'cloth_accent', {
    color: pal.matCloth, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matThread = makeMat('mat_silk_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_kintsugi_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_ceremony_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kyoto_raku;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chawan_glaze) matByName.mat_chawan_glaze.color.set(p.glaze);
    if (matByName.mat_chawan_drip) matByName.mat_chawan_drip.color.set(p.drip);
    if (matByName.mat_stoneware_clay) matByName.mat_stoneware_clay.color.set(p.clay);
    if (matByName.mat_matcha_liquid) matByName.mat_matcha_liquid.color.set(p.matcha);
    if (matByName.mat_matcha_foam) matByName.mat_matcha_foam.color.set(p.foam);
    if (matByName.mat_cedar_tray) matByName.mat_cedar_tray.color.set(p.cedar);
    if (matByName.mat_bamboo_natural) matByName.mat_bamboo_natural.color.set(p.bamboo);
    if (matByName.mat_woven_mat) matByName.mat_woven_mat.color.set(p.matCloth);
    if (matByName.mat_silk_thread) matByName.mat_silk_thread.color.set(p.thread);
    if (matByName.mat_kintsugi_gold) matByName.mat_kintsugi_gold.color.set(p.gold);
    if (matByName.mat_ceremony_glow) {
      matByName.mat_ceremony_glow.color.set(g);
      setDayEmissive(matByName.mat_ceremony_glow, g, 0.14);
      setNightEmissive(matByName.mat_ceremony_glow, g, 1.35);
    }
  });

  const evalBowlOuterR = (yLocal) => {
    const u = Math.max(0, Math.min(1, yLocal / L.bowlH));
    if (u < 0.12) return L.rBowlFoot + (L.rBowlFoot * 1.06 - L.rBowlFoot) * (u / 0.12);
    if (u < 0.45) {
      const t = (u - 0.12) / 0.33;
      return L.rBowlFoot * 1.06 + (L.rBowlBelly - L.rBowlFoot * 1.06) * Math.sin(t * Math.PI * 0.5);
    }
    const t = (u - 0.45) / 0.55;
    return L.rBowlBelly + (L.rBowlRim - L.rBowlBelly) * (t * t);
  };

  // --- 1. CERAMIC CHAWAN BOWL ---
  const bowlGroup = new THREE.Group();
  bowlGroup.name = 'chawan_bowl_group';
  bowlGroup.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlFoot, 0],
    [L.rBowlFoot * 1.04, L.bowlH * 0.12],
    [L.rBowlFoot * 0.84, L.bowlH * 0.12],
    [0, L.bowlH * 0.08]
  ], 20);
  bowlGroup.add(markNamedPart(makeMesh('chawan_foot_kodai', footGeo, matClay)));
  footGeo.dispose();

  const chawanProfile = [
    [0, L.bowlH * 0.08],
    [L.rBowlFoot * 0.96, L.bowlH * 0.09],
    [L.rBowlFoot * 1.08, L.bowlH * 0.15],
    [L.rBowlBelly * 0.88, L.bowlH * 0.26],
    [L.rBowlBelly, L.bowlH * 0.46],
    [L.rBowlBelly * 0.99, L.bowlH * 0.68],
    [L.rBowlRim * 1.01, L.bowlH * 0.92],
    [L.rBowlRim, L.bowlH],
    [L.rBowlRim - L.bowlWallT * 0.5, L.bowlH + 0.004 * S],
    [L.rBowlRim - L.bowlWallT, L.bowlH * 0.96],
    [L.rBowlBelly - L.bowlWallT * 1.05, L.bowlH * 0.62],
    [L.rBowlBelly * 0.84 - L.bowlWallT, L.bowlH * 0.34],
    [L.rBowlFoot * 0.78, L.bowlFloorY + 0.012 * S],
    [0, L.bowlFloorY]
  ];
  const chawanGeo = makeLatheProfile(chawanProfile, 26);
  const chawanMesh = markNamedPart(makeMesh('chawan_bowl_body', chawanGeo, matGlaze));
  bowlGroup.add(chawanMesh);
  chawanGeo.dispose();

  const dripRingGeo = makeLatheProfile([
    [evalBowlOuterR(L.bowlH * 0.52) - 0.003 * S, L.bowlH * 0.52],
    [evalBowlOuterR(L.bowlH * 0.56) + 0.005 * S, L.bowlH * 0.56],
    [evalBowlOuterR(L.bowlH * 0.64) + 0.006 * S, L.bowlH * 0.64],
    [evalBowlOuterR(L.bowlH * 0.70) - 0.003 * S, L.bowlH * 0.70]
  ], 24);
  bowlGroup.add(makeMesh('chawan_glaze_drip_band', dripRingGeo, matDrip));
  dripRingGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowlRim - L.bowlWallT * 0.92, L.bowlH * 0.97],
    [L.rBowlRim + 0.003 * S, L.bowlH * 0.98],
    [L.rBowlRim + 0.002 * S, L.bowlH + 0.005 * S],
    [L.rBowlRim - L.bowlWallT * 0.85, L.bowlH + 0.005 * S]
  ], 24));
  bowlGroup.add(makeMesh('chawan_rim_lip', rimBandGeo, matGold));
  rimBandGeo.dispose();

  const kintsugiPts1 = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const y = L.bowlH * (0.28 + t * 0.68);
    const ang = 0.42 + Math.sin(t * Math.PI * 1.4) * 0.24;
    const r = evalBowlOuterR(y) + 0.003 * S;
    kintsugiPts1.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
  }
  const kintsugiGeo1 = makeTaperedTube(kintsugiPts1, [0.0035 * S, 0.0045 * S, 0.003 * S], 10, 6, { profile: 'd_trim' });
  bowlGroup.add(markNamedPart(makeMesh('chawan_kintsugi_seam_1', kintsugiGeo1, matGold)));
  kintsugiGeo1.dispose();

  const kintsugiPts2 = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const y = L.bowlH * (0.48 + t * 0.42);
    const ang = 0.52 + t * 0.38;
    const r = evalBowlOuterR(y) + 0.003 * S;
    kintsugiPts2.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
  }
  const kintsugiGeo2 = makeTaperedTube(kintsugiPts2, 0.003 * S, 8, 6, { profile: 'd_trim' });
  bowlGroup.add(makeMesh('chawan_kintsugi_seam_2', kintsugiGeo2, matGold));
  kintsugiGeo2.dispose();

  const sealBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.010 * S, 0.005 * S, 1, 2.5));
  const sealBack = makeMesh('chawan_potter_seal_back', sealBackGeo, matClay);
  const sealBackY = L.bowlH * 0.32;
  sealBack.position.set(0, sealBackY, -(evalBowlOuterR(sealBackY) + 0.001 * S));
  sealBack.rotation.x = 0.22;
  bowlGroup.add(sealBack);
  sealBackGeo.dispose();

  const bowlGlowStudGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const bowlGlowStud = makeMesh('chawan_kintsugi_jewel', bowlGlowStudGeo, matGlow, false);
  const studY = L.bowlH * 0.62;
  const studAng = 0.56;
  const studR = evalBowlOuterR(studY) + 0.0035 * S;
  bowlGlowStud.position.set(Math.sin(studAng) * studR, studY, Math.cos(studAng) * studR);
  bowlGroup.add(bowlGlowStud);
  bowlGlowStudGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chawan_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#332822';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8CCB5E';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.43, h * 0.52, w * 0.14, h * 0.07, -0.5, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.57, h * 0.48, w * 0.14, h * 0.07, 0.5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MATCHA', w * 0.5, h * 0.72, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('chawan_front_crest', chawanMesh, matCrestDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [-0.022 * S, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bowlGroup
  });

  // --- 2. MATCHA LIQUID & WHIPPED MICRO-FOAM CREMA ---
  const liqLocalY = L.bowlFloorY + 0.022 * S + (L.bowlH - L.bowlFloorY - 0.044 * S) * fillRatio;
  const rLiqTop = Math.max(L.rBowlFoot * 0.75, evalBowlOuterR(liqLocalY) - L.bowlWallT - 0.004 * S);
  const liqGeo = makeLatheProfile([
    [0, L.bowlFloorY + 0.006 * S],
    [rLiqTop * 0.82, L.bowlFloorY + 0.006 * S],
    [rLiqTop, liqLocalY - 0.004 * S],
    [rLiqTop * 0.96, liqLocalY + 0.002 * S],
    [0, liqLocalY]
  ], 22);
  bowlGroup.add(markNamedPart(makeMesh('matcha_tea_liquid', liqGeo, matMatcha)));
  liqGeo.dispose();

  const foamRingGeo = makeLatheProfile([
    [rLiqTop * 0.52, liqLocalY - 0.001 * S],
    [rLiqTop * 0.96, liqLocalY - 0.001 * S],
    [rLiqTop * 0.93, liqLocalY + 0.007 * S],
    [rLiqTop * 0.68, liqLocalY + 0.009 * S],
    [rLiqTop * 0.50, liqLocalY + 0.003 * S]
  ], 22);
  bowlGroup.add(markNamedPart(makeMesh('matcha_foam_ring', foamRingGeo, matFoam)));
  foamRingGeo.dispose();

  const swirlPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const ang = t * Math.PI * 2.5;
    const r = rLiqTop * (0.08 + t * 0.42);
    swirlPts.push([Math.cos(ang) * r, liqLocalY + (0.011 - t * 0.005) * S, Math.sin(ang) * r]);
  }
  const swirlGeo = makeTaperedTube(swirlPts, [0.014 * S, 0.012 * S, 0.007 * S], 16, 6);
  bowlGroup.add(markNamedPart(makeMesh('matcha_foam_swirl', swirlGeo, matFoam)));
  swirlGeo.dispose();

  const puffOffsets = [
    [0.036, 0.022, 0.024, 1.0],
    [-0.040, 0.018, 0.022, 0.92],
    [0.014, -0.042, 0.021, 0.88],
    [-0.028, -0.032, 0.019, 0.84],
    [0.048, -0.016, 0.018, 0.80]
  ];
  for (let i = 0; i < puffOffsets.length; i++) {
    const [px, pz, pr, ps] = puffOffsets[i];
    const puffGeo = makeSmoothBlob(pr * S, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.8, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: 11 + i
    });
    const puff = makeMesh(`matcha_foam_puff_${i + 1}`, puffGeo, matFoam);
    puff.position.set(px * S, liqLocalY + 0.005 * S, pz * S);
    puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    puff.scale.setScalar(ps);
    bowlGroup.add(puff);
    puffGeo.dispose();
  }

  const bubGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const bubCoords = [
    [0.024, 0.056, 1.0],
    [-0.056, 0.014, 0.82],
    [0.058, 0.024, 0.75],
    [-0.016, -0.058, 0.90]
  ];
  for (let i = 0; i < bubCoords.length; i++) {
    const [bx, bz, bs] = bubCoords[i];
    const bub = makeMesh(`matcha_micro_bubble_${i + 1}`, bubGeo, matFoam);
    bub.position.set(bx * S, liqLocalY + 0.008 * S, bz * S);
    bub.scale.set(bs, bs * 0.65, bs);
    bowlGroup.add(bub);
  }
  bubGeo.dispose();

  // --- 3. OPTIONAL CEDAR TRAY, BAMBOO CHASEN WHISK, STAND & CHASHAKU SCOOP ---
  if (hasWhiskAndTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayRecess, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('matcha_cedar_tray', trayGeo, matCedar));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.trayFootH + 0.004 * S, 0.055 * S, 0.006 * S, 1, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.trayH + 0.004 * S, 0.024 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matCedar);
        foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), L.trayFootH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - 0.048 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matGold);
        bracket.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.trayFootH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.008 * S));
        animGroup.add(bracket);
      }

      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.004 * S), L.trayFootH + L.trayH * 0.55, -0.058 * S],
        [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayH * 0.62, -0.046 * S],
        [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayH * 0.62, 0.046 * S],
        [sx * (L.trayW * 0.5 - 0.004 * S), L.trayFootH + L.trayH * 0.55, 0.058 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 12, 8);
      animGroup.add(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matGold));
      handleGeo.dispose();
    }
    trayFootGeo.dispose();
    bracketGeo.dispose();

    const matGeo = makeRoundedBox(L.trayW - 0.054 * S, L.matH, L.trayD - 0.054 * S, 0.003 * S, 1, 2.4);
    const matMesh = markNamedPart(makeMesh('matcha_woven_mat', matGeo, matMatCloth));
    matMesh.position.set(0, L.trayDeckY + L.matH * 0.5, 0);
    animGroup.add(matMesh);
    matGeo.dispose();

    const traySealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5));
    const traySeal = makeMesh('tray_front_ember_seal', traySealGeo, matGlow, false);
    traySeal.position.set(0, L.trayFootH + L.trayH * 0.52, L.trayD * 0.5 + 0.003 * S);
    animGroup.add(traySeal);
    traySealGeo.dispose();

    // Ceramic Whisk Stand (Kusenaoshi) + Bamboo Whisk (Chasen)
    const whiskGroup = new THREE.Group();
    whiskGroup.name = 'chasen_whisk_assembly';
    whiskGroup.position.set(L.whiskX, L.bowlBaseY, L.whiskZ);
    animGroup.add(whiskGroup);

    const standGeo = makeLatheProfile([
      [0, 0],
      [L.rStandBase, 0],
      [L.rStandBase * 0.96, L.standH * 0.14],
      [L.rStandWaist, L.standH * 0.42],
      [L.rStandCrown, L.standH * 0.72],
      [L.rStandCrown * 0.86, L.standH * 0.92],
      [L.rStandCrown * 0.48, L.standH],
      [0, L.standH]
    ], 18);
    whiskGroup.add(markNamedPart(makeMesh('chasen_ceramic_stand', standGeo, matGlaze)));
    standGeo.dispose();

    const standRimGeo = makeLatheProfile([
      [L.rStandBase * 0.95, 0],
      [L.rStandBase * 1.03, 0.004 * S],
      [L.rStandBase * 1.02, 0.012 * S],
      [L.rStandBase * 0.92, 0.012 * S]
    ], 16);
    whiskGroup.add(makeMesh('chasen_stand_foot', standRimGeo, matClay));
    standRimGeo.dispose();

    const handleBotY = L.standH + 0.008 * S;
    const handleTopY = L.standH + 0.082 * S;
    const handleGeo = makeLatheProfile([
      [0, handleBotY],
      [L.rWhiskHandle * 1.18, handleBotY],
      [L.rWhiskHandle * 1.05, handleBotY + 0.022 * S],
      [L.rWhiskHandle * 0.96, handleBotY + 0.044 * S],
      [L.rWhiskHandle * 1.12, handleBotY + 0.052 * S],
      [L.rWhiskHandle * 0.98, handleTopY - 0.006 * S],
      [L.rWhiskHandle * 0.88, handleTopY],
      [0, handleTopY]
    ], 16);
    whiskGroup.add(markNamedPart(makeMesh('chasen_bamboo_handle', handleGeo, matBamboo)));
    handleGeo.dispose();

    const threadGeo = makeLatheProfile([
      [L.rWhiskHandle * 1.16, handleBotY - 0.002 * S],
      [L.rWhiskHandle * 1.28, handleBotY + 0.002 * S],
      [L.rWhiskHandle * 1.24, handleBotY + 0.016 * S],
      [L.rWhiskHandle * 1.10, handleBotY + 0.018 * S]
    ], 16);
    whiskGroup.add(markNamedPart(makeMesh('chasen_silk_binding', threadGeo, matThread)));
    threadGeo.dispose();

    const tineCount = 12;
    for (let i = 0; i < tineCount; i++) {
      const ang = (i / tineCount) * Math.PI * 2;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const tinePts = [
        [c * L.rWhiskHandle * 1.02, handleBotY + 0.008 * S, s * L.rWhiskHandle * 1.02],
        [c * (L.rStandCrown + 0.008 * S), L.standH * 0.92, s * (L.rStandCrown + 0.008 * S)],
        [c * (L.rStandCrown + 0.014 * S), L.standH * 0.68, s * (L.rStandCrown + 0.014 * S)],
        [c * (L.rStandWaist + 0.024 * S), L.standH * 0.40, s * (L.rStandWaist + 0.024 * S)],
        [c * (L.rStandWaist + 0.016 * S), L.standH * 0.24, s * (L.rStandWaist + 0.016 * S)]
      ];
      const tineGeo = makeTaperedTube(tinePts, [0.0042 * S, 0.0034 * S, 0.0022 * S], 10, 5, { profile: 'strap' });
      whiskGroup.add(makeMesh(`chasen_bamboo_tine_${i + 1}`, tineGeo, matBamboo));
      tineGeo.dispose();
    }

    // Bamboo Tea Scoop (Chashaku) on Ceramic Rest
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.4));
    const scoopRest = markNamedPart(makeMesh('chashaku_ceramic_rest', restGeo, matClay));
    scoopRest.position.set(L.scoopX, L.bowlBaseY + 0.009 * S, L.scoopZ);
    animGroup.add(scoopRest);
    restGeo.dispose();

    const scoopPts = [
      [L.scoopX - 0.072 * S, L.bowlBaseY + 0.022 * S, L.scoopZ + 0.018 * S],
      [L.scoopX - 0.012 * S, L.bowlBaseY + 0.024 * S, L.scoopZ + 0.002 * S],
      [L.scoopX + 0.056 * S, L.bowlBaseY + 0.026 * S, L.scoopZ - 0.014 * S],
      [L.scoopX + 0.078 * S, L.bowlBaseY + 0.018 * S, L.scoopZ - 0.020 * S]
    ];
    const scoopGeo = makeTaperedTube(scoopPts, [0.007 * S, 0.008 * S, 0.011 * S, 0.009 * S], 12, 6, {
      profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('chashaku_bamboo_scoop', scoopGeo, matBamboo)));
    scoopGeo.dispose();

    const powderGeo = makeSmoothBlob(0.010 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.65, scaleZ: 0.95, seed: 23
    });
    const powderMound = makeMesh('chashaku_matcha_powder', powderGeo, matFoam);
    powderMound.position.set(L.scoopX + 0.068 * S, L.bowlBaseY + 0.026 * S, L.scoopZ - 0.017 * S);
    animGroup.add(powderMound);
    powderGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.bowlX, L.bowlBaseY + L.bowlH * 0.5, L.bowlZ], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_matcha_set_main',
    type: 'box',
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