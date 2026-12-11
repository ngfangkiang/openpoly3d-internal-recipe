// Asset: dungeon_guillotine | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic blade_pivot + lever_pivot + stock_lid_pivot)
// Proportions: vinyl_chibi G2 rounded oak scaffold, forged iron hardware, angled steel blade, optional basket & steps

export const meta = {
  id: 'dungeon_guillotine',
  name: 'Dungeon Guillotine',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trap', 'animated_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'guillotine', 'trap', 'medieval', 'prop', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the wooden stock cradle for prop or status VFX placement',
    slot_1: 'Front basket or scaffold deck slot for collecting props or pickups',
    top_stack: 'Top center of the upper crossbeam for stacking banners, torches, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_inquisition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.05,
      step: 0.05
    },
    hasBasketAndSteps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bladeDrop: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Scaffold',
      values: { colorway: 'royal_oak', accentColor: '', frameHeight: 2.55, hasBasketAndSteps: true, bladeDrop: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Frame',
      values: { colorway: 'ironbound_crypt', accentColor: '', frameHeight: 2.10, hasBasketAndSteps: false, bladeDrop: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Executioner',
      values: { colorway: 'gilded_inquisition', accentColor: '', frameHeight: 3.05, hasBasketAndSteps: true, bladeDrop: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Crypt Trap',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', frameHeight: 2.60, hasBasketAndSteps: true, bladeDrop: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dropped Minimalist Frame',
      values: { colorway: 'gilded_inquisition', accentColor: '#FF9E2C', frameHeight: 2.80, hasBasketAndSteps: false, bladeDrop: 0.95, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dungeon_stocks',
    'iron_cage_gibbet',
    'wall_mounted_torch',
    'dungeon_lever_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_inquisition'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.10, 3.05, 2.55);
  const hasBasketAndSteps = options.hasBasketAndSteps !== undefined ? Boolean(options.hasBasketAndSteps) : true;
  const bladeDrop = clamp(options.bladeDrop, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasBasketAndSteps, bladeDrop, nightMode, scale: scaleVal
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
    royal_oak:          { wood: '#8B5A32', darkWood: '#5D3B1E', iron: '#3A414A', steel: '#BCC8D4', brass: '#D4A24C', leather: '#5A3A22', rope: '#C9B182', glow: '#FF9E2C' },
    ironbound_crypt:    { wood: '#574335', darkWood: '#3A2C23', iron: '#2B313B', steel: '#A8B6C4', brass: '#9AA5B4', leather: '#3F2D22', rope: '#A89A7E', glow: '#00E5FF' },
    gilded_inquisition: { wood: '#6A3822', darkWood: '#462214', iron: '#363238', steel: '#C8D2DC', brass: '#E2B44B', leather: '#6B2A2A', rope: '#D4BE8D', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.048 * S;
  const platW = 1.48 * S;
  const platH = 0.22 * S;
  const platD = 1.56 * S;
  const deckTopY = footH + platH;
  const postW = 0.125 * S;
  const postD = 0.150 * S;
  const postX = 0.36 * S;
  const postH = frameHeight * S;
  const frameZ = 0.18 * S;
  const beamW = postX * 2 + postW + 0.30 * S;
  const beamH = 0.165 * S;
  const beamD = 0.185 * S;
  const topBeamY = deckTopY + postH;
  const stockY = deckTopY + 0.64 * S;
  const stockZ = frameZ + postD * 0.5 + 0.036 * S;
  const stockSpan = postX * 2 - postW + 0.02 * S;
  const bladeW = postX * 2 - postW - 0.032 * S;
  const bladeHeadH = 0.15 * S;
  const bladeMetalH = 0.34 * S;
  const bladeTopY = topBeamY - bladeHeadH * 0.5 - 0.055 * S;
  const bladeBotY = stockY + bladeMetalH * 0.5 + 0.02 * S;
  const bladeTravel = Math.max(0.35 * S, bladeTopY - bladeBotY);
  const leverY = deckTopY + 0.92 * S;
  const leverX = postX + postW * 0.5 + 0.032 * S;
  const benchLen = 0.84 * S;
  const benchW = 0.44 * S;
  const benchY = stockY - 0.075 * S;
  const benchZ = frameZ - postD * 0.5 - benchLen * 0.5 + 0.02 * S;
  const basketZ = frameZ + 0.44 * S;
  const rPulley = 0.072 * S;
  const rRivet = 0.012 * S;
  const rRope = 0.012 * S;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, platW, platH, platD, deckTopY,
    postW, postD, postX, postH, frameZ,
    beamW, beamH, beamD, topBeamY,
    stockY, stockZ, stockSpan,
    bladeW, bladeHeadH, bladeMetalH, bladeTopY, bladeBotY, bladeTravel,
    leverY, leverX, benchLen, benchW, benchY, benchZ, basketZ,
    rPulley, rRivet, rRope, sm
  });

  const matWood = makeMat('mat_guillotine_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_guillotine_darkwood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_guillotine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_guillotine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_guillotine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_guillotine_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_guillotine_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_guillotine_glass', 'glass_clear', {
    color: '#D6ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_guillotine_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_guillotine_wood) matByName.mat_guillotine_wood.color.set(p.wood);
    if (matByName.mat_guillotine_darkwood) matByName.mat_guillotine_darkwood.color.set(p.darkWood);
    if (matByName.mat_guillotine_iron) matByName.mat_guillotine_iron.color.set(p.iron);
    if (matByName.mat_guillotine_steel) matByName.mat_guillotine_steel.color.set(p.steel);
    if (matByName.mat_guillotine_brass) matByName.mat_guillotine_brass.color.set(p.brass);
    if (matByName.mat_guillotine_leather) matByName.mat_guillotine_leather.color.set(p.leather);
    if (matByName.mat_guillotine_rope) matByName.mat_guillotine_rope.color.set(p.rope);
    if (matByName.mat_guillotine_glow) {
      matByName.mat_guillotine_glow.color.set(gHex);
      setDayEmissive(matByName.mat_guillotine_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_guillotine_glow, gHex, 1.45);
    }
  });

  // 1. Primary Scaffold Plinth, Feet, Corner Brackets & Front Crest Decal
  const deckGeo = makeRoundedBox(L.platW, L.platH, L.platD, 0.022 * S, 2, L.sm);
  const deckMesh = markNamedPart(makeMesh('scaffold_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.footH + L.platH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const sideRecessGeo = makeRecessedPanel(0.032 * S, L.platH * 0.56, L.platD * 0.66, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
  for (const sx of [-1, 1]) {
    const trimPanel = makeMesh(`scaffold_side_recess_${sx > 0 ? 'l' : 'r'}`, sideRecessGeo, matDarkWood);
    trimPanel.position.set(sx * (L.platW * 0.5 - 0.006 * S), L.footH + L.platH * 0.5, 0);
    if (sx < 0) trimPanel.rotation.y = Math.PI;
    animGroup.add(trimPanel);
  }
  sideRecessGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH + 0.014 * S, 0.18 * S, 0.014 * S, 2, 2.5));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.platH + 0.018 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scaffold_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.platW * 0.5 - 0.11 * S), (L.footH + 0.014 * S) * 0.5, sz * (L.platD * 0.5 - 0.11 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`scaffold_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.platW * 0.5 - 0.035 * S), L.footH + L.platH * 0.5, sz * (L.platD * 0.5 - 0.035 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`scaffold_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.platW * 0.5 - 0.032 * S), L.footH + L.platH * 0.72, sz * (L.platD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_guillotine_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C6A2E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E8C468';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRIBUNAL', w * 0.5, h * 0.5, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('scaffold_front_plaque', deckMesh, matPlaqueDecal, [0.36 * S, 0.125 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Twin Upright Guide Posts, Steel Rails, Collars & Strut Braces
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.04 * S, L.postD, 0.018 * S, 2, L.sm);
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.postH - 0.08 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.042 * S, 0.085 * S, L.postD + 0.042 * S, 0.012 * S, 1, 2.6));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.048 * S, L.postD + 0.024 * S, 0.008 * S, 1, 2.8));

  const postL = markNamedPart(makeMesh('upright_post_l', postGeo, matDarkWood));
  postL.position.set(L.postX, L.deckTopY + L.postH * 0.5 - 0.015 * S, L.frameZ);
  animGroup.add(postL);

  const postR = markNamedPart(makeMesh('upright_post_r', postGeo, matDarkWood));
  postR.position.set(-L.postX, L.deckTopY + L.postH * 0.5 - 0.015 * S, L.frameZ);
  animGroup.add(postR);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const rail = makeMesh(`guide_rail_${sideTag}`, railGeo, matSteel);
    rail.position.set(px - sx * (L.postW * 0.5 + 0.006 * S), L.deckTopY + L.postH * 0.5, L.frameZ);
    animGroup.add(rail);

    const collar = makeMesh(`post_base_collar_${sideTag}`, collarGeo, matIron);
    collar.position.set(px, L.deckTopY + 0.032 * S, L.frameZ);
    animGroup.add(collar);

    const midBand = makeMesh(`post_mid_band_${sideTag}`, bandGeo, matIron);
    midBand.position.set(px, L.deckTopY + L.postH * 0.55, L.frameZ);
    animGroup.add(midBand);

    const topBand = makeMesh(`post_top_band_${sideTag}`, bandGeo, matBrass);
    topBand.position.set(px, L.topBeamY - 0.075 * S, L.frameZ);
    animGroup.add(topBand);

    // Structural diagonal braces to scaffold deck
    makeStrutBetween(
      `brace_side_${sideTag}`,
      [px + sx * (L.postW * 0.42), L.deckTopY + 0.58 * S, L.frameZ],
      [sx * (L.platW * 0.5 - 0.14 * S), L.deckTopY + 0.01 * S, L.frameZ],
      [0.034 * S, 0.042 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `brace_rear_${sideTag}`,
      [px, L.deckTopY + 0.64 * S, L.frameZ - L.postD * 0.4],
      [px, L.deckTopY + 0.01 * S, L.frameZ - 0.48 * S],
      [0.034 * S, 0.042 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  railGeo.dispose();
  collarGeo.dispose();
  bandGeo.dispose();

  // 3. Upper Crossbeam, Crest Finial & Pulley Sheaves
  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.020 * S, 2, L.sm);
  const topBeam = markNamedPart(makeMesh('top_crossbeam', beamGeo, matDarkWood));
  topBeam.position.set(0, L.topBeamY + L.beamH * 0.5 - 0.018 * S, L.frameZ);
  animGroup.add(topBeam);
  beamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.beamH + 0.022 * S, L.beamD + 0.022 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_end_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.position.set(sx * (L.beamW * 0.5 - 0.045 * S), L.topBeamY + L.beamH * 0.5 - 0.018 * S, L.frameZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const crestPts = [
    [-0.26 * S, 0], [0.26 * S, 0],
    [0.20 * S, 0.095 * S], [0.08 * S, 0.135 * S],
    [0, 0.17 * S], [-0.08 * S, 0.135 * S], [-0.20 * S, 0.095 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.052 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('top_beam_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.topBeamY + L.beamH - 0.024 * S, L.frameZ);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const pulleyProfile = [
    [0, -0.022 * S], [L.rPulley, -0.022 * S],
    [L.rPulley * 0.76, -0.008 * S], [L.rPulley * 0.76, 0.008 * S],
    [L.rPulley, 0.022 * S], [0, 0.022 * S]
  ];
  const pulleyGeo = bakeConvexEdgeHighlight(makeLatheProfile(pulleyProfile, 16, null, 35));
  const pulleyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.072 * S, 0.008 * S, 1, 2.8));

  const pulleyCenterY = L.topBeamY + L.beamH + 0.036 * S;
  const pulleyPositions = [
    ['center', 0, pulleyCenterY],
    ['side', L.postX + L.postW * 0.5 + 0.065 * S, L.topBeamY + L.beamH * 0.5]
  ];
  for (const [pTag, px, py] of pulleyPositions) {
    const pWheel = makeMesh(`pulley_sheave_${pTag}`, pulleyGeo, matBrass);
    pWheel.rotation.x = Math.PI * 0.5;
    pWheel.position.set(px, py, L.frameZ);
    animGroup.add(pWheel);

    const pHolder = makeMesh(`pulley_bracket_${pTag}`, pulleyBracketGeo, matIron);
    pHolder.position.set(px, py - 0.028 * S, L.frameZ);
    animGroup.add(pHolder);
  }
  pulleyGeo.dispose();
  pulleyBracketGeo.dispose();

  // 4. Sliding Weighted Blade Carriage (Prismatic Slide Pivot)
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', animGroup, [0, L.bladeTopY, L.frameZ], {
    role: 'blade_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    rotationMode: 'linear',
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.bladeTravel, 0] },
    defaultOpenRatio: bladeDrop
  }));
  const bladeOffset = makeOffsetGroup(bladePivot, 'blade_slide_offset', { pos: [0, -bladeDrop * L.bladeTravel, 0] });

  const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.bladeHeadH, 0.076 * S, 0.014 * S, 2, 2.5));
  const bladeWeight = markNamedPart(makeMesh('blade_carriage_weight', weightGeo, matIron));
  bladeWeight.position.set(0, 0, 0);
  bladeOffset.add(bladeWeight);
  weightGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bladeHeadH + 0.035 * S, 0.092 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const shoe = makeMesh(`blade_guide_shoe_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matBrass);
    shoe.position.set(sx * (L.bladeW * 0.5 + 0.004 * S), 0, 0);
    bladeOffset.add(shoe);
  }
  shoeGeo.dispose();

  const bladeHalfW = L.bladeW * 0.45;
  const bladePts = [
    [-bladeHalfW, 0.025 * S],
    [bladeHalfW, 0.025 * S],
    [bladeHalfW, -L.bladeMetalH * 0.42],
    [-bladeHalfW, -L.bladeMetalH]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, bevelHighlight: 0.25
  }));
  const bladeMesh = markNamedPart(makeMesh('guillotine_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, -L.bladeHeadH * 0.5, 0);
  bladeOffset.add(bladeMesh);
  bladeGeo.dispose();

  for (const bx of [-bladeHalfW * 0.62, 0, bladeHalfW * 0.62]) {
    const bolt = makeMesh(`blade_bolt_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}`, rivetGeo, matBrass);
    bolt.position.set(bx, -L.bladeHeadH * 0.18, 0.042 * S);
    bladeOffset.add(bolt);
    const boltBack = makeMesh(`blade_bolt_back_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}`, rivetGeo, matBrass);
    boltBack.position.set(bx, -L.bladeHeadH * 0.18, -0.042 * S);
    bladeOffset.add(boltBack);
  }

  const eyeRing = makeMesh('blade_lift_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14), matBrass);
  eyeRing.position.set(0, L.bladeHeadH * 0.5 + 0.020 * S, 0);
  bladeOffset.add(eyeRing);

  // Hoist Rope linking blade carriage over pulleys down to side winch
  const bladeCurrentTopY = L.bladeTopY - bladeDrop * L.bladeTravel + L.bladeHeadH * 0.5 + 0.032 * S;
  const ropePts = [
    [0, bladeCurrentTopY, L.frameZ],
    [0, pulleyCenterY + L.rPulley * 0.85, L.frameZ],
    [L.postX * 0.65, pulleyCenterY + L.rPulley * 0.68, L.frameZ],
    [L.postX + L.postW * 0.5 + 0.095 * S, L.topBeamY + L.beamH * 0.5 + L.rPulley * 0.55, L.frameZ],
    [L.leverX + 0.045 * S, L.leverY + 0.04 * S, L.frameZ]
  ];
  const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 8, { profile: 'round', capEnds: true });
  const ropeMesh = markNamedPart(makeMesh('hoist_rope', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 5. Lower Stationary Stock & Hinged Upper Lunette Bar (stock_lid_pivot)
  const rNeck = 0.088 * S;
  const stockHalfW = L.stockSpan * 0.5;
  const stockLowerPts = [
    [-stockHalfW, -0.11 * S],
    [stockHalfW, -0.11 * S],
    [stockHalfW, 0.012 * S],
    [rNeck, 0.012 * S],
    [rNeck * 0.72, -0.056 * S],
    [0, -0.078 * S],
    [-rNeck * 0.72, -0.056 * S],
    [-rNeck, 0.012 * S],
    [-stockHalfW, 0.012 * S]
  ];
  const stockLowerGeo = makeBeveledExtrude(stockLowerPts, 0.068 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const stockLower = markNamedPart(makeMesh('stocks_lower_block', stockLowerGeo, matWood));
  stockLower.position.set(0, L.stockY, L.stockZ);
  animGroup.add(stockLower);
  stockLowerGeo.dispose();

  const stockLidPivot = markNamedPart(mountPivotAtLocal('stock_lid_pivot', animGroup, [-stockHalfW, L.stockY + 0.014 * S, L.stockZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 70] },
    defaultOpenRatio: 1.0 - bladeDrop
  }));
  const stockLidOffset = makeOffsetGroup(stockLidPivot, 'stock_lid_offset', { rot: [0, 0, (1.0 - bladeDrop) * 0.24] });

  const stockUpperPts = [
    [0, 0],
    [stockHalfW - rNeck, 0],
    [stockHalfW - rNeck * 0.72, 0.056 * S],
    [stockHalfW, 0.078 * S],
    [stockHalfW + rNeck * 0.72, 0.056 * S],
    [stockHalfW + rNeck, 0],
    [L.stockSpan, 0],
    [L.stockSpan, 0.115 * S],
    [0, 0.115 * S]
  ];
  const stockUpperGeo = makeBeveledExtrude(stockUpperPts, 0.064 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const stockUpper = markNamedPart(makeMesh('stocks_upper_bar', stockUpperGeo, matWood));
  stockUpper.position.set(0, 0.004 * S, 0);
  stockLidOffset.add(stockUpper);
  stockUpperGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.082 * S, 0.008 * S, 1, 2.8));
  const stockHingeStrap = makeMesh('stocks_hinge_strap', latchGeo, matIron);
  stockHingeStrap.position.set(0.025 * S, 0.055 * S, 0);
  stockLidOffset.add(stockHingeStrap);
  const stockLatch = makeMesh('stocks_front_latch', latchGeo, matBrass);
  stockLatch.position.set(L.stockSpan - 0.025 * S, 0.055 * S, 0);
  stockLidOffset.add(stockLatch);
  latchGeo.dispose();

  // 6. Side Release Lever & Winch Assembly (lever_pivot)
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.19 * S, 0.16 * S, 0.014 * S, 1, 2.6));
  const winchBox = markNamedPart(makeMesh('release_winch_housing', winchBoxGeo, matIron));
  winchBox.position.set(L.leverX + 0.02 * S, L.leverY, L.frameZ);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX + 0.072 * S, L.leverY, L.frameZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: bladeDrop
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-bladeDrop * 0.82, 0, 0] });

  makeStrutBetween('release_lever_arm', [0, 0, 0], [0.022 * S, 0.28 * S, 0.08 * S], [0.016 * S, 0.014 * S], matSteel, {
    embed: 0.015 * S, radialSeg: 8, parent: leverOffset
  });
  const leverGripGeo = makeRoundedBox(0.044 * S, 0.12 * S, 0.044 * S, 0.014 * S, 2, 2.4);
  const leverGrip = makeMesh('release_lever_grip', leverGripGeo, matLeather);
  leverGrip.position.set(0.025 * S, 0.30 * S, 0.086 * S);
  leverGrip.rotation.x = 0.28;
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverGem = makeMesh('release_lever_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGlow, false);
  leverGem.position.set(0.026 * S, 0.372 * S, 0.106 * S);
  leverOffset.add(leverGem);

  // 7. Rear Bascule Bench (Back-3/4 & Top-Down Detail)
  const benchGeo = makeRoundedBox(L.benchW, 0.068 * S, L.benchLen, 0.014 * S, 2, L.sm);
  const benchMesh = markNamedPart(makeMesh('bascule_bench', benchGeo, matWood));
  benchMesh.position.set(0, L.benchY, L.benchZ);
  animGroup.add(benchMesh);
  benchGeo.dispose();

  const strapGeo = makeRoundedBox(L.benchW + 0.018 * S, 0.082 * S, 0.056 * S, 0.010 * S, 1, 2.6);
  for (const [si, szOff] of [[1, -0.22 * S], [2, 0.18 * S]]) {
    const strap = makeMesh(`bench_leather_strap_${si}`, strapGeo, matLeather);
    strap.position.set(0, L.benchY + 0.004 * S, L.benchZ + szOff);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bench_leg_rear_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.benchW * 0.36), L.benchY - 0.02 * S, L.benchZ - L.benchLen * 0.34],
      [sx * (L.benchW * 0.44), L.deckTopY + 0.01 * S, L.benchZ - L.benchLen * 0.38],
      [0.032 * S, 0.038 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `bench_leg_front_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.benchW * 0.36), L.benchY - 0.02 * S, L.benchZ + L.benchLen * 0.32],
      [sx * (L.benchW * 0.42), L.deckTopY + 0.01 * S, L.benchZ + L.benchLen * 0.28],
      [0.032 * S, 0.038 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 8. Structure Knob: Wicker Catch Basket, Rear Approach Steps & Asymmetric Hanging Lantern
  if (hasBasketAndSteps) {
    const basketProfile = [
      [0, 0],
      [0.17 * S, 0],
      [0.21 * S, 0.08 * S],
      [0.235 * S, 0.26 * S],
      [0.245 * S, 0.31 * S],
      [0.215 * S, 0.31 * S],
      [0.195 * S, 0.06 * S],
      [0, 0.055 * S]
    ];
    const basketGeo = makeLatheProfile(basketProfile, 16, [1.0, 1.0, 0.86], 40);
    const basketMesh = markNamedPart(makeMesh('catch_wicker_basket', basketGeo, matRope));
    basketMesh.position.set(0, L.deckTopY - 0.008 * S, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const basketRim = makeMesh('basket_brass_rim', new THREE.TorusGeometry(0.228 * S, 0.013 * S, 8, 18), matBrass);
    basketRim.rotation.x = Math.PI * 0.5;
    basketRim.scale.set(1.0, 0.86, 1.0);
    basketRim.position.set(0, L.deckTopY + 0.295 * S, L.basketZ);
    animGroup.add(basketRim);

    // Non-overlapping rear approach steps reaching y = 0
    const stepW = 0.72 * S;
    const step1H = L.deckTopY * 0.48;
    const step2H = L.deckTopY * 0.94;
    const step1Geo = makeRoundedBox(stepW, step1H, 0.24 * S, 0.014 * S, 2, L.sm);
    const step1 = makeMesh('rear_step_lower', step1Geo, matWood);
    step1.position.set(0, step1H * 0.5, -L.platD * 0.5 - 0.34 * S);
    animGroup.add(step1);
    step1Geo.dispose();

    const step2Geo = makeRoundedBox(stepW - 0.016 * S, step2H, 0.24 * S, 0.014 * S, 2, L.sm);
    const step2 = markNamedPart(makeMesh('rear_step_upper', step2Geo, matWood));
    step2.position.set(0, step2H * 0.5, -L.platD * 0.5 - 0.11 * S);
    animGroup.add(step2);
    step2Geo.dispose();

    // Asymmetric Hanging Brass Watch Lantern on -X upright post
    const lanternX = -L.postX - L.postW * 0.5 - 0.16 * S;
    const lanternTopY = L.deckTopY + L.postH * 0.76;
    makeStrutBetween(
      'lantern_bracket_arm',
      [-L.postX - L.postW * 0.45, lanternTopY + 0.04 * S, L.frameZ],
      [lanternX, lanternTopY + 0.04 * S, L.frameZ],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_bracket_brace',
      [-L.postX - L.postW * 0.45, lanternTopY - 0.11 * S, L.frameZ],
      [lanternX + 0.05 * S, lanternTopY + 0.035 * S, L.frameZ],
      [0.012 * S, 0.012 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.088 * S, 0], [0.068 * S, 0.052 * S], [0.022 * S, 0.088 * S], [0, 0.095 * S]
    ], 10, null, 35));
    const lanternCap = markNamedPart(makeMesh('watch_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.075 * S, L.frameZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.115 * S, 0.024 * S, 2, 2.2);
    const lanternGlass = makeMesh('watch_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternTopY - 0.145 * S, L.frameZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCore = makeMesh('watch_lantern_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
    lanternCore.position.set(lanternX, lanternTopY - 0.148 * S, L.frameZ);
    animGroup.add(lanternCore);

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.036 * S, 0.132 * S, 0.010 * S, 1, 2.6));
    const lanternBase = makeMesh('watch_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lanternX, lanternTopY - 0.228 * S, L.frameZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.stockY, L.stockZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + (hasBasketAndSteps ? 0.08 * S : 0.0), L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamY + L.beamH + 0.14 * S, L.frameZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(deckMesh, {
    name: 'col_scaffold_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postL, postR, topBeam], {
    name: 'col_guillotine_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([bladeWeight, bladeMesh], {
    name: 'col_blade_carriage',
    type: 'box',
    parentNode: bladeOffset,
    layer: 'mechanism'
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