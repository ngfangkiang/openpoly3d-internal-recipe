// Asset: rolling_mechanic_creeper | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted low-profile garage mechanic creeper with tubular steel frame, 6 swivel casters, quilted pad, ratcheting headrest, slide-out tool drawer & magnetic trays.

export const meta = {
  id: 'rolling_mechanic_creeper',
  name: 'Rolling Mechanic Creeper',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'tool_storage', 'customizable_colorway'],
  sceneTags: ['garage', 'mechanic', 'workshop', 'creeper', 'automotive', 'tools', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center padded deck surface for placing toolboxes or small workshop props',
    interior_socket: 'Inside slide-out front tool drawer for wrenches, sockets, or pickups',
    slot_1: 'Left side magnetic tray anchor for small tools or fasteners',
    slot_2: 'Right side magnetic tray anchor for small tools or fasteners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shop_red',
      options: ['shop_red', 'cobalt_pro', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardLen: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.88,
      max: 1.20,
      step: 0.04
    },
    hasSideTrays: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Shop Red Pro Creeper',
      values: { colorway: 'shop_red', accentColor: '', boardLen: 1.04, hasSideTrays: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slim Creeper',
      values: { colorway: 'cobalt_pro', accentColor: '', boardLen: 0.88, hasSideTrays: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Duty Shop Creeper',
      values: { colorway: 'hazard_yellow', accentColor: '', boardLen: 1.20, hasSideTrays: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bay LED Creeper',
      values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', boardLen: 1.08, hasSideTrays: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reclined Pit Creeper',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', boardLen: 1.12, hasSideTrays: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hydraulic_floor_jack',
    'rolling_tool_cabinet',
    'workshop_air_compressor',
    'steel_jack_stand_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shop_red', 'cobalt_pro', 'hazard_yellow'], 'shop_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardLen = clamp(options.boardLen, 0.88, 1.20, 1.04);
  const hasSideTrays = options.hasSideTrays !== undefined ? Boolean(options.hasSideTrays) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardLen, hasSideTrays, openAmount, nightMode, scale: scaleVal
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
    shop_red:      { frame: '#C93B4B', pad: '#2E333B', bolster: '#3D4450', steel: '#B8C4D0', iron: '#3A414A', rubber: '#262A30', tray: '#424954', brass: '#D4A24C', led: '#FF9E2C' },
    cobalt_pro:    { frame: '#2F6FD6', pad: '#272D38', bolster: '#384152', steel: '#C2CCD8', iron: '#353C46', rubber: '#23272E', tray: '#3D4656', brass: '#E0AE4E', led: '#00E5FF' },
    hazard_yellow: { frame: '#E0A422', pad: '#2C2F36', bolster: '#3E424B', steel: '#B4BFC9', iron: '#333840', rubber: '#24272C', tray: '#40454E', brass: '#D4A24C', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.shop_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const len = boardLen * S;
  const width = 0.45 * S;
  const rWheel = 0.032 * S;
  const wheelW = 0.024 * S;
  const casterH = rWheel * 2 + 0.024 * S;
  const rFrame = 0.015 * S;
  const frameY = casterH + rFrame;
  const deckH = 0.036 * S;
  const deckY = frameY + rFrame * 0.5 + deckH * 0.5;
  const deckTopY = deckY + deckH * 0.5;
  const headLen = len * 0.24;
  const headHingeZ = -len * 0.5 + headLen + 0.02 * S;
  const bodyLen = len - headLen - 0.07 * S;
  const bodyCenterZ = headHingeZ + 0.015 * S + bodyLen * 0.5;
  const drawerW = width * 0.58;
  const drawerH = 0.036 * S;
  const drawerD = 0.24 * S;
  const drawerY = frameY - rFrame * 0.45 - drawerH * 0.35;
  const drawerBaseZ = len * 0.5 - drawerD * 0.5 - 0.04 * S;
  const drawerSlideMax = 0.18 * S;
  const trayW = 0.088 * S;
  const trayH = 0.028 * S;
  const trayD = 0.28 * S;
  const trayX = width * 0.5 + trayW * 0.5 - 0.008 * S;
  const trayY = frameY + 0.006 * S;

  const L = strictLayout({
    S, len, width, rWheel, wheelW, casterH, rFrame, frameY,
    deckH, deckY, deckTopY, headLen, headHingeZ, bodyLen, bodyCenterZ,
    drawerW, drawerH, drawerD, drawerY, drawerBaseZ, drawerSlideMax,
    trayW, trayH, trayD, trayX, trayY, hasSideTrays
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matFrame = makeMat('mat_creeper_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, weathering: 'subtle'
  });
  const matPad = makeMat('mat_creeper_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matBolster = makeMat('mat_creeper_bolster', 'secondary_trim', {
    color: pal.bolster, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_creeper_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_creeper_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_creeper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matTray = makeMat('mat_creeper_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.52, metalness: 0.12
  });
  const matBrass = makeMat('mat_creeper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_creeper_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shop_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_creeper_frame) matByName.mat_creeper_frame.color.set(p.frame);
    if (matByName.mat_creeper_pad) matByName.mat_creeper_pad.color.set(p.pad);
    if (matByName.mat_creeper_bolster) matByName.mat_creeper_bolster.color.set(p.bolster);
    if (matByName.mat_creeper_steel) matByName.mat_creeper_steel.color.set(p.steel);
    if (matByName.mat_creeper_iron) matByName.mat_creeper_iron.color.set(p.iron);
    if (matByName.mat_creeper_rubber) matByName.mat_creeper_rubber.color.set(p.rubber);
    if (matByName.mat_creeper_tray) matByName.mat_creeper_tray.color.set(p.tray);
    if (matByName.mat_creeper_brass) matByName.mat_creeper_brass.color.set(p.brass);
    if (matByName.mat_creeper_led) {
      matByName.mat_creeper_led.color.set(lHex);
      setDayEmissive(matByName.mat_creeper_led, lHex, 0.20);
      setNightEmissive(matByName.mat_creeper_led, lHex, 1.45);
    }
  });

  // 1. Perimeter Tubular Steel Chassis Frame
  const hw = L.width * 0.5 - L.rFrame;
  const hl = L.len * 0.5 - L.rFrame;
  const cr = 0.055 * S;
  const framePts = [
    [hw - cr, L.frameY, hl],
    [hw, L.frameY, hl - cr],
    [hw, L.frameY, -hl + cr],
    [hw - cr, L.frameY, -hl],
    [-hw + cr, L.frameY, -hl],
    [-hw, L.frameY, -hl + cr],
    [-hw, L.frameY, hl - cr],
    [-hw + cr, L.frameY, hl]
  ];
  const frameGeo = makeTaperedTube(framePts, L.rFrame, 44, 10, { closed: true, profile: 'round' });
  const frameMesh = markNamedPart(makeMesh('creeper_chassis_frame', frameGeo, matFrame));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Transverse steel crossbars & under-deck spine rails
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - L.rFrame * 2.1, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.5));
  const crossZs = [-L.len * 0.38, -L.len * 0.06, L.len * 0.34];
  for (const [ci, cz] of crossZs.entries()) {
    const bar = makeMesh(`creeper_crossbar_${ci + 1}`, crossGeo, matIron);
    bar.position.set(0, L.frameY - 0.004 * S, cz);
    animGroup.add(bar);
  }
  crossGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, L.len * 0.78, 0.005 * S, 2, 2.5));
  for (const [ri, sx] of [-1, 1].entries()) {
    const rail = makeMesh(`creeper_spine_rail_${ri + 1}`, railGeo, matIron);
    rail.position.set(sx * (L.width * 0.24), L.frameY - 0.002 * S, 0.01 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Front carrying handle (+Z end)
  const handlePts = [
    [-0.10 * S, L.frameY, L.len * 0.5 - 0.014 * S],
    [-0.085 * S, L.frameY + 0.004 * S, L.len * 0.5 + 0.048 * S],
    [0.085 * S, L.frameY + 0.004 * S, L.len * 0.5 + 0.048 * S],
    [0.10 * S, L.frameY, L.len * 0.5 - 0.014 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 18, 8, { profile: 'round' });
  const handleMesh = markNamedPart(makeMesh('creeper_carry_handle', handleGeo, matSteel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripSleeveGeo = makeRoundedBox(0.13 * S, 0.028 * S, 0.028 * S, 0.011 * S, 2, 2.3);
  const gripSleeve = makeMesh('creeper_handle_grip', gripSleeveGeo, matBolster);
  gripSleeve.position.set(0, L.frameY + 0.004 * S, L.len * 0.5 + 0.048 * S);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  // 2. Sculpted Contoured Main Padded Body Deck + Quilted Ribs + Side Bolsters
  const deckW = L.width - 0.056 * S;
  const deckGeo = makeRoundedBox(deckW, L.deckH, L.bodyLen, 0.014 * S, 2, smooth);
  const deckMesh = markNamedPart(makeMesh('creeper_body_pad', deckGeo, matPad));
  deckMesh.position.set(0, L.deckY, L.bodyCenterZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ribCount = 5;
  const ribW = deckW * 0.72;
  const ribH = 0.014 * S;
  const ribD = (L.bodyLen * 0.76) / ribCount * 0.74;
  const ribGeo = makeRoundedBox(ribW, ribH, ribD, 0.005 * S, 2, 2.25);
  for (let i = 0; i < ribCount; i++) {
    const frac = (i + 0.5) / ribCount - 0.5;
    const rib = makeMesh(`creeper_cushion_rib_${i + 1}`, ribGeo, matBolster);
    rib.position.set(0, L.deckTopY + ribH * 0.32, L.bodyCenterZ + frac * L.bodyLen * 0.76);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const bolsterW = 0.052 * S;
  const bolsterH = 0.026 * S;
  const bolsterD = L.bodyLen * 0.78;
  const bolsterGeo = makeRoundedBox(bolsterW, bolsterH, bolsterD, 0.011 * S, 2, 2.3);
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bolster = makeMesh(`creeper_side_bolster_${sideTag}`, bolsterGeo, matBolster);
    bolster.position.set(sx * (deckW * 0.5 - bolsterW * 0.42), L.deckTopY + bolsterH * 0.25, L.bodyCenterZ - 0.01 * S);
    animGroup.add(bolster);

    for (const [rzIdx, rFrac] of [-0.34, 0.0, 0.34].entries()) {
      const rv = makeMesh(`creeper_frame_rivet_${sideTag}_${rzIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(sx * (hw + L.rFrame * 0.78), L.frameY + 0.003 * S, L.bodyCenterZ + rFrac * L.bodyLen);
      animGroup.add(rv);
    }
  }
  bolsterGeo.dispose();
  rivetGeo.dispose();

  // Shop Spec Badge Decal on Center Cushion Deck
  const matSpecDecal = makeCanvasDecal('mat_creeper_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(24, 24, w - 48, 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO GARAGE', w * 0.5, 42, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAX LOAD 150 KG', w * 0.5, h * 0.68, w - 64);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('creeper_deck_badge', deckMesh, matSpecDecal, [0.16 * S, 0.08 * S], {
    face: '+y',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.015 * S,
    parent: animGroup
  });

  // 3. Articulated Adjustable Headrest (headrest_pivot) + Work-Light Bar + Ratchet Lever
  const headPivot = markNamedPart(mountPivotAtLocal('headrest_pivot', animGroup, [0, L.frameY + L.rFrame * 0.45, L.headHingeZ], {
    role: 'headrest_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 50] },
    defaultOpenRatio: openAmount
  }));
  const headOffset = makeOffsetGroup(headPivot, 'headrest_tilt_offset', { rot: [openAmount * 0.78, 0, 0] });

  const headBackplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW * 0.88, 0.016 * S, L.headLen, 0.005 * S, 2, 2.5));
  const headBackplate = makeMesh('creeper_headrest_plate', headBackplateGeo, matIron);
  headBackplate.position.set(0, 0.008 * S, -L.headLen * 0.5);
  headOffset.add(headBackplate);
  headBackplateGeo.dispose();

  const headPadGeo = makeRoundedBox(deckW * 0.84, 0.052 * S, L.headLen * 0.92, 0.020 * S, 2, 2.25);
  const headPad = markNamedPart(makeMesh('creeper_headrest_pad', headPadGeo, matPad));
  headPad.position.set(0, 0.036 * S, -L.headLen * 0.5);
  headOffset.add(headPad);
  headPadGeo.dispose();

  const headStripeGeo = makeRoundedBox(deckW * 0.54, 0.014 * S, L.headLen * 0.36, 0.006 * S, 2, 2.3);
  const headStripe = makeMesh('creeper_headrest_accent', headStripeGeo, matFrame);
  headStripe.position.set(0, 0.060 * S, -L.headLen * 0.5);
  headOffset.add(headStripe);
  headStripeGeo.dispose();

  // Clip-on Rechargeable LED Work Light on Rear Headrest Crown (-Z)
  const lightHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.5));
  const lightHousing = markNamedPart(makeMesh('creeper_worklight_housing', lightHousingGeo, matIron));
  lightHousing.position.set(0, 0.030 * S, -L.headLen - 0.008 * S);
  headOffset.add(lightHousing);
  lightHousingGeo.dispose();

  const lightLensGeo = makeRoundedBox(0.128 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const lightLens = makeMesh('creeper_worklight_led', lightLensGeo, matLed, false);
  lightLens.position.set(0, 0.030 * S, -L.headLen - 0.020 * S);
  headOffset.add(lightLens);
  lightLensGeo.dispose();

  // Ratchet hinge knuckles & notched support bar
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.032 * S, 8);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`creeper_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    kn.position.set(sx * (deckW * 0.32), L.frameY + L.rFrame * 0.45, L.headHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  makeStrutBetween('creeper_headrest_prop_bar', [0, 0.004 * S, -L.headLen * 0.72], [0, -0.012 * S, -L.headLen * 0.25], 0.008 * S, matSteel, {
    embed: 0.010 * S, radialSeg: 8, parent: headOffset
  });

  // Side Ratchet Release Lever (lever_pivot on +X rail)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [hw + L.rFrame * 0.9, L.frameY, L.headHingeZ + 0.02 * S], {
    role: 'ratchet_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.52, 0, 0] });
  makeStrutBetween('creeper_ratchet_arm', [0, 0, 0], [0.026 * S, 0.016 * S, 0.075 * S], 0.006 * S, matSteel, {
    embed: 0.008 * S, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const knobMesh = makeMesh('creeper_ratchet_knob', knobGeo, matFrame);
  knobMesh.position.set(0.026 * S, 0.016 * S, 0.078 * S);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // 4. Slide-Out Front Under-Deck Tool Drawer (drawer_tool_pivot — prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tool_pivot', animGroup, [0, L.drawerY, L.drawerBaseZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('creeper_tool_drawer', drawerBoxGeo, matIron));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const pullMesh = makeMesh('creeper_drawer_pull', pullGeo, matSteel);
  pullMesh.position.set(0, 0.002 * S, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(pullMesh);
  pullGeo.dispose();

  // Miniature socket wrench inside drawer
  const wrenchPts = [
    [-0.075 * S, -0.008 * S], [0.075 * S, -0.008 * S], [0.092 * S, -0.016 * S],
    [0.092 * S, 0.016 * S], [0.075 * S, 0.008 * S], [-0.075 * S, 0.008 * S],
    [-0.092 * S, 0.016 * S], [-0.092 * S, -0.016 * S]
  ];
  const wrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wrenchPts, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const drawerWrench = makeMesh('creeper_drawer_wrench', wrenchGeo, matSteel);
  drawerWrench.position.set(-0.01 * S, -L.drawerH * 0.14, 0.01 * S);
  drawerWrench.rotation.y = 0.18;
  drawerOffset.add(drawerWrench);

  // 5. Six Heavy-Duty Swivel Caster Wheel Assemblies (3 per side, grounded cleanly at y = 0)
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.80, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.80, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 16);
  wheelGeo.rotateZ(Math.PI / 2);

  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, L.wheelW + 0.008 * S, 10);
  hubGeo.rotateZ(Math.PI / 2);
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.6));
  const swivelCollarGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.016 * S, 10);
  const forkCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.044 * S, 0.026 * S, 0.002 * S, 1, 2.6));
  const axleBoltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, L.wheelW + 0.022 * S, 8);
  axleBoltGeo.rotateZ(Math.PI / 2);

  const casterZs = [-L.len * 0.39, -0.02 * S, L.len * 0.36];
  const casterX = hw - 0.006 * S;
  let cIdx = 0;
  for (const cz of casterZs) {
    for (const sx of [-1, 1]) {
      cIdx += 1;
      const cx = sx * casterX;
      const plate = makeMesh(`creeper_caster_plate_${cIdx}`, topPlateGeo, matIron);
      plate.position.set(cx, L.casterH - 0.002 * S, cz);
      animGroup.add(plate);

      const collar = makeMesh(`creeper_caster_collar_${cIdx}`, swivelCollarGeo, matBrass);
      collar.position.set(cx, L.casterH - 0.012 * S, cz);
      animGroup.add(collar);

      const wheel = markNamedPart(makeMesh(`creeper_caster_wheel_${cIdx}`, wheelGeo, matRubber));
      wheel.position.set(cx, L.rWheel, cz - 0.008 * S);
      animGroup.add(wheel);

      const hub = makeMesh(`creeper_caster_hub_${cIdx}`, hubGeo, matSteel);
      hub.position.set(cx, L.rWheel, cz - 0.008 * S);
      animGroup.add(hub);

      const axle = makeMesh(`creeper_caster_axle_${cIdx}`, axleBoltGeo, matBrass);
      axle.position.set(cx, L.rWheel, cz - 0.008 * S);
      animGroup.add(axle);

      for (const fx of [-1, 1]) {
        const cheek = makeMesh(`creeper_caster_fork_${cIdx}_${fx > 0 ? 'l' : 'r'}`, forkCheekGeo, matSteel);
        cheek.position.set(cx + fx * (L.wheelW * 0.5 + 0.005 * S), L.rWheel + 0.018 * S, cz - 0.004 * S);
        cheek.rotation.x = 0.24;
        animGroup.add(cheek);
      }
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); topPlateGeo.dispose();
  swivelCollarGeo.dispose(); forkCheekGeo.dispose(); axleBoltGeo.dispose();

  // 6. Optional Magnetic Side Tool Trays + Workshop Hand Tools (hasSideTrays structure knob)
  if (L.hasSideTrays) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.68, 0.004 * S, { upAxis: '+y' });
    const trayBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.034 * S, 0.003 * S, 1, 2.5));
    const nutGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const tray = markNamedPart(makeMesh(`creeper_side_tray_${sideTag}`, trayGeo, matTray));
      tray.position.set(sx * L.trayX, L.trayY, 0.02 * S);
      animGroup.add(tray);

      for (const bz of [-0.07 * S, 0.11 * S]) {
        const brk = makeMesh(`creeper_tray_bracket_${sideTag}_${bz > 0 ? 'f' : 'b'}`, trayBracketGeo, matIron);
        brk.position.set(sx * (hw + 0.012 * S), L.frameY - 0.002 * S, bz);
        animGroup.add(brk);
      }
    }

    // Left tray: 3 loose brass hex lug nuts + socket cylinder (asymmetric detail)
    for (const [ni, nz, nx] of [[1, -0.05, -0.012], [2, 0.01, 0.010], [3, 0.06, -0.008]]) {
      const nut = makeMesh(`creeper_tray_nut_${ni}`, nutGeo, matBrass);
      nut.position.set(L.trayX + nx * S, L.trayY + 0.002 * S, 0.02 * S + nz * S);
      animGroup.add(nut);
    }

    // Right tray: chrome wrench + red-handled screwdriver
    const sideWrench = makeMesh('creeper_tray_wrench', wrenchGeo, matSteel);
    sideWrench.position.set(-L.trayX + 0.008 * S, L.trayY + 0.002 * S, 0.02 * S);
    sideWrench.rotation.y = Math.PI * 0.5 + 0.08;
    animGroup.add(sideWrench);

    const sdHandleGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.072 * S, 0.007 * S, 2, 2.3);
    const sdHandle = makeMesh('creeper_screwdriver_handle', sdHandleGeo, matFrame);
    sdHandle.position.set(-L.trayX - 0.016 * S, L.trayY + 0.006 * S, -0.04 * S);
    animGroup.add(sdHandle);
    sdHandleGeo.dispose();

    makeStrutBetween('creeper_screwdriver_shaft', [-L.trayX - 0.016 * S, L.trayY + 0.006 * S, -0.004 * S], [-L.trayX - 0.016 * S, L.trayY + 0.006 * S, 0.095 * S], 0.0035 * S, matSteel, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });

    trayGeo.dispose();
    trayBracketGeo.dispose();
    nutGeo.dispose();
  }
  wrenchGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.deckTopY + 0.010 * S, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayX, L.trayY + L.trayH * 0.5, 0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.trayX, L.trayY + L.trayH * 0.5, 0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_creeper_body',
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