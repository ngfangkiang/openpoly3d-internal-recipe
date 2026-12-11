// Asset: mortar_and_pestle_marble | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted marble mortar & pestle with hollow lathe bowl, articulated pestle pivot, optional olivewood board & herb mix
// Rig: static_diorama + autonomous pestle_pivot (zeroed rest pose) | Align: bottom-only

export const meta = {
  id: 'mortar_and_pestle_marble',
  name: 'Marble Mortar & Pestle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['mortar', 'pestle', 'marble', 'alchemy', 'kitchen', 'crafting', 'herbs', 'apothecary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mortar bowl cavity for herbs, powders, or alchemical VFX',
    pestle_grip: 'Ergonomic upper shaft of the marble pestle for character tool gripping',
    top_stack: 'Side resting spot on the mortar rim or board for small ingredient props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_white',
      options: ['carrara_white', 'emerald_jade', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    accessorySet: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'herbs_only', 'minimal']
    },
    pestlePose: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Carrara Apothecary Kit',
      values: { colorway: 'carrara_white', accentColor: '', bowlWidth: 0.34, accessorySet: 'full_kit', pestlePose: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Mortar',
      values: { colorway: 'carrara_white', accentColor: '', bowlWidth: 0.26, accessorySet: 'minimal', pestlePose: 0.10, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Alchemist',
      values: { colorway: 'obsidian_gold', accentColor: '', bowlWidth: 0.42, accessorySet: 'full_kit', pestlePose: 0.70, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Night Grind',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bowlWidth: 0.36, accessorySet: 'herbs_only', pestlePose: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Jade Herbalist Bowl',
      values: { colorway: 'emerald_jade', accentColor: '#FF9E2C', bowlWidth: 0.38, accessorySet: 'herbs_only', pestlePose: 0.90, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'apothecary_herb_rack',
    'alchemist_glass_vials',
    'brass_balance_scale',
    'dried_spice_jars_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_white', 'emerald_jade', 'obsidian_gold'], 'carrara_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.26, 0.42, 0.34);
  const accessorySet = pick(options.accessorySet, ['full_kit', 'herbs_only', 'minimal'], 'full_kit');
  const pestlePose = clamp(options.pestlePose, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, accessorySet, pestlePose, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carrara_white: { marble: '#EAE7E1', ground: '#CFCBC3', trim: '#D4A24C', wood: '#9C6B3F', herb: '#4F8A44', spice: '#768B46', crystal: '#6AE4D8' },
    emerald_jade:  { marble: '#3B6E5C', ground: '#2C5245', trim: '#E0B254', wood: '#6E4726', herb: '#6FA852', spice: '#9E8242', crystal: '#FF9E2C' },
    obsidian_gold: { marble: '#343A42', ground: '#252930', trim: '#E6B84C', wood: '#5A3A22', herb: '#528A5B', spice: '#6A5B82', crystal: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_white;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const hasWoodBoard = accessorySet === 'full_kit';
  const hasHerbMix = accessorySet !== 'minimal';

  const rOuter = bowlWidth * 0.5 * S;
  const rInner = rOuter * 0.76;
  const rBelly = rOuter * 1.03;
  const rWaist = rOuter * 0.78;
  const rFoot = rOuter * 0.84;

  const footPadH = 0.008 * S;
  const boardH = 0.024 * S;
  const boardW = rOuter * 2.95;
  const boardD = rOuter * 2.25;
  const mortarOffsetX = hasWoodBoard ? -rOuter * 0.28 : 0;
  const mortarBaseY = hasWoodBoard ? (footPadH + boardH - 0.002 * S) : 0;

  const bowlH = 0.215 * S;
  const footRingH = 0.028 * S;
  const waistY = 0.056 * S;
  const bellyY = 0.132 * S;
  const rimY = bowlH;
  const innerFloorY = 0.068 * S;

  const rPestleTip = rInner * 0.26;
  const rPestleWaist = rInner * 0.15;
  const rPestlePommel = rInner * 0.23;
  const pestleLen = bowlH * 1.48;
  const pestlePivotY = mortarBaseY + innerFloorY + rPestleTip;

  const hRimFromPivot = Math.max(0.05 * S, rimY - (innerFloorY + rPestleTip));
  const maxSafeLeanRad = Math.atan2(Math.max(0.02 * S, rInner - rPestleWaist - 0.012 * S), hRimFromPivot) * 0.88;
  const leanRad = (0.24 + pestlePose * 0.72) * maxSafeLeanRad;
  const yawRad = -0.35 + pestlePose * 1.35;

  const L = strictLayout({
    S, hasWoodBoard, hasHerbMix,
    rOuter, rInner, rBelly, rWaist, rFoot,
    footPadH, boardH, boardW, boardD, mortarOffsetX, mortarBaseY,
    bowlH, footRingH, waistY, bellyY, rimY, innerFloorY,
    rPestleTip, rPestleWaist, rPestlePommel, pestleLen, pestlePivotY,
    leanRad, yawRad
  });

  const matMarble = makeMat('mat_mortar_marble', 'stone_mineral', {
    color: pal.marble, roughness: 0.34, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.22,
    microTexture: true, microKind: 'stone', normalScale: 0.26,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matMarbleGround = makeMat('mat_mortar_ground', 'stone_mineral', {
    color: pal.ground, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.65,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_mortar_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_mortar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.42
  });
  const matRubber = makeMat('mat_mortar_rubber', 'secondary_trim', {
    color: '#2F333A', roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matHerb = makeMat('mat_mortar_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matSpice = makeMat('mat_mortar_spice', 'stone_mineral', {
    color: pal.spice, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.55
  });
  const matPepper = makeMat('mat_mortar_pepper', 'secondary_trim', {
    color: '#3A2C24', roughness: 0.62, metalness: 0.04
  });
  const matCrystal = makeMat('mat_mortar_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.14, metalness: 0.12,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.16,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_mortar_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A2218';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7DF9C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.moveTo(w * 0.5, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.48, w * 0.34, h * 0.34);
    ctx2d.moveTo(w * 0.5, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.70, h * 0.48, w * 0.66, h * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('APOTH', w * 0.5, h * 0.84, w * 0.62);
  }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_white;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_mortar_marble) matByName.mat_mortar_marble.color.set(p.marble);
    if (matByName.mat_mortar_ground) matByName.mat_mortar_ground.color.set(p.ground);
    if (matByName.mat_mortar_brass) matByName.mat_mortar_brass.color.set(p.trim);
    if (matByName.mat_mortar_wood) matByName.mat_mortar_wood.color.set(p.wood);
    if (matByName.mat_mortar_herb) matByName.mat_mortar_herb.color.set(p.herb);
    if (matByName.mat_mortar_spice) matByName.mat_mortar_spice.color.set(p.spice);
    if (matByName.mat_mortar_crystal) {
      matByName.mat_mortar_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_mortar_crystal, cHex, 0.16);
      setNightEmissive(matByName.mat_mortar_crystal, cHex, 1.35);
    }
  });

  // 1. Optional Sculpted Olivewood Serving Board + Brass Measuring Spoon (full_kit)
  if (L.hasWoodBoard) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35);
    const boardMesh = markNamedPart(makeMesh('mortar_wood_board', boardGeo, matWood));
    boardMesh.position.set(0, L.footPadH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const padGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, L.footPadH + 0.003 * S, 8);
    const pinGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * (L.boardW * 0.5 - 0.036 * S);
        const pz = sz * (L.boardD * 0.5 - 0.034 * S);
        const pad = makeMesh(`board_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(px, L.footPadH * 0.5 + 0.001 * S, pz);
        animGroup.add(pad);

        const pin = makeMesh(`board_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
        pin.position.set(px, L.footPadH + L.boardH + 0.001 * S, pz);
        pin.scale.set(1, 0.55, 1);
        animGroup.add(pin);
      }
    }
    padGeo.dispose();
    pinGeo.dispose();

    const handleTabPts = [
      [-0.014 * S, -0.044 * S], [0.042 * S, -0.036 * S],
      [0.056 * S, 0], [0.042 * S, 0.036 * S], [-0.014 * S, 0.044 * S]
    ];
    const handleHole = [
      [0.018 * S, -0.012 * S], [0.034 * S, -0.012 * S],
      [0.034 * S, 0.012 * S], [0.018 * S, 0.012 * S]
    ];
    const tabGeo = makeBeveledExtrude(handleTabPts, L.boardH * 0.86, 0.005 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [handleHole]
    });
    const tabMesh = markNamedPart(makeMesh('board_handle_tab', tabGeo, matWood));
    tabMesh.position.set(L.boardW * 0.5 - 0.008 * S, L.footPadH + L.boardH * 0.5, 0);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    // Brass Measuring Spoon resting cleanly on +X side of board (sum-of-radii spacing)
    const spoonX = L.mortarOffsetX + L.rBelly + 0.048 * S;
    const spoonBaseY = L.footPadH + L.boardH;
    const spoonHandleGeo = makeTaperedTube(
      [
        [spoonX, spoonBaseY + 0.007 * S, -0.088 * S],
        [spoonX + 0.006 * S, spoonBaseY + 0.011 * S, -0.020 * S],
        [spoonX + 0.008 * S, spoonBaseY + 0.008 * S, 0.032 * S]
      ],
      [0.0055 * S, 0.0042 * S, 0.0050 * S],
      10, 8, { profile: 'strap', aspect: 0.55 }
    );
    const spoonHandle = markNamedPart(makeMesh('brass_spoon_handle', spoonHandleGeo, matBrass));
    animGroup.add(spoonHandle);
    spoonHandleGeo.dispose();

    const rScoop = 0.024 * S;
    const scoopPairs = [
      [0, 0], [rScoop * 0.65, 0.002 * S], [rScoop, 0.010 * S],
      [rScoop * 0.96, 0.013 * S], [rScoop * 0.78, 0.013 * S],
      [rScoop * 0.62, 0.006 * S], [0, 0.004 * S]
    ];
    const scoopGeo = makeLatheProfile(scoopPairs, lodSeg(16, 12));
    const scoopMesh = markNamedPart(makeMesh('brass_spoon_bowl', scoopGeo, matBrass));
    scoopMesh.position.set(spoonX + 0.008 * S, spoonBaseY - 0.001 * S, 0.052 * S);
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    const spoonPinchGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 19 });
    const spoonPinch = makeMesh('spoon_spice_pinch', spoonPinchGeo, matSpice);
    spoonPinch.position.set(spoonX + 0.008 * S, spoonBaseY + 0.008 * S, 0.052 * S);
    animGroup.add(spoonPinch);
    spoonPinchGeo.dispose();

    const pepperGeo = makeSmoothBlob(0.0075 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 31 });
    for (const [pi, px, pz] of [[1, spoonX - 0.018 * S, 0.098 * S], [2, spoonX + 0.022 * S, 0.106 * S], [3, spoonX + 0.032 * S, 0.084 * S]]) {
      const pep = makeMesh(`board_peppercorn_${pi}`, pepperGeo, matPepper);
      pep.position.set(px, spoonBaseY + 0.0055 * S, pz);
      pep.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
      animGroup.add(pep);
    }
    pepperGeo.dispose();
  }

  // 2. Hero Marble Mortar Bowl (Watertight Double-Walled Lathe Solid)
  const mortarGroup = markNamedPart(makeOffsetGroup(animGroup, 'mortar_assembly', { pos: [L.mortarOffsetX, L.mortarBaseY, 0] }));
  const bowlPairs = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.007 * S],
    [L.rFoot * 1.03, L.footRingH],
    [L.rWaist, L.waistY],
    [L.rBelly * 0.96, L.waistY + 0.034 * S],
    [L.rBelly, L.bellyY],
    [L.rOuter * 1.01, L.rimY - 0.026 * S],
    [L.rOuter * 1.03, L.rimY - 0.008 * S],
    [L.rOuter * 0.98, L.rimY],
    [L.rInner * 1.06, L.rimY],
    [L.rInner, L.rimY - 0.010 * S],
    [L.rInner * 0.93, L.bellyY],
    [L.rInner * 0.72, L.innerFloorY + 0.026 * S],
    [L.rInner * 0.34, L.innerFloorY + 0.006 * S],
    [0, L.innerFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(28, 18));
  const bowlMesh = markNamedPart(makeMesh('mortar_bowl_marble', bowlGeo, matMarble));
  mortarGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Matte Unpolished Stone Grinding Bed inside Cavity (High Roughness Contrast)
  const grindBedPairs = [
    [0, L.innerFloorY - 0.005 * S],
    [L.rInner * 0.64, L.innerFloorY - 0.005 * S],
    [L.rInner * 0.68, L.innerFloorY + 0.014 * S],
    [L.rInner * 0.56, L.innerFloorY + 0.012 * S],
    [L.rInner * 0.28, L.innerFloorY + 0.005 * S],
    [0, L.innerFloorY + 0.003 * S]
  ];
  const grindBedGeo = makeLatheProfile(grindBedPairs, lodSeg(22, 14));
  const grindBedMesh = markNamedPart(makeMesh('mortar_grinding_bed', grindBedGeo, matMarbleGround));
  mortarGroup.add(grindBedMesh);
  grindBedGeo.dispose();

  // Sculpted Pouring Spout on +Z Rim
  const spoutPts = [
    [-0.036 * S, 0.016 * S], [-0.024 * S, -0.012 * S], [0, -0.018 * S],
    [0.024 * S, -0.012 * S], [0.036 * S, 0.016 * S], [0.024 * S, 0.016 * S],
    [0.014 * S, -0.002 * S], [0, -0.006 * S], [-0.014 * S, -0.002 * S], [-0.024 * S, 0.016 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutPts, 0.046 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 });
  const spoutMesh = markNamedPart(makeMesh('mortar_pouring_spout', spoutGeo, matMarble));
  spoutMesh.position.set(0, L.rimY - 0.016 * S, L.rOuter * 0.96);
  spoutMesh.rotation.x = 0.24;
  mortarGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Twin Sculpted Side Lug Handles (+X / -X) for 4-View Silhouette Readability
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.068 * S, 0.011 * S, 2, 2.35, 0.88));
  const lugPinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
  for (const sx of [-1, 1]) {
    const lug = markNamedPart(makeMesh(`mortar_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMarble));
    lug.position.set(sx * (L.rBelly - 0.002 * S), L.bellyY + 0.010 * S, 0);
    mortarGroup.add(lug);

    const lugAccent = makeMesh(`mortar_lug_cap_${sx > 0 ? 'l' : 'r'}`, lugPinGeo, matBrass);
    lugAccent.rotation.z = Math.PI * 0.5;
    lugAccent.position.set(sx * (L.rBelly + 0.017 * S), L.bellyY + 0.010 * S, 0);
    mortarGroup.add(lugAccent);
  }
  lugGeo.dispose();
  lugPinGeo.dispose();

  // Inlaid Brass Waist Collar + 8 Circumferential Domed Studs (Back & Side Polish)
  const collarPairs = [
    [L.rWaist - 0.004 * S, L.waistY - 0.012 * S],
    [L.rWaist + 0.012 * S, L.waistY - 0.009 * S],
    [L.rWaist + 0.014 * S, L.waistY],
    [L.rWaist + 0.012 * S, L.waistY + 0.009 * S],
    [L.rWaist - 0.004 * S, L.waistY + 0.012 * S]
  ];
  const collarGeo = makeLatheProfile(collarPairs, lodSeg(26, 16));
  const collarMesh = markNamedPart(makeMesh('mortar_brass_collar', collarGeo, matBrass));
  mortarGroup.add(collarMesh);
  collarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const studCount = 8;
  for (let i = 0; i < studCount; i++) {
    const ang = (i / studCount) * Math.PI * 2 + Math.PI / studCount;
    const stud = makeMesh(`mortar_collar_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rWaist + 0.013 * S), L.waistY, Math.sin(ang) * (L.rWaist + 0.013 * S));
    mortarGroup.add(stud);
  }
  studGeo.dispose();

  // Front Brass Apothecary Medallion + Circular Crest Decal + Accent Gem
  const rMedal = 0.032 * S;
  const medalPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    medalPts.push([Math.cos(a) * rMedal, Math.sin(a) * rMedal]);
  }
  const medalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medalPts, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const medalMesh = markNamedPart(makeMesh('mortar_front_medallion', medalGeo, matBrass));
  medalMesh.position.set(0, L.bellyY - 0.006 * S, L.rBelly - 0.001 * S);
  mortarGroup.add(medalMesh);
  medalGeo.dispose();

  mountSurfaceDecal('mortar_crest_badge', medalMesh, matCrestDecal, [rMedal * 1.48, rMedal * 1.48], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: mortarGroup
  });

  const rearGem = makeMesh('mortar_rear_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matCrystal, false);
  rearGem.position.set(0, L.bellyY - 0.004 * S, -(L.rBelly + 0.004 * S));
  mortarGroup.add(rearGem);

  // 3. Articulated Heavy Marble Pestle (Zeroed pestle_pivot -> pestle_pose_offset)
  const pestlePivot = markNamedPart(mountPivotAtLocal('pestle_pivot', animGroup, [L.mortarOffsetX, L.pestlePivotY, 0], {
    role: 'pestle_rock',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-36, 36], y: [-180, 180], z: [-36, 36] },
    defaultOpenRatio: pestlePose
  }));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_pose_offset', {
    rot: [0, L.yawRad, -L.leanRad]
  });

  const pestlePairs = [
    [0, -L.rPestleTip],
    [L.rPestleTip * 0.62, -L.rPestleTip * 0.86],
    [L.rPestleTip * 0.96, -L.rPestleTip * 0.38],
    [L.rPestleTip, 0.004 * S],
    [L.rPestleTip * 0.86, L.pestleLen * 0.16],
    [L.rPestleWaist, L.pestleLen * 0.44],
    [L.rPestleWaist * 1.06, L.pestleLen * 0.64],
    [L.rPestlePommel * 0.96, L.pestleLen * 0.78],
    [L.rPestlePommel, L.pestleLen * 0.84],
    [L.rPestlePommel * 0.82, L.pestleLen * 0.90],
    [L.rPestlePommel * 0.42, L.pestleLen * 0.935],
    [0, L.pestleLen * 0.95]
  ];
  const pestleGeo = makeLatheProfile(pestlePairs, lodSeg(22, 14));
  const pestleMesh = markNamedPart(makeMesh('pestle_marble_body', pestleGeo, matMarble));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  // Unpolished Matte Grinding Cap on Pestle Tip (Stepped Cleanly +2mm)
  const tipCapPairs = [
    [0, -L.rPestleTip - 0.002 * S],
    [L.rPestleTip * 0.64, -L.rPestleTip * 0.86],
    [L.rPestleTip * 1.03, -L.rPestleTip * 0.36],
    [L.rPestleTip * 1.02, -0.002 * S],
    [L.rPestleTip * 0.92, 0.006 * S],
    [0, 0.006 * S]
  ];
  const tipCapGeo = makeLatheProfile(tipCapPairs, lodSeg(18, 12));
  const tipCapMesh = markNamedPart(makeMesh('pestle_grinding_tip', tipCapGeo, matMarbleGround));
  pestleOffset.add(tipCapMesh);
  tipCapGeo.dispose();

  // Brass Grip Band near Pestle Pommel
  const gripRingGeo = new THREE.TorusGeometry(L.rPestleWaist * 1.18, 0.0055 * S, 8, lodSeg(18, 12));
  const gripRing = markNamedPart(makeMesh('pestle_brass_ring', gripRingGeo, matBrass));
  gripRing.rotation.x = Math.PI * 0.5;
  gripRing.position.set(0, L.pestleLen * 0.68, 0);
  pestleOffset.add(gripRing);
  gripRingGeo.dispose();

  // 4. Optional Crushed Herb Mix, Fresh Botanical Sprigs & Alchemical Salt Crystals
  if (L.hasHerbMix) {
    const moundGeo = makeSmoothBlob(L.rInner * 0.54, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.34, scaleZ: 0.98, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('mortar_herb_mound', moundGeo, matSpice));
    moundMesh.position.set(-L.rInner * 0.14, L.innerFloorY + 0.015 * S, 0.012 * S);
    mortarGroup.add(moundMesh);
    moundGeo.dispose();

    const leafGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.55, scaleY: 0.18, scaleZ: 1.45, seed: 23 });
    const sprigs = [
      { id: 1, p0: [-L.rInner * 0.35, L.innerFloorY + 0.018 * S, 0.018 * S], p1: [-L.rInner * 0.62, L.bellyY + 0.015 * S, 0.032 * S], p2: [-L.rInner * 0.84, L.rimY + 0.012 * S, 0.044 * S], rotY: -0.6 },
      { id: 2, p0: [-L.rInner * 0.18, L.innerFloorY + 0.020 * S, -0.022 * S], p1: [-L.rInner * 0.44, L.bellyY + 0.008 * S, -0.048 * S], p2: [-L.rInner * 0.68, L.rimY - 0.004 * S, -0.062 * S], rotY: 2.2 },
      { id: 3, p0: [0.010 * S, L.innerFloorY + 0.018 * S, 0.028 * S], p1: [0.016 * S, L.bellyY - 0.005 * S, 0.056 * S], p2: [-0.010 * S, L.rimY - 0.016 * S, 0.068 * S], rotY: 0.25 }
    ];
    for (const sp of sprigs) {
      const stemGeo = makeTaperedTube([sp.p0, sp.p1, sp.p2], [0.0045 * S, 0.0036 * S, 0.0024 * S], 8, 6);
      const stem = makeMesh(`herb_sprig_stem_${sp.id}`, stemGeo, matHerb);
      mortarGroup.add(stem);
      stemGeo.dispose();

      const leaf = makeMesh(`herb_sprig_leaf_${sp.id}`, leafGeo, matHerb);
      leaf.position.set(sp.p2[0], sp.p2[1], sp.p2[2]);
      leaf.rotation.set(0.28 + (rand() - 0.5) * 0.2, sp.rotY, (rand() - 0.5) * 0.25);
      mortarGroup.add(leaf);
    }
    leafGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const shards = [
      [1, -L.rInner * 0.26, L.innerFloorY + 0.028 * S, 0.026 * S, 1.0],
      [2, -L.rInner * 0.08, L.innerFloorY + 0.032 * S, -0.028 * S, 0.85],
      [3, L.rInner * 0.14, L.innerFloorY + 0.025 * S, 0.032 * S, 0.78],
      [4, -L.rInner * 0.34, L.innerFloorY + 0.024 * S, -0.012 * S, 0.90]
    ];
    for (const [si, sx, sy, sz, sc] of shards) {
      const shard = makeMesh(`mortar_crystal_shard_${si}`, shardGeo, matCrystal, false);
      shard.position.set(sx, sy, sz);
      shard.scale.set(sc, sc * 1.25, sc);
      shard.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
      mortarGroup.add(shard);
    }
    shardGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', mortarGroup, [0, L.innerFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('pestle_grip', pestleOffset, [0, L.pestleLen * 0.58, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_trail'],
    provides: 'tool'
  });
  addSocket('top_stack', animGroup, [L.hasWoodBoard ? L.mortarOffsetX + L.rOuter + 0.045 * S : L.mortarOffsetX, L.hasWoodBoard ? (L.footPadH + L.boardH) : (L.mortarBaseY + L.rimY), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mortar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pestleOffset, {
    name: 'col_pestle',
    type: 'capsule',
    parentNode: pestlePivot,
    axis: 'y',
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