// Asset: vine_charcoal_sticks | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hinged atelier box of organic willow vine charcoal sticks, twine wrap & sketch tools.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vine_charcoal_sticks',
  name: 'Vine Charcoal Sticks',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['art', 'charcoal', 'drawing', 'studio', 'crafting', 'stationery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed charcoal tray for loose sticks or studio props',
    slot_1: 'Right-hand tool bay for blending stumps, erasers, or sharpener blocks',
    top_stack: 'Flat top surface of the hinged box lid for stacking sketchbooks or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_walnut',
      options: ['atelier_walnut', 'raw_birch', 'indigo_slate']
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    stickCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasSketchTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Atelier Walnut Box',
      values: { colorway: 'atelier_walnut', caseWidth: 0.54, scale: 1.0, stickCount: 8, hasSketchTools: true, openAmount: 0.6, nightMode: false }
    },
    compact_min: {
      label: 'Compact Birch Travel Box',
      values: { colorway: 'raw_birch', caseWidth: 0.44, scale: 0.8, stickCount: 6, hasSketchTools: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Studio Charcoal Set',
      values: { colorway: 'atelier_walnut', caseWidth: 0.68, scale: 1.25, stickCount: 12, hasSketchTools: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Studio Slate Case',
      values: { colorway: 'indigo_slate', caseWidth: 0.58, scale: 1.0, stickCount: 10, hasSketchTools: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Birch Refill Tray',
      values: { colorway: 'raw_birch', caseWidth: 0.64, scale: 1.05, stickCount: 8, hasSketchTools: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_artist_easel',
    'sketchbook_and_pencils',
    'brass_sharpening_block',
    'studio_pastel_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_walnut', 'raw_birch', 'indigo_slate'], 'atelier_walnut');
  const caseWidth = clamp(options.caseWidth, 0.44, 0.68, 0.54);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const stickCount = clampInt(options.stickCount, 6, 12, 8);
  const hasSketchTools = options.hasSketchTools !== undefined ? Boolean(options.hasSketchTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, caseWidth, scale: scaleVal, stickCount, hasSketchTools, openAmount, nightMode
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
    atelier_walnut: {
      wood: '#8A5A36',
      woodDark: '#5B3A21',
      liner: '#E9DEC8',
      brass: '#D6A44B',
      iron: '#39404A',
      charcoal: '#1E2024',
      charcoalTip: '#121316',
      twine: '#C7A06A',
      eraser: '#8A8F99',
      accent: '#FF9E2C',
      wax: '#B83B44'
    },
    raw_birch: {
      wood: '#CFA778',
      woodDark: '#9A744B',
      liner: '#F4ECDC',
      brass: '#C99B49',
      iron: '#484E57',
      charcoal: '#202226',
      charcoalTip: '#131418',
      twine: '#9E784B',
      eraser: '#9498A1',
      accent: '#FF9E2C',
      wax: '#C94B3B'
    },
    indigo_slate: {
      wood: '#3D4B5E',
      woodDark: '#293342',
      liner: '#E4DFD3',
      brass: '#D8B062',
      iron: '#262C36',
      charcoal: '#1A1C20',
      charcoalTip: '#101114',
      twine: '#B89566',
      eraser: '#808794',
      accent: '#00E5FF',
      wax: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_walnut;

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.30 * S;
  const baseH = 0.088 * S;
  const footH = 0.016 * S;
  const wallT = 0.020 * S;
  const cavityD = baseH * 0.72;
  const floorY = footH + baseH - cavityD;
  const lidH = 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.0;
  const innerD = baseD - wallT * 2.0;
  const toolsBayW = hasSketchTools ? innerW * 0.30 : 0.0;
  const dividerT = hasSketchTools ? 0.011 * S : 0.0;
  const sticksBayW = innerW - toolsBayW - dividerT;
  const sticksCenterX = -innerW * 0.5 + sticksBayW * 0.5;
  const toolsCenterX = innerW * 0.5 - toolsBayW * 0.5;
  const rStick = 0.0105 * S;
  const rRivet = 0.0055 * S;
  const rPin = 0.0065 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, cavityD, floorY,
    lidH, lidHingeY, lidHingeZ, innerW, innerD,
    toolsBayW, dividerT, sticksBayW, sticksCenterX, toolsCenterX,
    rStick, rRivet, rPin,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.64, metalness: 0.03, microKind: 'wood'
  });
  const matLiner = makeMat('mat_case_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCharcoal = makeMat('mat_vine_charcoal', 'stone_mineral', {
    color: pal.charcoal, roughness: 0.91, metalness: 0.01, microKind: 'bark', aoBottom: 0.78
  });
  const matCharcoalTip = makeMat('mat_charcoal_tip', 'stone_mineral', {
    color: pal.charcoalTip, roughness: 0.92, metalness: 0.0, microKind: 'bark'
  });
  const matTwine = makeMat('mat_kraft_twine', 'cloth_accent', {
    color: pal.twine, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matEraser = makeMat('mat_kneaded_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.78, metalness: 0.0, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_case_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_wax_seal', 'primary_surface', {
    color: pal.wax, roughness: 0.36, metalness: 0.04
  });
  const matLampCore = makeMat('mat_studio_glow', 'emissive_core', {
    color: pal.accent, roughness: 0.14, metalness: 0.12,
    emissive: pal.accent, emissiveIntensity: nightMode ? 1.4 : 0.14,
    dayEmissive: pal.accent, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.accent, nightEmissiveIntensity: 1.4
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_walnut;
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.woodDark);
    if (matByName.mat_case_liner) matByName.mat_case_liner.color.set(p.liner);
    if (matByName.mat_vine_charcoal) matByName.mat_vine_charcoal.color.set(p.charcoal);
    if (matByName.mat_charcoal_tip) matByName.mat_charcoal_tip.color.set(p.charcoalTip);
    if (matByName.mat_kraft_twine) matByName.mat_kraft_twine.color.set(p.twine);
    if (matByName.mat_kneaded_eraser) matByName.mat_kneaded_eraser.color.set(p.eraser);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_iron) matByName.mat_case_iron.color.set(p.iron);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_studio_glow) {
      matByName.mat_studio_glow.color.set(p.accent);
      setDayEmissive(matByName.mat_studio_glow, p.accent, 0.14);
      setNightEmissive(matByName.mat_studio_glow, p.accent, 1.4);
    }
  });

  // --- Primary Base Case (True Hollow Cavity) ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('charcoal_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Felt / kraft paper bottom liner + fluted ribs
  const linerH = 0.007 * S;
  const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, linerH, L.innerD - 0.008 * S, 0.002 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('case_paper_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.floorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Interior compartment divider when sketch tools are active
  if (hasSketchTools) {
    const divX = -L.innerW * 0.5 + L.sticksBayW + L.dividerT * 0.5;
    const divGeo = makeRoundedBox(L.dividerT, L.cavityD * 0.84, L.innerD - 0.006 * S, 0.003 * S, 1, 2.4);
    const divMesh = markNamedPart(makeMesh('case_bay_divider', divGeo, matWoodDark));
    divMesh.position.set(divX, L.floorY + linerH + L.cavityD * 0.42, 0);
    animGroup.add(divMesh);
    divGeo.dispose();
  }

  // Corner feet, brass corner guards & rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH * 0.86, 0.026 * S, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.030 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.030 * S));
      animGroup.add(foot);

      const guard = makeMesh(`case_corner_guard_${tag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`case_corner_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.72, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }

    // Side brass finger pulls
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.072 * S, 0.004 * S, 1, 2.4));
    const pull = makeMesh(`case_side_pull_${sx > 0 ? 'l' : 'r'}`, pullGeo, matBrass);
    pull.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(pull);
    pullGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  // Front brass clasp escutcheon & glowing atelier focal emblem
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.026 * S, -0.024 * S], [0, -0.032 * S], [-0.026 * S, -0.024 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('case_front_clasp', claspGeo, matBrass));
  claspPlate.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(claspPlate);
  claspGeo.dispose();

  const claspGem = makeMesh('case_clasp_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matLampCore, false);
  claspGem.position.set(0, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(claspGem);

  // Front badge decal
  const matFrontBadge = makeCanvasDecal('mat_front_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E7D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2B1E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#241B14';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WILLOW VINE · NO. 4B', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('case_front_label', baseMesh, matFrontBadge, [0.13 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [-L.baseW * 0.24, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Hero Vine Charcoal Sticks (Organic Willow Twigs Stacked Analytically) ---
  const stickLen = Math.min(L.sticksBayW * 0.88, 0.34 * S);
  const perRow = Math.ceil(stickCount / 2);
  const zSpan = Math.min(L.innerD * 0.76, Math.max(0.06 * S, (perRow - 1) * (L.rStick * 2.38)));
  const stickBaseY = L.floorY + linerH + L.rStick;

  for (let i = 0; i < stickCount; i++) {
    const row = i < perRow ? 0 : 1;
    const rowCount = row === 0 ? perRow : (stickCount - perRow);
    const col = row === 0 ? i : (i - perRow);
    const frac = rowCount > 1 ? (col / (rowCount - 1) - 0.5) : 0;
    const zBase = frac * (row === 0 ? zSpan : zSpan * 0.84) + (row === 1 ? L.rStick * 0.35 : 0);
    const yBase = stickBaseY + row * (L.rStick * 1.76);
    const lenJitter = stickLen * (0.90 + rand() * 0.14);
    const halfLen = lenJitter * 0.5;
    const bendZ = (rand() - 0.5) * 0.008 * S;
    const bendY = (rand() - 0.5) * 0.004 * S;
    const xShift = (rand() - 0.5) * 0.010 * S;
    const rThis = L.rStick * (0.86 + rand() * 0.22);

    const pts = [
      [L.sticksCenterX + xShift - halfLen, yBase, zBase - bendZ * 0.4],
      [L.sticksCenterX + xShift - halfLen * 0.48, yBase + bendY * 0.6, zBase + bendZ * 0.7],
      [L.sticksCenterX + xShift, yBase + bendY, zBase + bendZ],
      [L.sticksCenterX + xShift + halfLen * 0.50, yBase + bendY * 0.4, zBase - bendZ * 0.5],
      [L.sticksCenterX + xShift + halfLen, yBase, zBase + bendZ * 0.3]
    ];
    const radii = [rThis * 0.88, rThis * 1.04, rThis * 0.96, rThis * 1.06, rThis * 0.82];
    const stickGeo = makeTaperedTube(pts, radii, 10, 7, { capEnds: true });
    const stickMesh = makeMesh(`vine_charcoal_stick_${i + 1}`, stickGeo, matCharcoal);
    if (i === 0) markNamedPart(stickMesh);
    animGroup.add(stickMesh);
    stickGeo.dispose();

    // Subtle organic willow bark node collar on alternating sticks
    if (i % 2 === 0) {
      const nodeGeo = makeSmoothBlob(rThis * 1.18, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.95, seed: 20 + i
      });
      const nodeMesh = makeMesh(`charcoal_bark_node_${i + 1}`, nodeGeo, matCharcoalTip);
      nodeMesh.position.set(pts[2][0] + (rand() - 0.5) * halfLen * 0.5, pts[2][1], pts[2][2]);
      animGroup.add(nodeMesh);
      nodeGeo.dispose();
    }
  }

  // Artisan kraft-paper & twine bundle band wrapping around the stick cluster
  const bandHalfZ = zSpan * 0.5 + L.rStick * 1.38;
  const bandBotY = L.floorY + linerH + 0.003 * S;
  const bandTopY = stickBaseY + L.rStick * 2.95;
  const bandPts = [
    [L.sticksCenterX, bandBotY, -bandHalfZ],
    [L.sticksCenterX, bandTopY, -bandHalfZ],
    [L.sticksCenterX, bandTopY + 0.004 * S, 0],
    [L.sticksCenterX, bandTopY, bandHalfZ],
    [L.sticksCenterX, bandBotY, bandHalfZ],
    [L.sticksCenterX, bandBotY, 0]
  ];
  const bandGeo = makeTaperedTube(bandPts, 0.0055 * S, 18, 6, {
    closed: true, profile: 'strap', aspect: 3.2, normalHint: [1, 0, 0]
  });
  const bandMesh = markNamedPart(makeMesh('charcoal_bundle_band', bandGeo, matTwine));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Wax seal medallion pressed onto the top of the bundle band
  const waxGeo = makeSmoothBlob(0.017 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 41
  });
  const waxMesh = markNamedPart(makeMesh('charcoal_bundle_wax_seal', waxGeo, matWax));
  waxMesh.position.set(L.sticksCenterX, bandTopY + 0.007 * S, 0);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  // --- Optional Companion Sketch Tools (Blending Tortillons, Kneaded Eraser & Hero Stick) ---
  if (hasSketchTools) {
    // 2 tapered paper blending stumps (tortillons) inside the right bay
    const stumpLen = Math.min(L.innerD * 0.78, 0.19 * S);
    const rStump = 0.0115 * S;
    const stumpGeo = makeLatheProfile([
      [0, -stumpLen * 0.5],
      [rStump * 0.92, -stumpLen * 0.5],
      [rStump, -stumpLen * 0.15],
      [rStump * 0.94, stumpLen * 0.20],
      [rStump * 0.26, stumpLen * 0.46],
      [0, stumpLen * 0.5]
    ], 10);
    const tipGeo = makeLatheProfile([
      [0, stumpLen * 0.30],
      [rStump * 0.56, stumpLen * 0.30],
      [rStump * 0.22, stumpLen * 0.47],
      [0, stumpLen * 0.505]
    ], 10);

    for (const [ti, txOff, tzOff, yaw] of [[1, -0.020 * S, -0.008 * S, 0.08], [2, 0.008 * S, 0.010 * S, -0.10]]) {
      const stump = makeMesh(`blending_stump_${ti}`, stumpGeo, matLiner);
      if (ti === 1) markNamedPart(stump);
      stump.rotation.set(Math.PI * 0.5, 0, yaw);
      stump.position.set(L.toolsCenterX + txOff, L.floorY + linerH + rStump, tzOff);
      animGroup.add(stump);

      const tip = makeMesh(`blending_stump_tip_${ti}`, tipGeo, matCharcoalTip);
      tip.rotation.set(Math.PI * 0.5, 0, yaw);
      tip.position.set(L.toolsCenterX + txOff, L.floorY + linerH + rStump, tzOff);
      animGroup.add(tip);
    }
    stumpGeo.dispose();
    tipGeo.dispose();

    // Soft kneaded rubber eraser resting cleanly in the right bay corner
    const eraserGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.56, scaleZ: 1.45, seed: 88
    });
    const eraserMesh = markNamedPart(makeMesh('kneaded_art_eraser', eraserGeo, matEraser));
    eraserMesh.position.set(L.toolsCenterX + L.toolsBayW * 0.18, L.floorY + linerH + 0.013 * S, -L.innerD * 0.24);
    eraserMesh.rotation.y = 0.28;
    animGroup.add(eraserMesh);
    eraserGeo.dispose();

    // Tonal swatch test card resting flat in front of the box (strictly y >= 0, zero clipping)
    const swatchW = 0.15 * S;
    const swatchD = 0.085 * S;
    const swatchH = 0.006 * S;
    const swatchZ = L.baseD * 0.5 + swatchD * 0.5 + 0.026 * S;
    const swatchX = L.baseW * 0.18;
    const swatchGeo = makeRoundedBox(swatchW, swatchH, swatchD, 0.002 * S, 1, 2.2);
    const swatchMesh = markNamedPart(makeMesh('charcoal_swatch_card', swatchGeo, matLiner));
    swatchMesh.position.set(swatchX, swatchH * 0.5, swatchZ);
    swatchMesh.rotation.y = -0.14;
    animGroup.add(swatchMesh);
    swatchGeo.dispose();

    const matSwatchDecal = makeCanvasDecal('mat_charcoal_swatch_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F3EAD8';
      ctx2d.fillRect(0, 0, w, h);
      const grad = ctx2d.createLinearGradient(18, 0, w - 18, 0);
      grad.addColorStop(0.0, '#1A1B1E');
      grad.addColorStop(0.45, '#4A4D54');
      grad.addColorStop(0.85, '#B7B3A8');
      grad.addColorStop(1.0, '#F3EAD8');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(18, 22, w - 36, h - 54);
      ctx2d.fillStyle = '#2B2620';
      ctx2d.font = 'bold 16px Georgia, serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TONAL VALUE · SOFT VINE', 18, h - 14, w - 36);
    }, { width: 256, height: 128, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('charcoal_swatch_stroke', swatchMesh, matSwatchDecal, [swatchW * 0.90, swatchD * 0.86], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: swatchMesh
    });

    // Loose hero charcoal stick resting flat across the front swatch card (y >= 0)
    const heroLen = 0.16 * S;
    const heroY = swatchH + L.rStick * 0.95;
    const heroPts = [
      [swatchX - heroLen * 0.48, heroY, swatchZ + 0.012 * S],
      [swatchX - heroLen * 0.12, heroY + 0.002 * S, swatchZ + 0.003 * S],
      [swatchX + heroLen * 0.22, heroY + 0.001 * S, swatchZ - 0.006 * S],
      [swatchX + heroLen * 0.50, heroY, swatchZ - 0.014 * S]
    ];
    const heroStickGeo = makeTaperedTube(heroPts, [L.rStick * 0.95, L.rStick * 1.02, L.rStick * 0.90, L.rStick * 0.62], 9, 7, { capEnds: true });
    const heroStick = markNamedPart(makeMesh('loose_hero_charcoal_stick', heroStickGeo, matCharcoal));
    animGroup.add(heroStick);
    heroStickGeo.dispose();
  }

  // --- Rear Twin Brass Barrel Hinges (Back-3/4 Polish) ---
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.044 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.007 * S, 0.002 * S, 1, 2.2));
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`case_hinge_knuckle_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);

    const leafBot = makeMesh(`case_hinge_leaf_bot_${hi}`, hingeLeafGeo, matBrass);
    leafBot.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leafBot);
  }
  hingeKnuckleGeo.dispose();
  hingeLeafGeo.dispose();
  rivetGeo.dispose();

  // --- Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  // Downward-recessed hollow lid shell so interior botanical card is framed cleanly
  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT * 0.9, L.lidH * 0.54, 0.008 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('charcoal_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top decorative wood inlay frame & brass corner strips
  const inlayGeo = makeRoundedBox(L.baseW - 0.056 * S, 0.006 * S, L.baseD - 0.056 * S, 0.003 * S, 1, 2.3);
  const inlayMesh = markNamedPart(makeMesh('lid_top_inlay', inlayGeo, matWoodDark));
  inlayMesh.position.set(0, L.lidH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(inlayMesh);
  inlayGeo.dispose();

  // Front brass hasp tongue attached to lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const haspMesh = makeMesh('lid_front_hasp', haspGeo, matBrass);
  haspMesh.position.set(0, 0.002 * S, L.baseD + 0.005 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Subtle recessed inner studio light bar (localized <= 10% night emissive)
  const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.52, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const lampHousing = makeMesh('lid_studio_lamp_housing', lampHousingGeo, matBrass);
  lampHousing.position.set(0, L.lidH * 0.44, L.baseD * 0.5 - L.innerD * 0.36);
  lidOffset.add(lampHousing);
  lampHousingGeo.dispose();

  const lampStripGeo = makeRoundedBox(L.innerW * 0.46, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  const lampStrip = markNamedPart(makeMesh('lid_studio_lamp_strip', lampStripGeo, matLampCore, false));
  lampStrip.position.set(0, L.lidH * 0.40, L.baseD * 0.5 - L.innerD * 0.36);
  lidOffset.add(lampStrip);
  lampStripGeo.dispose();

  // Crisp top lid graphic decal (512x256 with maxWidth)
  const matTopLabel = makeCanvasDecal('mat_lid_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#231A14';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VINE CHARCOAL', w * 0.5, h * 0.36, w - 76);
    ctx2d.fillStyle = '#6E4C2E';
    ctx2d.font = '600 22px Georgia, serif';
    ctx2d.fillText('ARTISAN WILLOW STICKS · EXTRA SOFT', w * 0.5, h * 0.62, w - 76);
    ctx2d.fillStyle = '#231A14';
    ctx2d.fillRect(w * 0.24, h * 0.76, w * 0.52, 4);
  }, { width: 512, height: 256, roughness: 0.70, metalness: 0.02 });
  mountSurfaceDecal('lid_top_brand_decal', inlayMesh, matTopLabel, [(L.baseW - 0.11 * S) * 0.88, (L.baseD - 0.11 * S) * 0.86], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Inner lid botanical reference print decal (visible when open)
  const matInnerPrint = makeCanvasDecal('mat_lid_inner_print', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE5D1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#524438';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#25262B';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(64, h * 0.54);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.38, w - 64, h * 0.50);
    ctx2d.stroke();
    ctx2d.fillStyle = '#332920';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('KILN-CHARRED SALIX VIMINALIS', w * 0.5, h * 0.26, w - 64);
    ctx2d.font = '18px Georgia, serif';
    ctx2d.fillText('HAND-SORTED FOR RICH VELVETY BLACKS', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.76, metalness: 0.0 });
  mountSurfaceDecal('lid_inner_botanical_decal', lidMesh, matInnerPrint, [L.innerW * 0.82, L.innerD * 0.62], {
    face: '-y',
    offsetUV: [0, 0.014 * S],
    insideRecess: true,
    recessDepth: L.lidH * 0.54,
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [L.sticksCenterX, L.floorY + linerH + L.rStick * 2.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [hasSketchTools ? L.toolsCenterX : L.innerW * 0.32, L.floorY + linerH + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.005 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_charcoal_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_charcoal_lid',
    type: 'box',
    parentNode: lidOffset,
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