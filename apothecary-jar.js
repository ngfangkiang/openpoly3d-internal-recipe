// Asset: apothecary_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'apothecary_jar',
  name: 'Apothecary Jar',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_potion', 'alchemical_vessel', 'customizable_colorway'],
  sceneTags: ['apothecary', 'jar', 'potion', 'alchemy', 'herbal', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying, shelf placement, or inventory pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_elixir',
      options: ['emerald_elixir', 'amber_tincture', 'moonlight_serum']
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
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasBrassHarness: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Herbal Elixir',
      values: { colorway: 'emerald_elixir', accentColor: '', fillRatio: 0.72, jarHeight: 0.34, hasBrassHarness: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Amber Tincture',
      values: { colorway: 'amber_tincture', accentColor: '', fillRatio: 0.48, jarHeight: 0.26, hasBrassHarness: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Moonlight Reserve',
      values: { colorway: 'moonlight_serum', accentColor: '', fillRatio: 0.88, jarHeight: 0.44, hasBrassHarness: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Arcane Serum',
      values: { colorway: 'moonlight_serum', accentColor: '#00E5FF', fillRatio: 0.80, jarHeight: 0.36, hasBrassHarness: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ruby Apothecary Jar',
      values: { colorway: 'amber_tincture', accentColor: '#FF3B6B', fillRatio: 0.64, jarHeight: 0.38, hasBrassHarness: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mortar_and_pestle',
    'dried_herb_bundle',
    'alchemy_distillation_flask',
    'apothecary_wooden_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    wrapRibbonOnSurface, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_elixir', 'amber_tincture', 'moonlight_serum'], 'emerald_elixir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.40, 0.88, 0.72);
  const jarHeight = clamp(options.jarHeight, 0.26, 0.44, 0.34);
  const hasBrassHarness = options.hasBrassHarness !== undefined ? Boolean(options.hasBrassHarness) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, jarHeight, hasBrassHarness, nightMode, scale: S
  });

  const rarityHint = colorway === 'moonlight_serum' ? 'legendary' : colorway === 'emerald_elixir' ? 'epic' : 'rare';
  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: rarityHint
  });

  const PALETTES = {
    emerald_elixir:  { liquid: '#2ECC71', herb: '#2E6F40', brass: '#D4A24C', cork: '#9C6B3F', wax: '#C93B4B', label: 'HERBA ELIXIR' },
    amber_tincture:  { liquid: '#FF9E2C', herb: '#6E4726', brass: '#C98F3B', cork: '#8B5A32', wax: '#A83232', label: 'TINCTURA SOL' },
    moonlight_serum: { liquid: '#7B61FF', herb: '#3B8C5A', brass: '#B8C4D0', cork: '#7A5438', wax: '#2F6FD6', label: 'SERUM LUNAE' }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_elixir;
  const liqHex = resolveHex(accentColor, pal.liquid);

  const rBase = 0.105 * S;
  const rBelly = 0.132 * S;
  const rShoulder = 0.122 * S;
  const rNeck = 0.068 * S;
  const rLip = 0.084 * S;
  const bodyH = jarHeight * S;
  const neckH = 0.068 * S;
  const corkH = 0.058 * S;
  const liqBotY = 0.016 * S;
  const liqTopY = liqBotY + (bodyH * 0.82 - liqBotY) * fillRatio;

  const L = strictLayout({
    S, rBase, rBelly, rShoulder, rNeck, rLip,
    bodyH, neckH, corkH, liqBotY, liqTopY, hasBrassHarness
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#DCF4FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_jar_liquid', 'emissive_core', {
    color: liqHex, roughness: 0.14, metalness: 0.06,
    emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
    dayEmissive: liqHex, dayEmissiveIntensity: 0.26,
    nightEmissive: liqHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBotanical = makeMat('mat_jar_botanical', 'organic_skin', {
    color: pal.herb, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_jar_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matParchment = makeMat('mat_jar_parchment', 'secondary_trim', {
    color: '#F3E5C8', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_elixir;
    const gHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
    if (matByName.mat_jar_botanical) matByName.mat_jar_botanical.color.set(p.herb);
    if (matByName.mat_jar_liquid) {
      matByName.mat_jar_liquid.color.set(gHex);
      setDayEmissive(matByName.mat_jar_liquid, gHex, 0.26);
      setNightEmissive(matByName.mat_jar_liquid, gHex, 1.35);
    }
  });

  const outerCurve = [
    [L.rBase * 0.86, 0],
    [L.rBase, 0.016 * S],
    [L.rBase * 0.96, 0.036 * S],
    [L.rBelly, L.bodyH * 0.22],
    [L.rBelly, L.bodyH * 0.68],
    [L.rShoulder, L.bodyH * 0.84],
    [L.rNeck, L.bodyH],
    [L.rNeck, L.bodyH + L.neckH * 0.68],
    [L.rLip, L.bodyH + L.neckH * 0.86],
    [L.rLip, L.bodyH + L.neckH]
  ];

  const evalOuterR = (y) => {
    if (y <= outerCurve[0][1]) return outerCurve[0][0];
    for (let i = 0; i < outerCurve.length - 1; i++) {
      const [r0, y0] = outerCurve[i];
      const [r1, y1] = outerCurve[i + 1];
      if (y <= y1) {
        const t = (y - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return outerCurve[outerCurve.length - 1][0];
  };

  const glassProfile = [
    [0, 0],
    ...outerCurve,
    [L.rNeck * 0.82, L.bodyH + L.neckH],
    [L.rNeck * 0.82, L.bodyH]
  ];
  const glassGeo = makeLatheProfile(glassProfile, 20);
  const glassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const liqMidY = L.liqBotY + (L.liqTopY - L.liqBotY) * 0.52;
  const liqGeo = makeLatheProfile([
    [0, L.liqBotY],
    [evalOuterR(L.liqBotY) * 0.80, L.liqBotY],
    [evalOuterR(liqMidY) * 0.86, liqMidY],
    [evalOuterR(L.liqTopY) * 0.86, L.liqTopY],
    [0, L.liqTopY]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('jar_inner_liquid', liqGeo, matLiquid, false)));
  liqGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(evalOuterR(L.liqTopY) * 0.82, 0.0045 * S, 8, 18);
  const meniscusMesh = makeMesh('jar_meniscus_ring', meniscusGeo, matLiquid, false);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(0, L.liqTopY, 0);
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const coreCenterY = L.liqBotY + (L.liqTopY - L.liqBotY) * 0.48;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
  const crystalMesh = makeMesh('jar_core_crystal', crystalGeo, matLiquid, false);
  crystalMesh.scale.set(0.85, 1.35, 0.85);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const stemSpanH = Math.max(0.06 * S, (L.liqTopY - L.liqBotY) * 0.62);
  for (const [si, sgn] of [[1, 1], [2, -1]]) {
    const stemPts = [];
    for (let k = 0; k <= 5; k++) {
      const t = k / 5;
      const a = t * 1.45 + (si - 1) * Math.PI;
      const r = (0.022 + 0.018 * Math.sin(t * Math.PI)) * S;
      stemPts.push([Math.cos(a) * r * sgn, (t - 0.5) * stemSpanH, Math.sin(a) * r]);
    }
    const stemGeo = makeTaperedTube(stemPts, [0.0055 * S, 0.003 * S], 10, 6);
    corePivot.add(makeMesh(`jar_herb_stem_${si}`, stemGeo, matBotanical, false));
    stemGeo.dispose();
  }

  const leafGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.5, scaleY: 0.35, scaleZ: 0.85, seed: 11
  });
  for (const [li, lx, ly, lz, ry, rz] of [
    [1, 0.032, 0.018, 0.018, 0.4, 0.35],
    [2, -0.030, -0.014, -0.020, 2.3, -0.4],
    [3, 0.018, -0.022, -0.028, -1.1, 0.25],
    [4, -0.022, 0.024, 0.024, 1.6, -0.3]
  ]) {
    const leaf = makeMesh(`jar_herb_leaf_${li}`, leafGeo, matBotanical, false);
    leaf.position.set(lx * S, Math.min(stemSpanH * 0.42, Math.max(-stemSpanH * 0.42, ly * S)), lz * S);
    leaf.rotation.set(0.25, ry, rz);
    corePivot.add(leaf);
  }
  leafGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [bi, bx, bf, bz, bs] of [
    [1, 0.042, 0.32, 0.024, 1.05],
    [2, -0.038, 0.58, -0.026, 0.85],
    [3, 0.020, 0.76, -0.036, 0.72],
    [4, -0.028, 0.24, 0.038, 0.92]
  ]) {
    const bub = makeMesh(`jar_elixir_bubble_${bi}`, bubbleGeo, matLiquid, false);
    const by = L.liqBotY + (L.liqTopY - L.liqBotY - 0.016 * S) * bf;
    bub.position.set(bx * S, Math.max(L.liqBotY + 0.012 * S, by), bz * S);
    bub.scale.setScalar(bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const corkTopY = L.bodyH + L.neckH + L.corkH;
  const corkGeo = makeLatheProfile([
    [0, L.bodyH + L.neckH * 0.35],
    [L.rNeck * 0.78, L.bodyH + L.neckH * 0.35],
    [L.rNeck * 0.94, L.bodyH + L.neckH + L.corkH * 0.88],
    [L.rNeck * 0.82, corkTopY],
    [0, corkTopY]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('jar_cork_stopper', corkGeo, matCork)));
  corkGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, corkTopY - 0.004 * S],
    [L.rNeck * 0.62, corkTopY - 0.004 * S],
    [L.rNeck * 0.66, corkTopY + 0.010 * S],
    [L.rNeck * 0.30, corkTopY + 0.018 * S],
    [L.rNeck * 0.44, corkTopY + 0.038 * S],
    [L.rNeck * 0.24, corkTopY + 0.052 * S],
    [0, corkTopY + 0.056 * S]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('jar_cork_finial', finialGeo, matBrass)));
  finialGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 1.01, L.bodyH + 0.008 * S],
    [L.rNeck * 1.24, L.bodyH + 0.014 * S],
    [L.rNeck * 1.24, L.bodyH + 0.040 * S],
    [L.rNeck * 1.01, L.bodyH + 0.044 * S],
    [L.rNeck * 1.01, L.bodyH + 0.008 * S]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('jar_neck_collar', neckCollarGeo, matBrass)));
  neckCollarGeo.dispose();

  const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLip * 0.94, L.bodyH + L.neckH - 0.010 * S],
    [L.rLip * 1.08, L.bodyH + L.neckH - 0.006 * S],
    [L.rLip * 1.08, L.bodyH + L.neckH + 0.006 * S],
    [L.rLip * 0.94, L.bodyH + L.neckH + 0.006 * S],
    [L.rLip * 0.94, L.bodyH + L.neckH - 0.010 * S]
  ], 16));
  animGroup.add(makeMesh('jar_lip_rim', lipRimGeo, matBrass));
  lipRimGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const stud = makeMesh(`jar_collar_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rNeck * 1.23, L.bodyH + 0.026 * S, Math.sin(a) * L.rNeck * 1.23);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const waxCapGeo = makeSmoothBlob(L.rNeck * 0.96, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.02, scaleY: 0.24, scaleZ: 1.02, seed: 5
  });
  const waxCap = markNamedPart(makeMesh('jar_wax_drip_cap', waxCapGeo, matWax));
  waxCap.position.set(-0.004 * S, L.bodyH + L.neckH + 0.012 * S, -0.004 * S);
  animGroup.add(waxCap);
  waxCapGeo.dispose();

  for (const [di, angDeg, dropLen] of [[1, 140, 0.048], [2, 205, 0.036], [3, -55, 0.030]]) {
    const a = (angDeg * Math.PI) / 180;
    const c = Math.cos(a), s = Math.sin(a);
    const yTop = L.bodyH + L.neckH + 0.006 * S;
    const yBot = yTop - dropLen * S;
    const dripPts = [
      [c * (L.rLip * 1.04), yTop, s * (L.rLip * 1.04)],
      [c * (evalOuterR((yTop + yBot) * 0.5) + 0.008 * S), (yTop + yBot) * 0.5, s * (evalOuterR((yTop + yBot) * 0.5) + 0.008 * S)],
      [c * (evalOuterR(yBot) + 0.010 * S), yBot, s * (evalOuterR(yBot) + 0.010 * S)]
    ];
    const dripGeo = makeTaperedTube(dripPts, [0.007 * S, 0.009 * S], 8, 6);
    animGroup.add(makeMesh(`jar_wax_drip_${di}`, dripGeo, matWax));
    dripGeo.dispose();
  }

  const matLabelDecal = makeCanvasDecal('mat_jar_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#3A2616';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.42, w - 48);
    ctx2d.font = 'bold 16px serif';
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.fillText('APOTHECARIUM · NO. VII', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 160, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('jar_front_label_decal', glassMesh, matLabelDecal, [L.rBelly * 1.12, L.bodyH * 0.36], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: true,
    parent: animGroup
  });

  const matGradDecal = makeCanvasDecal('mat_jar_graduations', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    for (let i = 1; i <= 5; i++) {
      const y = h * (0.15 + (i - 1) * 0.17);
      const half = i % 2 === 1 ? w * 0.30 : w * 0.18;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - half, y);
      ctx2d.lineTo(w * 0.5 + half, y);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('250 ML', w * 0.5, h * 0.94, w - 24);
  }, { width: 128, height: 192, roughness: 0.35, metalness: 0.15, alphaTest: 0.25 });

  mountSurfaceDecal('jar_back_graduations', glassMesh, matGradDecal, [L.rBelly * 0.52, L.bodyH * 0.42], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: true,
    parent: animGroup
  });

  if (L.hasBrassHarness) {
    const footPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBase * 1.06, 0],
      [L.rBase * 1.10, 0.026 * S],
      [L.rBase * 0.98, 0.032 * S],
      [L.rBase * 0.92, 0.012 * S],
      [0, 0.012 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_foot_plinth', footPlinthGeo, matBrass)));
    footPlinthGeo.dispose();

    const yBand = L.bodyH * 0.78;
    const rBand = evalOuterR(yBand);
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBand + 0.003 * S, yBand - 0.010 * S],
      [rBand + 0.012 * S, yBand - 0.007 * S],
      [rBand + 0.012 * S, yBand + 0.007 * S],
      [rBand + 0.003 * S, yBand + 0.010 * S],
      [rBand + 0.003 * S, yBand - 0.010 * S]
    ], 18));
    animGroup.add(makeMesh('jar_shoulder_band', waistBandGeo, matBrass));
    waistBandGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const c = Math.cos(ang), s = Math.sin(ang);
      const ribPts = [];
      for (let k = 0; k <= 8; k++) {
        const y = 0.022 * S + (k / 8) * (L.bodyH - 0.006 * S);
        const r = evalOuterR(y) + 0.0075 * S;
        ribPts.push([c * r, y, s * r]);
      }
      const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
      animGroup.add(makeMesh(`jar_harness_rib_${i + 1}`, ribGeo, matBrass));
      ribGeo.dispose();
    }

    const twineGeo = wrapRibbonOnSurface(L.rNeck * 1.24, L.bodyH + 0.012 * S, L.bodyH + 0.042 * S, {
      turns: 2.5, samples: 28, thickness: 0.005 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'round'
    });
    animGroup.add(makeMesh('jar_neck_twine', twineGeo, matWax));
    twineGeo.dispose();

    const maxBodyR = Math.max(L.rBelly, L.rShoulder, L.rBase);
    const tagX = maxBodyR + 0.014 * S;
    const tagY = L.bodyH * 0.64;
    const tagGeo = makeRoundedBox(0.009 * S, 0.068 * S, 0.044 * S, 0.003 * S, 1, 2.5);
    const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matParchment));
    tagMesh.position.set(tagX, tagY, 0);
    tagMesh.rotation.z = 0.06;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    makeStrutBetween('jar_tag_cord', [L.rNeck * 1.22, L.bodyH + 0.026 * S, 0], [tagX, tagY + 0.030 * S, 0], 0.003 * S, matWax, {
      embed: 0.004 * S, radialSeg: 6, parent: animGroup
    });

    const sealGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.006 * S, 10);
    const sealMesh = makeMesh('jar_tag_wax_seal', sealGeo, matWax);
    sealMesh.rotation.z = Math.PI * 0.5;
    sealMesh.position.set(tagX + 0.006 * S, tagY + 0.014 * S, 0);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, (L.bodyH + L.neckH) * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_apothecary_jar',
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