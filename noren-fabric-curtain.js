// Asset: noren_fabric_curtain | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Japanese split-panel noren storefront curtain on segmented bamboo rod & cedar lintel
// Features: Parametric 2-5 articulated cloth panels with kamon crest decals, breeze sway pivots, optional chochin lantern

export const meta = {
  id: 'noren_fabric_curtain',
  name: 'Noren Fabric Curtain',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.90,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'interactive_curtain', 'shop_signage', 'customizable_colorway'],
  sceneTags: ['japan', 'noren', 'curtain', 'signage', 'shopfront', 'izakaya', 'lantern', 'fabric'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cedar lintel eave for placing small shop charms or lamps',
    interior_socket: 'Center doorway passage beneath the bamboo rod for status or entrance VFX',
    slot_1: 'Left lintel hanging hook for paper talismans or small storefront bells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_izakaya',
      options: ['indigo_izakaya', 'crimson_ramen', 'matcha_teahouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 0.96,
      max: 1.76,
      step: 0.08
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    breezeSway: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Indigo Izakaya Noren',
      values: { colorway: 'indigo_izakaya', accentColor: '', curtainWidth: 1.36, panelCount: 3, hasLantern: true, breezeSway: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Matcha Noren',
      values: { colorway: 'matcha_teahouse', accentColor: '', curtainWidth: 0.96, panelCount: 2, hasLantern: false, breezeSway: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ramen Shop Noren',
      values: { colorway: 'crimson_ramen', accentColor: '', curtainWidth: 1.76, panelCount: 5, hasLantern: true, breezeSway: 0.35, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Alley Noren',
      values: { colorway: 'indigo_izakaya', accentColor: '#FF9E2C', curtainWidth: 1.44, panelCount: 4, hasLantern: true, breezeSway: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Breezy 4-Panel Noren',
      values: { colorway: 'crimson_ramen', accentColor: '#F2C14E', curtainWidth: 1.28, panelCount: 4, hasLantern: false, breezeSway: 0.75, nightMode: false }
    }
  },
  relatedAssets: [
    'chochin_paper_lantern',
    'wooden_shop_signboard',
    'maneki_neko_figurine',
    'bamboo_doorway_windchime'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_izakaya', 'crimson_ramen', 'matcha_teahouse'], 'indigo_izakaya');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curtainWidth = clamp(options.curtainWidth, 0.96, 1.76, 1.36);
  const panelCount = clampInt(options.panelCount, 2, 5, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const breezeSway = clamp(options.breezeSway, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, curtainWidth, panelCount, hasLantern, breezeSway, nightMode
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
    indigo_izakaya: {
      fabric: '#233B5D',
      trim: '#182A44',
      wood: '#7C5130',
      darkWood: '#52341D',
      bamboo: '#C9A96A',
      iron: '#343A42',
      brass: '#D4A24C',
      paper: '#FFF1D6',
      glow: '#FF9E2C',
      crestInk: '#F7EFE0',
      seal: '#C93B4B'
    },
    crimson_ramen: {
      fabric: '#9E2A35',
      trim: '#6E1B23',
      wood: '#6B4226',
      darkWood: '#452A17',
      bamboo: '#C29D5B',
      iron: '#2F343C',
      brass: '#E2B44F',
      paper: '#FFEBD0',
      glow: '#FF7B29',
      crestInk: '#FFF6E5',
      seal: '#22262E'
    },
    matcha_teahouse: {
      fabric: '#3D6347',
      trim: '#2B4732',
      wood: '#946840',
      darkWood: '#634326',
      bamboo: '#D4B97B',
      iron: '#3B4148',
      brass: '#D4A24C',
      paper: '#FFF7E6',
      glow: '#FFB84D',
      crestInk: '#F7F1E1',
      seal: '#B83939'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_izakaya;
  const glowHex = resolveHex(accentColor, pal.glow);
  const brassHex = resolveHex(accentColor, pal.brass);

  const lintelW = curtainWidth + 0.24;
  const lintelH = 0.11;
  const lintelD = 0.074;
  const lintelY = 0.96;
  const lintelTopY = lintelY + lintelH * 0.5 + 0.022;
  const rodY = 0.915;
  const rodZ = 0.165;
  const rodLen = curtainWidth + 0.22;
  const rRod = 0.018;
  const panelGap = 0.030;
  const panelW = (curtainWidth - panelGap * (panelCount - 1)) / panelCount;
  const panelH = 0.72;
  const panelThick = 0.014;
  const bracketX = curtainWidth * 0.5 + 0.045;
  const lanternX = lintelW * 0.5 + 0.075;
  const lanternHookY = rodY + 0.035;
  const lanternZ = rodZ + 0.035;
  const rLantern = 0.102;
  const lanternH = 0.30;
  const tagX = -lintelW * 0.5 + 0.055;

  const L = strictLayout({
    curtainWidth,
    panelCount,
    lintelW,
    lintelH,
    lintelD,
    lintelY,
    lintelTopY,
    rodY,
    rodZ,
    rodLen,
    rRod,
    panelGap,
    panelW,
    panelH,
    panelThick,
    bracketX,
    lanternX,
    lanternHookY,
    lanternZ,
    rLantern,
    lanternH,
    tagX
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matFabric = makeMat('mat_noren_fabric', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold',
    weathering: weatherMode
  });
  const matFabricTrim = makeMat('mat_noren_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'cloth_fold',
    weathering: weatherMode
  });
  const matWood = makeMat('mat_noren_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: weatherMode
  });
  const matDarkWood = makeMat('mat_noren_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'wood',
    weathering: weatherMode
  });
  const matBamboo = makeMat('mat_noren_bamboo', 'wood_natural', {
    color: pal.bamboo,
    roughness: 0.56,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'none'
  });
  const matIron = makeMat('mat_noren_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: weatherMode
  });
  const matBrass = makeMat('mat_noren_brass', 'metal_hardware', {
    color: brassHex,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLanternPaper = makeMat('mat_noren_lantern_paper', 'emissive_core', {
    color: pal.paper,
    roughness: 0.62,
    metalness: 0.0,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSealAccent = makeMat('mat_noren_seal', 'cloth_accent', {
    color: pal.seal,
    roughness: 0.78,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_izakaya;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.brass);
    if (matByName.mat_noren_fabric) matByName.mat_noren_fabric.color.set(p.fabric);
    if (matByName.mat_noren_trim) matByName.mat_noren_trim.color.set(p.trim);
    if (matByName.mat_noren_wood) matByName.mat_noren_wood.color.set(p.wood);
    if (matByName.mat_noren_dark_wood) matByName.mat_noren_dark_wood.color.set(p.darkWood);
    if (matByName.mat_noren_bamboo) matByName.mat_noren_bamboo.color.set(p.bamboo);
    if (matByName.mat_noren_iron) matByName.mat_noren_iron.color.set(p.iron);
    if (matByName.mat_noren_brass) matByName.mat_noren_brass.color.set(bHex);
    if (matByName.mat_noren_seal) matByName.mat_noren_seal.color.set(p.seal);
    if (matByName.mat_noren_lantern_paper) {
      matByName.mat_noren_lantern_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_noren_lantern_paper, gHex, 0.12);
      setNightEmissive(matByName.mat_noren_lantern_paper, gHex, 1.45);
    }
  });

  // 1. Cedar lintel mounting beam, rain eave cap, end caps & hardware studs
  const lintelGeo = makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.012, 2, smoothVal);
  const lintelBeam = markNamedPart(makeMesh('lintel_beam', lintelGeo, matWood));
  lintelBeam.position.set(0, L.lintelY, L.lintelD * 0.5);
  animGroup.add(lintelBeam);
  lintelGeo.dispose();

  const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW + 0.044, 0.026, L.lintelD + 0.046, 0.008, 2, 2.5));
  const eaveCap = markNamedPart(makeMesh('lintel_eave_cap', eaveGeo, matDarkWood));
  eaveCap.position.set(0, L.lintelY + L.lintelH * 0.5 + 0.009, (L.lintelD + 0.046) * 0.5);
  animGroup.add(eaveCap);
  eaveGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.lintelH + 0.012, L.lintelD + 0.012, 0.007, 1, 2.8));
  const studGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.lintelH + 0.014, L.lintelD + 0.016, 0.006, 1, 2.8));

  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const cap = makeMesh(`lintel_cap_${sTag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.lintelW * 0.5 - 0.008), L.lintelY, L.lintelD * 0.5);
    animGroup.add(cap);

    const strap = makeMesh(`lintel_strap_${sTag}`, strapGeo, matIron);
    strap.position.set(sx * (L.lintelW * 0.24), L.lintelY, L.lintelD * 0.5);
    animGroup.add(strap);

    const studFront = makeMesh(`lintel_stud_f_${sTag}`, studGeo, matBrass);
    studFront.position.set(sx * (L.lintelW * 0.24), L.lintelY, L.lintelD + 0.010);
    animGroup.add(studFront);

    const studOuter = makeMesh(`lintel_stud_end_${sTag}`, studGeo, matBrass);
    studOuter.position.set(sx * (L.lintelW * 0.5 - 0.010), L.lintelY, L.lintelD + 0.008);
    animGroup.add(studOuter);
  }
  endCapGeo.dispose();
  studGeo.dispose();
  strapGeo.dispose();

  // 2. Sculpted wooden corbel brackets cradling the bamboo rod
  const bracketPts = [
    [-0.018, 0.042],
    [L.rodZ - L.lintelD + 0.034, 0.032],
    [L.rodZ - L.lintelD + 0.036, -0.022],
    [L.rodZ - L.lintelD - 0.018, -0.048],
    [0.012, -0.068],
    [-0.018, -0.068]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.032, 0.005, {
    axis: 'x',
    cornerRadius: 0.007,
    bevelSegments: 2
  }));
  const cradleRingGeo = new THREE.TorusGeometry(L.rRod + 0.008, 0.006, 8, 14);
  for (const [bTag, sx] of [['l', -1], ['r', 1]]) {
    const br = markNamedPart(makeMesh(`rod_bracket_${bTag}`, bracketGeo, matDarkWood));
    br.position.set(sx * L.bracketX, L.rodY + 0.018, L.lintelD);
    animGroup.add(br);

    const cradle = makeMesh(`rod_cradle_ring_${bTag}`, cradleRingGeo, matIron);
    cradle.rotation.y = Math.PI * 0.5;
    cradle.position.set(sx * L.bracketX, L.rodY, L.rodZ);
    animGroup.add(cradle);
  }
  bracketGeo.dispose();
  cradleRingGeo.dispose();

  // 3. Segmented bamboo curtain rod with raised knuckles & iron end ferrules
  const halfRod = L.rodLen * 0.5;
  const nodeSteps = 6;
  const rodPts = [[0, -halfRod], [L.rRod, -halfRod]];
  for (let n = 1; n < nodeSteps; n++) {
    const ny = -halfRod + (L.rodLen * n) / nodeSteps;
    rodPts.push([L.rRod * 0.96, ny - 0.014]);
    rodPts.push([L.rRod * 1.24, ny - 0.004]);
    rodPts.push([L.rRod * 1.24, ny + 0.004]);
    rodPts.push([L.rRod * 0.96, ny + 0.014]);
  }
  rodPts.push([L.rRod, halfRod], [0, halfRod]);
  const bambooGeo = makeLatheProfile(rodPts, 14, null, 28);
  const bambooRod = markNamedPart(makeMesh('bamboo_rod', bambooGeo, matBamboo));
  bambooRod.rotation.z = -Math.PI * 0.5;
  bambooRod.position.set(0, L.rodY, L.rodZ);
  animGroup.add(bambooRod);
  bambooGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.022],
    [L.rRod * 1.15, -0.022],
    [L.rRod * 1.22, 0.004],
    [L.rRod * 1.05, 0.018],
    [L.rRod * 0.55, 0.026],
    [0, 0.028]
  ], 12, null, 24);
  for (const [cTag, sx] of [['l', -1], ['r', 1]]) {
    const cap = makeMesh(`rod_cap_${cTag}`, ferruleGeo, matIron);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfRod + 0.004), L.rodY, L.rodZ);
    animGroup.add(cap);
  }
  ferruleGeo.dispose();

  // 4. Shared crest decal texture (Japanese kamon + hanko seal drawn with crisp vector paths)
  const matCrestDecal = makeCanvasDecal('mat_noren_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.44;
    const rOuter = w * 0.34;
    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized 3-petal wave / mountain kamon emblem inside the ring
    ctx2d.fillStyle = pal.crestInk;
    for (let k = 0; k < 3; k++) {
      const ang = -Math.PI * 0.5 + (k * Math.PI * 2) / 3;
      const px = cx + Math.cos(ang) * rOuter * 0.34;
      const py = cy + Math.sin(ang) * rOuter * 0.34;
      ctx2d.beginPath();
      ctx2d.arc(px, py, rOuter * 0.22, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.fabric;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    // Lower decorative horizontal bars + red hanko seal stamp
    ctx2d.fillStyle = pal.crestInk;
    ctx2d.fillRect(w * 0.24, h * 0.82, w * 0.52, 6);
    ctx2d.fillRect(w * 0.30, h * 0.87, w * 0.40, 4);

    ctx2d.fillStyle = pal.seal;
    ctx2d.fillRect(w * 0.72, h * 0.68, 28, 28);
    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.72 + 4, h * 0.68 + 4, 20, 20);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, alphaTest: 0.35 });

  // 5. Split fabric panels with zeroed hinge pivots, chichi rod-loops & hem trim
  const loopPts = [
    [0, L.rRod + 0.007, 0],
    [0, L.rRod * 0.4, L.rRod + 0.008],
    [0, -L.rRod - 0.006, L.rRod * 0.78],
    [0, -L.rRod - 0.032, 0.005],
    [0, -L.rRod - 0.032, -0.005],
    [0, -L.rRod - 0.006, -L.rRod * 0.78],
    [0, L.rRod * 0.4, -(L.rRod + 0.008)]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0085, 16, 6, {
    closed: true,
    profile: 'strap',
    aspect: 1.9,
    normalHint: [1, 0, 0]
  });

  const panelSheetGeo = makeSubdividedSheet(L.panelW, L.panelH, L.panelThick, {
    segX: 8,
    segY: 12,
    topWidthRatio: 0.98,
    bottomWidthRatio: 1.03,
    curveZ: 0.018 + breezeSway * 0.028,
    slopeZ: 0.012,
    pleatAmp: 0.009,
    pleatCount: 2,
    centered: false
  });
  const hemGeo = makeRoundedBox(L.panelW * 1.02, 0.028, L.panelThick + 0.009, 0.005, 1, 2.4);

  for (let i = 0; i < L.panelCount; i++) {
    const px = -L.curtainWidth * 0.5 + L.panelW * 0.5 + i * (L.panelW + L.panelGap);
    let pivotName = `curtain_mid_${i}_pivot`;
    if (i === 0) pivotName = 'door_l_pivot';
    else if (i === L.panelCount - 1) pivotName = 'door_r_pivot';

    const panelPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [px, L.rodY, L.rodZ], {
      role: 'curtain_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 25] },
      defaultOpenRatio: breezeSway
    }));

    // Subtle organic wave phase across panels when breezeSway > 0
    const phaseBias = 0.84 + 0.28 * Math.sin(i * 1.45 + 0.5);
    const swayRad = -breezeSway * 0.62 * phaseBias;
    const microRoll = (rand() - 0.5) * 0.03 * (0.4 + breezeSway);
    const panelOffset = makeOffsetGroup(panelPivot, `${pivotName}_offset`, { rot: [swayRad, 0, microRoll] });

    const sheetMesh = markNamedPart(makeMesh(`noren_panel_${i + 1}`, panelSheetGeo, matFabric));
    sheetMesh.position.set(0, -(L.rRod + 0.014), 0);
    panelOffset.add(sheetMesh);

    const hemMesh = makeMesh(`noren_hem_${i + 1}`, hemGeo, matFabricTrim);
    hemMesh.position.set(0, -(L.rRod + 0.014 + L.panelH - 0.014), 0.012);
    panelOffset.add(hemMesh);

    const loopOffsetX = Math.min(L.panelW * 0.30, 0.11);
    for (const [lTag, lsx] of [['a', -1], ['b', 1]]) {
      const lp = makeMesh(`noren_loop_${i + 1}_${lTag}`, loopGeo, matFabricTrim);
      lp.position.set(lsx * loopOffsetX, 0, 0);
      panelOffset.add(lp);
    }

    const decalSize = Math.min(L.panelW * 0.76, 0.28);
    mountSurfaceDecal(`noren_crest_${i + 1}`, sheetMesh, matCrestDecal, [decalSize, decalSize], {
      face: '+z',
      surfaceOffset: 0.006,
      conformToSurface: 'auto',
      offsetUV: [0, 0.03],
      parent: panelOffset
    });
  }
  loopGeo.dispose();
  panelSheetGeo.dispose();
  hemGeo.dispose();

  // 6. Left-side wooden shop nameplate tag (subtle balancing detail)
  const tagCord = makeStrutBetween(
    'shop_tag_cord',
    [L.tagX, L.lintelY - L.lintelH * 0.42, L.lintelD * 0.72],
    [L.tagX, L.lintelY - L.lintelH * 0.42 - 0.055, L.lintelD * 0.72],
    0.0045,
    matIron,
    { embed: 0.008, parent: animGroup }
  );
  void tagCord;

  const woodTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.155, 0.016, 0.005, 1, 2.6));
  const woodTag = markNamedPart(makeMesh('wooden_shop_tag', woodTagGeo, matDarkWood));
  woodTag.position.set(L.tagX, L.lintelY - L.lintelH * 0.42 - 0.128, L.lintelD * 0.72);
  woodTag.rotation.z = (rand() - 0.5) * 0.06;
  animGroup.add(woodTag);
  woodTagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_shop_tag_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.crestInk;
    ctx2d.fillRect(w * 0.44, h * 0.20, w * 0.12, h * 0.44);
    ctx2d.fillRect(w * 0.28, h * 0.34, w * 0.44, h * 0.06);
    ctx2d.fillStyle = pal.seal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.78, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 256, roughness: 0.70, metalness: 0.05, alphaTest: 0.35 });
  mountSurfaceDecal('shop_tag_face', woodTag, matTagDecal, [0.054, 0.132], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Optional side hanging chochin paper lantern (macro asymmetry + night glow)
  if (hasLantern) {
    const roseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.072, 0.018, 0.006, 1, 2.8));
    const lanternRose = makeMesh('lantern_wall_rose', roseGeo, matIron);
    lanternRose.position.set(L.lintelW * 0.5 - 0.032, L.lintelY - 0.005, L.lintelD + 0.006);
    animGroup.add(lanternRose);
    roseGeo.dispose();

    const armPts = [
      [L.lintelW * 0.5 - 0.032, L.lintelY - 0.005, L.lintelD + 0.004],
      [L.lintelW * 0.5 + 0.030, L.lintelY + 0.025, L.lintelD + 0.065],
      [L.lanternX, L.lanternHookY + 0.028, L.lanternZ],
      [L.lanternX, L.lanternHookY - 0.004, L.lanternZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.009, 0.008, 0.007, 0.006], 18, 8, { profile: 'round' });
    const lanternArm = markNamedPart(makeMesh('lantern_iron_arm', armGeo, matIron));
    animGroup.add(lanternArm);
    armGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, L.lanternZ], {
      role: 'hanging_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', {
      rot: [-breezeSway * 0.22, 0, breezeSway * 0.10]
    });

    const bailGeo = new THREE.TorusGeometry(0.016, 0.0045, 8, 12);
    const bail = makeMesh('lantern_bail', bailGeo, matBrass);
    bail.position.set(0, -0.016, 0);
    lanternOffset.add(bail);
    bailGeo.dispose();

    // Ribbed chochin paper body (watertight lathe profile)
    const bodyTopY = -0.042;
    const bodyBotY = bodyTopY - L.lanternH;
    const ribPts = [[0, bodyBotY]];
    const ribSegs = 20;
    for (let s = 0; s <= ribSegs; s++) {
      const t = s / ribSegs;
      const y = bodyBotY + t * L.lanternH;
      const baseR = L.rLantern * (0.56 + 0.44 * Math.sin(t * Math.PI));
      const ribWave = 1.0 + 0.045 * Math.sin(t * Math.PI * 10);
      ribPts.push([baseR * ribWave, y]);
    }
    ribPts.push([0, bodyTopY]);
    const lanternBodyGeo = makeLatheProfile(ribPts, 18, null, 24);
    const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanternBodyGeo, matLanternPaper));
    lanternOffset.add(lanternBody);
    lanternBodyGeo.dispose();

    const capRimGeo = makeLatheProfile([
      [0, -0.014],
      [L.rLantern * 0.62, -0.014],
      [L.rLantern * 0.66, 0.0],
      [L.rLantern * 0.58, 0.014],
      [0, 0.014]
    ], 14, null, 24);
    const capTop = makeMesh('lantern_cap_top', capRimGeo, matDarkWood);
    capTop.position.set(0, bodyTopY + 0.004, 0);
    lanternOffset.add(capTop);

    const capBot = makeMesh('lantern_cap_bot', capRimGeo, matDarkWood);
    capBot.position.set(0, bodyBotY - 0.004, 0);
    lanternOffset.add(capBot);
    capRimGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.088],
      [0.018, -0.082],
      [0.012, -0.025],
      [0.016, -0.012],
      [0.006, 0.0],
      [0, 0.0]
    ], 10, null, 24);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matSealAccent);
    tassel.position.set(0, bodyBotY - 0.012, 0);
    lanternOffset.add(tassel);
    tasselGeo.dispose();
  }

  // 8. Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.lintelTopY, L.lintelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rodY - L.panelH * 0.5, L.rodZ + 0.04], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.tagX, L.lintelY - L.lintelH * 0.5, L.lintelD + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(lintelBeam, {
    name: 'col_noren_lintel',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(animGroup, {
    name: 'col_noren_curtain',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}