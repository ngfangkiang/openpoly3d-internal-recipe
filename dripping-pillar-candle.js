// Asset: dripping_pillar_candle | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted stylized chamberstick pillar candle with sinuous wax drips, wax seal, optional side cluster & brass snuffer.

export const meta = {
  id: 'dripping_pillar_candle',
  name: 'Dripping Pillar Candle',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'customizable_colorway'],
  sceneTags: ['candle', 'lighting', 'lamp', 'dungeon', 'cozy', 'wax', 'flame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    custom_flame_fx: 'Flame core anchor on main wick for dynamic fire particles or point light attachment',
    slot_1: 'Saucer basin rest slot for matches, wax seal, or tiny trinket pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beeswax_brass',
      options: ['beeswax_brass', 'crypt_tallow', 'crimson_ritual', 'arcane_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.20,
      max: 0.52,
      step: 0.02
    },
    hasSideCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSnuffer: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Beeswax Chamberstick',
      values: { colorway: 'beeswax_brass', accentColor: '', pillarHeight: 0.34, hasSideCluster: true, hasSnuffer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Crypt Stub',
      values: { colorway: 'crypt_tallow', accentColor: '', pillarHeight: 0.20, hasSideCluster: false, hasSnuffer: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ritual Cluster',
      values: { colorway: 'crimson_ritual', accentColor: '', pillarHeight: 0.50, hasSideCluster: true, hasSnuffer: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Arcane Night Vigil',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', pillarHeight: 0.38, hasSideCluster: true, hasSnuffer: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Brass Taper',
      values: { colorway: 'beeswax_brass', accentColor: '#FF9E2C', pillarHeight: 0.44, hasSideCluster: false, hasSnuffer: true, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wrought_iron_candelabra',
    'brass_oil_lantern',
    'wall_mounted_sconce',
    'wax_seal_stamp_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beeswax_brass', 'crypt_tallow', 'crimson_ritual', 'arcane_cobalt'], 'beeswax_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 0.20, 0.52, 0.34);
  const hasSideCluster = options.hasSideCluster !== undefined ? Boolean(options.hasSideCluster) : true;
  const hasSnuffer = options.hasSnuffer !== undefined ? Boolean(options.hasSnuffer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasSideCluster, hasSnuffer, nightMode, scale: scaleVal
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
    beeswax_brass:  { wax: '#F5E6C8', pool: '#FFE4A8', metal: '#D4A24C', trim: '#6B4C2A', seal: '#B8333A', flame: '#FF9E2C', core: '#FFF7D6' },
    crypt_tallow:   { wax: '#DDD7C5', pool: '#F2E7C4', metal: '#5A636E', trim: '#323842', seal: '#5A4A68', flame: '#FFB347', core: '#FFF5D0' },
    crimson_ritual: { wax: '#9E2A35', pool: '#C9444B', metal: '#C89B45', trim: '#3D2722', seal: '#E2B44B', flame: '#FF7A2F', core: '#FFEFC2' },
    arcane_cobalt:  { wax: '#35496E', pool: '#5E85BA', metal: '#9AA8B8', trim: '#2A3342', seal: '#2EC4E8', flame: '#00E5FF', core: '#E6FCFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.beeswax_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const coreHex = accentColor ? '#FFFFFF' : pal.core;

  const S = scaleVal;
  const rSaucer = (hasSideCluster ? 0.175 : 0.145) * S;
  const rBasin = rSaucer - 0.026 * S;
  const padH = 0.008 * S;
  const saucerRimY = 0.048 * S;
  const basinFloorY = 0.022 * S;
  const rPillar = 0.056 * S;
  const rBobeche = rPillar + 0.022 * S;
  const cupSeatY = 0.048 * S;
  const cupTopY = 0.072 * S;
  const pillarH = pillarHeight * S;
  const pillarTopY = cupSeatY + pillarH;
  const craterFloorY = pillarTopY - 0.016 * S;
  const rFlame = 0.017 * S;
  const flameH = 0.074 * S;
  const rSubA = 0.032 * S;
  const subAH = pillarH * 0.54;
  const rSubB = 0.026 * S;
  const subBH = pillarH * 0.36;
  const rSeal = 0.019 * S;

  const L = strictLayout({
    S, rSaucer, rBasin, padH, saucerRimY, basinFloorY,
    rPillar, rBobeche, cupSeatY, cupTopY, pillarH, pillarTopY, craterFloorY,
    rFlame, flameH, rSubA, subAH, rSubB, subBH, rSeal,
    hasSideCluster, hasSnuffer
  });

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm',
    microKind: 'leather',
    normalScale: 0.18
  });
  const matWaxPool = makeMat('mat_wax_pool', 'primary_surface', {
    color: pal.pool,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matMetal = makeMat('mat_candle_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_candle_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.18,
    hdrMetalness: 0.35
  });
  const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
    color: pal.seal,
    roughness: 0.36,
    metalness: 0.04
  });
  const matWick = makeMat('mat_candle_wick', 'cloth_accent', {
    color: '#2B2624',
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matEmber = makeMat('mat_wick_ember', 'emissive_core', {
    color: flameHex,
    roughness: 0.25,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.8 : 0.7,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.7,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.8,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.0,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 2.2 : 1.0,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 1.0,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 2.2
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.75,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.75,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 2.8, pulseAmpRange: [0.88, 1.15] });
  registerMaterialEffect(matFlameHalo, { pulseHz: 2.4, pulseAmpRange: [0.78, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beeswax_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const cHex = applied.accentColor ? '#FFFFFF' : p.core;
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_wax_pool) {
      matByName.mat_wax_pool.color.set(p.pool);
      setDayEmissive(matByName.mat_wax_pool, fHex, 0.12);
      setNightEmissive(matByName.mat_wax_pool, fHex, 0.55);
    }
    if (matByName.mat_candle_metal) matByName.mat_candle_metal.color.set(p.metal);
    if (matByName.mat_candle_trim) matByName.mat_candle_trim.color.set(p.trim);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_wick_ember) {
      matByName.mat_wick_ember.color.set(fHex);
      setDayEmissive(matByName.mat_wick_ember, fHex, 0.7);
      setNightEmissive(matByName.mat_wick_ember, fHex, 1.8);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(cHex);
      setDayEmissive(matByName.mat_flame_core, cHex, 1.0);
      setNightEmissive(matByName.mat_flame_core, cHex, 2.2);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.75);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.65);
    }
  });

  const segLathe = lodSeg(24, 16);

  // 1. Felt base pad & chamberstick saucer dish
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.74, 0],
    [L.rSaucer * 0.76, L.padH * 0.65],
    [L.rSaucer * 0.72, L.padH],
    [0, L.padH]
  ], segLathe);
  const padMesh = markNamedPart(makeMesh('saucer_felt_pad', padGeo, matTrim));
  animGroup.add(padMesh);
  padGeo.dispose();

  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH * 0.5],
    [L.rSaucer * 0.76, L.padH * 0.5],
    [L.rSaucer * 0.84, L.padH + 0.008 * S],
    [L.rSaucer * 0.96, L.saucerRimY * 0.68],
    [L.rSaucer, L.saucerRimY * 0.92],
    [L.rSaucer * 0.99, L.saucerRimY],
    [L.rSaucer * 0.94, L.saucerRimY + 0.003 * S],
    [L.rBasin, L.saucerRimY * 0.76],
    [L.rBasin * 0.92, L.basinFloorY + 0.003 * S],
    [0, L.basinFloorY]
  ], segLathe));
  const saucerMesh = markNamedPart(makeMesh('candle_saucer', saucerGeo, matMetal));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // 2. Saucer rim decorative beads (6 chunky studs)
  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`saucer_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(
      Math.cos(ang) * (L.rSaucer * 0.955),
      L.saucerRimY + 0.001 * S,
      Math.sin(ang) * (L.rSaucer * 0.955)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Finger-ring chamberstick handle on -X side with thumb-rest leaf & rivets
  const handlePts = [
    [-L.rSaucer * 0.93, L.saucerRimY * 0.86, 0],
    [-L.rSaucer - 0.036 * S, L.saucerRimY + 0.032 * S, 0],
    [-L.rSaucer - 0.056 * S, L.saucerRimY * 0.95, 0],
    [-L.rSaucer - 0.044 * S, L.padH + 0.014 * S, 0],
    [-L.rSaucer * 0.88, L.padH + 0.012 * S, 0]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    handlePts,
    [0.010 * S, 0.011 * S, 0.0105 * S, 0.010 * S, 0.011 * S],
    { tubularSeg: lodSeg(20, 12), radialSeg: 8, profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
  ));
  const handleMesh = markNamedPart(makeMesh('saucer_handle', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.008 * S],
    [0.018 * S, -0.008 * S],
    [0.024 * S, 0.012 * S],
    [0, 0.028 * S],
    [-0.024 * S, 0.012 * S]
  ], 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const thumbLeaf = markNamedPart(makeMesh('handle_thumb_leaf', thumbLeafGeo, matMetal));
  thumbLeaf.position.set(-L.rSaucer - 0.026 * S, L.saucerRimY + 0.035 * S, 0);
  thumbLeaf.rotation.set(0, Math.PI / 2, -0.32);
  animGroup.add(thumbLeaf);
  thumbLeafGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [ri, rz] of [[1, -0.013 * S], [2, 0.013 * S]]) {
    const rv = makeMesh(`handle_rivet_${ri}`, rivetGeo, matTrim);
    rv.position.set(-L.rSaucer * 0.94, L.saucerRimY * 0.84, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Central bobeche pedestal cup
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.basinFloorY - 0.008 * S],
    [L.rPillar * 1.18, L.basinFloorY - 0.008 * S],
    [L.rPillar * 1.10, L.basinFloorY + 0.010 * S],
    [L.rPillar * 0.86, L.cupSeatY * 0.86],
    [L.rBobeche, L.cupTopY * 0.88],
    [L.rBobeche * 1.03, L.cupTopY],
    [L.rPillar + 0.008 * S, L.cupTopY + 0.004 * S],
    [L.rPillar + 0.004 * S, L.cupSeatY],
    [0, L.cupSeatY]
  ], segLathe));
  const cupMesh = markNamedPart(makeMesh('candle_cup', cupGeo, matMetal));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 5. Hero pillar candle with organic melted rim & concave crater
  const pillarGeo = makeLatheProfile([
    [0, L.cupSeatY - 0.012 * S],
    [L.rPillar * 0.96, L.cupSeatY - 0.012 * S],
    [L.rPillar * 1.02, L.cupSeatY + L.pillarH * 0.14],
    [L.rPillar * 0.985, L.cupSeatY + L.pillarH * 0.48],
    [L.rPillar * 1.015, L.cupSeatY + L.pillarH * 0.84],
    [L.rPillar * 0.99, L.pillarTopY - 0.005 * S],
    [L.rPillar * 0.88, L.pillarTopY + 0.003 * S],
    [L.rPillar * 0.74, L.pillarTopY - 0.004 * S],
    [L.rPillar * 0.58, L.craterFloorY],
    [0, L.craterFloorY - 0.002 * S]
  ], segLathe);
  const pillarMesh = markNamedPart(makeMesh('candle_pillar', pillarGeo, matWax));
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // 6. Glossy melted wax pool inside concave crater
  const poolGeo = makeLatheProfile([
    [0, L.craterFloorY - 0.004 * S],
    [L.rPillar * 0.68, L.craterFloorY - 0.002 * S],
    [L.rPillar * 0.72, L.craterFloorY + 0.004 * S],
    [L.rPillar * 0.40, L.craterFloorY + 0.006 * S],
    [0, L.craterFloorY + 0.005 * S]
  ], lodSeg(18, 12));
  const poolMesh = markNamedPart(makeMesh('wax_pool_main', poolGeo, matWaxPool, false));
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // 7. Sinuous sculpted wax drips clinging down the pillar wall + teardrop tips + saucer puddles
  const dripConfigs = [
    { ang: 0.25,  len: 0.58, sway: 0.008, r: 0.0072, seed: 11 },
    { ang: 1.15,  len: 0.38, sway: -0.007, r: 0.0062, seed: 23 },
    { ang: 2.08,  len: 0.66, sway: 0.009, r: 0.0076, seed: 37 },
    { ang: 3.22,  len: 0.44, sway: -0.006, r: 0.0065, seed: 41 },
    { ang: 4.35,  len: 0.52, sway: 0.007, r: 0.0068, seed: 53 },
    { ang: 5.45,  len: 0.30, sway: -0.005, r: 0.0058, seed: 67 }
  ];
  for (let i = 0; i < dripConfigs.length; i++) {
    const dc = dripConfigs[i];
    const dripLen = L.pillarH * dc.len;
    const rWall = L.rPillar + 0.002 * S;
    const c = Math.cos(dc.ang);
    const s = Math.sin(dc.ang);
    const tx = -s;
    const tz = c;
    const sw = dc.sway * S;
    const pts = [
      [c * (L.rPillar * 0.80), L.pillarTopY - 0.003 * S, s * (L.rPillar * 0.80)],
      [c * (rWall + 0.001 * S), L.pillarTopY - 0.004 * S, s * (rWall + 0.001 * S)],
      [c * rWall + tx * sw, L.pillarTopY - dripLen * 0.35, s * rWall + tz * sw],
      [c * rWall - tx * sw * 0.65, L.pillarTopY - dripLen * 0.72, s * rWall - tz * sw * 0.65],
      [c * (rWall + 0.0015 * S), L.pillarTopY - dripLen, s * (rWall + 0.0015 * S)]
    ];
    const rDrip = dc.r * S;
    const dripGeo = makeTaperedTube(
      pts,
      [rDrip * 0.95, rDrip * 1.05, rDrip * 0.78, rDrip * 0.85, rDrip * 1.18],
      { tubularSeg: lodSeg(14, 10), radialSeg: 7, profile: 'round' }
    );
    const dripMesh = makeMesh(`wax_drip_${i + 1}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();

    if (i < 4) {
      const tipGeo = makeSmoothBlob(rDrip * 1.38, {
        wSeg: 8, hSeg: 6, amp: 0.07, freq: 2.4, scaleX: 0.92, scaleY: 1.28, scaleZ: 0.92, seed: dc.seed
      });
      const tipMesh = makeMesh(`wax_drop_tip_${i + 1}`, tipGeo, matWax);
      tipMesh.position.set(pts[4][0], pts[4][1] - rDrip * 0.35, pts[4][2]);
      animGroup.add(tipMesh);
      tipGeo.dispose();
    }
  }

  for (const [pi, px, pz, rx, rz, sd] of [
    [1, -0.055 * S, 0.068 * S, 1.35, 0.95, 19],
    [2, 0.062 * S, -0.052 * S, 1.15, 1.25, 31]
  ]) {
    const puddleGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: rx, scaleY: 0.28, scaleZ: rz, seed: sd
    });
    const puddle = makeMesh(`saucer_wax_puddle_${pi}`, puddleGeo, matWax);
    puddle.position.set(px, L.basinFloorY + 0.003 * S, pz);
    animGroup.add(puddle);
    puddleGeo.dispose();
  }

  // 8. Wrapped ribbon & front +Z wax seal medallion with stamped crest decal
  const sealY = L.cupSeatY + L.pillarH * 0.36;
  const bandGeo = wrapRibbonOnSurface(L.rPillar, sealY - 0.009 * S, sealY + 0.009 * S, {
    turns: 1.0, samples: 28, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.0015 * S, profile: 'strap'
  });
  const bandMesh = markNamedPart(makeMesh('wax_seal_band', bandGeo, matSeal));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const sealGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rSeal * 0.92, -0.006 * S],
    [L.rSeal * 1.04, 0],
    [L.rSeal * 0.98, 0.0045 * S],
    [L.rSeal * 0.80, 0.0065 * S],
    [0, 0.0065 * S]
  ], lodSeg(16, 12));
  const sealMesh = markNamedPart(makeMesh('wax_seal_medallion', sealGeo, matSeal));
  sealMesh.rotation.x = Math.PI / 2;
  sealMesh.position.set(0, sealY, L.rPillar + 0.002 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#8F222A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE8A6';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('✦', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('wax_seal_decal', sealMesh, matCrestDecal, [L.rSeal * 1.48, L.rSeal * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0022 * S,
    parent: sealMesh
  });

  // 9. Braided wick, glowing ember & core_pivot volumetric flame
  const wickPts = [
    [0, L.craterFloorY - 0.004 * S, 0],
    [0.001 * S, L.pillarTopY + 0.006 * S, 0.001 * S],
    [0.003 * S, L.pillarTopY + 0.022 * S, 0.002 * S]
  ];
  const wickGeo = makeTaperedTube(wickPts, [0.0042 * S, 0.0035 * S, 0.0028 * S], {
    tubularSeg: 8, radialSeg: 6, profile: 'round'
  });
  const wickMesh = markNamedPart(makeMesh('candle_wick_main', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const emberGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  const emberMesh = makeMesh('wick_ember_main', emberGeo, matEmber, false);
  emberMesh.position.set(wickPts[2][0], wickPts[2][1], wickPts[2][2]);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [wickPts[2][0], wickPts[2][1] - 0.002 * S, wickPts[2][2]], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.003 * S, bobHz: 2.4, swayAmpDeg: 3.0, swayHz: 1.9 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, L.flameH * 0.14],
    [L.rFlame, L.flameH * 0.34],
    [L.rFlame * 0.74, L.flameH * 0.62],
    [L.rFlame * 0.32, L.flameH * 0.86],
    [0, L.flameH]
  ], lodSeg(16, 12));
  const flamePair = makeVolumetricShellPair('flame_main', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.62,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameGeo.dispose();

  // 10. Optional staggered companion mini-candles (hasSideCluster structure knob)
  if (L.hasSideCluster) {
    const subSpecs = [
      { tag: 'sub_a', ang: 0.90, r: L.rSubA, h: L.subAH, tiltX: (rand() - 0.5) * 0.04, tiltZ: (rand() - 0.5) * 0.04 },
      { tag: 'sub_b', ang: -2.06, r: L.rSubB, h: L.subBH, tiltX: (rand() - 0.5) * 0.04, tiltZ: (rand() - 0.5) * 0.04 }
    ];
    for (const sub of subSpecs) {
      const dist = L.rPillar + sub.r + 0.018 * S;
      const sx = Math.cos(sub.ang) * dist;
      const sz = Math.sin(sub.ang) * dist;
      const subBaseY = L.basinFloorY - 0.005 * S;
      const subTopY = L.basinFloorY + sub.h;
      const subCraterY = subTopY - 0.009 * S;

      const subGeo = makeLatheProfile([
        [0, subBaseY],
        [sub.r * 1.04, subBaseY],
        [sub.r, L.basinFloorY + sub.h * 0.55],
        [sub.r * 0.96, subTopY - 0.003 * S],
        [sub.r * 0.78, subTopY + 0.002 * S],
        [sub.r * 0.56, subCraterY],
        [0, subCraterY - 0.001 * S]
      ], lodSeg(18, 12));
      const subMesh = markNamedPart(makeMesh(`candle_${sub.tag}`, subGeo, matWax));
      subMesh.position.set(sx, 0, sz);
      animGroup.add(subMesh);
      subGeo.dispose();

      const subPoolGeo = makeLatheProfile([
        [0, subCraterY - 0.002 * S],
        [sub.r * 0.65, subCraterY],
        [sub.r * 0.62, subCraterY + 0.003 * S],
        [0, subCraterY + 0.003 * S]
      ], 12);
      const subPool = makeMesh(`wax_pool_${sub.tag}`, subPoolGeo, matWaxPool, false);
      subPool.position.set(sx, 0, sz);
      animGroup.add(subPool);
      subPoolGeo.dispose();

      const dAng = sub.ang + 0.45;
      const dr = sub.r + 0.0018 * S;
      const subDripGeo = makeTaperedTube([
        [sx + Math.cos(dAng) * (sub.r * 0.75), subTopY - 0.002 * S, sz + Math.sin(dAng) * (sub.r * 0.75)],
        [sx + Math.cos(dAng) * dr, subTopY - 0.004 * S, sz + Math.sin(dAng) * dr],
        [sx + Math.cos(dAng) * dr, subTopY - sub.h * 0.52, sz + Math.sin(dAng) * dr]
      ], [0.0052 * S, 0.0045 * S, 0.0062 * S], { tubularSeg: 10, radialSeg: 6, profile: 'round' });
      const subDrip = makeMesh(`wax_drip_${sub.tag}`, subDripGeo, matWax);
      animGroup.add(subDrip);
      subDripGeo.dispose();

      const swPts = [
        [sx, subCraterY - 0.002 * S, sz],
        [sx + 0.002 * S, subTopY + 0.015 * S, sz + 0.001 * S]
      ];
      const swGeo = makeTaperedTube(swPts, [0.0032 * S, 0.0022 * S], { tubularSeg: 6, radialSeg: 5 });
      const swMesh = makeMesh(`candle_wick_${sub.tag}`, swGeo, matWick);
      animGroup.add(swMesh);
      swGeo.dispose();

      const sfGeo = makeLatheProfile([
        [0, 0],
        [L.rFlame * 0.52, L.flameH * 0.12],
        [L.rFlame * 0.68, L.flameH * 0.28],
        [L.rFlame * 0.45, L.flameH * 0.52],
        [0, L.flameH * 0.70]
      ], 12);
      const sfPair = makeVolumetricShellPair(`flame_${sub.tag}`, sfGeo, matFlameCore, matFlameHalo, {
        coreScale: 0.60,
        gltfSafeOpaqueCore: true
      });
      sfPair.group.position.set(swPts[1][0], swPts[1][1] - 0.002 * S, swPts[1][2]);
      sfPair.group.rotation.set(sub.tiltX, 0, sub.tiltZ);
      animGroup.add(sfPair.group);
      sfGeo.dispose();
    }
  }

  // 11. Optional brass snuffer bell & rim cradle on +X side (hasSnuffer structure knob)
  if (L.hasSnuffer) {
    const cradlePts = [
      [L.rSaucer * 0.94, L.saucerRimY * 0.85, 0],
      [L.rSaucer + 0.024 * S, L.saucerRimY + 0.014 * S, 0],
      [L.rSaucer + 0.028 * S, L.saucerRimY + 0.036 * S, 0]
    ];
    const cradleGeo = makeTaperedTube(cradlePts, [0.006 * S, 0.0055 * S, 0.005 * S], {
      tubularSeg: 10, radialSeg: 7, profile: 'round'
    });
    const cradleMesh = markNamedPart(makeMesh('snuffer_cradle', cradleGeo, matMetal));
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const rSnuffer = 0.022 * S;
    const snufferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.004 * S],
      [rSnuffer * 0.90, 0.004 * S],
      [rSnuffer, 0],
      [rSnuffer * 1.06, 0.003 * S],
      [rSnuffer * 0.72, 0.036 * S],
      [rSnuffer * 0.34, 0.056 * S],
      [rSnuffer * 0.22, 0.064 * S],
      [rSnuffer * 0.32, 0.070 * S],
      [0, 0.074 * S]
    ], lodSeg(16, 12)));
    const snufferBell = markNamedPart(makeMesh('snuffer_bell', snufferGeo, matMetal));
    snufferBell.position.set(L.rSaucer + 0.026 * S, L.saucerRimY + 0.022 * S, 0.006 * S);
    snufferBell.rotation.set(0.24, 0, -0.35);
    animGroup.add(snufferBell);
    snufferGeo.dispose();

    const snufHandleGeo = makeTaperedTube([
      [L.rSaucer + 0.036 * S, L.saucerRimY + 0.068 * S, 0.012 * S],
      [L.rSaucer + 0.052 * S, L.saucerRimY + 0.088 * S, -0.028 * S],
      [L.rSaucer + 0.038 * S, L.saucerRimY + 0.052 * S, -0.068 * S]
    ], [0.0042 * S, 0.0045 * S, 0.0058 * S], { tubularSeg: 12, radialSeg: 6, profile: 'round' });
    const snufHandle = markNamedPart(makeMesh('snuffer_handle', snufHandleGeo, matMetal));
    animGroup.add(snufHandle);
    snufHandleGeo.dispose();
  }

  // 12. Sockets & Analytical Collider
  addSocket('custom_flame_fx', corePivot, [0, L.flameH * 0.55, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [-L.rBasin * 0.52, L.basinFloorY + 0.004 * S, L.rBasin * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_candle_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}