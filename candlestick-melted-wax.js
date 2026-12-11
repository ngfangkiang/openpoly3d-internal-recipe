// Asset: candlestick_melted_wax | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted chamberstick candlestick with concave melted wax pillar, cascading wax drips,
// volumetric flame pair, optional thumb-ring handle + snuffer, and day/night emissive lighting.

export const meta = {
  id: 'candlestick_melted_wax',
  name: 'Melted Wax Candlestick',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'light_source', 'customizable_colorway'],
  sceneTags: ['candle', 'candlestick', 'wax', 'melted', 'lamp', 'lighting', 'gothic', 'dungeon', 'tavern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flame tip anchor for attaching dynamic fire, ember, or smoke VFX emitters',
    slot_1: 'Front saucer dish tray spot for resting matches, wax seal stamps, or small keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'gothic_iron', 'silver_heirloom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.18,
      max: 0.46,
      step: 0.02
    },
    waxDripLevel: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['minimal', 'moderate', 'heavy']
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
      label: 'Antique Brass Heavy Drip',
      values: {
        colorway: 'antique_brass',
        accentColor: '',
        candleHeight: 0.30,
        waxDripLevel: 'heavy',
        hasSnufferAndHandle: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Short Iron Stub',
      values: {
        colorway: 'gothic_iron',
        accentColor: '',
        candleHeight: 0.18,
        waxDripLevel: 'minimal',
        hasSnufferAndHandle: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Tall Heirloom Pillar',
      values: {
        colorway: 'silver_heirloom',
        accentColor: '',
        candleHeight: 0.44,
        waxDripLevel: 'heavy',
        hasSnufferAndHandle: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Midnight Hearth Glow',
      values: {
        colorway: 'antique_brass',
        accentColor: '#FF9E2C',
        candleHeight: 0.32,
        waxDripLevel: 'moderate',
        hasSnufferAndHandle: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Arcane Crypt Taper',
      values: {
        colorway: 'gothic_iron',
        accentColor: '#00E5FF',
        candleHeight: 0.24,
        waxDripLevel: 'moderate',
        hasSnufferAndHandle: false,
        nightMode: true,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'wall_mounted_sconce',
    'brass_oil_lantern',
    'wax_seal_stamp_kit',
    'iron_candelabra_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'gothic_iron', 'silver_heirloom'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.18, 0.46, 0.30);
  const waxDripLevel = pick(options.waxDripLevel, ['minimal', 'moderate', 'heavy'], 'heavy');
  const hasSnufferAndHandle = options.hasSnufferAndHandle !== undefined ? Boolean(options.hasSnufferAndHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, waxDripLevel, hasSnufferAndHandle, nightMode, scale: scaleVal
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
      metal: '#D4A24C',
      trim: '#8A6228',
      wax: '#FFF2DC',
      drip: '#F3DFB8',
      felt: '#63222B',
      flame: '#FF9E2C'
    },
    gothic_iron: {
      metal: '#3E4550',
      trim: '#262B33',
      wax: '#EFE3C8',
      drip: '#DFCFA8',
      felt: '#3E1F2E',
      flame: '#FF8A2B'
    },
    silver_heirloom: {
      metal: '#C2CCD8',
      trim: '#7C8896',
      wax: '#FAF6EE',
      drip: '#EDE6D8',
      felt: '#263B59',
      flame: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const feltH = 0.006 * S;
  const rSaucer = 0.145 * S;
  const saucerBaseY = feltH;
  const saucerRimY = saucerBaseY + 0.042 * S;
  const saucerFloorY = saucerBaseY + 0.014 * S;
  const stemBaseY = saucerFloorY - 0.004 * S;
  const stemH = 0.108 * S;
  const stemTopY = stemBaseY + stemH;
  const rBobeche = 0.074 * S;
  const bobecheY = stemTopY;
  const cupTopY = bobecheY + 0.044 * S;
  const rCandle = 0.044 * S;
  const candleBaseY = bobecheY + 0.012 * S;
  const candleH = candleHeight * S;
  const candleTopY = candleBaseY + candleH;
  const craterDepth = 0.015 * S;
  const wickH = 0.026 * S;
  const flameBaseY = candleTopY - craterDepth + wickH * 0.72;
  const flameH = 0.072 * S;
  const rFlame = 0.021 * S;
  const dripTier = waxDripLevel === 'heavy' ? 2 : (waxDripLevel === 'moderate' ? 1 : 0);

  const L = strictLayout({
    S, feltH, rSaucer, saucerBaseY, saucerRimY, saucerFloorY,
    stemBaseY, stemH, stemTopY, rBobeche, bobecheY, cupTopY,
    rCandle, candleBaseY, candleH, candleTopY, craterDepth,
    wickH, flameBaseY, flameH, rFlame, dripTier, hasSnufferAndHandle
  });

  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.27,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_holder_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microTexture: true,
    microKind: 'metal'
  });
  const matWax = makeMat('mat_wax_body', 'primary_surface', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.84,
    aoTop: 1.04
  });
  const matDrip = makeMat('mat_wax_drip', 'primary_surface', {
    color: pal.drip,
    roughness: 0.34,
    metalness: 0.02,
    aoMode: 'warm',
    aoBottom: 0.86,
    aoTop: 1.03
  });
  const matFelt = makeMat('mat_felt_pad', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matWick = makeMat('mat_candle_wick', 'stone_mineral', {
    color: '#282220',
    roughness: 0.90,
    metalness: 0.0
  });
  const matMoltenWell = makeMat('mat_molten_well', 'emissive_core', {
    color: '#FFE7BD',
    roughness: 0.18,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF4C2',
    roughness: 0.12,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const flameAlphaTex = makeVfxAlphaGradient('stylized_flame', {
    size: 128,
    steps: 4,
    seed: 19,
    colorRamp: ['#FFF6CC', flameHex, '#FF6A1A', '#8A1C08']
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex,
    map: flameAlphaTex,
    transparent: true,
    opacity: nightMode ? 0.56 : 0.28,
    depthWrite: false,
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
    if (matByName.mat_wax_body) matByName.mat_wax_body.color.set(p.wax);
    if (matByName.mat_wax_drip) matByName.mat_wax_drip.color.set(p.drip);
    if (matByName.mat_felt_pad) matByName.mat_felt_pad.color.set(p.felt);
    if (matByName.mat_molten_well) {
      setDayEmissive(matByName.mat_molten_well, fHex, 0.16);
      setNightEmissive(matByName.mat_molten_well, fHex, 0.85);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.65);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      matByName.mat_flame_halo.opacity = isNight ? 0.56 : 0.28;
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.42);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.45);
    }
  });

  const latheSegs = lodSeg(22, 14);

  // 1. Felt underside pad (watertight base resting at y = 0)
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.72, 0],
    [L.rSaucer * 0.74, L.feltH * 0.5],
    [L.rSaucer * 0.70, L.feltH],
    [0, L.feltH]
  ], latheSegs);
  const feltMesh = makeMesh('candlestick_felt_pad', feltGeo, matFelt);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // 2. Sculpted chamberstick saucer dish (watertight lathe)
  const saucerGeo = makeLatheProfile([
    [0, L.saucerBaseY],
    [L.rSaucer * 0.76, L.saucerBaseY],
    [L.rSaucer * 0.90, L.saucerBaseY + 0.010 * S],
    [L.rSaucer * 0.98, L.saucerBaseY + 0.028 * S],
    [L.rSaucer * 1.02, L.saucerRimY - 0.004 * S],
    [L.rSaucer * 0.99, L.saucerRimY + 0.004 * S],
    [L.rSaucer * 0.92, L.saucerRimY + 0.002 * S],
    [L.rSaucer * 0.87, L.saucerRimY - 0.010 * S],
    [L.rSaucer * 0.76, L.saucerFloorY + 0.003 * S],
    [L.rSaucer * 0.32, L.saucerFloorY],
    [0, L.saucerFloorY]
  ], latheSegs);
  const saucerMesh = markNamedPart(makeMesh('candlestick_saucer', saucerGeo, matMetal));
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  // Outer decorative trim ring around saucer shoulder
  const saucerBandGeo = new THREE.TorusGeometry(L.rSaucer * 0.985, 0.0055 * S, 8, latheSegs);
  const saucerBand = makeMesh('candlestick_saucer_rim_band', saucerBandGeo, matTrim);
  saucerBand.rotation.x = Math.PI / 2;
  saucerBand.position.y = L.saucerRimY - 0.006 * S;
  animGroup.add(saucerBand);
  saucerBandGeo.dispose();

  // 4 chunky ball feet seated under the saucer bevel (y >= 0.001 * S so base stays flat)
  const rFoot = 0.013 * S;
  const footGeo = new THREE.SphereGeometry(rFoot, 10, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`candlestick_foot_${i + 1}`, footGeo, matTrim);
    foot.scale.set(1.15, 0.75, 1.15);
    foot.position.set(
      Math.cos(ang) * L.rSaucer * 0.78,
      L.feltH + rFoot * 0.55,
      Math.sin(ang) * L.rSaucer * 0.78
    );
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front decorative medallion plaque on saucer rim (+Z) with hallmarked crest decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.028 * S, 0.016 * S],
      [0.028 * S, 0.016 * S],
      [0.022 * S, -0.014 * S],
      [0, -0.022 * S],
      [-0.022 * S, -0.014 * S]
    ],
    0.014 * S,
    0.0035 * S,
    { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('candlestick_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.saucerRimY - 0.014 * S, L.rSaucer * 0.96);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matHallmarkDecal = makeCanvasDecal('mat_candlestick_hallmark', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7D26B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.52, w * 0.5, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.52, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('M', w * 0.5, h * 0.62, w * 0.45);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('candlestick_hallmark_decal', plaqueMesh, matHallmarkDecal, [0.028 * S, 0.028 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Turned baluster stem with central knop (watertight lathe)
  const stemGeo = makeLatheProfile([
    [0, L.stemBaseY],
    [0.052 * S, L.stemBaseY],
    [0.048 * S, L.stemBaseY + 0.014 * S],
    [0.032 * S, L.stemBaseY + 0.026 * S],
    [0.024 * S, L.stemBaseY + 0.040 * S],
    [0.040 * S, L.stemBaseY + 0.056 * S],
    [0.042 * S, L.stemBaseY + 0.066 * S],
    [0.025 * S, L.stemBaseY + 0.082 * S],
    [0.022 * S, L.stemBaseY + 0.094 * S],
    [0.034 * S, L.stemTopY + 0.010 * S],
    [0, L.stemTopY + 0.010 * S]
  ], latheSegs);
  const stemMesh = markNamedPart(makeMesh('candlestick_stem', stemGeo, matMetal));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // Accent collar rings on stem knop and base
  const knopRingGeo = new THREE.TorusGeometry(0.041 * S, 0.005 * S, 8, latheSegs);
  const knopRing = makeMesh('candlestick_knop_ring', knopRingGeo, matTrim);
  knopRing.rotation.x = Math.PI / 2;
  knopRing.position.y = L.stemBaseY + 0.061 * S;
  animGroup.add(knopRing);
  knopRingGeo.dispose();

  // 4. Flared bobeche drip pan & candle socket cup (watertight lathe)
  const bobecheGeo = makeLatheProfile([
    [0, L.bobecheY - 0.006 * S],
    [0.036 * S, L.bobecheY - 0.004 * S],
    [L.rBobeche * 0.82, L.bobecheY + 0.006 * S],
    [L.rBobeche * 1.02, L.bobecheY + 0.018 * S],
    [L.rBobeche * 1.00, L.bobecheY + 0.025 * S],
    [L.rBobeche * 0.86, L.bobecheY + 0.020 * S],
    [L.rCandle + 0.012 * S, L.bobecheY + 0.014 * S],
    [L.rCandle + 0.011 * S, L.cupTopY],
    [L.rCandle + 0.005 * S, L.cupTopY + 0.004 * S],
    [L.rCandle - 0.004 * S, L.cupTopY - 0.002 * S],
    [L.rCandle - 0.004 * S, L.bobecheY + 0.010 * S],
    [0, L.bobecheY + 0.010 * S]
  ], latheSegs);
  const bobecheMesh = markNamedPart(makeMesh('candlestick_bobeche', bobecheGeo, matMetal));
  animGroup.add(bobecheMesh);
  bobecheGeo.dispose();

  // Chunky 1.5x decorative brass bosses around bobeche rim
  const bossGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const boss = makeMesh(`candlestick_bobeche_boss_${i + 1}`, bossGeo, matTrim);
    boss.position.set(
      Math.cos(ang) * (L.rBobeche * 0.96),
      L.bobecheY + 0.018 * S,
      Math.sin(ang) * (L.rBobeche * 0.96)
    );
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // 5. Sculpted melted wax pillar candle with organic waist & concave top crater (watertight lathe)
  const candleGeo = makeLatheProfile([
    [0, L.candleBaseY],
    [L.rCandle * 0.96, L.candleBaseY],
    [L.rCandle * 1.01, L.candleBaseY + L.candleH * 0.16],
    [L.rCandle * 0.98, L.candleBaseY + L.candleH * 0.42],
    [L.rCandle * 1.03, L.candleBaseY + L.candleH * 0.68],
    [L.rCandle * 1.06, L.candleBaseY + L.candleH * 0.88],
    [L.rCandle * 1.04, L.candleTopY - 0.004 * S],
    [L.rCandle * 0.92, L.candleTopY + 0.003 * S],
    [L.rCandle * 0.72, L.candleTopY - 0.003 * S],
    [L.rCandle * 0.44, L.candleTopY - L.craterDepth * 0.85],
    [0, L.candleTopY - L.craterDepth]
  ], latheSegs);
  const candleMesh = markNamedPart(makeMesh('candle_wax_pillar', candleGeo, matWax));
  animGroup.add(candleMesh);
  candleGeo.dispose();

  // 6. Molten wax pool inside the concave top crater
  const wellGeo = makeLatheProfile([
    [0, L.candleTopY - L.craterDepth - 0.002 * S],
    [L.rCandle * 0.64, L.candleTopY - L.craterDepth + 0.002 * S],
    [L.rCandle * 0.66, L.candleTopY - L.craterDepth + 0.006 * S],
    [L.rCandle * 0.30, L.candleTopY - L.craterDepth + 0.007 * S],
    [0, L.candleTopY - L.craterDepth + 0.006 * S]
  ], lodSeg(16, 10));
  const wellMesh = markNamedPart(makeMesh('candle_molten_well', wellGeo, matMoltenWell, false));
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // 7. Organic melted wax rim collar hugging the top edge
  const collarPts = [];
  const collarRadii = [];
  const collarCount = 16;
  for (let i = 0; i < collarCount; i++) {
    const a = (i / collarCount) * Math.PI * 2;
    const wave = Math.sin(a * 3.0 + 0.6) * 0.0045 * S + Math.cos(a * 5.0) * 0.0022 * S;
    const rRing = L.rCandle * 0.96 + wave * 0.5;
    collarPts.push([
      Math.cos(a) * rRing,
      L.candleTopY - 0.004 * S + wave,
      Math.sin(a) * rRing
    ]);
    collarRadii.push((0.0085 + (i % 3) * 0.0018) * S);
  }
  const collarGeo = makeTaperedTube(collarPts, collarRadii, lodSeg(24, 14), lodSeg(8, 6), { closed: true });
  const collarMesh = markNamedPart(makeMesh('wax_rim_collar', collarGeo, matDrip));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 8. Cascading melted wax drip tendrils (scales with waxDripLevel)
  const pillarDripSpecs = [
    { ang: 0.35, lenRatio: 0.58, rTop: 0.0085, rTip: 0.0110, twist: 0.08 },
    { ang: 1.42, lenRatio: 0.36, rTop: 0.0075, rTip: 0.0095, twist: -0.06 },
    { ang: 2.55, lenRatio: 0.68, rTop: 0.0090, rTip: 0.0115, twist: 0.05 },
    { ang: 4.10, lenRatio: 0.44, rTop: 0.0080, rTip: 0.0102, twist: -0.07 },
    { ang: 0.92, lenRatio: 0.82, rTop: 0.0092, rTip: 0.0118, twist: 0.04 },
    { ang: 3.30, lenRatio: 0.52, rTop: 0.0078, rTip: 0.0098, twist: -0.05 },
    { ang: 5.25, lenRatio: 0.76, rTop: 0.0088, rTip: 0.0112, twist: 0.06 }
  ];
  const activePillarDrips = L.dripTier === 0 ? 4 : 7;

  for (let i = 0; i < activePillarDrips; i++) {
    const spec = pillarDripSpecs[i];
    const dLen = L.candleH * spec.lenRatio;
    const yStart = L.candleTopY - 0.004 * S;
    const rEmbed = L.rCandle * 0.96;
    const rOuter = L.rCandle * 1.045;
    const pts = [];
    const segs = 5;
    for (let k = 0; k <= segs; k++) {
      const t = k / segs;
      const a = spec.ang + Math.sin(t * Math.PI) * spec.twist;
      const rad = k === 0 ? rEmbed : (rOuter + Math.sin(t * Math.PI * 0.85) * 0.0035 * S);
      pts.push([
        Math.cos(a) * rad,
        yStart - t * dLen,
        Math.sin(a) * rad
      ]);
    }
    const radii = [
      spec.rTop * S,
      spec.rTop * 0.78 * S,
      spec.rTop * 0.68 * S,
      spec.rTop * 0.74 * S,
      spec.rTip * S,
      spec.rTip * 0.45 * S
    ];
    const dripGeo = makeTaperedTube(pts, radii, lodSeg(10, 6), lodSeg(8, 6));
    const dripMesh = makeMesh(`wax_pillar_drip_${i + 1}`, dripGeo, matDrip);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  // Moderate & Heavy: bobeche wax pool + saucer wax spills
  if (L.dripTier >= 1) {
    const bobechePoolGeo = makeSmoothBlob(0.032 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.15, seed: 11
    });
    const bobechePool = markNamedPart(makeMesh('wax_bobeche_pool', bobechePoolGeo, matDrip));
    bobechePool.position.set(0.022 * S, L.bobecheY + 0.021 * S, 0.026 * S);
    animGroup.add(bobechePool);
    bobechePoolGeo.dispose();
  }

  if (L.dripTier >= 2) {
    // 2 dramatic wax icicle drips cascading over the bobeche lip
    const overhangSpecs = [
      { ang: 0.65, drop: 0.056 * S, rTip: 0.0095 * S },
      { ang: 2.85, drop: 0.044 * S, rTip: 0.0085 * S }
    ];
    for (let i = 0; i < overhangSpecs.length; i++) {
      const ov = overhangSpecs[i];
      const ca = Math.cos(ov.ang);
      const sa = Math.sin(ov.ang);
      const ovPts = [
        [ca * (L.rBobeche * 0.72), L.bobecheY + 0.020 * S, sa * (L.rBobeche * 0.72)],
        [ca * (L.rBobeche * 0.98), L.bobecheY + 0.024 * S, sa * (L.rBobeche * 0.98)],
        [ca * (L.rBobeche * 1.03), L.bobecheY + 0.012 * S, sa * (L.rBobeche * 1.03)],
        [ca * (L.rBobeche * 1.01), L.bobecheY + 0.012 * S - ov.drop * 0.62, sa * (L.rBobeche * 1.01)],
        [ca * (L.rBobeche * 1.00), L.bobecheY + 0.012 * S - ov.drop, sa * (L.rBobeche * 1.00)]
      ];
      const ovRadii = [0.008 * S, 0.0075 * S, 0.0062 * S, ov.rTip, ov.rTip * 0.42];
      const ovGeo = makeTaperedTube(ovPts, ovRadii, lodSeg(10, 6), lodSeg(8, 6));
      const ovMesh = makeMesh(`wax_bobeche_icicle_${i + 1}`, ovGeo, matDrip);
      animGroup.add(ovMesh);
      ovGeo.dispose();
    }

    // Pooled melted wax puddles resting inside the lower saucer dish
    const saucerPoolSpecs = [
      { x: 0.046 * S, z: 0.048 * S, r: 0.026 * S, sx: 1.32, sz: 0.96, seed: 23 },
      { x: -0.052 * S, z: 0.032 * S, r: 0.021 * S, sx: 1.15, sz: 1.28, seed: 37 },
      { x: 0.018 * S, z: -0.062 * S, r: 0.016 * S, sx: 1.20, sz: 1.05, seed: 41 }
    ];
    for (let i = 0; i < saucerPoolSpecs.length; i++) {
      const sp = saucerPoolSpecs[i];
      const spGeo = makeSmoothBlob(sp.r, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: sp.sx, scaleY: 0.28, scaleZ: sp.sz, seed: sp.seed
      });
      const spMesh = makeMesh(`wax_saucer_pool_${i + 1}`, spGeo, matDrip);
      spMesh.position.set(sp.x, L.saucerFloorY + sp.r * 0.20, sp.z);
      spMesh.rotation.y = (rand() - 0.5) * 0.6;
      animGroup.add(spMesh);
      spGeo.dispose();
    }
  }

  // 9. Curved charred candle wick
  const wickPts = [
    [0, L.candleTopY - L.craterDepth - 0.004 * S, 0],
    [0.0015 * S, L.candleTopY - L.craterDepth + L.wickH * 0.45, 0.001 * S],
    [0.0045 * S, L.candleTopY - L.craterDepth + L.wickH, 0.002 * S]
  ];
  const wickGeo = makeTaperedTube(wickPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 6, 6);
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  // 10. Volumetric flame pair under zeroed flame_pivot
  const flamePivot = markNamedPart(mountPivotAtLocal('flame_pivot', animGroup, [0.003 * S, L.flameBaseY, 0.0015 * S], {
    role: 'vfx_flame',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.2, swayAmpDeg: 4, swayHz: 1.8 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.58, L.flameH * 0.12],
    [L.rFlame * 1.00, L.flameH * 0.30],
    [L.rFlame * 0.88, L.flameH * 0.52],
    [L.rFlame * 0.52, L.flameH * 0.74],
    [L.rFlame * 0.20, L.flameH * 0.90],
    [0, L.flameH]
  ], lodSeg(16, 10));
  const flamePair = makeVolumetricShellPair('candle_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.62,
    gltfSafeOpaqueCore: true
  });
  flamePivot.add(flamePair.group);
  flameGeo.dispose();

  // 11. Conditional ornate finger-loop handle (-X) + resting brass candle snuffer (+X)
  if (L.hasSnufferAndHandle) {
    const handlePts = [
      [-L.rSaucer * 0.88, L.saucerRimY - 0.006 * S, 0],
      [-L.rSaucer * 1.24, L.saucerRimY + 0.022 * S, 0],
      [-L.rSaucer * 1.44, L.saucerRimY + 0.002 * S, 0],
      [-L.rSaucer * 1.42, L.saucerBaseY + 0.018 * S, 0],
      [-L.rSaucer * 1.18, L.saucerBaseY + 0.008 * S, 0],
      [-L.rSaucer * 0.86, L.saucerBaseY + 0.016 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0095 * S, lodSeg(18, 12), lodSeg(8, 6), {
      profile: 'strap',
      aspect: 1.75,
      normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('candlestick_finger_handle', handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.018 * S, 0.014 * S],
        [0.018 * S, 0.014 * S],
        [0.024 * S, -0.006 * S],
        [0, -0.016 * S],
        [-0.024 * S, -0.006 * S]
      ],
      0.010 * S,
      0.003 * S,
      { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }
    ));
    const thumbRest = makeMesh('candlestick_thumb_rest', thumbRestGeo, matTrim);
    thumbRest.position.set(-L.rSaucer * 1.22, L.saucerRimY + 0.028 * S, 0);
    thumbRest.rotation.z = 0.28;
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    // Snuffer cradle bracket mounted on +X rim
    const cradlePost = makeStrutBetween(
      'candlestick_snuffer_cradle',
      [L.rSaucer * 0.88, L.saucerRimY - 0.012 * S, -0.012 * S],
      [L.rSaucer * 1.06, L.saucerRimY + 0.036 * S, -0.018 * S],
      [0.007 * S, 0.0055 * S],
      matTrim,
      { embed: 0.008 * S, parent: animGroup }
    );
    markNamedPart(cradlePost);

    // Sculpted conical brass candle snuffer bell resting on the cradle
    const snufferBellGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.028 * S, 0.005 * S],
      [0.022 * S, 0.008 * S],
      [0.015 * S, 0.032 * S],
      [0.009 * S, 0.048 * S],
      [0.011 * S, 0.056 * S],
      [0, 0.062 * S]
    ], lodSeg(16, 10));
    const snufferBell = markNamedPart(makeMesh('candlestick_snuffer_bell', snufferBellGeo, matMetal));
    snufferBell.position.set(L.rSaucer * 1.12, L.saucerRimY + 0.008 * S, 0.016 * S);
    snufferBell.rotation.set(0.18, 0, -0.34);
    animGroup.add(snufferBell);
    snufferBellGeo.dispose();

    // Curved snuffer wand bridging bell to cradle
    const snufferArmPts = [
      [L.rSaucer * 1.15, L.saucerRimY + 0.052 * S, 0.008 * S],
      [L.rSaucer * 1.12, L.saucerRimY + 0.046 * S, -0.016 * S],
      [L.rSaucer * 1.04, L.saucerRimY + 0.034 * S, -0.024 * S],
      [L.rSaucer * 0.96, L.saucerRimY + 0.012 * S, -0.042 * S]
    ];
    const snufferArmGeo = makeTaperedTube(snufferArmPts, [0.0045 * S, 0.0042 * S, 0.0040 * S, 0.0055 * S], lodSeg(10, 6), 6);
    const snufferArm = makeMesh('candlestick_snuffer_arm', snufferArmGeo, matTrim);
    animGroup.add(snufferArm);
    snufferArmGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('top_stack', flamePivot, [0, L.flameH * 0.55, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.saucerFloorY + 0.004 * S, L.rSaucer * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(saucerMesh, {
    name: 'col_candlestick_saucer',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stemMesh, bobecheMesh, candleMesh], {
    name: 'col_candlestick_pillar',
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