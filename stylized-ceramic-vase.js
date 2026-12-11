// Asset: stylized_ceramic_vase | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted hollow-mouth ceramic vase on a carved wooden display stand with optional side handles, porcelain decals, and botanical blooms.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'stylized_ceramic_vase',
  name: 'Stylized Ceramic Flower Vase',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'decorative_accent', 'customizable_colorway', 'night_accent_glow'],
  sceneTags: ['interior', 'vase', 'ceramic', 'porcelain', 'flowers', 'decor', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hollow vase mouth opening for custom flower bouquets or decorative branches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_jade',
      options: ['celadon_jade', 'ming_cobalt', 'terracotta_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vaseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    hasFlowers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      label: 'Celadon Blossom Vase',
      values: { colorway: 'celadon_jade', accentColor: '', vaseHeight: 0.58, hasFlowers: true, hasSideHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Vessel',
      values: { colorway: 'terracotta_gold', accentColor: '', vaseHeight: 0.42, hasFlowers: false, hasSideHandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ming Cobalt Vase',
      values: { colorway: 'ming_cobalt', accentColor: '', vaseHeight: 0.78, hasFlowers: true, hasSideHandles: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Glow Cobalt Vase',
      values: { colorway: 'ming_cobalt', accentColor: '#FF9E2C', vaseHeight: 0.62, hasFlowers: true, hasSideHandles: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Amphora Vase',
      values: { colorway: 'terracotta_gold', accentColor: '#00E5FF', vaseHeight: 0.70, hasFlowers: false, hasSideHandles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_side_table',
    'ceramic_tea_set',
    'framed_botanical_print',
    'woven_floor_rug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_jade', 'ming_cobalt', 'terracotta_gold'], 'celadon_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vaseHeight = clamp(options.vaseHeight, 0.42, 0.78, 0.58);
  const hasFlowers = options.hasFlowers !== undefined ? Boolean(options.hasFlowers) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vaseHeight, hasFlowers, hasSideHandles, nightMode, scale: scaleVal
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
    celadon_jade: {
      ceramic: '#8FBFA8',
      wood: '#6E4726',
      brass: '#D4A24C',
      petal: '#FFF0E0',
      petalTip: '#FF8A80',
      leaf: '#3B8C5A',
      stem: '#2E6F40',
      water: '#1F3A36',
      glow: '#FF9E2C',
      motifBg: '#E6F2EB',
      motifInk: '#2E6F40'
    },
    ming_cobalt: {
      ceramic: '#EEF5FB',
      wood: '#4B2E1E',
      brass: '#E2B857',
      petal: '#F8D7E8',
      petalTip: '#C93B4B',
      leaf: '#2F7A52',
      stem: '#265E3E',
      water: '#1A2D42',
      glow: '#FF9E2C',
      motifBg: '#EEF5FB',
      motifInk: '#2F6FD6'
    },
    terracotta_gold: {
      ceramic: '#C96F4B',
      wood: '#5A3A22',
      brass: '#D9A74A',
      petal: '#FFF6E5',
      petalTip: '#F2B83B',
      leaf: '#56A846',
      stem: '#3B7534',
      water: '#2B231E',
      glow: '#00E5FF',
      motifBg: '#E59F76',
      motifInk: '#4B2A1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standFootH = 0.032 * S;
  const standRingH = 0.038 * S;
  const standTopY = standFootH + standRingH;
  const vH = vaseHeight * S;
  const vBaseY = standTopY - 0.008 * S;
  const vTopY = vBaseY + vH;
  const rFoot = 0.088 * S;
  const rBelly = 0.158 * S;
  const rNeck = 0.064 * S;
  const rRim = 0.096 * S;
  const rStand = rFoot + 0.034 * S;
  const bellyY = vBaseY + vH * 0.45;
  const shoulderY = vBaseY + vH * 0.67;
  const neckY = vBaseY + vH * 0.82;
  const innerFloorY = vBaseY + vH * 0.60;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, standFootH, standRingH, standTopY,
    vH, vBaseY, vTopY,
    rFoot, rBelly, rNeck, rRim, rStand,
    bellyY, shoulderY, neckY, innerFloorY,
    smoothK, hasFlowers, hasSideHandles
  });

  const matWood = makeMat('mat_vase_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matCeramic = makeMat('mat_vase_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: colorway === 'terracotta_gold' ? 0.52 : 0.28,
    metalness: 0.04,
    clearcoat: colorway === 'terracotta_gold' ? 0.08 : 0.42,
    clearcoatRoughness: 0.16,
    aoMode: 'warm',
    aoBottom: 0.78,
    aoTop: 1.02
  });
  const matBrass = makeMat('mat_vase_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_vase_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12
  });
  const matStem = makeMat('mat_vase_stem', 'secondary_trim', {
    color: pal.stem,
    roughness: 0.74,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_vase_leaf', 'organic_skin', {
    color: pal.leaf,
    roughness: 0.68,
    metalness: 0.02
  });
  const matPetal = makeMat('mat_vase_petal', 'cloth_accent', {
    color: pal.petal,
    roughness: 0.48,
    metalness: 0.02
  });
  const matPetalCenter = makeMat('mat_vase_petal_center', 'secondary_trim', {
    color: pal.petalTip,
    roughness: 0.46,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_vase_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vase_ceramic) {
      matByName.mat_vase_ceramic.color.set(p.ceramic);
      setBasePbr(matByName.mat_vase_ceramic, { roughness: applied.colorway === 'terracotta_gold' ? 0.52 : 0.28 });
    }
    if (matByName.mat_vase_stand_wood) matByName.mat_vase_stand_wood.color.set(p.wood);
    if (matByName.mat_vase_brass) matByName.mat_vase_brass.color.set(p.brass);
    if (matByName.mat_vase_water) matByName.mat_vase_water.color.set(p.water);
    if (matByName.mat_vase_stem) matByName.mat_vase_stem.color.set(p.stem);
    if (matByName.mat_vase_leaf) matByName.mat_vase_leaf.color.set(p.leaf);
    if (matByName.mat_vase_petal) matByName.mat_vase_petal.color.set(p.petal);
    if (matByName.mat_vase_petal_center) matByName.mat_vase_petal_center.color.set(p.petalTip);
    if (matByName.mat_vase_glow) {
      matByName.mat_vase_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vase_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_vase_glow, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(24, 14);

  // 1. Carved Wooden Display Stand
  const standProfile = [
    [0, L.standFootH],
    [L.rStand * 0.88, L.standFootH],
    [L.rStand * 0.96, L.standFootH + L.standRingH * 0.25],
    [L.rStand, L.standFootH + L.standRingH * 0.62],
    [L.rStand * 0.97, L.standTopY],
    [L.rFoot * 0.92, L.standTopY],
    [L.rFoot * 0.86, L.standTopY - 0.010 * S],
    [0, L.standTopY - 0.010 * S]
  ];
  const standRingGeo = makeLatheProfile(standProfile, segLathe);
  const standRingMesh = markNamedPart(makeMesh('vase_stand_ring', standRingGeo, matWood));
  animGroup.add(standRingMesh);
  standRingGeo.dispose();

  const standInlayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.standTopY - 0.004 * S],
    [L.rStand * 0.94, L.standTopY - 0.004 * S],
    [L.rStand * 0.95, L.standTopY + 0.004 * S],
    [L.rFoot * 1.02, L.standTopY + 0.004 * S],
    [0, L.standTopY - 0.002 * S]
  ], segLathe));
  const standInlay = markNamedPart(makeMesh('vase_stand_brass_inlay', standInlayGeo, matBrass));
  animGroup.add(standInlay);
  standInlayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.standFootH + 0.018 * S, 0.044 * S, 0.009 * S, 2, L.smoothK, 0.86));
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStand * 0.86, 0.020 * S, 0.018 * S, 0.005 * S, 1, L.smoothK));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rStand * 0.80);
    const fz = Math.sin(ang) * (L.rStand * 0.80);
    const foot = makeMesh(`vase_stand_foot_${i + 1}`, footGeo, matWood);
    foot.position.set(fx, (L.standFootH + 0.018 * S) * 0.5, fz);
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);

    const aAng = (i * Math.PI) / 2;
    const apron = makeMesh(`vase_stand_apron_${i + 1}`, apronGeo, matWood);
    apron.position.set(Math.cos(aAng) * (L.rStand * 0.72), L.standFootH - 0.004 * S, Math.sin(aAng) * (L.rStand * 0.72));
    apron.rotation.y = -aAng + Math.PI / 2;
    animGroup.add(apron);
  }
  footGeo.dispose();
  apronGeo.dispose();

  // 2. Sculpted Hollow-Mouth Ceramic Vase Body
  const vaseProfile = [
    [0, L.vBaseY],
    [L.rFoot * 0.94, L.vBaseY],
    [L.rFoot, L.vBaseY + L.vH * 0.04],
    [L.rFoot * 0.96, L.vBaseY + L.vH * 0.10],
    [L.rBelly * 0.78, L.vBaseY + L.vH * 0.22],
    [L.rBelly * 0.96, L.vBaseY + L.vH * 0.35],
    [L.rBelly, L.bellyY],
    [L.rBelly * 0.94, L.vBaseY + L.vH * 0.56],
    [L.rBelly * 0.72, L.shoulderY],
    [L.rNeck * 1.16, L.vBaseY + L.vH * 0.75],
    [L.rNeck, L.neckY],
    [L.rNeck * 1.08, L.vBaseY + L.vH * 0.90],
    [L.rRim * 0.96, L.vBaseY + L.vH * 0.96],
    [L.rRim, L.vTopY - 0.008 * S],
    [L.rRim * 0.96, L.vTopY],
    [L.rRim * 0.84, L.vTopY - 0.004 * S],
    [L.rNeck * 0.76, L.neckY],
    [L.rNeck * 0.72, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const vaseGeo = makeLatheProfile(vaseProfile, segLathe);
  const vaseMesh = markNamedPart(makeMesh('vase_body', vaseGeo, matCeramic));
  animGroup.add(vaseMesh);
  vaseGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, L.innerFloorY + 0.004 * S],
    [L.rNeck * 0.70, L.innerFloorY + 0.004 * S],
    [L.rNeck * 0.70, L.innerFloorY + 0.016 * S],
    [0, L.innerFloorY + 0.016 * S]
  ], lodSeg(16, 10));
  const waterMesh = markNamedPart(makeMesh('vase_interior_water', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 3. Brass Trim Collars, Shoulder Studs & Accent Gem
  const makeCollar = (name, yCenter, rInner, rOuter, hBand) => {
    const g = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, yCenter - hBand * 0.5],
      [rInner, yCenter - hBand * 0.5],
      [rOuter, yCenter - hBand * 0.25],
      [rOuter, yCenter + hBand * 0.25],
      [rInner, yCenter + hBand * 0.5],
      [0, yCenter + hBand * 0.5]
    ], segLathe));
    const m = markNamedPart(makeMesh(name, g, matBrass));
    animGroup.add(m);
    g.dispose();
    return m;
  };
  makeCollar('vase_foot_collar', L.vBaseY + L.vH * 0.045, L.rFoot * 0.95, L.rFoot + 0.008 * S, 0.022 * S);
  makeCollar('vase_belly_band', L.shoulderY, L.rBelly * 0.70, L.rBelly * 0.72 + 0.009 * S, 0.020 * S);
  makeCollar('vase_neck_collar', L.neckY, L.rNeck * 0.96, L.rNeck + 0.009 * S, 0.024 * S);
  makeCollar('vase_rim_gold_lip', L.vTopY - 0.005 * S, L.rRim * 0.90, L.rRim + 0.005 * S, 0.014 * S);

  const rStud = 0.0085 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  const rStudRing = L.rBelly * 0.72 + 0.008 * S;
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const stud = makeMesh(`vase_shoulder_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * rStudRing, L.shoulderY, Math.sin(ang) * rStudRing);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const claspGem = markNamedPart(makeMesh('vase_neck_gem', claspGemGeo, matGlow, false));
  claspGem.position.set(0, L.neckY, L.rNeck + 0.012 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // 4. Front & Back Porcelain Motif Medallion Decals
  const matMedallion = makeCanvasDecal('mat_vase_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = pal.motifBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.motifInk;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.motifInk;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI * 2) / 8;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, r * 0.20, r * 0.09, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

  const decalDiameter = Math.min(L.rBelly * 1.02, L.vH * 0.30);
  const bellyOffsetY = L.bellyY - (L.vBaseY + L.vH * 0.5);
  mountSurfaceDecal('vase_front_medallion', vaseMesh, matMedallion, [decalDiameter, decalDiameter], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, bellyOffsetY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('vase_back_medallion', vaseMesh, matMedallion, [decalDiameter, decalDiameter], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, bellyOffsetY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Sculpted S-Scroll Side Handles
  if (hasSideHandles) {
    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.010 * S],
      [0.022 * S, -0.010 * S],
      [0.024 * S, 0.004 * S],
      [0.016 * S, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(12, 8)));
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const handlePts = [
        [sx * (L.rNeck - 0.012 * S), L.neckY + 0.012 * S, 0],
        [sx * (L.rNeck + 0.048 * S), L.neckY + 0.022 * S, 0],
        [sx * (L.rBelly * 0.72 + 0.056 * S), L.shoulderY + 0.036 * S, 0],
        [sx * (L.rBelly * 0.72 + 0.038 * S), L.shoulderY - 0.010 * S, 0],
        [sx * (L.rBelly * 0.72 - 0.015 * S), L.shoulderY - 0.022 * S, 0]
      ];
      const handleGeo = makeTaperedTube(
        handlePts,
        [0.012 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S],
        lodSeg(18, 12),
        lodSeg(10, 6),
        { profile: 'round', capEnds: true }
      );
      const handleMesh = markNamedPart(makeMesh(`vase_handle_${sideTag}`, handleGeo, matBrass));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const rosTop = makeMesh(`vase_handle_rosette_top_${sideTag}`, rosetteGeo, matBrass);
      rosTop.position.set(sx * (L.rNeck + 0.002 * S), L.neckY + 0.012 * S, 0);
      rosTop.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      animGroup.add(rosTop);

      const rosBot = makeMesh(`vase_handle_rosette_bot_${sideTag}`, rosetteGeo, matBrass);
      rosBot.position.set(sx * (L.rBelly * 0.74), L.shoulderY - 0.022 * S, 0);
      rosBot.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      animGroup.add(rosBot);

      const ring = makeMesh(`vase_handle_ring_${sideTag}`, ringGeo, matBrass);
      ring.position.set(sx * (L.rBelly * 0.72 + 0.046 * S), L.shoulderY - 0.028 * S, 0);
      ring.rotation.y = Math.PI / 2;
      animGroup.add(ring);
    }
    rosetteGeo.dispose();
    ringGeo.dispose();
  }

  // 6. Optional Botanical Floral Arrangement & Night Fairy-Light Dewdrops
  if (hasFlowers) {
    const petalGeo = makeCurvedPatch(0.052 * S, 0.072 * S, 0.008 * S, 0.14, 0.22, { segX: 4, segY: 4, oval: 0.86 });
    const centerGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleY: 0.72, seed: 11 });
    const budGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 0.82, scaleY: 1.35, scaleZ: 0.82, seed: 19 });
    const leafGeo = makeCurvedPatch(0.064 * S, 0.145 * S, 0.007 * S, 0.18, 0.28, { segX: 4, segY: 5, oval: 0.92 });
    const dewGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

    const bloomSpecs = [
      { id: 1, tip: [0.024 * S, L.vTopY + 0.23 * S, 0.020 * S], mid: [0.012 * S, L.vTopY + 0.11 * S, 0.010 * S], scale: 1.05, tilt: [0.22, 0.15, -0.14] },
      { id: 2, tip: [-0.082 * S, L.vTopY + 0.17 * S, 0.046 * S], mid: [-0.036 * S, L.vTopY + 0.08 * S, 0.020 * S], scale: 0.90, tilt: [0.36, -0.45, 0.34] },
      { id: 3, tip: [0.076 * S, L.vTopY + 0.15 * S, -0.054 * S], mid: [0.034 * S, L.vTopY + 0.07 * S, -0.024 * S], scale: 0.86, tilt: [-0.32, 0.55, -0.30] }
    ];

    for (const b of bloomSpecs) {
      const stemPts = [
        [b.mid[0] * 0.2, L.innerFloorY + 0.010 * S, b.mid[2] * 0.2],
        [b.mid[0] * 0.45, L.vTopY - 0.010 * S, b.mid[2] * 0.45],
        b.mid,
        b.tip
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.0075 * S, 0.0068 * S, 0.0060 * S, 0.0052 * S], lodSeg(12, 8), 6, { capEnds: true });
      const stemMesh = makeMesh(`flower_stem_${b.id}`, stemGeo, matStem);
      animGroup.add(stemMesh);
      stemGeo.dispose();

      const bloomGroup = new THREE.Group();
      bloomGroup.name = `flower_bloom_${b.id}`;
      bloomGroup.position.set(b.tip[0], b.tip[1], b.tip[2]);
      bloomGroup.rotation.set(b.tilt[0], b.tilt[1], b.tilt[2]);
      bloomGroup.scale.setScalar(b.scale);
      animGroup.add(bloomGroup);

      const centerMesh = makeMesh(`flower_center_${b.id}`, centerGeo, matPetalCenter);
      centerMesh.position.set(0, 0.006 * S, 0);
      bloomGroup.add(centerMesh);

      for (let p = 0; p < 5; p++) {
        const pAng = (p * Math.PI * 2) / 5 + b.id * 0.4;
        const pHolder = new THREE.Group();
        pHolder.rotation.y = pAng;
        const pMesh = makeMesh(`flower_petal_${b.id}_${p + 1}`, petalGeo, matPetal);
        pMesh.position.set(0, 0.010 * S, 0.034 * S);
        pMesh.rotation.x = Math.PI * 0.34;
        pHolder.add(pMesh);
        bloomGroup.add(pHolder);
      }

      const dew = makeMesh(`vase_dewdrop_${b.id}`, dewGeo, matGlow, false);
      dew.position.set(b.tip[0] + (b.id === 2 ? -0.020 : 0.020) * S, b.tip[1] + 0.026 * S, b.tip[2] + 0.016 * S);
      animGroup.add(dew);
    }

    const budSpecs = [
      { id: 1, tip: [-0.056 * S, L.vTopY + 0.21 * S, -0.048 * S], mid: [-0.026 * S, L.vTopY + 0.10 * S, -0.022 * S] },
      { id: 2, tip: [0.068 * S, L.vTopY + 0.12 * S, 0.066 * S], mid: [0.030 * S, L.vTopY + 0.06 * S, 0.030 * S] }
    ];
    for (const bd of budSpecs) {
      const bStemGeo = makeTaperedTube(
        [
          [bd.mid[0] * 0.2, L.innerFloorY + 0.012 * S, bd.mid[2] * 0.2],
          [bd.mid[0] * 0.45, L.vTopY - 0.008 * S, bd.mid[2] * 0.45],
          bd.mid,
          bd.tip
        ],
        [0.0065 * S, 0.0058 * S, 0.0050 * S, 0.0044 * S],
        lodSeg(10, 6), 6, { capEnds: true }
      );
      const bStem = makeMesh(`flower_bud_stem_${bd.id}`, bStemGeo, matStem);
      animGroup.add(bStem);
      bStemGeo.dispose();

      const bud = makeMesh(`flower_bud_${bd.id}`, budGeo, matPetalCenter);
      bud.position.set(bd.tip[0], bd.tip[1], bd.tip[2]);
      bud.rotation.set(0.24 * (bd.id === 1 ? -1 : 1), bd.id * 0.8, 0.22);
      animGroup.add(bud);
    }

    for (let li = 0; li < 5; li++) {
      const lAng = (li * Math.PI * 2) / 5 + 0.32;
      const microTilt = (rand() - 0.5) * 0.08;
      const leafHolder = new THREE.Group();
      leafHolder.position.set(0, L.vTopY - 0.006 * S, 0);
      leafHolder.rotation.y = lAng;
      animGroup.add(leafHolder);

      const leaf = makeMesh(`vase_leaf_${li + 1}`, leafGeo, matLeaf);
      leaf.position.set(0, 0.056 * S, 0.068 * S);
      leaf.rotation.set(0.68 + microTilt, 0, microTilt * 0.8);
      leafHolder.add(leaf);
    }

    petalGeo.dispose();
    centerGeo.dispose();
    budGeo.dispose();
    leafGeo.dispose();
    dewGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.vTopY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vase_body',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}