// Asset: giant_wax_candle | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center
// Sculpted giant pillar candle on forged drip saucer with organic wax drips, wax seal & glowing volumetric flame.

export const meta = {
  id: 'giant_wax_candle',
  name: 'Giant Wax Candle',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['candle', 'wax', 'lamp', 'lighting', 'dungeon', 'cathedral', 'ritual', 'prop', 'flame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_tip: 'Apex of the main wick flame for attaching fire embers, smoke trails, or arcane status VFX',
    saucer_slot_1: 'Front-right drip saucer ledge for placing small ritual charms, keys, or trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_cathedral',
      options: ['ivory_cathedral', 'crimson_ritual', 'beeswax_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.85,
      max: 1.95,
      step: 0.05
    },
    hasClusterCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMetalCollar: {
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
      label: 'Cathedral Pillar Candle',
      values: { colorway: 'ivory_cathedral', accentColor: '', candleHeight: 1.35, hasClusterCandles: true, hasMetalCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Tavern Stub',
      values: { colorway: 'beeswax_tavern', accentColor: '', candleHeight: 0.85, hasClusterCandles: false, hasMetalCollar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ritual Beacon',
      values: { colorway: 'crimson_ritual', accentColor: '', candleHeight: 1.95, hasClusterCandles: true, hasMetalCollar: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Arcane Flame',
      values: { colorway: 'crimson_ritual', accentColor: '#00E5FF', candleHeight: 1.50, hasClusterCandles: true, hasMetalCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Beeswax Pillar',
      values: { colorway: 'beeswax_tavern', accentColor: '#FF9E2C', candleHeight: 1.75, hasClusterCandles: false, hasMetalCollar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wrought_iron_candelabra',
    'hanging_lantern_bracket',
    'brass_candle_snuffer',
    'stone_ritual_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_cathedral', 'crimson_ritual', 'beeswax_tavern'], 'ivory_cathedral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.85, 1.95, 1.35);
  const hasClusterCandles = options.hasClusterCandles !== undefined ? Boolean(options.hasClusterCandles) : true;
  const hasMetalCollar = options.hasMetalCollar !== undefined ? Boolean(options.hasMetalCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, hasClusterCandles, hasMetalCollar, nightMode, scale: scaleVal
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
    ivory_cathedral: {
      wax: '#F5EBD6',
      molten: '#FFE6B0',
      iron: '#3A414A',
      brass: '#D4A24C',
      seal: '#B8333E',
      flameCore: '#FFF7D6',
      flameHalo: '#FF9E2C'
    },
    crimson_ritual: {
      wax: '#9E2B38',
      molten: '#E85D4A',
      iron: '#2C3038',
      brass: '#C99A49',
      seal: '#2D2636',
      flameCore: '#FFF0C2',
      flameHalo: '#FF5E2B'
    },
    beeswax_tavern: {
      wax: '#E0AE54',
      molten: '#FFD479',
      iron: '#4A3F35',
      brass: '#C88D3B',
      seal: '#8F332B',
      flameCore: '#FFF8DC',
      flameHalo: '#FFA93A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_cathedral;
  const flameHaloHex = resolveHex(accentColor, pal.flameHalo);

  const S = scaleVal;
  const footH = 0.042 * S;
  const baseH = 0.16 * S;
  const saucerBasinY = footH + 0.115 * S;
  const saucerLipY = footH + baseH;
  const rBaseFoot = 0.34 * S;
  const rSaucerInner = 0.44 * S;
  const rSaucerOuter = 0.50 * S;
  const pillarH = candleHeight * S;
  const rPillarBase = 0.245 * S;
  const rPillarMid = 0.232 * S;
  const rPillarTop = 0.222 * S;
  const pillarBaseY = saucerBasinY - 0.018 * S;
  const pillarTopY = pillarBaseY + pillarH;
  const bowlDepth = 0.085 * S;
  const poolY = pillarTopY - bowlDepth + 0.022 * S;
  const wickH = 0.11 * S;
  const flameBaseY = poolY + wickH - 0.012 * S;
  const flameH = 0.26 * S;
  const rFlame = 0.072 * S;
  const collarY = pillarBaseY + pillarH * 0.30;
  const collarH = 0.125 * S;
  const rSeal = 0.074 * S;

  const L = strictLayout({
    S, footH, baseH, saucerBasinY, saucerLipY, rBaseFoot, rSaucerInner, rSaucerOuter,
    pillarH, rPillarBase, rPillarMid, rPillarTop, pillarBaseY, pillarTopY,
    bowlDepth, poolY, wickH, flameBaseY, flameH, rFlame, collarY, collarH, rSeal,
    hasClusterCandles, hasMetalCollar
  });

  const evalPillarRadius = (yVal) => {
    const t = clamp((yVal - L.pillarBaseY) / L.pillarH, 0, 1, 0.5);
    const bulge = Math.sin(t * Math.PI) * 0.008 * S;
    return L.rPillarBase + (L.rPillarTop - L.rPillarBase) * t + bulge;
  };

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.72,
    aoTop: 1.0,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMolten = makeMat('mat_molten_wax', 'primary_surface', {
    color: pal.molten,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHaloHex,
    emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: flameHaloHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: flameHaloHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matIron = makeMat('mat_holder_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_holder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal,
    roughness: 0.48,
    metalness: 0.02
  });
  const matWick = makeMat('mat_candle_wick', 'stone_mineral', {
    color: '#2B2522',
    roughness: 0.88,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_wick_ember', 'emissive_core', {
    color: '#FF5522',
    roughness: 0.28,
    metalness: 0.0,
    emissive: flameHaloHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: flameHaloHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHaloHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore,
    roughness: 0.10,
    metalness: 0.0,
    emissive: pal.flameCore,
    emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: pal.flameCore,
    dayEmissiveIntensity: 0.85,
    nightEmissive: pal.flameCore,
    nightEmissiveIntensity: 1.85
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHaloHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    emissive: flameHaloHex,
    emissiveIntensity: nightMode ? 1.60 : 0.65,
    dayEmissive: flameHaloHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHaloHex,
    nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_cathedral;
    const fHex = rHex(applied.accentColor, p.flameHalo);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_holder_iron) matByName.mat_holder_iron.color.set(p.iron);
    if (matByName.mat_holder_brass) matByName.mat_holder_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_molten_wax) {
      matByName.mat_molten_wax.color.set(p.molten);
      setDayEmissive(matByName.mat_molten_wax, fHex, 0.08);
      setNightEmissive(matByName.mat_molten_wax, fHex, 0.55);
    }
    if (matByName.mat_wick_ember) {
      setDayEmissive(matByName.mat_wick_ember, fHex, 0.45);
      setNightEmissive(matByName.mat_wick_ember, fHex, 1.45);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.85);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.60);
    }
  });

  const baseSeg = lodSeg(24, 14);
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH * 0.60],
    [L.rBaseFoot * 0.96, L.footH * 0.60],
    [L.rBaseFoot, L.footH + 0.024 * S],
    [L.rBaseFoot * 0.82, L.footH + 0.048 * S],
    [L.rBaseFoot * 0.78, L.footH + 0.072 * S],
    [L.rSaucerOuter * 0.92, L.footH + 0.105 * S],
    [L.rSaucerOuter, L.saucerLipY - 0.018 * S],
    [L.rSaucerOuter * 0.99, L.saucerLipY],
    [L.rSaucerOuter - 0.032 * S, L.saucerLipY + 0.008 * S],
    [L.rSaucerInner, L.saucerLipY - 0.012 * S],
    [L.rSaucerInner * 0.92, L.saucerBasinY],
    [0, L.saucerBasinY]
  ], baseSeg));
  const saucerMesh = markNamedPart(makeMesh('candle_saucer_base', saucerGeo, matIron));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSaucerOuter - 0.006 * S, L.saucerLipY - 0.026 * S],
    [L.rSaucerOuter + 0.010 * S, L.saucerLipY - 0.022 * S],
    [L.rSaucerOuter + 0.010 * S, L.saucerLipY - 0.004 * S],
    [L.rSaucerOuter - 0.006 * S, L.saucerLipY]
  ], baseSeg));
  const rimBand = markNamedPart(makeMesh('saucer_brass_rim', rimBandGeo, matBrass));
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.034 * S, 0.115 * S, 0.014 * S, 2, 2.5, 0.88));
  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`saucer_claw_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * (L.rBaseFoot - 0.025 * S), (L.footH + 0.034 * S) * 0.5, Math.sin(ang) * (L.rBaseFoot - 0.025 * S));
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`saucer_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rSaucerOuter - 0.018 * S), L.saucerLipY + 0.010 * S, Math.sin(ang) * (L.rSaucerOuter - 0.018 * S));
    animGroup.add(stud);
  }
  footGeo.dispose();
  studGeo.dispose();

  const pillarSeg = lodSeg(26, 16);
  const pillarGeo = makeLatheProfile([
    [0, L.pillarBaseY],
    [L.rPillarBase * 0.96, L.pillarBaseY],
    [L.rPillarBase * 1.03, L.pillarBaseY + 0.035 * S],
    [L.rPillarBase, L.pillarBaseY + L.pillarH * 0.16],
    [L.rPillarMid + 0.008 * S, L.pillarBaseY + L.pillarH * 0.45],
    [L.rPillarMid, L.pillarBaseY + L.pillarH * 0.74],
    [L.rPillarTop + 0.012 * S, L.pillarTopY - 0.045 * S],
    [L.rPillarTop + 0.008 * S, L.pillarTopY - 0.010 * S],
    [L.rPillarTop - 0.018 * S, L.pillarTopY + 0.006 * S],
    [L.rPillarTop - 0.056 * S, L.pillarTopY - 0.018 * S],
    [L.rPillarTop - 0.095 * S, L.pillarTopY - L.bowlDepth * 0.78],
    [L.rPillarTop - 0.135 * S, L.pillarTopY - L.bowlDepth],
    [0, L.pillarTopY - L.bowlDepth]
  ], pillarSeg);
  const pillarMesh = markNamedPart(makeMesh('giant_wax_pillar', pillarGeo, matWax));
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const poolGeo = makeLatheProfile([
    [0, L.pillarTopY - L.bowlDepth - 0.004 * S],
    [L.rPillarTop - 0.072 * S, L.pillarTopY - L.bowlDepth - 0.004 * S],
    [L.rPillarTop - 0.064 * S, L.poolY],
    [0, L.poolY + 0.004 * S]
  ], lodSeg(18, 12));
  const poolMesh = markNamedPart(makeMesh('molten_wax_pool', poolGeo, matMolten));
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const dripConfigs = [
    { ang: 0.35, len: 0.56, rStart: 0.024, rTip: 0.032 },
    { ang: 1.25, len: 0.34, rStart: 0.020, rTip: 0.027 },
    { ang: 2.18, len: 0.72, rStart: 0.025, rTip: 0.034 },
    { ang: 3.15, len: 0.44, rStart: 0.021, rTip: 0.029 },
    { ang: 4.18, len: 0.62, rStart: 0.023, rTip: 0.031 },
    { ang: 5.32, len: 0.28, rStart: 0.019, rTip: 0.026 }
  ];
  const dripBlobGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 0.92, scaleY: 1.32, scaleZ: 0.92, seed: 11 });
  for (const [dIdx, cfg] of dripConfigs.entries()) {
    const dropLen = Math.min(cfg.len * L.pillarH, L.pillarH - 0.08 * S);
    const yTop = L.pillarTopY - 0.006 * S;
    const yBot = yTop - dropLen;
    const wobble = (rand() - 0.5) * 0.14;
    const pts = [];
    const radii = [];
    const steps = 6;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const yy = yTop - u * dropLen;
      const a = cfg.ang + Math.sin(u * Math.PI * 1.6) * wobble;
      const rr = k === 0
        ? evalPillarRadius(yy) - 0.018 * S
        : evalPillarRadius(yy) + 0.004 * S;
      pts.push([Math.cos(a) * rr, yy, Math.sin(a) * rr]);
      const rMid = cfg.rStart * S * (0.72 + 0.35 * Math.pow(u, 1.4));
      radii.push(k === steps ? cfg.rTip * S * 0.85 : rMid);
    }
    const dripGeo = makeTaperedTube(pts, radii, 12, 8, { capEnds: true });
    const dripMesh = makeMesh(`wax_drip_${dIdx + 1}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();

    const endPt = pts[pts.length - 1];
    const bead = makeMesh(`wax_drip_bead_${dIdx + 1}`, dripBlobGeo, matWax);
    bead.position.set(endPt[0], yBot - 0.004 * S, endPt[2]);
    bead.scale.setScalar(cfg.rTip * S);
    animGroup.add(bead);
  }
  dripBlobGeo.dispose();

  const puddleSpecs = [
    { ang: 0.65, dist: L.rPillarBase + 0.032 * S, r: 0.095 * S, sy: 0.24, yLift: 0.002 * S },
    { ang: 2.35, dist: L.rPillarBase + 0.040 * S, r: 0.110 * S, sy: 0.28, yLift: 0.010 * S },
    { ang: 4.55, dist: L.rPillarBase + 0.028 * S, r: 0.088 * S, sy: 0.22, yLift: 0.018 * S }
  ];
  for (const [pIdx, ps] of puddleSpecs.entries()) {
    const pudGeo = makeSmoothBlob(ps.r, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.25, scaleY: ps.sy, scaleZ: 0.92, seed: 21 + pIdx * 5 });
    const pud = makeMesh(`wax_puddle_${pIdx + 1}`, pudGeo, matWax);
    pud.position.set(Math.cos(ps.ang) * ps.dist, L.saucerBasinY + ps.yLift, Math.sin(ps.ang) * ps.dist);
    pud.rotation.y = ps.ang;
    animGroup.add(pud);
    pudGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.poolY - 0.015 * S, 0],
    [0.004 * S, L.poolY + L.wickH * 0.38, 0.003 * S],
    [-0.005 * S, L.poolY + L.wickH * 0.72, 0.006 * S],
    [0.002 * S, L.poolY + L.wickH, 0.002 * S]
  ], [0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S], 8, 6, { capEnds: true });
  const wickMesh = markNamedPart(makeMesh('main_candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const emberGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const emberMesh = makeMesh('main_wick_ember', emberGeo, matEmber, false);
  emberMesh.position.set(0.002 * S, L.poolY + L.wickH - 0.004 * S, 0.002 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const flamePivot = markNamedPart(mountPivotAtLocal('flame_pivot', animGroup, [0.002 * S, L.flameBaseY, 0.002 * S], {
    role: 'flame_flicker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 5, swayHz: 1.8, bobAmpMeters: 0.012 * S, bobHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, L.flameH * 0.14],
    [L.rFlame, L.flameH * 0.34],
    [L.rFlame * 0.82, L.flameH * 0.56],
    [L.rFlame * 0.44, L.flameH * 0.78],
    [L.rFlame * 0.14, L.flameH * 0.93],
    [0, L.flameH]
  ], lodSeg(16, 10));
  const mainFlame = makeVolumetricShellPair('main_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.62,
    gltfSafeOpaqueCore: true
  });
  flamePivot.add(mainFlame.group);
  flameGeo.dispose();

  if (L.hasMetalCollar) {
    const rCol = evalPillarRadius(L.collarY);
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCol - 0.008 * S, L.collarY - L.collarH * 0.5],
      [rCol + 0.018 * S, L.collarY - L.collarH * 0.5],
      [rCol + 0.024 * S, L.collarY - L.collarH * 0.36],
      [rCol + 0.014 * S, L.collarY - L.collarH * 0.24],
      [rCol + 0.014 * S, L.collarY + L.collarH * 0.24],
      [rCol + 0.024 * S, L.collarY + L.collarH * 0.36],
      [rCol + 0.018 * S, L.collarY + L.collarH * 0.5],
      [rCol - 0.008 * S, L.collarY + L.collarH * 0.5]
    ], baseSeg));
    const collarMesh = markNamedPart(makeMesh('candle_iron_collar', collarGeo, matIron));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const riv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(ang) * (rCol + 0.016 * S), L.collarY, Math.sin(ang) * (rCol + 0.016 * S));
      animGroup.add(riv);
    }
    rivetGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.095 * S, 0.072 * S, 0.010 * S, 1, 2.8));
    const boss = makeMesh('handle_mount_boss', bossGeo, matBrass);
    boss.position.set(L.rSaucerOuter - 0.012 * S, L.saucerLipY - 0.022 * S, 0);
    animGroup.add(boss);
    bossGeo.dispose();

    const handleGeo = makeTaperedTube([
      [L.rSaucerOuter - 0.020 * S, L.saucerLipY + 0.010 * S, 0],
      [L.rSaucerOuter + 0.115 * S, L.saucerLipY + 0.048 * S, 0],
      [L.rSaucerOuter + 0.155 * S, L.saucerLipY - 0.022 * S, 0],
      [L.rSaucerOuter + 0.105 * S, L.saucerLipY - 0.088 * S, 0],
      [L.rSaucerOuter - 0.025 * S, L.saucerLipY - 0.058 * S, 0]
    ], [0.018 * S, 0.020 * S, 0.022 * S, 0.019 * S, 0.017 * S], 14, 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('saucer_carry_handle', handleGeo, matIron));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  const sealY = L.hasMetalCollar ? L.collarY : L.pillarBaseY + L.pillarH * 0.42;
  const sealZ = evalPillarRadius(sealY) + (L.hasMetalCollar ? 0.018 * S : 0.002 * S);
  const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rSeal * 0.96, -0.014 * S],
    [L.rSeal * 1.05, 0.002 * S],
    [L.rSeal, 0.016 * S],
    [L.rSeal * 0.84, 0.018 * S],
    [L.rSeal * 0.78, 0.013 * S],
    [0, 0.013 * S]
  ], 18));
  const sealMesh = markNamedPart(makeMesh('candle_wax_seal', sealGeo, matSeal));
  sealMesh.rotation.x = Math.PI * 0.5;
  sealMesh.position.set(0, sealY, sealZ);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_wax_seal_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5A161D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8BE63';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5D47A';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const aOuter = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
      const aInner = aOuter + Math.PI / 8;
      const rOut = w * 0.30;
      const rIn = w * 0.12;
      if (i === 0) ctx2d.moveTo(cx + Math.cos(aOuter) * rOut, cy + Math.sin(aOuter) * rOut);
      else ctx2d.lineTo(cx + Math.cos(aOuter) * rOut, cy + Math.sin(aOuter) * rOut);
      ctx2d.lineTo(cx + Math.cos(aInner) * rIn, cy + Math.sin(aInner) * rIn);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#5A161D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.22 });

  const sealFlatDia = L.rSeal * 1.56;
  mountSurfaceDecal('wax_seal_emblem', sealMesh, matSealDecal, [sealFlatDia * 0.88, sealFlatDia * 0.88], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasClusterCandles) {
    const subSpecs = [
      { id: 'front_left', ang: 2.28, rSub: 0.088 * S, hSub: L.pillarH * 0.44, tiltX: 0.03, tiltZ: -0.025 },
      { id: 'back_right', ang: 5.55, rSub: 0.076 * S, hSub: L.pillarH * 0.30, tiltX: -0.025, tiltZ: 0.03 }
    ];
    for (const [sIdx, sub] of subSpecs.entries()) {
      const dist = L.rPillarBase + sub.rSub + 0.024 * S;
      const sx = Math.cos(sub.ang) * dist;
      const sz = Math.sin(sub.ang) * dist;
      const ySubBase = L.saucerBasinY - 0.012 * S;
      const subGeo = makeLatheProfile([
        [0, 0],
        [sub.rSub * 1.04, 0],
        [sub.rSub, sub.hSub * 0.35],
        [sub.rSub * 0.94, sub.hSub * 0.82],
        [sub.rSub * 0.96, sub.hSub],
        [sub.rSub * 0.62, sub.hSub - 0.026 * S],
        [0, sub.hSub - 0.032 * S]
      ], lodSeg(16, 10));
      const subMesh = markNamedPart(makeMesh(`cluster_candle_${sub.id}`, subGeo, matWax));
      subMesh.position.set(sx, ySubBase, sz);
      subMesh.rotation.set(sub.tiltX, sub.ang, sub.tiltZ);
      animGroup.add(subMesh);
      subGeo.dispose();

      const subWickGeo = makeTaperedTube([
        [0, sub.hSub - 0.034 * S, 0],
        [0.003 * S, sub.hSub + 0.028 * S, 0]
      ], [0.006 * S, 0.004 * S], 4, 6, { capEnds: true });
      const subWick = makeMesh(`cluster_wick_${sIdx + 1}`, subWickGeo, matWick);
      subWick.position.set(sx, ySubBase, sz);
      subWick.rotation.set(sub.tiltX, sub.ang, sub.tiltZ);
      animGroup.add(subWick);
      subWickGeo.dispose();

      const rSubFlame = 0.038 * S;
      const hSubFlame = 0.135 * S;
      const subFlameGeo = makeLatheProfile([
        [0, 0],
        [rSubFlame, hSubFlame * 0.34],
        [rSubFlame * 0.45, hSubFlame * 0.76],
        [0, hSubFlame]
      ], 10);
      const subFlame = makeVolumetricShellPair(`cluster_flame_${sIdx + 1}`, subFlameGeo, matFlameCore, matFlameHalo, {
        coreScale: 0.60,
        gltfSafeOpaqueCore: true
      });
      subFlame.group.position.set(sx, ySubBase + sub.hSub + 0.018 * S, sz);
      animGroup.add(subFlame.group);
      subFlameGeo.dispose();
    }
  }

  addSocket('flame_tip', flamePivot, [0, L.flameH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('saucer_slot_1', animGroup, [-L.rSaucerInner * 0.74, L.saucerBasinY + 0.010 * S, L.rSaucerInner * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(saucerMesh, {
    name: 'col_candle_saucer',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pillarMesh, {
    name: 'col_candle_pillar',
    type: 'capsule',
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