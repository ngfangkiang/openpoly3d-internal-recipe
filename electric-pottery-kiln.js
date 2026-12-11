// Asset: electric_pottery_kiln | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Top-loading decagonal electric pottery kiln with hinged lid, glowing heating coils, digital controller & ceramic load.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'electric_pottery_kiln',
  name: 'Electric Pottery Kiln',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['kiln', 'pottery', 'ceramics', 'crafting', 'workshop', 'studio', 'electric', 'furnace'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior kiln shelf for pottery vessels or firing heat VFX',
    top_stack: 'Top center of closed kiln lid for resting heat gloves or small studio tools',
    slot_1: 'Lower steel stand shelf for spare kiln shelves or clay bats'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_steel',
      options: ['studio_steel', 'terracotta_workshop', 'industrial_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kilnDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasPotteryLoad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      label: 'Studio Steel Kiln',
      values: { colorway: 'studio_steel', accentColor: '', kilnDiameter: 0.76, hasPotteryLoad: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Test Kiln',
      values: { colorway: 'industrial_cobalt', accentColor: '', kilnDiameter: 0.62, hasPotteryLoad: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Production Studio Kiln',
      values: { colorway: 'terracotta_workshop', accentColor: '', kilnDiameter: 0.94, hasPotteryLoad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Peak Firing Cycle',
      values: { colorway: 'studio_steel', accentColor: '#FF6A1A', kilnDiameter: 0.78, hasPotteryLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Bisque Kiln',
      values: { colorway: 'industrial_cobalt', accentColor: '#00E5FF', kilnDiameter: 0.88, hasPotteryLoad: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'electric_pottery_wheel',
    'ceramic_glaze_shelf',
    'clay_wedging_table',
    'pottery_tool_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_steel', 'terracotta_workshop', 'industrial_cobalt'], 'studio_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kilnDiameter = clamp(options.kilnDiameter, 0.62, 0.94, 0.76);
  const hasPotteryLoad = options.hasPotteryLoad !== undefined ? Boolean(options.hasPotteryLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kilnDiameter, hasPotteryLoad, openAmount, nightMode, scale: scaleVal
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
    studio_steel:        { jacket: '#B8C4D0', band: '#D4DCE4', ctrl: '#2F5E8E', stand: '#3A414A', brick: '#EDE3D0', clay: '#C86D4B', glaze: '#3B8C82', coil: '#FF6A1A', led: '#3FB950' },
    terracotta_workshop: { jacket: '#C4B7A6', band: '#D4A24C', ctrl: '#9E3E2F', stand: '#3F352E', brick: '#F2E7D3', clay: '#B85D3B', glaze: '#2F6FD6', coil: '#FF7B1A', led: '#FF9E2C' },
    industrial_cobalt:   { jacket: '#8F9EAA', band: '#C5CFD8', ctrl: '#234C8A', stand: '#2B313B', brick: '#EAE2D2', clay: '#D17A54', glaze: '#E2A83B', coil: '#FF5722', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_steel;
  const coilHex = resolveHex(accentColor, pal.coil);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rOuter = (kilnDiameter * 0.5) * S;
  const wallThick = 0.072 * S;
  const rInner = Math.max(0.18 * S, rOuter - wallThick);
  const standH = 0.24 * S;
  const drumH = 0.64 * S;
  const lidH = 0.088 * S;
  const footH = 0.028 * S;
  const lowerShelfY = 0.095 * S;
  const lowerShelfThick = 0.018 * S;
  const lowerShelfTopY = lowerShelfY + lowerShelfThick * 0.5;
  const floorTopY = standH + 0.075 * S;
  const stiltH = 0.042 * S;
  const shelfThick = 0.018 * S;
  const shelfTopY = floorTopY + stiltH + shelfThick;
  const lidHingeY = standH + drumH;
  const lidHingeZ = -(rOuter + 0.014 * S);
  const lidCenterZ = rOuter + 0.014 * S;
  const ctrlW = 0.20 * S;
  const ctrlH = 0.42 * S;
  const ctrlD = 0.14 * S;
  const ctrlX = rOuter + ctrlW * 0.5 + 0.042 * S;
  const ctrlY = standH + drumH * 0.52;
  const ctrlZ = 0.04 * S;

  const L = strictLayout({
    S, rOuter, wallThick, rInner, standH, drumH, lidH, footH,
    lowerShelfY, lowerShelfThick, lowerShelfTopY, floorTopY,
    stiltH, shelfThick, shelfTopY, lidHingeY, lidHingeZ, lidCenterZ,
    ctrlW, ctrlH, ctrlD, ctrlX, ctrlY, ctrlZ,
    smooth: roleProfile.smoothness
  });

  const matJacket = makeMat('mat_kiln_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBand = makeMat('mat_kiln_band', 'metal_hardware', {
    color: pal.band, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStand = makeMat('mat_kiln_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
  });
  const matCtrl = makeMat('mat_kiln_ctrl', 'secondary_trim', {
    color: pal.ctrl, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.48
  });
  const matBrick = makeMat('mat_kiln_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matRubber = makeMat('mat_kiln_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matClay = makeMat('mat_kiln_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.72, metalness: 0.02
  });
  const matGlaze = makeMat('mat_kiln_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.08
  });
  const matCreamClay = makeMat('mat_kiln_stoneware', 'stone_mineral', {
    color: '#D8C7AE', roughness: 0.66, metalness: 0.02
  });
  const matCoil = makeMat('mat_kiln_coil', 'emissive_core', {
    color: '#5A3A32', roughness: 0.28, metalness: 0.38,
    emissive: coilHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: coilHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coilHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_kiln_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSwitchRed = makeMat('mat_kiln_switch_red', 'cloth_accent', {
    color: '#D9383A', roughness: 0.34, metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_steel;
    const cHex = rHex(applied.accentColor, p.coil);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kiln_jacket) matByName.mat_kiln_jacket.color.set(p.jacket);
    if (matByName.mat_kiln_band) matByName.mat_kiln_band.color.set(p.band);
    if (matByName.mat_kiln_ctrl) matByName.mat_kiln_ctrl.color.set(p.ctrl);
    if (matByName.mat_kiln_stand) matByName.mat_kiln_stand.color.set(p.stand);
    if (matByName.mat_kiln_brick) matByName.mat_kiln_brick.color.set(p.brick);
    if (matByName.mat_kiln_clay) matByName.mat_kiln_clay.color.set(p.clay);
    if (matByName.mat_kiln_glaze) matByName.mat_kiln_glaze.color.set(p.glaze);
    if (matByName.mat_kiln_coil) {
      setDayEmissive(matByName.mat_kiln_coil, cHex, 0.22);
      setNightEmissive(matByName.mat_kiln_coil, cHex, 1.65);
    }
    if (matByName.mat_kiln_led) {
      matByName.mat_kiln_led.color.set(lHex);
      setDayEmissive(matByName.mat_kiln_led, lHex, 0.32);
      setNightEmissive(matByName.mat_kiln_led, lHex, 1.45);
    }
  });

  // 1. HEAVY STEEL STAND & LOWER STORAGE SHELF
  const rStandFoot = L.rOuter * 0.88;
  const rStandTop = L.rOuter * 0.78;
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.026 * S, L.footH], [0, L.footH]
  ], 10);

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * rStandFoot;
    const fz = Math.sin(ang) * rStandFoot;
    const tx = Math.cos(ang) * rStandTop;
    const tz = Math.sin(ang) * rStandTop;

    const footPad = makeMesh(`kiln_foot_${i + 1}`, footPadGeo, matRubber);
    footPad.position.set(fx, 0, fz);
    animGroup.add(footPad);

    makeStrutBetween(
      `kiln_stand_leg_${i + 1}`,
      [fx, L.footH * 0.8, fz],
      [tx, L.standH + 0.012 * S, tz],
      [0.022 * S, 0.020 * S],
      matStand,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footPadGeo.dispose();

  const cradleGeo = makeLatheProfile([
    [0, 0], [L.rOuter * 0.90, 0], [L.rOuter * 0.92, 0.014 * S],
    [L.rOuter * 0.92, 0.032 * S], [L.rOuter * 0.84, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const cradleMesh = markNamedPart(makeMesh('kiln_stand_cradle', cradleGeo, matStand));
  cradleMesh.position.set(0, L.standH - 0.024 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const lowerShelfW = rStandFoot * 1.24;
  const lowerShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowerShelfW, L.lowerShelfThick, lowerShelfW, 0.008 * S, 1, 2.8));
  const lowerShelf = markNamedPart(makeMesh('kiln_lower_shelf', lowerShelfGeo, matStand));
  lowerShelf.position.set(0, L.lowerShelfY, 0);
  animGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  // Spare refractory shelf stored on lower stand
  const spareShelfGeo = makeLatheProfile([
    [0, 0], [L.rInner * 0.68, 0], [L.rInner * 0.68, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const spareShelf = makeMesh('kiln_spare_shelf', spareShelfGeo, matBrick);
  spareShelf.position.set(-0.04 * S, L.lowerShelfTopY - 0.002 * S, 0.02 * S);
  animGroup.add(spareShelf);
  spareShelfGeo.dispose();

  // 2. DECAGONAL STAINLESS STEEL OUTER JACKET + HOLLOW FIREBRICK CHAMBER
  const jacketGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter, 0],
    [L.rOuter, L.drumH - 0.014 * S],
    [L.rOuter - 0.024 * S, L.drumH - 0.014 * S],
    [L.rOuter - 0.024 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const jacketMesh = markNamedPart(makeMesh('kiln_outer_jacket', jacketGeo, matJacket));
  jacketMesh.position.set(0, L.standH, 0);
  animGroup.add(jacketMesh);
  jacketGeo.dispose();

  const rBrickOuter = L.rOuter - 0.026 * S;
  const chamberGeo = makeLatheProfile([
    [0, 0.026 * S],
    [rBrickOuter, 0.026 * S],
    [rBrickOuter, L.drumH],
    [L.rInner + 0.008 * S, L.drumH],
    [L.rInner, L.drumH - 0.008 * S],
    [L.rInner, L.floorTopY - L.standH],
    [0, L.floorTopY - L.standH]
  ], 10);
  const chamberMesh = markNamedPart(makeMesh('kiln_firebrick_chamber', chamberGeo, matBrick));
  chamberMesh.position.set(0, L.standH, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // 2 Horizontal stainless steel tension bands with rear-left bolt clasps
  const bandGeo = makeLatheProfile([
    [L.rOuter - 0.004 * S, 0],
    [L.rOuter + 0.009 * S, 0.004 * S],
    [L.rOuter + 0.009 * S, 0.034 * S],
    [L.rOuter - 0.004 * S, 0.038 * S]
  ], 10);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  for (const [bIdx, by] of [[1, L.standH + L.drumH * 0.22], [2, L.standH + L.drumH * 0.74]]) {
    const band = makeMesh(`kiln_tension_band_${bIdx}`, bandGeo, matBand);
    band.position.set(0, by, 0);
    animGroup.add(band);

    const claspAng = Math.PI * 1.18;
    const clasp = makeMesh(`kiln_band_clasp_${bIdx}`, claspGeo, matStand);
    clasp.position.set(Math.cos(claspAng) * (L.rOuter + 0.012 * S), by + 0.019 * S, Math.sin(claspAng) * (L.rOuter + 0.012 * S));
    clasp.rotation.y = -claspAng + Math.PI * 0.5;
    animGroup.add(clasp);
  }
  bandGeo.dispose();
  claspGeo.dispose();

  // 3 Interior glowing Kanthal heating coil rings recessed inside firebrick chamber
  const rCoil = L.rInner - 0.004 * S;
  const coilSegs = 12;
  for (const [cIdx, cyFrac] of [[1, 0.30], [2, 0.54], [3, 0.78]]) {
    const pts = [];
    for (let k = 0; k < coilSegs; k++) {
      const a = (k / coilSegs) * Math.PI * 2;
      pts.push([Math.cos(a) * rCoil, 0, Math.sin(a) * rCoil]);
    }
    const coilGeo = makeTaperedTube(pts, 0.011 * S, 24, 6, { closed: true, profile: 'round' });
    const coilMesh = makeMesh(`kiln_heating_coil_${cIdx}`, coilGeo, matCoil, false);
    coilMesh.position.set(0, L.standH + L.drumH * cyFrac, 0);
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  // Peephole ferrules & tapered ceramic plugs on -X left side
  const rPlug = 0.024 * S;
  const peepGeo = makeLatheProfile([
    [0, 0], [rPlug * 1.35, 0], [rPlug * 1.35, 0.016 * S],
    [rPlug * 0.85, 0.016 * S], [rPlug * 0.85, 0.048 * S],
    [rPlug * 1.15, 0.056 * S], [0, 0.060 * S]
  ], 10);
  for (const [pIdx, pyFrac, pzOff] of [[1, 0.38, 0.08 * S], [2, 0.66, -0.06 * S]]) {
    const plug = makeMesh(`kiln_peephole_plug_${pIdx}`, peepGeo, matBrick);
    plug.rotation.z = Math.PI * 0.5;
    plug.position.set(-(L.rOuter - 0.012 * S), L.standH + L.drumH * pyFrac, pzOff);
    animGroup.add(plug);
  }
  peepGeo.dispose();

  // Rear downdraft exhaust vent collar (low on -Z back wall, clear of lid hinge arc)
  const ventGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S],
    [0.036 * S, 0.024 * S], [0.036 * S, 0.072 * S],
    [0.044 * S, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const ventMesh = markNamedPart(makeMesh('kiln_rear_vent', ventGeo, matStand));
  ventMesh.rotation.x = -Math.PI * 0.5;
  ventMesh.position.set(-0.08 * S, L.standH + L.drumH * 0.28, -(L.rOuter - 0.014 * S));
  animGroup.add(ventMesh);
  ventGeo.dispose();

  // 3. SIDE DIGITAL CONTROLLER BOX (HERO ASYMMETRY ON +X RIGHT SIDE)
  const ctrlGroup = makeGroup('kiln_controller_unit');
  ctrlGroup.position.set(L.ctrlX, L.ctrlY, L.ctrlZ);
  ctrlGroup.rotation.y = -0.18;
  animGroup.add(ctrlGroup);

  // Twin heat-shield standoffs bridging drum to control box
  for (const sy of [-L.ctrlH * 0.30, L.ctrlH * 0.30]) {
    makeStrutBetween(
      `kiln_ctrl_standoff_${sy > 0 ? 'top' : 'bot'}`,
      [L.rOuter - 0.018 * S, L.ctrlY + sy, L.ctrlZ],
      [L.ctrlX - L.ctrlW * 0.42, L.ctrlY + sy, L.ctrlZ],
      0.016 * S,
      matStand,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.014 * S, 2, L.smooth));
  const ctrlBoxMesh = markNamedPart(makeMesh('kiln_control_box', ctrlBoxGeo, matCtrl));
  ctrlGroup.add(ctrlBoxMesh);
  ctrlBoxGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.ctrlW * 0.80, L.ctrlH * 0.50, 0.020 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const screenBezel = makeMesh('kiln_screen_bezel', screenBezelGeo, matStand);
  screenBezel.position.set(0, L.ctrlH * 0.14, L.ctrlD * 0.5 + 0.004 * S);
  ctrlGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matCtrlDecal = makeCanvasDecal('mat_kiln_ctrl_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0D2620';
    ctx2d.fillRect(20, 20, w - 40, 118);
    ctx2d.strokeStyle = '#2E594F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, 118);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1015 C', w * 0.5, 84, w - 64);

    ctx2d.fillStyle = '#5EEAD4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CONE 06 · RAMP 2', w * 0.5, 122, w - 64);

    // Keypad buttons grid
    const cols = 4;
    const rows = 3;
    const padX = 24;
    const startY = 160;
    const cellW = (w - padX * 2) / cols;
    const cellH = (h - startY - 24) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r === 2 && c === 3) ? '#2E8B57' : '#2C3847';
        ctx2d.fillRect(padX + c * cellW + 5, startY + r * cellH + 5, cellW - 10, cellH - 10);
      }
    }
  }, {
    width: 256, height: 320, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#224438', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38A88C', nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('kiln_ctrl_display', screenBezel, matCtrlDecal, [L.ctrlW * 0.66, L.ctrlH * 0.42], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.008 * S,
    parent: ctrlGroup
  });

  // Physical rocker power switch, rotary dial knob & status LED
  const rKnob = 0.022 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob * 0.92, 0.024 * S], [rKnob * 0.75, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const dialKnob = makeMesh('kiln_ctrl_dial', knobGeo, matRubber);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialKnob.position.set(L.ctrlW * 0.22, -L.ctrlH * 0.28, L.ctrlD * 0.5 - 0.002 * S);
  ctrlGroup.add(dialKnob);
  knobGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const powerSwitch = makeMesh('kiln_power_switch', switchGeo, matSwitchRed);
  powerSwitch.position.set(-L.ctrlW * 0.24, -L.ctrlH * 0.28, L.ctrlD * 0.5 + 0.006 * S);
  ctrlGroup.add(powerSwitch);
  switchGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const statusLed = makeMesh('kiln_status_led', ledGeo, matLed, false);
  statusLed.position.set(-L.ctrlW * 0.24, -L.ctrlH * 0.16, L.ctrlD * 0.5 + 0.006 * S);
  ctrlGroup.add(statusLed);
  ledGeo.dispose();

  // Armored thermocouple conduit from rear drum wall to control box
  const conduitGeo = makeTaperedTube([
    [0.06 * S, L.standH + L.drumH * 0.56, -(L.rOuter - 0.012 * S)],
    [L.rOuter * 0.62, L.standH + L.drumH * 0.54, -(L.rOuter * 0.84)],
    [L.ctrlX - 0.02 * S, L.ctrlY + 0.02 * S, -(L.ctrlD * 0.35)]
  ], 0.011 * S, 16, 8, { profile: 'round' });
  const conduitMesh = makeMesh('kiln_thermocouple_conduit', conduitGeo, matBand);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Heavy power cord routed from bottom of control box down onto lower shelf
  const cordGeo = makeTaperedTube([
    [L.ctrlX, L.ctrlY - L.ctrlH * 0.48, L.ctrlZ - 0.01 * S],
    [L.ctrlX * 0.94, L.standH * 0.72, -0.04 * S],
    [lowerShelfW * 0.34, L.lowerShelfTopY + 0.012 * S, -0.06 * S],
    [lowerShelfW * 0.18, L.lowerShelfTopY + 0.012 * S, -0.14 * S]
  ], 0.012 * S, 18, 8, { profile: 'round' });
  const cordMesh = makeMesh('kiln_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. INTERIOR KILN SHELF & HANDCRAFTED POTTERY LOAD (STRUCTURE KNOB)
  if (hasPotteryLoad) {
    const rShelf = L.rInner * 0.80;
    const stiltGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.016 * S, L.stiltH], [0, L.stiltH]
    ], 6);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.35;
      const stilt = makeMesh(`kiln_stilt_${i + 1}`, stiltGeo, matBrick);
      stilt.position.set(Math.cos(a) * rShelf * 0.66, L.floorTopY - 0.004 * S, Math.sin(a) * rShelf * 0.66);
      animGroup.add(stilt);
    }
    stiltGeo.dispose();

    const shelfGeo = makeLatheProfile([
      [0, 0], [rShelf, 0], [rShelf, L.shelfThick], [0, L.shelfThick]
    ], 10);
    const kilnShelf = markNamedPart(makeMesh('kiln_firing_shelf', shelfGeo, matBrick));
    kilnShelf.position.set(0, L.floorTopY + L.stiltH - 0.004 * S, 0);
    animGroup.add(kilnShelf);
    shelfGeo.dispose();

    // Tall terracotta amphora vase (back-left)
    const rVase = 0.068 * S;
    const vaseGeo = makeLatheProfile([
      [0, 0], [rVase * 0.62, 0], [rVase, 0.08 * S], [rVase * 0.92, 0.16 * S],
      [rVase * 0.44, 0.22 * S], [rVase * 0.56, 0.27 * S],
      [rVase * 0.42, 0.27 * S], [rVase * 0.34, 0.20 * S], [0, 0.16 * S]
    ], 14);
    const vaseMesh = markNamedPart(makeMesh('kiln_pottery_vase', vaseGeo, matClay));
    vaseMesh.position.set(-rShelf * 0.34, L.shelfTopY - 0.004 * S, -rShelf * 0.24);
    animGroup.add(vaseMesh);
    vaseGeo.dispose();

    // Wide glazed ceramic bowl (front-right)
    const rBowl = 0.082 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.52, 0], [rBowl * 0.96, 0.055 * S], [rBowl, 0.105 * S],
      [rBowl * 0.86, 0.105 * S], [rBowl * 0.72, 0.032 * S], [0, 0.022 * S]
    ], 14);
    const bowlMesh = markNamedPart(makeMesh('kiln_pottery_bowl', bowlGeo, matGlaze));
    bowlMesh.position.set(rShelf * 0.30, L.shelfTopY - 0.004 * S, rShelf * 0.20);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Chunky handmade stoneware mug (front-left)
    const rMug = 0.044 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug, 0], [rMug * 1.04, 0.06 * S], [rMug * 0.96, 0.115 * S],
      [rMug * 0.80, 0.115 * S], [rMug * 0.78, 0.022 * S], [0, 0.020 * S]
    ], 12);
    const mugMesh = makeMesh('kiln_pottery_mug', mugGeo, matCreamClay);
    mugMesh.position.set(-rShelf * 0.26, L.shelfTopY - 0.004 * S, rShelf * 0.36);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [rMug * 0.86, 0.095 * S, 0],
      [rMug * 1.46, 0.082 * S, 0],
      [rMug * 1.42, 0.034 * S, 0],
      [rMug * 0.86, 0.028 * S, 0]
    ], 0.009 * S, 12, 6, { profile: 'round' });
    const mugHandle = makeMesh('kiln_mug_handle', mugHandleGeo, matCreamClay);
    mugHandle.position.copy(mugMesh.position);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();
  }

  // 5. HINGED TOP KILN LID (ZEROED REST POSE ON lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Twin rear hinge knuckles & spring-assist housings
  const knuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.022 * S, -0.028 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`kiln_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matStand);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.rOuter * 0.38, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);

    const strap = makeMesh(
      `kiln_hinge_strap_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.14 * S, 0.005 * S, 1, 2.6)),
      matStand
    );
    strap.position.set(sx * L.rOuter * 0.38, L.lidH + 0.004 * S, 0.055 * S);
    lidOffset.add(strap);
  }
  knuckleGeo.dispose();

  // Outer banded steel lid cap
  const lidShellGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rOuter + 0.010 * S, 0.018 * S],
    [L.rOuter + 0.010 * S, L.lidH - 0.008 * S],
    [L.rOuter - 0.004 * S, L.lidH],
    [0, L.lidH]
  ], 10);
  const lidMesh = markNamedPart(makeMesh('kiln_lid_shell', lidShellGeo, matJacket));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Underside insulating firebrick lid liner (visible when open)
  const lidBrickGeo = makeLatheProfile([
    [0, 0],
    [L.rOuter - 0.016 * S, 0],
    [L.rOuter - 0.016 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const lidBrick = makeMesh('kiln_lid_firebrick', lidBrickGeo, matBrick);
  lidBrick.position.set(0, 0.002 * S, L.lidCenterZ);
  lidOffset.add(lidBrick);
  lidBrickGeo.dispose();

  // Top reinforcement bar & heat-safe front lift handle
  const lidBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rOuter * 1.65, 0.016 * S, 0.052 * S, 0.005 * S, 1, 2.8));
  const lidBar = makeMesh('kiln_lid_reinforce_bar', lidBarGeo, matBand);
  lidBar.position.set(0, L.lidH + 0.006 * S, L.lidCenterZ);
  lidOffset.add(lidBar);
  lidBarGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [-0.12 * S, L.lidH * 0.55, L.lidCenterZ + L.rOuter - 0.006 * S],
    [-0.12 * S, L.lidH * 0.55, L.lidCenterZ + L.rOuter + 0.078 * S],
    [0.12 * S, L.lidH * 0.55, L.lidCenterZ + L.rOuter + 0.078 * S],
    [0.12 * S, L.lidH * 0.55, L.lidCenterZ + L.rOuter - 0.006 * S]
  ], 0.012 * S, 20, 8, { profile: 'round' });
  const lidHandle = markNamedPart(makeMesh('kiln_lid_handle', handleBarGeo, matStand));
  lidOffset.add(lidHandle);
  handleBarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.072 * S], [0.018 * S, -0.072 * S], [0.020 * S, 0], [0.018 * S, 0.072 * S], [0, 0.072 * S]
  ], 10);
  const handleGrip = makeMesh('kiln_handle_grip', gripGeo, matRubber);
  handleGrip.rotation.z = Math.PI * 0.5;
  handleGrip.position.set(0, L.lidH * 0.55, L.lidCenterZ + L.rOuter + 0.078 * S);
  lidOffset.add(handleGrip);
  gripGeo.dispose();

  // Top lid caution nameplate decal
  const matCautionDecal = makeCanvasDecal('mat_kiln_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · HOT', w * 0.5, 56, w - 36);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MAX 1280 C', w * 0.5, 96, w - 36);
  }, { width: 256, height: 120, roughness: 0.34, metalness: 0.18, transparent: false });
  mountSurfaceDecal('kiln_lid_caution_plate', lidMesh, matCautionDecal, [0.24 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. SOCKETS & ANALYTICAL COLLIDERS
  addSocket('interior_socket', animGroup, [0, L.shelfTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lowerShelfTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([cradleMesh, lowerShelf, jacketMesh, ctrlBoxMesh], {
    name: 'col_kiln_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidMesh, lidHandle], {
    name: 'col_kiln_lid',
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