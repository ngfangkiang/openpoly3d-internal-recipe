// Asset: ramen_noren_curtain | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional Japanese ramen shopfront split fabric noren curtain with timber eave,
// bamboo rod, hinged swaying cloth panels, procedural calligraphy crests, and chochin lantern.

export const meta = {
  id: 'ramen_noren_curtain',
  name: 'Ramen Shop Noren Curtain',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'interactive_curtain', 'shopfront_signage', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['ramen', 'noren', 'curtain', 'japanese', 'shopfront', 'signage', 'lantern', 'food'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of timber eave ridge for miniature shop charms or rooftop signage',
    slot_1: 'Secondary under-eave hanging hook opposite the main lantern for bells or wind chimes',
    wall_mount: 'Rear header mounting plane for snapping flush onto shopfront doorway lintels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_ramen',
      options: ['crimson_ramen', 'indigo_izakaya', 'matcha_soba']
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 2.00,
      step: 0.04
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.12,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Ramen Noren',
      values: { colorway: 'crimson_ramen', curtainWidth: 1.56, panelCount: 4, hasLantern: true, openAmount: 0.12, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alleyway Noren',
      values: { colorway: 'indigo_izakaya', curtainWidth: 1.20, panelCount: 3, hasLantern: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Five-Panel Shopfront',
      values: { colorway: 'crimson_ramen', curtainWidth: 1.96, panelCount: 5, hasLantern: true, openAmount: 0.55, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Late-Night Lantern Glow',
      values: { colorway: 'indigo_izakaya', curtainWidth: 1.64, panelCount: 4, hasLantern: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Matcha Breeze Curtain',
      values: { colorway: 'matcha_soba', curtainWidth: 1.44, panelCount: 3, hasLantern: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ramen_shop_wooden_stool',
    'steaming_ramen_bowl_prop',
    'izakaya_standing_signboard',
    'japanese_chochin_lantern_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_ramen', 'indigo_izakaya', 'matcha_soba'], 'crimson_ramen');
  const curtainWidth = clamp(options.curtainWidth, 1.20, 2.00, 1.56);
  const panelCount = clampInt(options.panelCount, 3, 5, 4);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.12);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, curtainWidth, panelCount, hasLantern, openAmount, nightMode, scale: scaleVal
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
    crimson_ramen:  { cloth: '#B82936', hem: '#8E1D28', wood: '#8F5A32', darkWood: '#5A3820', roof: '#464C56', bamboo: '#C9A45C', brass: '#D4A24C', iron: '#383F48', lantern: '#FFF2DC', lanternGlow: '#FF9E2C', ink: '#FFF6E5' },
    indigo_izakaya: { cloth: '#25467A', hem: '#1A3259', wood: '#704B2D', darkWood: '#462D1B', roof: '#3B424D', bamboo: '#C29E57', brass: '#CFA04B', iron: '#333942', lantern: '#FFEBD0', lanternGlow: '#FF9224', ink: '#FAF0DC' },
    matcha_soba:    { cloth: '#2F6644', hem: '#214A31', wood: '#A16F3D', darkWood: '#634121', roof: '#4D5258', bamboo: '#D1B168', brass: '#D8AA52', iron: '#3C424A', lantern: '#FFF5E2', lanternGlow: '#FFA834', ink: '#FFF8EB' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_ramen;

  const S = scaleVal;
  const curtainW = curtainWidth * S;
  const panelGap = 0.022 * S;
  const panelW = (curtainW - panelGap * (panelCount - 1)) / panelCount;
  const panelH = 0.78 * S;
  const loopDrop = 0.048 * S;
  const rodY = 0.88 * S;
  const rodZ = 0.165 * S;
  const rRod = 0.017 * S;
  const rodHalfLen = curtainW * 0.5 + 0.135 * S;
  const beamW = curtainW + 0.24 * S;
  const beamH = 0.115 * S;
  const beamD = 0.088 * S;
  const beamY = rodY + 0.095 * S;
  const eaveW = beamW + 0.14 * S;
  const eaveD = 0.34 * S;
  const eaveH = 0.125 * S;
  const eaveBaseY = beamY + beamH * 0.5 - 0.008 * S;
  const bracketX = curtainW * 0.5 + 0.048 * S;
  const lanternX = beamW * 0.5 + 0.085 * S;
  const lanternHookY = beamY - 0.015 * S;
  const lanternZ = rodZ + 0.055 * S;
  const lanternH = 0.34 * S;
  const rLantern = 0.105 * S;
  const lanternDrop = 0.055 * S;

  const L = strictLayout({
    S, curtainW, panelGap, panelW, panelH, loopDrop,
    rodY, rodZ, rRod, rodHalfLen,
    beamW, beamH, beamD, beamY,
    eaveW, eaveD, eaveH, eaveBaseY,
    bracketX, lanternX, lanternHookY, lanternZ, lanternH, rLantern, lanternDrop
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matCloth = makeMat('mat_noren_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matHem = makeMat('mat_noren_hem', 'cloth_accent', {
    color: pal.hem, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matWood = makeMat('mat_noren_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.5
  });
  const matDarkWood = makeMat('mat_noren_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matRoof = makeMat('mat_noren_roof', 'stone_mineral', {
    color: pal.roof, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'roof_tiles', normalScale: 0.65
  });
  const matBamboo = makeMat('mat_noren_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.52, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.3
  });
  const matIron = makeMat('mat_noren_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_noren_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLanternPaper = makeMat('mat_noren_lantern_paper', 'emissive_core', {
    color: pal.lantern, roughness: 0.62, metalness: 0.0,
    emissive: pal.lanternGlow, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: pal.lanternGlow, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.lanternGlow, nightEmissiveIntensity: 1.45
  });
  const matEaveGlow = makeMat('mat_noren_eave_glow', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.16, metalness: 0.05,
    emissive: pal.lanternGlow, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: pal.lanternGlow, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.lanternGlow, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_ramen;
    if (matByName.mat_noren_cloth) matByName.mat_noren_cloth.color.set(p.cloth);
    if (matByName.mat_noren_hem) matByName.mat_noren_hem.color.set(p.hem);
    if (matByName.mat_noren_wood) matByName.mat_noren_wood.color.set(p.wood);
    if (matByName.mat_noren_dark_wood) matByName.mat_noren_dark_wood.color.set(p.darkWood);
    if (matByName.mat_noren_roof) matByName.mat_noren_roof.color.set(p.roof);
    if (matByName.mat_noren_bamboo) matByName.mat_noren_bamboo.color.set(p.bamboo);
    if (matByName.mat_noren_iron) matByName.mat_noren_iron.color.set(p.iron);
    if (matByName.mat_noren_brass) matByName.mat_noren_brass.color.set(p.brass);
    if (matByName.mat_noren_lantern_paper) {
      matByName.mat_noren_lantern_paper.color.set(p.lantern);
      setDayEmissive(matByName.mat_noren_lantern_paper, p.lanternGlow, 0.14);
      setNightEmissive(matByName.mat_noren_lantern_paper, p.lanternGlow, 1.45);
    }
    if (matByName.mat_noren_eave_glow) {
      setDayEmissive(matByName.mat_noren_eave_glow, p.lanternGlow, 0.08);
      setNightEmissive(matByName.mat_noren_eave_glow, p.lanternGlow, 1.15);
    }
  });

  // 1. Timber Header Beam, Rear Mounting Cleats & Under-Eave Light Bar
  const headerGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.014 * S, 2, smoothVal);
  const headerMesh = markNamedPart(makeMesh('noren_header_beam', headerGeo, matWood));
  headerMesh.position.set(0, L.beamY, L.beamD * 0.5);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.024 * S, 0.026 * S, L.beamD + 0.016 * S, 0.007 * S, 1, 2.5));
  const headerTrim = makeMesh('noren_header_trim', headerTrimGeo, matDarkWood);
  headerTrim.position.set(0, L.beamY - L.beamH * 0.5 + 0.012 * S, L.beamD * 0.5 + 0.004 * S);
  animGroup.add(headerTrim);
  headerTrimGeo.dispose();

  const backCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.beamH + 0.045 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`noren_wall_cleat_${sx > 0 ? 'l' : 'r'}`, backCleatGeo, matIron);
    cleat.position.set(sx * (L.bracketX), L.beamY - 0.01 * S, 0.011 * S);
    animGroup.add(cleat);
  }
  backCleatGeo.dispose();

  const lightBarGeo = makeRoundedBox(L.curtainW * 0.72, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.2);
  const lightBar = markNamedPart(makeMesh('noren_eave_light_bar', lightBarGeo, matEaveGlow, false));
  lightBar.position.set(0, L.beamY - L.beamH * 0.5 - 0.006 * S, L.beamD + 0.016 * S);
  animGroup.add(lightBar);
  lightBarGeo.dispose();

  // 2. Traditional Flared Timber Eave Roof, Ridge Cap & Under-Eave Rafters
  const eaveGeo = makeFlaredRoof(L.eaveW, L.eaveH, L.eaveD, 0.028 * S, 0.14, { ridgeAxis: 'x' });
  const eaveMesh = markNamedPart(makeMesh('noren_eave_roof', eaveGeo, matRoof));
  eaveMesh.position.set(0, L.eaveBaseY, L.eaveD * 0.5 - 0.004 * S);
  animGroup.add(eaveMesh);
  eaveGeo.dispose();

  const ridgeY = L.eaveBaseY + evalFlaredRoofY(0, 0, L.eaveW, L.eaveH, L.eaveD, 0.14, 'x') + 0.018 * S;
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eaveW + 0.036 * S, 0.038 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  const ridgeMesh = markNamedPart(makeMesh('noren_eave_ridge', ridgeGeo, matDarkWood));
  ridgeMesh.position.set(0, ridgeY, L.eaveD * 0.5 - 0.004 * S);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.024 * S], [0.032 * S, -0.024 * S], [0.026 * S, 0.036 * S], [0, 0.054 * S], [-0.026 * S, 0.036 * S]],
    0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`noren_ridge_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    endCap.position.set(sx * (L.eaveW * 0.5 + 0.014 * S), ridgeY + 0.016 * S, L.eaveD * 0.5 - 0.004 * S);
    animGroup.add(endCap);
  }
  endCapGeo.dispose();

  const rafterCount = 5;
  const rafterGeo = makeRoundedBox(0.032 * S, 0.030 * S, L.eaveD - 0.055 * S, 0.006 * S, 1, 2.4);
  for (let rIdx = 0; rIdx < rafterCount; rIdx++) {
    const u = rafterCount === 1 ? 0 : (rIdx / (rafterCount - 1)) * 2 - 1;
    const rx = u * (L.beamW * 0.44);
    const rafter = makeMesh(`noren_rafter_${rIdx + 1}`, rafterGeo, matDarkWood);
    rafter.position.set(rx, L.eaveBaseY - 0.012 * S, (L.eaveD - 0.055 * S) * 0.5 + 0.016 * S);
    animGroup.add(rafter);
  }
  rafterGeo.dispose();

  // 3. Sculpted Rod Support Brackets, Iron Straps & Brass Rivets
  const bracketPts = [
    [0.0, 0.068 * S],
    [L.rodZ + 0.042 * S, 0.036 * S],
    [L.rodZ + 0.042 * S, -0.018 * S],
    [L.rodZ - 0.028 * S, -0.042 * S],
    [0.0, -0.062 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    bracketPts, 0.042 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.072 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const lashGeo = new THREE.TorusGeometry(L.rRod + 0.007 * S, 0.006 * S, 7, 14);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const bracket = markNamedPart(makeMesh(`noren_bracket_${side}`, bracketGeo, matDarkWood));
    bracket.position.set(sx * L.bracketX, L.rodY + 0.012 * S, L.beamD - 0.024 * S);
    animGroup.add(bracket);

    const strap = makeMesh(`noren_bracket_strap_${side}`, strapGeo, matIron);
    strap.position.set(sx * L.bracketX, L.rodY + 0.052 * S, L.beamD + 0.018 * S);
    animGroup.add(strap);

    for (const [rvIdx, rzOff] of [[1, 0.004 * S], [2, 0.038 * S]]) {
      const rivet = makeMesh(`noren_rivet_${side}_${rvIdx}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bracketX + sx * 0.024 * S), L.rodY + 0.052 * S, L.beamD + rzOff);
      animGroup.add(rivet);
    }

    const lashing = makeMesh(`noren_rod_lashing_${side}`, lashGeo, matBrass);
    lashing.rotation.y = Math.PI * 0.5;
    lashing.position.set(sx * L.bracketX, L.rodY, L.rodZ);
    animGroup.add(lashing);
  }
  bracketGeo.dispose();
  strapGeo.dispose();
  rivetGeo.dispose();
  lashGeo.dispose();

  // 4. Watertight Bamboo Hanging Rod & Brass End Caps
  const rodPairs = [[0, -L.rodHalfLen]];
  const nodeCount = 6;
  const rodSamples = 28;
  for (let sIdx = 0; sIdx <= rodSamples; sIdx++) {
    const u = sIdx / rodSamples;
    const yPos = -L.rodHalfLen + u * (L.rodHalfLen * 2);
    const nodeWave = Math.pow(Math.abs(Math.sin(u * Math.PI * nodeCount)), 12);
    const rCurr = L.rRod * (0.96 + 0.14 * nodeWave);
    rodPairs.push([rCurr, yPos]);
  }
  rodPairs.push([0, L.rodHalfLen]);

  const rodGeo = makeLatheProfile(rodPairs, lodSeg(14, 10));
  const rodMesh = markNamedPart(makeMesh('noren_bamboo_rod', rodGeo, matBamboo));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const capPairs = [
    [0, 0],
    [L.rRod * 1.18, 0],
    [L.rRod * 1.24, 0.016 * S],
    [L.rRod * 1.05, 0.034 * S],
    [0, 0.040 * S]
  ];
  const rodCapGeo = makeLatheProfile(capPairs, lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`noren_rod_cap_${sx > 0 ? 'l' : 'r'}`, rodCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.rodHalfLen - 0.006 * S), L.rodY, L.rodZ);
    animGroup.add(cap);
  }
  rodCapGeo.dispose();

  // 5. Split Hinged Noren Fabric Panels + Calligraphy Decals
  const GLYPHS_BY_COUNT = {
    3: ['拉', '麺', '屋'],
    4: ['ら', 'ー', 'め', 'ん'],
    5: ['極', '上', '拉', '麺', '処']
  };
  const glyphSet = GLYPHS_BY_COUNT[panelCount] || GLYPHS_BY_COUNT[4];

  const makePanelDecalMat = (idx, glyph) => makeCanvasDecal(`mat_noren_panel_decal_${idx + 1}`, (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const ink = pal.ink;

    // Top decorative frame border
    ctx2d.strokeStyle = ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    // Circular Japanese mon crest ring in upper-middle
    const cx = w * 0.5;
    const cy = h * 0.44;
    const rCrest = w * 0.34;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rCrest, 0, Math.PI * 2);
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rCrest - 12, 0, Math.PI * 2);
    ctx2d.lineWidth = 3;
    ctx2d.stroke();

    // Bold centered calligraphy glyph
    ctx2d.fillStyle = ink;
    ctx2d.font = 'bold 96px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(glyph, cx, cy + 4, rCrest * 1.55);

    // Stylized steaming ramen bowl & wave motif at bottom
    const bowlY = h * 0.80;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, bowlY - 6, 32, 0, Math.PI, false);
    ctx2d.closePath();
    ctx2d.fill();

    // Bowl foot
    ctx2d.fillRect(cx - 16, bowlY + 24, 32, 8);

    // Chopsticks resting on rim
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 38, bowlY - 14);
    ctx2d.lineTo(cx + 42, bowlY - 22);
    ctx2d.stroke();

    // Small red/gold hanko seal stamp on outer panels
    if (idx === 0 || idx === panelCount - 1) {
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(w - 58, h - 72, 28, 28);
      ctx2d.fillStyle = '#5A2218';
      ctx2d.font = 'bold 18px serif';
      ctx2d.fillText('味', w - 44, h - 57, 22);
    }
  }, { width: 256, height: 384, roughness: 0.82, metalness: 0.0, alphaTest: 0.25, transparent: true });

  const loopGeo = new THREE.TorusGeometry(L.rRod + 0.012 * S, 0.008 * S, 7, 14);
  const loopBridgeGeo = makeRoundedBox(0.022 * S, L.loopDrop + 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const hemGeo = makeRoundedBox(L.panelW * 1.02, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.2);

  const panelMeshes = [];
  for (let i = 0; i < panelCount; i++) {
    const px = -L.curtainW * 0.5 + L.panelW * 0.5 + i * (L.panelW + L.panelGap);
    const pivotName = i === 0 ? 'door_l_pivot' : (i === panelCount - 1 ? 'door_r_pivot' : `noren_panel_${i + 1}_pivot`);

    // Organic breeze/parting curve: center panels push further open when customers walk through
    const centerBias = 1.0 - Math.abs((i / Math.max(1, panelCount - 1)) * 2 - 1) * 0.55;
    const altSign = (i % 2 === 0 ? -1 : -0.72);
    const previewRotX = openAmount * 0.78 * centerBias * altSign;

    const panelPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [px, L.rodY, L.rodZ], {
      role: 'curtain_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-58, 52] },
      defaultOpenRatio: openAmount,
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
    }));
    const panelOffset = makeOffsetGroup(panelPivot, `${pivotName}_offset`, { rot: [previewRotX, 0, 0] });

    // Twin cloth hanging loops around bamboo rod
    for (const [lIdx, lx] of [[1, -L.panelW * 0.30], [2, L.panelW * 0.30]]) {
      const loopRing = makeMesh(`noren_loop_ring_${i + 1}_${lIdx}`, loopGeo, matHem);
      loopRing.rotation.y = Math.PI * 0.5;
      loopRing.position.set(lx, 0, 0);
      panelOffset.add(loopRing);

      const loopBridge = makeMesh(`noren_loop_tab_${i + 1}_${lIdx}`, loopBridgeGeo, matHem);
      loopBridge.position.set(lx, -(L.rRod + L.loopDrop * 0.42), 0);
      panelOffset.add(loopBridge);
    }

    // Draped subdivided cloth sheet
    const clothGeo = makeSubdividedSheet(L.panelW, L.panelH, 0.012 * S, {
      segX: lodSeg(8, 5),
      segY: lodSeg(10, 6),
      topWidthRatio: 0.98,
      bottomWidthRatio: 1.03,
      curveZ: 0.022 * S,
      pleatAmp: 0.007 * S,
      pleatCount: 2,
      centered: false
    });
    clothGeo.computeBoundingBox();
    const topYLocal = clothGeo.boundingBox ? clothGeo.boundingBox.max.y : 0;
    const botYLocal = clothGeo.boundingBox ? clothGeo.boundingBox.min.y : -L.panelH;

    const clothMesh = markNamedPart(makeMesh(`noren_panel_${i + 1}`, clothGeo, matCloth));
    clothMesh.position.set(0, -L.loopDrop - topYLocal, 0);
    panelOffset.add(clothMesh);
    panelMeshes.push(clothMesh);
    clothGeo.dispose();

    // Weighted stitched bottom hem band
    const hemMesh = makeMesh(`noren_panel_hem_${i + 1}`, hemGeo, matHem);
    hemMesh.position.set(0, -L.loopDrop + (botYLocal - topYLocal) + 0.016 * S, 0.002 * S);
    panelOffset.add(hemMesh);

    // Front calligraphy & ramen crest decal
    const matPanelDecal = makePanelDecalMat(i, glyphSet[i % glyphSet.length]);
    mountSurfaceDecal(`noren_panel_decal_${i + 1}`, clothMesh, matPanelDecal, [L.panelW * 0.80, L.panelH * 0.74], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: panelOffset
    });
  }
  loopGeo.dispose();
  loopBridgeGeo.dispose();
  hemGeo.dispose();

  // 6. Macro Asymmetry: Hanging Chochin Paper Lantern
  let lanternPivot = null;
  if (hasLantern) {
    // Forged iron wall-to-lantern arm anchored into right end of header beam
    makeStrutBetween(
      'lantern_arm_top',
      [L.beamW * 0.5 - 0.03 * S, L.beamY + 0.012 * S, L.beamD * 0.65],
      [L.lanternX, L.lanternHookY, L.lanternZ],
      [0.014 * S, 0.011 * S],
      matIron,
      { embed: 0.02 * S, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_arm_brace',
      [L.beamW * 0.5 - 0.02 * S, L.beamY - L.beamH * 0.42, L.beamD * 0.60],
      [L.lanternX - 0.04 * S, L.lanternHookY - 0.008 * S, L.lanternZ - 0.02 * S],
      [0.010 * S, 0.009 * S],
      matIron,
      { embed: 0.018 * S, parent: animGroup }
    );

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 7, 12), matBrass);
    hookRing.position.set(L.lanternX, L.lanternHookY - 0.014 * S, L.lanternZ);
    animGroup.add(hookRing);

    lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY - 0.022 * S, L.lanternZ], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.48 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', {
      rot: [-openAmount * 0.14, 0, openAmount * 0.08]
    });

    makeStrutBetween(
      'lantern_hang_cord',
      [0, 0.006 * S, 0],
      [0, -L.lanternDrop, 0],
      0.005 * S,
      matIron,
      { embed: 0.012 * S, parent: lanternOffset }
    );

    // Ribbed chochin paper body (watertight lathe)
    const lanternPairs = [[0, 0]];
    const lSteps = 24;
    for (let k = 0; k <= lSteps; k++) {
      const t = k / lSteps;
      const sinT = Math.sin(t * Math.PI);
      const rib = 0.94 + 0.06 * Math.abs(Math.sin(t * Math.PI * 6));
      const rCurr = Math.max(0.036 * S, L.rLantern * Math.pow(Math.max(0.001, sinT), 0.58) * rib);
      lanternPairs.push([rCurr, t * L.lanternH]);
    }
    lanternPairs.push([0, L.lanternH]);

    const lanternGeo = makeLatheProfile(lanternPairs, lodSeg(18, 12));
    const lanternBody = markNamedPart(makeMesh('noren_chochin_lantern', lanternGeo, matLanternPaper));
    lanternBody.position.set(0, -L.lanternDrop - L.lanternH, 0);
    lanternOffset.add(lanternBody);
    lanternGeo.dispose();

    // Top & bottom lacquered wooden collars
    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.54, 0],
      [L.rLantern * 0.58, 0.016 * S],
      [L.rLantern * 0.48, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(14, 10));
    const topCollar = makeMesh('lantern_collar_top', collarGeo, matDarkWood);
    topCollar.position.set(0, -L.lanternDrop - 0.018 * S, 0);
    lanternOffset.add(topCollar);

    const botCollar = makeMesh('lantern_collar_bot', collarGeo, matDarkWood);
    botCollar.rotation.x = Math.PI;
    botCollar.position.set(0, -L.lanternDrop - L.lanternH + 0.018 * S, 0);
    lanternOffset.add(botCollar);
    collarGeo.dispose();

    // Hanging silk tassel below lantern
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.004 * S],
      [0.012 * S, 0.048 * S],
      [0.016 * S, 0.068 * S],
      [0.009 * S, 0.082 * S],
      [0, 0.088 * S]
    ], lodSeg(10, 8));
    const tasselMesh = makeMesh('lantern_tassel', tasselGeo, matCloth);
    tasselMesh.position.set(0, -L.lanternDrop - L.lanternH - 0.095 * S, 0);
    lanternOffset.add(tasselMesh);
    tasselGeo.dispose();

    // Circular calligraphy stamp on front of lantern
    const matLanternDecal = makeCanvasDecal('mat_lantern_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.strokeStyle = '#A8202C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#241812';
      ctx2d.font = 'bold 92px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('麺', cx, cy + 4, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.0, alphaTest: 0.25, transparent: true, clipCircle: true });

    mountSurfaceDecal('lantern_front_stamp', lanternBody, matLanternDecal, [L.rLantern * 1.15, L.rLantern * 1.15], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: lanternOffset
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, ridgeY + 0.022 * S, L.eaveD * 0.5 - 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.beamW * 0.5 - 0.06 * S), L.beamY - L.beamH * 0.5, L.rodZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.beamY, 0], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });

  addAutoCollider([headerMesh, eaveMesh, ridgeMesh], {
    name: 'col_noren_eave',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panelMeshes, {
    name: 'col_noren_curtain',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (lanternPivot) {
    addAutoCollider(lanternPivot, {
      name: 'col_noren_lantern',
      type: 'capsule',
      parentNode: lanternPivot,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}