// Asset: artisan_brush_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tabletop artisan & calligraphy brush rack with arched scroll crossbar, graduated hanging brushes,
// brass hardware, recessed drip tray, and optional ceramic rinse jar & carved inkstone station.

export const meta = {
  id: 'artisan_brush_rack',
  name: 'Artisan Brush Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'tool_rack', 'customizable_colorway'],
  sceneTags: ['crafting', 'studio', 'brush', 'rack', 'art', 'calligraphy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left hanging peg for artist or calligraphy brush',
    slot_2: 'Center hanging peg for primary wash brush',
    slot_3: 'Right hanging peg for fine detail brush',
    top_stack: 'Front base tray deck for inkstone, rinse jar, or small pigment pot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'ebony_lacquer', 'bamboo_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.40,
      max: 0.76,
      step: 0.04
    },
    brushCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasInkTray: {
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
      label: 'Warm Walnut Studio Rack',
      values: { colorway: 'warm_walnut', accentColor: '', rackWidth: 0.56, brushCount: 5, hasInkTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Brush Stand',
      values: { colorway: 'bamboo_studio', accentColor: '', rackWidth: 0.40, brushCount: 3, hasInkTray: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Calligrapher Rack',
      values: { colorway: 'ebony_lacquer', accentColor: '', rackWidth: 0.76, brushCount: 7, hasInkTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Atelier Rack',
      values: { colorway: 'ebony_lacquer', accentColor: '#FF9E2C', rackWidth: 0.60, brushCount: 5, hasInkTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Display Rack',
      values: { colorway: 'bamboo_studio', accentColor: '#00E5FF', rackWidth: 0.72, brushCount: 6, hasInkTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_artist_easel',
    'ceramic_paint_palette',
    'calligraphy_inkstone_set',
    'pigment_jar_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'ebony_lacquer', 'bamboo_studio'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.40, 0.76, 0.56);
  const brushCount = clampInt(options.brushCount, 3, 7, 5);
  const hasInkTray = options.hasInkTray !== undefined ? Boolean(options.hasInkTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, brushCount, hasInkTray, nightMode, scale: scaleVal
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
    warm_walnut: {
      wood: '#8C5832',
      woodDark: '#5C371E',
      brass: '#D4A24C',
      ceramic: '#DCE6E2',
      slate: '#49505C',
      bristle: '#F2E7D3',
      dip: '#2F6FD6',
      handleAlt: '#B64638',
      gem: '#FF9E2C'
    },
    ebony_lacquer: {
      wood: '#3A3134',
      woodDark: '#231E21',
      brass: '#E0B254',
      ceramic: '#C94B4B',
      slate: '#3B424D',
      bristle: '#F6EFE2',
      dip: '#2A2F38',
      handleAlt: '#8B333B',
      gem: '#FF9E2C'
    },
    bamboo_studio: {
      wood: '#C59A5B',
      woodDark: '#8F6836',
      brass: '#C99B49',
      ceramic: '#EDE6D6',
      slate: '#58606B',
      bristle: '#F7F0E2',
      dip: '#3B8C5A',
      handleAlt: '#6D8B74',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 0.52 * S;
  const baseW = rackW * 1.08;
  const baseH = 0.044 * S;
  const baseD = 0.26 * S;
  const footH = 0.024 * S;
  const baseTopY = footH + baseH;
  const trayFloorY = baseTopY - 0.015 * S;
  const zRail = -0.038 * S;
  const postX = rackW * 0.42;
  const postW = 0.034 * S;
  const postD = 0.038 * S;
  const postBotY = trayFloorY - 0.008 * S;
  const postTopY = rackH - 0.044 * S;
  const postH = postTopY - postBotY;
  const beamW = rackW * 1.14;
  const beamH = 0.036 * S;
  const beamD = 0.044 * S;
  const beamY = postTopY + 0.006 * S;
  const lowerRailY = baseTopY + 0.056 * S;
  const pegY = beamY - beamH * 0.5 - 0.004 * S;
  const rJar = 0.038 * S;
  const jarH = 0.084 * S;
  const jarX = rackW * 0.24;
  const jarZ = 0.056 * S;
  const inkW = 0.108 * S;
  const inkD = 0.074 * S;
  const inkH = 0.022 * S;
  const inkX = -rackW * 0.18;
  const inkZ = 0.056 * S;

  const L = strictLayout({
    S, rackW, rackH, baseW, baseH, baseD, footH, baseTopY, trayFloorY,
    zRail, postX, postW, postD, postBotY, postTopY, postH,
    beamW, beamH, beamD, beamY, lowerRailY, pegY,
    rJar, jarH, jarX, jarZ, inkW, inkD, inkH, inkX, inkZ,
    brushCount, hasInkTray
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.04, weathering: 'subtle'
  });
  const matHandleAlt = makeMat('mat_brush_handle_alt', 'wood_natural', {
    color: pal.handleAlt, roughness: 0.56, metalness: 0.04
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_rinse_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matSlate = makeMat('mat_inkstone_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBristleTip = makeMat('mat_brush_bristle_dip', 'cloth_accent', {
    color: pal.dip, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matInkLiquid = makeMat('mat_ink_liquid', 'glass_clear', {
    color: '#1A2028', roughness: 0.10, metalness: 0.16
  });
  const matFinialGem = makeMat('mat_finial_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_brush_handle_alt) matByName.mat_brush_handle_alt.color.set(p.handleAlt);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rinse_ceramic) matByName.mat_rinse_ceramic.color.set(p.ceramic);
    if (matByName.mat_inkstone_slate) matByName.mat_inkstone_slate.color.set(p.slate);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_brush_bristle_dip) matByName.mat_brush_bristle_dip.color.set(p.dip);
    if (matByName.mat_finial_gem) {
      matByName.mat_finial_gem.color.set(gHex);
      setDayEmissive(matByName.mat_finial_gem, gHex, 0.15);
      setNightEmissive(matByName.mat_finial_gem, gHex, 1.45);
    }
  });

  // --- Primary Base Plinth & Sculpted Bun Feet ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.022 * S, 0.015 * S, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('rack_base_tray', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.026 * S, L.footH * 0.42],
    [0.022 * S, L.footH * 0.85],
    [0.016 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.baseH + 0.006 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`rack_corner_bracket_${tag}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`rack_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // --- Front Atelier Nameplate Decal ---
  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('rack_front_plaque', baseMesh, matPlaqueDecal, [0.135 * S, 0.030 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Twin Upright Posts, Brass Collars & Side Scroll Braces ---
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.008 * S, 2, smoothVal, 0.90);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.postW * 0.68, 0],
    [L.postW * 0.74, 0.011 * S],
    [L.postW * 0.68, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8)));
  const bracePts = [
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.024 * S],
    [0.022 * S, 0.056 * S],
    [0, 0.088 * S]
  ];
  const braceGeo = makeBeveledExtrude(bracePts, 0.022 * S, 0.0045 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rack_post_${sideTag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.postBotY + L.postH * 0.5, L.zRail);
    animGroup.add(post);

    const botCollar = makeMesh(`rack_collar_bot_${sideTag}`, collarGeo, matBrass);
    botCollar.position.set(sx * L.postX, L.trayFloorY - 0.002 * S, L.zRail);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`rack_collar_top_${sideTag}`, collarGeo, matBrass);
    topCollar.position.set(sx * L.postX, L.postTopY - 0.032 * S, L.zRail);
    animGroup.add(topCollar);

    const braceF = makeMesh(`rack_brace_f_${sideTag}`, braceGeo, matWoodDark);
    braceF.position.set(sx * L.postX, L.trayFloorY - 0.003 * S, L.zRail + L.postD * 0.35);
    animGroup.add(braceF);

    const braceB = makeMesh(`rack_brace_b_${sideTag}`, braceGeo, matWoodDark);
    braceB.rotation.y = Math.PI;
    braceB.position.set(sx * L.postX, L.trayFloorY - 0.003 * S, L.zRail - L.postD * 0.35);
    animGroup.add(braceB);
  }
  postGeo.dispose();
  collarGeo.dispose();
  braceGeo.dispose();

  // --- Arched Top Crossbar with Scroll Ends ---
  const halfBW = L.beamW * 0.5;
  const beamPts = [
    [-halfBW, 0.012 * S],
    [-halfBW + 0.022 * S, -L.beamH * 0.45],
    [-L.postX, -L.beamH * 0.52],
    [0, -L.beamH * 0.44],
    [L.postX, -L.beamH * 0.52],
    [halfBW - 0.022 * S, -L.beamH * 0.45],
    [halfBW, 0.012 * S],
    [halfBW - 0.014 * S, L.beamH * 0.68],
    [L.postX, L.beamH * 0.48],
    [0, L.beamH * 0.62],
    [-L.postX, L.beamH * 0.48],
    [-halfBW + 0.014 * S, L.beamH * 0.68]
  ];
  const beamGeo = makeBeveledExtrude(beamPts, L.beamD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const topBeam = markNamedPart(makeMesh('rack_top_beam', beamGeo, matWoodDark));
  topBeam.position.set(0, L.beamY, L.zRail);
  animGroup.add(topBeam);
  beamGeo.dispose();

  // Brass end-caps on top beam scrolls + asymmetric glowing studio finial on left crown
  const finialCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.021 * S, 0.014 * S],
    [0.014 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(12, 8)));
  const leftCup = makeMesh('rack_finial_cup_l', finialCupGeo, matBrass);
  leftCup.position.set(L.postX, L.beamY + L.beamH * 0.42, L.zRail);
  animGroup.add(leftCup);

  const rightCup = makeMesh('rack_finial_cup_r', finialCupGeo, matBrass);
  rightCup.position.set(-L.postX, L.beamY + L.beamH * 0.42, L.zRail);
  animGroup.add(rightCup);
  finialCupGeo.dispose();

  const rightKnobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0.006 * S], [0.013 * S, 0.016 * S], [0.006 * S, 0.026 * S], [0, 0.030 * S]
  ], lodSeg(10, 8));
  const rightKnob = makeMesh('rack_finial_knob_r', rightKnobGeo, matBrass);
  rightKnob.position.set(-L.postX, L.beamY + L.beamH * 0.42 + 0.020 * S, L.zRail);
  animGroup.add(rightKnob);
  rightKnobGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const finialGem = markNamedPart(makeMesh('rack_finial_lantern_gem', gemGeo, matFinialGem, false));
  finialGem.position.set(L.postX, L.beamY + L.beamH * 0.42 + 0.032 * S, L.zRail);
  finialGem.rotation.y = Math.PI * 0.25;
  animGroup.add(finialGem);
  gemGeo.dispose();

  // --- Lower Back Stretcher Rail & Rear Medallion (Back-3/4 Polish) ---
  const backRailW = L.postX * 2.0 - L.postW * 0.4;
  const backRailGeo = makeRoundedBox(backRailW, 0.026 * S, 0.020 * S, 0.005 * S, 2, smoothVal);
  const backRail = markNamedPart(makeMesh('rack_back_rail', backRailGeo, matWoodDark));
  backRail.position.set(0, L.lowerRailY, L.zRail - 0.004 * S);
  animGroup.add(backRail);
  backRailGeo.dispose();

  const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.007 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(12, 8)));
  const backMedallion = makeMesh('rack_back_medallion', medalGeo, matBrass);
  backMedallion.rotation.x = -Math.PI * 0.5;
  backMedallion.position.set(0, L.lowerRailY, L.zRail - 0.012 * S);
  animGroup.add(backMedallion);
  medalGeo.dispose();

  // --- Hanging Brushes & Brass Pegs ---
  const pegGeo = makeLatheProfile([
    [0, 0],
    [0.0045 * S, 0],
    [0.0042 * S, 0.022 * S],
    [0.0072 * S, 0.027 * S],
    [0.0068 * S, 0.032 * S],
    [0, 0.034 * S]
  ], lodSeg(8, 6));
  const cordGeo = new THREE.TorusGeometry(0.010 * S, 0.0022 * S, 6, 10);

  const usableSpan = L.postX * 2.0 - 0.11 * S;
  const slotAnchors = [];

  for (let i = 0; i < L.brushCount; i++) {
    const t = L.brushCount > 1 ? i / (L.brushCount - 1) : 0.5;
    const bx = -usableSpan * 0.5 + t * usableSpan;
    const sizeFactor = 1.12 - t * 0.34;
    const handleLen = (0.195 * sizeFactor) * S;
    const ferruleLen = (0.026 * sizeFactor) * S;
    const bristleLen = (0.058 * sizeFactor) * S;
    const rHandle = (0.0085 * sizeFactor) * S;
    const rBristle = (0.0115 * sizeFactor) * S;

    const peg = makeMesh(`rack_peg_${i + 1}`, pegGeo, matBrass);
    peg.rotation.x = Math.PI * 0.5;
    peg.position.set(bx, L.pegY + 0.008 * S, L.zRail + L.beamD * 0.25);
    animGroup.add(peg);

    const brushHangY = L.pegY + 0.004 * S;
    const brushZ = L.zRail + L.beamD * 0.25 + 0.020 * S;
    slotAnchors.push([bx, brushHangY, brushZ]);

    const tiltZ = (rand() - 0.5) * 0.065;
    const cord = makeMesh(`brush_cord_${i + 1}`, cordGeo, matWoodDark);
    cord.position.set(bx, brushHangY - 0.004 * S, brushZ);
    animGroup.add(cord);

    const handleTopY = brushHangY - 0.012 * S;
    const handleGeo = makeLatheProfile([
      [0, -handleLen],
      [rHandle * 0.96, -handleLen],
      [rHandle * 1.05, -handleLen * 0.62],
      [rHandle * 0.88, -handleLen * 0.20],
      [rHandle * 0.72, -0.006 * S],
      [rHandle * 0.45, 0],
      [0, 0]
    ], lodSeg(10, 8));
    const handleMat = i % 2 === 1 ? matHandleAlt : matWood;
    const handleMesh = makeMesh(`brush_handle_${i + 1}`, handleGeo, handleMat);
    handleMesh.position.set(bx, handleTopY, brushZ);
    handleMesh.rotation.z = tiltZ;
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const sinT = Math.sin(tiltZ);
    const cosT = Math.cos(tiltZ);
    const ferruleTopX = bx + sinT * handleLen;
    const ferruleTopY = handleTopY - cosT * handleLen;

    const ferruleGeo = makeLatheProfile([
      [0, -ferruleLen],
      [rHandle * 1.06, -ferruleLen],
      [rHandle * 1.14, -ferruleLen * 0.5],
      [rHandle * 1.04, 0.003 * S],
      [0, 0.003 * S]
    ], lodSeg(10, 8));
    const ferruleMesh = makeMesh(`brush_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferruleMesh.position.set(ferruleTopX, ferruleTopY, brushZ);
    ferruleMesh.rotation.z = tiltZ;
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bristleTopX = ferruleTopX + sinT * ferruleLen;
    const bristleTopY = ferruleTopY - cosT * ferruleLen;
    const bristleGeo = makeLatheProfile([
      [0, -bristleLen],
      [rBristle * 0.22, -bristleLen * 0.86],
      [rBristle * 0.78, -bristleLen * 0.56],
      [rBristle * 1.04, -bristleLen * 0.24],
      [rHandle * 0.96, 0.004 * S],
      [0, 0.004 * S]
    ], lodSeg(10, 8));
    const bristleMat = i % 3 === 0 ? matBristleTip : matBristle;
    const bristleMesh = makeMesh(`brush_bristle_${i + 1}`, bristleGeo, bristleMat);
    bristleMesh.position.set(bristleTopX, bristleTopY, brushZ);
    bristleMesh.rotation.z = tiltZ;
    animGroup.add(bristleMesh);
    bristleGeo.dispose();
  }
  pegGeo.dispose();
  cordGeo.dispose();

  // --- Optional Ceramic Rinse Jar & Carved Slate Inkstone Station ---
  if (L.hasInkTray) {
    const jarGeo = makeLatheProfile([
      [0, 0],
      [L.rJar * 0.78, 0],
      [L.rJar * 1.02, L.jarH * 0.34],
      [L.rJar * 0.96, L.jarH * 0.72],
      [L.rJar * 0.84, L.jarH * 0.90],
      [L.rJar * 0.94, L.jarH],
      [L.rJar * 0.74, L.jarH],
      [L.rJar * 0.68, L.jarH * 0.78],
      [0, L.jarH * 0.78]
    ], lodSeg(14, 10));
    const jarMesh = markNamedPart(makeMesh('rinse_jar', jarGeo, matCeramic));
    jarMesh.position.set(L.jarX, L.trayFloorY - 0.002 * S, L.jarZ);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.67, 0], [L.rJar * 0.67, 0.005 * S], [0, 0.005 * S]
    ], lodSeg(12, 8));
    const waterMesh = makeMesh('rinse_jar_water', waterGeo, matInkLiquid);
    waterMesh.position.set(L.jarX, L.trayFloorY + L.jarH * 0.76, L.jarZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const inkstoneGeo = makeRecessedPanel(L.inkW, L.inkH, L.inkD, 0.013 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
    const inkstone = markNamedPart(makeMesh('inkstone_body', inkstoneGeo, matSlate));
    inkstone.position.set(L.inkX, L.trayFloorY + L.inkH * 0.5 - 0.002 * S, L.inkZ);
    animGroup.add(inkstone);
    inkstoneGeo.dispose();

    const poolGeo = makeRoundedBox(L.inkW - 0.028 * S, 0.006 * S, L.inkD - 0.028 * S, 0.002 * S, 1, 2.6);
    const inkPool = makeMesh('inkstone_pool', poolGeo, matInkLiquid);
    inkPool.position.set(L.inkX, L.trayFloorY + L.inkH - 0.008 * S, L.inkZ);
    animGroup.add(inkPool);
    poolGeo.dispose();

    const restPts = [
      [-0.024 * S, 0], [0.024 * S, 0], [0.020 * S, 0.014 * S],
      [0.010 * S, 0.018 * S], [0, 0.010 * S], [-0.010 * S, 0.018 * S], [-0.020 * S, 0.014 * S]
    ];
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(restPts, 0.012 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const brushRest = makeMesh('inkstone_brush_rest', restGeo, matBrass);
    brushRest.position.set(L.inkX + L.inkW * 0.5 + 0.026 * S, L.trayFloorY - 0.001 * S, L.inkZ + 0.008 * S);
    animGroup.add(brushRest);
    restGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  const midIdx = Math.floor(slotAnchors.length * 0.5);
  const s1 = slotAnchors[0] || [-L.postX * 0.6, L.pegY, L.zRail + 0.03 * S];
  const s2 = slotAnchors[midIdx] || [0, L.pegY, L.zRail + 0.03 * S];
  const s3 = slotAnchors[slotAnchors.length - 1] || [L.postX * 0.6, L.pegY, L.zRail + 0.03 * S];

  addSocket('slot_1', animGroup, s1, [0, 0, 0], { accepts: ['tool', 'prop_small'] });
  addSocket('slot_2', animGroup, s2, [0, 0, 0], { accepts: ['tool', 'prop_small'] });
  addSocket('slot_3', animGroup, s3, [0, 0, 0], { accepts: ['tool', 'prop_small'] });
  addSocket('top_stack', animGroup, [0, L.trayFloorY, L.jarZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_rack_frame',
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