// Asset: granite_mortar_pestle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-diorama granite mortar and articulated pestle with optional wooden trivet and herb cluster.
export const meta = {
  id: 'granite_mortar_pestle',
  name: 'Granite Mortar & Pestle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'customizable_colorway', 'interactive_prop'],
  sceneTags: ['crafting', 'mortar', 'pestle', 'granite', 'kitchen', 'alchemy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the granite grinding basin for crushed herbs, spices, or reagent pickups',
    top_stack: 'Upper rim plane of the mortar for placing covers or small status VFX',
    slot_1: 'Side trivet resting spot beside the mortar for a small spice dish or tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'speckled_granite',
      options: ['speckled_granite', 'obsidian_basalt', 'jade_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.36,
      step: 0.02
    },
    hasHerbCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrivetBase: {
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
      label: 'Speckled Granite Set',
      values: {
        colorway: 'speckled_granite',
        accentColor: '',
        bowlDiameter: 0.26,
        hasHerbCluster: true,
        hasTrivetBase: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Basalt Mortar',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '',
        bowlDiameter: 0.20,
        hasHerbCluster: false,
        hasTrivetBase: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Apothecary Grinder',
      values: {
        colorway: 'jade_apothecary',
        accentColor: '',
        bowlDiameter: 0.36,
        hasHerbCluster: true,
        hasTrivetBase: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Arcane Reagent Mortar',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '#00E5FF',
        bowlDiameter: 0.28,
        hasHerbCluster: true,
        hasTrivetBase: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Jade Display Mortar',
      values: {
        colorway: 'jade_apothecary',
        accentColor: '#FF9E2C',
        bowlDiameter: 0.30,
        hasHerbCluster: false,
        hasTrivetBase: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_spice_rack',
    'ceramic_herb_jar',
    'copper_measuring_spoons',
    'stone_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['speckled_granite', 'obsidian_basalt', 'jade_apothecary'], 'speckled_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.20, 0.36, 0.26);
  const hasHerbCluster = options.hasHerbCluster !== undefined ? Boolean(options.hasHerbCluster) : true;
  const hasTrivetBase = options.hasTrivetBase !== undefined ? Boolean(options.hasTrivetBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasHerbCluster, hasTrivetBase, nightMode, scale: scaleVal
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
    speckled_granite: {
      stone: '#7A828E',
      honed: '#616975',
      wood: '#9C6B3F',
      leather: '#5A3A22',
      brass: '#D4A24C',
      herb: '#4C9A48',
      spice: '#7E8F46',
      dish: '#EDE4D3',
      glow: '#FF9E2C'
    },
    obsidian_basalt: {
      stone: '#424852',
      honed: '#323740',
      wood: '#6E4726',
      leather: '#3E2B22',
      brass: '#C99A58',
      herb: '#3B8C5A',
      spice: '#5E7442',
      dish: '#68717D',
      glow: '#00E5FF'
    },
    jade_apothecary: {
      stone: '#5E8578',
      honed: '#486B60',
      wood: '#8C5B36',
      leather: '#6A4428',
      brass: '#E2B454',
      herb: '#56A846',
      spice: '#7FA34D',
      dish: '#F2EAD9',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.speckled_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = bowlDiameter * 0.5 * S;
  const bowlH = bowlDiameter * 0.68 * S;
  const padH = 0.008 * S;
  const trivetH = hasTrivetBase ? 0.022 * S : 0;
  const mortarBaseY = padH + trivetH;
  const rBase = rOuter * 0.72;
  const rWaist = rOuter * 0.65;
  const rRim = rOuter;
  const rInner = rOuter * 0.74;
  const basinFloorY = mortarBaseY + bowlH * 0.28;
  const rimTopY = mortarBaseY + bowlH;
  const rPestleHead = rInner * 0.34;
  const pestleLen = bowlH * 1.48;
  const trivetW = rOuter * 2.85;
  const trivetD = rOuter * 2.45;
  const rDish = rOuter * 0.28;
  const rPad = rOuter * 0.12;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rOuter, bowlH, padH, trivetH, mortarBaseY,
    rBase, rWaist, rRim, rInner, basinFloorY, rimTopY,
    rPestleHead, pestleLen, trivetW, trivetD, rDish, rPad, smooth
  });

  const matGranite = makeMat('mat_granite_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matHoned = makeMat('mat_granite_honed', 'secondary_trim', {
    color: pal.honed,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_trivet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_pestle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHerb = makeMat('mat_herb_leaf', 'organic_skin', {
    color: pal.herb,
    roughness: 0.58,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matSpice = makeMat('mat_spice_mound', 'primary_surface', {
    color: pal.spice,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'stone'
  });
  const matDish = makeMat('mat_ceramic_dish', 'primary_surface', {
    color: pal.dish,
    roughness: 0.42,
    metalness: 0.04
  });
  const matPad = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: '#3A414A',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_reagent_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.speckled_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_granite_stone) matByName.mat_granite_stone.color.set(p.stone);
    if (matByName.mat_granite_honed) matByName.mat_granite_honed.color.set(p.honed);
    if (matByName.mat_trivet_wood) matByName.mat_trivet_wood.color.set(p.wood);
    if (matByName.mat_pestle_leather) matByName.mat_pestle_leather.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.herb);
    if (matByName.mat_spice_mound) matByName.mat_spice_mound.color.set(p.spice);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.dish);
    if (matByName.mat_reagent_glow) {
      matByName.mat_reagent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reagent_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_reagent_glow, gHex, 1.45);
    }
  });

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.92, 0],
    [L.rPad, L.padH * 0.35],
    [L.rPad * 0.88, L.padH],
    [0, L.padH]
  ], lodSeg(12, 8));
  const padSpanX = hasTrivetBase ? L.trivetW * 0.40 : L.rBase * 0.56;
  const padSpanZ = hasTrivetBase ? L.trivetD * 0.38 : L.rBase * 0.56;
  let padIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`mortar_pad_${padIdx}`, padGeo, matPad);
      pad.position.set(sx * padSpanX, 0, sz * padSpanZ);
      animGroup.add(pad);
      padIdx++;
    }
  }
  padGeo.dispose();

  if (hasTrivetBase) {
    const trivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.trivetW, L.trivetH, L.trivetD, 0.008 * S, 2, L.smooth
    ));
    const trivetMesh = markNamedPart(makeMesh('mortar_trivet_base', trivetGeo, matWood));
    trivetMesh.position.set(0, L.padH + L.trivetH * 0.5, 0);
    animGroup.add(trivetMesh);
    trivetGeo.dispose();

    const inlayGeo = new THREE.TorusGeometry(L.rBase * 1.07, 0.0045 * S, lodSeg(8, 6), lodSeg(28, 16));
    const inlayMesh = makeMesh('mortar_trivet_inlay_ring', inlayGeo, matBrass);
    inlayMesh.rotation.x = Math.PI / 2;
    inlayMesh.position.set(-L.rOuter * 0.16, L.mortarBaseY + 0.001 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const tRivetGeo = new THREE.SphereGeometry(0.0075 * S, lodSeg(8, 6), lodSeg(6, 5));
    let rIdx = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`trivet_rivet_${rIdx}`, tRivetGeo, matBrass);
        rv.position.set(sx * (L.trivetW * 0.5 - 0.022 * S), L.mortarBaseY + 0.002 * S, sz * (L.trivetD * 0.5 - 0.022 * S));
        animGroup.add(rv);
        rIdx++;
      }
    }
    tRivetGeo.dispose();

    const dishX = L.trivetW * 0.5 - L.rDish - 0.028 * S;
    const dishZ = L.trivetD * 0.5 - L.rDish - 0.028 * S;
    const dishH = L.rDish * 0.62;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.66, 0],
      [L.rDish * 0.94, dishH * 0.45],
      [L.rDish, dishH * 0.92],
      [L.rDish * 0.88, dishH],
      [L.rDish * 0.78, dishH * 0.85],
      [L.rDish * 0.54, dishH * 0.34],
      [0, dishH * 0.28]
    ], lodSeg(20, 12));
    const dishMesh = markNamedPart(makeMesh('trivet_side_dish', dishGeo, matDish));
    dishMesh.position.set(dishX, L.mortarBaseY - 0.001 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const spicePinchGeo = makeSmoothBlob(L.rDish * 0.54, {
      wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.09, freq: 3.4,
      scaleX: 1.0, scaleY: 0.46, scaleZ: 1.0, seed: 13
    });
    const spicePinch = makeMesh('trivet_dish_spice', spicePinchGeo, matSpice);
    spicePinch.position.set(dishX, L.mortarBaseY + dishH * 0.46, dishZ);
    animGroup.add(spicePinch);
    spicePinchGeo.dispose();
  }

  const mortarOffsetX = hasTrivetBase ? -L.rOuter * 0.16 : 0;

  const bowlPairs = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.bowlH * 0.07],
    [L.rBase * 0.96, L.bowlH * 0.14],
    [L.rWaist, L.bowlH * 0.24],
    [L.rOuter * 0.82, L.bowlH * 0.38],
    [L.rOuter * 0.97, L.bowlH * 0.58],
    [L.rOuter * 1.02, L.bowlH * 0.76],
    [L.rRim, L.bowlH * 0.93],
    [L.rRim * 0.93, L.bowlH],
    [L.rInner * 1.06, L.bowlH],
    [L.rInner, L.bowlH * 0.91],
    [L.rInner * 0.92, L.bowlH * 0.68],
    [L.rInner * 0.72, L.bowlH * 0.44],
    [L.rInner * 0.40, L.bowlH * 0.31],
    [0, L.bowlH * 0.28]
  ];
  const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(32, 20), null, 38);
  const bowlMesh = markNamedPart(makeMesh('mortar_bowl_body', bowlGeo, matGranite));
  bowlMesh.position.set(mortarOffsetX, L.mortarBaseY - 0.002 * S, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rWaist * 0.92, 0],
    [L.rWaist * 1.09, 0.004 * S],
    [L.rWaist * 1.11, 0.015 * S],
    [L.rWaist * 1.06, 0.022 * S],
    [L.rWaist * 0.92, 0.022 * S]
  ], lodSeg(28, 16), null, 32);
  const collarMesh = markNamedPart(makeMesh('mortar_foot_collar', collarGeo, matHoned));
  collarMesh.position.set(mortarOffsetX, L.mortarBaseY + L.bowlH * 0.19, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bandY = L.mortarBaseY + L.bowlH * 0.74;
  const rBand = L.rOuter * 1.015;
  const bandGeo = new THREE.TorusGeometry(rBand, 0.0075 * S, lodSeg(10, 6), lodSeg(32, 18));
  const bandMesh = markNamedPart(makeMesh('mortar_rim_brass_band', bandGeo, matBrass));
  bandMesh.rotation.x = Math.PI / 2;
  bandMesh.position.set(mortarOffsetX, bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const bRivetGeo = new THREE.SphereGeometry(0.007 * S, lodSeg(8, 6), lodSeg(6, 5));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`mortar_band_rivet_${i + 1}`, bRivetGeo, matBrass);
    rv.position.set(
      mortarOffsetX + Math.cos(ang) * (rBand + 0.005 * S),
      bandY,
      Math.sin(ang) * (rBand + 0.005 * S)
    );
    animGroup.add(rv);
  }
  bRivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
  const lugRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, lodSeg(8, 6), lodSeg(14, 10));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = markNamedPart(makeMesh(`mortar_lug_${side}`, lugGeo, matHoned));
    lug.position.set(mortarOffsetX + sx * (L.rOuter * 0.99), L.mortarBaseY + L.bowlH * 0.84, 0);
    lug.rotation.z = -sx * 0.14;
    animGroup.add(lug);

    const ring = makeMesh(`mortar_lug_ring_${side}`, lugRingGeo, matBrass);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(mortarOffsetX + sx * (L.rOuter * 1.07), L.mortarBaseY + L.bowlH * 0.78, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  lugRingGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.014 * S], [0.026 * S, 0.014 * S], [0.016 * S, -0.016 * S], [-0.016 * S, -0.016 * S]],
    0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const spoutMesh = markNamedPart(makeMesh('mortar_pouring_spout', spoutGeo, matHoned));
  spoutMesh.position.set(mortarOffsetX, L.rimTopY - 0.016 * S, L.rOuter * 0.94);
  spoutMesh.rotation.x = 0.22;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const rMedal = 0.028 * S;
  const medalGeo = makeLatheProfile([
    [0, 0],
    [rMedal * 1.04, 0],
    [rMedal, 0.007 * S],
    [rMedal * 0.86, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(18, 12));
  const medalMesh = markNamedPart(makeMesh('mortar_front_medallion', medalGeo, matBrass));
  medalMesh.rotation.x = Math.PI / 2 - 0.12;
  medalMesh.position.set(mortarOffsetX, L.mortarBaseY + L.bowlH * 0.56, L.rOuter * 0.94);
  animGroup.add(medalMesh);
  medalGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_mortar_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3C2D1B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 8, w * 0.18, 0, Math.PI);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 2, cy + 6);
    ctx2d.lineTo(cx + 18, cy - 22);
    ctx2d.stroke();
  }, {
    width: 128,
    height: 128,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.35
  });
  mountSurfaceDecal('mortar_front_emblem_decal', medalMesh, matEmblemDecal, [rMedal * 1.62, rMedal * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: medalMesh
  });

  const backReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.006 * S, 1, 2.5));
  const backRelief = makeMesh('mortar_back_relief', backReliefGeo, matBrass);
  backRelief.position.set(mortarOffsetX, L.mortarBaseY + L.bowlH * 0.56, -L.rOuter * 0.95);
  backRelief.rotation.z = Math.PI / 4;
  backRelief.rotation.x = 0.12;
  animGroup.add(backRelief);
  backReliefGeo.dispose();

  const pestlePivotY = L.basinFloorY + L.rPestleHead * 0.90;
  const pestlePivot = markNamedPart(mountPivotAtLocal('pestle_pivot', animGroup, [mortarOffsetX, pestlePivotY, 0], {
    role: 'pestle_rocker',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] }
  }));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_tilt_offset', {
    rot: [-0.26, 0.35, -0.34]
  });

  const pHead = L.rPestleHead;
  const pLen = L.pestleLen;
  const pestleGeo = makeLatheProfile([
    [0, -pHead],
    [pHead * 0.58, -pHead * 0.88],
    [pHead * 0.94, -pHead * 0.42],
    [pHead, 0],
    [pHead * 0.84, pLen * 0.18],
    [pHead * 0.56, pLen * 0.42],
    [pHead * 0.52, pLen * 0.62],
    [pHead * 0.64, pLen * 0.80],
    [pHead * 0.72, pLen * 0.92],
    [pHead * 0.48, pLen * 0.98],
    [0, pLen]
  ], lodSeg(24, 16), null, 38);
  const pestleMesh = markNamedPart(makeMesh('pestle_granite_body', pestleGeo, matGranite));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  const wrapY0 = pLen * 0.44;
  const wrapY1 = pLen * 0.74;
  const wrapGeo = makeLatheProfile([
    [pHead * 0.54, wrapY0],
    [pHead * 0.61, wrapY0 + 0.004 * S],
    [pHead * 0.58, (wrapY0 + wrapY1) * 0.5],
    [pHead * 0.66, wrapY1 - 0.004 * S],
    [pHead * 0.60, wrapY1]
  ], lodSeg(20, 12));
  const wrapMesh = markNamedPart(makeMesh('pestle_grip_wrap', wrapGeo, matLeather));
  pestleOffset.add(wrapMesh);
  wrapGeo.dispose();

  const gRingBotGeo = new THREE.TorusGeometry(pHead * 0.60, 0.0045 * S, lodSeg(8, 6), lodSeg(18, 12));
  const gRingBot = makeMesh('pestle_grip_ring_bot', gRingBotGeo, matBrass);
  gRingBot.rotation.x = Math.PI / 2;
  gRingBot.position.set(0, wrapY0, 0);
  pestleOffset.add(gRingBot);
  gRingBotGeo.dispose();

  const gRingTopGeo = new THREE.TorusGeometry(pHead * 0.65, 0.0045 * S, lodSeg(8, 6), lodSeg(18, 12));
  const gRingTop = makeMesh('pestle_grip_ring_top', gRingTopGeo, matBrass);
  gRingTop.rotation.x = Math.PI / 2;
  gRingTop.position.set(0, wrapY1, 0);
  pestleOffset.add(gRingTop);
  gRingTopGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, pLen * 0.94],
    [pHead * 0.56, pLen * 0.94],
    [pHead * 0.50, pLen * 0.99],
    [pHead * 0.24, pLen * 1.02],
    [0, pLen * 1.025]
  ], lodSeg(16, 10));
  const capMesh = makeMesh('pestle_pommel_cap', capGeo, matBrass);
  pestleOffset.add(capMesh);
  capGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const pommelGem = makeMesh('pestle_pommel_gem', pommelGemGeo, matGlow, false);
  pommelGem.position.set(0, pLen * 1.028, 0);
  pestleOffset.add(pommelGem);
  pommelGemGeo.dispose();

  if (hasHerbCluster) {
    const moundGeo = makeSmoothBlob(L.rInner * 0.72, {
      wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.11, freq: 3.2,
      scaleX: 1.02, scaleY: 0.34, scaleZ: 0.98, seed: 21
    });
    const moundMesh = markNamedPart(makeMesh('herb_crush_mound', moundGeo, matSpice));
    moundMesh.position.set(mortarOffsetX, L.basinFloorY + 0.014 * S, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const leafGeo = makeCurvedPatch(0.036 * S, 0.018 * S, 0.004 * S, 10, 4, { segX: 6, segY: 4, oval: 0.85 });
    const leafCoords = [
      [-0.36, 0.24, 0.4, 0.6],
      [0.32, 0.30, -0.3, -0.8],
      [-0.22, -0.34, 0.5, 2.2],
      [0.28, -0.26, -0.4, 1.4]
    ];
    for (let i = 0; i < leafCoords.length; i++) {
      const [lx, lz, rx, ry] = leafCoords[i];
      const leaf = makeMesh(`herb_leaf_${i + 1}`, leafGeo, matHerb);
      leaf.position.set(
        mortarOffsetX + lx * L.rInner,
        L.basinFloorY + 0.026 * S + (rand() - 0.5) * 0.004 * S,
        lz * L.rInner
      );
      leaf.rotation.set(rx, ry, (rand() - 0.5) * 0.3);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const seedGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, seed: 31 });
    const seedOffsets = [[-0.44, 0.08], [0.40, -0.06], [0.12, 0.42], [-0.14, -0.42]];
    for (let i = 0; i < seedOffsets.length; i++) {
      const [sx, sz] = seedOffsets[i];
      const seed = makeMesh(`spice_peppercorn_${i + 1}`, seedGeo, matHoned);
      seed.position.set(mortarOffsetX + sx * L.rInner, L.basinFloorY + 0.024 * S, sz * L.rInner);
      animGroup.add(seed);
    }
    seedGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const crystalPos = [[-0.20, 0.26], [0.24, -0.18], [-0.08, -0.28]];
    for (let i = 0; i < crystalPos.length; i++) {
      const [cx, cz] = crystalPos[i];
      const crys = makeMesh(`reagent_crystal_${i + 1}`, crystalGeo, matGlow, false);
      crys.position.set(mortarOffsetX + cx * L.rInner, L.basinFloorY + 0.030 * S, cz * L.rInner);
      crys.rotation.set(0.35 * (i + 1), 0.9 * (i + 1), 0.25 * i);
      animGroup.add(crys);
    }
    crystalGeo.dispose();

    if (hasTrivetBase) {
      const scoopX = L.trivetW * 0.5 - 0.044 * S;
      const scoopZ = -L.trivetD * 0.24;
      const scoopHandleGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.072 * S, 0.0025 * S, 1, 2.4);
      const scoopHandle = markNamedPart(makeMesh('wooden_scoop_handle', scoopHandleGeo, matWood));
      scoopHandle.position.set(scoopX, L.mortarBaseY + 0.005 * S, scoopZ);
      scoopHandle.rotation.y = 0.26;
      animGroup.add(scoopHandle);
      scoopHandleGeo.dispose();

      const scoopBowlGeo = makeSmoothBlob(0.015 * S, {
        wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0,
        scaleX: 0.85, scaleY: 0.42, scaleZ: 1.25, seed: 5
      });
      const scoopBowl = makeMesh('wooden_scoop_bowl', scoopBowlGeo, matWood);
      scoopBowl.position.set(scoopX - 0.009 * S, L.mortarBaseY + 0.006 * S, scoopZ - 0.036 * S);
      scoopBowl.rotation.y = 0.26;
      animGroup.add(scoopBowl);
      scoopBowlGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [mortarOffsetX, L.basinFloorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [mortarOffsetX, L.rimTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [hasTrivetBase ? L.trivetW * 0.32 : L.rOuter * 1.35, L.mortarBaseY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(bowlMesh, {
    name: 'col_mortar_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pestleMesh, {
    name: 'col_pestle_shaft',
    type: 'capsule',
    parentNode: pestlePivot,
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