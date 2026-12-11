// Asset: wooden_knife_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan slanted hardwood knife block with 6 sculpted full-tang culinary knives, optional shears/honing steel, and pull-out whetstone drawer.
export const meta = {
  id: 'wooden_knife_block',
  name: 'Wooden Knife Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'culinary_station', 'customizable_colorway'],
  sceneTags: ['kitchen', 'knife_block', 'culinary', 'wood', 'crafting', 'prop', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary upper-left chef knife slot on the angled hardwood face',
    slot_2: 'Secondary middle utility slot on the angled hardwood face',
    interior_socket: 'Inside the pull-out lower whetstone drawer for small honing stones or pickups',
    top_stack: 'Flat top-rear hardwood shoulder for stacking kitchen timers or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'honey_bamboo', 'ebony_damascus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.19,
      min: 0.15,
      max: 0.25,
      step: 0.02
    },
    hasSideShears: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Warm Walnut Chef Set',
      values: { colorway: 'warm_walnut', accentColor: '', blockWidth: 0.19, hasSideShears: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Block',
      values: { colorway: 'honey_bamboo', accentColor: '', blockWidth: 0.15, hasSideShears: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ebony Master Block',
      values: { colorway: 'ebony_damascus', accentColor: '', blockWidth: 0.25, hasSideShears: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Kitchen Showcase',
      values: { colorway: 'ebony_damascus', accentColor: '#FF9E2C', blockWidth: 0.21, hasSideShears: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bamboo Essential Set',
      values: { colorway: 'honey_bamboo', accentColor: '#00E5FF', blockWidth: 0.23, hasSideShears: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'butcher_cutting_board',
    'wooden_spice_rack',
    'cast_iron_skillet',
    'ceramic_utensil_crock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'honey_bamboo', 'ebony_damascus'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.15, 0.25, 0.19);
  const hasSideShears = options.hasSideShears !== undefined ? Boolean(options.hasSideShears) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasSideShears, openAmount, nightMode, scale: scaleVal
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
    warm_walnut:    { wood: '#8B5A32', inlay: '#5C381E', handle: '#462A17', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#2C3138', stoneA: '#5A8AA8', stoneB: '#E6D8C3', glow: '#FF9E2C' },
    honey_bamboo:   { wood: '#D4A86A', inlay: '#A6783F', handle: '#6E4726', steel: '#CBD5DF', brass: '#C9963B', rubber: '#373D45', stoneA: '#6D8D7B', stoneB: '#EFE4CE', glow: '#FFE08A' },
    ebony_damascus: { wood: '#3D322C', inlay: '#6B4E3B', handle: '#25201E', steel: '#B4C0CE', brass: '#E2B657', rubber: '#1F2329', stoneA: '#4E6278', stoneB: '#D8CFC2', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const footH = 0.012 * S;
  const plinthW = blockW + 0.024 * S;
  const plinthH = 0.068 * S;
  const plinthD = 0.250 * S;
  const plinthTopY = footH + plinthH;
  const blockBaseY = plinthTopY - 0.006 * S;
  const blockH = 0.198 * S;
  const frontLipY = 0.044 * S;
  const frontZ = 0.106 * S;
  const peakZ = -0.046 * S;
  const rearZ = -0.114 * S;
  const drawerW = plinthW - 0.044 * S;
  const drawerH = plinthH - 0.040 * S;
  const drawerD = plinthD * 0.74;
  const drawerStroke = 0.125 * S;
  const drawerY = footH + plinthH * 0.5;
  const drawerFrontZ = plinthD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, blockW, footH, plinthW, plinthH, plinthD, plinthTopY, blockBaseY,
    blockH, frontLipY, frontZ, peakZ, rearZ,
    drawerW, drawerH, drawerD, drawerStroke, drawerY, drawerFrontZ, smooth
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matInlay = makeMat('mat_block_inlay', 'wood_natural', {
    color: pal.inlay, roughness: 0.76, metalness: 0.02
  });
  const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.64, metalness: 0.04
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSlotDark = makeMat('mat_slot_dark', 'secondary_trim', {
    color: '#1C1714', roughness: 0.90, metalness: 0.02
  });
  const matStoneA = makeMat('mat_whetstone_coarse', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.88, metalness: 0.01
  });
  const matStoneB = makeMat('mat_whetstone_fine', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.84, metalness: 0.01
  });
  const matOilGlass = makeMat('mat_oil_glass', 'glass_clear', {
    color: '#E09D46', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.74, depthWrite: false
  });
  const matCork = makeMat('mat_oil_cork', 'wood_natural', {
    color: '#C29563', roughness: 0.84, metalness: 0.01, microKind: 'cork'
  });
  const matAccentLed = makeMat('mat_block_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_inlay) matByName.mat_block_inlay.color.set(p.inlay);
    if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_whetstone_coarse) matByName.mat_whetstone_coarse.color.set(p.stoneA);
    if (matByName.mat_whetstone_fine) matByName.mat_whetstone_fine.color.set(p.stoneB);
    if (matByName.mat_block_led) {
      matByName.mat_block_led.color.set(gHex);
      setDayEmissive(matByName.mat_block_led, gHex, 0.16);
      setNightEmissive(matByName.mat_block_led, gHex, 1.40);
    }
  });

  // 1. Non-slip rubber feet & recessed plinth housing
  const footGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, L.footH * 0.65], [0.014 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`block_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), 0, sz * (L.plinthD * 0.5 - 0.026 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, L.plinthD * 0.82, 0.008 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('block_plinth', plinthGeo, matInlay));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.014 * S, 0.012 * S, L.plinthD - 0.016 * S, 0.004 * S, 1, L.smooth));
  const collarMesh = makeMesh('block_plinth_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.plinthTopY + 0.002 * S, -0.002 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.plinthW * 0.62, 0.0045 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledStrip = makeMesh('block_underglow_strip', ledStripGeo, matAccentLed, false);
  ledStrip.position.set(0, L.footH + 0.002 * S, L.plinthD * 0.5 - 0.012 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 2. Slanted sculpted hardwood knife block body (extruded along X: 2D (u=Z, v=Y))
  const blockProfile2D = [
    [L.frontZ, 0],
    [L.frontZ, L.frontLipY],
    [L.peakZ, L.blockH],
    [L.rearZ, L.blockH],
    [L.rearZ, 0]
  ];
  const blockGeo = makeBeveledExtrude(blockProfile2D, L.blockW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const blockMesh = markNamedPart(makeMesh('knife_block_body', blockGeo, matWood));
  blockMesh.position.set(0, L.blockBaseY, 0);
  animGroup.add(blockMesh);
  blockGeo.dispose();

  // Contrasting butcher-block flank inlays & top shoulder rail
  const sideInlayProfile2D = [
    [L.frontZ - 0.018 * S, 0.016 * S],
    [L.frontZ - 0.018 * S, L.frontLipY - 0.004 * S],
    [L.peakZ - 0.004 * S, L.blockH - 0.016 * S],
    [L.rearZ + 0.018 * S, L.blockH - 0.016 * S],
    [L.rearZ + 0.018 * S, 0.016 * S]
  ];
  const sideInlayGeo = makeBeveledExtrude(sideInlayProfile2D, 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  for (const sgn of [-1, 1]) {
    const inlay = makeMesh(`block_side_inlay_${sgn > 0 ? 'l' : 'r'}`, sideInlayGeo, matInlay);
    inlay.position.set(sgn * (L.blockW * 0.5 + 0.002 * S), L.blockBaseY, 0);
    animGroup.add(inlay);
  }
  sideInlayGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.016 * S, 0.010 * S, Math.abs(L.peakZ - L.rearZ) - 0.012 * S, 0.004 * S, 1, L.smooth));
  const topCap = makeMesh('block_top_shoulder_cap', topCapGeo, matBrass);
  topCap.position.set(0, L.blockBaseY + L.blockH + 0.002 * S, (L.peakZ + L.rearZ) * 0.5);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Front maker's plaque & decal + rear care badge for back_34 polish
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.58, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const frontPlaque = markNamedPart(makeMesh('block_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.blockBaseY + L.frontLipY * 0.52, L.frontZ + 0.003 * S);
  animGroup.add(frontPlaque);

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.54, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('block_rear_badge', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.blockBaseY + L.blockH * 0.62, L.rearZ - 0.003 * S);
  animGroup.add(rearPlate);

  const rearGripGeo = makeRecessedPanel(L.blockW * 0.44, 0.032 * S, 0.014 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearGrip = makeMesh('block_rear_finger_grip', rearGripGeo, matInlay);
  rearGrip.position.set(0, L.blockBaseY + L.blockH * 0.28, L.rearZ - 0.002 * S);
  animGroup.add(rearGrip);
  plaqueGeo.dispose(); rearPlateGeo.dispose(); rearGripGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_cutlery_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2017';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E2B3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN CUTLERY', w * 0.5, h * 0.42, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HAND-FORGED STEEL', w * 0.5, h * 0.72, w - 38);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('block_front_crest_decal', frontPlaque, matFrontDecal, [L.blockW * 0.52, 0.022 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_cutlery_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C278';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERIES IV · 06', w * 0.5, h * 0.38, w - 30);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('OIL HARDWOOD SEASONALLY', w * 0.5, h * 0.68, w - 30);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('block_rear_badge_decal', rearPlate, matRearDecal, [L.blockW * 0.48, 0.036 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 3. Angled knife-entry face coordinate frame (exact slope from P1 to P2)
  const faceDz = L.peakZ - L.frontZ;
  const faceDy = L.blockH - L.frontLipY;
  const faceLen = Math.hypot(faceDz, faceDy);
  const faceTiltX = Math.atan2(faceDy, -faceDz); // angle of outward normal from +Z toward +Y (~45 deg)
  const faceMidY = L.blockBaseY + (L.frontLipY + L.blockH) * 0.5;
  const faceMidZ = (L.frontZ + L.peakZ) * 0.5;

  const faceGroup = makeGroup('knife_slot_face_group');
  faceGroup.position.set(0, faceMidY, faceMidZ);
  // Local +Y runs outward along the knife handle extraction axis; local +Z runs down the sloped face
  faceGroup.rotation.set(Math.PI * 0.5 - faceTiltX, 0, 0);
  animGroup.add(faceGroup);

  // Sculpted perimeter frame around the slotted front face
  const faceRimGeo = makeRecessedPanel(L.blockW - 0.014 * S, 0.012 * S, faceLen - 0.018 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
  const faceRim = makeMesh('block_slot_face_rim', faceRimGeo, matInlay);
  faceRim.position.set(0, 0.001 * S, 0);
  faceGroup.add(faceRim);
  faceRimGeo.dispose();

  // Helper inside buildAsset: builds a sculpted full-tang culinary knife seated in its recessed slot
  const rRivet = 0.0032 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  function addSeatedKnife(name, cfg) {
    const kGroup = makeGroup(name);
    const microYaw = (rand() - 0.5) * 0.025;
    kGroup.position.set(cfg.x, 0.002 * S, cfg.zFace);
    kGroup.rotation.set(0, microYaw, 0);
    faceGroup.add(kGroup);

    // Dark recessed blade slot kerf on the block face
    const kerfGeo = makeRoundedBox(cfg.slotW, 0.007 * S, cfg.slotLen, 0.0015 * S, 1, 2.4);
    const kerf = makeMesh(`${name}_slot_kerf`, kerfGeo, matSlotDark, false);
    kerf.position.set(0, -0.001 * S, 0);
    kGroup.add(kerf);
    kerfGeo.dispose();

    // Exposed stainless-steel blade heel peeking out of the slot
    const bladeHeelGeo = makeRoundedBox(cfg.bladeThick, cfg.heelExpose + 0.018 * S, cfg.bladeWidth, 0.0014 * S, 1, 2.5);
    const bladeHeel = makeMesh(`${name}_blade_heel`, bladeHeelGeo, matSteel);
    bladeHeel.position.set(0, cfg.heelExpose * 0.5 - 0.007 * S, 0);
    kGroup.add(bladeHeel);
    bladeHeelGeo.dispose();

    // Sculpted forged steel bolster collar
    const bolsterH = 0.014 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.handleW * 1.06, bolsterH, cfg.handleD * 1.08, 0.0035 * S, 2, 2.5));
    const bolster = makeMesh(`${name}_bolster`, bolsterGeo, cfg.brassBolster ? matBrass : matSteel);
    bolster.position.set(0, cfg.heelExpose + bolsterH * 0.45, cfg.handleOffsetZ || 0);
    kGroup.add(bolster);
    bolsterGeo.dispose();

    // Contoured hardwood ergonomic handle with slight palm swell
    const handleGeo = makeRoundedBox(cfg.handleW, cfg.handleLen, cfg.handleD, 0.0055 * S, 2, 2.4, 1.08);
    const handle = markNamedPart(makeMesh(`${name}_handle`, handleGeo, matHandle));
    const handleCenterY = cfg.heelExpose + bolsterH * 0.85 + cfg.handleLen * 0.5;
    handle.position.set(0, handleCenterY, cfg.handleOffsetZ || 0);
    kGroup.add(handle);
    handleGeo.dispose();

    // Full-tang exposed steel spine strip
    const tangGeo = makeRoundedBox(cfg.bladeThick * 1.15, cfg.handleLen - 0.004 * S, cfg.handleD + 0.0018 * S, 0.0012 * S, 1, 2.4);
    const tang = makeMesh(`${name}_full_tang`, tangGeo, matSteel);
    tang.position.set(0, handleCenterY, cfg.handleOffsetZ || 0);
    kGroup.add(tang);
    tangGeo.dispose();

    // 3x chunky rivets on both sides of the handle
    for (const [rIdx, ryFrac] of [[-0.28], [0.0], [0.28]].map((v, idx) => [idx + 1, v[0]])) {
      for (const sx of [-1, 1]) {
        const rv = makeMesh(`${name}_rivet_${rIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, cfg.brassBolster ? matBrass : matSteel, false);
        rv.position.set(sx * (cfg.handleW * 0.5 + 0.0005 * S), handleCenterY + ryFrac * cfg.handleLen, cfg.handleOffsetZ || 0);
        kGroup.add(rv);
      }
    }

    // Rounded metal pommel butt cap
    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.handleW * 1.04, 0.009 * S, cfg.handleD * 1.06, 0.003 * S, 1, 2.5));
    const pommel = makeMesh(`${name}_pommel`, pommelGeo, cfg.brassBolster ? matBrass : matSteel);
    pommel.position.set(0, cfg.heelExpose + bolsterH * 0.85 + cfg.handleLen + 0.002 * S, cfg.handleOffsetZ || 0);
    kGroup.add(pommel);
    pommelGeo.dispose();
  }

  const colSpreadX = L.blockW * 0.28;
  // Row 1 (Upper): Chef's Knife (L) & Bread Knife (R)
  addSeatedKnife('knife_chef', {
    x: -colSpreadX, zFace: -faceLen * 0.27,
    slotW: 0.007 * S, slotLen: 0.048 * S, bladeThick: 0.0036 * S, bladeWidth: 0.042 * S,
    heelExpose: 0.018 * S, handleW: 0.020 * S, handleD: 0.028 * S, handleLen: 0.118 * S,
    handleOffsetZ: -0.004 * S, brassBolster: true
  });
  addSeatedKnife('knife_bread', {
    x: colSpreadX, zFace: -faceLen * 0.26,
    slotW: 0.0065 * S, slotLen: 0.036 * S, bladeThick: 0.0032 * S, bladeWidth: 0.030 * S,
    heelExpose: 0.015 * S, handleW: 0.018 * S, handleD: 0.025 * S, handleLen: 0.112 * S,
    handleOffsetZ: -0.002 * S, brassBolster: false
  });

  // Row 2 (Middle): Santoku Knife (L) & Utility Knife (R)
  addSeatedKnife('knife_santoku', {
    x: -colSpreadX * 0.96, zFace: 0.004 * S,
    slotW: 0.0068 * S, slotLen: 0.044 * S, bladeThick: 0.0034 * S, bladeWidth: 0.038 * S,
    heelExpose: 0.014 * S, handleW: 0.019 * S, handleD: 0.026 * S, handleLen: 0.104 * S,
    handleOffsetZ: -0.003 * S, brassBolster: true
  });
  addSeatedKnife('knife_utility', {
    x: colSpreadX * 0.96, zFace: 0.006 * S,
    slotW: 0.006 * S, slotLen: 0.030 * S, bladeThick: 0.0028 * S, bladeWidth: 0.024 * S,
    heelExpose: 0.012 * S, handleW: 0.016 * S, handleD: 0.022 * S, handleLen: 0.096 * S,
    handleOffsetZ: 0, brassBolster: false
  });

  // Row 3 (Lower): Twin Paring / Steak Knives
  addSeatedKnife('knife_paring_l', {
    x: -colSpreadX * 0.92, zFace: faceLen * 0.28,
    slotW: 0.0055 * S, slotLen: 0.024 * S, bladeThick: 0.0025 * S, bladeWidth: 0.019 * S,
    heelExpose: 0.010 * S, handleW: 0.014 * S, handleD: 0.019 * S, handleLen: 0.084 * S,
    handleOffsetZ: 0, brassBolster: true
  });
  addSeatedKnife('knife_paring_r', {
    x: colSpreadX * 0.92, zFace: faceLen * 0.28,
    slotW: 0.0055 * S, slotLen: 0.024 * S, bladeThick: 0.0025 * S, bladeWidth: 0.019 * S,
    heelExpose: 0.010 * S, handleW: 0.014 * S, handleD: 0.019 * S, handleLen: 0.084 * S,
    handleOffsetZ: 0, brassBolster: true
  });

  // 4. Optional Structure Knob: Honing Steel Rod + Kitchen Shears + Side Magnetic Strip
  if (hasSideShears) {
    // Center-top Honing Steel Rod
    const steelGroup = makeGroup('honing_steel_rod');
    steelGroup.position.set(0, 0.002 * S, -faceLen * 0.29);
    faceGroup.add(steelGroup);

    const rSteelHole = 0.0075 * S;
    const steelHole = makeMesh('honing_slot_ring', new THREE.TorusGeometry(rSteelHole, 0.0022 * S, 8, 12), matBrass, false);
    steelHole.rotation.x = Math.PI * 0.5;
    steelHole.position.set(0, 0.001 * S, 0);
    steelGroup.add(steelHole);

    const rodGeo = makeLatheProfile([
      [0, -0.015 * S], [0.0046 * S, -0.015 * S], [0.0046 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const rodMesh = makeMesh('honing_rod_shaft', rodGeo, matSteel);
    steelGroup.add(rodMesh);
    rodGeo.dispose();

    const guardGeo = makeLatheProfile([
      [0, 0.024 * S], [0.014 * S, 0.024 * S], [0.015 * S, 0.032 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const guardMesh = makeMesh('honing_guard', guardGeo, matBrass);
    steelGroup.add(guardMesh);
    guardGeo.dispose();

    const hHandleGeo = makeLatheProfile([
      [0, 0.035 * S], [0.010 * S, 0.036 * S], [0.0125 * S, 0.075 * S], [0.0115 * S, 0.128 * S], [0.008 * S, 0.138 * S], [0, 0.140 * S]
    ], 12);
    const hHandleMesh = markNamedPart(makeMesh('honing_handle', hHandleGeo, matHandle));
    steelGroup.add(hHandleMesh);
    hHandleGeo.dispose();

    const rLoop = 0.008 * S;
    const hangLoop = makeMesh('honing_hang_loop', new THREE.TorusGeometry(rLoop, 0.002 * S, 8, 12), matSteel);
    hangLoop.position.set(0, 0.146 * S, 0);
    steelGroup.add(hangLoop);

    // Center-lower Kitchen Shears
    const shearGroup = makeGroup('kitchen_shears');
    shearGroup.position.set(0, 0.002 * S, faceLen * 0.18);
    faceGroup.add(shearGroup);

    const shearKerf = makeMesh('shears_slot_kerf', makeRoundedBox(0.018 * S, 0.007 * S, 0.026 * S, 0.002 * S, 1, 2.4), matSlotDark, false);
    shearKerf.position.set(0, -0.001 * S, 0);
    shearGroup.add(shearKerf);

    const shearPivotGeo = makeRoundedBox(0.011 * S, 0.036 * S, 0.018 * S, 0.003 * S, 1, 2.4);
    const shearPivotBody = markNamedPart(makeMesh('shears_pivot_body', shearPivotGeo, matSteel));
    shearPivotBody.position.set(0, 0.010 * S, 0);
    shearGroup.add(shearPivotBody);
    shearPivotGeo.dispose();

    const shearScrew = makeMesh('shears_pivot_screw', rivetGeo, matBrass, false);
    shearScrew.position.set(0.006 * S, 0.016 * S, 0);
    shearGroup.add(shearScrew);

    const rShearLoop = 0.016 * S;
    const loopGeo = new THREE.TorusGeometry(rShearLoop, 0.0048 * S, 8, 14);
    for (const [sIdx, szSign, scZ] of [[1, -1, 1.0], [2, 1, 1.22]]) {
      const shLoop = makeMesh(`shears_loop_${sIdx}`, loopGeo, matRubber);
      shLoop.rotation.y = Math.PI * 0.5;
      shLoop.scale.set(scZ, 1.15, 1.0);
      shLoop.position.set(0, 0.056 * S, szSign * 0.019 * S);
      shearGroup.add(shLoop);

      const tangBar = makeTaperedTube(
        [[0, 0.024 * S, szSign * 0.005 * S], [0, 0.042 * S, szSign * 0.015 * S]],
        [0.004 * S, 0.0045 * S], 6, 8, { profile: 'strap', aspect: 0.7 }
      );
      shearGroup.add(makeMesh(`shears_shank_${sIdx}`, tangBar, matSteel));
      tangBar.dispose();
    }
    loopGeo.dispose();

    // Asymmetric Magnetic Side Utility Bar on +X Flank
    const magBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.135 * S, 0.003 * S, 1, 2.5));
    const magBar = markNamedPart(makeMesh('block_magnetic_side_bar', magBarGeo, matSteel));
    magBar.position.set(L.blockW * 0.5 + 0.006 * S, L.blockBaseY + 0.088 * S, -0.022 * S);
    magBar.rotation.x = -0.32;
    animGroup.add(magBar);
    magBarGeo.dispose();

    for (const [mIdx, mzOff] of [[1, -0.052 * S], [2, 0.052 * S]]) {
      const mRiv = makeMesh(`block_mag_rivet_${mIdx}`, rivetGeo, matBrass, false);
      mRiv.position.set(L.blockW * 0.5 + 0.013 * S, L.blockBaseY + 0.088 * S - mzOff * Math.sin(-0.32), -0.022 * S + mzOff * Math.cos(-0.32));
      animGroup.add(mRiv);
    }
  }
  rivetGeo.dispose();

  // 5. Pull-Out Lower Whetstone & Honing Drawer (prismatic_slide, Zeroed Rest Pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.drawerY, L.drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH * 0.74, 0.003 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.014 * S, 0.004 * S, 2, L.smooth));
  const drawerFront = makeMesh('drawer_front_panel', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.004 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.42, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const drawerPull = makeMesh('drawer_brass_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.016 * S);
  drawerOff.add(drawerPull);
  drawerPullGeo.dispose();

  const ledPip = makeMesh('drawer_status_pip', new THREE.SphereGeometry(0.0035 * S, 8, 6), matAccentLed, false);
  ledPip.position.set(L.drawerW * 0.34, 0, 0.012 * S);
  drawerOff.add(ledPip);

  // Dual-grit whetstone + blade oil bottle seated inside the hollow drawer
  const stoneW = Math.min(L.drawerW * 0.52, 0.052 * S);
  const stoneD = L.drawerD * 0.68;
  const cradleGeo = makeRoundedBox(stoneW + 0.008 * S, 0.006 * S, stoneD + 0.008 * S, 0.002 * S, 1, 2.4);
  const cradle = makeMesh('whetstone_rubber_cradle', cradleGeo, matRubber);
  cradle.position.set(-L.drawerW * 0.16, -L.drawerH * 0.24, -L.drawerD * 0.52);
  drawerOff.add(cradle);
  cradleGeo.dispose();

  const stoneBaseGeo = makeRoundedBox(stoneW, 0.007 * S, stoneD, 0.002 * S, 1, 2.5);
  const stoneCoarse = makeMesh('whetstone_coarse_layer', stoneBaseGeo, matStoneA);
  stoneCoarse.position.set(-L.drawerW * 0.16, -L.drawerH * 0.12, -L.drawerD * 0.52);
  const stoneFine = makeMesh('whetstone_fine_layer', stoneBaseGeo, matStoneB);
  stoneFine.position.set(-L.drawerW * 0.16, -L.drawerH * 0.01, -L.drawerD * 0.52);
  drawerOff.add(stoneCoarse, stoneFine);
  stoneBaseGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.012 * S, 0.018 * S], [0.006 * S, 0.025 * S], [0.006 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const bottle = makeMesh('honing_oil_bottle', bottleGeo, matOilGlass);
  bottle.position.set(L.drawerW * 0.28, -L.drawerH * 0.16, -L.drawerD * 0.36);
  bottle.rotation.x = Math.PI * 0.5;
  bottle.rotation.z = 0.22;
  const corkGeo = makeLatheProfile([
    [0, 0.031 * S], [0.0055 * S, 0.031 * S], [0.0065 * S, 0.039 * S], [0, 0.039 * S]
  ], 8);
  const cork = makeMesh('honing_oil_cork', corkGeo, matCork);
  cork.position.copy(bottle.position);
  cork.rotation.copy(bottle.rotation);
  drawerOff.add(bottle, cork);
  bottleGeo.dispose(); corkGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('slot_1', faceGroup, [-colSpreadX, 0.14 * S, -faceLen * 0.27], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });
  addSocket('slot_2', faceGroup, [colSpreadX * 0.96, 0.12 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('interior_socket', drawerOff, [0, -0.004 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.blockBaseY + L.blockH + 0.008 * S, (L.peakZ + L.rearZ) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_knife_block_main',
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