// Asset: chopping_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'chopping_block',
  name: 'Stylized Chopping Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'surface_stack', 'customizable_colorway'],
  sceneTags: ['crafting', 'woodcutting', 'chopping_block', 'stump', 'camp', 'forge', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the end-grain chopping surface for resting logs, food, or tools',
    slot_1: 'Primary tool impact anchor on the upper chopping surface for hatchets or cleavers',
    slot_2: 'Side iron hook anchor for hanging camp lanterns or pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_oak',
      options: ['hearth_oak', 'nordic_pine', 'butcher_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasHatchet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    logCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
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
      label: 'Hearth Oak Chopping Block',
      values: { colorway: 'hearth_oak', accentColor: '', blockHeight: 0.74, hasHatchet: true, logCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stump Block',
      values: { colorway: 'nordic_pine', accentColor: '', blockHeight: 0.56, hasHatchet: false, logCount: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Woodsman Station',
      values: { colorway: 'butcher_walnut', accentColor: '', blockHeight: 0.92, hasHatchet: true, logCount: 6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Dusk Campfire Block',
      values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', blockHeight: 0.78, hasHatchet: true, logCount: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Butcher Block',
      values: { colorway: 'butcher_walnut', accentColor: '#00E5FF', blockHeight: 0.88, hasHatchet: false, logCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_splitting_axe',
    'stacked_firewood_rack',
    'blacksmith_anvil_station',
    'forged_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_oak', 'nordic_pine', 'butcher_walnut'], 'hearth_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.56, 0.96, 0.74);
  const hasHatchet = options.hasHatchet !== undefined ? Boolean(options.hasHatchet) : true;
  const logCount = clampInt(options.logCount, 0, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasHatchet, logCount, nightMode, scale: scaleVal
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
    hearth_oak:     { bark: '#5C3D24', endGrain: '#C99559', handle: '#9C6B3F', leather: '#5A3A22', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C' },
    nordic_pine:    { bark: '#6B4C35', endGrain: '#DFB982', handle: '#B5844E', leather: '#6D4329', iron: '#434B56', steel: '#C2CDD8', brass: '#CFA052', glow: '#FFB74D' },
    butcher_walnut: { bark: '#462D1D', endGrain: '#A87444', handle: '#7A4E2D', leather: '#4B2D1B', iron: '#2F353E', steel: '#C8D2DC', brass: '#DFAD50', glow: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const blockH = blockHeight * S;
  const rBlock = 0.275 * S;
  const rBase = rBlock * 1.15;
  const rMid = rBlock * 0.96;
  const rTop = rBlock * 1.02;
  const capH = 0.044 * S;
  const rCap = rTop - 0.026 * S;
  const topSurfaceY = blockH + capH - 0.012 * S;
  const lowerHoopY = blockH * 0.28;
  const upperHoopY = blockH * 0.78;
  const rLowerHoop = rMid + 0.012 * S;
  const rUpperHoop = rTop - 0.002 * S;
  const rLog = 0.068 * S;
  const logLen = 0.34 * S;
  const logBevel = 0.008 * S;
  const stackInnerX = rBase + 0.036 * S;
  const lanternX = rTop + 0.145 * S;
  const lanternTopY = upperHoopY + 0.065 * S;
  const lanternH = 0.165 * S;
  const rLantern = 0.062 * S;
  const lanternBottomY = lanternTopY - lanternH;

  const L = strictLayout({
    S, blockH, rBlock, rBase, rMid, rTop, capH, rCap, topSurfaceY,
    lowerHoopY, upperHoopY, rLowerHoop, rUpperHoop,
    rLog, logLen, logBevel, stackInnerX,
    lanternX, lanternTopY, lanternH, rLantern, lanternBottomY,
    hasHatchet, logCount
  });

  const matBark = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matEndGrain = makeMat('mat_stump_endgrain', 'wood_natural', {
    color: pal.endGrain, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.bark);
    if (matByName.mat_stump_endgrain) matByName.mat_stump_endgrain.color.set(p.endGrain);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Primary Stump Body & End-Grain Cap
  const stumpPairs = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.028 * S],
    [L.rBase * 0.94, L.blockH * 0.14],
    [L.rMid, L.blockH * 0.44],
    [L.rMid * 1.015, L.blockH * 0.72],
    [L.rTop, L.blockH * 0.94],
    [L.rTop * 0.97, L.blockH],
    [0, L.blockH]
  ];
  const stumpGeo = makeLatheProfile(stumpPairs, lodSeg(20, 12), [1.02, 1.0, 0.98], 38);
  const stumpMesh = markNamedPart(makeMesh('chopping_stump', stumpGeo, matBark));
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const capPairs = [
    [0, 0],
    [L.rCap * 0.98, 0],
    [L.rCap, L.capH * 0.22],
    [L.rCap, L.capH * 0.78],
    [L.rCap * 0.94, L.capH],
    [0, L.capH]
  ];
  const capGeo = makeLatheProfile(capPairs, lodSeg(20, 12), [1.02, 1.0, 0.98], 35);
  const capMesh = markNamedPart(makeMesh('chopping_top_cap', capGeo, matEndGrain));
  capMesh.position.set(0, L.blockH - 0.012 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const matRingDecal = makeCanvasDecal('mat_endgrain_rings_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.48;
    ctx2d.fillStyle = '#C99559';
    ctx2d.fillRect(0, 0, w, h);
    for (let i = 1; i <= 7; i++) {
      ctx2d.strokeStyle = i % 2 === 0 ? 'rgba(92, 56, 28, 0.52)' : 'rgba(122, 78, 40, 0.36)';
      ctx2d.lineWidth = i === 7 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + (i % 2 ? 3 : -2), cy, maxR * (i / 7.4), maxR * (i / 7.7), 0.15, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(62, 36, 18, 0.72)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - maxR * 0.12, cy - maxR * 0.08);
    ctx2d.lineTo(cx + maxR * 0.54, cy + maxR * 0.24);
    ctx2d.moveTo(cx - maxR * 0.38, cy + maxR * 0.18);
    ctx2d.lineTo(cx + maxR * 0.16, cy - maxR * 0.34);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(42, 24, 12, 0.85)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx + maxR * 0.02, cy - maxR * 0.28);
    ctx2d.lineTo(cx + maxR * 0.36, cy + maxR * 0.22);
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });

  const flatCapDia = L.rCap * 1.84;
  mountSurfaceDecal('chopping_top_decal', capMesh, matRingDecal, [flatCapDia * 0.88, flatCapDia * 0.88], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Three Grounded Buttress Roots (positioned clear of +X firewood stack)
  const rootAnglesDeg = [58, 178, 294];
  for (let ri = 0; ri < rootAnglesDeg.length; ri++) {
    const ang = (rootAnglesDeg[ri] * Math.PI) / 180;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rootPts = [
      [ca * (L.rMid * 0.72), L.blockH * 0.24, sa * (L.rMid * 0.72)],
      [ca * (L.rBase * 0.96), L.blockH * 0.11, sa * (L.rBase * 0.96)],
      [ca * (L.rBase + 0.065 * S), 0.028 * S, sa * (L.rBase + 0.065 * S)]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.068 * S, 0.054 * S, 0.028 * S], 10, 8, { capEnds: true });
    const rootMesh = makeMesh(`stump_root_${ri + 1}`, rootGeo, matBark);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  // 3. Twin Forged Iron Reinforcing Hoops, Clasps, Pull Rings & 1.5x Rivets
  const hoopDefs = [
    { id: 'lower', y: L.lowerHoopY, r: L.rLowerHoop, h: 0.046 * S },
    { id: 'upper', y: L.upperHoopY, r: L.rUpperHoop, h: 0.052 * S }
  ];
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 5);

  for (const hd of hoopDefs) {
    const bandThick = 0.015 * S;
    const hoopPairs = [
      [hd.r - 0.008 * S, -hd.h * 0.5],
      [hd.r + bandThick, -hd.h * 0.44],
      [hd.r + bandThick, hd.h * 0.44],
      [hd.r - 0.008 * S, hd.h * 0.5],
      [hd.r - 0.008 * S, -hd.h * 0.5]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPairs, lodSeg(22, 12), [1.02, 1.0, 0.98], 28));
    const hoopMesh = markNamedPart(makeMesh(`iron_hoop_${hd.id}`, hoopGeo, matIron));
    hoopMesh.position.set(0, hd.y, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetCount = 8;
    for (let i = 0; i < rivetCount; i++) {
      const a = (i / rivetCount) * Math.PI * 2 + 0.39;
      const rv = makeMesh(`hoop_rivet_${hd.id}_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(
        Math.cos(a) * (hd.r + bandThick + 0.002 * S) * 1.02,
        hd.y,
        Math.sin(a) * (hd.r + bandThick + 0.002 * S) * 0.98
      );
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Front & Back Cinch Clasps + Maker Plaque Decal
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.032 * S, 0.009 * S, 2, 2.6));
  const frontClasp = markNamedPart(makeMesh('hoop_clasp_f', claspGeo, matIron));
  frontClasp.position.set(0, L.upperHoopY, L.rUpperHoop * 0.98 + 0.012 * S);
  animGroup.add(frontClasp);

  const backClasp = makeMesh('hoop_clasp_b', claspGeo, matIron);
  backClasp.position.set(0, L.upperHoopY, -(L.rUpperHoop * 0.98 + 0.012 * S));
  animGroup.add(backClasp);
  claspGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_guild_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', w * 0.5, h * 0.52, w - 26);
  }, { width: 128, height: 64, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('maker_plaque_decal', frontClasp, matPlaqueDecal, [0.084 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Side Forged Pull Rings
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.072 * S, 0.008 * S, 2, 2.5));
  const sideRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`side_ring_plate_${tag}`, ringPlateGeo, matIron);
    plate.position.set(sx * (L.rMid * 1.02 + 0.008 * S), L.blockH * 0.52, 0);
    animGroup.add(plate);

    const ring = makeMesh(`side_ring_${tag}`, sideRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rMid * 1.02 + 0.022 * S), L.blockH * 0.47, 0);
    animGroup.add(ring);
  }
  ringPlateGeo.dispose();
  sideRingGeo.dispose();

  // Rear (-Z) Tool Loop & Iron Splitting Wedge (Back-3/4 Storytelling Detail)
  const loopGeo = makeRoundedBox(0.095 * S, 0.046 * S, 0.042 * S, 0.008 * S, 2, 2.4);
  const backLoop = markNamedPart(makeMesh('back_tool_loop', loopGeo, matLeather));
  backLoop.position.set(0, L.blockH * 0.52, -(L.rMid * 0.98 + 0.014 * S));
  animGroup.add(backLoop);
  loopGeo.dispose();

  const wedgePts = [
    [-0.026 * S, 0.068 * S],
    [0.026 * S, 0.068 * S],
    [0.018 * S, -0.025 * S],
    [0.0, -0.072 * S],
    [-0.018 * S, -0.025 * S]
  ];
  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.026 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const splittingWedge = markNamedPart(makeMesh('splitting_wedge', wedgeGeo, matSteel));
  splittingWedge.position.set(0, L.blockH * 0.52, -(L.rMid * 0.98 + 0.022 * S));
  splittingWedge.rotation.z = 0.08;
  animGroup.add(splittingWedge);
  wedgeGeo.dispose();

  // 4. Right-Side (-X) Wrought-Iron Hook & Hanging Brass Camp Lantern (Hero Asymmetry + NightMode)
  const bracketPts = [
    [-(L.rUpperHoop * 1.02 - 0.022 * S), L.upperHoopY, 0],
    [-(L.rUpperHoop * 1.02 + 0.065 * S), L.upperHoopY + 0.045 * S, 0],
    [-L.lanternX, L.lanternTopY + 0.048 * S, 0],
    [-L.lanternX, L.lanternTopY + 0.018 * S, 0]
  ];
  const bracketGeo = makeTaperedTube(bracketPts, [0.015 * S, 0.012 * S, 0.011 * S, 0.009 * S], 14, 8, { capEnds: true });
  const lanternBracket = markNamedPart(makeMesh('lantern_bracket', bracketGeo, matIron));
  animGroup.add(lanternBracket);
  bracketGeo.dispose();

  const bailGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12);
  const lanternBail = makeMesh('lantern_bail', bailGeo, matBrass);
  lanternBail.position.set(-L.lanternX, L.lanternTopY + 0.012 * S, 0);
  animGroup.add(lanternBail);
  bailGeo.dispose();

  const lanternCapPairs = [
    [0, 0],
    [L.rLantern * 1.08, 0],
    [L.rLantern * 1.02, 0.014 * S],
    [L.rLantern * 0.52, 0.042 * S],
    [L.rLantern * 0.24, 0.056 * S],
    [0, 0.058 * S]
  ];
  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(lanternCapPairs, lodSeg(14, 8), null, 32));
  const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(-L.lanternX, L.lanternTopY - 0.048 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBasePairs = [
    [0, 0],
    [L.rLantern * 0.88, 0],
    [L.rLantern * 1.04, 0.018 * S],
    [L.rLantern * 0.96, 0.038 * S],
    [0, 0.038 * S]
  ];
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(lanternBasePairs, lodSeg(14, 8), null, 32));
  const lanternBase = markNamedPart(makeMesh('lantern_base', lanternBaseGeo, matBrass));
  lanternBase.position.set(-L.lanternX, L.lanternBottomY, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const glassH = L.lanternH - 0.072 * S;
  const glassMidY = L.lanternBottomY + 0.034 * S + glassH * 0.5;
  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.72, glassH, lodSeg(14, 8));
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(-L.lanternX, glassMidY, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const corePairs = [
    [0, 0],
    [L.rLantern * 0.34, 0.008 * S],
    [L.rLantern * 0.38, 0.030 * S],
    [L.rLantern * 0.16, 0.062 * S],
    [0, 0.072 * S]
  ];
  const coreGeo = makeLatheProfile(corePairs, 10, null, 40);
  const lanternCore = markNamedPart(makeMesh('lantern_core', coreGeo, matGlow, false));
  lanternCore.position.set(-L.lanternX, L.lanternBottomY + 0.028 * S, 0);
  animGroup.add(lanternCore);
  coreGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const a = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rCage = L.rLantern * 0.90;
    const pBot = [-L.lanternX + Math.cos(a) * rCage, L.lanternBottomY + 0.026 * S, Math.sin(a) * rCage];
    const pTop = [-L.lanternX + Math.cos(a) * rCage, L.lanternTopY - 0.040 * S, Math.sin(a) * rCage];
    makeStrutBetween(`lantern_cage_post_${ci + 1}`, pBot, pTop, 0.0055 * S, matIron, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });
  }

  // 5. Embedded Woodsman's Hatchet (Structure Knob: hasHatchet)
  if (L.hasHatchet) {
    const hatchetGroup = new THREE.Group();
    hatchetGroup.name = 'embedded_hatchet_group';
    hatchetGroup.position.set(0.055 * S, L.topSurfaceY, -0.015 * S);
    hatchetGroup.rotation.set(0.08, -0.42, 0.22);
    animGroup.add(hatchetGroup);

    const bladePts = [
      [-0.062 * S, 0.054 * S],
      [0.016 * S, 0.044 * S],
      [0.088 * S, 0.072 * S],
      [0.098 * S, 0.015 * S],
      [0.082 * S, -0.046 * S],
      [0.012 * S, -0.022 * S],
      [-0.062 * S, -0.028 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.032 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const hatchetHead = markNamedPart(makeMesh('hatchet_head', bladeGeo, matSteel));
    hatchetHead.position.set(0, 0.046 * S, 0);
    hatchetHead.rotation.z = -1.18;
    hatchetGroup.add(hatchetHead);
    bladeGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.044 * S, 0.008 * S, 2, 2.6));
    const hatchetEye = makeMesh('hatchet_eye_collar', eyeGeo, matIron);
    hatchetEye.position.set(-0.018 * S, 0.088 * S, 0);
    hatchetEye.rotation.z = 0.36;
    hatchetGroup.add(hatchetEye);
    eyeGeo.dispose();

    const handlePts = [
      [0.015 * S, 0.028 * S, 0],
      [-0.032 * S, 0.115 * S, 0],
      [-0.105 * S, 0.225 * S, 0],
      [-0.175 * S, 0.325 * S, 0],
      [-0.225 * S, 0.395 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.019 * S, 0.021 * S, 0.018 * S, 0.020 * S, 0.025 * S], 16, 10, {
      profile: 'ribbon', aspect: 0.72, normalHint: [0, 0, 1], capEnds: true
    });
    const hatchetHandle = markNamedPart(makeMesh('hatchet_handle', handleGeo, matHandle));
    hatchetGroup.add(hatchetHandle);
    handleGeo.dispose();

    const gripPts = [
      [-0.125 * S, 0.252 * S, 0],
      [-0.165 * S, 0.310 * S, 0],
      [-0.200 * S, 0.360 * S, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.022 * S, 0.023 * S, 0.025 * S], 10, 10, {
      profile: 'ribbon', aspect: 0.75, normalHint: [0, 0, 1], capEnds: true
    });
    const hatchetGrip = makeMesh('hatchet_leather_grip', gripGeo, matLeather);
    hatchetGroup.add(hatchetGrip);
    gripGeo.dispose();

    const pommelGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const hatchetPommel = makeMesh('hatchet_pommel_cap', pommelGeo, matBrass);
    hatchetPommel.position.set(-0.228 * S, 0.400 * S, 0);
    hatchetGroup.add(hatchetPommel);
    pommelGeo.dispose();
  }

  // 6. Stacked Split Firewood Pyramid (Structure Knob: logCount 0..6, Sum-of-Radii Spaced)
  if (L.logCount > 0) {
    const dPts = [];
    const arcSeg = 9;
    for (let a = 0; a <= arcSeg; a++) {
      const th = (a / arcSeg) * Math.PI;
      dPts.push([Math.cos(th) * L.rLog, Math.sin(th) * L.rLog]);
    }
    const splitLogGeo = makeBeveledExtrude(dPts, L.logLen, L.logBevel, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    });
    const barkShellGeo = new THREE.CylinderGeometry(
      L.rLog + 0.006 * S, L.rLog + 0.006 * S, L.logLen * 0.96, 10, 1, false, -Math.PI * 0.48, Math.PI * 0.96
    );
    barkShellGeo.rotateX(Math.PI * 0.5);
    barkShellGeo.rotateZ(Math.PI * 0.5);

    const stepX = L.rLog * 2 + 0.016 * S;
    const logSlots = [
      [L.stackInnerX + L.rLog, L.logBevel, 0.02 * S],
      [L.stackInnerX + L.rLog + stepX, L.logBevel, -0.01 * S],
      [L.stackInnerX + L.rLog + stepX * 2, L.logBevel, 0.03 * S],
      [L.stackInnerX + L.rLog + stepX * 0.5, L.logBevel + L.rLog * 0.92, 0.01 * S],
      [L.stackInnerX + L.rLog + stepX * 1.5, L.logBevel + L.rLog * 0.92, -0.02 * S],
      [L.stackInnerX + L.rLog + stepX * 1.0, L.logBevel + L.rLog * 1.84, 0.00 * S]
    ];

    for (let li = 0; li < L.logCount; li++) {
      const [lx, ly, lz] = logSlots[li];
      const yawJitter = (rand() - 0.5) * 0.08;
      const logMesh = makeMesh(`firewood_log_${li + 1}`, splitLogGeo, matEndGrain);
      logMesh.position.set(lx, ly, lz);
      logMesh.rotation.y = yawJitter;
      animGroup.add(logMesh);

      const barkMesh = makeMesh(`firewood_bark_${li + 1}`, barkShellGeo, matBark);
      barkMesh.position.set(lx, ly + 0.002 * S, lz);
      barkMesh.rotation.y = yawJitter;
      animGroup.add(barkMesh);
    }
    splitLogGeo.dispose();
    barkShellGeo.dispose();
  }

  // 7. Tertiary Scattered Wood Chips (Top Surface + Ground)
  const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.2)));
  const chipPlacements = [
    [-0.085 * S, L.topSurfaceY + 0.005 * S, 0.095 * S, 0.4],
    [0.115 * S, L.topSurfaceY + 0.005 * S, 0.082 * S, -0.7]
  ];
  if (L.logCount > 0) {
    chipPlacements.push(
      [L.stackInnerX + 0.04 * S, 0.006 * S, L.logLen * 0.5 + 0.055 * S, 0.9],
      [L.stackInnerX + L.rLog * 2.2, 0.006 * S, L.logLen * 0.5 + 0.042 * S, -0.5]
    );
  }
  for (let ci = 0; ci < chipPlacements.length; ci++) {
    const [cx, cy, cz, cyaw] = chipPlacements[ci];
    const chip = makeMesh(`wood_chip_${ci + 1}`, chipGeo, matEndGrain);
    chip.position.set(cx, cy, cz);
    chip.rotation.y = cyaw;
    animGroup.add(chip);
  }
  chipGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [0.055 * S, L.topSurfaceY, -0.015 * S], [0, -0.42, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [-L.lanternX, L.lanternTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(stumpMesh, {
    name: 'col_chopping_stump',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_chopping_station',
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