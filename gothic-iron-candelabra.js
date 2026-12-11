// Asset: gothic_iron_candelabra | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Gothic wrought-iron standing candelabra with carved stone plinth, tripod scroll feet,
// optional lancet filigree cage, S-scroll branches, sculpted tallow candles, and day/night flames.

export const meta = {
  id: 'gothic_iron_candelabra',
  name: 'Gothic Iron Candelabra',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_toggle', 'customizable_colorway'],
  sceneTags: ['gothic', 'candelabra', 'iron', 'candle', 'lamp', 'dungeon', 'cathedral', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex flame anchor atop the central gothic candle for particle or ember VFX',
    slot_1: 'Primary outer left branch flame anchor for dynamic candle fire VFX',
    slot_2: 'Primary outer right branch flame anchor for dynamic candle fire VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_obsidian',
      options: ['forged_obsidian', 'cathedral_bronze', 'moonlit_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.35,
      step: 0.05
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasGothicCage: {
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
      label: 'Cathedral Five-Branch Candelabra',
      values: { colorway: 'forged_obsidian', accentColor: '', standHeight: 1.85, candleCount: 5, hasGothicCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Altar Three-Branch Taper',
      values: { colorway: 'cathedral_bronze', accentColor: '', standHeight: 1.35, candleCount: 3, hasGothicCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Seven-Branch High Stand',
      values: { colorway: 'cathedral_bronze', accentColor: '', standHeight: 2.30, candleCount: 7, hasGothicCage: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Ritual Candelabra',
      values: { colorway: 'forged_obsidian', accentColor: '#FF9E2C', standHeight: 1.95, candleCount: 5, hasGothicCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Moonlit Silver Sanctuary Stand',
      values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', standHeight: 1.70, candleCount: 7, hasGothicCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'iron_cathedral_chandelier',
    'carved_stone_altar',
    'ornate_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_obsidian', 'cathedral_bronze', 'moonlit_silver'], 'forged_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 2.35, 1.85);
  const rawCandles = clampInt(options.candleCount, 3, 7, 5);
  const candleCount = rawCandles <= 3 ? 3 : rawCandles >= 7 ? 7 : 5;
  const hasGothicCage = options.hasGothicCage !== undefined ? Boolean(options.hasGothicCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, candleCount, hasGothicCage, nightMode, scale: scaleVal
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
    forged_obsidian:  { iron: '#343A44', trim: '#C89B4B', stone: '#5B626E', wax: '#F2E7D2', waxGlow: '#FFAA44', flame: '#FF9E2C' },
    cathedral_bronze: { iron: '#4B3A2E', trim: '#D8A94E', stone: '#6D655E', wax: '#F5EBD6', waxGlow: '#FFB85C', flame: '#FFA630' },
    moonlit_silver:   { iron: '#566272', trim: '#B8C4D0', stone: '#687382', wax: '#EAEFF5', waxGlow: '#7CE4FF', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_obsidian;
  const flameHex = resolveHex(accentColor, pal.flame);
  const waxGlowHex = resolveHex(accentColor, pal.waxGlow);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH = 0.085 * S;
  const rPlinth = 0.27 * S;
  const baseTopY = plinthH + 0.24 * S;
  const hubY = totalH * 0.74;
  const cageBotY = totalH * 0.42;
  const cageTopY = totalH * 0.62;
  const cageMidY = (cageBotY + cageTopY) * 0.5;
  const rCage = 0.135 * S;
  const rStem = 0.036 * S;
  const armReach = (candleCount === 3 ? 0.30 : candleCount === 5 ? 0.34 : 0.38) * S;
  const outerCupY = hubY + 0.135 * S;
  const centerCupY = hubY + 0.22 * S;
  const rCup = 0.068 * S;
  const rCandle = 0.029 * S;
  const candleH = 0.20 * S;
  const rFlame = 0.017 * S;
  const flameH = 0.068 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, baseTopY, hubY,
    cageBotY, cageTopY, cageMidY, rCage, rStem,
    armReach, outerCupY, centerCupY, rCup, rCandle, candleH, rFlame, flameH,
    candleCount, hasGothicCage: hasGothicCage ? 1 : 0
  });

  const matIron = makeMat('mat_iron_primary', 'metal_hardware', {
    color: pal.iron,
    roughness: Math.min(0.36, Math.max(0.28, roleProfile.roughnessLadder.metal + 0.04)),
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm',
    emissive: waxGlowHex,
    emissiveIntensity: nightMode ? 0.24 : 0.03,
    dayEmissive: waxGlowHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: waxGlowHex,
    nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });
  const matWick = makeMat('mat_wick_char', 'secondary_trim', {
    color: '#222428',
    roughness: 0.90,
    metalness: 0.02
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.52,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.52,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_ritual_gem', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_obsidian;
    const fHex = rHex(applied.accentColor, p.flame);
    const wHex = rHex(applied.accentColor, p.waxGlow);
    if (matByName.mat_iron_primary) matByName.mat_iron_primary.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_candle_wax) {
      matByName.mat_candle_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax, wHex, 0.03);
      setNightEmissive(matByName.mat_candle_wax, wHex, 0.24);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.52);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.65);
    }
    if (matByName.mat_ritual_gem) {
      matByName.mat_ritual_gem.color.set(fHex);
      setDayEmissive(matByName.mat_ritual_gem, fHex, 0.22);
      setNightEmissive(matByName.mat_ritual_gem, fHex, 1.35);
    }
  });

  const baseGroup = new THREE.Group();
  baseGroup.name = 'candelabra_base_group';
  animGroup.add(baseGroup);

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.plinthH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('gothic_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.72, 0],
    [L.rPlinth * 0.68, 0.032 * S],
    [L.rPlinth * 0.46, 0.058 * S],
    [L.rPlinth * 0.36, 0.125 * S],
    [L.rPlinth * 0.42, 0.165 * S],
    [L.rStem * 1.65, 0.215 * S],
    [0, 0.215 * S]
  ], lodSeg(14, 10));
  const plinthCap = markNamedPart(makeMesh('plinth_iron_collar', plinthCapGeo, matIron));
  plinthCap.position.set(0, L.plinthH - 0.008 * S, 0);
  baseGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.115 * S, 0.012 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const footAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];

  for (let i = 0; i < 3; i++) {
    const ang = footAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const legPts = [
      [ca * (L.rStem * 0.9), L.baseTopY + 0.03 * S, sa * (L.rStem * 0.9)],
      [ca * (L.rPlinth * 0.58), L.baseTopY - 0.02 * S, sa * (L.rPlinth * 0.58)],
      [ca * (L.rPlinth * 0.88), L.plinthH + 0.11 * S, sa * (L.rPlinth * 0.88)],
      [ca * (L.rPlinth * 1.08), L.plinthH * 0.68, sa * (L.rPlinth * 1.08)],
      [ca * (L.rPlinth * 1.14), 0.026 * S, sa * (L.rPlinth * 1.14)]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.022 * S, 0.026 * S, 0.024 * S, 0.022 * S, 0.020 * S],
      lodSeg(14, 10),
      8,
      { profile: 'rect', aspect: 1.25, capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`tripod_scroll_leg_${i + 1}`, legGeo, matIron));
    baseGroup.add(legMesh);
    legGeo.dispose();

    const bracePts = [
      [ca * (L.rPlinth * 0.42), L.plinthH + 0.035 * S, sa * (L.rPlinth * 0.42)],
      [ca * (L.rPlinth * 0.72), L.plinthH + 0.065 * S, sa * (L.rPlinth * 0.72)],
      [ca * (L.rPlinth * 0.92), L.plinthH + 0.12 * S, sa * (L.rPlinth * 0.92)]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.013 * S, 0.011 * S, 0.012 * S], 10, 6, { capEnds: true });
    const braceMesh = makeMesh(`tripod_brace_${i + 1}`, braceGeo, matTrim);
    baseGroup.add(braceMesh);
    braceGeo.dispose();

    const pad = makeMesh(`tripod_claw_pad_${i + 1}`, footPadGeo, matIron);
    pad.position.set(ca * (L.rPlinth * 1.12), 0.022 * S, sa * (L.rPlinth * 1.12));
    pad.rotation.y = -ang + Math.PI / 2;
    baseGroup.add(pad);

    const rivet = makeMesh(`tripod_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(ca * (L.rPlinth * 0.92), L.plinthH + 0.125 * S, sa * (L.rPlinth * 0.92));
    baseGroup.add(rivet);
  }
  footPadGeo.dispose();

  const shieldPts = [
    [-0.048 * S, 0.045 * S],
    [0.048 * S, 0.045 * S],
    [0.044 * S, -0.025 * S],
    [0, -0.062 * S],
    [-0.044 * S, -0.025 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.018 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  const frontShield = markNamedPart(makeMesh('gothic_escutcheon_front', shieldGeo, matTrim));
  frontShield.position.set(0, L.plinthH + 0.115 * S, L.rPlinth * 0.44);
  baseGroup.add(frontShield);

  const rearShield = makeMesh('gothic_escutcheon_rear', shieldGeo, matTrim);
  rearShield.position.set(0, L.plinthH + 0.115 * S, -L.rPlinth * 0.44);
  rearShield.rotation.y = Math.PI;
  baseGroup.add(rearShield);
  shieldGeo.dispose();

  const matRoseDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#232730';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.42, cy + Math.sin(a) * rad * 0.42, rad * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

  mountSurfaceDecal('gothic_rose_emblem', frontShield, matRoseDecal, [0.064 * S, 0.064 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const stemGroup = new THREE.Group();
  stemGroup.name = 'candelabra_stem_group';
  animGroup.add(stemGroup);

  const stemBot = L.baseTopY - 0.04 * S;
  const stemTop = L.centerCupY + 0.015 * S;
  const stemSpan = stemTop - stemBot;
  const stemGeo = makeLatheProfile([
    [0, stemBot],
    [L.rStem * 1.55, stemBot],
    [L.rStem * 1.15, stemBot + stemSpan * 0.08],
    [L.rStem * 1.48, stemBot + stemSpan * 0.16],
    [L.rStem * 0.92, stemBot + stemSpan * 0.28],
    [L.rStem * 0.84, stemBot + stemSpan * 0.45],
    [L.rStem * 1.38, stemBot + stemSpan * 0.56],
    [L.rStem * 0.86, stemBot + stemSpan * 0.68],
    [L.rStem * 1.52, stemBot + stemSpan * 0.81],
    [L.rStem * 1.72, stemBot + stemSpan * 0.87],
    [L.rStem * 1.02, stemBot + stemSpan * 0.94],
    [L.rStem * 1.35, stemTop],
    [0, stemTop]
  ], lodSeg(14, 10));
  const stemMesh = markNamedPart(makeMesh('gothic_baluster_stem', stemGeo, matIron));
  stemGroup.add(stemMesh);
  stemGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rStem * 1.72, -0.022 * S],
    [L.rStem * 2.05, 0],
    [L.rStem * 1.72, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10));
  const collarHeights = [
    stemBot + stemSpan * 0.16,
    stemBot + stemSpan * 0.56,
    L.hubY
  ];
  for (let ci = 0; ci < collarHeights.length; ci++) {
    const cy = collarHeights[ci];
    const collar = markNamedPart(makeMesh(`stem_brass_collar_${ci + 1}`, collarGeo, matTrim));
    collar.position.set(0, cy, 0);
    stemGroup.add(collar);

    for (let ri = 0; ri < 6; ri++) {
      const ra = (ri / 6) * Math.PI * 2;
      const riv = makeMesh(`collar_${ci + 1}_rivet_${ri + 1}`, rivetGeo, matTrim);
      riv.position.set(Math.cos(ra) * (L.rStem * 2.02), cy, Math.sin(ra) * (L.rStem * 2.02));
      stemGroup.add(riv);
    }
  }
  collarGeo.dispose();
  rivetGeo.dispose();

  if (hasGothicCage) {
    const cageRingGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rCage * 0.96, -0.016 * S],
      [L.rCage * 1.06, 0],
      [L.rCage * 0.96, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(12, 8));
    const cageBotRing = markNamedPart(makeMesh('gothic_cage_lower_corona', cageRingGeo, matTrim));
    cageBotRing.position.set(0, L.cageBotY, 0);
    stemGroup.add(cageBotRing);

    const cageTopRing = markNamedPart(makeMesh('gothic_cage_upper_corona', cageRingGeo, matTrim));
    cageTopRing.position.set(0, L.cageTopY, 0);
    stemGroup.add(cageTopRing);
    cageRingGeo.dispose();

    const dropRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 12);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribPts = [
        [ca * (L.rCage * 0.88), L.cageBotY - 0.006 * S, sa * (L.rCage * 0.88)],
        [ca * (L.rCage * 1.18), L.cageBotY + (L.cageTopY - L.cageBotY) * 0.32, sa * (L.rCage * 1.18)],
        [ca * (L.rCage * 1.24), L.cageMidY, sa * (L.rCage * 1.24)],
        [ca * (L.rCage * 1.12), L.cageBotY + (L.cageTopY - L.cageBotY) * 0.74, sa * (L.rCage * 1.12)],
        [ca * (L.rCage * 0.88), L.cageTopY + 0.006 * S, sa * (L.rCage * 0.88)]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.010 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 12, 6, { capEnds: true });
      const ribMesh = makeMesh(`gothic_cage_rib_${k + 1}`, ribGeo, matIron);
      stemGroup.add(ribMesh);
      ribGeo.dispose();

      if (k % 2 === 0) {
        const dropRing = makeMesh(`gothic_cage_ring_${k / 2 + 1}`, dropRingGeo, matIron);
        dropRing.position.set(ca * (L.rCage * 1.02), L.cageBotY - 0.030 * S, sa * (L.rCage * 1.02));
        dropRing.rotation.y = -a + Math.PI / 2;
        stemGroup.add(dropRing);
      }
    }
    dropRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cageMidY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    gemGeo.scale(0.76, 1.38, 0.76);
    const gemMesh = markNamedPart(makeMesh('gothic_ritual_crystal', gemGeo, matGem, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();
  }

  const crownGroup = new THREE.Group();
  crownGroup.name = 'candelabra_crown_group';
  animGroup.add(crownGroup);

  const cupGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rStem * 0.85, -0.014 * S],
    [L.rCup * 0.56, 0.004 * S],
    [L.rCup * 1.05, 0.018 * S],
    [L.rCup * 0.98, 0.032 * S],
    [L.rCup * 0.62, 0.022 * S],
    [L.rCandle * 1.18, 0.048 * S],
    [L.rCandle * 1.06, 0.052 * S],
    [0, 0.020 * S]
  ], lodSeg(14, 10));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.68, L.flameH * 0.16],
    [L.rFlame * 1.0, L.flameH * 0.36],
    [L.rFlame * 0.78, L.flameH * 0.62],
    [L.rFlame * 0.36, L.flameH * 0.84],
    [0, L.flameH]
  ], lodSeg(10, 8));

  const candleAnchors = [];

  const mountCandleAssembly = (tag, cx, cupY, cz, heightFactor, isHero) => {
    const holder = new THREE.Group();
    holder.name = `candle_unit_${tag}`;
    holder.position.set(cx, cupY, cz);
    crownGroup.add(holder);

    const cup = markNamedPart(makeMesh(`bobeche_cup_${tag}`, cupGeo, matTrim));
    holder.add(cup);

    const cH = L.candleH * heightFactor;
    const cR = L.rCandle * (isHero ? 1.12 : 1.0);
    const waxGeo = makeLatheProfile([
      [0, 0.016 * S],
      [cR * 1.04, 0.016 * S],
      [cR * 1.02, cH * 0.35],
      [cR * 0.96, cH * 0.78],
      [cR * 1.03, cH * 0.96],
      [cR * 0.82, cH],
      [cR * 0.45, cH - 0.008 * S],
      [0, cH - 0.010 * S]
    ], lodSeg(12, 8));
    const waxMesh = markNamedPart(makeMesh(`candle_wax_${tag}`, waxGeo, matWax));
    const tiltX = (rand() - 0.5) * 0.045;
    const tiltZ = (rand() - 0.5) * 0.045;
    waxMesh.rotation.set(tiltX, 0, tiltZ);
    holder.add(waxMesh);
    waxGeo.dispose();

    for (let d = 0; d < 2; d++) {
      const da = rand() * Math.PI * 2;
      const dLen = cH * (0.28 + rand() * 0.32);
      const dripPts = [
        [Math.cos(da) * (cR * 0.92), cH * 0.94, Math.sin(da) * (cR * 0.92)],
        [Math.cos(da) * (cR * 1.04), cH * 0.94 - dLen * 0.48, Math.sin(da) * (cR * 1.04)],
        [Math.cos(da) * (cR * 1.02), cH * 0.94 - dLen, Math.sin(da) * (cR * 1.02)]
      ];
      const dripGeo = makeTaperedTube(dripPts, [0.0065 * S, 0.0075 * S, 0.0088 * S], 6, 5, { capEnds: true });
      const dripMesh = makeMesh(`wax_drip_${tag}_${d + 1}`, dripGeo, matWax);
      holder.add(dripMesh);
      dripGeo.dispose();
    }

    const wickPts = [
      [0, cH - 0.014 * S, 0],
      [0.002 * S, cH + 0.004 * S, 0],
      [0.004 * S, cH + 0.016 * S, 0.002 * S]
    ];
    const wickGeo = makeTaperedTube(wickPts, [0.0032 * S, 0.0028 * S, 0.0024 * S], 5, 5, { capEnds: true });
    const wickMesh = makeMesh(`candle_wick_${tag}`, wickGeo, matWick, false);
    holder.add(wickMesh);
    wickGeo.dispose();

    const flameMesh = markNamedPart(makeMesh(`candle_flame_${tag}`, flameGeo, matFlame, false));
    flameMesh.position.set(0.002 * S, cH + 0.010 * S, 0.001 * S);
    if (isHero) flameMesh.scale.set(1.12, 1.18, 1.12);
    holder.add(flameMesh);

    candleAnchors.push({ tag, pos: [cx, cupY + cH + L.flameH * 0.6, cz] });
  };

  mountCandleAssembly('center', 0, L.centerCupY, 0, 1.16, true);

  const outerCount = candleCount - 1;
  const angleOffset = outerCount === 4 ? Math.PI / 4 : 0;

  for (let i = 0; i < outerCount; i++) {
    const ang = angleOffset + (i / outerCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tierLift = outerCount === 6 && i % 2 === 1 ? 0.035 * S : 0;
    const branchCupY = L.outerCupY + tierLift;

    const armPts = [
      [ca * (L.rStem * 0.7), L.hubY, sa * (L.rStem * 0.7)],
      [ca * (L.armReach * 0.34), L.hubY - 0.065 * S, sa * (L.armReach * 0.34)],
      [ca * (L.armReach * 0.72), L.hubY - 0.035 * S + tierLift * 0.5, sa * (L.armReach * 0.72)],
      [ca * (L.armReach * 0.98), L.hubY + 0.055 * S + tierLift, sa * (L.armReach * 0.98)],
      [ca * L.armReach, branchCupY - 0.004 * S, sa * L.armReach]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts,
      [0.018 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S],
      lodSeg(14, 10),
      8,
      { profile: 'rect', aspect: 1.25, capEnds: true }
    ));
    const armMesh = markNamedPart(makeMesh(`candelabra_scroll_arm_${i + 1}`, armGeo, matIron));
    crownGroup.add(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [ca * (L.rStem * 0.95), L.hubY - 0.125 * S, sa * (L.rStem * 0.95)],
      [ca * (L.armReach * 0.44), L.hubY - 0.12 * S, sa * (L.armReach * 0.44)],
      [ca * (L.armReach * 0.66), L.hubY - 0.055 * S, sa * (L.armReach * 0.66)],
      [ca * (L.armReach * 0.56), L.hubY - 0.025 * S, sa * (L.armReach * 0.56)]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 10, 6, { capEnds: true });
    const scrollMesh = makeMesh(`arm_volute_brace_${i + 1}`, scrollGeo, matTrim);
    crownGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hVar = 0.88 + rand() * 0.18;
    mountCandleAssembly(`arm_${i + 1}`, ca * L.armReach, branchCupY, sa * L.armReach, hVar, false);
  }

  cupGeo.dispose();
  flameGeo.dispose();

  addSocket('top_stack', animGroup, candleAnchors[0].pos, [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  if (candleAnchors.length > 1) {
    addSocket('slot_1', animGroup, candleAnchors[1].pos, [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }
  if (candleAnchors.length > 2) {
    addSocket('slot_2', animGroup, candleAnchors[Math.min(2, candleAnchors.length - 1)].pos, [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addAutoCollider(baseGroup, {
    name: 'col_candelabra_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stemGroup, {
    name: 'col_candelabra_stem',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crownGroup, {
    name: 'col_candelabra_crown',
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