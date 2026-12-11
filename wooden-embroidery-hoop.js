// Asset: wooden_embroidery_hoop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted bentwood embroidery hoop with brass tension clasp, 512px woven botanical linen decals, 3D relief stitches, needle & optional artisan tools.

export const meta = {
  id: 'wooden_embroidery_hoop',
  name: 'Wooden Embroidery Hoop',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_prop', 'artisan_display', 'customizable_colorway'],
  sceneTags: ['crafting', 'embroidery', 'hoop', 'wooden', 'sewing', 'needlework', 'cozy', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top brass clasp loop for hanging ribbon or charm tags',
    slot_1: 'Right tabletop cradle spot for small crafting pickups or thimbles',
    slot_2: 'Left tabletop cradle spot for thread bobbins or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beech_botanical',
      options: ['beech_botanical', 'walnut_berry', 'cherry_celestial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasCraftingTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStandBase: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Beech Botanical Kit',
      values: { colorway: 'beech_botanical', accentColor: '', hoopDiameter: 0.34, hasCraftingTools: true, hasStandBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Hoop',
      values: { colorway: 'beech_botanical', accentColor: '', hoopDiameter: 0.26, hasCraftingTools: false, hasStandBase: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Walnut Atelier',
      values: { colorway: 'walnut_berry', accentColor: '', hoopDiameter: 0.44, hasCraftingTools: true, hasStandBase: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Celestial Starlight Hoop',
      values: { colorway: 'cherry_celestial', accentColor: '#FF9E2C', hoopDiameter: 0.36, hasCraftingTools: true, hasStandBase: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gallery Display Hoop',
      values: { colorway: 'walnut_berry', accentColor: '#00E5FF', hoopDiameter: 0.40, hasCraftingTools: false, hasStandBase: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_thread_spool_rack',
    'tailor_pincushion_kit',
    'vintage_brass_shears',
    'woven_sewing_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beech_botanical', 'walnut_berry', 'cherry_celestial'], 'beech_botanical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopDiameter = clamp(options.hoopDiameter, 0.26, 0.44, 0.34);
  const hasCraftingTools = options.hasCraftingTools !== undefined ? Boolean(options.hasCraftingTools) : true;
  const hasStandBase = options.hasStandBase !== undefined ? Boolean(options.hasStandBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopDiameter, hasCraftingTools, hasStandBase, nightMode, scale: scaleVal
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
    beech_botanical: {
      outerWood: '#C6935E',
      innerWood: '#DFB684',
      plinthWood: '#8B5A32',
      linen: '#F5EBD8',
      floss: '#D94B5B',
      leaf: '#3F8A56',
      cushion: '#C93B4B',
      brass: '#D4A24C',
      steel: '#C8D2DC',
      glow: '#FFAE38'
    },
    walnut_berry: {
      outerWood: '#7A4E2D',
      innerWood: '#A87449',
      plinthWood: '#52341E',
      linen: '#EFE4CE',
      floss: '#B83260',
      leaf: '#2E6F49',
      cushion: '#8E2B4E',
      brass: '#E2B45A',
      steel: '#B8C4D0',
      glow: '#FF5A8A'
    },
    cherry_celestial: {
      outerWood: '#8E4432',
      innerWood: '#BC7158',
      plinthWood: '#5B2B22',
      linen: '#2D3A54',
      floss: '#E8B84B',
      leaf: '#4E948C',
      cushion: '#3A4D78',
      brass: '#E8BC5E',
      steel: '#CFD9E3',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.beech_botanical;
  const flossHex = resolveHex(accentColor, pal.floss);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = hoopDiameter * 0.5 * S;
  const bandThick = 0.011 * S;
  const bandDepth = 0.026 * S;
  const innerThick = 0.009 * S;
  const innerDepth = bandDepth - 0.004 * S;
  const rOuterMid = rOuter - bandThick * 0.5;
  const rInnerMid = rOuter - bandThick - innerThick * 0.5;
  const rFabric = rInnerMid + 0.0015 * S;
  const fabThick = 0.0055 * S;
  const plinthH = hasStandBase ? 0.030 * S : 0.022 * S;
  const plinthW = hasStandBase ? rOuter * 3.05 : rOuter * 1.16;
  const plinthD = hasStandBase ? rOuter * 1.24 : rOuter * 0.56;
  const cradleEmbed = 0.010 * S;
  const hoopCenterY = plinthH + rOuter - cradleEmbed;
  const toolBaseY = hasStandBase ? plinthH : 0;
  const rSpool = 0.026 * S;
  const spoolH = 0.056 * S;
  const rCushion = 0.036 * S;
  const gapHalfAng = 0.088;

  const L = strictLayout({
    S,
    rOuter,
    bandThick,
    bandDepth,
    innerThick,
    innerDepth,
    rOuterMid,
    rInnerMid,
    rFabric,
    fabThick,
    plinthH,
    plinthW,
    plinthD,
    cradleEmbed,
    hoopCenterY,
    toolBaseY,
    rSpool,
    spoolH,
    rCushion,
    gapHalfAng,
    hasCraftingTools,
    hasStandBase
  });

  const woodRough = clamp(roleProfile.roughnessLadder?.fabricOrWood, 0.68, 0.78, 0.72);
  const metalRough = clamp(roleProfile.roughnessLadder?.metal, 0.22, 0.30, 0.26);

  const matOuterWood = makeMat('mat_hoop_outer_wood', 'wood_natural', {
    color: pal.outerWood, roughness: woodRough, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matInnerWood = makeMat('mat_hoop_inner_wood', 'wood_natural', {
    color: pal.innerWood, roughness: woodRough + 0.04, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.30
  });
  const matPlinthWood = makeMat('mat_hoop_plinth_wood', 'wood_natural', {
    color: pal.plinthWood, roughness: woodRough + 0.02, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.40
  });
  const matLinen = makeMat('mat_hoop_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matFloss = makeMat('mat_hoop_floss', 'cloth_accent', {
    color: flossHex, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matLeaf = makeMat('mat_hoop_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.66, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matCushion = makeMat('mat_hoop_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
  });
  const matBrass = makeMat('mat_hoop_brass', 'metal_hardware', {
    color: pal.brass, roughness: metalRough, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlow = makeMat('mat_hoop_luminous', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  const drawEmbroideryCanvas = (ctx2d, w, h, isBack) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;

    ctx2d.fillStyle = pal.linen;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = colorway === 'cherry_celestial' ? 'rgba(255,255,255,0.06)' : 'rgba(92,68,42,0.08)';
    ctx2d.lineWidth = 1.5;
    for (let i = 0; i < w; i += 10) {
      ctx2d.beginPath(); ctx2d.moveTo(i, 0); ctx2d.lineTo(i, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(0, i); ctx2d.lineTo(w, i); ctx2d.stroke();
    }

    ctx2d.save();
    ctx2d.translate(cx, cy);

    ctx2d.strokeStyle = pal.leaf;
    ctx2d.lineWidth = isBack ? 4 : 6;
    ctx2d.setLineDash(isBack ? [10, 10] : [14, 6]);
    ctx2d.beginPath();
    ctx2d.arc(0, 0, rMax * 0.72, 0.25, Math.PI * 2 - 0.25);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const leafCount = 12;
    for (let i = 0; i < leafCount; i++) {
      const ang = (i / leafCount) * Math.PI * 2;
      const lx = Math.cos(ang) * rMax * 0.72;
      const ly = Math.sin(ang) * rMax * 0.72;
      ctx2d.save();
      ctx2d.translate(lx, ly);
      ctx2d.rotate(ang + Math.PI * 0.35);
      ctx2d.fillStyle = isBack ? 'rgba(63,138,86,0.55)' : pal.leaf;
      ctx2d.beginPath();
      ctx2d.ellipse(0, -14, 8, 18, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    const petalCount = 8;
    for (let i = 0; i < petalCount; i++) {
      const ang = (i / petalCount) * Math.PI * 2;
      ctx2d.save();
      ctx2d.rotate(ang);
      ctx2d.fillStyle = isBack ? 'rgba(180,80,95,0.45)' : flossHex;
      ctx2d.beginPath();
      ctx2d.ellipse(0, -rMax * 0.30, rMax * 0.11, rMax * 0.22, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = isBack ? 'rgba(60,40,30,0.35)' : pal.brass;
      ctx2d.lineWidth = 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(0, -rMax * 0.14);
      ctx2d.lineTo(0, -rMax * 0.42);
      ctx2d.stroke();
      ctx2d.restore();
    }

    ctx2d.fillStyle = isBack ? pal.brass : glowHex;
    ctx2d.beginPath();
    ctx2d.arc(0, 0, rMax * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    if (isBack) {
      ctx2d.strokeStyle = 'rgba(60,42,28,0.42)';
      ctx2d.lineWidth = 3;
      for (let k = 0; k < 6; k++) {
        const a1 = (k / 6) * Math.PI * 2;
        const a2 = a1 + 2.1;
        ctx2d.beginPath();
        ctx2d.moveTo(Math.cos(a1) * rMax * 0.55, Math.sin(a1) * rMax * 0.55);
        ctx2d.lineTo(Math.cos(a2) * rMax * 0.40, Math.sin(a2) * rMax * 0.40);
        ctx2d.stroke();
      }
    }

    ctx2d.restore();
  };

  const matEmbroideryFront = makeCanvasDecal('mat_hoop_embroidery_front', (ctx2d, w, h) => {
    drawEmbroideryCanvas(ctx2d, w, h, false);
  }, {
    size: 512, roughness: 0.84, metalness: 0.02, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.18,
    nightUseAccent: true
  });

  const matEmbroideryBack = makeCanvasDecal('mat_hoop_embroidery_back', (ctx2d, w, h) => {
    drawEmbroideryCanvas(ctx2d, w, h, true);
  }, {
    size: 256, roughness: 0.88, metalness: 0.0, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beech_botanical;
    const fHex = rHex(applied.accentColor, p.floss);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hoop_outer_wood) matByName.mat_hoop_outer_wood.color.set(p.outerWood);
    if (matByName.mat_hoop_inner_wood) matByName.mat_hoop_inner_wood.color.set(p.innerWood);
    if (matByName.mat_hoop_plinth_wood) matByName.mat_hoop_plinth_wood.color.set(p.plinthWood);
    if (matByName.mat_hoop_linen) matByName.mat_hoop_linen.color.set(p.linen);
    if (matByName.mat_hoop_floss) matByName.mat_hoop_floss.color.set(fHex);
    if (matByName.mat_hoop_leaf) matByName.mat_hoop_leaf.color.set(p.leaf);
    if (matByName.mat_hoop_cushion) matByName.mat_hoop_cushion.color.set(p.cushion);
    if (matByName.mat_hoop_brass) matByName.mat_hoop_brass.color.set(p.brass);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_luminous) {
      matByName.mat_hoop_luminous.color.set(gHex);
      setDayEmissive(matByName.mat_hoop_luminous, gHex, 0.12);
      setNightEmissive(matByName.mat_hoop_luminous, gHex, 1.30);
    }
    if (matByName.mat_hoop_embroidery_front) {
      setDayEmissive(matByName.mat_hoop_embroidery_front, gHex, 0.0);
      setNightEmissive(matByName.mat_hoop_embroidery_front, gHex, 0.18);
    }
  });

  // ---- 1. Tabletop Plinth / Display Cradle Base ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.008 * S,
    { segments: 2, smoothness: 2.35, taper: 0.96 }
  ));
  const plinthMesh = markNamedPart(makeMesh('hoop_stand_plinth', plinthGeo, matPlinthWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rOuter * 0.56, 0.032 * S, 0.015 * S, 0.005 * S,
    { segments: 2, smoothness: 2.3, taper: 0.90 }
  ));
  for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
    const cheek = makeMesh(`hoop_cradle_cheek_${sideTag}`, cheekGeo, matOuterWood);
    cheek.position.set(0, L.plinthH + 0.012 * S, sz * (L.bandDepth * 0.5 + 0.006 * S));
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rearStrut = makeStrutBetween(
    'hoop_rear_easel_strut',
    [0, L.plinthH * 0.72, -L.plinthD * 0.42],
    [0, L.hoopCenterY - L.rOuter * 0.52, -L.bandDepth * 0.35],
    [0.0075 * S, 0.006 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearStrut);

  // ---- 2. Split Outer Wooden Hoop & Closed Inner Wooden Hoop ----
  const outerRingPts = [];
  const ringSegs = lodSeg(42, 24);
  const startAng = Math.PI * 0.5 + L.gapHalfAng;
  const endAng = Math.PI * 2.5 - L.gapHalfAng;
  for (let i = 0; i <= ringSegs; i++) {
    const t = i / ringSegs;
    const a = startAng + t * (endAng - startAng);
    outerRingPts.push([
      Math.cos(a) * L.rOuterMid,
      L.hoopCenterY + Math.sin(a) * L.rOuterMid,
      0
    ]);
  }
  const outerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    outerRingPts,
    L.bandThick * 0.5,
    {
      tubularSeg: ringSegs,
      radialSeg: 10,
      profile: 'rect',
      aspect: L.bandDepth / L.bandThick,
      squareness: 0.72,
      closed: false,
      capEnds: true,
      normalHint: [0, 0, 1]
    }
  ));
  const outerRingMesh = markNamedPart(makeMesh('hoop_outer_ring', outerRingGeo, matOuterWood));
  animGroup.add(outerRingMesh);
  outerRingGeo.dispose();

  const innerRingPts = [];
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    innerRingPts.push([
      Math.cos(a) * L.rInnerMid,
      L.hoopCenterY + Math.sin(a) * L.rInnerMid,
      0
    ]);
  }
  const innerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    innerRingPts,
    L.innerThick * 0.5,
    {
      tubularSeg: ringSegs,
      radialSeg: 10,
      profile: 'rect',
      aspect: L.innerDepth / L.innerThick,
      squareness: 0.70,
      closed: true,
      normalHint: [0, 0, 1]
    }
  ));
  const innerRingMesh = markNamedPart(makeMesh('hoop_inner_ring', innerRingGeo, matInnerWood));
  animGroup.add(innerRingMesh);
  innerRingGeo.dispose();

  // ---- 3. Taut Stretched Linen Fabric & Front/Back 512px Embroidery Decals ----
  const linenGeo = makeLatheProfile([
    [0, -L.fabThick * 0.5],
    [L.rFabric, -L.fabThick * 0.5],
    [L.rFabric, L.fabThick * 0.5],
    [0, L.fabThick * 0.5]
  ], lodSeg(36, 20));
  linenGeo.rotateX(Math.PI * 0.5);
  const linenMesh = markNamedPart(makeMesh('hoop_linen_fabric', linenGeo, matLinen));
  linenMesh.position.set(0, L.hoopCenterY, 0);
  animGroup.add(linenMesh);
  linenGeo.dispose();

  const decalDiam = (L.rInnerMid - L.innerThick * 0.5) * 1.84;
  mountSurfaceDecal('hoop_embroidery_front', linenMesh, matEmbroideryFront, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });
  mountSurfaceDecal('hoop_embroidery_back', linenMesh, matEmbroideryBack, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // ---- 4. 3D Sculpted Raised Embroidery Relief (Petals, Core, Leaves) ----
  const frontZ = L.fabThick * 0.5 + 0.0045 * S;
  const petalGeo = makeSmoothBlob(L.rInnerMid * 0.125, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.62, scaleY: 1.35, scaleZ: 0.30, seed: 11
  });
  for (let p = 0; p < 5; p++) {
    const ang = (p / 5) * Math.PI * 2 + 0.32;
    const petal = makeMesh(`hoop_relief_petal_${p + 1}`, petalGeo, matFloss);
    petal.position.set(
      Math.cos(ang) * L.rInnerMid * 0.24,
      L.hoopCenterY + Math.sin(ang) * L.rInnerMid * 0.24,
      frontZ
    );
    petal.rotation.z = ang - Math.PI * 0.5;
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rInnerMid * 0.095, 1)));
  coreGeo.scale(1.0, 1.0, 0.38);
  const stitchCore = markNamedPart(makeMesh('hoop_stitch_core', coreGeo, matGlow, false));
  stitchCore.position.set(0, L.hoopCenterY, frontZ + 0.002 * S);
  animGroup.add(stitchCore);
  coreGeo.dispose();

  const leafGeo = makeSmoothBlob(L.rInnerMid * 0.095, {
    wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.52, scaleY: 1.25, scaleZ: 0.26, seed: 23
  });
  for (let li = 0; li < 4; li++) {
    const ang = (li / 4) * Math.PI * 2 + 0.78;
    const leaf = makeMesh(`hoop_relief_leaf_${li + 1}`, leafGeo, matLeaf);
    leaf.position.set(
      Math.cos(ang) * L.rInnerMid * 0.58,
      L.hoopCenterY + Math.sin(ang) * L.rInnerMid * 0.58,
      frontZ
    );
    leaf.rotation.z = ang + 0.45;
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  // ---- 5. Steel Embroidery Needle & Flowing Floss Tail ----
  const needleLen = L.rInnerMid * 0.56;
  const rNeedle = 0.0028 * S;
  const needleGeo = makeLatheProfile([
    [0, 0],
    [rNeedle * 0.35, needleLen * 0.14],
    [rNeedle, needleLen * 0.32],
    [rNeedle * 1.05, needleLen * 0.88],
    [rNeedle * 1.25, needleLen * 0.94],
    [0, needleLen]
  ], 10);
  const needleMesh = markNamedPart(makeMesh('hoop_embroidery_needle', needleGeo, matSteel));
  const needleBaseX = L.rInnerMid * 0.36;
  const needleBaseY = L.hoopCenterY + L.rInnerMid * 0.22;
  needleMesh.position.set(needleBaseX, needleBaseY, frontZ - 0.003 * S);
  needleMesh.rotation.set(0.46, 0.12, -0.68);
  animGroup.add(needleMesh);
  needleGeo.dispose();

  const threadPts = [
    [needleBaseX + needleLen * 0.56, needleBaseY + needleLen * 0.60, frontZ + 0.022 * S],
    [needleBaseX + needleLen * 0.72, needleBaseY + needleLen * 0.38, frontZ + 0.032 * S],
    [L.rOuter * 0.86, L.hoopCenterY + L.rOuter * 0.18, frontZ + 0.024 * S],
    [L.rOuter * 0.96, L.hoopCenterY - L.rOuter * 0.12, frontZ + 0.014 * S],
    [L.rOuter * 0.82, L.hoopCenterY - L.rOuter * 0.42, frontZ + 0.018 * S]
  ];
  const threadGeo = makeTaperedTube(threadPts, 0.0024 * S, { tubularSeg: 20, radialSeg: 6, capEnds: true });
  const threadMesh = markNamedPart(makeMesh('hoop_floss_tail', threadGeo, matFloss));
  animGroup.add(threadMesh);
  threadGeo.dispose();

  // ---- 6. Top Brass Tension Clasp, Rivets & Knurled Thumbscrew ----
  const claspBaseY = L.hoopCenterY + L.rOuterMid;
  const lugW = 0.012 * S;
  const lugH = 0.034 * S;
  const lugD = L.bandDepth + 0.006 * S;
  const lugX = L.rOuterMid * Math.sin(L.gapHalfAng) + lugW * 0.35;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(lugW, lugH, lugD, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`hoop_clasp_lug_${sideTag}`, lugGeo, matBrass);
    lug.position.set(sx * lugX, claspBaseY + lugH * 0.36, 0);
    animGroup.add(lug);

    for (const [rzTag, sz] of [['f', 1], ['b', -1]]) {
      const rivet = makeMesh(`hoop_clasp_rivet_${sideTag}_${rzTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (lugX + lugW * 0.35), claspBaseY - 0.001 * S, sz * (L.bandDepth * 0.5 + 0.002 * S));
      animGroup.add(rivet);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const screwY = claspBaseY + lugH * 0.52;
  const rodHalfLen = lugX + 0.022 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodHalfLen],
    [0.0045 * S, -rodHalfLen],
    [0.0045 * S, rodHalfLen],
    [0, rodHalfLen]
  ], 10);
  rodGeo.rotateZ(-Math.PI * 0.5);
  const tensionRod = markNamedPart(makeMesh('hoop_tension_rod', rodGeo, matBrass));
  tensionRod.position.set(0, screwY, 0);
  animGroup.add(tensionRod);
  rodGeo.dispose();

  const screwKnobPivot = markNamedPart(mountPivotAtLocal('screw_knob_pivot', animGroup, [lugX + 0.022 * S, screwY, 0], {
    role: 'tension_screw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rKnob = 0.0125 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [rKnob * 0.55, -0.006 * S],
    [rKnob * 0.55, 0.0],
    [rKnob, 0.002 * S],
    [rKnob * 0.90, 0.006 * S],
    [rKnob, 0.010 * S],
    [rKnob * 0.85, 0.014 * S],
    [0, 0.015 * S]
  ], 14));
  knobGeo.rotateZ(-Math.PI * 0.5);
  const knobMesh = makeMesh('hoop_thumbscrew_knob', knobGeo, matBrass);
  screwKnobPivot.add(knobMesh);
  knobGeo.dispose();

  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.009 * S, 6)));
  nutGeo.rotateZ(-Math.PI * 0.5);
  const lockNut = makeMesh('hoop_lock_nut', nutGeo, matBrass);
  lockNut.position.set(-(lugX + 0.012 * S), screwY, 0);
  animGroup.add(lockNut);
  nutGeo.dispose();

  // ---- 7. Optional Artisan Crafting Tools (Thread Spool, Pincushion, Brass Scissors) ----
  const toolSlots = [];
  if (L.hasCraftingTools) {
    // 7A. Wooden Thread Spool (Left side of hoop)
    const spoolX = -(L.rOuter * 0.96 + L.rSpool * 0.65);
    const spoolZ = L.bandDepth * 0.5 + L.rSpool + 0.018 * S;
    const spoolWoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.008 * S],
      [L.rSpool * 0.48, 0.011 * S],
      [L.rSpool * 0.48, L.spoolH - 0.011 * S],
      [L.rSpool, L.spoolH - 0.008 * S],
      [L.rSpool, L.spoolH],
      [0, L.spoolH]
    ], 18));
    const spoolMesh = markNamedPart(makeMesh('craft_thread_spool', spoolWoodGeo, matInnerWood));
    spoolMesh.position.set(spoolX, L.toolBaseY, spoolZ);
    animGroup.add(spoolMesh);
    spoolWoodGeo.dispose();

    const woundGeo = makeLatheProfile([
      [0, 0.009 * S],
      [L.rSpool * 0.84, 0.009 * S],
      [L.rSpool * 0.88, L.spoolH * 0.35],
      [L.rSpool * 0.85, L.spoolH * 0.50],
      [L.rSpool * 0.88, L.spoolH * 0.65],
      [L.rSpool * 0.84, L.spoolH - 0.009 * S],
      [0, L.spoolH - 0.009 * S]
    ], 18);
    const woundMesh = makeMesh('craft_spool_floss', woundGeo, matFloss);
    woundMesh.position.set(spoolX, L.toolBaseY, spoolZ);
    animGroup.add(woundMesh);
    woundGeo.dispose();

    // 7B. Cozy Tufted Pincushion with Pins (Right side of hoop)
    const cushionX = L.rOuter * 0.94 + L.rCushion * 0.55;
    const cushionZ = L.bandDepth * 0.5 + L.rCushion + 0.014 * S;
    const cushionGeo = makeSmoothBlob(L.rCushion, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 4.5, scaleX: 1.05, scaleY: 0.66, scaleZ: 1.05, seed: 31
    });
    const cushionMesh = markNamedPart(makeMesh('craft_pincushion', cushionGeo, matCushion));
    cushionMesh.position.set(cushionX, L.toolBaseY + L.rCushion * 0.52, cushionZ);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const calyxGeo = makeSmoothBlob(L.rCushion * 0.34, {
      wSeg: 10, hSeg: 6, amp: 0.14, freq: 5.0, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 41
    });
    const calyxMesh = makeMesh('craft_pincushion_calyx', calyxGeo, matLeaf);
    calyxMesh.position.set(cushionX, L.toolBaseY + L.rCushion * 1.02, cushionZ);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const pinShaftGeo = new THREE.CylinderGeometry(0.0014 * S, 0.0010 * S, 0.036 * S, 6);
    const pinHeadGeo = new THREE.SphereGeometry(0.0052 * S, 8, 8);
    const pinConfigs = [
      { dx: -0.014, dz: 0.008, rx: 0.22, rz: 0.36, mat: matGlow },
      { dx: 0.015, dz: -0.006, rx: -0.18, rz: -0.34, mat: matBrass },
      { dx: 0.002, dz: 0.016, rx: 0.34, rz: -0.08, mat: matFloss }
    ];
    for (let pi = 0; pi < pinConfigs.length; pi++) {
      const cfg = pinConfigs[pi];
      const px = cushionX + cfg.dx * S;
      const py = L.toolBaseY + L.rCushion * 0.92;
      const pz = cushionZ + cfg.dz * S;
      const shaft = makeMesh(`craft_pin_shaft_${pi + 1}`, pinShaftGeo, matSteel);
      shaft.position.set(px, py, pz);
      shaft.rotation.set(cfg.rx, 0, cfg.rz);
      animGroup.add(shaft);

      const head = makeMesh(`craft_pin_head_${pi + 1}`, pinHeadGeo, cfg.mat, false);
      head.position.set(
        px - Math.sin(cfg.rz) * 0.018 * S,
        py + Math.cos(cfg.rz) * Math.cos(cfg.rx) * 0.018 * S,
        pz + Math.sin(cfg.rx) * 0.018 * S
      );
      animGroup.add(head);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();

    // 7C. Vintage Brass Embroidery Scissors (Foreground left-center)
    const scisX = -L.rOuter * 0.42;
    const scisY = L.toolBaseY + 0.0045 * S;
    const scisZ = L.bandDepth * 0.5 + 0.044 * S + (rand() - 0.5) * 0.004 * S;
    const scisYaw = 0.24;
    const bladeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.0012 * S, 0.006 * S],
      [0.0055 * S, 0.048 * S],
      [0.0042 * S, 0.064 * S],
      [0, 0.066 * S]
    ], 8, [1.0, 1.0, 0.35]));
    bladeGeo.rotateZ(-Math.PI * 0.5);
    const bladeMesh = markNamedPart(makeMesh('craft_brass_scissors', bladeGeo, matSteel));
    bladeMesh.position.set(scisX, scisY, scisZ);
    bladeMesh.rotation.y = scisYaw;
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.0125 * S, 0.0028 * S, 8, 16);
    loopGeo.rotateX(Math.PI * 0.5);
    for (const [lTag, sideSgn] of [['a', 1], ['b', -1]]) {
      const lxLocal = -0.014 * S;
      const lzLocal = sideSgn * 0.013 * S;
      const rx = lxLocal * Math.cos(scisYaw) + lzLocal * Math.sin(scisYaw);
      const rz = -lxLocal * Math.sin(scisYaw) + lzLocal * Math.cos(scisYaw);
      const handleLoop = makeMesh(`craft_scissors_loop_${lTag}`, loopGeo, matBrass);
      handleLoop.position.set(scisX + rx, scisY, scisZ + rz);
      animGroup.add(handleLoop);
    }
    loopGeo.dispose();

    toolSlots.push(spoolMesh, cushionMesh);
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, screwY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.plinthH, L.plinthD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [-L.plinthW * 0.34, L.plinthH, L.plinthD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([outerRingMesh, innerRingMesh, linenMesh], {
    name: 'col_hoop_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([plinthMesh, ...toolSlots], {
    name: 'col_hoop_base',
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