// Asset: card_oil_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'card_oil_lamp',
  name: 'Card Oil Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'oil_lamp', 'card', 'lighting', 'lantern', 'tabletop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Wick flame emitter anchor inside the glass chimney for fire particles or point light',
    top_stack: 'Top finial crown anchor for overhead suspension hooks or hanging chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'crimson_court', 'midnight_spade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    hasCardGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideReflector: {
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
      label: 'Royal Brass Card Lamp',
      values: { colorway: 'royal_brass', accentColor: '', lampHeight: 0.58, hasCardGuard: true, hasSideReflector: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Table Oil Lamp',
      values: { colorway: 'midnight_spade', accentColor: '', lampHeight: 0.44, hasCardGuard: false, hasSideReflector: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Parlor Lamp',
      values: { colorway: 'crimson_court', accentColor: '', lampHeight: 0.76, hasCardGuard: true, hasSideReflector: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lit Night Tavern Lamp',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', lampHeight: 0.62, hasCardGuard: true, hasSideReflector: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Chimney Reflector Lamp',
      values: { colorway: 'crimson_court', accentColor: '#00E5FF', lampHeight: 0.52, hasCardGuard: false, hasSideReflector: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_card_table',
    'playing_card_deck',
    'brass_candlestick',
    'wall_mounted_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'crimson_court', 'midnight_spade'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.44, 0.76, 0.58);
  const hasCardGuard = options.hasCardGuard !== undefined ? Boolean(options.hasCardGuard) : true;
  const hasSideReflector = options.hasSideReflector !== undefined ? Boolean(options.hasSideReflector) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasCardGuard, hasSideReflector, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_brass:    { enamel: '#2A4E6C', brass: '#D4A24C', iron: '#3A414A', wood: '#6E4726', suit: '#C93B4B', flame: '#FF9E2C', halo: '#FFD36E' },
    crimson_court:  { enamel: '#9E2A3B', brass: '#E2B659', iron: '#352D32', wood: '#5A3A22', suit: '#262B34', flame: '#FF9E2C', halo: '#FFC966' },
    midnight_spade: { enamel: '#2E3648', brass: '#B8C4D0', iron: '#252A33', wood: '#4D3627', suit: '#D4A24C', flame: '#FF9E2C', halo: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.018 * S;
  const baseH = 0.068 * S;
  const rBase = 0.118 * S;
  const fountBotY = footH + baseH - 0.010 * S;
  const fountH = 0.128 * S;
  const fountMidY = fountBotY + fountH * 0.50;
  const fountTopY = fountBotY + fountH;
  const rFount = 0.124 * S;
  const burnerBotY = fountTopY - 0.010 * S;
  const burnerH = 0.052 * S;
  const burnerTopY = burnerBotY + burnerH;
  const rBurner = 0.056 * S;
  const chimneyBotY = burnerTopY - 0.012 * S;
  const guardCapH = hasCardGuard ? 0.062 * S : 0.010 * S;
  const chimneyH = Math.max(0.18 * S, totalH - chimneyBotY - guardCapH);
  const chimneyTopY = chimneyBotY + chimneyH;
  const rChBot = 0.044 * S;
  const rChBelly = 0.072 * S;
  const rChNeck = 0.036 * S;
  const rChTop = 0.042 * S;
  const flameBaseY = burnerTopY + 0.018 * S;
  const flameH = 0.076 * S;
  const rBoss = 0.035 * S;
  const rWheel = 0.022 * S;
  const rReflector = 0.070 * S;
  const reflectorY = flameBaseY + flameH * 0.52;
  const reflectorZ = -(rChBelly + 0.038 * S);
  const topAnchorY = hasCardGuard ? chimneyTopY + 0.058 * S : chimneyTopY;

  const L = strictLayout({
    S, totalH, footH, baseH, rBase,
    fountBotY, fountH, fountMidY, fountTopY, rFount,
    burnerBotY, burnerH, burnerTopY, rBurner,
    chimneyBotY, chimneyH, chimneyTopY, rChBot, rChBelly, rChNeck, rChTop,
    flameBaseY, flameH, rBoss, rWheel, rReflector, reflectorY, reflectorZ, topAnchorY
  });

  const matEnamel = makeMat('mat_lamp_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matSuit = makeMat('mat_lamp_suit', 'secondary_trim', {
    color: pal.suit, roughness: 0.28, metalness: 0.14
  });
  const matWick = makeMat('mat_lamp_wick', 'cloth_accent', {
    color: '#EDE2C8', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#E6F5FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matFlameCore = makeMat('mat_lamp_flame_core', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_lamp_flame_halo', 'emissive_core', {
    color: haloHex, roughness: 0.18, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.40 : 0.20, depthWrite: false,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.22,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_suit) matByName.mat_lamp_suit.color.set(p.suit);
    if (matByName.mat_lamp_flame_core) {
      setDayEmissive(matByName.mat_lamp_flame_core, fHex, 0.42);
      setNightEmissive(matByName.mat_lamp_flame_core, fHex, 1.85);
    }
    if (matByName.mat_lamp_flame_halo) {
      matByName.mat_lamp_flame_halo.color.set(hHex);
      matByName.mat_lamp_flame_halo.opacity = applied.nightMode ? 0.40 : 0.20;
      setDayEmissive(matByName.mat_lamp_flame_halo, hHex, 0.22);
      setNightEmissive(matByName.mat_lamp_flame_halo, hHex, 1.25);
    }
  });

  // 1. Stepped Pedestal Base & Leveling Feet
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.baseH * 0.16],
    [L.rBase * 0.96, L.baseH * 0.34],
    [L.rBase * 0.80, L.baseH * 0.56],
    [L.rBase * 0.62, L.baseH * 0.78],
    [L.rBase * 0.72, L.baseH],
    [0, L.baseH]
  ], 22));
  const baseMesh = markNamedPart(makeMesh('lamp_pedestal_base', baseGeo, matBrass));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const woodRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.93, 0],
    [L.rBase * 0.96, 0.012 * S],
    [L.rBase * 0.88, 0.024 * S],
    [0, 0.024 * S]
  ], 20);
  const woodRing = makeMesh('lamp_base_wood_collar', woodRingGeo, matWood);
  woodRing.position.set(0, L.footH + L.baseH * 0.14, 0);
  animGroup.add(woodRing);
  woodRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, L.footH * 0.55],
    [0.016 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const foot = makeMesh(`lamp_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, 0, Math.sin(ang) * L.rBase * 0.78);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Bulbous Lacquered Oil Fount, Equatorial Belt & Rivets
  const fountGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.66, 0],
    [L.rFount * 0.92, L.fountH * 0.24],
    [L.rFount, L.fountH * 0.50],
    [L.rFount * 0.92, L.fountH * 0.76],
    [L.rBurner * 1.18, L.fountH * 0.94],
    [L.rBurner * 0.96, L.fountH],
    [0, L.fountH]
  ], 24);
  const fountMesh = markNamedPart(makeMesh('lamp_oil_fount', fountGeo, matEnamel));
  fountMesh.position.set(0, L.fountBotY, 0);
  animGroup.add(fountMesh);
  fountGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFount - 0.006 * S, -0.014 * S],
    [L.rFount + 0.009 * S, -0.010 * S],
    [L.rFount + 0.011 * S, 0],
    [L.rFount + 0.009 * S, 0.010 * S],
    [L.rFount - 0.006 * S, 0.014 * S],
    [L.rFount - 0.006 * S, -0.014 * S]
  ], 24));
  const beltMesh = markNamedPart(makeMesh('lamp_fount_belt', beltGeo, matBrass));
  beltMesh.position.set(0, L.fountMidY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`lamp_belt_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rFount + 0.010 * S), L.fountMidY, Math.sin(ang) * (L.rFount + 0.010 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Front Circular Royal Card-Suit Medallion Boss & Decal
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rBoss * 1.06, -0.014 * S],
    [L.rBoss * 1.08, 0.006 * S],
    [L.rBoss, 0.016 * S],
    [0, 0.016 * S]
  ], 18));
  const bossMesh = markNamedPart(makeMesh('lamp_front_card_boss', bossGeo, matBrass));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.fountMidY, L.rFount - 0.004 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const matCardDecal = makeCanvasDecal('mat_lamp_card_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262B34';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.bezierCurveTo(cx + 52, cy - 8, cx + 44, cy + 32, cx + 10, cy + 20);
    ctx2d.lineTo(cx + 18, cy + 48);
    ctx2d.lineTo(cx - 18, cy + 48);
    ctx2d.lineTo(cx - 10, cy + 20);
    ctx2d.bezierCurveTo(cx - 44, cy + 32, cx - 52, cy - 8, cx, cy - 52);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A', cx, cy + 2, 40);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

  mountSurfaceDecal('lamp_card_medallion_decal', bossMesh, matCardDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Asymmetric Oil Filler Cap (-X, +Z Shoulder)
  const fillerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.016 * S, -0.012 * S],
    [0.015 * S, 0.016 * S],
    [0.021 * S, 0.020 * S],
    [0.021 * S, 0.032 * S],
    [0.012 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 14));
  const fillerCap = markNamedPart(makeMesh('lamp_oil_filler_cap', fillerGeo, matBrass));
  fillerCap.position.set(-L.rFount * 0.62, L.fountTopY - 0.024 * S, L.rFount * 0.44);
  fillerCap.rotation.set(0.32, 0, 0.42);
  animGroup.add(fillerCap);
  fillerGeo.dispose();

  // Asymmetric Curved Carry Finger-Loop Handle (+X Side)
  const handleGeo = makeTaperedTube([
    [L.rFount * 0.84, L.fountMidY + 0.030 * S, 0],
    [L.rFount + 0.056 * S, L.fountMidY + 0.028 * S, 0],
    [L.rFount + 0.072 * S, L.fountMidY - 0.012 * S, 0],
    [L.rFount + 0.044 * S, L.fountBotY - 0.004 * S, 0],
    [L.rBase * 0.72, L.footH + L.baseH * 0.45, 0]
  ], 0.011 * S, 18, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1] });
  const carryHandle = markNamedPart(makeMesh('lamp_carry_handle', handleGeo, matBrass));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const handleMountTop = makeMesh('lamp_handle_mount_top', bracketGeo, matIron);
  handleMountTop.position.set(L.rFount * 0.88, L.fountMidY + 0.030 * S, 0);
  animGroup.add(handleMountTop);
  const handleMountBot = makeMesh('lamp_handle_mount_bot', bracketGeo, matIron);
  handleMountBot.position.set(L.rBase * 0.78, L.footH + L.baseH * 0.45, 0);
  animGroup.add(handleMountBot);
  bracketGeo.dispose();

  // 3. Burner Collar, Scalloped Gallery & Wick Thumbwheel
  const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBurner * 1.12, 0],
    [L.rBurner * 1.16, L.burnerH * 0.25],
    [L.rBurner * 0.94, L.burnerH * 0.52],
    [L.rBurner * 1.06, L.burnerH * 0.82],
    [L.rBurner * 0.98, L.burnerH],
    [0, L.burnerH]
  ], 22));
  const burnerMesh = markNamedPart(makeMesh('lamp_burner_collar', burnerGeo, matBrass));
  burnerMesh.position.set(0, L.burnerBotY, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const prong = makeMesh(`lamp_gallery_prong_${i + 1}`, prongGeo, matBrass);
    prong.position.set(Math.cos(ang) * (L.rChBot + 0.005 * S), L.burnerTopY + 0.008 * S, Math.sin(ang) * (L.rChBot + 0.005 * S));
    prong.rotation.y = -ang;
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const wheelY = L.burnerBotY + L.burnerH * 0.46;
  const wheelX = L.rBurner + 0.044 * S;
  makeStrutBetween('lamp_wick_shaft', [L.rBurner * 0.70, wheelY, 0], [wheelX, wheelY, 0], 0.006 * S, matIron, {
    embed: 0.008 * S, radialSeg: 8, parent: animGroup
  });

  const wheelPts = makeCogPoints(12, L.rWheel, L.rWheel * 0.76, 0.45);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelPts, 0.011 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const wickWheel = markNamedPart(makeMesh('lamp_wick_thumbwheel', wheelGeo, matBrass));
  wickWheel.position.set(wheelX, wheelY, 0);
  animGroup.add(wickWheel);
  wheelGeo.dispose();

  // 4. Wick Tube, Woven Wick & Luminous Flame Core (core_pivot)
  const wickTubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const wickTube = makeMesh('lamp_wick_tube', wickTubeGeo, matIron);
  wickTube.position.set(0, L.burnerTopY + 0.008 * S, 0);
  animGroup.add(wickTube);
  wickTubeGeo.dispose();

  const wickGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const wickMesh = makeMesh('lamp_cotton_wick', wickGeo, matWick);
  wickMesh.position.set(0, L.burnerTopY + 0.022 * S, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.4 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, L.flameH * 0.16],
    [0.017 * S, L.flameH * 0.36],
    [0.011 * S, L.flameH * 0.66],
    [0.004 * S, L.flameH * 0.88],
    [0, L.flameH]
  ], 14);
  const flameCore = markNamedPart(makeMesh('lamp_flame_core', flameCoreGeo, matFlameCore, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.022 * S, L.flameH * 0.18],
    [0.028 * S, L.flameH * 0.40],
    [0.018 * S, L.flameH * 0.72],
    [0.007 * S, L.flameH * 0.96],
    [0, L.flameH * 1.12]
  ], 14);
  const flameHalo = makeMesh('lamp_flame_halo', flameHaloGeo, matFlameHalo, false);
  corePivot.add(flameHalo);
  flameHaloGeo.dispose();

  // 5. Watertight Thin-Walled Glass Hurricane Chimney (FrontSide Safe)
  const glassT = 0.0055 * S;
  const chH = L.chimneyH;
  const chimneyGeo = makeLatheProfile([
    [L.rChBot, 0],
    [L.rChBot * 1.10, chH * 0.08],
    [L.rChBelly, chH * 0.28],
    [L.rChBelly * 0.94, chH * 0.44],
    [L.rChNeck, chH * 0.68],
    [L.rChNeck * 0.98, chH * 0.88],
    [L.rChTop, chH],
    [L.rChTop - glassT, chH],
    [L.rChNeck * 0.98 - glassT, chH * 0.88],
    [L.rChNeck - glassT, chH * 0.68],
    [L.rChBelly * 0.94 - glassT, chH * 0.44],
    [L.rChBelly - glassT, chH * 0.28],
    [L.rChBot * 1.10 - glassT, chH * 0.08],
    [L.rChBot - glassT, 0],
    [L.rChBot, 0]
  ], 24);
  const chimneyMesh = markNamedPart(makeMesh('lamp_glass_chimney', chimneyGeo, matGlass, false));
  chimneyMesh.position.set(0, L.chimneyBotY, 0);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  // 6. Optional Card-Suit Protective Wire Guard, Vent Cap & Bail Ring
  if (hasCardGuard) {
    const rGuardMid = L.rChBelly + 0.022 * S;
    const rGuardTop = L.rChTop + 0.016 * S;
    const guardTopY = L.chimneyTopY + 0.012 * S;

    const suitPolys = [
      // Spade (+Z)
      [[0, 0.022 * S], [0.018 * S, 0.002 * S], [0.014 * S, -0.012 * S], [0.004 * S, -0.008 * S], [0.008 * S, -0.022 * S], [-0.008 * S, -0.022 * S], [-0.004 * S, -0.008 * S], [-0.014 * S, -0.012 * S], [-0.018 * S, 0.002 * S]],
      // Heart (+X)
      [[0, -0.020 * S], [0.018 * S, 0.002 * S], [0.016 * S, 0.016 * S], [0.007 * S, 0.020 * S], [0, 0.010 * S], [-0.007 * S, 0.020 * S], [-0.016 * S, 0.016 * S], [-0.018 * S, 0.002 * S]],
      // Diamond (-Z)
      [[0, 0.022 * S], [0.016 * S, 0], [0, -0.022 * S], [-0.016 * S, 0]],
      // Club (-X)
      [[0, 0.022 * S], [0.010 * S, 0.016 * S], [0.008 * S, 0.006 * S], [0.018 * S, 0.004 * S], [0.016 * S, -0.010 * S], [0.004 * S, -0.008 * S], [0.008 * S, -0.022 * S], [-0.008 * S, -0.022 * S], [-0.004 * S, -0.008 * S], [-0.016 * S, -0.010 * S], [-0.018 * S, 0.004 * S], [-0.008 * S, 0.006 * S], [-0.010 * S, 0.016 * S]]
    ];
    const suitNames = ['spade', 'heart', 'diamond', 'club'];
    const cardinalAngles = [Math.PI * 0.5, 0, -Math.PI * 0.5, Math.PI];

    for (let i = 0; i < 4; i++) {
      const ang = cardinalAngles[i];
      const cx = Math.cos(ang);
      const sz = Math.sin(ang);
      const rodGeo = makeTaperedTube([
        [cx * (L.rBurner * 0.96), L.burnerTopY - 0.010 * S, sz * (L.rBurner * 0.96)],
        [cx * rGuardMid, L.chimneyBotY + chH * 0.30, sz * rGuardMid],
        [cx * (rGuardMid * 0.84), L.chimneyBotY + chH * 0.68, sz * (rGuardMid * 0.84)],
        [cx * rGuardTop, guardTopY, sz * rGuardTop]
      ], 0.0055 * S, 16, 8);
      const rod = makeMesh(`lamp_guard_rod_${suitNames[i]}`, rodGeo, matBrass);
      animGroup.add(rod);
      rodGeo.dispose();

      const suitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(suitPolys[i], 0.010 * S, 0.0025 * S, {
        axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
      }));
      const suitMesh = makeMesh(`lamp_card_crest_${suitNames[i]}`, suitGeo, i % 2 === 1 ? matSuit : matIron);
      suitMesh.position.set(cx * (rGuardMid + 0.003 * S), L.chimneyBotY + chH * 0.30, sz * (rGuardMid + 0.003 * S));
      suitMesh.rotation.y = Math.atan2(cx, sz);
      animGroup.add(suitMesh);
      suitGeo.dispose();
    }

    const guardRingGeo = new THREE.TorusGeometry(rGuardTop, 0.0065 * S, 8, 22);
    const guardRing = makeMesh('lamp_guard_top_ring', guardRingGeo, matBrass);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(0, guardTopY, 0);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    const ventCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rGuardTop * 1.18, 0],
      [rGuardTop * 1.24, 0.008 * S],
      [rGuardTop * 0.72, 0.024 * S],
      [0.016 * S, 0.032 * S],
      [0.012 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 20));
    const ventCap = markNamedPart(makeMesh('lamp_vent_hood_cap', ventCapGeo, matBrass));
    ventCap.position.set(0, guardTopY + 0.002 * S, 0);
    animGroup.add(ventCap);
    ventCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16);
    const bailRing = markNamedPart(makeMesh('lamp_top_bail_ring', bailGeo, matIron));
    bailRing.position.set(0, guardTopY + 0.056 * S, 0);
    animGroup.add(bailRing);
    bailGeo.dispose();
  }

  // 7. Optional Rear Hammered Brass Reflector Mirror Dish (-Z)
  if (hasSideReflector) {
    const reflArmGeo = makeTaperedTube([
      [0, L.burnerBotY + 0.016 * S, -(L.rBurner - 0.008 * S)],
      [0, L.burnerBotY + 0.018 * S, L.reflectorZ - 0.018 * S],
      [0, L.reflectorY * 0.74 + L.burnerBotY * 0.26, L.reflectorZ - 0.026 * S],
      [0, L.reflectorY, L.reflectorZ - 0.012 * S]
    ], 0.0075 * S, 16, 8);
    const reflArm = markNamedPart(makeMesh('lamp_reflector_arm', reflArmGeo, matIron));
    animGroup.add(reflArm);
    reflArmGeo.dispose();

    const reflDishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [L.rReflector * 0.34, -0.020 * S],
      [L.rReflector * 0.86, -0.008 * S],
      [L.rReflector, 0.012 * S],
      [L.rReflector * 0.94, 0.015 * S],
      [L.rReflector * 0.82, 0.002 * S],
      [L.rReflector * 0.42, -0.010 * S],
      [0, -0.014 * S]
    ], 22));
    const reflDish = markNamedPart(makeMesh('lamp_rear_reflector_dish', reflDishGeo, matBrass));
    reflDish.rotation.x = Math.PI * 0.5;
    reflDish.position.set(0, L.reflectorY, L.reflectorZ);
    animGroup.add(reflDish);
    reflDishGeo.dispose();

    const reflBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.018 * S, 0.012 * S],
      [0, 0.016 * S]
    ], 14));
    const reflBoss = makeMesh('lamp_reflector_rear_boss', reflBossGeo, matIron);
    reflBoss.rotation.x = -Math.PI * 0.5;
    reflBoss.position.set(0, L.reflectorY, L.reflectorZ - 0.018 * S);
    animGroup.add(reflBoss);
    reflBossGeo.dispose();
  }

  addSocket('flame_fx', corePivot, [0, L.flameH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_card_oil_lamp',
    type: 'capsule',
    parentNode: animGroup,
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