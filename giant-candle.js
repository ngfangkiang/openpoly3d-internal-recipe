// Asset: giant_candle | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_candle',
  name: 'Giant Ornate Candle',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['candle', 'giant', 'lamp', 'lighting', 'dungeon', 'gothic', 'fantasy', 'wax'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Above the main wick tip for attaching dynamic fire particles or smoke wisps',
    top_stack: 'Top crater rim of the main candle pillar',
    side_hang: 'Outer right rim of the saucer beside the carry handle for hanging charms or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_brass',
      options: ['ivory_brass', 'crimson_gothic', 'arcane_tallow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.10,
      max: 2.40,
      step: 0.05
    },
    hasClusterCandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryHandle: {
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
      label: 'Ivory Sanctuary Pillar',
      values: {
        colorway: 'ivory_brass',
        accentColor: '',
        candleHeight: 1.65,
        hasClusterCandles: true,
        hasCarryHandle: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Altar Taper',
      values: {
        colorway: 'ivory_brass',
        accentColor: '',
        candleHeight: 1.15,
        hasClusterCandles: false,
        hasCarryHandle: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Cathedral Pillar',
      values: {
        colorway: 'crimson_gothic',
        accentColor: '',
        candleHeight: 2.30,
        hasClusterCandles: true,
        hasCarryHandle: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Vigil Flame',
      values: {
        colorway: 'arcane_tallow',
        accentColor: '#00E5FF',
        candleHeight: 1.80,
        hasClusterCandles: true,
        hasCarryHandle: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Crimson Solitary Beacon',
      values: {
        colorway: 'crimson_gothic',
        accentColor: '#FF9E2C',
        candleHeight: 1.50,
        hasClusterCandles: false,
        hasCarryHandle: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wrought_iron_candelabra',
    'hanging_brass_censer',
    'wax_sealed_spellbook',
    'dungeon_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_brass', 'crimson_gothic', 'arcane_tallow'], 'ivory_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 1.10, 2.40, 1.65);
  const hasClusterCandles = options.hasClusterCandles !== undefined ? Boolean(options.hasClusterCandles) : true;
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, hasClusterCandles, hasCarryHandle, nightMode, scale: scaleVal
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
    ivory_brass: {
      wax: '#F5EAD6',
      waxGlow: '#FFE3A8',
      metal: '#D4A24C',
      dark: '#3E444E',
      stone: '#7A828E',
      flame: '#FF9E2C',
      halo: '#FF6B1A',
      seal: '#A8323E'
    },
    crimson_gothic: {
      wax: '#9E2A3B',
      waxGlow: '#E05A5A',
      metal: '#C49A48',
      dark: '#2F343D',
      stone: '#5E6470',
      flame: '#FF8C24',
      halo: '#FF451C',
      seal: '#D4A24C'
    },
    arcane_tallow: {
      wax: '#D9DCE8',
      waxGlow: '#8EEBFF',
      metal: '#9BA8BA',
      dark: '#313746',
      stone: '#646B7A',
      flame: '#00E5FF',
      halo: '#2F6FD6',
      seal: '#5E3B9E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const rPlinth = 0.56 * S;
  const saucerBaseY = plinthH - 0.015 * S;
  const basinY = plinthH + 0.14 * S;
  const saucerRimY = plinthH + 0.22 * S;
  const rSaucer = 0.52 * S;
  const rSaucerInner = 0.45 * S;
  const candleH = candleHeight * S;
  const rCandle = 0.23 * S;
  const candleTopY = basinY + candleH;
  const wickTopY = candleTopY + 0.085 * S;
  const bandY = basinY + candleH * 0.26;
  const rBand = rCandle + 0.022 * S;
  const rSeal = 0.072 * S;
  const flameH = 0.30 * S;
  const rFlame = 0.082 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, saucerBaseY, basinY, saucerRimY, rSaucer, rSaucerInner,
    candleH, rCandle, candleTopY, wickTopY, bandY, rBand, rSeal, flameH, rFlame,
    hasClusterCandles, hasCarryHandle
  });

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWaxGlow = makeMat('mat_wax_glow', 'emissive_core', {
    color: pal.waxGlow,
    roughness: 0.36,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.65 : 0.16,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_holder_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWick = makeMat('mat_wick_char', 'cloth_accent', {
    color: '#262322',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal,
    roughness: 0.46,
    metalness: 0.04
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF6D6',
    roughness: 0.12,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: pal.halo,
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.55,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 2.6, pulseAmpRange: [0.88, 1.16] });
  registerMaterialEffect(matFlameHalo, { pulseHz: 2.6, pulseAmpRange: [0.82, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_holder_dark) matByName.mat_holder_dark.color.set(p.dark);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_wax_glow) {
      matByName.mat_wax_glow.color.set(p.waxGlow);
      setDayEmissive(matByName.mat_wax_glow, fHex, 0.16);
      setNightEmissive(matByName.mat_wax_glow, fHex, 0.65);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(p.halo);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.55);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.45);
    }
  });

  // 1. Carved Octagonal Stone Plinth & Iron Corner Clamps
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.45],
    [L.rPlinth * 0.92, L.plinthH * 0.62],
    [L.rPlinth * 0.90, L.plinthH * 0.88],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('candle_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.86, 0.08 * S, 0.014 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const clampMesh = makeMesh(`plinth_clamp_${i}`, clampGeo, matDark);
    clampMesh.position.set(
      Math.sin(ang) * (L.rPlinth * 0.89),
      L.plinthH * 0.44,
      Math.cos(ang) * (L.rPlinth * 0.89)
    );
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 2. Ornate Turned Brass/Iron Pedestal & Drip Saucer
  const segRadial = lodSeg(24, 14);
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.saucerBaseY],
    [L.rSaucer * 0.72, L.saucerBaseY],
    [L.rSaucer * 0.66, L.saucerBaseY + 0.045 * S],
    [L.rSaucer * 0.48, L.saucerBaseY + 0.085 * S],
    [L.rSaucer * 0.56, L.saucerBaseY + 0.115 * S],
    [L.rSaucer * 0.96, L.saucerRimY - 0.045 * S],
    [L.rSaucer, L.saucerRimY - 0.015 * S],
    [L.rSaucer * 0.98, L.saucerRimY + 0.008 * S],
    [L.rSaucer * 0.90, L.saucerRimY + 0.004 * S],
    [L.rSaucerInner, L.basinY + 0.012 * S],
    [0, L.basinY]
  ], segRadial, null, 38));
  const saucerMesh = markNamedPart(makeMesh('candle_saucer', saucerGeo, matMetal));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`saucer_stud_${i}`, studGeo, matDark);
    stud.position.set(
      Math.sin(ang) * (L.rSaucer * 0.955),
      L.saucerRimY - 0.028 * S,
      Math.cos(ang) * (L.rSaucer * 0.955)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Melted Wax Pool Filling the Saucer Basin
  const poolGeo = makeSmoothBlob(L.rSaucerInner * 0.92, {
    wSeg: lodSeg(14, 10),
    hSeg: 6,
    amp: 0.06,
    freq: 3.4,
    scaleX: 1.0,
    scaleY: 0.11,
    scaleZ: 1.0,
    seed: 19
  });
  const poolMesh = markNamedPart(makeMesh('candle_wax_pool', poolGeo, matWax));
  poolMesh.position.set(0, L.basinY + 0.028 * S, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // 4. Main Giant Pillar Candle Body with Cupped Top Crater
  const y0 = L.basinY - 0.02 * S;
  const pillarGeo = makeLatheProfile([
    [0, y0],
    [L.rCandle * 1.08, y0],
    [L.rCandle * 1.06, L.basinY + L.candleH * 0.14],
    [L.rCandle * 0.99, L.basinY + L.candleH * 0.48],
    [L.rCandle * 1.03, L.basinY + L.candleH * 0.84],
    [L.rCandle * 1.01, L.candleTopY - 0.02 * S],
    [L.rCandle * 0.94, L.candleTopY],
    [L.rCandle * 0.84, L.candleTopY - 0.015 * S],
    [L.rCandle * 0.68, L.candleTopY - 0.062 * S],
    [0, L.candleTopY - 0.072 * S]
  ], segRadial, null, 55);
  const pillarMesh = markNamedPart(makeMesh('candle_pillar_main', pillarGeo, matWax));
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const craterPoolGeo = makeLatheProfile([
    [0, L.candleTopY - 0.068 * S],
    [L.rCandle * 0.72, L.candleTopY - 0.060 * S],
    [L.rCandle * 0.74, L.candleTopY - 0.036 * S],
    [L.rCandle * 0.50, L.candleTopY - 0.032 * S],
    [0, L.candleTopY - 0.034 * S]
  ], lodSeg(16, 10));
  const craterPoolMesh = markNamedPart(makeMesh('candle_crater_pool', craterPoolGeo, matWaxGlow, false));
  animGroup.add(craterPoolMesh);
  craterPoolGeo.dispose();

  // 5. Sculpted Dripping Wax Rivulets (360-degree Coverage)
  const dripSpecs = [
    { ang: 0.18, lenFrac: 0.56, rad: 0.022 },
    { ang: 0.88, lenFrac: 0.34, rad: 0.019 },
    { ang: 1.62, lenFrac: 0.64, rad: 0.024 },
    { ang: 2.38, lenFrac: 0.42, rad: 0.020 },
    { ang: 3.12, lenFrac: 0.58, rad: 0.023 },
    { ang: 3.92, lenFrac: 0.28, rad: 0.018 },
    { ang: 4.76, lenFrac: 0.66, rad: 0.025 },
    { ang: 5.54, lenFrac: 0.38, rad: 0.020 }
  ];
  for (let i = 0; i < dripSpecs.length; i++) {
    const d = dripSpecs[i];
    const dLen = L.candleH * d.lenFrac;
    const rWall = L.rCandle * 0.995;
    const wobble = (rand() - 0.5) * 0.14;
    const pts = [
      [Math.sin(d.ang) * (rWall - 0.018 * S), L.candleTopY - 0.012 * S, Math.cos(d.ang) * (rWall - 0.018 * S)],
      [Math.sin(d.ang) * (rWall + 0.005 * S), L.candleTopY - dLen * 0.12, Math.cos(d.ang) * (rWall + 0.005 * S)],
      [Math.sin(d.ang + wobble * 0.5) * (rWall + 0.004 * S), L.candleTopY - dLen * 0.52, Math.cos(d.ang + wobble * 0.5) * (rWall + 0.004 * S)],
      [Math.sin(d.ang + wobble) * (rWall + 0.009 * S), L.candleTopY - dLen * 0.90, Math.cos(d.ang + wobble) * (rWall + 0.009 * S)],
      [Math.sin(d.ang + wobble) * (rWall + 0.002 * S), L.candleTopY - dLen, Math.cos(d.ang + wobble) * (rWall + 0.002 * S)]
    ];
    const r0 = d.rad * S;
    const dripGeo = makeTaperedTube(
      pts,
      [r0 * 0.85, r0 * 0.95, r0 * 0.78, r0 * 1.32, r0 * 0.55],
      lodSeg(10, 6),
      lodSeg(7, 5),
      { capEnds: true }
    );
    const dripMesh = makeMesh(`wax_drip_${i}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // 6. Wrought-Iron Binding Collar Band, Front Wax Seal Medallion & Rear Clasp
  const bandH = 0.088 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bandY - bandH * 0.5],
    [L.rBand, L.bandY - bandH * 0.5],
    [L.rBand + 0.008 * S, L.bandY - bandH * 0.34],
    [L.rBand + 0.004 * S, L.bandY],
    [L.rBand + 0.008 * S, L.bandY + bandH * 0.34],
    [L.rBand, L.bandY + bandH * 0.5],
    [0, L.bandY + bandH * 0.5]
  ], segRadial, null, 35));
  const bandMesh = markNamedPart(makeMesh('candle_iron_band', bandGeo, matDark));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const sealBossGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rSeal * 1.06, -0.018 * S],
    [L.rSeal * 1.02, 0.008 * S],
    [L.rSeal * 0.88, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(18, 12));
  const sealBoss = markNamedPart(makeMesh('candle_wax_seal', sealBossGeo, matSeal));
  sealBoss.rotation.x = Math.PI * 0.5;
  sealBoss.position.set(0, L.bandY, L.rBand + 0.004 * S);
  animGroup.add(sealBoss);
  sealBossGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.seal;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C97D';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE6A8';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -w * 0.25);
      ctx2d.lineTo(w * 0.045, -w * 0.06);
      ctx2d.lineTo(-w * 0.045, -w * 0.06);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18, clipCircle: true });
  mountSurfaceDecal('candle_seal_decal', sealBoss, matSealDecal, [L.rSeal * 1.56, L.rSeal * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, bandH * 1.18, 0.042 * S, 0.010 * S, 1, 2.8));
  const rearClasp = markNamedPart(makeMesh('candle_band_clasp', rearClaspGeo, matMetal));
  rearClasp.position.set(0, L.bandY, -(L.rBand + 0.006 * S));
  animGroup.add(rearClasp);
  rearClaspGeo.dispose();

  // 7. Braided Cotton Wick & Volumetric Flame Assembly (core_pivot)
  const wickGeo = makeTaperedTube([
    [0, L.candleTopY - 0.055 * S, 0],
    [0.006 * S, L.candleTopY + 0.015 * S, 0.004 * S],
    [-0.005 * S, L.wickTopY, 0.008 * S]
  ], [0.012 * S, 0.010 * S, 0.007 * S], 8, 6, { capEnds: true });
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
  const emberMesh = makeMesh('wick_ember', emberGeo, matFlameCore, false);
  emberMesh.position.set(-0.005 * S, L.wickTopY, 0.008 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.004 * S, L.wickTopY - 0.01 * S, 0.006 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.58, L.flameH * 0.08],
    [L.rFlame, L.flameH * 0.28],
    [L.rFlame * 0.84, L.flameH * 0.54],
    [L.rFlame * 0.42, L.flameH * 0.78],
    [L.rFlame * 0.10, L.flameH * 0.94],
    [0, L.flameH]
  ], lodSeg(16, 10));
  const flamePair = makeVolumetricShellPair('candle_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.66,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameGeo.dispose();

  // 8. Structure Knob: Companion Cluster Candles on Saucer Terrace (Sum-of-Radii Spaced)
  if (L.hasClusterCandles) {
    const subSpecs = [
      { id: 'front_l', ang: 0.74, rSub: 0.076 * S, hSub: L.candleH * 0.36 },
      { id: 'back_l', ang: 2.24, rSub: 0.080 * S, hSub: L.candleH * 0.48 },
      { id: 'front_r', ang: -1.04, rSub: 0.068 * S, hSub: L.candleH * 0.27 }
    ];
    for (let ci = 0; ci < subSpecs.length; ci++) {
      const sc = subSpecs[ci];
      const rOrbit = L.rCandle + sc.rSub + 0.026 * S;
      const cx = Math.sin(sc.ang) * rOrbit;
      const cz = Math.cos(sc.ang) * rOrbit;
      const topY = L.basinY + sc.hSub;

      const subGeo = makeLatheProfile([
        [0, L.basinY - 0.015 * S],
        [sc.rSub * 1.08, L.basinY - 0.015 * S],
        [sc.rSub * 0.98, L.basinY + sc.hSub * 0.55],
        [sc.rSub * 0.94, topY],
        [sc.rSub * 0.68, topY - 0.024 * S],
        [0, topY - 0.028 * S]
      ], lodSeg(14, 10));
      const subMesh = markNamedPart(makeMesh(`cluster_candle_${sc.id}`, subGeo, matWax));
      subMesh.position.set(cx, 0, cz);
      animGroup.add(subMesh);
      subGeo.dispose();

      const subWickGeo = makeTaperedTube([
        [cx, topY - 0.024 * S, cz],
        [cx + 0.004 * S, topY + 0.042 * S, cz]
      ], [0.007 * S, 0.005 * S], 4, 5, { capEnds: true });
      const subWick = makeMesh(`cluster_wick_${sc.id}`, subWickGeo, matWick);
      animGroup.add(subWick);
      subWickGeo.dispose();

      const subFlameH = 0.145 * S;
      const subFlameR = 0.038 * S;
      const subFlameGeo = makeLatheProfile([
        [0, 0],
        [subFlameR * 0.65, subFlameH * 0.12],
        [subFlameR, subFlameH * 0.34],
        [subFlameR * 0.45, subFlameH * 0.76],
        [0, subFlameH]
      ], lodSeg(12, 8));
      const subFlame = makeMesh(`cluster_flame_${sc.id}`, subFlameGeo, matFlameCore, false);
      subFlame.position.set(cx + 0.004 * S, topY + 0.036 * S, cz);
      animGroup.add(subFlame);
      subFlameGeo.dispose();

      for (let di = 0; di < 2; di++) {
        const dAng = sc.ang + (di === 0 ? -0.45 : 0.62);
        const dLen = sc.hSub * (0.42 + di * 0.18);
        const dPts = [
          [cx + Math.sin(dAng) * (sc.rSub * 0.92), topY - 0.006 * S, cz + Math.cos(dAng) * (sc.rSub * 0.92)],
          [cx + Math.sin(dAng) * (sc.rSub * 1.02), topY - dLen * 0.55, cz + Math.cos(dAng) * (sc.rSub * 1.02)],
          [cx + Math.sin(dAng) * (sc.rSub * 1.03), topY - dLen, cz + Math.cos(dAng) * (sc.rSub * 1.03)]
        ];
        const sDripGeo = makeTaperedTube(dPts, [0.011 * S, 0.009 * S, 0.014 * S], 6, 5, { capEnds: true });
        const sDrip = makeMesh(`cluster_drip_${sc.id}_${di}`, sDripGeo, matWax);
        animGroup.add(sDrip);
        sDripGeo.dispose();
      }
    }
  }

  // 9. Structure Knob: Hero Asymmetric Forged Carry Handle & Hanging Brass Snuffer Bell
  if (L.hasCarryHandle) {
    const hAttachX = -L.rSaucer + 0.025 * S;
    const handlePts = [
      [hAttachX, L.saucerRimY - 0.025 * S, 0],
      [-L.rSaucer - 0.11 * S, L.saucerRimY + 0.045 * S, 0],
      [-L.rSaucer - 0.17 * S, L.saucerRimY - 0.055 * S, 0],
      [-L.rSaucer - 0.12 * S, L.saucerBaseY + 0.045 * S, 0],
      [-L.rSaucer * 0.62, L.saucerBaseY + 0.048 * S, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      handlePts,
      [0.026 * S, 0.028 * S, 0.026 * S, 0.024 * S, 0.024 * S],
      lodSeg(18, 12),
      lodSeg(10, 6),
      { profile: 'round', capEnds: true }
    ));
    const handleMesh = markNamedPart(makeMesh('candle_carry_handle', handleGeo, matDark));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.6));
    const thumbMesh = makeMesh('handle_thumb_rest', thumbGeo, matMetal);
    thumbMesh.position.set(-L.rSaucer - 0.105 * S, L.saucerRimY + 0.068 * S, 0);
    thumbMesh.rotation.z = 0.24;
    animGroup.add(thumbMesh);
    thumbGeo.dispose();

    const snufferTop = [-L.rSaucer - 0.155 * S, L.saucerRimY - 0.075 * S, 0.045 * S];
    const snufferMount = [-L.rSaucer - 0.165 * S, L.saucerRimY - 0.045 * S, 0.0];
    makeStrutBetween('snuffer_chain_link', snufferMount, snufferTop, [0.009 * S, 0.009 * S], matMetal, {
      embed: 0.012 * S,
      parent: animGroup
    });

    const bellH = 0.125 * S;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -bellH],
      [0.056 * S, -bellH],
      [0.048 * S, -bellH * 0.72],
      [0.024 * S, -bellH * 0.15],
      [0.018 * S, 0.012 * S],
      [0, 0.020 * S]
    ], lodSeg(14, 10), null, 38));
    const bellMesh = markNamedPart(makeMesh('candle_snuffer_bell', bellGeo, matMetal));
    bellMesh.position.set(snufferTop[0], snufferTop[1], snufferTop[2]);
    bellMesh.rotation.z = -0.14;
    animGroup.add(bellMesh);
    bellGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('flame_fx', corePivot, [0, L.flameH * 0.55, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.candleTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('side_hang', animGroup, [-L.rSaucer - 0.10 * S, L.saucerRimY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, saucerMesh], {
    name: 'col_candle_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_candle_pillar',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.basinY + L.candleH * 0.5, 0],
    radius: L.rCandle * 1.1,
    height: L.candleH,
    axis: 'y',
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