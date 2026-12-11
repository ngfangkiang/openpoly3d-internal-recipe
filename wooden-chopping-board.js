// Asset: wooden_chopping_board | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Butcher-block deck with juice groove, breadboard caps, paddle handle & chef prep
// Archetype: loot_pickup | Rig: handheld_showcase | Alignment: auto-bottom (+Z forward)

export const meta = {
  id: 'wooden_chopping_board',
  name: 'Wooden Chopping Board',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'tabletop_surface', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cooking', 'chopping_board', 'wood', 'food', 'culinary', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp point for carrying or placing the wooden chopping board',
    tabletop_center: 'Top cutting deck surface for placing sliced ingredients, bowls, or knives'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'honey_maple', 'smoked_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasChefPrep: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandleAndFeet: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Prep Board',
      values: { colorway: 'warm_walnut', accentColor: '', boardWidth: 0.48, hasChefPrep: true, hasHandleAndFeet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Maple Block',
      values: { colorway: 'honey_maple', accentColor: '', boardWidth: 0.36, hasChefPrep: false, hasHandleAndFeet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Smoked Butcher Block',
      values: { colorway: 'smoked_oak', accentColor: '', boardWidth: 0.62, hasChefPrep: true, hasHandleAndFeet: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Tavern Hearth Night Board',
      values: { colorway: 'smoked_oak', accentColor: '#FF9E2C', boardWidth: 0.50, hasChefPrep: true, hasHandleAndFeet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Paddle Serving Board',
      values: { colorway: 'honey_maple', accentColor: '#3B8C5A', boardWidth: 0.56, hasChefPrep: false, hasHandleAndFeet: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_chef_knife',
    'rustic_bread_loaf',
    'cast_iron_skillet',
    'ceramic_spice_jars'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'honey_maple', 'smoked_oak'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.36, 0.62, 0.48);
  const hasChefPrep = options.hasChefPrep !== undefined ? Boolean(options.hasChefPrep) : true;
  const hasHandleAndFeet = options.hasHandleAndFeet !== undefined ? Boolean(options.hasHandleAndFeet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasChefPrep, hasHandleAndFeet, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_walnut: { woodMain: '#9C6B3F', woodDark: '#6E4726', woodLight: '#BA8856', brass: '#D4A24C', leather: '#5A3A22', gem: '#FF9E2C' },
    honey_maple: { woodMain: '#C99862', woodDark: '#8F6136', woodLight: '#DFB684', brass: '#DCAD56', leather: '#6D4528', gem: '#FF8A4C' },
    smoked_oak:  { woodMain: '#765236', woodDark: '#4C3320', woodLight: '#926A48', brass: '#C89844', leather: '#3F2818', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = Math.min(0.36 * S, boardW * 0.68);
  const boardH = 0.048 * S;
  const footH = hasHandleAndFeet ? 0.014 * S : 0.0;
  const rimW = 0.022 * S;
  const grooveW = 0.011 * S;
  const grooveDepth = 0.011 * S;
  const islandW = boardW - 2 * (rimW + grooveW);
  const islandD = boardD - 2 * (rimW + grooveW);
  const islandTopY = footH + boardH + 0.006 * S;
  const handleLen = 0.125 * S;
  const handleW = 0.078 * S;
  const handleH = boardH * 0.62;
  const rGrommet = 0.015 * S;
  const rFoot = 0.018 * S;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, rimW, grooveW, grooveDepth,
    islandW, islandD, islandTopY, handleLen, handleW, handleH, rGrommet, rFoot
  });

  const matWoodMain = makeMat('mat_board_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodLight = makeMat('mat_board_wood_light', 'wood_natural', {
    color: pal.woodLight, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_board_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#343942', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTomato = makeMat('mat_prep_tomato', 'organic_skin', {
    color: '#D93B3B', roughness: 0.16, metalness: 0.02, aoMode: 'warm'
  });
  const matTomatoFlesh = makeMat('mat_prep_tomato_flesh', 'organic_skin', {
    color: '#F26B5B', roughness: 0.20, metalness: 0.02, aoMode: 'warm'
  });
  const matCarrot = makeMat('mat_prep_carrot', 'organic_skin', {
    color: '#EE7B2B', roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matGarlic = makeMat('mat_prep_garlic', 'organic_skin', {
    color: '#F5EDE0', roughness: 0.58, metalness: 0.02, aoMode: 'warm'
  });
  const matHerb = makeMat('mat_prep_herb', 'organic_skin', {
    color: '#3E8E41', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
  });
  const matHearthGem = makeMat('mat_board_hearth_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_board_wood_main) matByName.mat_board_wood_main.color.set(p.woodMain);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_board_wood_light) matByName.mat_board_wood_light.color.set(p.woodLight);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_leather) matByName.mat_board_leather.color.set(p.leather);
    if (matByName.mat_board_hearth_gem) {
      matByName.mat_board_hearth_gem.color.set(gHex);
      setDayEmissive(matByName.mat_board_hearth_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_board_hearth_gem, gHex, 1.35);
    }
  });

  // Primary: Butcher-block outer frame with carved juice groove
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.rimW, L.grooveDepth, 0.008 * S, { upAxis: '+y' });
  const frameMesh = markNamedPart(makeMesh('board_outer_frame', frameGeo, matWoodMain));
  frameMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Primary: Raised end-grain cutting island inside the juice groove
  const islandH = L.grooveDepth + 0.014 * S;
  const islandGeo = makeRoundedBox(L.islandW, islandH, L.islandD, 0.008 * S, 2, 2.35);
  const islandMesh = markNamedPart(makeMesh('board_cutting_island', islandGeo, matWoodLight));
  islandMesh.position.set(0, L.islandTopY - islandH * 0.5, 0);
  animGroup.add(islandMesh);
  islandGeo.dispose();

  // Secondary: Breadboard end-caps (non-coplanar, inset vertically from top/bottom faces)
  const capH = L.boardH - 0.014 * S;
  const capD = L.boardD - 0.024 * S;
  const capGeo = makeRoundedBox(0.024 * S, capH, capD, 0.006 * S, 2, 2.4);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const cap = markNamedPart(makeMesh(`board_end_cap_${side}`, capGeo, matWoodDark));
    cap.position.set(sx * (L.boardW * 0.5 + 0.004 * S), L.footH + L.boardH * 0.5, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Secondary: Sculpted side finger-grip rails along front & back outer rims
  const gripLen = L.boardW * 0.34;
  const gripGeo = makeRoundedBox(gripLen, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const backGrip = makeMesh('board_back_grip_rail', gripGeo, matWoodDark);
  backGrip.position.set(0, L.footH + L.boardH * 0.5, -L.boardD * 0.5 - 0.003 * S);
  animGroup.add(backGrip);

  const backBrassGeo = bakeConvexEdgeHighlight(makeRoundedBox(gripLen * 0.65, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const backBrass = makeMesh('board_back_brass_trim', backBrassGeo, matBrass);
  backBrass.position.set(0, L.footH + L.boardH * 0.5, -L.boardD * 0.5 - 0.009 * S);
  animGroup.add(backBrass);
  gripGeo.dispose();
  backBrassGeo.dispose();

  // Secondary: Hardwood dovetail bow-tie keys on left & right rim tops
  const bowtiePts = [
    [-0.016 * S, 0.010 * S], [0, 0.005 * S], [0.016 * S, 0.010 * S],
    [0.016 * S, -0.010 * S], [0, -0.005 * S], [-0.016 * S, -0.010 * S]
  ];
  const bowtieGeo = makeBeveledExtrude(bowtiePts, 0.012 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const keyMesh = makeMesh(`board_bowtie_key_${side}`, bowtieGeo, matWoodDark);
    keyMesh.position.set(sx * (L.boardW * 0.5 - L.rimW * 0.5), L.footH + L.boardH - 0.001 * S, 0);
    keyMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(keyMesh);
  }
  bowtieGeo.dispose();

  // Tertiary: 4 brass corner dowel pins seated on outer rim corners
  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.009 * S], [0.0055 * S, 0.012 * S], [0, 0.012 * S]
  ], 10));
  let pinIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      pinIdx++;
      const pin = makeMesh(`board_corner_pin_${pinIdx}`, pinGeo, matBrass);
      pin.position.set(sx * (L.boardW * 0.5 - L.rimW * 0.52), L.footH + L.boardH - 0.005 * S, sz * (L.boardD * 0.5 - L.rimW * 0.52));
      animGroup.add(pin);
    }
  }
  pinGeo.dispose();

  // Tertiary: Front artisan brass nameplate + rivets + warm hearth cabochon
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const plateMesh = markNamedPart(makeMesh('board_front_nameplate', plateGeo, matBrass));
  plateMesh.position.set(0, L.footH + L.boardH * 0.5, L.boardD * 0.5 + 0.003 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const [ri, rx] of [[1, -0.032 * S], [2, 0.032 * S]]) {
    const rv = makeMesh(`board_plate_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx, L.footH + L.boardH * 0.5, L.boardD * 0.5 + 0.009 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0072 * S, 0)));
  const hearthGem = markNamedPart(makeMesh('board_hearth_gem', gemGeo, matHearthGem, false));
  hearthGem.position.set(0, L.footH + L.boardH * 0.5, L.boardD * 0.5 + 0.010 * S);
  hearthGem.scale.set(1.15, 0.85, 0.65);
  animGroup.add(hearthGem);
  gemGeo.dispose();

  // Tertiary: Wood-burned culinary crest & subtle knife-score decal on cutting island
  const matBoardDecal = makeCanvasDecal('mat_board_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.42)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const x0 = w * (0.28 + i * 0.042);
      const y0 = h * (0.34 + (i % 3) * 0.06);
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      ctx2d.lineTo(x0 + w * 0.14, y0 + h * 0.16);
      ctx2d.stroke();
    }
    const cx = w * 0.80;
    const cy = h * 0.78;
    ctx2d.strokeStyle = 'rgba(66, 36, 14, 0.72)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(66, 36, 14, 0.78)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF', cx, cy, w * 0.18);
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.0 });

  mountSurfaceDecal('board_brand_decal', islandMesh, matBoardDecal, [L.islandW * 0.86, L.islandD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional Structure 1: Sculpted paddle handle, brass grommet, leather loop & 4 feet
  if (hasHandleAndFeet) {
    const holeCenterX = L.handleLen * 0.66;
    const paddlePts = [
      [-0.022 * S, -L.handleW * 0.44],
      [L.handleLen * 0.25, -L.handleW * 0.34],
      [L.handleLen * 0.82, -L.handleW * 0.50],
      [L.handleLen, -L.handleW * 0.24],
      [L.handleLen, L.handleW * 0.24],
      [L.handleLen * 0.82, L.handleW * 0.50],
      [L.handleLen * 0.25, L.handleW * 0.34],
      [-0.022 * S, L.handleW * 0.44]
    ];
    const holePts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      holePts.push([holeCenterX + Math.cos(a) * L.rGrommet, Math.sin(a) * L.rGrommet]);
    }
    const handleGeo = makeBeveledExtrude(paddlePts, L.handleH, 0.005 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [holePts]
    });
    const handleMesh = markNamedPart(makeMesh('board_paddle_handle', handleGeo, matWoodMain));
    handleMesh.position.set(L.boardW * 0.5, L.footH + L.boardH * 0.5, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rGrommet * 0.78, -L.handleH * 0.56],
      [L.rGrommet * 1.24, -L.handleH * 0.56],
      [L.rGrommet * 1.24, -L.handleH * 0.42],
      [L.rGrommet * 1.02, -L.handleH * 0.42],
      [L.rGrommet * 1.02, L.handleH * 0.42],
      [L.rGrommet * 1.24, L.handleH * 0.42],
      [L.rGrommet * 1.24, L.handleH * 0.56],
      [L.rGrommet * 0.78, L.handleH * 0.56],
      [L.rGrommet * 0.78, -L.handleH * 0.56]
    ], 16));
    const grommetMesh = markNamedPart(makeMesh('board_handle_grommet', grommetGeo, matBrass));
    grommetMesh.position.set(L.boardW * 0.5 + holeCenterX, L.footH + L.boardH * 0.5, 0);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    const gx = L.boardW * 0.5 + holeCenterX;
    const gy = L.footH + L.boardH * 0.5;
    const loopPts = [
      [gx, gy + L.handleH * 0.36, 0],
      [gx + 0.032 * S, gy + 0.008 * S, 0.016 * S],
      [gx + 0.082 * S, gy - 0.002 * S, 0.022 * S],
      [gx + 0.105 * S, gy - 0.004 * S, 0],
      [gx + 0.082 * S, gy - 0.002 * S, -0.022 * S],
      [gx + 0.032 * S, gy - 0.008 * S, -0.016 * S],
      [gx, gy - L.handleH * 0.36, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0046 * S, 18, 6, { profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('board_leather_loop', loopGeo, matLeather)));
    loopGeo.dispose();

    const knotGeo = makeSmoothBlob(0.009 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.15, seed: 3 });
    const knotMesh = makeMesh('board_leather_knot', knotGeo, matLeather);
    knotMesh.position.set(gx + 0.044 * S, gy, 0);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const footPadGeo = makeLatheProfile([
      [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.72, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rFoot * 0.84, L.footH * 0.45], [L.rFoot * 1.10, L.footH * 0.55],
      [L.rFoot * 1.10, L.footH + 0.004 * S], [L.rFoot * 0.84, L.footH + 0.004 * S]
    ], 12));
    let footIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        footIdx++;
        const fx = sx * (L.boardW * 0.5 - 0.048 * S);
        const fz = sz * (L.boardD * 0.5 - 0.044 * S);
        const pad = makeMesh(`board_foot_pad_${footIdx}`, footPadGeo, matRubber);
        pad.position.set(fx, 0, fz);
        animGroup.add(pad);

        const ring = makeMesh(`board_foot_collar_${footIdx}`, footRingGeo, matBrass);
        ring.position.set(fx, 0, fz);
        animGroup.add(ring);
      }
    }
    footPadGeo.dispose();
    footRingGeo.dispose();
  }

  // Optional Structure 2: Artisan chef's knife & chopped culinary prep (strictly inside island bounds)
  if (hasChefPrep) {
    const knifeGroup = new THREE.Group();
    knifeGroup.name = 'chef_knife_assembly';
    knifeGroup.position.set(L.islandW * 0.14, L.islandTopY + 0.005 * S, -L.islandD * 0.14);
    knifeGroup.rotation.y = -0.34;
    animGroup.add(knifeGroup);

    const bladeLen = Math.min(0.165 * S, L.islandW * 0.44);
    const bladeW = 0.042 * S;
    const bladePts = [
      [0, -bladeW * 0.42],
      [bladeLen * 0.65, -bladeW * 0.46],
      [bladeLen * 0.90, -bladeW * 0.20],
      [bladeLen, bladeW * 0.28],
      [bladeLen * 0.72, bladeW * 0.36],
      [0, bladeW * 0.36]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0045 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const bladeMesh = markNamedPart(makeMesh('knife_blade', bladeGeo, matSteel));
    bladeMesh.position.set(-bladeLen * 0.22, -0.0015 * S, 0);
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6));
    const bolsterMesh = makeMesh('knife_bolster', bolsterGeo, matSteel);
    bolsterMesh.position.set(-bladeLen * 0.22 - 0.006 * S, 0.004 * S, bladeW * 0.08);
    knifeGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const handleLenK = 0.086 * S;
    const kHandleGeo = makeRoundedBox(handleLenK, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.4);
    const kHandleMesh = markNamedPart(makeMesh('knife_handle', kHandleGeo, matWoodDark));
    kHandleMesh.position.set(-bladeLen * 0.22 - 0.012 * S - handleLenK * 0.5, 0.004 * S, bladeW * 0.08);
    knifeGroup.add(kHandleMesh);
    kHandleGeo.dispose();

    const kRivetGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
    for (let ri = 0; ri < 3; ri++) {
      const kr = makeMesh(`knife_rivet_${ri + 1}`, kRivetGeo, matBrass);
      kr.position.set(-bladeLen * 0.22 - 0.028 * S - ri * 0.026 * S, 0.0125 * S, bladeW * 0.08);
      knifeGroup.add(kr);
    }
    kRivetGeo.dispose();

    // Tomato halves seated cleanly on left-front quadrant
    const rTomato = 0.028 * S;
    const tomGeo = makeSmoothBlob(rTomato, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
    const tom1 = markNamedPart(makeMesh('prep_tomato_whole', tomGeo, matTomato));
    tom1.position.set(-L.islandW * 0.28, L.islandTopY + rTomato * 0.62, L.islandD * 0.16);
    tom1.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(tom1);
    tomGeo.dispose();

    const calyxGeo = makeBeveledExtrude([
      [0, 0.012 * S], [0.004 * S, 0.004 * S], [0.012 * S, 0.004 * S], [0.005 * S, -0.002 * S],
      [0.008 * S, -0.011 * S], [0, -0.005 * S], [-0.008 * S, -0.011 * S], [-0.005 * S, -0.002 * S],
      [-0.012 * S, 0.004 * S], [-0.004 * S, 0.004 * S]
    ], 0.004 * S, 0.001 * S, { axis: 'y' });
    const calyx = makeMesh('prep_tomato_calyx', calyxGeo, matHerb);
    calyx.position.set(-L.islandW * 0.28, L.islandTopY + rTomato * 1.32, L.islandD * 0.16);
    animGroup.add(calyx);
    calyxGeo.dispose();

    const tomHalfGeo = makeLatheProfile([
      [0, 0], [rTomato * 0.96, 0], [rTomato * 0.92, rTomato * 0.42], [rTomato * 0.52, rTomato * 0.68], [0, rTomato * 0.72]
    ], 14);
    const tomHalf = makeMesh('prep_tomato_half', tomHalfGeo, matTomatoFlesh);
    tomHalf.position.set(-L.islandW * 0.12, L.islandTopY - 0.001 * S, L.islandD * 0.24);
    tomHalf.rotation.set(0.06, 0.5, -0.05);
    animGroup.add(tomHalf);
    tomHalfGeo.dispose();

    // Sliced carrot coins fanned in center-left zone
    const rCarrot = 0.016 * S;
    const coinH = 0.0085 * S;
    const coinGeo = makeLatheProfile([
      [0, 0], [rCarrot * 0.88, 0], [rCarrot, coinH * 0.35], [rCarrot, coinH * 0.72], [rCarrot * 0.86, coinH], [0, coinH]
    ], 12);
    const coinPositions = [
      [-L.islandW * 0.24, 0, -L.islandD * 0.16, 0.04, 0.02],
      [-L.islandW * 0.17, 0, -L.islandD * 0.20, -0.03, 0.05],
      [-L.islandW * 0.11, 0, -L.islandD * 0.13, 0.05, -0.04],
      [-L.islandW * 0.19, coinH * 0.88, -L.islandD * 0.17, 0.12, -0.08]
    ];
    for (let ci = 0; ci < coinPositions.length; ci++) {
      const [cx, cy, cz, rx, rz] = coinPositions[ci];
      const coin = makeMesh(`prep_carrot_coin_${ci + 1}`, coinGeo, matCarrot);
      coin.position.set(cx, L.islandTopY + cy - 0.001 * S, cz);
      coin.rotation.set(rx, ci * 0.8, rz);
      animGroup.add(coin);
    }
    coinGeo.dispose();

    // Plump garlic bulb in rear-left corner
    const rGarlic = 0.022 * S;
    const garlicGeo = makeSmoothBlob(rGarlic, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 19 });
    const garlicMesh = markNamedPart(makeMesh('prep_garlic_bulb', garlicGeo, matGarlic));
    garlicMesh.position.set(-L.islandW * 0.34, L.islandTopY + rGarlic * 0.78, -L.islandD * 0.24);
    animGroup.add(garlicMesh);
    garlicGeo.dispose();

    const gStemGeo = makeLatheProfile([
      [0, 0], [0.005 * S, 0], [0.003 * S, 0.016 * S], [0, 0.018 * S]
    ], 8);
    const gStem = makeMesh('prep_garlic_stem', gStemGeo, matGarlic);
    gStem.position.set(-L.islandW * 0.34, L.islandTopY + rGarlic * 1.52, -L.islandD * 0.24);
    gStem.rotation.z = 0.18;
    animGroup.add(gStem);
    gStemGeo.dispose();

    // Fresh herb sprig nestled near front-center
    const stemPts = [
      [0.01 * S, L.islandTopY + 0.004 * S, L.islandD * 0.26],
      [0.055 * S, L.islandTopY + 0.007 * S, L.islandD * 0.20],
      [0.105 * S, L.islandTopY + 0.006 * S, L.islandD * 0.24]
    ];
    const herbStemGeo = makeTaperedTube(stemPts, [0.0032 * S, 0.0024 * S, 0.0016 * S], 10, 6);
    animGroup.add(makeMesh('prep_herb_stem', herbStemGeo, matHerb));
    herbStemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.45, scaleY: 0.26, scaleZ: 0.78, seed: 5 });
    for (const [li, lx, lz, ry] of [
      [1, 0.036 * S, L.islandD * 0.20, 0.55],
      [2, 0.068 * S, L.islandD * 0.25, -0.45],
      [3, 0.095 * S, L.islandD * 0.21, 0.35]
    ]) {
      const leaf = makeMesh(`prep_herb_leaf_${li}`, leafGeo, matHerb);
      leaf.position.set(lx, L.islandTopY + 0.006 * S, lz);
      leaf.rotation.set(0.12, ry, 0.08);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.boardH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('tabletop_center', animGroup, [0, L.islandTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_chopping_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}