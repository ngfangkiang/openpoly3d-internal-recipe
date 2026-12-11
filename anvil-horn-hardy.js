// Asset: anvil_horn_hardy | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// London-pattern blacksmith anvil with conical horn, cutting step, hardy & pritchel holes,
// removable cutoff hardy tool, heated billet, and iron-banded oak stump with holstered tools.

export const meta = {
  id: 'anvil_horn_hardy',
  name: 'Anvil Horn and Hardy',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'blacksmith_anvil', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'anvil', 'forge', 'hardy', 'crafting', 'metalwork', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of hardened steel anvil face for workpieces, ingots, or weapons',
    slot_1: 'Square hardy hole socket on anvil heel for hardy chisels, fullers, or bending forks',
    slot_2: 'Iron side tool rack on oak stump for holstering blacksmith hammers or tongs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_obsidian',
      options: ['forged_obsidian', 'heritage_iron', 'gilded_dwarven']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.04,
      step: 0.04
    },
    hasHardyTool: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideTools: {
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
      label: 'Forged Obsidian Anvil',
      values: { colorway: 'forged_obsidian', accentColor: '', anvilLength: 0.86, hasHardyTool: true, hasSideTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Anvil',
      values: { colorway: 'heritage_iron', accentColor: '', anvilLength: 0.68, hasHardyTool: false, hasSideTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Dwarven Anvil',
      values: { colorway: 'gilded_dwarven', accentColor: '', anvilLength: 1.04, hasHardyTool: true, hasSideTools: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'White-Hot Night Forge',
      values: { colorway: 'forged_obsidian', accentColor: '#FF6A1A', anvilLength: 0.90, hasHardyTool: true, hasSideTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Horn Hardy Station',
      values: { colorway: 'heritage_iron', accentColor: '#00E5FF', anvilLength: 0.96, hasHardyTool: true, hasSideTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_quench_trough',
    'coal_forge_bellows',
    'forging_hammer_rack',
    'ingot_mold_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_obsidian', 'heritage_iron', 'gilded_dwarven'], 'forged_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.68, 1.04, 0.86);
  const hasHardyTool = options.hasHardyTool !== undefined ? Boolean(options.hasHardyTool) : true;
  const hasSideTools = options.hasSideTools !== undefined ? Boolean(options.hasSideTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasHardyTool, hasSideTools, nightMode, scale: scaleVal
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
    forged_obsidian: { iron: '#343A42', steel: '#B4C0CC', brass: '#C99642', wood: '#6E4728', woodTop: '#9B6C41', leather: '#52341F', ember: '#FF6A1A' },
    heritage_iron:   { iron: '#4B525C', steel: '#C2CDD8', brass: '#B6894A', wood: '#7D5330', woodTop: '#AE7D4E', leather: '#5E3B22', ember: '#FF8A2B' },
    gilded_dwarven:  { iron: '#2C323B', steel: '#C8D2DC', brass: '#E2B14C', wood: '#5A3620', woodTop: '#8C5B34', leather: '#472B19', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_obsidian;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const lenScale = anvilLength / 0.86;
  const stumpH = 0.56 * S;
  const rStumpBot = 0.295 * S;
  const rStumpTop = 0.258 * S;
  const footH = 0.072 * S;
  const footW = 0.42 * lenScale * S;
  const footD = 0.235 * S;
  const waistH = 0.142 * S;
  const chestH = 0.112 * S;
  const faceW = 0.39 * lenScale * S;
  const faceD = 0.172 * S;
  const faceThick = 0.026 * S;
  const faceTopY = stumpH + footH + waistH + chestH;
  const stepW = 0.095 * lenScale * S;
  const stepD = 0.142 * S;
  const stepH = 0.088 * S;
  const hornLen = 0.285 * lenScale * S;
  const heelLen = 0.178 * lenScale * S;
  const hardyX = -faceW * 0.5 - heelLen * 0.36;
  const pritchelX = -faceW * 0.5 - heelLen * 0.74;
  const rPritchel = 0.017 * S;

  const L = strictLayout({
    S, lenScale, stumpH, rStumpBot, rStumpTop,
    footH, footW, footD, waistH, chestH,
    faceW, faceD, faceThick, faceTopY,
    stepW, stepD, stepH, hornLen, heelLen,
    hardyX, pritchelX, rPritchel,
    hasHardyTool: hasHardyTool ? 1 : 0,
    hasSideTools: hasSideTools ? 1 : 0
  });

  const matWood = makeMat('mat_stump_bark', 'wood_natural', {
    color: pal.wood, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodTop = makeMat('mat_stump_grain', 'wood_natural', {
    color: pal.woodTop, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_anvil_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteelFace = makeMat('mat_anvil_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_anvil_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_tool_handle', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCavity = makeMat('mat_hole_cavity', 'stone_mineral', {
    color: '#191C21', roughness: 0.90, metalness: 0.04
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.34, metalness: 0.16,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_obsidian;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stump_bark) matByName.mat_stump_bark.color.set(p.wood);
    if (matByName.mat_stump_grain) matByName.mat_stump_grain.color.set(p.woodTop);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_tool_handle) matByName.mat_tool_handle.color.set(p.leather);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.45);
    }
  });

  // 1. Banded Heavy Oak Stump
  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpBot, 0],
    [L.rStumpBot * 0.98, 0.045 * S],
    [L.rStumpTop * 1.04, L.stumpH * 0.38],
    [L.rStumpTop * 1.01, L.stumpH * 0.78],
    [L.rStumpTop, L.stumpH - 0.012 * S],
    [L.rStumpTop - 0.014 * S, L.stumpH],
    [0, L.stumpH]
  ], 18, null, 34);
  const stumpMesh = markNamedPart(makeMesh('oak_stump_base', stumpGeo, matWood));
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const stumpCapGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpTop - 0.022 * S, 0],
    [L.rStumpTop - 0.024 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 18, null, 35);
  const stumpCap = makeMesh('oak_stump_top_cap', stumpCapGeo, matWoodTop);
  stumpCap.position.set(0, L.stumpH - 0.001 * S, 0);
  animGroup.add(stumpCap);
  stumpCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  for (const [bIdx, by, rBand] of [
    [1, L.stumpH * 0.26, L.rStumpBot * 0.945],
    [2, L.stumpH * 0.80, L.rStumpTop * 1.028]
  ]) {
    const bandPts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      bandPts.push([Math.cos(a) * rBand, by, Math.sin(a) * rBand]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
    });
    const bandMesh = markNamedPart(makeMesh(`stump_iron_band_${bIdx}`, bandGeo, matIron));
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const sz of [-1, 1]) {
      const clasp = makeMesh(`stump_band_clasp_${bIdx}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(0, by, sz * (rBand + 0.006 * S));
      animGroup.add(clasp);

      for (const sx of [-1, 1]) {
        const rv = makeMesh(`stump_band_rivet_${bIdx}_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteelFace);
        rv.position.set(sx * 0.012 * S, by, sz * (rBand + 0.019 * S));
        animGroup.add(rv);
      }
    }
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  // 2. London-Pattern Forged Anvil Body (Foot, Waist, Chest, Steel Face, Step, Horn, Heel)
  const footPts = [
    [-L.footW * 0.50, 0],
    [-L.footW * 0.22, 0],
    [-L.footW * 0.14, L.footH * 0.34],
    [L.footW * 0.14, L.footH * 0.34],
    [L.footW * 0.22, 0],
    [L.footW * 0.50, 0],
    [L.footW * 0.45, L.footH * 0.62],
    [L.footW * 0.36, L.footH],
    [-L.footW * 0.36, L.footH],
    [-L.footW * 0.45, L.footH * 0.62]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const footMesh = markNamedPart(makeMesh('anvil_foot_base', footGeo, matIron));
  footMesh.position.set(-0.02 * S, L.stumpH - 0.008 * S, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  // Hold-down forged iron dog-staples anchoring anvil feet to oak stump
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = -0.02 * S + sx * (L.footW * 0.40);
      const fz = sz * (L.footD * 0.50 + 0.012 * S);
      const dogGeo = makeTaperedTube([
        [fx, L.stumpH - 0.025 * S, fz + sz * 0.020 * S],
        [fx, L.stumpH + L.footH * 0.58, fz + sz * 0.018 * S],
        [fx, L.stumpH + L.footH * 0.64, fz - sz * 0.016 * S],
        [fx, L.stumpH + L.footH * 0.32, fz - sz * 0.024 * S]
      ], 0.011 * S, 10, 6, { profile: 'rect', aspect: 0.72 });
      const dog = makeMesh(`anvil_hold_staple_${sx > 0 ? 'p' : 'n'}_${sz > 0 ? 'f' : 'b'}`, dogGeo, matBrass);
      animGroup.add(dog);
      dogGeo.dispose();
    }
  }

  // Sculpted hourglass waist + chest loft
  const waistY0 = L.stumpH + L.footH - 0.016 * S;
  const waistYTop = L.faceTopY - L.faceThick + 0.008 * S;
  const waistGeo = makeLoftSurface(
    [
      [-0.02 * S, waistY0, 0],
      [-0.015 * S, waistY0 + (waistYTop - waistY0) * 0.25, 0],
      [-0.010 * S, waistY0 + (waistYTop - waistY0) * 0.52, 0],
      [-0.005 * S, waistY0 + (waistYTop - waistY0) * 0.78, 0],
      [0, waistYTop, 0]
    ],
    [
      { t: 0.00, profile: 'rect', scaleX: L.footW * 0.35, scaleY: L.footD * 0.44 },
      { t: 0.25, profile: 'rect', scaleX: L.faceW * 0.36, scaleY: L.faceD * 0.38 },
      { t: 0.52, profile: 'rect', scaleX: L.faceW * 0.33, scaleY: L.faceD * 0.34 },
      { t: 0.78, profile: 'rect', scaleX: L.faceW * 0.45, scaleY: L.faceD * 0.44 },
      { t: 1.00, profile: 'rect', scaleX: L.faceW * 0.50, scaleY: L.faceD * 0.49 }
    ],
    { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
  );
  const waistMesh = markNamedPart(makeMesh('anvil_waist_body', waistGeo, matIron));
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // Tapered anvil heel (-X) under faceplate
  const heelBaseX = -L.faceW * 0.5 + 0.024 * S;
  const heelPts = [
    [0, 0],
    [-L.heelLen - 0.024 * S, 0],
    [-L.heelLen - 0.024 * S, -L.chestH * 0.46],
    [-L.heelLen * 0.45, -L.chestH * 0.68],
    [0, -L.chestH * 0.96]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.faceD * 0.96, 0.009 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_heel_block', heelGeo, matIron));
  heelMesh.position.set(heelBaseX, L.faceTopY - L.faceThick + 0.006 * S, 0);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  // Hardened polished steel top faceplate spanning chest + heel
  const steelFaceW = L.faceW + L.heelLen;
  const steelFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(steelFaceW, L.faceThick, L.faceD + 0.012 * S, 0.006 * S, 2, 2.4));
  const steelFaceMesh = markNamedPart(makeMesh('anvil_steel_faceplate', steelFaceGeo, matSteelFace));
  steelFaceMesh.position.set(-L.heelLen * 0.5, L.faceTopY - L.faceThick * 0.5, 0);
  animGroup.add(steelFaceMesh);
  steelFaceGeo.dispose();

  // Cutting table / step (+X)
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.008 * S, 2, 2.5));
  const stepMesh = markNamedPart(makeMesh('anvil_cutting_step', stepGeo, matIron));
  stepMesh.position.set(L.faceW * 0.5 + L.stepW * 0.5 - 0.026 * S, L.faceTopY - 0.022 * S - L.stepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  // Sweeping conical horn / bick (+X)
  const hornStartX = L.faceW * 0.5 + L.stepW - 0.048 * S;
  const hornTopY = L.faceTopY - 0.028 * S;
  const hornGeo = makeLoftSurface(
    [
      [hornStartX, hornTopY - 0.046 * S, 0],
      [hornStartX + L.hornLen * 0.32, hornTopY - 0.036 * S, 0],
      [hornStartX + L.hornLen * 0.68, hornTopY - 0.024 * S, 0],
      [hornStartX + L.hornLen * 0.94, hornTopY - 0.017 * S, 0],
      [hornStartX + L.hornLen, hornTopY - 0.016 * S, 0]
    ],
    [
      { t: 0.00, profile: 'circle', scaleX: 0.052 * S, scaleY: 0.056 * S },
      { t: 0.32, profile: 'circle', scaleX: 0.041 * S, scaleY: 0.044 * S },
      { t: 0.68, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.028 * S },
      { t: 0.94, profile: 'circle', scaleX: 0.013 * S, scaleY: 0.014 * S },
      { t: 1.00, profile: 'circle', scaleX: 0.007 * S, scaleY: 0.007 * S }
    ],
    { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const hornMesh = markNamedPart(makeMesh('anvil_conical_horn', hornGeo, matSteelFace));
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Square Hardy Hole Collar & Cavity on Heel
  const hardyRimGeo = makeRecessedPanel(0.056 * S, 0.014 * S, 0.056 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const hardyRim = markNamedPart(makeMesh('anvil_hardy_hole_rim', hardyRimGeo, matIron));
  hardyRim.position.set(L.hardyX, L.faceTopY + 0.001 * S, 0);
  animGroup.add(hardyRim);
  hardyRimGeo.dispose();

  const hardyCoreGeo = makeRoundedBox(0.030 * S, 0.008 * S, 0.030 * S, 0.002 * S, 1, 2.4);
  const hardyCore = makeMesh('anvil_hardy_hole_cavity', hardyCoreGeo, matCavity);
  hardyCore.position.set(L.hardyX, L.faceTopY + 0.002 * S, 0);
  animGroup.add(hardyCore);
  hardyCoreGeo.dispose();

  // Round Pritchel Hole Collar & Cavity on Heel Tip
  const pritchelGeo = makeLatheProfile([
    [0, 0],
    [L.rPritchel, 0],
    [L.rPritchel, 0.009 * S],
    [L.rPritchel * 0.56, 0.009 * S],
    [L.rPritchel * 0.56, 0.002 * S],
    [0, 0.002 * S]
  ], 14, null, 35);
  const pritchelRim = markNamedPart(makeMesh('anvil_pritchel_hole', pritchelGeo, matCavity));
  pritchelRim.position.set(L.pritchelX, L.faceTopY - 0.001 * S, 0);
  animGroup.add(pritchelRim);
  pritchelGeo.dispose();

  // Maker's Foundry Plaque & Surface Decal on Front Chest (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.064 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('anvil_foundry_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.faceTopY - L.faceThick - 0.048 * S, L.faceD * 0.45 + 0.005 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_anvil_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B14C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1894 • 150 LB', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#C99642';
    ctx2d.fillText('FORGED STEEL', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('anvil_foundry_mark_decal', plaqueMesh, matPlaqueDecal, [0.128 * S, 0.050 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Removable Cutoff Hardy Tool & Glowing Forging Billet (Structure Toggle)
  if (hasHardyTool) {
    const hardyPivot = markNamedPart(mountPivotAtLocal('hardy_tool_pivot', animGroup, [L.hardyX, L.faceTopY, 0], {
      role: 'hardy_tool_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['y'],
      limitsMeters: { y: [0, 0.14 * S] }
    }));

    const shankGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.026 * S, 0.003 * S, 1, 2.5);
    const shankMesh = makeMesh('hardy_square_shank', shankGeo, matIron);
    shankMesh.position.set(0, -0.006 * S, 0);
    hardyPivot.add(shankMesh);
    shankGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.5));
    const collarMesh = markNamedPart(makeMesh('hardy_tool_collar', collarGeo, matIron));
    collarMesh.position.set(0, 0.014 * S, 0);
    hardyPivot.add(collarMesh);
    collarGeo.dispose();

    const wedgePts = [
      [-0.024 * S, 0],
      [0.024 * S, 0],
      [0.018 * S, 0.048 * S],
      [0.004 * S, 0.098 * S],
      [-0.004 * S, 0.098 * S],
      [-0.018 * S, 0.048 * S]
    ];
    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.068 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    }));
    const wedgeMesh = markNamedPart(makeMesh('hardy_cutoff_blade', wedgeGeo, matSteelFace));
    wedgeMesh.position.set(0, 0.020 * S, 0);
    hardyPivot.add(wedgeMesh);
    wedgeGeo.dispose();

    // Heated iron billet resting across the anvil face
    const billetGroup = K.makeGroup('heated_billet_group');
    billetGroup.position.set(0.045 * S, L.faceTopY + 0.014 * S, 0.008 * S);
    billetGroup.rotation.y = 0.24;
    animGroup.add(billetGroup);

    const billetColdGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.024 * S, 0.034 * S, 0.005 * S, 1, 2.5));
    const billetCold = markNamedPart(makeMesh('forging_billet_cold', billetColdGeo, matIron));
    billetCold.position.set(-0.048 * S, 0, 0);
    billetGroup.add(billetCold);
    billetColdGeo.dispose();

    const billetHotGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.4);
    const billetHot = markNamedPart(makeMesh('forging_billet_hot_tip', billetHotGeo, matEmber));
    billetHot.position.set(0.072 * S, 0, 0);
    billetGroup.add(billetHot);
    billetHotGeo.dispose();
  }

  // 4. Side Iron Tool Loops, Cross-Peen Hammer & Blacksmith Tongs (Structure Toggle)
  if (hasSideTools) {
    // Front-left hammer holster loop on oak stump
    const hAngle = Math.PI * 0.72;
    const hLoopR = L.rStumpTop * 1.03;
    const hX = Math.cos(hAngle) * (hLoopR + 0.032 * S);
    const hZ = Math.sin(hAngle) * (hLoopR + 0.032 * S);
    const hY = L.stumpH * 0.80;

    const hLoopPts = [
      [Math.cos(hAngle - 0.14) * (hLoopR - 0.012 * S), hY, Math.sin(hAngle - 0.14) * (hLoopR - 0.012 * S)],
      [Math.cos(hAngle - 0.10) * (hLoopR + 0.056 * S), hY, Math.sin(hAngle - 0.10) * (hLoopR + 0.056 * S)],
      [Math.cos(hAngle + 0.10) * (hLoopR + 0.056 * S), hY, Math.sin(hAngle + 0.10) * (hLoopR + 0.056 * S)],
      [Math.cos(hAngle + 0.14) * (hLoopR - 0.012 * S), hY, Math.sin(hAngle + 0.14) * (hLoopR - 0.012 * S)]
    ];
    const hLoopGeo = makeTaperedTube(hLoopPts, 0.012 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
    const hLoop = markNamedPart(makeMesh('stump_hammer_loop', hLoopGeo, matIron));
    animGroup.add(hLoop);
    hLoopGeo.dispose();

    const hammerGroup = K.makeGroup('blacksmith_hammer_group');
    hammerGroup.position.set(hX, hY, hZ);
    hammerGroup.rotation.set(0.06, -hAngle + Math.PI * 0.5, -0.05);
    animGroup.add(hammerGroup);

    const handleGeo = makeTaperedTube(
      [[0, -0.28 * S, 0], [0, -0.14 * S, 0], [0, 0.04 * S, 0], [0, 0.09 * S, 0]],
      [0.016 * S, 0.013 * S, 0.015 * S, 0.014 * S],
      10, 8, { profile: 'round', aspect: 1.25, normalHint: [0, 0, 1] }
    );
    const handleMesh = markNamedPart(makeMesh('hammer_hickory_handle', handleGeo, matLeather));
    hammerGroup.add(handleMesh);
    handleGeo.dispose();

    const headPts = [
      [-0.068 * S, -0.022 * S],
      [0.048 * S, -0.024 * S],
      [0.066 * S, -0.008 * S],
      [0.066 * S, 0.008 * S],
      [0.048 * S, 0.024 * S],
      [-0.068 * S, 0.022 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.044 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const headMesh = markNamedPart(makeMesh('hammer_cross_peen_head', headGeo, matSteelFace));
    headMesh.position.set(0, 0.062 * S, 0);
    hammerGroup.add(headMesh);
    headGeo.dispose();

    const collarRingGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    const collarRing = makeMesh('hammer_brass_collar', collarRingGeo, matBrass);
    collarRing.position.set(0, 0.032 * S, 0);
    hammerGroup.add(collarRing);
    collarRingGeo.dispose();

    // Rear-right tongs loop + forged blacksmith tongs (back_34 focal detail)
    const tAngle = -Math.PI * 0.28;
    const tX = Math.cos(tAngle) * (hLoopR + 0.032 * S);
    const tZ = Math.sin(tAngle) * (hLoopR + 0.032 * S);

    const tLoopPts = [
      [Math.cos(tAngle - 0.14) * (hLoopR - 0.012 * S), hY, Math.sin(tAngle - 0.14) * (hLoopR - 0.012 * S)],
      [Math.cos(tAngle - 0.10) * (hLoopR + 0.056 * S), hY, Math.sin(tAngle - 0.10) * (hLoopR + 0.056 * S)],
      [Math.cos(tAngle + 0.10) * (hLoopR + 0.056 * S), hY, Math.sin(tAngle + 0.10) * (hLoopR + 0.056 * S)],
      [Math.cos(tAngle + 0.14) * (hLoopR - 0.012 * S), hY, Math.sin(tAngle + 0.14) * (hLoopR - 0.012 * S)]
    ];
    const tLoopGeo = makeTaperedTube(tLoopPts, 0.012 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
    const tLoop = markNamedPart(makeMesh('stump_tongs_loop', tLoopGeo, matIron));
    animGroup.add(tLoop);
    tLoopGeo.dispose();

    const tongsGroup = K.makeGroup('blacksmith_tongs_group');
    tongsGroup.position.set(tX, hY, tZ);
    tongsGroup.rotation.set(-0.05, -tAngle + Math.PI * 0.5, 0.04);
    animGroup.add(tongsGroup);

    for (const sgn of [-1, 1]) {
      makeStrutBetween(`tongs_rein_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.018 * S, -0.26 * S, 0], [0, 0.015 * S, sgn * 0.006 * S], [0.007 * S, 0.009 * S], matIron, {
        embed: 0.006 * S, radialSeg: 8, parent: tongsGroup
      });
      makeStrutBetween(`tongs_jaw_${sgn > 0 ? 'l' : 'r'}`, [0, 0.015 * S, sgn * 0.006 * S], [sgn * 0.014 * S, 0.088 * S, 0], [0.010 * S, 0.008 * S], matSteelFace, {
        embed: 0.006 * S, radialSeg: 8, parent: tongsGroup
      });
    }
    const tongsPinGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const tongsPin = markNamedPart(makeMesh('tongs_pivot_rivet', tongsPinGeo, matBrass));
    tongsPin.position.set(0, 0.015 * S, 0);
    tongsGroup.add(tongsPin);
    tongsPinGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.faceTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [L.hardyX, L.faceTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.rStumpTop * 0.72, L.stumpH * 0.80, L.rStumpTop * 0.84], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });

  addAutoCollider(stumpMesh, {
    name: 'col_anvil_stump',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([footMesh, waistMesh, steelFaceMesh, hornMesh, heelMesh], {
    name: 'col_anvil_head',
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