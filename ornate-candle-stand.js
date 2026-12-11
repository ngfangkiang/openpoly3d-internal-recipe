// Asset: ornate_candle_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Floor-standing stylized candelabra with modular branches, hurricane glass shades, and day/night flame glow.
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'ornate_candle_stand',
  name: 'Ornate Candle Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'customizable_colorway', 'modular_branches'],
  sceneTags: ['candle', 'candelabra', 'lamp', 'lighting', 'gothic', 'medieval', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above the central candle flame for magical aura or smoke VFX',
    slot_1: 'Side snuffer hook and lower pedestal anchor for small hanging charms or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'wrought_iron', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.52,
      min: 1.20,
      max: 1.85,
      step: 0.05
    },
    branchStyle: {
      type: 'select',
      group: 'structure',
      default: 'triple_candelabra',
      options: ['single_pillar', 'triple_candelabra', 'five_arm_crown']
    },
    hasGlassShades: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Candelabra',
      values: {
        colorway: 'antique_brass',
        accentColor: '',
        standHeight: 1.52,
        branchStyle: 'triple_candelabra',
        hasGlassShades: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Iron Pillar Stand',
      values: {
        colorway: 'wrought_iron',
        accentColor: '',
        standHeight: 1.20,
        branchStyle: 'single_pillar',
        hasGlassShades: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Five-Arm Cathedral Stand',
      values: {
        colorway: 'gilded_ivory',
        accentColor: '',
        standHeight: 1.85,
        branchStyle: 'five_arm_crown',
        hasGlassShades: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Nighttime Vigil Candelabra',
      values: {
        colorway: 'wrought_iron',
        accentColor: '#FF9E2C',
        standHeight: 1.60,
        branchStyle: 'triple_candelabra',
        hasGlassShades: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Arcane Five-Arm Open Crown',
      values: {
        colorway: 'gilded_ivory',
        accentColor: '#00E5FF',
        standHeight: 1.45,
        branchStyle: 'five_arm_crown',
        hasGlassShades: false,
        nightMode: true,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'wall_candle_sconce',
    'tabletop_brass_candlestick',
    'hanging_wrought_chandelier',
    'lantern_post_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'wrought_iron', 'gilded_ivory'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.20, 1.85, 1.52);
  const branchStyle = pick(options.branchStyle, ['single_pillar', 'triple_candelabra', 'five_arm_crown'], 'triple_candelabra');
  const hasGlassShades = options.hasGlassShades !== undefined ? Boolean(options.hasGlassShades) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, branchStyle, hasGlassShades, nightMode, scale: scaleVal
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
    antique_brass: {
      metal: '#B8893E',
      trim: '#DFB664',
      stone: '#3D3A38',
      wax: '#FFF4DC',
      waxGlow: '#FFE1A8',
      flame: '#FF9E2C',
      halo: '#FFC857',
      glass: '#E6F4FA'
    },
    wrought_iron: {
      metal: '#3A404A',
      trim: '#7C8594',
      stone: '#2B2F36',
      wax: '#F2E7D3',
      waxGlow: '#FFD699',
      flame: '#FF8A1E',
      halo: '#FFB84D',
      glass: '#D6E8F2'
    },
    gilded_ivory: {
      metal: '#D6AE5C',
      trim: '#F0CF7F',
      stone: '#6B6258',
      wax: '#FFF9EE',
      waxGlow: '#FFE8B8',
      flame: '#FFA834',
      halo: '#FFD875',
      glass: '#EEF7FC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const totalH = standHeight * S;
  const footH = 0.055 * S;
  const plinthH = 0.145 * S;
  const plinthY0 = footH * 0.65;
  const plinthTopY = plinthY0 + plinthH;
  const rPlinth = 0.22 * S;
  const rColBase = 0.052 * S;
  const rColNeck = 0.026 * S;
  const candleCenterH = 0.22 * S;
  const flameH = 0.078 * S;
  const colTopY = Math.max(plinthTopY + 0.52 * S, totalH - candleCenterH - flameH - 0.06 * S);
  const midKnopY = plinthTopY + (colTopY - plinthTopY) * 0.56;
  const branchHubY = colTopY - 0.16 * S;
  const rPanCenter = 0.088 * S;
  const rPanSide = 0.066 * S;
  const rCandleCenter = 0.036 * S;
  const rCandleSide = 0.025 * S;
  const candleSideH = 0.165 * S;
  const armReach = (branchStyle === 'five_arm_crown' ? 0.265 : 0.235) * S;
  const sideArmCount = branchStyle === 'five_arm_crown' ? 4 : (branchStyle === 'triple_candelabra' ? 2 : 0);

  const L = strictLayout({
    S, totalH, footH, plinthH, plinthY0, plinthTopY, rPlinth,
    rColBase, rColNeck, colTopY, midKnopY, branchHubY,
    rPanCenter, rPanSide, rCandleCenter, rCandleSide,
    candleCenterH, candleSideH, flameH, armReach, sideArmCount
  });

  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: colorway === 'wrought_iron' ? 0.34 : 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'none'
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.52,
    metalness: 0.0,
    aoMode: 'warm',
    emissive: pal.waxGlow,
    emissiveIntensity: nightMode ? 0.24 : 0.0,
    dayEmissive: pal.waxGlow,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.waxGlow,
    nightEmissiveIntensity: 0.24
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#26211E',
    roughness: 0.92,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_glass_shade', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF6D6',
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.25 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: haloHex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.42 : 0.22,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 5,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_stand_metal) {
      matByName.mat_stand_metal.color.set(p.metal);
      matByName.mat_stand_metal.roughness = applied.colorway === 'wrought_iron' ? 0.34 : 0.28;
    }
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_glass_shade) matByName.mat_glass_shade.color.set(p.glass);
    if (matByName.mat_candle_wax) {
      matByName.mat_candle_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax, p.waxGlow, 0.0);
      setNightEmissive(matByName.mat_candle_wax, p.waxGlow, 0.24);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_core, fHex, 2.25);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      matByName.mat_flame_halo.opacity = applied.nightMode ? 0.42 : 0.22;
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.35);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.55);
    }
  });

  const baseGroup = makeGroup('stand_base_group');
  const crownGroup = makeGroup('stand_crown_group');
  animGroup.add(baseGroup);
  animGroup.add(crownGroup);

  const rSegHi = lodSeg(22, 12);
  const rSegMid = lodSeg(16, 10);
  const rSegLo = lodSeg(12, 8);

  // 1. Tripod Feet & Stepped Pedestal Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthY0],
    [L.rPlinth * 0.96, L.plinthY0],
    [L.rPlinth, L.plinthY0 + L.plinthH * 0.16],
    [L.rPlinth * 0.90, L.plinthY0 + L.plinthH * 0.30],
    [L.rPlinth * 0.78, L.plinthY0 + L.plinthH * 0.42],
    [L.rPlinth * 0.68, L.plinthY0 + L.plinthH * 0.68],
    [L.rPlinth * 0.56, L.plinthY0 + L.plinthH * 0.84],
    [L.rPlinth * 0.42, L.plinthTopY],
    [0, L.plinthTopY]
  ], rSegHi));
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matMetal));
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneBandGeo = makeLatheProfile([
    [0, L.plinthY0 + L.plinthH * 0.32],
    [L.rPlinth * 0.84, L.plinthY0 + L.plinthH * 0.32],
    [L.rPlinth * 0.86, L.plinthY0 + L.plinthH * 0.56],
    [L.rPlinth * 0.76, L.plinthY0 + L.plinthH * 0.66],
    [0, L.plinthY0 + L.plinthH * 0.66]
  ], rSegHi);
  const stoneBandMesh = markNamedPart(makeMesh('stand_plinth_stone', stoneBandGeo, matStone));
  baseGroup.add(stoneBandMesh);
  stoneBandGeo.dispose();

  const pawGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.18, scaleY: 0.62, scaleZ: 1.38, seed: 11
  });
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rInner = L.rPlinth * 0.62;
    const rMid = L.rPlinth * 0.96;
    const rOuter = L.rPlinth * 1.12;

    const footPts = [
      [ca * rInner, L.plinthY0 + L.plinthH * 0.58, sa * rInner],
      [ca * (rInner + 0.045 * S), L.plinthY0 + L.plinthH * 0.54, sa * (rInner + 0.045 * S)],
      [ca * rMid, L.plinthY0 + L.plinthH * 0.24, sa * rMid],
      [ca * rOuter, L.footH * 0.52, sa * rOuter],
      [ca * (rOuter - 0.012 * S), L.footH * 0.34, sa * (rOuter - 0.012 * S)]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      footPts,
      [0.024 * S, 0.026 * S, 0.023 * S, 0.021 * S, 0.018 * S],
      14, 8, { profile: 'd_trim', aspect: 1.25 }
    ));
    const footMesh = makeMesh(`stand_tripod_foot_${i + 1}`, footGeo, matMetal);
    baseGroup.add(footMesh);
    footGeo.dispose();

    const pawMesh = makeMesh(`stand_tripod_paw_${i + 1}`, pawGeo, matTrim);
    pawMesh.position.set(ca * rOuter, L.footH * 0.42, sa * rOuter);
    pawMesh.rotation.y = -ang + Math.PI / 2;
    baseGroup.add(pawMesh);
  }
  pawGeo.dispose();

  // Plinth decorative brass rivets (6 around perimeter)
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const rRivetRing = L.rPlinth * 0.85;
    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.cos(a) * rRivetRing, L.plinthY0 + L.plinthH * 0.46, Math.sin(a) * rRivetRing);
    baseGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Front heraldic crest medallion & back floral boss (4-view polish)
  const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.014 * S, 2, 2.4));
  const frontCrestHost = markNamedPart(makeMesh('plinth_front_escutcheon', crestPlateGeo, matTrim));
  frontCrestHost.position.set(0, L.plinthY0 + L.plinthH * 0.50, L.rPlinth * 0.84);
  frontCrestHost.rotation.x = -0.18;
  baseGroup.add(frontCrestHost);

  const backBossMesh = makeMesh('plinth_back_boss', crestPlateGeo, matTrim);
  backBossMesh.position.set(0, L.plinthY0 + L.plinthH * 0.50, -L.rPlinth * 0.84);
  backBossMesh.rotation.x = 0.18;
  baseGroup.add(backBossMesh);
  crestPlateGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_stand_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DFB664';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE1A8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.66, h * 0.48, w * 0.5, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.34, h * 0.48, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.fillStyle = '#DFB664';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX', w * 0.5, h * 0.80, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('plinth_crest_decal', frontCrestHost, matCrestDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: baseGroup
  });

  // 2. Turned Baluster Column & Decorative Knops
  const colY0 = L.plinthTopY - 0.025 * S;
  const colSpan = L.colTopY - colY0;
  const columnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, colY0],
    [L.rColBase * 1.15, colY0],
    [L.rColBase * 1.25, colY0 + colSpan * 0.04],
    [L.rColBase * 0.92, colY0 + colSpan * 0.09],
    [L.rColBase * 1.18, colY0 + colSpan * 0.16],
    [L.rColNeck * 1.28, colY0 + colSpan * 0.28],
    [L.rColNeck * 1.05, colY0 + colSpan * 0.44],
    [L.rColBase * 1.22, colY0 + colSpan * 0.52],
    [L.rColBase * 1.38, colY0 + colSpan * 0.56],
    [L.rColBase * 1.18, colY0 + colSpan * 0.60],
    [L.rColNeck * 0.98, colY0 + colSpan * 0.67],
    [L.rColNeck * 0.92, colY0 + colSpan * 0.80],
    [L.rColBase * 1.12, colY0 + colSpan * 0.86],
    [L.rColNeck * 1.15, colY0 + colSpan * 0.93],
    [L.rColBase * 1.28, L.colTopY],
    [0, L.colTopY]
  ], rSegHi));
  const columnMesh = markNamedPart(makeMesh('stand_column', columnGeo, matMetal));
  baseGroup.add(columnMesh);
  columnGeo.dispose();

  // Accent brass collars along the column
  const collarYList = [
    colY0 + colSpan * 0.05,
    L.midKnopY,
    L.branchHubY
  ];
  for (const [idx, cy] of collarYList.entries()) {
    const rRing = idx === 1 ? L.rColBase * 1.44 : L.rColBase * 1.24;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, rSegMid);
    const ringMesh = makeMesh(`stand_column_collar_${idx + 1}`, ringGeo, matTrim);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0, cy, 0);
    baseGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // 3. Asymmetric Artisan Detail: Hanging Brass Candle Snuffer on +X Mid-Knop
  const hookPts = [
    [L.rColBase * 1.22, L.midKnopY, 0],
    [L.rColBase * 1.85, L.midKnopY + 0.018 * S, 0],
    [L.rColBase * 2.15, L.midKnopY - 0.010 * S, 0],
    [L.rColBase * 2.02, L.midKnopY - 0.028 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.008 * S, 10, 6);
  const snufferHook = markNamedPart(makeMesh('snuffer_hook', hookGeo, matTrim));
  baseGroup.add(snufferHook);
  hookGeo.dispose();

  const snufferTopX = L.rColBase * 2.06;
  const snufferTopY = L.midKnopY - 0.018 * S;
  const snufferBellY = snufferTopY - 0.14 * S;
  makeStrutBetween(
    'snuffer_chain',
    [snufferTopX, snufferTopY, 0],
    [snufferTopX + 0.006 * S, snufferBellY + 0.042 * S, 0],
    [0.005 * S, 0.005 * S],
    matTrim,
    { embed: 0.010 * S, radialSeg: 6, parent: baseGroup }
  );

  const snufferBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.048 * S],
    [0.010 * S, 0.046 * S],
    [0.016 * S, 0.032 * S],
    [0.028 * S, 0.006 * S],
    [0.032 * S, 0.0],
    [0.026 * S, 0.0],
    [0.013 * S, 0.030 * S],
    [0, 0.034 * S]
  ], rSegLo));
  const snufferBell = markNamedPart(makeMesh('snuffer_bell', snufferBellGeo, matMetal));
  snufferBell.position.set(snufferTopX + 0.006 * S, snufferBellY, 0);
  snufferBell.rotation.z = -0.08;
  baseGroup.add(snufferBell);
  snufferBellGeo.dispose();

  // Helper to assemble a complete candle station (bobeche pan, wax candle, drips, wick, flame, optional hurricane glass shade)
  const buildCandleStation = (tag, cx, cy, cz, rPan, rCandle, cHeight, isCenter) => {
    const panH = 0.044 * S;
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [rPan * 0.42, -0.012 * S],
      [rPan * 0.56, 0.004 * S],
      [rPan * 0.94, panH * 0.55],
      [rPan, panH * 0.85],
      [rPan * 0.92, panH],
      [rPan * 0.82, panH * 0.72],
      [rCandle * 1.18, panH * 0.34],
      [0, panH * 0.34]
    ], rSegMid));
    const panMesh = markNamedPart(makeMesh(`candle_pan_${tag}`, panGeo, matMetal));
    panMesh.position.set(cx, cy, cz);
    crownGroup.add(panMesh);
    panGeo.dispose();

    const lipRingGeo = new THREE.TorusGeometry(rPan * 0.95, 0.0075 * S, 6, rSegMid);
    const lipRing = makeMesh(`candle_pan_rim_${tag}`, lipRingGeo, matTrim);
    lipRing.rotation.x = Math.PI / 2;
    lipRing.position.set(cx, cy + panH * 0.88, cz);
    crownGroup.add(lipRing);
    lipRingGeo.dispose();

    // Wax pillar with sculpted slightly concave melted top
    const cY0 = cy + panH * 0.22;
    const candleGeo = makeLatheProfile([
      [0, 0],
      [rCandle * 1.04, 0],
      [rCandle * 1.02, cHeight * 0.15],
      [rCandle * 0.98, cHeight * 0.65],
      [rCandle * 1.03, cHeight * 0.92],
      [rCandle * 0.94, cHeight],
      [rCandle * 0.55, cHeight - 0.012 * S],
      [0, cHeight - 0.016 * S]
    ], rSegMid);
    const candleMesh = markNamedPart(makeMesh(`candle_wax_${tag}`, candleGeo, matWax));
    candleMesh.position.set(cx, cY0, cz);
    const tiltX = isCenter ? 0.0 : (rand() - 0.5) * 0.04;
    const tiltZ = isCenter ? 0.0 : (rand() - 0.5) * 0.04;
    candleMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
    crownGroup.add(candleMesh);
    candleGeo.dispose();

    // Organic wax drips running down the candle body
    const dripCount = isCenter ? 3 : 2;
    for (let d = 0; d < dripCount; d++) {
      const da = (d * Math.PI * 2) / dripCount + (isCenter ? 0.4 : 1.1);
      const dripLen = cHeight * (0.28 + rand() * 0.30);
      const rDrip = rCandle * 0.98;
      const dx = Math.cos(da) * rDrip;
      const dz = Math.sin(da) * rDrip;
      const dripPts = [
        [cx + dx * 0.92, cY0 + cHeight - 0.008 * S, cz + dz * 0.92],
        [cx + dx * 1.04, cY0 + cHeight - dripLen * 0.45, cz + dz * 1.04],
        [cx + dx * 1.06, cY0 + cHeight - dripLen, cz + dz * 1.06]
      ];
      const dripGeo = makeTaperedTube(dripPts, [0.006 * S, 0.005 * S, 0.008 * S], 8, 6);
      const dripMesh = makeMesh(`candle_drip_${tag}_${d + 1}`, dripGeo, matWax);
      crownGroup.add(dripMesh);
      dripGeo.dispose();
    }

    // Wick & stylized two-shell teardrop flame
    const wickBaseY = cY0 + cHeight - 0.018 * S;
    const wickH = 0.026 * S;
    const wickGeo = new THREE.CylinderGeometry(0.003 * S, 0.0038 * S, wickH, 6);
    const wickMesh = makeMesh(`candle_wick_${tag}`, wickGeo, matWick, false);
    wickMesh.position.set(cx, wickBaseY + wickH * 0.5, cz);
    crownGroup.add(wickMesh);
    wickGeo.dispose();

    const fScale = isCenter ? 1.0 : 0.84;
    const fH = L.flameH * fScale;
    const rFlame = 0.017 * S * fScale;
    const flameY0 = wickBaseY + wickH - 0.006 * S;

    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [rFlame * 0.72, fH * 0.16],
      [rFlame, fH * 0.38],
      [rFlame * 0.62, fH * 0.72],
      [rFlame * 0.20, fH * 0.92],
      [0, fH]
    ], rSegLo);
    const flameCore = markNamedPart(makeMesh(`candle_flame_${tag}`, flameCoreGeo, matFlameCore, false));
    flameCore.position.set(cx, flameY0, cz);
    crownGroup.add(flameCore);
    flameCoreGeo.dispose();

    const rHalo = rFlame * 1.55;
    const fHaloH = fH * 1.24;
    const flameHaloGeo = makeLatheProfile([
      [0, -0.004 * S],
      [rHalo * 0.78, fHaloH * 0.18],
      [rHalo, fHaloH * 0.42],
      [rHalo * 0.58, fHaloH * 0.76],
      [rHalo * 0.16, fHaloH * 0.94],
      [0, fHaloH]
    ], rSegLo);
    const flameHalo = makeMesh(`candle_flame_halo_${tag}`, flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(cx, flameY0, cz);
    crownGroup.add(flameHalo);
    flameHaloGeo.dispose();

    // Optional thin-walled watertight hurricane glass shade + brass gallery ring
    if (hasGlassShades) {
      const shadeY0 = cy + panH * 0.52;
      const shadeH = cHeight + fH * 1.45;
      const rBot = rPan * 0.78;
      const rBelly = rPan * 0.92;
      const rTop = rPan * 0.84;
      const wall = 0.005 * S;
      const shadeGeo = makeLatheProfile([
        [rBot, 0],
        [rBelly, shadeH * 0.48],
        [rTop, shadeH],
        [rTop - wall, shadeH],
        [rBelly - wall, shadeH * 0.48],
        [rBot - wall, 0],
        [rBot, 0]
      ], rSegMid);
      const shadeMesh = markNamedPart(makeMesh(`candle_glass_shade_${tag}`, shadeGeo, matGlass, false));
      shadeMesh.position.set(cx, shadeY0, cz);
      crownGroup.add(shadeMesh);
      shadeGeo.dispose();

      const galleryGeo = new THREE.TorusGeometry(rTop, 0.0055 * S, 6, rSegMid);
      const galleryMesh = makeMesh(`candle_shade_rim_${tag}`, galleryGeo, matTrim);
      galleryMesh.rotation.x = Math.PI / 2;
      galleryMesh.position.set(cx, shadeY0 + shadeH, cz);
      crownGroup.add(galleryMesh);
      galleryGeo.dispose();
    }

    return flameY0 + fH;
  };

  // 4. Central Crown Candle Station
  const centerFlameTopY = buildCandleStation(
    'center',
    0,
    L.colTopY - 0.006 * S,
    0,
    L.rPanCenter,
    L.rCandleCenter,
    L.candleCenterH,
    true
  );

  // 5. Modular Scrolled Candelabra Branch Arms (triple_candelabra = 2 side arms, five_arm_crown = 4 radial arms)
  if (L.sideArmCount > 0) {
    const armAngles = L.sideArmCount === 2
      ? [0, Math.PI]
      : [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];

    for (const [aIdx, ang] of armAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const armEndY = L.colTopY - 0.048 * S;
      const armPts = [
        [ca * L.rColNeck * 0.65, L.branchHubY, sa * L.rColNeck * 0.65],
        [ca * (L.armReach * 0.42), L.branchHubY - 0.042 * S, sa * (L.armReach * 0.42)],
        [ca * (L.armReach * 0.78), L.branchHubY + 0.015 * S, sa * (L.armReach * 0.78)],
        [ca * L.armReach, armEndY - 0.024 * S, sa * L.armReach],
        [ca * L.armReach, armEndY, sa * L.armReach]
      ];
      const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        armPts,
        [0.017 * S, 0.015 * S, 0.013 * S, 0.012 * S, 0.014 * S],
        16, 8, { profile: 'd_trim', aspect: 1.25 }
      ));
      const armMesh = markNamedPart(makeMesh(`candelabra_arm_${aIdx + 1}`, armGeo, matMetal));
      crownGroup.add(armMesh);
      armGeo.dispose();

      // Decorative inner scroll volute brace under each arm
      const scrollPts = [
        [ca * (L.rColNeck * 0.85), L.branchHubY - 0.088 * S, sa * (L.rColNeck * 0.85)],
        [ca * (L.armReach * 0.36), L.branchHubY - 0.078 * S, sa * (L.armReach * 0.36)],
        [ca * (L.armReach * 0.58), L.branchHubY - 0.025 * S, sa * (L.armReach * 0.58)]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 6);
      const scrollMesh = makeMesh(`candelabra_scroll_${aIdx + 1}`, scrollGeo, matTrim);
      crownGroup.add(scrollMesh);
      scrollGeo.dispose();

      buildCandleStation(
        `arm_${aIdx + 1}`,
        ca * L.armReach,
        armEndY - 0.004 * S,
        sa * L.armReach,
        L.rPanSide,
        L.rCandleSide,
        L.candleSideH,
        false
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, centerFlameTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [snufferTopX, snufferTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crownGroup, {
    name: 'col_stand_crown',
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