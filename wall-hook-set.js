// Asset: wall_hook_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan wall-mounted double-prong hook rack with optional display shelf, French cleat hardware, and asymmetric hanging accents.

export const meta = {
  id: 'wall_hook_set',
  name: 'Stylized Wall Hook Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hanging_storage', 'tool_rack', 'customizable_colorway'],
  sceneTags: ['hook', 'rack', 'wall', 'storage', 'workshop', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Hook 1 hanging cradle for keys, tools, lanterns, or bags',
    slot_2: 'Hook 2 hanging cradle for keys, tools, lanterns, or bags',
    slot_3: 'Hook 3 hanging cradle for keys, tools, lanterns, or bags',
    top_stack: 'Top shelf or crown ledge center for small jars, tins, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak_brass',
      options: ['warm_oak_brass', 'forged_slate_iron', 'atelier_cream_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.08,
      step: 0.04
    },
    hookCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasTopShelf: {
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
      label: 'Warm Oak & Brass Rack',
      values: { colorway: 'warm_oak_brass', accentColor: '', rackWidth: 0.78, hookCount: 4, hasTopShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Hook Rail',
      values: { colorway: 'forged_slate_iron', accentColor: '', rackWidth: 0.56, hookCount: 3, hasTopShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6-Hook Atelier Rack',
      values: { colorway: 'atelier_cream_copper', accentColor: '', rackWidth: 1.08, hookCount: 6, hasTopShelf: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Workshop Rack',
      values: { colorway: 'forged_slate_iron', accentColor: '#FF9E2C', rackWidth: 0.84, hookCount: 5, hasTopShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Slimline 5-Hook Bar',
      values: { colorway: 'atelier_cream_copper', accentColor: '#00E5FF', rackWidth: 0.96, hookCount: 5, hasTopShelf: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'workshop_tool_pegboard',
    'brass_wall_lantern',
    'wooden_entry_bench',
    'leather_tool_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak_brass', 'forged_slate_iron', 'atelier_cream_copper'], 'warm_oak_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.56, 1.08, 0.78);
  const hookCount = clampInt(options.hookCount, 3, 6, 4);
  const hasTopShelf = options.hasTopShelf !== undefined ? Boolean(options.hasTopShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hookCount, hasTopShelf, nightMode, scale: scaleVal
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
    warm_oak_brass:       { wood: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', metal: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
    forged_slate_iron:    { wood: '#525964', trim: '#383E47', iron: '#2C313A', metal: '#B8C4D0', leather: '#4B3325', glow: '#00E5FF' },
    atelier_cream_copper: { wood: '#D9C3A3', trim: '#8C623D', iron: '#4A443F', metal: '#C87D55', leather: '#6E3F24', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = rackWidth * S;
  const boardH = 0.165 * S;
  const boardD = 0.032 * S;
  const cleatD = 0.014 * S;
  const boardCenterZ = cleatD + boardD * 0.5 - 0.004 * S;
  const boardFrontZ = boardCenterZ + boardD * 0.5;
  const recessDepth = 0.008 * S;
  const recessFaceZ = boardFrontZ - recessDepth;
  const shelfThick = 0.024 * S;
  const shelfD = 0.138 * S;
  const shelfY = boardH * 0.5 + shelfThick * 0.5 - 0.006 * S;
  const shelfCenterZ = cleatD - 0.002 * S + shelfD * 0.5;
  const hookRowY = -0.014 * S;
  const rRivet = 0.0065 * S;
  const rFinial = 0.0105 * S;
  const rKeyRing = 0.015 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, cleatD, boardCenterZ, boardFrontZ,
    recessDepth, recessFaceZ, shelfThick, shelfD, shelfY, shelfCenterZ,
    hookRowY, rRivet, rFinial, rKeyRing, hookCount, hasTopShelf
  });

  const matWood = makeMat('mat_hook_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hook_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_hook_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matMetal = makeMat('mat_hook_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_hook_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGlow = makeMat('mat_hook_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hook_wood) matByName.mat_hook_wood.color.set(p.wood);
    if (matByName.mat_hook_trim) matByName.mat_hook_trim.color.set(p.trim);
    if (matByName.mat_hook_iron) matByName.mat_hook_iron.color.set(p.iron);
    if (matByName.mat_hook_metal) matByName.mat_hook_metal.color.set(p.metal);
    if (matByName.mat_hook_leather) matByName.mat_hook_leather.color.set(p.leather);
    if (matByName.mat_hook_glow) {
      matByName.mat_hook_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hook_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_hook_glow, gHex, 1.35);
    }
  });

  // Primary: Recessed wood backboard
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.022 * S, L.recessDepth, 0.008 * S, { face: '+z' });
  const boardMesh = markNamedPart(makeMesh('hook_backboard', boardGeo, matWood));
  boardMesh.position.set(0, 0, L.boardCenterZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Back-3/4 detail: Upper & lower French cleats + keyhole hanger plates
  const cleatGeo = makeRoundedBox(L.boardW - 0.06 * S, 0.026 * S, L.cleatD, 0.004 * S, 1, 2.4);
  for (const [tag, cy] of [['top', L.boardH * 0.28], ['bot', -L.boardH * 0.28]]) {
    const cleat = makeMesh(`hook_back_cleat_${tag}`, cleatGeo, matTrim);
    cleat.position.set(0, cy, L.cleatD * 0.5);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.006 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const kh = makeMesh(`hook_back_keyhole_${sx > 0 ? 'l' : 'r'}`, keyholeGeo, matIron);
    kh.position.set(sx * (L.boardW * 0.5 - 0.075 * S), L.boardH * 0.28, 0.003 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  // Side end-cap clamp brackets + domed rivets
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.boardH + 0.012 * S, L.boardD + 0.010 * S, 0.007 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`hook_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron));
    cap.position.set(sx * (L.boardW * 0.5 - 0.006 * S), 0, L.boardCenterZ + 0.002 * S);
    animGroup.add(cap);

    for (const sy of [-1, 1]) {
      const rv = makeMesh(`hook_endcap_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(sx * (L.boardW * 0.5 - 0.006 * S), sy * (L.boardH * 0.34), L.boardFrontZ + 0.007 * S);
      animGroup.add(rv);
    }
  }
  endCapGeo.dispose();

  // Top Shelf (structural toggle) OR Sculpted Crown Molding
  if (L.hasTopShelf) {
    const shelfGeo = makeRoundedBox(L.boardW + 0.036 * S, L.shelfThick, L.shelfD, 0.008 * S, 2, 2.35);
    const shelfMesh = markNamedPart(makeMesh('hook_top_shelf', shelfGeo, matTrim));
    shelfMesh.position.set(0, L.shelfY, L.shelfCenterZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    // Sculpted corbel support brackets tucked under outer shelf ends
    const corbelPts = [
      [0, 0],
      [L.shelfD - L.boardD - 0.012 * S, 0],
      [L.shelfD - L.boardD - 0.016 * S, -0.016 * S],
      [(L.shelfD - L.boardD) * 0.55, -0.038 * S],
      [0.018 * S, -0.068 * S],
      [0, -0.072 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.022 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const corbel = markNamedPart(makeMesh(`hook_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matIron));
      corbel.position.set(sx * (L.boardW * 0.5 - 0.036 * S), L.shelfY - L.shelfThick * 0.5 + 0.004 * S, L.boardFrontZ - 0.006 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Top gallery rail (top-down silhouette polish)
    const railH = 0.032 * S;
    const railZ = L.shelfCenterZ + L.shelfD * 0.5 - 0.016 * S;
    const railSpan = L.boardW - 0.04 * S;
    const railBarGeo = makeTaperedTube(
      [[-railSpan * 0.5, 0, 0], [railSpan * 0.5, 0, 0]],
      0.0055 * S, 8, 8, { profile: 'round' }
    );
    const railBar = markNamedPart(makeMesh('hook_shelf_rail', railBarGeo, matMetal));
    railBar.position.set(0, L.shelfY + L.shelfThick * 0.5 + railH, railZ);
    animGroup.add(railBar);
    railBarGeo.dispose();

    const postGeo = makeLatheProfile([
      [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.005 * S],
      [0.0052 * S, 0.009 * S], [0.0052 * S, railH],
      [0.0075 * S, railH + 0.004 * S], [0, railH + 0.009 * S]
    ], 10);
    for (const [pIdx, px] of [['l', -railSpan * 0.48], ['m', 0], ['r', railSpan * 0.48]]) {
      const post = makeMesh(`hook_shelf_post_${pIdx}`, postGeo, matMetal);
      post.position.set(px, L.shelfY + L.shelfThick * 0.5 - 0.004 * S, railZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    // Under-shelf recessed accent light strip (localized <= 10% emissive)
    const lightW = L.boardW * 0.58;
    const lightHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(lightW + 0.016 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    const lightHousing = makeMesh('hook_light_housing', lightHousingGeo, matIron);
    lightHousing.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.004 * S, L.shelfCenterZ + L.shelfD * 0.5 - 0.024 * S);
    animGroup.add(lightHousing);
    lightHousingGeo.dispose();

    const lightLensGeo = makeRoundedBox(lightW, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const lightLens = markNamedPart(makeMesh('hook_light_lens', lightLensGeo, matGlow, false));
    lightLens.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.009 * S, L.shelfCenterZ + L.shelfD * 0.5 - 0.024 * S);
    animGroup.add(lightLens);
    lightLensGeo.dispose();
  } else {
    const crownGeo = makeRoundedBox(L.boardW + 0.016 * S, 0.022 * S, L.boardD + 0.012 * S, 0.007 * S, 2, 2.35);
    const crownMesh = markNamedPart(makeMesh('hook_crown_trim', crownGeo, matTrim));
    crownMesh.position.set(0, L.boardH * 0.5 + 0.006 * S, L.boardCenterZ + 0.004 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();
  }

  // Center maker's brass nameplate + decal + compact status indicator jewel
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.032 * S, 0.009 * S, 0.003 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('hook_nameplate', plaqueGeo, matMetal));
  plaqueMesh.position.set(0, L.boardH * 0.34, L.recessFaceZ + 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hook_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`ATELIER NO.0${L.hookCount}`, w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('hook_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  if (!L.hasTopShelf) {
    const jewelGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const jewel = makeMesh('hook_status_jewel', jewelGeo, matGlow, false);
    jewel.position.set(0, L.boardH * 0.5 + 0.006 * S, L.boardFrontZ + 0.011 * S);
    animGroup.add(jewel);
    jewelGeo.dispose();
  }

  // Double-prong forged hook assemblies (hookCount = 3..6)
  const platePts = [
    [0, 0.044 * S],
    [0.022 * S, 0.026 * S],
    [0.024 * S, -0.022 * S],
    [0, -0.042 * S],
    [-0.024 * S, -0.022 * S],
    [-0.022 * S, 0.026 * S]
  ];
  const hookPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.011 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const collarGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.013 * S, 0.010 * S],
    [0.0095 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const upperProngGeo = makeTaperedTube([
    [0, 0.004 * S, -0.004 * S],
    [0, 0.006 * S, 0.026 * S],
    [0, 0.022 * S, 0.058 * S],
    [0, 0.056 * S, 0.080 * S],
    [0, 0.080 * S, 0.086 * S]
  ], [0.0078 * S, 0.0070 * S, 0.0062 * S, 0.0056 * S, 0.0050 * S], 14, 8, { profile: 'round' });
  const lowerProngGeo = makeTaperedTube([
    [0, -0.006 * S, -0.004 * S],
    [0, -0.016 * S, 0.016 * S],
    [0, -0.042 * S, 0.032 * S],
    [0, -0.046 * S, 0.050 * S],
    [0, -0.030 * S, 0.058 * S]
  ], [0.0072 * S, 0.0064 * S, 0.0056 * S, 0.0050 * S, 0.0046 * S], 14, 8, { profile: 'round' });
  const finialGeo = new THREE.SphereGeometry(L.rFinial, 10, 8);
  const smallFinialGeo = new THREE.SphereGeometry(L.rFinial * 0.78, 8, 6);

  const usableSpan = L.boardW - 0.165 * S;
  const hookXs = [];
  for (let i = 0; i < L.hookCount; i++) {
    const t = L.hookCount > 1 ? i / (L.hookCount - 1) : 0.5;
    const hx = -usableSpan * 0.5 + t * usableSpan;
    hookXs.push(hx);
    const idx = i + 1;

    const plate = markNamedPart(makeMesh(`hook_plate_${idx}`, hookPlateGeo, matIron));
    plate.position.set(hx, L.hookRowY, L.recessFaceZ + 0.002 * S);
    animGroup.add(plate);

    const rvTop = makeMesh(`hook_plate_rivet_t_${idx}`, rivetGeo, matMetal);
    rvTop.position.set(hx, L.hookRowY + 0.028 * S, L.recessFaceZ + 0.009 * S);
    animGroup.add(rvTop);

    const rvBot = makeMesh(`hook_plate_rivet_b_${idx}`, rivetGeo, matMetal);
    rvBot.position.set(hx, L.hookRowY - 0.027 * S, L.recessFaceZ + 0.009 * S);
    animGroup.add(rvBot);

    const collar = makeMesh(`hook_collar_${idx}`, collarGeo, matMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(hx, L.hookRowY, L.recessFaceZ + 0.004 * S);
    animGroup.add(collar);

    const upper = markNamedPart(makeMesh(`hook_upper_${idx}`, upperProngGeo, matIron));
    upper.position.set(hx, L.hookRowY, L.recessFaceZ + 0.006 * S);
    animGroup.add(upper);

    const upperTip = makeMesh(`hook_upper_finial_${idx}`, finialGeo, matMetal);
    upperTip.position.set(hx, L.hookRowY + 0.080 * S, L.recessFaceZ + 0.092 * S);
    animGroup.add(upperTip);

    const lower = makeMesh(`hook_lower_${idx}`, lowerProngGeo, matIron);
    lower.position.set(hx, L.hookRowY, L.recessFaceZ + 0.006 * S);
    animGroup.add(lower);

    const lowerTip = makeMesh(`hook_lower_finial_${idx}`, smallFinialGeo, matMetal);
    lowerTip.position.set(hx, L.hookRowY - 0.030 * S, L.recessFaceZ + 0.064 * S);
    animGroup.add(lowerTip);

    addSocket(`slot_${idx}`, animGroup, [hx, L.hookRowY - 0.044 * S, L.recessFaceZ + 0.048 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'tool']
    });
  }
  hookPlateGeo.dispose(); collarGeo.dispose(); upperProngGeo.dispose(); lowerProngGeo.dispose();
  finialGeo.dispose(); smallFinialGeo.dispose(); rivetGeo.dispose();

  // Macro asymmetry 1: Hanging brass key + leather fob on Hook 1
  const firstX = hookXs[0];
  const keyCradleY = L.hookRowY - 0.044 * S;
  const keyCradleZ = L.recessFaceZ + 0.046 * S;
  const keyRingGeo = new THREE.TorusGeometry(L.rKeyRing, 0.0032 * S, 8, 16);
  const keyRing = markNamedPart(makeMesh('hook_hanging_keyring', keyRingGeo, matMetal));
  keyRing.position.set(firstX, keyCradleY - L.rKeyRing * 0.72, keyCradleZ);
  keyRing.rotation.set(0.08, 0.22 + (rand() - 0.5) * 0.08, 0.04);
  animGroup.add(keyRing);
  keyRingGeo.dispose();

  const fobGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.010 * S, 0.004 * S, 2, 2.3);
  const fobMesh = markNamedPart(makeMesh('hook_hanging_leather_fob', fobGeo, matLeather));
  fobMesh.position.set(firstX - 0.006 * S, keyCradleY - L.rKeyRing * 1.45 - 0.024 * S, keyCradleZ + 0.002 * S);
  fobMesh.rotation.set(0.04, 0.14, 0.09);
  animGroup.add(fobMesh);
  fobGeo.dispose();

  const keyShaftGeo = makeLatheProfile([
    [0, 0], [0.0042 * S, 0], [0.0042 * S, 0.046 * S], [0.0075 * S, 0.050 * S], [0, 0.056 * S]
  ], 8);
  const keyShaft = makeMesh('hook_hanging_key', keyShaftGeo, matMetal);
  keyShaft.position.set(firstX + 0.010 * S, keyCradleY - L.rKeyRing * 1.35 - 0.048 * S, keyCradleZ + 0.005 * S);
  keyShaft.rotation.z = -0.14;
  animGroup.add(keyShaft);
  keyShaftGeo.dispose();

  // Macro asymmetry 2: Hanging wooden workshop tag on last hook
  const lastX = hookXs[hookXs.length - 1];
  const cordGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.007 * S, -0.018 * S, 0.003 * S],
    [-0.004 * S, -0.042 * S, 0.002 * S],
    [0.004 * S, -0.042 * S, -0.002 * S],
    [0.007 * S, -0.018 * S, -0.003 * S],
    [0, 0, 0]
  ], 0.0028 * S, 12, 6, { profile: 'round' });
  const cordMesh = makeMesh('hook_hanging_tag_cord', cordGeo, matLeather);
  cordMesh.position.set(lastX, keyCradleY + 0.002 * S, keyCradleZ);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const tagPts = [
    [-0.012 * S, 0.026 * S], [0.012 * S, 0.026 * S],
    [0.020 * S, 0.014 * S], [0.020 * S, -0.026 * S],
    [-0.020 * S, -0.026 * S], [-0.020 * S, 0.014 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.008 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const tagMesh = markNamedPart(makeMesh('hook_hanging_tag', tagGeo, matWood));
  tagMesh.position.set(lastX, keyCradleY - 0.062 * S, keyCradleZ);
  tagMesh.rotation.set(0.05, -0.18 + (rand() - 0.5) * 0.08, -0.06);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // Top socket + collider
  const topStackY = L.hasTopShelf ? (L.shelfY + L.shelfThick * 0.5) : (L.boardH * 0.5 + 0.017 * S);
  const topStackZ = L.hasTopShelf ? L.shelfCenterZ : (L.boardCenterZ + 0.004 * S);
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wall_hook_set',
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