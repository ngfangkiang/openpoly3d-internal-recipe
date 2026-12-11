// Asset: iron_cage_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'iron_cage_lantern',
  name: 'Iron Cage Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'iron', 'cage', 'dungeon', 'medieval', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass chamber above the brass burner dish for swapping candles or glowing relics',
    top_stack: 'Top crown finial ring anchor for hanging chains, hooks, or small overhead attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'verdigris_brass', 'dungeon_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasBailHandle: {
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
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Lantern',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        lanternHeight: 0.56,
        cageRibCount: 6,
        hasBailHandle: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Crypt Lamp',
      values: {
        colorway: 'dungeon_obsidian',
        accentColor: '',
        lanternHeight: 0.42,
        cageRibCount: 4,
        hasBailHandle: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Watchtower Lantern',
      values: {
        colorway: 'verdigris_brass',
        accentColor: '',
        lanternHeight: 0.78,
        cageRibCount: 8,
        hasBailHandle: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Ember Lantern',
      values: {
        colorway: 'dungeon_obsidian',
        accentColor: '#FF9E2C',
        lanternHeight: 0.60,
        cageRibCount: 6,
        hasBailHandle: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tall Arcane Beacon',
      values: {
        colorway: 'verdigris_brass',
        accentColor: '#00E5FF',
        lanternHeight: 0.72,
        cageRibCount: 4,
        hasBailHandle: false,
        openAmount: 0.7,
        nightMode: true
      }
    }
  },
  relatedAssets: [
    'wrought_iron_wall_sconce',
    'hanging_lantern_chain_bracket',
    'brass_oil_flask',
    'stone_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'verdigris_brass', 'dungeon_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.42, 0.78, 0.56);
  const rawRibs = clampInt(options.cageRibCount, 4, 8, 6);
  const cageRibCount = rawRibs % 2 === 0 ? rawRibs : Math.min(8, rawRibs + 1);
  const hasBailHandle = options.hasBailHandle !== undefined ? Boolean(options.hasBailHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    lanternHeight,
    cageRibCount,
    hasBailHandle,
    openAmount,
    nightMode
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
    forged_iron: {
      iron: '#3A414A',
      trim: '#D4A24C',
      stone: '#4B525C',
      wax: '#F2E4C8',
      wood: '#7A4E2D',
      glass: '#C4E4F7',
      flame: '#FF9E2C'
    },
    verdigris_brass: {
      iron: '#3B5C58',
      trim: '#E0AE52',
      stone: '#485258',
      wax: '#F5E9D0',
      wood: '#6E4528',
      glass: '#C9EFEA',
      flame: '#FFB347'
    },
    dungeon_obsidian: {
      iron: '#282D36',
      trim: '#9AA4B2',
      stone: '#3D424C',
      wax: '#EAE0CC',
      wood: '#5A3A22',
      glass: '#B8D8F0',
      flame: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const H = lanternHeight;
  const rBase = 0.155 + (H - 0.56) * 0.085;
  const footH = 0.028;
  const plinthH = 0.072;
  const baseTopY = footH + plinthH - 0.008;
  const chamberH = H * 0.48;
  const crownBotY = baseTopY + chamberH;
  const crownH = H - crownBotY;
  const rFoot = rBase * 0.84;
  const rCage = rBase * 0.78;
  const rCageMid = rBase * 0.85;
  const rGlassEnd = rBase * 0.50;
  const rGlassMid = rBase * 0.62;
  const rHood = rBase * 0.94;
  const rCap = rBase * 0.48;
  const rDish = rBase * 0.54;
  const rCandle = rBase * 0.25;
  const candleH = chamberH * 0.42;
  const candleBaseY = baseTopY + 0.022;
  const candleTopY = candleBaseY + candleH;
  const doorHalfDeg = 35;
  const doorHalfRad = (doorHalfDeg * Math.PI) / 180;
  const handlePivotY = crownBotY + crownH * 0.24;
  const handleTopY = H + 0.085;
  const L = strictLayout({
    H,
    rBase,
    footH,
    plinthH,
    baseTopY,
    chamberH,
    crownBotY,
    crownH,
    rFoot,
    rCage,
    rCageMid,
    rGlassEnd,
    rGlassMid,
    rHood,
    rCap,
    rDish,
    rCandle,
    candleH,
    candleBaseY,
    candleTopY,
    doorHalfDeg,
    doorHalfRad,
    handlePivotY,
    handleTopY,
    cageRibCount,
    hasBailHandle
  });

  const matIron = makeMat('mat_lantern_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.46,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_lantern_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_lantern_plinth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_lantern_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.58,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_lantern_grip_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.28 : 0.04,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_lantern_flame_core', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.10,
    metalness: 0.0,
    emissive: '#FFF6E5',
    emissiveIntensity: nightMode ? 2.20 : 0.45,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 2.20
  });

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_plinth) matByName.mat_lantern_plinth.color.set(p.stone);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_grip_wood) matByName.mat_lantern_grip_wood.color.set(p.wood);
    if (matByName.mat_lantern_glass) {
      matByName.mat_lantern_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lantern_glass, fHex, 0.04);
      setNightEmissive(matByName.mat_lantern_glass, fHex, 0.28);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
    if (matByName.mat_lantern_flame_core) {
      setDayEmissive(matByName.mat_lantern_flame_core, '#FFF6E5', 0.45);
      setNightEmissive(matByName.mat_lantern_flame_core, '#FFF6E5', 2.20);
    }
  });

  const segLathe = lodSeg(18, 12);

  // ---- 1. Base Feet, Stepped Plinth, Brass Collar & Maker's Plaque ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.footH + 0.008, 0.052, 0.011, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.sin(ang) * L.rFoot, (L.footH + 0.008) * 0.5, Math.cos(ang) * L.rFoot);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.014],
    [L.rBase * 0.98, 0.036],
    [L.rBase * 0.89, 0.048],
    [L.rBase * 0.87, L.plinthH - 0.008],
    [L.rBase * 0.82, L.plinthH],
    [0, L.plinthH]
  ], segLathe));
  const plinthMesh = markNamedPart(makeMesh('lantern_base_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH - 0.008, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.86, 0],
    [L.rBase * 0.89, 0.011],
    [L.rBase * 0.85, 0.022],
    [0, 0.022]
  ], segLathe));
  const baseCollar = markNamedPart(makeMesh('lantern_base_collar', baseCollarGeo, matTrim));
  baseCollar.position.set(0, L.baseTopY - 0.011, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rivet = makeMesh(`lantern_base_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.sin(ang) * (L.rBase * 0.885), L.baseTopY, Math.cos(ang) * (L.rBase * 0.885));
    animGroup.add(rivet);
  }

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.042, 0.020, 0.006, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('lantern_plaque_boss', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.footH + L.plinthH * 0.40, L.rBase * 0.94);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('lantern_foundry_plaque', plaqueMesh, matPlaqueDecal, [0.080, 0.032], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // ---- 2. Interior Oil/Candle Dish, Beeswax Candle, Flame Core & Blown Glass Chimney ----
  const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDish * 0.92, 0],
    [L.rDish, 0.014],
    [L.rDish * 0.95, 0.028],
    [L.rDish * 0.82, 0.028],
    [L.rDish * 0.78, 0.016],
    [0, 0.016]
  ], segLathe));
  const dishMesh = markNamedPart(makeMesh('lantern_burner_dish', dishGeo, matTrim));
  dishMesh.position.set(0, L.baseTopY + 0.004, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  // Asymmetric brass wick-adjuster thumbwheel protruding on rear-right side
  const stemAng = -Math.PI * 0.62;
  const stemInner = [Math.sin(stemAng) * (L.rDish * 0.65), L.baseTopY + 0.018, Math.cos(stemAng) * (L.rDish * 0.65)];
  const stemOuter = [Math.sin(stemAng) * (L.rBase * 0.98), L.baseTopY + 0.018, Math.cos(stemAng) * (L.rBase * 0.98)];
  makeStrutBetween('lantern_wick_stem', stemInner, stemOuter, 0.0065, matTrim, { embed: 0.008, parent: animGroup });

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006],
    [0.018, -0.006],
    [0.021, 0],
    [0.018, 0.006],
    [0, 0.006]
  ], 12));
  const wickKnob = markNamedPart(makeMesh('lantern_wick_knob', knobGeo, matTrim));
  wickKnob.position.set(stemOuter[0], stemOuter[1], stemOuter[2]);
  wickKnob.rotation.set(0, stemAng, Math.PI * 0.5);
  animGroup.add(wickKnob);
  knobGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.05, 0],
    [L.rCandle, L.candleH * 0.20],
    [L.rCandle * 0.96, L.candleH * 0.86],
    [L.rCandle * 1.03, L.candleH * 0.95],
    [L.rCandle * 0.82, L.candleH],
    [L.rCandle * 0.45, L.candleH - 0.008],
    [0, L.candleH - 0.010]
  ], segLathe);
  const candleMesh = markNamedPart(makeMesh('lantern_wax_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.candleBaseY, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const wickGeo = new THREE.CylinderGeometry(0.0035, 0.0045, 0.018, 6);
  const wickMesh = makeMesh('lantern_candle_wick', wickGeo, matIron, false);
  wickMesh.position.set(0, L.candleTopY, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.candleTopY + 0.008, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.005, bobHz: 1.8, swayAmpDeg: 3.5, swayHz: 2.2 }
  }));

  const flameH = Math.min(0.072, L.chamberH * 0.28);
  const flameOuterGeo = makeLatheProfile([
    [0, 0],
    [flameH * 0.24, flameH * 0.14],
    [flameH * 0.30, flameH * 0.34],
    [flameH * 0.18, flameH * 0.68],
    [flameH * 0.05, flameH * 0.92],
    [0, flameH]
  ], 12);
  const flameOuter = markNamedPart(makeMesh('lantern_flame_outer', flameOuterGeo, matFlame, false));
  corePivot.add(flameOuter);
  flameOuterGeo.dispose();

  const flameInnerGeo = makeLatheProfile([
    [0, 0.004],
    [flameH * 0.12, flameH * 0.16],
    [flameH * 0.14, flameH * 0.32],
    [flameH * 0.06, flameH * 0.56],
    [0, flameH * 0.66]
  ], 10);
  const flameInner = makeMesh('lantern_flame_core', flameInnerGeo, matFlameCore, false);
  corePivot.add(flameInner);
  flameInnerGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlassEnd, 0],
    [L.rGlassEnd * 1.04, L.chamberH * 0.14],
    [L.rGlassMid, L.chamberH * 0.50],
    [L.rGlassEnd * 1.05, L.chamberH * 0.86],
    [L.rGlassEnd, L.chamberH],
    [0, L.chamberH]
  ], segLathe);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_chimney', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.baseTopY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const glassRingGeo = new THREE.TorusGeometry(L.rGlassEnd + 0.004, 0.0085, 8, segLathe);
  for (const [tag, ry] of [['bot', L.baseTopY + 0.012], ['top', L.crownBotY - 0.012]]) {
    const gr = makeMesh(`lantern_glass_collar_${tag}`, glassRingGeo, matTrim);
    gr.rotation.x = Math.PI * 0.5;
    gr.position.set(0, ry, 0);
    animGroup.add(gr);
  }
  glassRingGeo.dispose();

  // ---- 3. Static Forged Iron Cage Ribs, Rear Guard Hoop & Jamb Knuckles ----
  const staticStartAng = L.doorHalfRad;
  const staticSpanAng = Math.PI * 2 - L.doorHalfRad * 2;
  const staticRibCount = Math.max(4, L.cageRibCount);

  for (let i = 0; i < staticRibCount; i++) {
    const t = i / (staticRibCount - 1);
    const ang = staticStartAng + t * staticSpanAng;
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);
    const ribPts = [
      [sx * (L.rCage * 0.96), L.baseTopY - 0.012, cz * (L.rCage * 0.96)],
      [sx * L.rCage, L.baseTopY + L.chamberH * 0.16, cz * L.rCage],
      [sx * L.rCageMid, L.baseTopY + L.chamberH * 0.50, cz * L.rCageMid],
      [sx * L.rCage, L.baseTopY + L.chamberH * 0.84, cz * L.rCage],
      [sx * (L.rCage * 0.96), L.crownBotY + 0.014, cz * (L.rCage * 0.96)]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.0095, 10, 6, {
      profile: 'strap',
      aspect: 1.45,
      capEnds: true
    });
    const ribMesh = makeMesh(`lantern_cage_rib_${i + 1}`, ribGeo, matIron);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Static middle guard hoop (open across the front door sector so door opens cleanly)
  const hoopSamples = 16;
  const hoopPts = [];
  for (let i = 0; i <= hoopSamples; i++) {
    const ang = staticStartAng + (i / hoopSamples) * staticSpanAng;
    hoopPts.push([
      Math.sin(ang) * (L.rCageMid + 0.003),
      L.baseTopY + L.chamberH * 0.50,
      Math.cos(ang) * (L.rCageMid + 0.003)
    ]);
  }
  const hoopGeo = makeTaperedTube(hoopPts, 0.0085, 18, 6, {
    profile: 'strap',
    aspect: 1.5,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const hoopMesh = markNamedPart(makeMesh('lantern_guard_hoop', hoopGeo, matIron));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  // Hinge knuckles on the viewer-left (-X) door jamb
  const hingeAng = -L.doorHalfRad;
  const hingeX = Math.sin(hingeAng) * L.rCage;
  const hingeZ = Math.cos(hingeAng) * L.rCage;
  const knuckleGeo = new THREE.CylinderGeometry(0.0115, 0.0115, 0.026, 8);
  for (const [kTag, ky] of [['bot', L.baseTopY + L.chamberH * 0.22], ['top', L.baseTopY + L.chamberH * 0.78]]) {
    const kn = makeMesh(`lantern_hinge_knuckle_${kTag}`, knuckleGeo, matTrim);
    kn.position.set(hingeX, ky, hingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // ---- 4. Hinged Front Cage Door (Zeroed Rest Pose + makeOffsetGroup) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.baseTopY + L.chamberH * 0.50, hingeZ], {
    role: 'cage_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.65, 0]
  });

  const doorHalfH = L.chamberH * 0.42;
  const doorSegs = 8;
  const doorAngleSpan = L.doorHalfRad * 2 - 0.06;
  const doorStart = -L.doorHalfRad + 0.03;

  for (const [railTag, yLoc, rRad] of [
    ['top', doorHalfH, L.rCage],
    ['mid', 0, L.rCageMid + 0.003],
    ['bot', -doorHalfH, L.rCage]
  ]) {
    const pts = [];
    for (let i = 0; i <= doorSegs; i++) {
      const ang = doorStart + (i / doorSegs) * doorAngleSpan;
      pts.push([
        Math.sin(ang) * rRad - hingeX,
        yLoc,
        Math.cos(ang) * rRad - hingeZ
      ]);
    }
    const rGeo = makeTaperedTube(pts, 0.008, 10, 6, {
      profile: 'strap',
      aspect: 1.4,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const rMesh = makeMesh(`lantern_door_rail_${railTag}`, rGeo, matIron);
    doorOffset.add(rMesh);
    rGeo.dispose();
  }

  for (const [dTag, dAng] of [['center', 0], ['latch_edge', L.doorHalfRad - 0.04]]) {
    const sx = Math.sin(dAng);
    const cz = Math.cos(dAng);
    const dPts = [
      [sx * L.rCage - hingeX, -doorHalfH, cz * L.rCage - hingeZ],
      [sx * L.rCageMid - hingeX, 0, cz * L.rCageMid - hingeZ],
      [sx * L.rCage - hingeX, doorHalfH, cz * L.rCage - hingeZ]
    ];
    const dGeo = makeTaperedTube(dPts, 0.0085, 8, 6, {
      profile: 'strap',
      aspect: 1.35,
      capEnds: true
    });
    const dMesh = makeMesh(`lantern_door_bar_${dTag}`, dGeo, matIron);
    doorOffset.add(dMesh);
    dGeo.dispose();
  }

  // High-contrast brass door latch plate + pull ring on the free edge
  const latchAng = L.doorHalfRad - 0.06;
  const latchX = Math.sin(latchAng) * (L.rCageMid + 0.006) - hingeX;
  const latchZ = Math.cos(latchAng) * (L.rCageMid + 0.006) - hingeZ;
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.046, 0.016, 0.005, 1, 2.8));
  const latchPlate = markNamedPart(makeMesh('lantern_door_latch', latchPlateGeo, matTrim));
  latchPlate.position.set(latchX, 0, latchZ);
  latchPlate.rotation.y = latchAng;
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchRingGeo = new THREE.TorusGeometry(0.014, 0.004, 6, 12);
  const latchRing = makeMesh('lantern_door_pull_ring', latchRingGeo, matTrim);
  latchRing.position.set(
    latchX + Math.sin(latchAng) * 0.012,
    -0.012,
    latchZ + Math.cos(latchAng) * 0.012
  );
  latchRing.rotation.y = latchAng;
  doorOffset.add(latchRing);
  latchRingGeo.dispose();

  // ---- 5. Stepped Crown Hood, Ventilated Chimney Turret & Finial ----
  const hoodH = L.crownH * 0.56;
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHood * 0.90, 0],
    [L.rHood, 0.014],
    [L.rHood * 0.96, 0.028],
    [L.rHood * 0.78, hoodH * 0.55],
    [L.rCap * 1.12, hoodH * 0.88],
    [L.rCap, hoodH],
    [0, hoodH]
  ], segLathe));
  const hoodMesh = markNamedPart(makeMesh('lantern_crown_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.crownBotY - 0.006, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHood * 0.97, 0],
    [L.rHood * 1.005, 0.009],
    [L.rHood * 0.96, 0.018],
    [0, 0.018]
  ], segLathe));
  const crownBand = makeMesh('lantern_crown_band', crownBandGeo, matTrim);
  crownBand.position.set(0, L.crownBotY + 0.006, 0);
  animGroup.add(crownBand);
  crownBandGeo.dispose();

  const ventBotY = L.crownBotY + hoodH - 0.010;
  const ventTopY = L.crownBotY + L.crownH * 0.78;
  const rVent = L.rCap * 0.76;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const vx = Math.sin(ang) * rVent;
    const vz = Math.cos(ang) * rVent;
    makeStrutBetween(
      `lantern_chimney_vent_${i + 1}`,
      [vx, ventBotY, vz],
      [vx * 0.92, ventTopY, vz * 0.92],
      0.0065,
      matTrim,
      { embed: 0.008, parent: animGroup }
    );
  }

  const finialH = L.H - ventTopY + 0.008;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rCap * 1.04, finialH * 0.22],
    [L.rCap * 0.88, finialH * 0.44],
    [L.rCap * 0.44, finialH * 0.72],
    [L.rCap * 0.26, finialH * 0.90],
    [0, finialH]
  ], segLathe));
  const finialMesh = markNamedPart(makeMesh('lantern_chimney_finial', finialGeo, matIron));
  finialMesh.position.set(0, ventTopY - 0.008, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.024, 0.0065, 8, 14);
  const topRing = markNamedPart(makeMesh('lantern_finial_ring', topRingGeo, matTrim));
  topRing.position.set(0, L.H + 0.016, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  // ---- 6. Optional Swinging Forged Bail Handle (Structure Knob) ----
  if (L.hasBailHandle) {
    const lugX = L.rHood * 0.92;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.030, 0.026, 0.006, 1, 2.6));
    const pinGeo = new THREE.SphereGeometry(0.011, 8, 6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lug = makeMesh(`lantern_handle_lug_${sideTag}`, lugGeo, matIron);
      lug.position.set(sx * lugX, L.handlePivotY, 0);
      animGroup.add(lug);

      const pin = makeMesh(`lantern_handle_pin_${sideTag}`, pinGeo, matTrim);
      pin.position.set(sx * (lugX + 0.016), L.handlePivotY, 0);
      animGroup.add(pin);
    }
    lugGeo.dispose();
    pinGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, 0], {
      role: 'carry_bail',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 85] }
    }));

    const archSpanX = lugX + 0.012;
    const archRiseY = L.handleTopY - L.handlePivotY;
    const bailPts = [];
    const bailSamples = 14;
    for (let i = 0; i <= bailSamples; i++) {
      const t = i / bailSamples;
      const theta = Math.PI * (1 - t);
      bailPts.push([
        Math.cos(theta) * archSpanX,
        Math.sin(theta) * archRiseY,
        0
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0085, 18, 6, {
      profile: 'strap',
      aspect: 1.35,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const bailMesh = markNamedPart(makeMesh('lantern_bail_arch', bailGeo, matIron));
    handlePivot.add(bailMesh);
    bailGeo.dispose();

    const gripLen = 0.092;
    const gripGeo = makeLatheProfile([
      [0, -gripLen * 0.5],
      [0.014, -gripLen * 0.5],
      [0.017, -gripLen * 0.25],
      [0.0185, 0],
      [0.017, gripLen * 0.25],
      [0.014, gripLen * 0.5],
      [0, gripLen * 0.5]
    ], 12);
    const gripMesh = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matWood));
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(0, archRiseY, 0);
    handlePivot.add(gripMesh);
    gripGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.candleBaseY + 0.012, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.H + 0.036, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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