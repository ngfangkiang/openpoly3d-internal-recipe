// Asset: stone_hearth_mantle | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stone_hearth_mantle',
  name: 'Stone Hearth Mantle',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_firescreen', 'surface_placement', 'light_source'],
  sceneTags: ['hearth', 'fireplace', 'mantle', 'stone', 'interior', 'cozy', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the timber mantle shelf for clocks, framed art, or candles',
    interior_socket: 'Center of the recessed firebox grate for flame VFX or cauldron props',
    top_stack: 'Top crown of the chimney hood or mantle for flue extensions or decor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_limestone',
      options: ['cottage_limestone', 'manor_granite', 'alpine_slate']
    },
    mantleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.30,
      max: 2.00,
      step: 0.10
    },
    hasChimneyHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMantleDecor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cottage Limestone Hearth',
      values: { colorway: 'cottage_limestone', mantleWidth: 1.60, hasChimneyHood: true, hasMantleDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Fireplace',
      values: { colorway: 'alpine_slate', mantleWidth: 1.30, hasChimneyHood: false, hasMantleDecor: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Manor Hearth',
      values: { colorway: 'manor_granite', mantleWidth: 2.00, hasChimneyHood: true, hasMantleDecor: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Fireside Evening',
      values: { colorway: 'cottage_limestone', mantleWidth: 1.70, hasChimneyHood: true, hasMantleDecor: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Shelf Manor Mantle',
      values: { colorway: 'manor_granite', mantleWidth: 1.50, hasChimneyHood: false, hasMantleDecor: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tufted_fireside_armchair',
    'woven_hearth_rug',
    'stacked_firewood_rack',
    'brass_mantle_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_limestone', 'manor_granite', 'alpine_slate'], 'cottage_limestone');
  const mantleWidth = clamp(options.mantleWidth, 1.30, 2.00, 1.60);
  const hasChimneyHood = options.hasChimneyHood !== undefined ? Boolean(options.hasChimneyHood) : true;
  const hasMantleDecor = options.hasMantleDecor !== undefined ? Boolean(options.hasMantleDecor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, mantleWidth, hasChimneyHood, hasMantleDecor, openAmount, nightMode, scale: scaleVal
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
    cottage_limestone: {
      stone: '#B9B0A2', stoneDark: '#7C756A', wood: '#8C5B34', bark: '#5B3D26',
      iron: '#363C45', brass: '#D4A24C', ceramic: '#4E7A72', bookA: '#A83A3A', bookB: '#365E8A',
      ember: '#FF7A24', flame: '#FFB338'
    },
    manor_granite: {
      stone: '#8B9098', stoneDark: '#565C66', wood: '#694124', bark: '#4A311E',
      iron: '#2E333B', brass: '#DFB15B', ceramic: '#8B3E46', bookA: '#3B6A4C', bookB: '#7A4C2C',
      ember: '#FF6B1A', flame: '#FFA92E'
    },
    alpine_slate: {
      stone: '#6B7480', stoneDark: '#434A54', wood: '#9E6E42', bark: '#523824',
      iron: '#282D34', brass: '#C89B4B', ceramic: '#D8C7A8', bookA: '#2F5D8C', bookB: '#B24C3D',
      ember: '#FF8429', flame: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_limestone;
  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const plinthH = 0.11 * S;
  const plinthW = (mantleWidth + 0.16) * S;
  const plinthD = 0.78 * S;
  const surroundW = (mantleWidth - 0.10) * S;
  const surroundH = 1.12 * S;
  const surroundD = 0.56 * S;
  const surroundZ = -0.07 * S;
  const jambBorder = 0.16 * S;
  const recessD = 0.34 * S;
  const surroundTopY = plinthH + surroundH - 0.010 * S;
  const shelfW = mantleWidth * S;
  const shelfH = 0.11 * S;
  const shelfD = 0.64 * S;
  const mantleTopY = surroundTopY + shelfH - 0.008 * S;
  const cavityW = surroundW - jambBorder * 2;
  const cavityH = surroundH - jambBorder * 2;
  const cavityHalfW = cavityW * 0.5;
  const cavityFloorY = plinthH - 0.010 * S + jambBorder;
  const cavityCenterY = cavityFloorY + cavityH * 0.5;
  const cavityFrontZ = surroundZ + surroundD * 0.5;
  const cavityCenterZ = cavityFrontZ - recessD * 0.5;
  const hoodH = 0.76 * S;
  const hoodW = surroundW * 0.84;
  const hoodD = surroundD * 0.84;
  const chimneyTopY = mantleTopY + hoodH + 0.055 * S;
  const doorW = cavityHalfW - 0.010 * S;
  const doorH = cavityH - 0.024 * S;
  const crestDia = 0.24 * S;

  const L = strictLayout({
    S, smooth, plinthH, plinthW, plinthD,
    surroundW, surroundH, surroundD, surroundZ, jambBorder, recessD, surroundTopY,
    shelfW, shelfH, shelfD, mantleTopY,
    cavityW, cavityH, cavityHalfW, cavityFloorY, cavityCenterY, cavityFrontZ, cavityCenterZ,
    hoodH, hoodW, hoodD, chimneyTopY, doorW, doorH, crestDia,
    hasChimneyHood, hasMantleDecor
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_hearth_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matBark = makeMat('mat_hearth_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.01, microKind: 'bark'
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_hearth_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.38, metalness: 0.06
  });
  const matBookA = makeMat('mat_hearth_book_a', 'cloth_accent', {
    color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBookB = makeMat('mat_hearth_book_b', 'cloth_accent', {
    color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_hearth_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.42, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45
  });
  const matFlame = makeMat('mat_hearth_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.02,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.65 : 0.34,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.34,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cottage_limestone;
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_stone_dark) matByName.mat_hearth_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_hearth_bark) matByName.mat_hearth_bark.color.set(p.bark);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
    if (matByName.mat_hearth_ceramic) matByName.mat_hearth_ceramic.color.set(p.ceramic);
    if (matByName.mat_hearth_book_a) matByName.mat_hearth_book_a.color.set(p.bookA);
    if (matByName.mat_hearth_book_b) matByName.mat_hearth_book_b.color.set(p.bookB);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_hearth_ember, p.ember, 0.26);
      setNightEmissive(matByName.mat_hearth_ember, p.ember, 1.45);
    }
    if (matByName.mat_hearth_flame) {
      matByName.mat_hearth_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_hearth_flame, p.flame, 0.34);
      setNightEmissive(matByName.mat_hearth_flame, p.flame, 1.65);
    }
  });

  // 1. Primary Massing: Stepped Hearth Plinth & Recessed Stone Surround
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0.02 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.08 * S, 0.024 * S, L.plinthD - 0.08 * S, 0.008 * S, 1, 2.5));
  const curbMesh = makeMesh('hearth_plinth_cap', curbGeo, matStone);
  curbMesh.position.set(0, L.plinthH + 0.004 * S, 0.02 * S);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const surroundGeo = makeRecessedPanel(L.surroundW, L.surroundH, L.surroundD, L.jambBorder, L.recessD, 0.018 * S, { upAxis: '+z' });
  const surroundMesh = markNamedPart(makeMesh('hearth_surround', surroundGeo, matStone));
  surroundMesh.position.set(0, L.plinthH - 0.010 * S + L.surroundH * 0.5, L.surroundZ);
  animGroup.add(surroundMesh);
  surroundGeo.dispose();

  // Rear masonry ash-cleanout panel for back_34 architectural polish
  const rearPanelGeo = makeRecessedPanel(L.surroundW * 0.62, L.surroundH * 0.58, 0.045 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('hearth_rear_cleanout_panel', rearPanelGeo, matStoneDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.plinthH + L.surroundH * 0.44, L.surroundZ - L.surroundD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const cleanoutLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const cleanoutLatch = makeMesh('hearth_rear_latch', cleanoutLatchGeo, matIron);
  cleanoutLatch.position.set(0, L.plinthH + L.surroundH * 0.44, L.surroundZ - L.surroundD * 0.5 - 0.024 * S);
  animGroup.add(cleanoutLatch);
  cleanoutLatchGeo.dispose();

  // Dressed Stone Quoins on Left & Right Jambs + Keystone Arch Accent
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (let qi = 0; qi < 5; qi++) {
      const isWide = qi % 2 === 0;
      const qW = (isWide ? 0.175 : 0.140) * S;
      const qH = 0.165 * S;
      const qD = (isWide ? 0.18 : 0.14) * S;
      const qGeo = bakeConvexEdgeHighlight(makeRoundedBox(qW, qH, qD, 0.014 * S, 1, 2.45));
      const qMesh = makeMesh(`hearth_quoin_${tag}_${qi + 1}`, qGeo, qi % 2 === 0 ? matStone : matStoneDark);
      const qY = L.plinthH + 0.11 * S + qi * 0.195 * S;
      const qX = sgn * (L.surroundW * 0.5 - qW * 0.5 + 0.016 * S);
      qMesh.position.set(qX, qY, L.cavityFrontZ - qD * 0.5 + 0.016 * S);
      qMesh.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.025);
      animGroup.add(qMesh);
      qGeo.dispose();
    }
  }

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.082 * S], [0.085 * S, 0.082 * S], [0.056 * S, -0.072 * S], [-0.056 * S, -0.072 * S]],
    0.048 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const keystone = markNamedPart(makeMesh('hearth_lintel_keystone', keystoneGeo, matStoneDark));
  keystone.position.set(0, L.surroundTopY - 0.085 * S, L.cavityFrontZ + 0.012 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  // 2. Timber Mantle Shelf & Sculpted Corbels
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.020 * S, 2, 2.35));
  const shelfMesh = markNamedPart(makeMesh('mantle_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.surroundTopY + L.shelfH * 0.5 - 0.008 * S, L.surroundZ + 0.045 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.07 * S, 0.038 * S, L.shelfD - 0.06 * S, 0.010 * S, 1, 2.5));
  const crownMesh = makeMesh('mantle_under_molding', crownGeo, matWood);
  crownMesh.position.set(0, L.surroundTopY - 0.022 * S, L.surroundZ + 0.032 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corbelPts = [
    [-0.02 * S, 0.12 * S], [0.11 * S, 0.12 * S], [0.10 * S, 0.04 * S],
    [0.05 * S, -0.04 * S], [0.02 * S, -0.12 * S], [-0.02 * S, -0.12 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const corbel = markNamedPart(makeMesh(`mantle_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWood));
    corbel.position.set(sgn * (L.surroundW * 0.5 - 0.11 * S), L.surroundTopY - 0.125 * S, L.cavityFrontZ - 0.012 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 3. Optional Tapered Chimney Hood (Structure Knob)
  let crestHost = surroundMesh;
  let chimneyMesh = null;
  if (L.hasChimneyHood) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.024 * S, {
      segments: 2, smoothness: L.smooth, taper: 0.78, taperAnchor: 'bottom'
    }));
    chimneyMesh = markNamedPart(makeMesh('chimney_breast', hoodGeo, matStone));
    chimneyMesh.position.set(0, L.mantleTopY + L.hoodH * 0.5 - 0.012 * S, L.surroundZ - 0.02 * S);
    animGroup.add(chimneyMesh);
    hoodGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.84, 0.068 * S, L.hoodD * 0.84, 0.016 * S, 2, 2.45));
    const capMesh = markNamedPart(makeMesh('chimney_crown_cap', capGeo, matStoneDark));
    capMesh.position.set(0, L.mantleTopY + L.hoodH + 0.020 * S, L.surroundZ - 0.02 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    const flueGeo = makeLatheProfile([
      [0, 0], [0.14 * S, 0], [0.14 * S, 0.036 * S], [0.11 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    const flueCollar = makeMesh('chimney_flue_collar', flueGeo, matIron);
    flueCollar.position.set(0, L.chimneyTopY - 0.008 * S, L.surroundZ - 0.02 * S);
    animGroup.add(flueCollar);
    flueGeo.dispose();

    // Rear stone flue rib for back_34 depth
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.34, L.hoodH * 0.72, 0.048 * S, 0.010 * S, 1, 2.5));
    const rearRib = makeMesh('chimney_rear_rib', rearRibGeo, matStoneDark);
    rearRib.position.set(0, L.mantleTopY + L.hoodH * 0.48, L.surroundZ - 0.02 * S - L.hoodD * 0.44);
    animGroup.add(rearRib);
    rearRibGeo.dispose();

    crestHost = chimneyMesh;
  }

  // Heraldic Crest Medallion mounted via mountOnBounds + mountSurfaceDecal
  const crestDiscGeo = makeLatheProfile([
    [0, 0], [L.crestDia * 0.5, 0], [L.crestDia * 0.5, 0.024 * S], [L.crestDia * 0.44, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const crestDisc = markNamedPart(makeMesh('hearth_crest_medallion', crestDiscGeo, matBrass));
  crestDisc.rotation.x = Math.PI * 0.5;
  if (L.hasChimneyHood) {
    crestDisc.position.set(0, L.mantleTopY + L.hoodH * 0.46, L.surroundZ - 0.02 * S + L.hoodD * 0.445);
    animGroup.add(crestDisc);
  } else {
    mountOnBounds(crestDisc, keystone, '+z', 0.004 * S, [0, 0, 0], animGroup);
  }
  crestDiscGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_hearth_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8A838';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.48, w * 0.5, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.48, w * 0.5, h * 0.20);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEARTH', w * 0.5, h * 0.88, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('hearth_crest_decal', crestDisc, matCrestDecal, [L.crestDia * 0.84, L.crestDia * 0.84], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Firebox Interior: Cast-Iron Andirons, Grate, Charred Logs & Glowing Fire Core
  const grateW = L.cavityW * 0.72;
  const grateD = L.recessD * 0.64;
  const grateY = L.cavityFloorY + 0.055 * S;
  const andironGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.022 * S, 0.05 * S], [0.016 * S, 0.14 * S],
    [0.030 * S, 0.18 * S], [0.012 * S, 0.22 * S], [0, 0.23 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const ax = sgn * (grateW * 0.44);
    const andiron = markNamedPart(makeMesh(`hearth_andiron_${sgn > 0 ? 'l' : 'r'}`, andironGeo, matIron));
    andiron.position.set(ax, L.cavityFloorY - 0.008 * S, L.cavityCenterZ + grateD * 0.40);
    animGroup.add(andiron);
    makeStrutBetween(`hearth_grate_rail_${sgn > 0 ? 'l' : 'r'}`,
      [ax, grateY, L.cavityCenterZ + grateD * 0.40],
      [ax, grateY, L.cavityCenterZ - grateD * 0.42],
      0.012 * S, matIron, { parent: animGroup, embed: 0.010 * S }
    );
  }
  andironGeo.dispose();

  for (let bi = 0; bi < 4; bi++) {
    const bz = L.cavityCenterZ - grateD * 0.36 + bi * (grateD * 0.24);
    makeStrutBetween(`hearth_grate_bar_${bi + 1}`,
      [-grateW * 0.48, grateY + 0.008 * S, bz],
      [grateW * 0.48, grateY + 0.008 * S, bz],
      0.009 * S, matIron, { parent: animGroup, embed: 0.008 * S }
    );
  }

  // Stacked Firewood Logs (Analytical Pyramid)
  const rLog = 0.044 * S;
  const logHalfLen = grateW * 0.42;
  const logSpecs = [
    { name: 'fire_log_1', y: grateY + rLog + 0.004 * S, z: L.cavityCenterZ + 0.045 * S, yaw: 0.08, roll: 0.02 },
    { name: 'fire_log_2', y: grateY + rLog + 0.004 * S, z: L.cavityCenterZ - 0.045 * S, yaw: -0.07, roll: -0.02 },
    { name: 'fire_log_3', y: grateY + rLog * 2.55, z: L.cavityCenterZ, yaw: 0.14, roll: 0.05 }
  ];
  for (const ls of logSpecs) {
    const logGeo = makeTaperedTube(
      [[-logHalfLen, 0, 0], [0, 0.006 * S, 0.005 * S], [logHalfLen, 0, 0]],
      [rLog * 0.96, rLog * 1.05, rLog * 0.90],
      10, 9
    );
    const logMesh = markNamedPart(makeMesh(ls.name, logGeo, matBark));
    logMesh.position.set(0, ls.y, ls.z);
    logMesh.rotation.set(0, ls.yaw, ls.roll);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = makeSmoothBlob(grateW * 0.28, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.85, seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, grateY + 0.028 * S, L.cavityCenterZ);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Sculpted Stylized Flame Tongues (Localized Emissive Core)
  const flameSpecs = [
    { name: 'hearth_flame_center', x: 0, y: grateY + 0.16 * S, z: L.cavityCenterZ, r: 0.068 * S, sy: 1.95, rotZ: 0.04 },
    { name: 'hearth_flame_l', x: 0.095 * S, y: grateY + 0.13 * S, z: L.cavityCenterZ + 0.015 * S, r: 0.048 * S, sy: 1.75, rotZ: -0.18 },
    { name: 'hearth_flame_r', x: -0.090 * S, y: grateY + 0.125 * S, z: L.cavityCenterZ - 0.010 * S, r: 0.046 * S, sy: 1.65, rotZ: 0.16 }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeFaceted(makeLatheProfile([
      [0, 0], [fs.r * 0.72, fs.r * 0.32], [fs.r * 0.92, fs.r * 0.85],
      [fs.r * 0.55, fs.r * 1.55], [fs.r * 0.18, fs.r * 2.15], [0, fs.r * 2.45]
    ], 8, [1, fs.sy * 0.58, 0.85]));
    const fMesh = makeMesh(fs.name, fGeo, matFlame, false);
    fMesh.position.set(fs.x, fs.y, fs.z);
    fMesh.rotation.z = fs.rotZ;
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // 5. Articulated Twin Wrought-Iron Fire Screen Doors (Zeroed Rest Pose)
  const maxDoorRad = 1.65;
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * L.cavityHalfW;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.cavityCenterY, L.cavityFrontZ + 0.014 * S], {
      role: 'firescreen_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 110] } : { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * openAmount * maxDoorRad, 0]
    });

    const dir = -sgn;
    const frameThick = 0.022 * S;
    const frameDepth = 0.020 * S;
    const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.doorH, frameDepth, 0.005 * S, 1, 2.6));
    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - frameThick, frameThick, frameDepth - 0.004 * S, 0.004 * S, 1, 2.6));

    const outerRail = makeMesh(`screen_${tag}_outer_rail`, vRailGeo, matIron);
    outerRail.position.set(dir * frameThick * 0.5, 0, 0);
    const innerRail = makeMesh(`screen_${tag}_inner_rail`, vRailGeo, matIron);
    innerRail.position.set(dir * (L.doorW - frameThick * 0.5), 0, 0);
    const topRail = makeMesh(`screen_${tag}_top_rail`, hRailGeo, matIron);
    topRail.position.set(dir * L.doorW * 0.5, L.doorH * 0.5 - frameThick * 0.5, 0);
    const botRail = makeMesh(`screen_${tag}_bot_rail`, hRailGeo, matIron);
    botRail.position.set(dir * L.doorW * 0.5, -L.doorH * 0.5 + frameThick * 0.5, 0);
    doorOffset.add(outerRail, innerRail, topRail, botRail);
    vRailGeo.dispose();
    hRailGeo.dispose();

    const barCount = Math.max(3, Math.round(L.doorW / (0.11 * S)));
    for (let bi = 1; bi < barCount; bi++) {
      const bx = dir * (bi * (L.doorW / barCount));
      makeStrutBetween(`screen_${tag}_bar_${bi}`,
        [bx, -L.doorH * 0.5 + frameThick * 0.7, 0],
        [bx, L.doorH * 0.5 - frameThick * 0.7, 0],
        0.0055 * S, matIron, { parent: doorOffset, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const handleGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 12);
    const handle = makeMesh(`screen_${tag}_handle`, handleGeo, matBrass);
    handle.position.set(dir * (L.doorW - 0.042 * S), 0.02 * S, 0.016 * S);
    doorOffset.add(handle);
    handleGeo.dispose();

    const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 8);
    for (const ky of [-L.doorH * 0.32, L.doorH * 0.32]) {
      const knuckle = makeMesh(`screen_${tag}_hinge_${ky > 0 ? 'top' : 'bot'}`, knuckleGeo, matBrass);
      knuckle.position.set(hingeX + sgn * 0.004 * S, L.cavityCenterY + ky, L.cavityFrontZ + 0.004 * S);
      animGroup.add(knuckle);
    }
    knuckleGeo.dispose();
  }

  // 6. Optional Asymmetric Mantle Decor & Fireside Tool Stand (Structure Knob)
  if (L.hasMantleDecor) {
    // Left (+X): Brass Candle Lantern + Tilted Hardcover Books
    const lanX = L.shelfW * 0.34;
    const lanZ = L.surroundZ + 0.06 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.026 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('mantle_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, L.mantleTopY - 0.004 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.145 * S, 10);
    const lanGlass = makeMesh('mantle_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, L.mantleTopY + 0.104 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.054 * S, 0.024 * S], [0.022 * S, 0.056 * S], [0, 0.064 * S]
    ], 12);
    const lanCap = makeMesh('mantle_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, L.mantleTopY + 0.172 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const candleFlameGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const candleFlame = makeMesh('mantle_lantern_flame', candleFlameGeo, matFlame, false);
    candleFlame.scale.set(0.85, 1.45, 0.85);
    candleFlame.position.set(lanX, L.mantleTopY + 0.102 * S, lanZ);
    animGroup.add(candleFlame);
    candleFlameGeo.dispose();

    const bookAGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.13 * S, 0.006 * S, 1, 2.6));
    const bookA = makeMesh('mantle_book_bottom', bookAGeo, matBookA);
    bookA.position.set(lanX - 0.19 * S, L.mantleTopY + 0.016 * S, lanZ - 0.01 * S);
    bookA.rotation.y = 0.09;
    const bookBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.115 * S, 0.006 * S, 1, 2.6));
    const bookB = makeMesh('mantle_book_top', bookBGeo, matBookB);
    bookB.position.set(lanX - 0.185 * S, L.mantleTopY + 0.048 * S, lanZ - 0.012 * S);
    bookB.rotation.y = -0.14;
    animGroup.add(bookA, bookB);
    bookAGeo.dispose();
    bookBGeo.dispose();

    // Right (-X): Ceramic Stoneware Vase + Fireside Iron Tool Stand on Plinth
    const vaseX = -L.shelfW * 0.34;
    const vaseZ = L.surroundZ + 0.05 * S;
    const vaseGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.082 * S, 0.08 * S], [0.072 * S, 0.16 * S],
      [0.036 * S, 0.22 * S], [0.046 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    const vase = markNamedPart(makeMesh('mantle_ceramic_vase', vaseGeo, matCeramic));
    vase.position.set(vaseX, L.mantleTopY - 0.004 * S, vaseZ);
    animGroup.add(vase);
    vaseGeo.dispose();

    const standX = -(L.surroundW * 0.5 - 0.04 * S);
    const standZ = L.cavityFrontZ + 0.10 * S;
    const standBaseGeo = makeLatheProfile([
      [0, 0], [0.078 * S, 0], [0.070 * S, 0.022 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const standBase = markNamedPart(makeMesh('hearth_tool_stand_base', standBaseGeo, matIron));
    standBase.position.set(standX, L.plinthH + 0.012 * S, standZ);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    makeStrutBetween('hearth_tool_stand_post',
      [standX, L.plinthH + 0.03 * S, standZ],
      [standX, L.plinthH + 0.56 * S, standZ],
      0.010 * S, matIron, { parent: animGroup, embed: 0.010 * S }
    );
    makeStrutBetween('hearth_tool_poker',
      [standX - 0.028 * S, L.plinthH + 0.04 * S, standZ + 0.014 * S],
      [standX - 0.022 * S, L.plinthH + 0.52 * S, standZ + 0.010 * S],
      0.007 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
    );
    const finialGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12);
    const standFinial = makeMesh('hearth_tool_stand_finial', finialGeo, matBrass);
    standFinial.position.set(standX, L.plinthH + 0.58 * S, standZ);
    animGroup.add(standFinial);
    finialGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.mantleTopY, L.surroundZ + 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, L.cavityCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasChimneyHood ? L.chimneyTopY : L.mantleTopY, L.surroundZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_exhaust']
  });

  addAutoCollider([plinthMesh, surroundMesh, shelfMesh], {
    name: 'col_hearth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (chimneyMesh) {
    addAutoCollider(chimneyMesh, {
      name: 'col_chimney_hood',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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