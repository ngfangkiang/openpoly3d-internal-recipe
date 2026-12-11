// Asset: dripping_wax_taper | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Chamberstick brass/iron holder with sculpted dripping wax taper, layered flame, and optional handle/snuffer.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'dripping_wax_taper',
  name: 'Dripping Wax Taper',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'night_toggle', 'customizable_colorway'],
  sceneTags: ['candle', 'taper', 'wax', 'lamp', 'lighting', 'dungeon', 'gothic', 'prop', 'flame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_flame: 'Primary flame tip anchor for dynamic fire particles, smoke wisps, or point lights',
    top_stack: 'Upper clearance anchor above the taper flame for floating arcane wisps or status FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'wrought_iron', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    taperHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.02
    },
    dripDensity: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['minimal', 'heavy', 'candelabra_cluster']
    },
    hasSnufferAndHandle: {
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
      label: 'Aged Brass Taper',
      values: { colorway: 'aged_brass', accentColor: '', taperHeight: 0.36, dripDensity: 'heavy', hasSnufferAndHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stubby Iron Chamberstick',
      values: { colorway: 'wrought_iron', accentColor: '', taperHeight: 0.24, dripDensity: 'minimal', hasSnufferAndHandle: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Cluster',
      values: { colorway: 'gilded_ivory', accentColor: '', taperHeight: 0.50, dripDensity: 'candelabra_cluster', hasSnufferAndHandle: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Arcane Flame',
      values: { colorway: 'wrought_iron', accentColor: '#00E5FF', taperHeight: 0.40, dripDensity: 'heavy', hasSnufferAndHandle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Minimal Altar Taper',
      values: { colorway: 'gilded_ivory', accentColor: '#FF9E2C', taperHeight: 0.48, dripDensity: 'minimal', hasSnufferAndHandle: true, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'antique_brass_lantern',
    'wax_sealed_scroll_bundle',
    'gothic_table_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, makeStrutBetween, makeVolumetricShellPair,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'wrought_iron', 'gilded_ivory'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const taperHeight = clamp(options.taperHeight, 0.24, 0.52, 0.36);
  const dripDensity = pick(options.dripDensity, ['minimal', 'heavy', 'candelabra_cluster'], 'heavy');
  const hasSnufferAndHandle = options.hasSnufferAndHandle !== undefined ? Boolean(options.hasSnufferAndHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, taperHeight, dripDensity, hasSnufferAndHandle, nightMode, scale: scaleVal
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
    aged_brass:   { metal: '#C69745', trim: '#7A5828', wax: '#F5E6C8', drip: '#FFF3DC', crown: '#FFE5B4', wick: '#2B2623', flame: '#FF9E2C', halo: '#FF6B1A' },
    wrought_iron: { metal: '#3B424C', trim: '#636D7A', wax: '#E8DEC8', drip: '#F4ECD9', crown: '#F7DFC0', wick: '#1F1C1A', flame: '#FF8C24', halo: '#FF551A' },
    gilded_ivory: { metal: '#E0B85A', trim: '#9E7432', wax: '#FFF8EC', drip: '#FFFDF7', crown: '#FFECC7', wick: '#312B26', flame: '#FFB340', halo: '#FF7B24' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const footH = 0.016 * S;
  const rSaucer = 0.145 * S;
  const saucerH = 0.036 * S;
  const saucerFloorY = footH + 0.014 * S;
  const saucerRimY = footH + saucerH;
  const stemBotY = saucerFloorY - 0.006 * S;
  const stemH = 0.112 * S;
  const bobecheY = stemBotY + stemH;
  const rBobeche = 0.068 * S;
  const taperBaseY = bobecheY + 0.004 * S;
  const taperH = taperHeight * S;
  const taperTopY = taperBaseY + taperH;
  const rTaperBot = 0.028 * S;
  const rTaperTop = 0.021 * S;
  const wickBaseY = taperTopY - 0.012 * S;
  const wickH = 0.026 * S;
  const flameBaseY = wickBaseY + wickH - 0.004 * S;
  const flameH = 0.064 * S;
  const rFlame = 0.015 * S;
  const isCluster = dripDensity === 'candelabra_cluster';
  const isHeavyDrip = dripDensity === 'heavy' || isCluster;

  const L = strictLayout({
    S, footH, rSaucer, saucerH, saucerFloorY, saucerRimY,
    stemBotY, stemH, bobecheY, rBobeche,
    taperBaseY, taperH, taperTopY, rTaperBot, rTaperTop,
    wickBaseY, wickH, flameBaseY, flameH, rFlame,
    isCluster, isHeavyDrip, hasSnufferAndHandle
  });

  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_holder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_taper_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matDrip = makeMat('mat_wax_drip', 'primary_surface', {
    color: pal.drip, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
  });
  const matWaxCrown = makeMat('mat_wax_crown_glow', 'primary_surface', {
    color: pal.crown, roughness: 0.34, metalness: 0.02, aoMode: 'warm',
    emissive: flameHex, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.04,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matWick = makeMat('mat_wick_char', 'stone_mineral', {
    color: pal.wick, roughness: 0.90, metalness: 0.02
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF6D6', roughness: 0.10, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.25 : 0.85,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: haloHex, roughness: 0.14, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.48 : 0.30, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer',
    emissive: haloHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.45,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
    if (matByName.mat_taper_wax) matByName.mat_taper_wax.color.set(p.wax);
    if (matByName.mat_wax_drip) matByName.mat_wax_drip.color.set(p.drip);
    if (matByName.mat_wax_crown_glow) {
      matByName.mat_wax_crown_glow.color.set(p.crown);
      setDayEmissive(matByName.mat_wax_crown_glow, fHex, 0.04);
      setNightEmissive(matByName.mat_wax_crown_glow, fHex, 0.42);
    }
    if (matByName.mat_wick_char) matByName.mat_wick_char.color.set(p.wick);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_flame_core, fHex, 2.25);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      matByName.mat_flame_halo.opacity = applied.nightMode ? 0.48 : 0.30;
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.45);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.45);
    }
  });

  const radialMain = lodSeg(24, 14);

  // 1. Chamberstick Saucer Dish (watertight lathe)
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.72, 0],
    [L.rSaucer * 0.86, 0.008 * S],
    [L.rSaucer * 0.98, 0.024 * S],
    [L.rSaucer * 1.03, 0.032 * S],
    [L.rSaucer * 1.00, L.saucerH],
    [L.rSaucer * 0.92, L.saucerH - 0.004 * S],
    [L.rSaucer * 0.80, 0.016 * S],
    [L.rSaucer * 0.36, 0.014 * S],
    [0, 0.014 * S]
  ], radialMain));
  const saucerMesh = markNamedPart(makeMesh('holder_saucer', saucerGeo, matMetal));
  saucerMesh.position.set(0, L.footH, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // 2. Three Sculpted Bun Feet under saucer
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.021 * S, 0.008 * S],
    [0.018 * S, 0.017 * S],
    [0.012 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const foot = makeMesh(`holder_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * L.rSaucer * 0.64, 0, Math.sin(ang) * L.rSaucer * 0.64);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Turned Baluster Stem & Knop
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.044 * S, 0.014 * S],
    [0.028 * S, 0.026 * S],
    [0.022 * S, 0.044 * S],
    [0.036 * S, 0.062 * S],
    [0.038 * S, 0.072 * S],
    [0.024 * S, 0.088 * S],
    [0.020 * S, 0.100 * S],
    [0.032 * S, L.stemH],
    [0, L.stemH]
  ], radialMain));
  const stemMesh = markNamedPart(makeMesh('holder_stem', stemGeo, matMetal));
  stemMesh.position.set(0, L.stemBotY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // 4. Flared Bobèche Wax-Catcher Cup + Beaded Rivets
  const bobecheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.032 * S, -0.008 * S],
    [0.056 * S, 0.006 * S],
    [L.rBobeche, 0.020 * S],
    [L.rBobeche * 0.96, 0.028 * S],
    [L.rBobeche * 0.84, 0.024 * S],
    [0.038 * S, 0.012 * S],
    [0.034 * S, 0.034 * S],
    [0.029 * S, 0.034 * S],
    [0.026 * S, 0.008 * S],
    [0, 0.008 * S]
  ], radialMain));
  const bobecheMesh = markNamedPart(makeMesh('holder_bobeche', bobecheGeo, matMetal));
  bobecheMesh.position.set(0, L.bobecheY, 0);
  animGroup.add(bobecheMesh);
  bobecheGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const r = makeMesh(`bobeche_rivet_${i + 1}`, rivetGeo, matTrim);
    r.position.set(Math.cos(a) * L.rBobeche * 0.95, L.bobecheY + 0.021 * S, Math.sin(a) * L.rBobeche * 0.95);
    animGroup.add(r);
  }
  rivetGeo.dispose();

  // 5. Front Medallion Crest + 256px Circular Guild Decal
  const medPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    medPts.push([Math.cos(a) * 0.021 * S, Math.sin(a) * 0.021 * S]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const medMesh = markNamedPart(makeMesh('holder_medallion', medGeo, matTrim));
  medMesh.position.set(0, L.footH + 0.022 * S, L.rSaucer * 0.96);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_holder_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3B2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B856';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFD27A';
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rOuter * 0.22, cy + Math.sin(ang) * rOuter * 0.22);
      ctx2d.lineTo(cx + Math.cos(ang - 0.18) * rOuter * 0.42, cy + Math.sin(ang - 0.18) * rOuter * 0.42);
      ctx2d.lineTo(cx + Math.cos(ang) * rOuter * 0.68, cy + Math.sin(ang) * rOuter * 0.68);
      ctx2d.lineTo(cx + Math.cos(ang + 0.18) * rOuter * 0.42, cy + Math.sin(ang + 0.18) * rOuter * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('holder_crest_decal', medMesh, matCrestDecal, [0.032 * S, 0.032 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Main Hand-Dipped Wax Taper (watertight lathe with cupped melted top)
  const taperGeo = makeLatheProfile([
    [0, 0],
    [L.rTaperBot * 0.96, 0],
    [L.rTaperBot, L.taperH * 0.08],
    [L.rTaperBot * 0.95, L.taperH * 0.34],
    [L.rTaperBot * 0.88, L.taperH * 0.64],
    [L.rTaperTop * 1.05, L.taperH * 0.88],
    [L.rTaperTop * 1.08, L.taperH * 0.96],
    [L.rTaperTop * 0.94, L.taperH],
    [L.rTaperTop * 0.56, L.taperH - 0.011 * S],
    [0, L.taperH - 0.014 * S]
  ], radialMain);
  const taperMesh = markNamedPart(makeMesh('wax_taper_main', taperGeo, matWax));
  taperMesh.position.set(0, L.taperBaseY, 0);
  animGroup.add(taperMesh);
  taperGeo.dispose();

  // 7. Localized Melted Wax Crown (subtle night subsurface glow <= 10% area)
  const crownGeo = makeSmoothBlob(L.rTaperTop * 1.12, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.14, freq: 3.4,
    scaleX: 1.04, scaleY: 0.42, scaleZ: 1.02, seed: 11
  });
  const crownMesh = markNamedPart(makeMesh('wax_melted_crown', crownGeo, matWaxCrown));
  crownMesh.position.set(0, L.taperTopY - 0.007 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 8. Cascading Sculpted Wax Drips (tapered tubes swelling into teardrop beads)
  const dripSpecs = L.isHeavyDrip ? [
    { az: 0.25, len: 0.58, rTop: 0.0055, rBead: 0.0085 },
    { az: 1.08, len: 0.34, rTop: 0.0048, rBead: 0.0074 },
    { az: 1.95, len: 0.72, rTop: 0.0058, rBead: 0.0092 },
    { az: 2.78, len: 0.44, rTop: 0.0046, rBead: 0.0072 },
    { az: 3.62, len: 0.84, rTop: 0.0055, rBead: 0.0088 },
    { az: 4.55, len: 0.38, rTop: 0.0045, rBead: 0.0070 },
    { az: 5.38, len: 0.64, rTop: 0.0052, rBead: 0.0084 }
  ] : [
    { az: 0.40, len: 0.32, rTop: 0.0050, rBead: 0.0078 },
    { az: 2.35, len: 0.42, rTop: 0.0052, rBead: 0.0080 },
    { az: 4.45, len: 0.28, rTop: 0.0046, rBead: 0.0072 }
  ];

  for (const [idx, d] of dripSpecs.entries()) {
    const dropLen = L.taperH * d.len;
    const pts = [];
    const radii = [];
    const steps = 6;
    for (let sIdx = 0; sIdx <= steps; sIdx++) {
      const u = sIdx / steps;
      const yPos = L.taperTopY - 0.008 * S - u * dropLen;
      const hFrac = Math.max(0, Math.min(1, (yPos - L.taperBaseY) / L.taperH));
      const rSurf = L.rTaperBot + (L.rTaperTop - L.rTaperBot) * hFrac;
      const wobble = Math.sin(u * Math.PI * 2 + idx * 1.3) * 0.08;
      const ang = d.az + wobble;
      const rEmbed = rSurf - 0.0015 * S + (u > 0.78 ? 0.0022 * S : 0);
      pts.push([Math.cos(ang) * rEmbed, yPos, Math.sin(ang) * rEmbed]);
      const rad = u < 0.72
        ? (d.rTop * (1.0 - 0.22 * u)) * S
        : (u < 0.94 ? d.rBead * S : d.rBead * 0.45 * S);
      radii.push(rad);
    }
    const dripGeo = makeTaperedTube(pts, radii, lodSeg(12, 8), lodSeg(8, 6));
    const dripMesh = makeMesh(`wax_drip_${idx + 1}`, dripGeo, matDrip);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // 9. Pooled Wax Puddles in Bobèche & Saucer
  const bobPoolGeo = makeSmoothBlob(L.rBobeche * 0.62, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(8, 6), amp: 0.16, freq: 2.8,
    scaleX: 1.08, scaleY: 0.26, scaleZ: 0.96, seed: 23
  });
  const bobPool = markNamedPart(makeMesh('wax_pool_bobeche', bobPoolGeo, matDrip));
  bobPool.position.set(0.004 * S, L.bobecheY + 0.017 * S, 0.003 * S);
  animGroup.add(bobPool);
  bobPoolGeo.dispose();

  const saucerPoolGeo = makeSmoothBlob(0.048 * S, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.18, freq: 3.1,
    scaleX: 1.25, scaleY: 0.22, scaleZ: 0.92, seed: 37
  });
  const saucerPool = makeMesh('wax_pool_saucer_1', saucerPoolGeo, matDrip);
  saucerPool.position.set(0.042 * S, L.saucerFloorY + 0.004 * S, 0.056 * S);
  animGroup.add(saucerPool);
  saucerPoolGeo.dispose();

  if (L.isHeavyDrip) {
    const spillPts = [
      [Math.cos(0.65) * L.rBobeche * 0.88, L.bobecheY + 0.024 * S, Math.sin(0.65) * L.rBobeche * 0.88],
      [Math.cos(0.65) * L.rBobeche * 1.02, L.bobecheY + 0.016 * S, Math.sin(0.65) * L.rBobeche * 1.02],
      [Math.cos(0.68) * L.rBobeche * 1.01, L.bobecheY - 0.018 * S, Math.sin(0.68) * L.rBobeche * 1.01],
      [Math.cos(0.70) * L.rBobeche * 0.98, L.bobecheY - 0.042 * S, Math.sin(0.70) * L.rBobeche * 0.98]
    ];
    const spillGeo = makeTaperedTube(spillPts, [0.007 * S, 0.006 * S, 0.0055 * S, 0.0085 * S], 10, 7);
    const spillMesh = makeMesh('wax_bobeche_spill_1', spillGeo, matDrip);
    animGroup.add(spillMesh);
    spillGeo.dispose();
  }

  // 10. Charred Braided Wick
  const wickGeo = makeTaperedTube([
    [0, L.wickBaseY, 0],
    [0.0015 * S, L.wickBaseY + L.wickH * 0.55, 0.001 * S],
    [0.0045 * S, L.wickBaseY + L.wickH, 0.002 * S]
  ], [0.0028 * S, 0.0024 * S, 0.0020 * S], 8, 6);
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  // 11. Core Flame Pivot + Volumetric Teardrop Flame Pair
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.004 * S, L.flameBaseY, 0.002 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.003 * S, bobHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.65, L.flameH * 0.12],
    [L.rFlame, L.flameH * 0.30],
    [L.rFlame * 0.86, L.flameH * 0.54],
    [L.rFlame * 0.46, L.flameH * 0.78],
    [L.rFlame * 0.12, L.flameH * 0.94],
    [0, L.flameH]
  ], lodSeg(14, 10));
  const flamePair = makeVolumetricShellPair('candle_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.68,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameGeo.dispose();

  // 12. Optional Companion Stub Tapers (candelabra_cluster structure variant)
  if (L.isCluster) {
    const sideConfigs = [
      { tag: 'l', x: 0.068 * S, z: -0.044 * S, h: 0.115 * S, rBot: 0.019 * S, rTop: 0.015 * S, tiltZ: -0.05, tiltX: -0.03 },
      { tag: 'r', x: -0.066 * S, z: 0.048 * S, h: 0.148 * S, rBot: 0.020 * S, rTop: 0.016 * S, tiltZ: 0.06, tiltX: 0.03 }
    ];
    const sideFlameGeo = makeLatheProfile([
      [0, 0],
      [0.009 * S, 0.012 * S],
      [0.010 * S, 0.022 * S],
      [0.005 * S, 0.036 * S],
      [0, 0.044 * S]
    ], lodSeg(10, 8));

    for (const sc of sideConfigs) {
      const spGeo = makeSmoothBlob(sc.rBot * 1.55, {
        wSeg: 10, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.15, scaleY: 0.28, scaleZ: 1.05, seed: sc.tag === 'l' ? 41 : 53
      });
      const spMesh = makeMesh(`wax_side_pool_${sc.tag}`, spGeo, matDrip);
      spMesh.position.set(sc.x, L.saucerFloorY + 0.005 * S, sc.z);
      animGroup.add(spMesh);
      spGeo.dispose();

      const stGeo = makeLatheProfile([
        [0, 0],
        [sc.rBot, 0],
        [sc.rBot * 0.94, sc.h * 0.50],
        [sc.rTop * 1.04, sc.h * 0.94],
        [sc.rTop * 0.85, sc.h],
        [0, sc.h - 0.008 * S]
      ], lodSeg(14, 10));
      const stMesh = markNamedPart(makeMesh(`wax_taper_side_${sc.tag}`, stGeo, matWax));
      stMesh.position.set(sc.x, L.saucerFloorY - 0.003 * S, sc.z);
      stMesh.rotation.set(sc.tiltX, 0, sc.tiltZ);
      animGroup.add(stMesh);
      stGeo.dispose();

      const topX = sc.x - Math.sin(sc.tiltZ) * sc.h;
      const topY = L.saucerFloorY - 0.003 * S + Math.cos(sc.tiltZ) * Math.cos(sc.tiltX) * sc.h;
      const topZ = sc.z + Math.sin(sc.tiltX) * sc.h;

      const sWick = makeStrutBetween(`side_wick_${sc.tag}`, [topX, topY - 0.006 * S, topZ], [topX, topY + 0.014 * S, topZ], 0.002 * S, matWick, { parent: animGroup });
      sWick.castShadow = false;

      const sFlame = makeMesh(`side_flame_${sc.tag}`, sideFlameGeo, matFlameCore, false);
      sFlame.position.set(topX, topY + 0.012 * S, topZ);
      animGroup.add(sFlame);
    }
    sideFlameGeo.dispose();
  }

  // 13. Optional Chamberstick Finger-Loop Handle & Resting Brass Snuffer (asymmetric hero hardware)
  if (L.hasSnufferAndHandle) {
    const hAng = -Math.PI * 0.75;
    const hCos = Math.cos(hAng);
    const hSin = Math.sin(hAng);
    const loopPts = [
      [hCos * (L.rSaucer * 0.94), L.saucerRimY - 0.004 * S, hSin * (L.rSaucer * 0.94)],
      [hCos * (L.rSaucer + 0.044 * S), L.saucerRimY + 0.024 * S, hSin * (L.rSaucer + 0.044 * S)],
      [hCos * (L.rSaucer + 0.068 * S), L.saucerRimY - 0.002 * S, hSin * (L.rSaucer + 0.068 * S)],
      [hCos * (L.rSaucer + 0.048 * S), L.footH + 0.008 * S, hSin * (L.rSaucer + 0.048 * S)],
      [hCos * (L.rSaucer * 0.88), L.footH + 0.012 * S, hSin * (L.rSaucer * 0.88)]
    ];
    const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.0085 * S, lodSeg(16, 10), 8, {
      profile: 'strap', aspect: 1.55
    }));
    const loopMesh = markNamedPart(makeMesh('holder_handle_loop', loopGeo, matMetal));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const scrollPts = [
      [hCos * (L.rSaucer + 0.026 * S), L.saucerRimY + 0.018 * S, hSin * (L.rSaucer + 0.026 * S)],
      [hCos * (L.rSaucer + 0.012 * S), L.saucerRimY + 0.042 * S, hSin * (L.rSaucer + 0.012 * S)],
      [hCos * (L.rSaucer + 0.032 * S), L.saucerRimY + 0.048 * S, hSin * (L.rSaucer + 0.032 * S)]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.0075 * S, 0.0065 * S, 0.005 * S], 10, 6);
    const scrollMesh = makeMesh('holder_thumb_scroll', scrollGeo, matTrim);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    // Resting Brass Snuffer Cone on Front-Left Rim
    const sAng = Math.PI * 0.28;
    const sX = Math.cos(sAng) * (L.rSaucer * 0.96);
    const sZ = Math.sin(sAng) * (L.rSaucer * 0.96);

    const snufBrk = makeStrutBetween(
      'snuffer_bracket',
      [Math.cos(sAng) * (L.rSaucer * 0.86), L.saucerFloorY + 0.004 * S, Math.sin(sAng) * (L.rSaucer * 0.86)],
      [sX, L.saucerRimY + 0.022 * S, sZ],
      0.006 * S,
      matTrim,
      { parent: animGroup }
    );
    snufBrk.castShadow = true;

    const snufConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.018 * S, 0.008 * S],
      [0.012 * S, 0.030 * S],
      [0.005 * S, 0.046 * S],
      [0, 0.050 * S]
    ], lodSeg(14, 10)));
    const snufCone = markNamedPart(makeMesh('snuffer_cone', snufConeGeo, matMetal));
    snufCone.position.set(sX + 0.016 * S, L.saucerRimY + 0.006 * S, sZ + 0.008 * S);
    snufCone.rotation.set(0.28, 0.4, -0.45);
    animGroup.add(snufCone);
    snufConeGeo.dispose();

    const rodEnd = [sX - 0.058 * S, L.saucerRimY + 0.058 * S, sZ - 0.036 * S];
    makeStrutBetween('snuffer_rod', [sX + 0.024 * S, L.saucerRimY + 0.042 * S, sZ + 0.014 * S], rodEnd, 0.0042 * S, matTrim, {
      embed: 0.008 * S, parent: animGroup
    });

    const finialGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const finial = makeMesh('snuffer_finial', finialGeo, matMetal);
    finial.position.set(rodEnd[0], rodEnd[1], rodEnd[2]);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('vfx_flame', corePivot, [0, L.flameH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.flameBaseY + L.flameH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status'],
    provides: 'prop_small'
  });

  addAutoCollider([saucerMesh, stemMesh, bobecheMesh], {
    name: 'col_holder_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([taperMesh, crownMesh], {
    name: 'col_wax_taper',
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