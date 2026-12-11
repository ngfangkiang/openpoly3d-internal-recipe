// Asset: toilet_paper_holder | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'toilet_paper_holder',
  name: 'Toilet Paper Holder',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cover', 'rotary_roll', 'surface_placement'],
  sceneTags: ['bathroom', 'toilet_paper_holder', 'interior', 'fixture', 'dispenser', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top vanity tray surface for smartphones, diffuser bottles, or small props',
    interior_socket: 'Lower recessed reserve caddy for spare tissue rolls or bathroom pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'matte_black_oak', 'porcelain_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.68,
      max: 0.84,
      step: 0.02
    },
    hasReserveRolls: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Caddy',
      values: { colorway: 'walnut_brass', accentColor: '', standHeight: 0.74, hasReserveRolls: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Stand',
      values: { colorway: 'porcelain_chrome', accentColor: '', standHeight: 0.68, hasReserveRolls: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deluxe Spa Pedestal',
      values: { colorway: 'matte_black_oak', accentColor: '', standHeight: 0.84, hasReserveRolls: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Nightlight Stand',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', standHeight: 0.76, hasReserveRolls: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Chrome Dispenser',
      values: { colorway: 'porcelain_chrome', accentColor: '#00E5FF', standHeight: 0.80, hasReserveRolls: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_wash_basin',
    'wall_vanity_mirror',
    'plush_bath_towel_rack',
    'automatic_soap_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'matte_black_oak', 'porcelain_chrome'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.68, 0.84, 0.74);
  const hasReserveRolls = options.hasReserveRolls !== undefined ? Boolean(options.hasReserveRolls) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasReserveRolls, openAmount, nightMode, scale: S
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
    walnut_brass: {
      wood: '#7A4F2B',
      metal: '#D4A24C',
      frame: '#3A414A',
      paper: '#FFF6E5',
      core: '#9C6B3F',
      matPad: '#3B8C5A',
      glow: '#FF9E2C'
    },
    matte_black_oak: {
      wood: '#5A3A22',
      metal: '#3A414A',
      frame: '#2E333B',
      paper: '#EEF5FB',
      core: '#8C6239',
      matPad: '#C93B4B',
      glow: '#00E5FF'
    },
    porcelain_chrome: {
      wood: '#E2C285',
      metal: '#B8C4D0',
      frame: '#525964',
      paper: '#FFF6E5',
      core: '#9C6B3F',
      matPad: '#2F6FD6',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    standH: standHeight * S,
    baseW: 0.34 * S,
    baseD: 0.28 * S,
    footH: 0.024 * S,
    plinthH: 0.042 * S,
    caddyH: 0.14 * S,
    uprightX: 0.125 * S,
    uprightZ: -0.055 * S,
    rUpright: 0.014 * S,
    shelfW: 0.32 * S,
    shelfH: 0.032 * S,
    shelfD: 0.22 * S,
    spindleY: (standHeight - 0.19) * S,
    spindleZ: 0.025 * S,
    rollLen: 0.18 * S,
    rRollOuter: 0.072 * S,
    rRollCore: 0.026 * S,
    rSpindle: 0.012 * S,
    hoodHingeY: (standHeight - 0.105) * S,
    hoodHingeZ: -0.045 * S,
    hoodW: 0.20 * S,
    hoodD: 0.145 * S,
    hoodThick: 0.014 * S,
    hasReserveRolls
  });

  const matWood = makeMat('mat_holder_wood', 'wood_natural', {
    color: pal.wood,
    roughness: roleProfile.roughnessLadder.fabricOrWood || 0.72,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_holder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_holder_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.48,
    hdrMetalness: 0.82
  });
  const matPaper = makeMat('mat_tp_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_tp_core', 'secondary_trim', {
    color: pal.core,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cork'
  });
  const matTrayPad = makeMat('mat_holder_pad', 'cloth_accent', {
    color: pal.matPad,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_wood) matByName.mat_holder_wood.color.set(p.wood);
    if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.metal);
    if (matByName.mat_holder_frame) matByName.mat_holder_frame.color.set(p.frame);
    if (matByName.mat_tp_paper) matByName.mat_tp_paper.color.set(p.paper);
    if (matByName.mat_tp_core) matByName.mat_tp_core.color.set(p.core);
    if (matByName.mat_holder_pad) matByName.mat_holder_pad.color.set(p.matPad);
    if (matByName.mat_holder_glow) {
      matByName.mat_holder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_holder_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_holder_glow, gHex, 1.45);
    }
  });

  // 1. Weighted Pedestal Base & Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, L.footH],
    [0, L.footH]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.045 * S);
      const fz = sz * (L.baseD * 0.5 - 0.045 * S);
      const foot = makeMesh(`holder_foot_${tag}`, footGeo, matFrame);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const rivet = makeMesh(`holder_base_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + L.plinthH + 0.003 * S, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.014 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('holder_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Lower Recessed Reserve Caddy Basket (upward-opening cavity)
  const caddyY = L.footH + L.plinthH + L.caddyH * 0.5 - 0.008 * S;
  const caddyGeo = makeRecessedPanel(
    L.baseW - 0.024 * S,
    L.caddyH,
    L.baseD - 0.024 * S,
    0.022 * S,
    L.caddyH * 0.76,
    0.008 * S,
    { upAxis: '+y' }
  );
  const caddyMesh = markNamedPart(makeMesh('holder_reserve_caddy', caddyGeo, matWood));
  caddyMesh.position.set(0, caddyY, 0);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const caddyTrimBand = makeMesh(
    'holder_caddy_trim_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.012 * S, 0.018 * S, L.baseD - 0.012 * S, 0.005 * S, 1, 2.6)),
    matMetal
  );
  caddyTrimBand.position.set(0, L.footH + L.plinthH + L.caddyH * 0.72, 0);
  animGroup.add(caddyTrimBand);

  // 2. Twin Structural Uprights, Side Rails & Rear Service Panel
  const topShelfBottomY = L.standH - L.shelfH;
  const uprightBottomY = L.footH + L.plinthH + L.caddyH - 0.018 * S;
  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.uprightX;
    makeStrutBetween(
      `holder_upright_${sideTag}`,
      [ux, uprightBottomY, L.uprightZ],
      [ux, topShelfBottomY + 0.012 * S, L.uprightZ],
      L.rUpright,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );

    const collarBot = makeMesh(
      `holder_upright_collar_${sideTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.6)),
      matFrame
    );
    collarBot.position.set(ux, uprightBottomY + 0.014 * S, L.uprightZ);
    animGroup.add(collarBot);

    // Forward cantilever trunnion arm supporting the toilet paper roll spindle
    makeStrutBetween(
      `holder_trunnion_arm_${sideTag}`,
      [ux, L.spindleY, L.uprightZ],
      [ux, L.spindleY, L.spindleZ],
      0.011 * S,
      matMetal,
      { parent: animGroup, embed: 0.010 * S }
    );

    const endCap = makeMesh(
      `holder_spindle_cap_${sideTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.6)),
      matMetal
    );
    endCap.position.set(ux + sgn * 0.008 * S, L.spindleY, L.spindleZ);
    animGroup.add(endCap);
  }

  // Rear Stabilizer Backboard & Service Panel (-Z view polish)
  const backPanelH = 0.22 * S;
  const backPanelY = L.spindleY + 0.02 * S;
  const backPanelGeo = makeRecessedPanel(
    L.uprightX * 2 + 0.04 * S,
    backPanelH,
    0.026 * S,
    0.018 * S,
    0.012 * S,
    0.005 * S,
    { upAxis: '-z' }
  );
  const backPanel = markNamedPart(makeMesh('holder_rear_service_panel', backPanelGeo, matFrame));
  backPanel.position.set(0, backPanelY, L.uprightZ - 0.012 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(
      `holder_rear_bumper_${sgn > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
      matTrayPad
    );
    bumper.position.set(sgn * (L.uprightX - 0.01 * S), backPanelY, L.uprightZ - 0.026 * S);
    animGroup.add(bumper);
  }

  // 3. Top Phone / Courtesy Vanity Shelf + Under-Shelf Nightlight Strip
  const topShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.012 * S, 2, 2.5));
  const topShelf = markNamedPart(makeMesh('holder_top_shelf', topShelfGeo, matWood));
  topShelf.position.set(0, L.standH - L.shelfH * 0.5, -0.015 * S);
  animGroup.add(topShelf);
  topShelfGeo.dispose();

  const trayMatMesh = makeMesh(
    'holder_shelf_inlay_mat',
    makeRoundedBox(L.shelfW - 0.036 * S, 0.008 * S, L.shelfD - 0.036 * S, 0.003 * S, 1, 2.6),
    matTrayPad
  );
  trayMatMesh.position.set(0, L.standH + 0.003 * S, -0.015 * S);
  animGroup.add(trayMatMesh);

  const shelfGuardRail = makeMesh(
    'holder_shelf_guard_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
    matMetal
  );
  shelfGuardRail.position.set(0, L.standH + 0.006 * S, -0.015 * S + L.shelfD * 0.5 - 0.014 * S);
  animGroup.add(shelfGuardRail);

  const ledStrip = markNamedPart(makeMesh(
    'holder_night_led_strip',
    makeRoundedBox(L.shelfW * 0.68, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.6),
    matGlow,
    false
  ));
  ledStrip.position.set(0, L.standH - L.shelfH - 0.003 * S, 0.025 * S);
  animGroup.add(ledStrip);

  // 4. Rotary Toilet Paper Spindle & Sculpted Tissue Roll (`roll_spindle_pivot`)
  const spindlePivot = markNamedPart(mountPivotAtLocal('roll_spindle_pivot', animGroup, [0, L.spindleY, L.spindleZ], {
    role: 'spindle_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const spindleOffset = makeOffsetGroup(spindlePivot, 'roll_spin_offset', { rot: [openAmount * 0.85, 0, 0] });

  const spindleBarGeo = makeLatheProfile([
    [0, -L.uprightX - 0.006 * S],
    [L.rSpindle, -L.uprightX - 0.006 * S],
    [L.rSpindle, L.uprightX + 0.006 * S],
    [0, L.uprightX + 0.006 * S]
  ], 10);
  spindleBarGeo.rotateZ(-Math.PI * 0.5);
  const spindleBar = makeMesh('holder_spindle_bar', spindleBarGeo, matMetal);
  spindleOffset.add(spindleBar);
  spindleBarGeo.dispose();

  const halfRoll = L.rollLen * 0.5;
  const coreTubeGeo = makeLatheProfile([
    [0, -halfRoll - 0.004 * S],
    [L.rRollCore, -halfRoll - 0.004 * S],
    [L.rRollCore, halfRoll + 0.004 * S],
    [0, halfRoll + 0.004 * S]
  ], 14);
  coreTubeGeo.rotateZ(-Math.PI * 0.5);
  const coreTube = makeMesh('tp_cardboard_core', coreTubeGeo, matCore);
  spindleOffset.add(coreTube);
  coreTubeGeo.dispose();

  const rollGeo = makeLatheProfile([
    [0, -halfRoll],
    [L.rRollCore + 0.003 * S, -halfRoll],
    [L.rRollOuter - 0.005 * S, -halfRoll],
    [L.rRollOuter, -halfRoll + 0.008 * S],
    [L.rRollOuter * 1.01, 0],
    [L.rRollOuter, halfRoll - 0.008 * S],
    [L.rRollOuter - 0.005 * S, halfRoll],
    [L.rRollCore + 0.003 * S, halfRoll],
    [0, halfRoll]
  ], 20);
  rollGeo.rotateZ(-Math.PI * 0.5);
  const mainRoll = markNamedPart(makeMesh('tp_main_roll', rollGeo, matPaper));
  spindleOffset.add(mainRoll);
  rollGeo.dispose();

  // Hanging Front Paper Sheet Tail
  const sheetH = 0.125 * S;
  const sheetGeo = makeSubdividedSheet(L.rollLen * 0.96, sheetH, 0.006 * S, {
    segX: 6,
    segY: 6,
    curveZ: 0.012 * S,
    pleatAmp: 0.002 * S,
    pleatCount: 3,
    centered: true
  });
  const hangingSheet = markNamedPart(makeMesh('tp_hanging_sheet', sheetGeo, matPaper));
  hangingSheet.position.set(0, -sheetH * 0.46, L.rRollOuter - 0.002 * S);
  spindleOffset.add(hangingSheet);
  sheetGeo.dispose();

  // 5. Hinged Tear-Bar / Dust Cover Hood (`lid_pivot`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hoodHingeY, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(
      `holder_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
      matFrame
    );
    knuckle.position.set(sgn * (L.hoodW * 0.42), 0, 0);
    lidOffset.add(knuckle);
  }

  const hoodFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodThick, L.hoodD, 0.006 * S, 2, 2.5));
  const hoodFlap = markNamedPart(makeMesh('holder_hood_flap', hoodFlapGeo, matMetal));
  hoodFlap.position.set(0, 0.004 * S, L.hoodD * 0.5 - 0.006 * S);
  lidOffset.add(hoodFlap);
  hoodFlapGeo.dispose();

  const hoodTearLipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.hoodW * 0.48, 0.006 * S],
      [L.hoodW * 0.48, 0.006 * S],
      [L.hoodW * 0.44, -0.026 * S],
      [-L.hoodW * 0.44, -0.026 * S]
    ],
    0.012 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const hoodTearLip = makeMesh('holder_hood_tear_lip', hoodTearLipGeo, matMetal);
  hoodTearLip.position.set(0, -0.006 * S, L.hoodD - 0.012 * S);
  lidOffset.add(hoodTearLip);
  hoodTearLipGeo.dispose();

  // 6. Decals: Quilted Paper Pattern & Rear Brand Plaque (`maxWidth` enforced)
  const matPaperDecal = makeCanvasDecal('mat_tp_quilted_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8C7B4';
    ctx2d.lineWidth = 3;
    ctx2d.setLineDash([8, 6]);
    ctx2d.beginPath();
    ctx2d.moveTo(16, 28);
    ctx2d.lineTo(w - 16, 28);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#E6D6C3';
    for (const cx of [w * 0.28, w * 0.5, w * 0.72]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.62, 14, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, roughness: 0.85, metalness: 0.02 });

  mountSurfaceDecal('tp_sheet_quilt_decal', hangingSheet, matPaperDecal, [L.rollLen * 0.78, sheetH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: spindleOffset
  });

  const matBadgeDecal = makeCanvasDecal('mat_holder_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F37';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C166';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BATH PRO', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('holder_front_badge_decal', caddyMesh, matBadgeDecal, [0.11 * S, 0.045 * S], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Structure Knob (`hasReserveRolls`): Spare Rolls in Caddy + Top Wet-Wipes Box
  if (L.hasReserveRolls) {
    const rSpare = 0.056 * S;
    const spareH = 0.115 * S;
    const spareRollGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [rSpare, 0.005 * S],
      [rSpare, spareH - 0.005 * S],
      [0.018 * S, spareH],
      [0, spareH]
    ], 16);
    const spareCoreGeo = makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.020 * S, spareH + 0.004 * S],
      [0, spareH + 0.004 * S]
    ], 12);

    const caddyFloorY = L.footH + L.plinthH + 0.024 * S;
    for (const [idx, rx, rz] of [[1, -0.068 * S, 0.018 * S], [2, 0.068 * S, 0.018 * S]]) {
      const sRoll = markNamedPart(makeMesh(`tp_reserve_roll_${idx}`, spareRollGeo, matPaper));
      sRoll.position.set(rx, caddyFloorY, rz);
      const sCore = makeMesh(`tp_reserve_core_${idx}`, spareCoreGeo, matCore);
      sCore.position.set(rx, caddyFloorY, rz);
      animGroup.add(sRoll, sCore);
    }
    spareRollGeo.dispose();
    spareCoreGeo.dispose();

    // Top Vanity Wet-Wipes Dispenser Box
    const wipesW = 0.15 * S;
    const wipesH = 0.058 * S;
    const wipesD = 0.105 * S;
    const wipesBody = markNamedPart(makeMesh(
      'holder_wipes_box',
      bakeConvexEdgeHighlight(makeRoundedBox(wipesW, wipesH, wipesD, 0.012 * S, 2, 2.4)),
      matPaper
    ));
    wipesBody.position.set(-0.045 * S, L.standH + wipesH * 0.5 + 0.004 * S, -0.018 * S);
    wipesBody.rotation.y = 0.06;
    animGroup.add(wipesBody);

    const wipesLid = makeMesh(
      'holder_wipes_lid',
      bakeConvexEdgeHighlight(makeRoundedBox(wipesW * 0.58, 0.012 * S, wipesD * 0.58, 0.005 * S, 1, 2.6)),
      matMetal
    );
    wipesLid.position.set(-0.045 * S, L.standH + wipesH + 0.008 * S, -0.018 * S);
    wipesLid.rotation.y = 0.06;
    animGroup.add(wipesLid);
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.standH + 0.006 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.plinthH + 0.04 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_toilet_paper_holder',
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