// Asset: quill_and_inkwell_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Tabletop scribe stand with recessed wood tray, crystal inkwell with hinged brass lid, sculpted feather quill, and optional wax seal kit.

export const meta = {
  id: 'quill_and_inkwell_stand',
  name: 'Quill and Inkwell Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'scribe_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'study', 'scribe', 'quill', 'inkwell', 'desk', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crystal inkwell cavity for arcane ink VFX or dipping',
    top_stack: 'Top finial of closed inkwell lid for small charms or status VFX',
    slot_1: 'Front recessed pen trough for spare quills, sealing wax, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'arcane_obsidian', 'ivory_scholar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    hasWaxSealKit: {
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
      label: 'Royal Mahogany Stand',
      values: { colorway: 'royal_mahogany', accentColor: '', trayWidth: 0.38, hasWaxSealKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scholar Tray',
      values: { colorway: 'ivory_scholar', accentColor: '', trayWidth: 0.32, hasWaxSealKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chancellor Desk Set',
      values: { colorway: 'royal_mahogany', accentColor: '', trayWidth: 0.48, hasWaxSealKit: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Enchanted Inkwell',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', trayWidth: 0.40, hasWaxSealKit: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Obsidian Stand',
      values: { colorway: 'arcane_obsidian', accentColor: '#FF9E2C', trayWidth: 0.44, hasWaxSealKit: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wax_sealed_parchment_scroll',
    'antique_brass_desk_lamp',
    'leather_bound_spellbook',
    'medieval_scribe_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeDiamondBlade, makeFeatherGeo,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'arcane_obsidian', 'ivory_scholar'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.32, 0.48, 0.38);
  const hasWaxSealKit = options.hasWaxSealKit !== undefined ? Boolean(options.hasWaxSealKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasWaxSealKit, openAmount, nightMode, scale: scaleVal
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
    royal_mahogany: {
      wood: '#7A4226', brass: '#D4A24C', steel: '#4A525E', felt: '#7A232E',
      feather: '#FFF6E5', featherTip: '#C93B4B', wax: '#B82936',
      ink: '#1E2A4A', gem: '#FF3B6B'
    },
    arcane_obsidian: {
      wood: '#3A3E4A', brass: '#B8C4D0', steel: '#2A303A', felt: '#2C244A',
      feather: '#D8ECFF', featherTip: '#2F6FD6', wax: '#5D3FD3',
      ink: '#1A3A52', gem: '#00E5FF'
    },
    ivory_scholar: {
      wood: '#9C6B3F', brass: '#D9A74A', steel: '#525964', felt: '#2E6F40',
      feather: '#F5EFE2', featherTip: '#3B8C5A', wax: '#C94B3B',
      ink: '#243B32', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const gemHex = resolveHex(accentColor, pal.gem);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.35);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = 0.23 * S;
  const trayH = 0.036 * S;
  const footH = 0.018 * S;
  const trayBorder = 0.020 * S;
  const trayRecess = trayH * 0.48;
  const trayCenterY = footH + trayH * 0.5;
  const trayTopY = footH + trayH;
  const trayFloorY = trayTopY - trayRecess;
  const backRailH = 0.028 * S;
  const backRailZ = -trayD * 0.5 + 0.010 * S;

  const inkX = -trayW * 0.21;
  const inkZ = -0.018 * S;
  const rInkBase = 0.046 * S;
  const rInkBelly = 0.041 * S;
  const rInkNeck = 0.023 * S;
  const rInkCollar = 0.027 * S;
  const inkPotH = 0.082 * S;
  const lidHingeY = trayFloorY + 0.095 * S;
  const lidHingeZ = inkZ - rInkCollar;
  const lidDomeH = 0.026 * S;

  const quillX = trayW * 0.24;
  const quillZ = -0.020 * S;
  const rCupBase = 0.025 * S;
  const cupH = 0.054 * S;

  const penTroughZ = 0.064 * S;
  const stampX = 0.010 * S;
  const stampZ = -0.028 * S;
  const rStampBase = 0.016 * S;
  const waxSealX = -trayW * 0.22;
  const waxSealZ = 0.065 * S;
  const rWaxSeal = 0.018 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, trayBorder, trayRecess, trayCenterY, trayTopY, trayFloorY,
    backRailH, backRailZ, inkX, inkZ, rInkBase, rInkBelly, rInkNeck, rInkCollar, inkPotH,
    lidHingeY, lidHingeZ, lidDomeH, quillX, quillZ, rCupBase, cupH,
    penTroughZ, stampX, stampZ, rStampBase, waxSealX, waxSealZ, rWaxSeal
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matFeather = makeMat('mat_quill_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matFeatherTip = makeMat('mat_quill_tip', 'secondary_trim', {
    color: pal.featherTip, roughness: 0.56, metalness: 0.04
  });
  const matWax = makeMat('mat_seal_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.44, metalness: 0.03
  });
  const matGlass = makeMat('mat_inkwell_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matInk = makeMat('mat_ink_liquid', 'emissive_core', {
    color: pal.ink, roughness: 0.12, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_lid_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
    if (matByName.mat_quill_feather) matByName.mat_quill_feather.color.set(p.feather);
    if (matByName.mat_quill_tip) matByName.mat_quill_tip.color.set(p.featherTip);
    if (matByName.mat_seal_wax) matByName.mat_seal_wax.color.set(p.wax);
    if (matByName.mat_ink_liquid) {
      matByName.mat_ink_liquid.color.set(p.ink);
      setDayEmissive(matByName.mat_ink_liquid, gHex, 0.08);
      setNightEmissive(matByName.mat_ink_liquid, gHex, 1.15);
    }
    if (matByName.mat_lid_gem) {
      matByName.mat_lid_gem.color.set(gHex);
      setDayEmissive(matByName.mat_lid_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_lid_gem, gHex, 1.40);
    }
  });

  // 1. Primary Carved Wooden Tray & Velvet Liner
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('stand_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.trayCenterY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const feltGeo = makeRoundedBox(
    L.trayW - L.trayBorder * 2.15, 0.005 * S, L.trayD - L.trayBorder * 2.15,
    0.002 * S, 1, smooth
  );
  const feltMesh = markNamedPart(makeMesh('stand_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.trayFloorY + 0.0015 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // 2. Turned Brass Feet, Corner Brackets, Rivets & Side Handles
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, 0.007 * S],
    [0.018 * S, L.footH], [0.015 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.trayH + 0.006 * S, 0.028 * S, 0.005 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.028 * S), 0, sz * (L.trayD * 0.5 - 0.028 * S));
      animGroup.add(foot);

      const corner = makeMesh(`stand_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.009 * S), L.trayCenterY, sz * (L.trayD * 0.5 - 0.009 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`stand_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.trayTopY + 0.003 * S, sz * (L.trayD * 0.5 - 0.008 * S));
      animGroup.add(rivet);
    }

    const handle = makeMesh(`stand_side_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matBrass);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.trayCenterY, 0);
    animGroup.add(handle);
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Rear Sculpted Back Rail & Brass Finials (Back-3/4 Polish)
  const backRailGeo = makeBeveledExtrude([
    [-L.trayW * 0.44, 0], [L.trayW * 0.44, 0],
    [L.trayW * 0.42, L.backRailH * 0.72], [L.trayW * 0.16, L.backRailH * 0.86],
    [0, L.backRailH * 1.18], [-L.trayW * 0.16, L.backRailH * 0.86],
    [-L.trayW * 0.42, L.backRailH * 0.72]
  ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 });
  const backRail = markNamedPart(makeMesh('stand_back_rail', backRailGeo, matWood));
  backRail.position.set(0, L.trayTopY - 0.006 * S, L.backRailZ);
  animGroup.add(backRail);
  backRailGeo.dispose();

  const backTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.82, 0.006 * S, 0.009 * S, 0.002 * S, 1, smooth));
  const backTrim = makeMesh('stand_back_trim', backTrimGeo, matBrass);
  backTrim.position.set(0, L.trayTopY + L.backRailH * 0.56, L.backRailZ - 0.006 * S);
  animGroup.add(backTrim);
  backTrimGeo.dispose();

  const railFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.010 * S, 0.006 * S], [0.006 * S, 0.013 * S],
    [0.011 * S, 0.022 * S], [0.005 * S, 0.030 * S], [0, 0.033 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`stand_rear_finial_${sx > 0 ? 'l' : 'r'}`, railFinialGeo, matBrass);
    fin.position.set(sx * (L.trayW * 0.41), L.trayTopY + L.backRailH * 0.45, L.backRailZ);
    animGroup.add(fin);
  }
  railFinialGeo.dispose();

  // Front Brass Plaque & Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.009 * S, 0.0025 * S, 2, smooth));
  const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.trayCenterY, L.trayD * 0.5 + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCRIPTORIUM', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('stand_front_plaque_decal', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.017 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Front Twin Brass Pen-Rest Cradles
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S],
    [0.006 * S, 0.016 * S], [0, 0.009 * S], [-0.006 * S, 0.016 * S], [-0.012 * S, 0.016 * S]
  ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  for (const [ci, cx] of [[1, -0.022 * S], [2, 0.068 * S]]) {
    const cradle = makeMesh(`stand_pen_cradle_${ci}`, cradleGeo, matBrass);
    cradle.position.set(cx, L.trayFloorY - 0.003 * S, L.penTroughZ);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 3. Faceted Crystal Inkwell, Inner Ink Liquid & Hinged Brass Lid
  const inkPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [L.rInkBase, -0.008 * S], [L.rInkBase, 0.006 * S],
    [L.rInkBase * 0.90, 0.014 * S], [0, 0.014 * S]
  ], 16));
  const inkPlinth = markNamedPart(makeMesh('inkwell_plinth', inkPlinthGeo, matBrass));
  inkPlinth.position.set(L.inkX, L.trayFloorY, L.inkZ);
  animGroup.add(inkPlinth);
  inkPlinthGeo.dispose();

  const inkPotRaw = makeLatheProfile([
    [0, 0], [L.rInkBelly * 0.88, 0], [L.rInkBelly, 0.014 * S],
    [L.rInkBelly * 0.98, 0.048 * S], [L.rInkBelly * 0.72, 0.066 * S],
    [L.rInkNeck, 0.072 * S], [L.rInkNeck, L.inkPotH], [0, L.inkPotH]
  ], 8);
  const inkPotGeo = makeFaceted(inkPotRaw);
  const inkPotMesh = markNamedPart(makeMesh('inkwell_crystal_body', inkPotGeo, matGlass, false));
  inkPotMesh.position.set(L.inkX, L.trayFloorY + 0.010 * S, L.inkZ);
  animGroup.add(inkPotMesh);
  inkPotGeo.dispose();

  const inkLiquidGeo = makeLatheProfile([
    [0, 0], [L.rInkBelly * 0.76, 0], [L.rInkBelly * 0.82, 0.010 * S],
    [L.rInkBelly * 0.80, 0.042 * S], [L.rInkBelly * 0.68, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const inkLiquid = markNamedPart(makeMesh('inkwell_ink_liquid', inkLiquidGeo, matInk, false));
  inkLiquid.position.set(L.inkX, L.trayFloorY + 0.015 * S, L.inkZ);
  animGroup.add(inkLiquid);
  inkLiquidGeo.dispose();

  const inkCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rInkCollar * 0.92, 0], [L.rInkCollar, 0.005 * S],
    [L.rInkCollar, 0.013 * S], [L.rInkCollar * 0.88, 0.016 * S], [0, 0.016 * S]
  ], 16));
  const inkCollar = markNamedPart(makeMesh('inkwell_neck_collar', inkCollarGeo, matBrass));
  inkCollar.position.set(L.inkX, L.trayFloorY + 0.080 * S, L.inkZ);
  animGroup.add(inkCollar);
  inkCollarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, smooth));
  const hingeKnuckle = makeMesh('inkwell_hinge_knuckle', hingeKnuckleGeo, matSteel);
  hingeKnuckle.position.set(L.inkX, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.inkX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rInkCollar * 1.04, 0], [L.rInkCollar * 1.04, 0.006 * S],
    [L.rInkCollar * 0.86, 0.016 * S], [L.rInkCollar * 0.45, L.lidDomeH], [0, L.lidDomeH]
  ], 16));
  const lidDome = markNamedPart(makeMesh('inkwell_lid_dome', lidDomeGeo, matBrass));
  lidDome.position.set(0, 0, L.rInkCollar);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.005 * S, 0.007 * S], [0.010 * S, 0.012 * S], [0, 0.014 * S]
  ], 10));
  const lidFinial = makeMesh('inkwell_lid_finial', lidFinialGeo, matBrass);
  lidFinial.position.set(0, L.lidDomeH - 0.002 * S, L.rInkCollar);
  lidOffset.add(lidFinial);
  lidFinialGeo.dispose();

  const lidGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const lidGem = markNamedPart(makeMesh('inkwell_lid_gem', lidGemGeo, matGem, false));
  lidGem.position.set(0, L.lidDomeH + 0.016 * S, L.rInkCollar);
  lidOffset.add(lidGem);
  lidGemGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, smooth));
  const thumbTab = makeMesh('inkwell_lid_tab', thumbTabGeo, matBrass);
  thumbTab.position.set(0, 0.004 * S, L.rInkCollar * 2.0 + 0.003 * S);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  // 4. Fluted Brass Quill Cup & Sculpted Feather Quill
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [L.rCupBase, -0.008 * S], [L.rCupBase, 0.008 * S],
    [L.rCupBase * 0.66, 0.020 * S], [L.rCupBase * 0.78, L.cupH * 0.78],
    [L.rCupBase * 0.92, L.cupH], [0, L.cupH]
  ], 14));
  const cupMesh = markNamedPart(makeMesh('quill_holder_cup', cupGeo, matBrass));
  cupMesh.position.set(L.quillX, L.trayFloorY, L.quillZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const cupBand = makeMesh('quill_cup_band', new THREE.TorusGeometry(L.rCupBase * 0.80, 0.0035 * S, 8, 16), matSteel);
  cupBand.rotation.x = Math.PI * 0.5;
  cupBand.position.set(L.quillX, L.trayFloorY + L.cupH * 0.76, L.quillZ);
  animGroup.add(cupBand);

  const quillPivot = markNamedPart(mountPivotAtLocal('quill_pivot', animGroup, [L.quillX, L.trayFloorY + L.cupH * 0.86, L.quillZ], {
    role: 'quill_tilt',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] }
  }));
  const quillOffset = makeOffsetGroup(quillPivot, 'quill_pose_offset', { rot: [-0.14, 0.22, -0.26] });

  const nibGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.036 * S, 0.008 * S, 0.011 * S, 0.003 * S, 0.35));
  const nibMesh = markNamedPart(makeMesh('quill_metal_nib', nibGeo, matSteel));
  nibMesh.rotation.z = Math.PI;
  nibMesh.position.set(0, -0.004 * S, 0);
  quillOffset.add(nibMesh);
  nibGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.0075 * S, 0.018 * S], [0.0055 * S, 0.030 * S], [0, 0.030 * S]
  ], 10));
  const ferrule = makeMesh('quill_brass_ferrule', ferruleGeo, matBrass);
  ferrule.position.set(0, -0.006 * S, 0);
  quillOffset.add(ferrule);
  ferruleGeo.dispose();

  const rachisGeo = makeTaperedTube([
    [0, 0.016 * S, 0],
    [0.006 * S, 0.085 * S, -0.004 * S],
    [0.016 * S, 0.165 * S, -0.010 * S],
    [0.028 * S, 0.245 * S, -0.014 * S]
  ], [0.0048 * S, 0.0038 * S, 0.0026 * S, 0.0014 * S], 14, 8);
  const rachisMesh = markNamedPart(makeMesh('quill_rachis_shaft', rachisGeo, matFeather));
  quillOffset.add(rachisMesh);
  rachisGeo.dispose();

  const vaneGeo = makeFeatherGeo(0.188 * S, 0.058 * S, 0.0075 * S, {
    segL: 7, ringPts: 8, droop: 0.018 * S, curveX: 0.012 * S,
    side: 'r', asymmetry: 0.34, tipSharpness: 0.85, style: 'avian_organic'
  });
  const vaneMesh = markNamedPart(makeMesh('quill_feather_vane', vaneGeo, matFeather));
  vaneMesh.position.set(0.005 * S, 0.068 * S, -0.003 * S);
  vaneMesh.rotation.set(-Math.PI * 0.5 - 0.06, 0.18, -0.10);
  quillOffset.add(vaneMesh);
  vaneGeo.dispose();

  const tuftGeo = makeFeatherGeo(0.072 * S, 0.028 * S, 0.006 * S, {
    segL: 5, ringPts: 6, droop: 0.008 * S, curveX: -0.005 * S,
    side: 'l', asymmetry: 0.28, tipSharpness: 0.78, style: 'avian_organic'
  });
  const tuftMesh = makeMesh('quill_accent_tuft', tuftGeo, matFeatherTip);
  tuftMesh.position.set(0.003 * S, 0.056 * S, 0.003 * S);
  tuftMesh.rotation.set(-Math.PI * 0.5 - 0.04, -0.14, 0.08);
  quillOffset.add(tuftMesh);
  tuftGeo.dispose();

  const quillRing = makeMesh('quill_gold_band', new THREE.TorusGeometry(0.0062 * S, 0.0022 * S, 6, 12), matBrass);
  quillRing.rotation.x = Math.PI * 0.5;
  quillRing.position.set(0.002 * S, 0.044 * S, -0.001 * S);
  quillOffset.add(quillRing);

  // 5. Optional Wax Seal Kit (Structure Knob)
  if (hasWaxSealKit) {
    const stampHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.004 * S], [L.rStampBase, -0.004 * S], [L.rStampBase, 0.006 * S],
      [L.rStampBase * 0.62, 0.016 * S], [0.007 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const stampHead = markNamedPart(makeMesh('wax_seal_stamp_head', stampHeadGeo, matBrass));
    stampHead.position.set(L.stampX, L.trayFloorY, L.stampZ);
    animGroup.add(stampHead);
    stampHeadGeo.dispose();

    const stampHandleGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.011 * S, 0.018 * S], [0.008 * S, 0.032 * S],
      [0.014 * S, 0.048 * S], [0.011 * S, 0.060 * S], [0, 0.064 * S]
    ], 12);
    const stampHandle = markNamedPart(makeMesh('wax_seal_stamp_handle', stampHandleGeo, matWood));
    stampHandle.position.set(L.stampX, L.trayFloorY + 0.019 * S, L.stampZ);
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();

    const waxStickGeo = makeRoundedBox(0.112 * S, 0.013 * S, 0.013 * S, 0.003 * S, 2, smooth);
    const waxStick = markNamedPart(makeMesh('sealing_wax_stick', waxStickGeo, matWax));
    waxStick.position.set(0.022 * S, L.trayFloorY + 0.014 * S, L.penTroughZ);
    animGroup.add(waxStick);
    waxStickGeo.dispose();

    const waxDripGeo = makeSmoothBlob(0.009 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 11
    });
    const waxDrip = makeMesh('sealing_wax_drip', waxDripGeo, matWax);
    waxDrip.position.set(-0.034 * S, L.trayFloorY + 0.013 * S, L.penTroughZ);
    animGroup.add(waxDrip);
    waxDripGeo.dispose();

    const medallionGeo = makeLatheProfile([
      [0, -0.003 * S], [L.rWaxSeal, -0.003 * S], [L.rWaxSeal * 0.95, 0.004 * S],
      [L.rWaxSeal * 0.78, 0.006 * S], [0, 0.005 * S]
    ], 14);
    const medallionMesh = markNamedPart(makeMesh('stamped_wax_medallion', medallionGeo, matWax));
    medallionMesh.position.set(L.waxSealX, L.trayFloorY, L.waxSealZ);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const matWaxCrest = makeCanvasDecal('mat_wax_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#8F1D28';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFE4A3';
      ctx2d.font = 'bold 44px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('R', w * 0.5, h * 0.53, w * 0.55);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('wax_medallion_crest', medallionMesh, matWaxCrest, [L.rWaxSeal * 1.45, L.rWaxSeal * 1.45], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.inkX, L.trayFloorY + 0.045 * S, L.inkZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.024 * S, L.rInkCollar], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.022 * S, L.trayFloorY + 0.012 * S, L.penTroughZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_body',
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