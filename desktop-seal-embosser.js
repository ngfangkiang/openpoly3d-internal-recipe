// Asset: desktop_seal_embosser | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Cast-iron & brass desktop notary seal embosser with articulated fulcrum lever, prismatic die plunger, and parchment wafer.

export const meta = {
  id: 'desktop_seal_embosser',
  name: 'Desktop Seal Embosser',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_lever', 'office_stationery', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'notary', 'embosser', 'seal', 'press', 'brass', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Throat die jaw where official certificates or foil wafers are inserted',
    top_stack: 'Upper lever crown mount for small desk charms or status indicators',
    slot_1: 'Front recessed paper alignment tray on the base deck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_iron',
      options: ['victorian_iron', 'notary_emerald', 'imperial_burgundy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverReach: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasSealPaper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Victorian Cast-Iron Press',
      values: { colorway: 'victorian_iron', accentColor: '', leverReach: 1.0, hasSealPaper: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Notary Desk Press',
      values: { colorway: 'notary_emerald', accentColor: '', leverReach: 0.85, hasSealPaper: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Seal Press',
      values: { colorway: 'imperial_burgundy', accentColor: '', leverReach: 1.20, hasSealPaper: true, pressAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Engaged Night-Desk Embosser',
      values: { colorway: 'victorian_iron', accentColor: '#00E5FF', leverReach: 1.05, hasSealPaper: true, pressAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Arm Emerald Embosser',
      values: { colorway: 'notary_emerald', accentColor: '#FF9E2C', leverReach: 1.15, hasSealPaper: false, pressAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_wax_seal_stamp',
    'vintage_desk_inkwell',
    'mechanical_date_stamper',
    'notary_ledger_book'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_iron', 'notary_emerald', 'imperial_burgundy'], 'victorian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverReach = clamp(options.leverReach, 0.85, 1.20, 1.0);
  const hasSealPaper = options.hasSealPaper !== undefined ? Boolean(options.hasSealPaper) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverReach, hasSealPaper, pressAmount, nightMode, scale: scaleVal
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
    victorian_iron:    { enamel: '#2B313B', brass: '#D4A24C', steel: '#B8C4D0', wood: '#6E4726', rubber: '#26292E', paper: '#F6EEDB', gem: '#FF9E2C' },
    notary_emerald:    { enamel: '#234D3E', brass: '#DFB15B', steel: '#C0CBD6', wood: '#7D4E2B', rubber: '#252A28', paper: '#FAF3E3', gem: '#00E5FF' },
    imperial_burgundy: { enamel: '#6B2431', brass: '#E2B659', steel: '#BDC7D2', wood: '#52301B', rubber: '#2B2426', paper: '#F8EFE0', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.014 * S;
  const baseW = 0.165 * S;
  const baseH = 0.034 * S;
  const baseD = (0.285 + (leverReach - 1.0) * 0.05) * S;
  const baseTopY = footH + baseH;

  const frameW = 0.058 * S;
  const dieZ = 0.068 * S;
  const fulcrumZ = -0.044 * S;
  const camU = dieZ - fulcrumZ;
  const throatTopY = baseTopY + 0.118 * S;
  const fulcrumY = throatTopY + 0.076 * S;

  const maxPressRad = 0.23;
  const plungerStroke = camU * Math.sin(maxPressRad);
  const anvilH = 0.028 * S;
  const anvilTopY = baseTopY + anvilH;
  const rDie = 0.034 * S;
  const rPlunger = 0.014 * S;
  const rCollar = 0.024 * S;
  const armLen = 0.215 * leverReach * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    frameW, dieZ, fulcrumZ, camU, throatTopY, fulcrumY,
    maxPressRad, plungerStroke, anvilH, anvilTopY,
    rDie, rPlunger, rCollar, armLen
  });

  const matEnamel = makeMat('mat_embosser_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.48,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_embosser_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_embosser_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_embosser_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_embosser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_embosser_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matGem = makeMat('mat_embosser_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_embosser_enamel) matByName.mat_embosser_enamel.color.set(p.enamel);
    if (matByName.mat_embosser_brass) matByName.mat_embosser_brass.color.set(p.brass);
    if (matByName.mat_embosser_steel) matByName.mat_embosser_steel.color.set(p.steel);
    if (matByName.mat_embosser_wood) matByName.mat_embosser_wood.color.set(p.wood);
    if (matByName.mat_embosser_rubber) matByName.mat_embosser_rubber.color.set(p.rubber);
    if (matByName.mat_embosser_paper) matByName.mat_embosser_paper.color.set(p.paper);
    if (matByName.mat_embosser_gem) {
      matByName.mat_embosser_gem.color.set(gHex);
      setDayEmissive(matByName.mat_embosser_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_embosser_gem, gHex, 1.4);
    }
  });

  // --- 1. Base Plinth, Feet & Recessed Paper Deck ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.018 * S, 0.008 * S, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('embosser_base_plinth', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.010 * S, 0.010 * S, L.baseD + 0.010 * S, 0.004 * S, 2, 2.4));
  const baseTrim = makeMesh('embosser_base_trim', trimGeo, matBrass);
  baseTrim.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(baseTrim);
  trimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, L.footH * 0.55], [0.016 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`embosser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), 0, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, 0.088 * S, 0.003 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`embosser_guide_rail_${sx > 0 ? 'l' : 'r'}`, guideRailGeo, matBrass);
    rail.position.set(sx * (L.baseW * 0.5 - 0.026 * S), L.baseTopY + 0.002 * S, L.dieZ + 0.012 * S);
    animGroup.add(rail);
  }
  guideRailGeo.dispose();

  const matRuleDecal = makeCanvasDecal('mat_embosser_rule_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    for (let i = 1; i < 12; i++) {
      const x = (w / 12) * i;
      const tickH = i % 3 === 0 ? h * 0.42 : h * 0.24;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 6);
      ctx2d.lineTo(x, h - 6 - tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2D07A';
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OFFICIAL SEAL ALIGNMENT', w * 0.5, 28, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('embosser_deck_rule', baseMesh, matRuleDecal, [L.baseW * 0.72, 0.028 * S], {
    face: '+y',
    offsetUV: [0, -(L.baseD * 0.5 - 0.024 * S)],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- 2. Sculpted Cast-Iron C-Frame & Rear Nameplate ---
  const cFramePts = [
    [-0.118 * S, L.baseTopY - 0.010 * S],
    [-0.018 * S, L.baseTopY - 0.010 * S],
    [-0.018 * S, L.baseTopY + 0.032 * S],
    [-0.042 * S, L.baseTopY + 0.056 * S],
    [-0.042 * S, L.throatTopY - 0.014 * S],
    [L.dieZ + 0.032 * S, L.throatTopY - 0.014 * S],
    [L.dieZ + 0.032 * S, L.throatTopY + 0.028 * S],
    [-0.022 * S, L.throatTopY + 0.038 * S],
    [-0.068 * S, L.throatTopY + 0.044 * S],
    [-0.112 * S, L.throatTopY + 0.016 * S],
    [-0.124 * S, L.baseTopY + 0.052 * S]
  ];
  const cFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cFramePts, L.frameW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const cFrameMesh = markNamedPart(makeMesh('embosser_c_frame', cFrameGeo, matEnamel));
  animGroup.add(cFrameMesh);
  cFrameGeo.dispose();

  const spineRibPts = [
    [-0.128 * S, L.baseTopY + 0.012 * S],
    [-0.106 * S, L.baseTopY + 0.012 * S],
    [-0.102 * S, L.throatTopY + 0.008 * S],
    [-0.066 * S, L.throatTopY + 0.034 * S],
    [L.dieZ + 0.012 * S, L.throatTopY + 0.022 * S],
    [L.dieZ + 0.012 * S, L.throatTopY + 0.036 * S],
    [-0.068 * S, L.throatTopY + 0.052 * S],
    [-0.120 * S, L.throatTopY + 0.022 * S],
    [-0.132 * S, L.baseTopY + 0.054 * S]
  ];
  const spineRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineRibPts, L.frameW * 0.36, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const spineRib = makeMesh('embosser_spine_rib', spineRibGeo, matBrass);
  animGroup.add(spineRib);
  spineRibGeo.dispose();

  const rMedallion = 0.026 * S;
  const medallionGeo = makeLatheProfile([
    [0, 0], [rMedallion, 0], [rMedallion, 0.007 * S], [rMedallion * 0.86, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const matFoundryDecal = makeCanvasDecal('mat_embosser_foundry_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2113';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3D27A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1898', cx, cy + 10, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.45 });

  for (const sx of [-1, 1]) {
    const med = makeMesh(`embosser_side_medallion_${sx > 0 ? 'l' : 'r'}`, medallionGeo, matBrass);
    med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    med.position.set(sx * (L.frameW * 0.5 + 0.002 * S), L.baseTopY + 0.088 * S, -0.078 * S);
    animGroup.add(med);
    mountSurfaceDecal(`embosser_side_crest_${sx > 0 ? 'l' : 'r'}`, med, matFoundryDecal, [rMedallion * 1.55, rMedallion * 1.55], {
      face: sx > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }
  medallionGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.010 * S, 0.003 * S, 2, 2.3));
  const rearPlate = markNamedPart(makeMesh('embosser_rear_nameplate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.baseTopY + 0.036 * S, -0.123 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_embosser_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#251D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D07A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO. 042', w * 0.5, h * 0.62, w - 20);
  }, { width: 128, height: 64, roughness: 0.34, metalness: 0.40 });
  mountSurfaceDecal('embosser_rear_serial', rearPlate, matRearBadge, [0.038 * S, 0.022 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // --- 3. Throat Anvil, Lower Brass Die & Guide Collar ---
  const anvilGeo = makeLatheProfile([
    [0, 0], [L.rDie * 1.18, 0], [L.rDie * 1.12, L.anvilH * 0.55], [L.rDie * 0.96, L.anvilH * 0.72], [0, L.anvilH * 0.72]
  ], 20);
  const anvilMesh = markNamedPart(makeMesh('embosser_anvil_pedestal', anvilGeo, matSteel));
  anvilMesh.position.set(0, L.baseTopY - 0.006 * S, L.dieZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const lowerDieGeo = makeLatheProfile([
    [0, 0], [L.rDie, 0], [L.rDie, 0.011 * S], [L.rDie * 0.90, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const lowerDie = markNamedPart(makeMesh('embosser_lower_die', lowerDieGeo, matBrass));
  lowerDie.position.set(0, L.anvilTopY - 0.014 * S, L.dieZ);
  animGroup.add(lowerDie);
  lowerDieGeo.dispose();

  const matSealDieDecal = makeCanvasDecal('mat_embosser_seal_die', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#8C6624';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7DC8C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE8A3';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEAL', cx, cy + 9, w * 0.52);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.52 });
  mountSurfaceDecal('embosser_die_engraving', lowerDie, matSealDieDecal, [L.rDie * 1.62, L.rDie * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.012 * S], [0.011 * S, 0.014 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`embosser_die_retainer_${sx > 0 ? 'l' : 'r'}`, thumbScrewGeo, matBrass);
    screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    screw.position.set(sx * (L.rDie * 0.92), L.anvilTopY - 0.014 * S, L.dieZ);
    animGroup.add(screw);
  }
  thumbScrewGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rCollar * 1.15, -0.018 * S], [L.rCollar * 1.15, -0.010 * S],
    [L.rCollar, -0.008 * S], [L.rCollar, 0.036 * S], [L.rCollar * 1.18, 0.038 * S],
    [L.rCollar * 1.18, 0.046 * S], [0, 0.046 * S]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('embosser_plunger_housing', collarGeo, matBrass));
  collarMesh.position.set(0, L.throatTopY - 0.004 * S, L.dieZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // --- 4. Prismatic Plunger Pivot & Upper Brass Die ---
  const plungerRestY = L.anvilTopY + L.plungerStroke + 0.006 * S;
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, plungerRestY, L.dieZ], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerStroke, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    pos: [0, -pressAmount * L.plungerStroke, 0]
  });

  const capTopLocalY = (L.fulcrumY - 0.020 * S) - plungerRestY;
  const shaftGeo = makeLatheProfile([
    [0, 0.010 * S], [L.rPlunger, 0.010 * S], [L.rPlunger, capTopLocalY - 0.012 * S], [0, capTopLocalY - 0.012 * S]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('embosser_plunger_shaft', shaftGeo, matSteel));
  plungerOffset.add(shaftMesh);
  shaftGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, capTopLocalY - 0.014 * S], [L.rPlunger * 1.55, capTopLocalY - 0.014 * S],
    [L.rPlunger * 1.55, capTopLocalY - 0.004 * S], [L.rPlunger * 1.10, capTopLocalY + 0.002 * S],
    [0, capTopLocalY + 0.004 * S]
  ], 18);
  const capMesh = makeMesh('embosser_plunger_cap', capGeo, matBrass);
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const upperDieGeo = makeLatheProfile([
    [0, 0], [L.rDie * 0.92, 0], [L.rDie, 0.004 * S], [L.rDie, 0.015 * S], [L.rDie * 0.72, 0.020 * S], [0, 0.020 * S]
  ], 20);
  const upperDieMesh = markNamedPart(makeMesh('embosser_upper_die', upperDieGeo, matBrass));
  plungerOffset.add(upperDieMesh);
  upperDieGeo.dispose();

  const springGeo = wrapRibbonOnSurface(L.rPlunger * 1.28, 0.020 * S, Math.max(0.044 * S, (L.throatTopY - 0.020 * S) - plungerRestY), {
    turns: 4.5, samples: 40, thickness: 0.0032 * S, width: 0.0032 * S, profile: 'round'
  });
  const springMesh = makeMesh('embosser_return_spring', springGeo, matSteel);
  plungerOffset.add(springMesh);
  springGeo.dispose();

  // --- 5. Fulcrum Clevis Ears & Articulated Lever Handle ---
  const earPts = [
    [-0.032 * S, -0.028 * S], [0.028 * S, -0.028 * S], [0.022 * S, 0.012 * S],
    [0.0, 0.024 * S], [-0.024 * S, 0.012 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.012 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`embosser_fulcrum_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matEnamel);
    ear.position.set(sx * (L.frameW * 0.5 - 0.004 * S), L.fulcrumY, L.fulcrumZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const rPin = 0.010 * S;
  const pinHalfW = L.frameW * 0.5 + 0.016 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinHalfW], [rPin * 1.45, -pinHalfW], [rPin * 1.45, -pinHalfW + 0.008 * S],
    [rPin, -pinHalfW + 0.009 * S], [rPin, pinHalfW - 0.009 * S],
    [rPin * 1.45, pinHalfW - 0.008 * S], [rPin * 1.45, pinHalfW], [0, pinHalfW]
  ], 14);
  const fulcrumPin = markNamedPart(makeMesh('embosser_fulcrum_pin', pinGeo, matBrass));
  fulcrumPin.rotation.z = Math.PI * 0.5;
  fulcrumPin.position.set(0, L.fulcrumY, L.fulcrumZ);
  animGroup.add(fulcrumPin);
  pinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, L.fulcrumZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 28] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', {
    rot: [pressAmount * L.maxPressRad, 0, 0]
  });

  const leverPts = [
    [-0.034 * S, -0.012 * S],
    [L.camU - 0.024 * S, -0.014 * S],
    [L.camU, -0.023 * S],
    [L.camU + 0.024 * S, -0.008 * S],
    [L.armLen * 0.78, 0.032 * S],
    [L.armLen, 0.048 * S],
    [L.armLen, 0.072 * S],
    [L.armLen * 0.72, 0.056 * S],
    [L.camU, 0.024 * S],
    [0.0, 0.022 * S],
    [-0.034 * S, 0.014 * S]
  ];
  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, L.frameW * 0.58, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const leverArm = markNamedPart(makeMesh('embosser_lever_arm', leverArmGeo, matEnamel));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.010 * S],
    [0.022 * S, 0.026 * S], [0.025 * S, 0.048 * S],
    [0.022 * S, 0.068 * S], [0.012 * S, 0.078 * S], [0, 0.080 * S]
  ], 18);
  const leverGrip = markNamedPart(makeMesh('embosser_lever_grip', gripGeo, matWood));
  leverGrip.rotation.x = Math.PI * 0.5 - 0.16;
  leverGrip.position.set(0, 0.060 * S, L.armLen - 0.008 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.004 * S], [0.017 * S, -0.004 * S], [0.019 * S, 0.012 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const gripFerrule = makeMesh('embosser_grip_ferrule', ferruleGeo, matBrass);
  gripFerrule.rotation.x = Math.PI * 0.5 - 0.16;
  gripFerrule.position.set(0, 0.060 * S, L.armLen - 0.008 * S);
  leverOffset.add(gripFerrule);
  ferruleGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.007 * S], [0.011 * S, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const statusBezel = makeMesh('embosser_status_bezel', bezelGeo, matBrass);
  statusBezel.position.set(0, 0.021 * S, L.camU * 0.45);
  leverOffset.add(statusBezel);
  bezelGeo.dispose();

  const statusJewel = markNamedPart(makeMesh(
    'embosser_status_jewel',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 1))),
    matGem,
    false
  ));
  statusJewel.scale.set(1.0, 0.65, 1.0);
  statusJewel.position.set(0, 0.031 * S, L.camU * 0.45);
  leverOffset.add(statusJewel);

  // --- 6. Optional Parchment Certificate & Gold Foil Seal Wafer ---
  if (hasSealPaper) {
    const paperW = L.baseW * 0.72;
    const paperD = 0.115 * S;
    const paperGeo = makeRoundedBox(paperW, 0.003 * S, paperD, 0.001 * S, 1, 2.2);
    const paperMesh = markNamedPart(makeMesh('embosser_parchment_sheet', paperGeo, matPaper));
    paperMesh.position.set(0, L.anvilTopY + 0.0025 * S, L.dieZ + 0.030 * S);
    paperMesh.rotation.y = 0.04;
    animGroup.add(paperMesh);
    paperGeo.dispose();

    const waferGeo = makeLatheProfile([
      [0, 0], [L.rDie * 0.78, 0], [L.rDie * 0.78, 0.0022 * S], [0, 0.0022 * S]
    ], 16);
    const waferMesh = markNamedPart(makeMesh('embosser_foil_wafer', waferGeo, matBrass));
    waferMesh.position.set(0.002 * S, L.anvilTopY + 0.004 * S, L.dieZ);
    animGroup.add(waferMesh);
    waferGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.anvilTopY + 0.008 * S, L.dieZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, 0.038 * S, L.camU * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY, L.dieZ + 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, cFrameMesh, anvilMesh], {
    name: 'col_embosser_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([leverArm, leverGrip], {
    name: 'col_embosser_lever',
    type: 'box',
    parentNode: leverOffset,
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