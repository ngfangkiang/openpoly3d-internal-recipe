// Asset: weathered_knight_graveyard_cross | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'weathered_knight_graveyard_cross',
  name: 'Weathered Knight Graveyard Cross',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stone_mineral', 'customizable_colorway', 'decorative_monument'],
  sceneTags: ['graveyard', 'knight', 'cross', 'stone', 'ruins', 'gothic', 'monument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_top_sparkle: 'Top crown of the stone cross for glowing dust or ghostly vfx sparklets',
    base_offering: 'Left/right flat ledge of the tiered plinth for candles or shield props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_slate',
      options: ['mossy_slate', 'ancient_sandstone', 'plague_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crossHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.30,
      step: 0.10
    },
    hasErodedBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    weatheringIntensity: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.20,
      max: 1.00,
      step: 0.05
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
      label: 'Mossy Graveyard Cross',
      values: { colorway: 'mossy_slate', accentColor: '', crossHeight: 1.85, hasErodedBase: true, weatheringIntensity: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Clean Tombstone Cross',
      values: { colorway: 'ancient_sandstone', accentColor: '', crossHeight: 1.40, hasErodedBase: false, weatheringIntensity: 0.20, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Cross Monument',
      values: { colorway: 'plague_granite', accentColor: '', crossHeight: 2.30, hasErodedBase: true, weatheringIntensity: 0.95, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Spectral Ghostly Tomb Cross',
      values: { colorway: 'mossy_slate', accentColor: '#00E5FF', crossHeight: 1.90, hasErodedBase: true, weatheringIntensity: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Sandstone Cross',
      values: { colorway: 'ancient_sandstone', accentColor: '#FF9E2C', crossHeight: 1.70, hasErodedBase: true, weatheringIntensity: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ruined_gothic_cathedral_pillar',
    'mossy_graveyard_coffin',
    'ancient_stone_sarcophagus',
    'gothic_graveyard_fence_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_slate', 'ancient_sandstone', 'plague_granite'], 'mossy_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crossHeight = clamp(options.crossHeight, 1.40, 2.30, 1.85);
  const hasErodedBase = options.hasErodedBase !== undefined ? Boolean(options.hasErodedBase) : true;
  const weatheringIntensity = clamp(options.weatheringIntensity, 0.20, 1.00, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crossHeight, hasErodedBase, weatheringIntensity, nightMode, scale: scaleVal
  });

  const PALETTES = {
    mossy_slate:       { stone: '#4A5043', trim: '#6B7364', base: '#3E4238', accent: '#39A25E', glow: '#00E5FF' },
    ancient_sandstone: { stone: '#A6927B', trim: '#BFAB93', base: '#8F7E69', accent: '#D4A24C', glow: '#FF9E2C' },
    plague_granite:    { stone: '#32343A', trim: '#43474F', base: '#25272B', accent: '#8B2E3D', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = crossHeight * S;
  const plinthW = 0.95 * S;
  const plinthD = 0.95 * S;
  const plinthH = 0.24 * S;
  const subPlinthH = 0.16 * S;
  const shaftW = 0.18 * S;
  const shaftD = 0.18 * S;
  const L = strictLayout({ S, totalH, plinthW, plinthD, plinthH, subPlinthH, shaftW, shaftD });

  const matStone = makeMat('mat_cross_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: { strength: weatheringIntensity }
  });

  const matMoss = makeMat('mat_cross_moss', 'organic_skin', {
    color: pal.accent,
    roughness: 0.94,
    metalness: 0.0,
    weathering: 'none'
  });

  const matTrim = makeMat('mat_cross_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.05,
    microTexture: true,
    microKind: 'stone'
  });

  const matGlow = makeMat('mat_cross_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.15,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive, setDayEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cross_stone) matByName.mat_cross_stone.color.set(p.stone);
    if (matByName.mat_cross_trim) matByName.mat_cross_trim.color.set(p.trim);
    if (matByName.mat_cross_moss) matByName.mat_cross_moss.color.set(p.accent);
    if (matByName.mat_cross_glow) {
      matByName.mat_cross_glow.color.set(gHex);
      setNightEmissive(matByName.mat_cross_glow, gHex, 1.45);
      setDayEmissive(matByName.mat_cross_glow, gHex, 0.0);
    }
  });

  // Base Step 1: Bottom Sub-Plinth (Wide and bevelled)
  const subPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.subPlinthH, L.plinthD, 0.024 * S, 1, { taper: 0.94 }));
  const subPlinth = markNamedPart(makeMesh('cross_sub_plinth', subPlinthGeo, matStone));
  subPlinth.position.set(0, L.subPlinthH * 0.5, 0);
  animGroup.add(subPlinth);
  subPlinthGeo.dispose();

  // Base Step 2: Mid Plinth (Slightly smaller, holds inscription panel)
  const midPlinthW = L.plinthW * 0.82;
  const midPlinthD = L.plinthD * 0.82;
  const midPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(midPlinthW, L.plinthH, midPlinthD, 0.018 * S, 1, { taper: 0.92 }));
  const midPlinth = markNamedPart(makeMesh('cross_mid_plinth', midPlinthGeo, matStone));
  midPlinth.position.set(0, L.subPlinthH + L.plinthH * 0.5, 0);
  animGroup.add(midPlinth);
  midPlinthGeo.dispose();

  // Decorative recessed inscription panel on front +Z face
  const panelW = midPlinthW * 0.68;
  const panelH = L.plinthH * 0.62;
  const panelD = 0.045 * S;
  const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, 0.026 * S, 0.016 * S, 0.006 * S, { face: '+z' }));
  const panel = makeMesh('cross_inscription_panel', panelGeo, matTrim);
  panel.position.set(0, L.subPlinthH + L.plinthH * 0.5, midPlinthD * 0.5 - panelD * 0.4);
  animGroup.add(panel);
  panelGeo.dispose();

  // Decal: Medieval Cross Sigil / Epitaph drawing
  const matEpitaphDecal = makeCanvasDecal('mat_cross_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#25272B';
    ctx2d.lineWidth = 4;
    // Outer border
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    // Draw Knight's shield outline
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.2);
    ctx2d.lineTo(w * 0.72, h * 0.2);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.8, w * 0.5, h * 0.9);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.8, w * 0.28, h * 0.5);
    ctx2d.lineTo(w * 0.28, h * 0.2);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(0,0,0,0.15)';
    ctx2d.fill();
    ctx2d.stroke();
    // Inner Cross emblem in shield
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.46, h * 0.3);
    ctx2d.lineTo(w * 0.54, h * 0.3);
    ctx2d.lineTo(w * 0.54, h * 0.7);
    ctx2d.lineTo(w * 0.46, h * 0.7);
    ctx2d.closePath();
    ctx2d.moveTo(w * 0.38, h * 0.42);
    ctx2d.lineTo(w * 0.62, h * 0.42);
    ctx2d.lineTo(w * 0.62, h * 0.50);
    ctx2d.lineTo(w * 0.38, h * 0.50);
    ctx2d.closePath();
    ctx2d.fillStyle = '#1A1C20';
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.90, metalness: 0.05 });

  mountSurfaceDecal('cross_front_crest', panel, matEpitaphDecal, [panelW * 0.82, panelH * 0.82], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Base Step 3: Pedestal Cap (holds the cross shaft)
  const capW = midPlinthW * 0.72;
  const capD = midPlinthD * 0.72;
  const capH = 0.08 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capD, 0.012 * S, 1, { taper: 0.96 }));
  const pedestalCap = makeMesh('cross_pedestal_cap', capGeo, matTrim);
  pedestalCap.position.set(0, L.subPlinthH + L.plinthH + capH * 0.5, 0);
  animGroup.add(pedestalCap);
  capGeo.dispose();

  // Asymmetry element: Knight's broken stone sword propped against the grave
  if (hasErodedBase) {
    const swordBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0], [0.024 * S, 0], [0.018 * S, 0.46 * S], [0, 0.48 * S], [-0.018 * S, 0.46 * S]],
      0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.002 * S }
    ));
    const swordHiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 3));

    const swordOffset = makeOffsetGroup(animGroup, 'broken_sword_offset', {
      rot: [0.18, -0.42, -0.25],
      pos: [-L.plinthW * 0.28, L.subPlinthH + 0.04 * S, L.plinthD * 0.32]
    });

    const blade = makeMesh('broken_sword_blade', swordBladeGeo, matStone);
    blade.position.set(0, 0, 0);
    swordOffset.add(blade);
    swordBladeGeo.dispose();

    const hilt = makeMesh('broken_sword_hilt', swordHiltGeo, matTrim);
    hilt.position.set(0, 0.012 * S, 0);
    swordOffset.add(hilt);
    swordHiltGeo.dispose();
  }

  // Organic Scatter: Stony ruins & crumbling blocks clustered around base
  if (hasErodedBase) {
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.14 * S, 0.008 * S, 1, 3));
    const rubblePositions = [
      { pos: [L.plinthW * 0.38, 0.06 * S, -L.plinthD * 0.24], rot: [0.4, 0.8, -0.3] },
      { pos: [L.plinthW * 0.42, 0.04 * S, L.plinthD * 0.36], rot: [-0.6, -0.3, 0.9] },
      { pos: [-L.plinthW * 0.46, 0.05 * S, -L.plinthD * 0.38], rot: [0.2, -1.1, -0.4] }
    ];
    rubblePositions.forEach((data, index) => {
      const rubble = makeMesh(`cross_rubble_block_${index}`, blockGeo, matStone);
      rubble.position.set(data.pos[0], data.pos[1], data.pos[2]);
      rubble.rotation.set(data.rot[0], data.rot[1], data.rot[2]);
      animGroup.add(rubble);
    });
    blockGeo.dispose();

    // Moss patches layered on the base (Warm organic voxel-puff clumps)
    const mossBlobGeo = makeSmoothBlob(0.12 * S, {
      wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.2, scaleX: 1.45, scaleY: 0.32, scaleZ: 0.95, seed: 42
    });
    const moss1 = makeMesh('cross_moss_clump_1', mossBlobGeo, matMoss);
    moss1.position.set(-midPlinthW * 0.38, L.subPlinthH + 0.02 * S, midPlinthD * 0.38);
    moss1.rotation.set(0.1, 0.4, 0.2);
    animGroup.add(moss1);

    const moss2 = makeMesh('cross_moss_clump_2', mossBlobGeo, matMoss);
    moss2.position.set(midPlinthW * 0.32, L.subPlinthH + L.plinthH + 0.01 * S, -midPlinthD * 0.32);
    moss2.rotation.set(-0.1, -0.8, -0.15);
    animGroup.add(moss2);
    mossBlobGeo.dispose();
  }

  // Cross Assembly - Shaft, Arms, Gilded Circle frame, and central Gem
  const startY = L.subPlinthH + L.plinthH + capH;
  const crossH = L.totalH - startY;

  // Vertical Shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, crossH, L.shaftD, 0.012 * S, 1, { taper: 0.96 }));
  const shaft = makeMesh('cross_shaft', shaftGeo, matStone);
  shaft.position.set(0, startY + crossH * 0.5, 0);
  animGroup.add(shaft);
  shaftGeo.dispose();

  // Horizontal Cross Arms
  const armW = crossH * 0.52;
  const armH = L.shaftW * 0.95;
  const armD = L.shaftD * 0.95;
  const armY = startY + crossH * 0.72;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armW, armH, armD, 0.011 * S, 1, { taper: 0.96 }));
  const arm = makeMesh('cross_horizontal_arms', armGeo, matStone);
  arm.position.set(0, armY, 0);
  animGroup.add(arm);
  armGeo.dispose();

  // Gothic Ring Aureole wrapping around the cross intersection
  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(armW * 0.35, 0.024 * S, 8, 24));
  const aureoleRing = makeMesh('cross_gothic_aureole', ringGeo, matTrim);
  aureoleRing.position.set(0, armY, 0);
  animGroup.add(aureoleRing);
  ringGeo.dispose();

  // Bevelled structural caps for the cross ends
  const capSize = L.shaftW * 1.15;
  const capThick = 0.045 * S;
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSize, capThick, capSize, 0.008 * S, 1, { taper: 0.92 }));

  // Top Cap
  const topCap = makeMesh('cross_cap_top', endCapGeo, matTrim);
  topCap.position.set(0, startY + crossH + capThick * 0.3, 0);
  animGroup.add(topCap);

  // Left & Right Caps
  for (const sx of [-1, 1]) {
    const sideCap = makeMesh(`cross_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matTrim);
    sideCap.rotation.z = sx * Math.PI / 2;
    sideCap.position.set(sx * (armW * 0.5 + capThick * 0.3), armY, 0);
    animGroup.add(sideCap);
  }
  endCapGeo.dispose();

  // Central Gothic glowing seal or crystal embedded in the intersection
  const octaGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const centralGem = makeMesh('cross_central_relic_gem', octaGeo, matGlow, false);
  centralGem.position.set(0, armY, L.shaftD * 0.51);
  centralGem.rotation.set(0.15, 0.25, 0.1);
  animGroup.add(centralGem);
  octaGeo.dispose();

  // Standard Sockets
  addSocket('vfx_top_sparkle', animGroup, [0, L.totalH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'light_source']
  });

  addSocket('base_offering', animGroup, [midPlinthW * 0.36, L.subPlinthH + L.plinthH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Rigid Static Diorama Colliders
  addAutoCollider(animGroup, {
    name: 'col_cross_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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