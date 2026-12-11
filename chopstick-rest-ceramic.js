// Asset: chopstick_rest_ceramic | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted glazed ceramic hashioki bridge with stoneware foot, kintsugi veins, blossom relief, optional bamboo coaster & lacquered chopsticks.
// Rig: handheld_showcase (anim_root + core_pivot) | Sockets: pickup_center, chopstick_cradle

export const meta = {
  id: 'chopstick_rest_ceramic',
  name: 'Ceramic Chopstick Rest',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tableware_prop', 'customizable_colorway'],
  sceneTags: ['food', 'tableware', 'ceramic', 'chopstick_rest', 'hashioki', 'dining', 'pickup', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for collecting or placing the ceramic chopstick rest',
    chopstick_cradle: 'Top concave saddle groove where resting chopsticks sit across the ceramic bridge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'indigo_porcelain', 'sakura_kintsugi', 'terracotta_glaze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    restLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasChopsticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBambooMat: {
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
      label: 'Celadon Jade Set',
      values: { colorway: 'celadon_jade', accentColor: '', restLength: 0.36, hasChopsticks: true, hasBambooMat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Rest',
      values: { colorway: 'terracotta_glaze', accentColor: '', restLength: 0.28, hasChopsticks: false, hasBambooMat: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Indigo Banquet Set',
      values: { colorway: 'indigo_porcelain', accentColor: '', restLength: 0.46, hasChopsticks: true, hasBambooMat: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Sakura Kintsugi Evening',
      values: { colorway: 'sakura_kintsugi', accentColor: '#FF9E2C', restLength: 0.38, hasChopsticks: true, hasBambooMat: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Porcelain Rest on Coaster',
      values: { colorway: 'indigo_porcelain', accentColor: '#00E5FF', restLength: 0.34, hasChopsticks: false, hasBambooMat: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ceramic_ramen_bowl',
    'porcelain_soy_dish',
    'lacquered_tea_cup',
    'bamboo_steamer_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'indigo_porcelain', 'sakura_kintsugi', 'terracotta_glaze'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const restLength = clamp(options.restLength, 0.28, 0.46, 0.36);
  const hasChopsticks = options.hasChopsticks !== undefined ? Boolean(options.hasChopsticks) : true;
  const hasBambooMat = options.hasBambooMat !== undefined ? Boolean(options.hasBambooMat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, restLength, hasChopsticks, hasBambooMat, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    celadon_jade:     { glaze: '#8CB8A4', pool: '#699984', stone: '#B9A996', gold: '#D9A74A', petal: '#FFF6E5', wood: '#3A261B', bamboo: '#C8A165', cord: '#4A3628', bud: '#FF9E2C' },
    indigo_porcelain: { glaze: '#EEF4FA', pool: '#2C5697', stone: '#C4BFB6', gold: '#D4A24C', petal: '#5B8FD9', wood: '#2B242A', bamboo: '#B9925B', cord: '#243A5E', bud: '#00E5FF' },
    sakura_kintsugi:  { glaze: '#F4CDD4', pool: '#DF9EA9', stone: '#BBA99E', gold: '#E6B84C', petal: '#FFF6E5', wood: '#4D2722', bamboo: '#CFA972', cord: '#6B333C', bud: '#FF6B8B' },
    terracotta_glaze: { glaze: '#B86243', pool: '#8C432B', stone: '#8E6D56', gold: '#D4A24C', petal: '#F2DFC4', wood: '#3A2B20', bamboo: '#B38850', cord: '#4C3626', bud: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const budHex = resolveHex(accentColor, pal.bud);

  const S = scaleVal;
  const matW = Math.max(restLength * 1.18, 0.38) * S;
  const matD = 0.28 * S;
  const matH = 0.022 * S;
  const baseY = hasBambooMat ? matH - 0.002 * S : 0;
  const bodyL = restLength * S;
  const halfL = bodyL * 0.5;
  const bodyD = 0.128 * S;
  const footH = 0.018 * S;
  const bridgeH = 0.092 * S;
  const saddleDipY = baseY + footH + bridgeH * 0.54;
  const shoulderY = baseY + footH + bridgeH * 0.88;
  const rStickRear = 0.0125 * S;
  const rStickMid = 0.0105 * S;
  const rStickTip = 0.0055 * S;
  const rBud = 0.012 * S;
  const blossomY = baseY + footH + bridgeH * 0.44;
  const blossomZ = bodyD * 0.44;

  const L = strictLayout({
    S, matW, matD, matH, baseY, bodyL, halfL, bodyD, footH, bridgeH,
    saddleDipY, shoulderY, rStickRear, rStickMid, rStickTip, rBud, blossomY, blossomZ
  });

  const matGlaze = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.18, metalness: 0.06, clearcoat: 0.78, clearcoatRoughness: 0.12
  });
  const matPool = makeMat('mat_ceramic_pool', 'primary_surface', {
    color: pal.pool, roughness: 0.14, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matStone = makeMat('mat_ceramic_stoneware', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matGold = makeMat('mat_ceramic_kintsugi', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPetal = makeMat('mat_ceramic_petal', 'secondary_trim', {
    color: pal.petal, roughness: 0.24, metalness: 0.04, clearcoat: 0.60, clearcoatRoughness: 0.16
  });
  const matWood = makeMat('mat_chopstick_lacquer', 'secondary_trim', {
    color: pal.wood, roughness: 0.34, metalness: 0.04, microKind: 'wood', clearcoat: 0.55, clearcoatRoughness: 0.20
  });
  const matBamboo = makeMat('mat_bamboo_mat', 'wood_natural', {
    color: pal.bamboo, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCord = makeMat('mat_bamboo_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBud = makeMat('mat_blossom_core', 'emissive_core', {
    color: budHex, roughness: 0.14, metalness: 0.12,
    emissive: budHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: budHex, dayEmissiveIntensity: 0.14,
    nightEmissive: budHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const bHex = rHex(applied.accentColor, p.bud);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.glaze);
    if (matByName.mat_ceramic_pool) matByName.mat_ceramic_pool.color.set(p.pool);
    if (matByName.mat_ceramic_stoneware) matByName.mat_ceramic_stoneware.color.set(p.stone);
    if (matByName.mat_ceramic_kintsugi) matByName.mat_ceramic_kintsugi.color.set(p.gold);
    if (matByName.mat_ceramic_petal) matByName.mat_ceramic_petal.color.set(p.petal);
    if (matByName.mat_chopstick_lacquer) matByName.mat_chopstick_lacquer.color.set(p.wood);
    if (matByName.mat_bamboo_mat) matByName.mat_bamboo_mat.color.set(p.bamboo);
    if (matByName.mat_bamboo_cord) matByName.mat_bamboo_cord.color.set(p.cord);
    if (matByName.mat_blossom_core) {
      matByName.mat_blossom_core.color.set(bHex);
      setDayEmissive(matByName.mat_blossom_core, bHex, 0.14);
      setNightEmissive(matByName.mat_blossom_core, bHex, 1.35);
    }
  });

  const makeSuperellipseProfile = (rx, ry, nPts = 16, exp = 2.4) => {
    const pts = [];
    for (let i = 0; i < nPts; i++) {
      const a = (i / nPts) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      pts.push([
        Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * rx,
        Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * ry
      ]);
    }
    return pts;
  };

  if (hasBambooMat) {
    const matBaseGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.008 * S, 2, 2.4);
    const matBase = markNamedPart(makeMesh('bamboo_coaster_base', matBaseGeo, matBamboo));
    matBase.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matBase);
    matBaseGeo.dispose();

    const slatCount = 5;
    const slatD = (L.matD - 0.028 * S) / slatCount - 0.005 * S;
    const slatGeo = makeRoundedBox(L.matW - 0.016 * S, 0.009 * S, slatD, 0.004 * S, 1, 2.3);
    for (let i = 0; i < slatCount; i++) {
      const zOff = -L.matD * 0.5 + 0.014 * S + (i + 0.5) * ((L.matD - 0.028 * S) / slatCount);
      const slat = makeMesh(`bamboo_coaster_slat_${i + 1}`, slatGeo, matBamboo);
      slat.position.set(0, L.matH + 0.0015 * S, zOff);
      slat.rotation.y = (rand() - 0.5) * 0.012;
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const cx = sx * (L.matW * 0.5 - 0.032 * S);
      const cordGeo = makeTaperedTube(
        [[cx, L.matH + 0.005 * S, -L.matD * 0.45], [cx, L.matH + 0.006 * S, 0], [cx, L.matH + 0.005 * S, L.matD * 0.45]],
        0.0055 * S, 10, 6, { profile: 'strap', normalHint: [0, 1, 0] }
      );
      animGroup.add(makeMesh(`bamboo_coaster_cord_${sx > 0 ? 'l' : 'r'}`, cordGeo, matCord));
      cordGeo.dispose();

      for (const sz of [-1, 1]) {
        const pin = makeMesh(`bamboo_coaster_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matGold);
        pin.position.set(cx, L.matH + 0.006 * S, sz * (L.matD * 0.42));
        animGroup.add(pin);
      }
    }
    pinGeo.dispose();
  }

  const footGeo = makeRoundedBox(L.bodyL * 0.84, L.footH, L.bodyD * 0.78, 0.007 * S, 2, 2.4, 1.08);
  const footMesh = markNamedPart(makeMesh('ceramic_foot_rim', footGeo, matStone));
  footMesh.position.set(0, L.baseY + L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const evalBridgeCenterY = (u) => {
    const absU = Math.abs(u);
    const arch = Math.pow(absU, 1.85);
    return L.baseY + L.footH + L.bridgeH * (0.34 + 0.24 * arch);
  };
  const evalBridgeRadiusY = (u) => {
    const absU = Math.abs(u);
    const dip = 0.26 + 0.16 * Math.sin(absU * Math.PI * 0.75);
    const endTaper = absU > 0.82 ? 1.0 - 0.34 * ((absU - 0.82) / 0.18) : 1.0;
    return L.bridgeH * dip * endTaper;
  };
  const evalBridgeRadiusZ = (u) => {
    const absU = Math.abs(u);
    const swell = 0.42 + 0.11 * Math.sin(absU * Math.PI * 0.72);
    const endTaper = absU > 0.82 ? 1.0 - 0.36 * ((absU - 0.82) / 0.18) : 1.0;
    return L.bodyD * swell * endTaper;
  };

  const uSamples = [-1.0, -0.82, -0.52, -0.22, 0.0, 0.22, 0.52, 0.82, 1.0];
  const bridgePath = uSamples.map((u) => [u * L.halfL, evalBridgeCenterY(u), 0]);
  const bridgeStations = uSamples.map((u, idx) => ({
    t: idx / (uSamples.length - 1),
    profile: makeSuperellipseProfile(evalBridgeRadiusY(u), evalBridgeRadiusZ(u), 16, 2.35),
    scaleX: 1.0,
    scaleY: 1.0
  }));
  const bridgeGeo = makeLoftSurface(bridgePath, bridgeStations, {
    tubularSeg: 26, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bridgeMesh = markNamedPart(makeMesh('ceramic_main_bridge', bridgeGeo, matGlaze));
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const poolPts = [];
  const poolRadii = [];
  for (let i = 0; i <= 8; i++) {
    const u = -0.36 + (i / 8) * 0.72;
    const topY = evalBridgeCenterY(u) + evalBridgeRadiusY(u) - 0.004 * S;
    poolPts.push([u * L.halfL, topY, 0]);
    poolRadii.push(L.bodyD * (0.28 - 0.06 * Math.abs(u / 0.36)));
  }
  const poolGeo = makeTaperedTube(poolPts, poolRadii, 12, 10, {
    profile: 'd_trim', aspect: 0.32, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('ceramic_saddle_glaze_pool', poolGeo, matPool)));
  poolGeo.dispose();

  const finialGeo = makeSmoothBlob(0.028 * S, {
    wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 0.95, scaleY: 0.88, scaleZ: 1.12, seed: 11
  });
  const collarRingPts = (sx) => {
    const u = sx * 0.62;
    const cx = u * L.halfL;
    const cy = evalBridgeCenterY(u);
    const ry = evalBridgeRadiusY(u) + 0.0025 * S;
    const rz = evalBridgeRadiusZ(u) + 0.0025 * S;
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      pts.push([cx, cy + Math.cos(a) * ry, Math.sin(a) * rz]);
    }
    return pts;
  };
  const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const finial = makeMesh(`ceramic_end_finial_${sideTag}`, finialGeo, matGlaze);
    finial.position.set(sx * (L.halfL - 0.008 * S), evalBridgeCenterY(sx) - 0.002 * S, 0);
    animGroup.add(finial);

    const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarRingPts(sx), 0.0045 * S, 16, 6, {
      closed: true, profile: 'd_trim'
    }));
    animGroup.add(makeMesh(`ceramic_shoulder_band_${sideTag}`, collarGeo, matGold));
    collarGeo.dispose();

    const drop = makeMesh(`ceramic_glaze_bead_${sideTag}`, beadGeo, matPool);
    drop.position.set(sx * (L.halfL * 0.42), L.baseY + L.footH + 0.012 * S, evalBridgeRadiusZ(sx * 0.42) * 0.88);
    drop.scale.set(0.85, 1.25, 0.72);
    animGroup.add(drop);

    const rearBead = makeMesh(`ceramic_rear_bead_${sideTag}`, beadGeo, matGold);
    rearBead.position.set(sx * (L.halfL * 0.36), L.baseY + L.footH + L.bridgeH * 0.34, -(evalBridgeRadiusZ(sx * 0.36) * 0.94));
    rearBead.scale.set(0.75, 0.75, 0.65);
    animGroup.add(rearBead);
  }
  finialGeo.dispose();
  beadGeo.dispose();

  for (const [kIdx, sz, uA, uB] of [[1, 1, -0.58, 0.24], [2, -1, -0.32, 0.56]]) {
    const veinPts = [];
    for (let i = 0; i <= 6; i++) {
      const f = i / 6;
      const u = uA + (uB - uA) * f;
      const cy = evalBridgeCenterY(u) + Math.sin(f * Math.PI) * 0.014 * S - 0.006 * S;
      const rz = evalBridgeRadiusZ(u) + 0.002 * S;
      veinPts.push([u * L.halfL, cy, sz * rz * 0.96]);
    }
    const veinGeo = bakeConvexEdgeHighlight(makeTaperedTube(veinPts, 0.0036 * S, 12, 6, { profile: 'd_trim' }));
    animGroup.add(makeMesh(`ceramic_kintsugi_vein_${kIdx}`, veinGeo, matGold));
    veinGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.blossomY, L.blossomZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const petalGeo = makeSmoothBlob(0.015 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.82, scaleY: 1.15, scaleZ: 0.42, seed: 5
  });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
    const petal = makeMesh(`ceramic_blossom_petal_${i + 1}`, petalGeo, matPetal);
    petal.position.set(Math.cos(a) * 0.016 * S, Math.sin(a) * 0.016 * S, -0.001 * S);
    petal.rotation.z = a - Math.PI * 0.5;
    corePivot.add(petal);
  }
  petalGeo.dispose();

  const budGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBud, 0)));
  const budMesh = markNamedPart(makeMesh('ceramic_blossom_core', budGeo, matBud, false));
  budMesh.position.set(0, 0, 0.005 * S);
  corePivot.add(budMesh);
  budGeo.dispose();

  const kilnBossGeo = makeRoundedBox(0.048 * S, 0.042 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  const kilnBoss = markNamedPart(makeMesh('ceramic_rear_kiln_boss', kilnBossGeo, matStone));
  kilnBoss.position.set(0, L.blossomY, -(L.bodyD * 0.42));
  animGroup.add(kilnBoss);
  kilnBossGeo.dispose();

  const matKilnStamp = makeCanvasDecal('mat_ceramic_kiln_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8322E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('陶', w * 0.5, h * 0.52, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('ceramic_kiln_stamp_decal', kilnBoss, matKilnStamp, [0.032 * S, 0.032 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const matWaveDecal = makeCanvasDecal('mat_ceramic_wave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 6;
    for (let r = 1; r <= 3; r++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.85, r * 28, Math.PI * 1.15, Math.PI * 1.85);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.22, metalness: 0.35 });
  mountSurfaceDecal('ceramic_shoulder_motif_decal', bridgeMesh, matWaveDecal, [0.095 * S, 0.048 * S], {
    face: '+y',
    offsetUV: [L.halfL * 0.62, 0],
    surfaceOffset: 0.004 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const saddleTopY = evalBridgeCenterY(0) + evalBridgeRadiusY(0);

  if (hasChopsticks) {
    const zRear = -0.24 * S;
    const zBand = -0.17 * S;
    const zTipStart = 0.09 * S;
    const zFront = 0.20 * S;
    const yRear = L.rStickRear;
    const yMid = saddleTopY + L.rStickMid - 0.002 * S;
    const slopeY = (yMid - yRear) / (0 - zRear);
    const evalStickY = (z) => yRear + slopeY * (z - zRear);

    for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
      const sNum = idx + 1;
      const xMid = sx * 0.022 * S;
      const xRear = sx * 0.028 * S;
      const xFront = sx * 0.016 * S;
      const evalStickX = (z) => xMid + ((z - 0) / (zFront - zRear)) * (xFront - xRear);

      const shaftGeo = makeTaperedTube(
        [
          [evalStickX(zRear), evalStickY(zRear), zRear],
          [evalStickX(zBand), evalStickY(zBand), zBand],
          [evalStickX(0), evalStickY(0), 0],
          [evalStickX(zTipStart), evalStickY(zTipStart), zTipStart]
        ],
        [L.rStickRear, L.rStickRear * 0.94, L.rStickMid, L.rStickMid * 0.78],
        14, 8, { profile: 'round', capEnds: true }
      );
      animGroup.add(markNamedPart(makeMesh(`chopstick_shaft_${sNum}`, shaftGeo, matWood)));
      shaftGeo.dispose();

      const tipGeo = makeTaperedTube(
        [
          [evalStickX(zTipStart - 0.006 * S), evalStickY(zTipStart - 0.006 * S), zTipStart - 0.006 * S],
          [evalStickX(zFront), evalStickY(zFront), zFront]
        ],
        [L.rStickMid * 0.79, L.rStickTip],
        8, 8, { profile: 'round', capEnds: true }
      );
      animGroup.add(makeMesh(`chopstick_tip_${sNum}`, tipGeo, matBamboo));
      tipGeo.dispose();

      const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [
          [evalStickX(zBand - 0.012 * S), evalStickY(zBand - 0.012 * S), zBand - 0.012 * S],
          [evalStickX(zBand + 0.012 * S), evalStickY(zBand + 0.012 * S), zBand + 0.012 * S]
        ],
        [L.rStickRear * 1.04, L.rStickRear * 1.02],
        6, 8, { profile: 'round', capEnds: true }
      ));
      animGroup.add(makeMesh(`chopstick_gold_band_${sNum}`, bandGeo, matGold));
      bandGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.baseY + L.footH + L.bridgeH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('chopstick_cradle', animGroup, [0, saddleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_chopstick_rest_main',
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