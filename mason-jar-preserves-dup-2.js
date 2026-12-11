// Asset: mason_jar_preserves | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Stylized Artisan Mason Jar Preserves

export const meta = {
  id: 'mason_jar_preserves',
  name: 'Mason Jar Preserves',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['food', 'jar', 'mason_jar', 'preserves', 'jam', 'kitchen', 'farm', 'cozy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for picking up or placing the mason jar'
  },
  parameters: {
    flavor: {
      type: 'select',
      group: 'style',
      default: 'strawberry',
      options: ['strawberry', 'apricot_peach', 'blueberry']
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
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasClothBonnet: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Strawberry Country Jar',
      values: { flavor: 'strawberry', accentColor: '', fillRatio: 0.78, jarHeight: 0.36, hasClothBonnet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Apricot Tin-Top',
      values: { flavor: 'apricot_peach', accentColor: '', fillRatio: 0.50, jarHeight: 0.28, hasClothBonnet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Blueberry Pantry Jar',
      values: { flavor: 'blueberry', accentColor: '', fillRatio: 0.88, jarHeight: 0.44, hasClothBonnet: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Pantry Glow Jar',
      values: { flavor: 'strawberry', accentColor: '#FF9E2C', fillRatio: 0.80, jarHeight: 0.38, hasClothBonnet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Peach Canning Jar',
      values: { flavor: 'apricot_peach', accentColor: '', fillRatio: 0.70, jarHeight: 0.42, hasClothBonnet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'honey_dipper_pot',
    'artisan_sourdough_loaf',
    'berry_cream_tart',
    'wooden_picnic_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
    makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const flavor = pick(options.flavor, ['strawberry', 'apricot_peach', 'blueberry'], 'strawberry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.78);
  const jarHeight = clamp(options.jarHeight, 0.28, 0.46, 0.36);
  const hasClothBonnet = options.hasClothBonnet !== undefined ? Boolean(options.hasClothBonnet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    flavor, accentColor, fillRatio, jarHeight, hasClothBonnet, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    strawberry: {
      jam: '#C92A3E', chunk: '#8E1728', seed: '#F6D78A',
      cloth: '#D9434E', clothStripe: '#FFF6E8', lid: '#D4A24C',
      gasket: '#C84A38', seal: '#D63848', title: 'STRAWBERRY'
    },
    apricot_peach: {
      jam: '#E8872B', chunk: '#C45B18', seed: '#FFF0C2',
      cloth: '#E39A3B', clothStripe: '#FFF8EC', lid: '#CFA052',
      gasket: '#C95A36', seal: '#E88B28', title: 'APRICOT'
    },
    blueberry: {
      jam: '#3E327A', chunk: '#241B52', seed: '#B8B2E6',
      cloth: '#4668B8', clothStripe: '#F4F7FC', lid: '#BFC8D4',
      gasket: '#A8423B', seal: '#5A4BC4', title: 'BLUEBERRY'
    }
  };
  const pal = PALETTES[flavor] || PALETTES.strawberry;
  const jamHex = resolveHex(accentColor, pal.jam);
  const sealHex = resolveHex(accentColor, pal.seal);

  const bodyH = jarHeight * S;
  const rBody = 0.132 * S;
  const rBase = 0.114 * S;
  const rShoulder = 0.126 * S;
  const rNeck = 0.094 * S;
  const neckH = 0.056 * S;
  const shoulderY = bodyH * 0.78;
  const neckBaseY = bodyH;
  const neckTopY = bodyH + neckH;
  const lidH = 0.040 * S;
  const rLid = rNeck + 0.014 * S;
  const glassWall = 0.013 * S;
  const jamBotY = 0.018 * S;
  const jamTopY = jamBotY + (shoulderY - jamBotY - 0.008 * S) * fillRatio;

  const L = strictLayout({
    S, bodyH, rBody, rBase, rShoulder, rNeck, neckH,
    shoulderY, neckBaseY, neckTopY, lidH, rLid, glassWall, jamBotY, jamTopY
  });

  const evalOuterR = (y) => {
    if (y <= 0.024 * S) return L.rBase + (L.rBody - L.rBase) * Math.max(0, y / (0.024 * S));
    if (y <= L.shoulderY) return L.rBody;
    if (y <= L.neckBaseY) {
      const t = (y - L.shoulderY) / Math.max(0.001, L.neckBaseY - L.shoulderY);
      const sm = t * t * (3 - 2 * t);
      return L.rBody * (1 - sm) + L.rNeck * sm;
    }
    return L.rNeck;
  };

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#E6F6FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matJam = makeMat('mat_jam_core', 'organic_skin', {
    color: jamHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.65,
    aoMode: 'warm',
    emissive: jamHex, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: jamHex, dayEmissiveIntensity: 0.04,
    nightEmissive: jamHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matChunk = makeMat('mat_fruit_chunk', 'organic_skin', {
    color: pal.chunk, roughness: 0.26, metalness: 0.02, aoMode: 'warm'
  });
  const matSeed = makeMat('mat_fruit_seed', 'organic_skin', {
    color: pal.seed, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matLid = makeMat('mat_lid_metal', 'metal_hardware', {
    color: pal.lid, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.64, metalness: 0.02, microKind: 'rubber'
  });
  const matCloth = makeMat('mat_cloth_bonnet', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTwine = makeMat('mat_jar_twine', 'wood_natural', {
    color: '#B89362', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matParchment = makeMat('mat_jar_parchment', 'secondary_trim', {
    color: '#F4E5C8', roughness: 0.80, metalness: 0.0
  });
  const matSeal = makeMat('mat_wax_seal', 'emissive_core', {
    color: sealHex, roughness: 0.22, metalness: 0.08,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.10,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.flavor] || PALETTES.strawberry;
    const jHex = rHex(applied.accentColor, p.jam);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_jam_core) {
      matByName.mat_jam_core.color.set(jHex);
      setDayEmissive(matByName.mat_jam_core, jHex, 0.04);
      setNightEmissive(matByName.mat_jam_core, jHex, 0.22);
    }
    if (matByName.mat_fruit_chunk) matByName.mat_fruit_chunk.color.set(p.chunk);
    if (matByName.mat_fruit_seed) matByName.mat_fruit_seed.color.set(p.seed);
    if (matByName.mat_lid_metal) matByName.mat_lid_metal.color.set(p.lid);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_cloth_bonnet) matByName.mat_cloth_bonnet.color.set(p.cloth);
    if (matByName.mat_wax_seal) {
      matByName.mat_wax_seal.color.set(sHex);
      setDayEmissive(matByName.mat_wax_seal, sHex, 0.10);
      setNightEmissive(matByName.mat_wax_seal, sHex, 1.25);
    }
  });

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase, 0.008 * S],
    [L.rBody, 0.032 * S],
    [L.rBody, L.shoulderY],
    [L.rShoulder, L.shoulderY + (L.neckBaseY - L.shoulderY) * 0.35],
    [L.rNeck * 1.08, L.shoulderY + (L.neckBaseY - L.shoulderY) * 0.78],
    [L.rNeck, L.neckBaseY],
    [L.rNeck, L.neckTopY - 0.010 * S],
    [L.rNeck * 1.07, L.neckTopY],
    [L.rNeck * 0.88, L.neckTopY],
    [L.rNeck * 0.88, L.neckBaseY - 0.006 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false)));
  glassGeo.dispose();

  const rJamBot = L.rBase - L.glassWall;
  const rJamWall = L.rBody - L.glassWall;
  const rJamTop = Math.max(0.04 * S, evalOuterR(L.jamTopY) - L.glassWall);
  const jamGeo = makeLatheProfile([
    [0, L.jamBotY],
    [rJamBot * 0.85, L.jamBotY],
    [rJamWall, Math.min(L.jamTopY * 0.45, L.jamBotY + 0.024 * S)],
    [rJamWall, Math.max(L.jamBotY + 0.026 * S, L.jamTopY - 0.012 * S)],
    [rJamTop, L.jamTopY],
    [rJamTop * 0.84, L.jamTopY - 0.004 * S],
    [0, L.jamTopY - 0.006 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('jar_jam_fill', jamGeo, matJam, false)));
  jamGeo.dispose();

  const chunkCount = 6;
  for (let i = 0; i < chunkCount; i++) {
    const ang = (i / chunkCount) * Math.PI * 2 + 0.35;
    const tY = 0.20 + (i % 3) * 0.28 + (rand() - 0.5) * 0.08;
    const cy = Math.min(L.jamTopY - 0.016 * S, L.jamBotY + (L.jamTopY - L.jamBotY) * tY);
    const rChunk = (0.020 + (i % 2) * 0.006) * S;
    const rOrbit = Math.max(0.02 * S, evalOuterR(cy) - L.glassWall - rChunk * 0.92);
    const cGeo = makeSmoothBlob(rChunk, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 11 + i * 7
    });
    const chunk = makeMesh(`jar_fruit_chunk_${i + 1}`, cGeo, matChunk, false);
    chunk.position.set(Math.cos(ang) * rOrbit, cy, Math.sin(ang) * rOrbit);
    chunk.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
    animGroup.add(chunk);
    cGeo.dispose();
  }

  const seedGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.85;
    const sy = L.jamBotY + (L.jamTopY - L.jamBotY) * (0.28 + (i % 3) * 0.24);
    const rOrbit = Math.max(0.02 * S, evalOuterR(sy) - L.glassWall - 0.004 * S);
    const seed = makeMesh(`jar_jam_seed_${i + 1}`, seedGeo, matSeed, false);
    seed.position.set(Math.cos(ang) * rOrbit, sy, Math.sin(ang) * rOrbit);
    seed.scale.set(0.75, 1.35, 0.75);
    animGroup.add(seed);
  }
  seedGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rNeck * 0.96, L.neckBaseY + 0.002 * S],
    [L.rNeck * 1.10, L.neckBaseY + 0.005 * S],
    [L.rNeck * 1.10, L.neckBaseY + 0.015 * S],
    [L.rNeck * 0.96, L.neckBaseY + 0.017 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('jar_rubber_gasket', gasketGeo, matGasket)));
  gasketGeo.dispose();

  const threadGeo = new THREE.TorusGeometry(L.rNeck * 1.03, 0.0045 * S, 6, 20);
  for (let i = 0; i < 2; i++) {
    const th = makeMesh(`jar_glass_thread_${i + 1}`, threadGeo, matGlass, false);
    th.rotation.x = Math.PI / 2;
    th.position.y = L.neckBaseY + (0.022 + i * 0.014) * S;
    animGroup.add(th);
  }
  threadGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 1.01, L.neckBaseY + 0.016 * S],
    [L.rLid, L.neckBaseY + 0.020 * S],
    [L.rLid, L.neckTopY + 0.006 * S],
    [L.rNeck * 0.94, L.neckTopY + 0.010 * S],
    [L.rNeck * 0.90, L.neckTopY + 0.004 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('jar_lid_band', lidBandGeo, matLid)));
  lidBandGeo.dispose();

  const lidDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.neckTopY + 0.006 * S],
    [L.rNeck * 0.92, L.neckTopY + 0.006 * S],
    [L.rNeck * 0.92, L.neckTopY + 0.012 * S],
    [L.rNeck * 0.56, L.neckTopY + 0.014 * S],
    [L.rNeck * 0.50, L.neckTopY + 0.018 * S],
    [0, L.neckTopY + 0.018 * S]
  ], 18));
  const lidDiscMesh = markNamedPart(makeMesh('jar_lid_disc', lidDiscGeo, matLid));
  animGroup.add(lidDiscMesh);
  lidDiscGeo.dispose();

  const labelH = Math.min(0.125 * S, (L.shoulderY - 0.055 * S) * 0.72);
  const labelW = 0.145 * S;
  const labelY = L.shoulderY * 0.52;
  const labelBackGeo = makeCurvedPatch(labelW, labelH, 0.004 * S, 1 / (L.rBody + 0.006 * S), 0, {
    segX: 10, segY: 4, oval: 0.18
  });
  const labelBackMesh = markNamedPart(makeMesh('jar_front_label_backing', labelBackGeo, matParchment));
  labelBackMesh.position.set(0, labelY, L.rBody + 0.006 * S);
  animGroup.add(labelBackMesh);
  labelBackGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EAD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.jam;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.jam;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.30, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4A8C3F';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5 - 12, h * 0.20, 14, 7, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.5 + 12, h * 0.20, 14, 7, 0.45, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3B2618';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.60, w - 76);

    ctx2d.fillStyle = '#7A5434';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HOMEMADE PRESERVES', w * 0.5, h * 0.80, w - 80);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.0 });

  mountSurfaceDecal('jar_front_label_decal', labelBackMesh, matLabelDecal, [labelW * 0.90, labelH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const tickGeo = makeRoundedBox(0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ty = 0.065 * S + i * ((L.shoulderY - 0.11 * S) / 3);
    const tick = makeMesh(`jar_measure_tick_${i + 1}`, tickGeo, matGlass, false);
    tick.position.set(0, ty, -(L.rBody + 0.002 * S));
    tick.scale.x = i % 2 === 0 ? 1.0 : 0.65;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const fluteGeo = makeRoundedBox(0.008 * S, L.shoulderY * 0.58, 0.042 * S, 0.003 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const flute = makeMesh(`jar_side_emboss_${sideTag}`, fluteGeo, matGlass, false);
    flute.position.set(sx * (L.rBody + 0.002 * S), L.shoulderY * 0.52, 0);
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  if (hasClothBonnet) {
    const bonnetTopY = L.neckTopY + 0.024 * S;
    const bonnetSkirtY = L.neckBaseY - 0.012 * S;
    const bonnetGeo = makeLatheProfile([
      [0, bonnetTopY],
      [L.rLid * 0.94, bonnetTopY],
      [L.rLid * 1.08, bonnetTopY - 0.008 * S],
      [L.rLid * 1.12, L.neckBaseY + 0.024 * S],
      [L.rLid * 1.06, L.neckBaseY + 0.012 * S],
      [L.rLid * 1.24, bonnetSkirtY],
      [L.rLid * 1.18, bonnetSkirtY - 0.004 * S]
    ], 22);
    const bonnetMesh = markNamedPart(makeMesh('jar_cloth_bonnet', bonnetGeo, matCloth));
    animGroup.add(bonnetMesh);
    bonnetGeo.dispose();

    const matGinghamDecal = makeCanvasDecal('mat_bonnet_gingham', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.clothStripe;
      ctx2d.fillRect(0, 0, w, h);
      const step = w / 8;
      ctx2d.fillStyle = pal.cloth;
      ctx2d.globalAlpha = 0.55;
      for (let k = 0; k < 8; k += 2) {
        ctx2d.fillRect(k * step, 0, step, h);
        ctx2d.fillRect(0, k * step, w, step);
      }
      ctx2d.globalAlpha = 1.0;
    }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, clipCircle: true });

    mountSurfaceDecal('jar_bonnet_top_decal', bonnetMesh, matGinghamDecal, [L.rLid * 1.72, L.rLid * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const pleatPts = [
        [ca * L.rLid * 1.05, L.neckBaseY + 0.016 * S, sa * L.rLid * 1.05],
        [ca * L.rLid * 1.22, bonnetSkirtY + 0.003 * S, sa * L.rLid * 1.22],
        [ca * L.rLid * 1.28, bonnetSkirtY - 0.006 * S, sa * L.rLid * 1.28]
      ];
      const pGeo = makeTaperedTube(pleatPts, [0.006 * S, 0.010 * S, 0.008 * S], 6, 6);
      animGroup.add(makeMesh(`jar_bonnet_pleat_${i + 1}`, pGeo, matCloth));
      pGeo.dispose();
    }

    for (let i = 0; i < 2; i++) {
      const ty = L.neckBaseY + (0.011 + i * 0.008) * S;
      const ringPts = [];
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        const rW = L.rLid * 1.09;
        ringPts.push([Math.cos(a) * rW, ty, Math.sin(a) * rW]);
      }
      const twineGeo = makeTaperedTube(ringPts, 0.0045 * S, 16, 6, { closed: true });
      animGroup.add(makeMesh(`jar_twine_wrap_${i + 1}`, twineGeo, matTwine));
      twineGeo.dispose();
    }

    const bowAng = 0.56;
    const bowCos = Math.cos(bowAng), bowSin = Math.sin(bowAng);
    const knotR = L.rLid * 1.12;
    const knotPos = [bowSin * knotR, L.neckBaseY + 0.014 * S, bowCos * knotR];
    const knotMesh = markNamedPart(makeMesh('jar_twine_knot', makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12 }), matTwine));
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    animGroup.add(knotMesh);

    const tangX = bowCos, tangZ = -bowSin;
    for (const [bTag, dir] of [['l', 1], ['r', -1]]) {
      const loopPts = [
        knotPos,
        [knotPos[0] + tangX * dir * 0.022 * S + bowSin * 0.010 * S, knotPos[1] + 0.012 * S, knotPos[2] + tangZ * dir * 0.022 * S + bowCos * 0.010 * S],
        [knotPos[0] + tangX * dir * 0.032 * S + bowSin * 0.014 * S, knotPos[1] - 0.002 * S, knotPos[2] + tangZ * dir * 0.032 * S + bowCos * 0.014 * S],
        knotPos
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.004 * S, 10, 6);
      animGroup.add(makeMesh(`jar_twine_bow_${bTag}`, loopGeo, matTwine));
      loopGeo.dispose();
    }

    const tagTopY = L.shoulderY - 0.008 * S;
    const tagBotY = tagTopY - 0.068 * S;
    const maxSpanR = Math.max(evalOuterR(tagTopY), evalOuterR(tagBotY), L.rBody);
    const tagR = maxSpanR + 0.012 * S;
    const tagCenterY = (tagTopY + tagBotY) * 0.5;

    const strPts = [
      knotPos,
      [bowSin * (tagR + 0.004 * S), (knotPos[1] + tagTopY) * 0.5, bowCos * (tagR + 0.004 * S)],
      [bowSin * tagR, tagTopY + 0.004 * S, bowCos * tagR]
    ];
    const strGeo = makeTaperedTube(strPts, 0.003 * S, 8, 5);
    animGroup.add(makeMesh('jar_hang_tag_string', strGeo, matTwine));
    strGeo.dispose();

    const tagGeo = makeRoundedBox(0.044 * S, 0.066 * S, 0.007 * S, 0.003 * S, 1, 2.5);
    const tagMesh = markNamedPart(makeMesh('jar_hang_tag', tagGeo, matParchment));
    tagMesh.position.set(bowSin * tagR, tagCenterY, bowCos * tagR);
    tagMesh.rotation.y = bowAng;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.006 * S, 10);
    const sealMesh = markNamedPart(makeMesh('jar_wax_seal', sealGeo, matSeal, false));
    sealMesh.rotation.x = Math.PI / 2;
    sealMesh.rotation.z = -bowAng;
    sealMesh.position.set(bowSin * (tagR + 0.0055 * S), tagCenterY - 0.010 * S, bowCos * (tagR + 0.0055 * S));
    animGroup.add(sealMesh);
    sealGeo.dispose();
  } else {
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.lidH * 0.72, 0.009 * S, 0.002 * S, 1, 2.4));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const g = makeMesh(`jar_lid_grip_rib_${i + 1}`, gripGeo, matLid);
      g.position.set(Math.cos(a) * (L.rLid + 0.002 * S), L.neckBaseY + 0.036 * S, Math.sin(a) * (L.rLid + 0.002 * S));
      g.rotation.y = -a;
      animGroup.add(g);
    }
    gripGeo.dispose();

    const matTopStamp = makeCanvasDecal('mat_lid_top_stamp', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.lid;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4E24';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#4A3214';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH SEAL', w * 0.5, h * 0.44, w * 0.70);
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(pal.title, w * 0.5, h * 0.62, w * 0.66);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45, clipCircle: true });

    mountSurfaceDecal('jar_lid_top_decal', lidDiscMesh, matTopStamp, [L.rNeck * 1.50, L.rNeck * 1.50], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
      const ear = makeMesh(`jar_lid_lug_${eTag}`, earGeo, matLid);
      ear.position.set(sx * (L.rLid + 0.005 * S), L.neckBaseY + 0.032 * S, 0);
      animGroup.add(ear);
    }
    earGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.006 * S, 10);
    const sealMesh = markNamedPart(makeMesh('jar_wax_seal', sealGeo, matSeal, false));
    sealMesh.rotation.x = Math.PI / 2;
    sealMesh.position.set(0, L.shoulderY + 0.018 * S, evalOuterR(L.shoulderY + 0.018 * S) + 0.004 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_mason_jar',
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