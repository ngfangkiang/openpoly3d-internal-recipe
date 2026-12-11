// Asset: dock_loading_platform | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2m hydraulic dock loading platform with articulated leveler ramp, telescoping piston, safety guardrails, beacon stanchion, and seated cargo pallet.

export const meta = {
  id: 'dock_loading_platform',
  name: 'Dock Loading Platform',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'hydraulic_leveler', 'cargo_staging', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'dock', 'loading', 'platform', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.74 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular docking bay seam at X = -1.0m',
    snap_right: 'Right 2.0m modular docking bay seam at X = +1.0m',
    top_stack: 'Center of articulated steel leveler ramp for wheeled carts or cargo props',
    interior_socket: 'Rear deck staging zone for pallets, crates, or logistics equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_yellow',
      options: ['industrial_yellow', 'port_cobalt', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCargoPallet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Logistics Bay',
      values: { colorway: 'industrial_yellow', accentColor: '', platformHeight: 1.05, hasGuardRails: true, hasCargoPallet: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Dock Apron',
      values: { colorway: 'industrial_yellow', accentColor: '', platformHeight: 0.85, hasGuardRails: false, hasCargoPallet: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'High Cobalt Elevated Bay',
      values: { colorway: 'port_cobalt', accentColor: '', platformHeight: 1.25, hasGuardRails: true, hasCargoPallet: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Active Bay',
      values: { colorway: 'port_cobalt', accentColor: '#00E5FF', platformHeight: 1.10, hasGuardRails: true, hasCargoPallet: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Orange Open Freight Dock',
      values: { colorway: 'hazard_orange', accentColor: '#FF9E2C', platformHeight: 0.95, hasGuardRails: false, hasCargoPallet: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'warehouse_rolling_shutter_wall',
    'industrial_cargo_pallet_stack',
    'warehouse_safety_barrier_2m'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_yellow', 'port_cobalt', 'hazard_orange'], 'industrial_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformHeight = clamp(options.platformHeight, 0.85, 1.25, 1.05);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const hasCargoPallet = options.hasCargoPallet !== undefined ? Boolean(options.hasCargoPallet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, platformHeight, hasGuardRails, hasCargoPallet, openAmount, nightMode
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
    industrial_yellow: { safety: '#E6B422', concrete: '#8A9199', steel: '#697482', darkIron: '#363D47', crate: '#3B6E8C', beacon: '#FF9E2C' },
    port_cobalt:       { safety: '#2F6FD6', concrete: '#7D8794', steel: '#768291', darkIron: '#2F3640', crate: '#C96A2B', beacon: '#00E5FF' },
    hazard_orange:     { safety: '#E06824', concrete: '#868A8E', steel: '#636B75', darkIron: '#333840', crate: '#3E7A56', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const platformD = 1.96;
  const pitW = 1.32;
  const pitD = 1.18;
  const pitDepth = 0.34;
  const pitRearZ = platformD * 0.5 - pitD;
  const rearDeckD = platformD - pitD;
  const sidePierW = (2.0 - pitW) * 0.5;

  const L = strictLayout({
    wallW: 2.0,
    platformD,
    deckY: platformHeight,
    pitW,
    pitD,
    pitDepth,
    pitFloorY: platformHeight - pitDepth,
    pitRearZ,
    rearDeckD,
    sidePierW,
    rampW: 1.26,
    rampD: 1.14,
    rampThick: 0.056,
    lipD: 0.20,
    bumperW: 0.24,
    bumperH: 0.38,
    bumperD: 0.11,
    railH: 0.90,
    smooth: roleProfile.smoothness || 2.45
  });

  const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    aoYRange: [0, L.deckY], weathering: roleProfile.weatheringPreset
  });
  const matSafety = makeMat('mat_dock_safety', 'primary_surface', {
    color: pal.safety, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_dock_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_dock_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matChrome = makeMat('mat_dock_chrome', 'metal_hardware', {
    color: '#C4CFD9', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: '#A27345', roughness: 0.74, metalness: 0.02
  });
  const matCrate = makeMat('mat_dock_crate', 'cloth_accent', {
    color: pal.crate, roughness: 0.58, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.45, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_dock_safety) matByName.mat_dock_safety.color.set(p.safety);
    if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
    if (matByName.mat_dock_steel) matByName.mat_dock_steel.color.set(p.steel);
    if (matByName.mat_dock_dark_iron) matByName.mat_dock_dark_iron.color.set(p.darkIron);
    if (matByName.mat_dock_crate) matByName.mat_dock_crate.color.set(p.crate);
    if (matByName.mat_dock_beacon) {
      matByName.mat_dock_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_dock_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_dock_beacon, bHex, 1.55);
    }
  });

  const plinthGeo = makeRoundedBox(L.wallW, L.pitFloorY, L.platformD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
  const plinthMesh = markNamedPart(makeMesh('dock_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.pitFloorY * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pierGeo = makeRoundedBox(L.sidePierW, L.pitDepth, L.platformD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pier = markNamedPart(makeMesh(`dock_side_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.pitFloorY + L.pitDepth * 0.5, 0);
    animGroup.add(pier);
  }
  pierGeo.dispose();

  const rearDeckGeo = makeRoundedBox(L.pitW, L.pitDepth, L.rearDeckD, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
  const rearDeck = markNamedPart(makeMesh('dock_rear_deck', rearDeckGeo, matConcrete));
  rearDeck.position.set(0, L.pitFloorY + L.pitDepth * 0.5, -L.platformD * 0.5 + L.rearDeckD * 0.5);
  animGroup.add(rearDeck);
  rearDeckGeo.dispose();

  const pitFloorPlateGeo = makeRoundedBox(L.pitW - 0.02, 0.024, L.pitD - 0.02, 0.005, 1, 2.8);
  const pitFloorPlate = markNamedPart(makeMesh('dock_pit_floor_plate', pitFloorPlateGeo, matDarkIron));
  pitFloorPlate.position.set(0, L.pitFloorY + 0.012, L.pitRearZ + L.pitD * 0.5);
  animGroup.add(pitFloorPlate);
  pitFloorPlateGeo.dispose();

  const pitBackWallGeo = makeRoundedBox(L.pitW - 0.02, L.pitDepth - 0.03, 0.028, 0.006, 1, 2.8);
  const pitBackWall = makeMesh('dock_pit_back_liner', pitBackWallGeo, matDarkIron);
  pitBackWall.position.set(0, L.pitFloorY + L.pitDepth * 0.5, L.pitRearZ + 0.014);
  animGroup.add(pitBackWall);
  pitBackWallGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.024, 0.048, 0.058, 0.008, 1, 2.8));
  const bumperPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW + 0.04, L.bumperH + 0.04, 0.022, 0.006, 1, 2.8));
  const bumperGeo = makeRoundedBox(L.bumperW, L.bumperH, L.bumperD, 0.018, 2, 2.3);
  const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.026, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const curb = makeMesh(`dock_front_curb_${tag}`, curbGeo, matSafety);
    curb.position.set(px, L.deckY - 0.016, L.platformD * 0.5 - 0.018);
    animGroup.add(curb);

    const bPlate = makeMesh(`dock_bumper_plate_${tag}`, bumperPlateGeo, matDarkIron);
    bPlate.position.set(px, L.deckY - L.bumperH * 0.5 - 0.04, L.platformD * 0.5 + 0.006);
    animGroup.add(bPlate);

    const bumper = markNamedPart(makeMesh(`dock_rubber_bumper_${tag}`, bumperGeo, matRubber));
    bumper.position.set(px, L.deckY - L.bumperH * 0.5 - 0.04, L.platformD * 0.5 + L.bumperD * 0.5 + 0.010);
    animGroup.add(bumper);

    for (const [bi, bxOff, byOff] of [[1, -0.09, 0.14], [2, 0.09, 0.14], [3, -0.09, -0.14], [4, 0.09, -0.14]]) {
      const bolt = makeMesh(`dock_bumper_bolt_${tag}_${bi}`, boltGeo, matChrome);
      bolt.position.set(px + bxOff, L.deckY - L.bumperH * 0.5 - 0.04 + byOff, L.platformD * 0.5 + 0.018);
      animGroup.add(bolt);
    }
  }
  curbGeo.dispose(); bumperPlateGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  const guideStripGeo = makeRoundedBox(L.pitW - 0.16, 0.022, 0.018, 0.005, 1, 2.4);
  const guideStrip = markNamedPart(makeMesh('dock_front_guide_light', guideStripGeo, matBeacon, false));
  guideStrip.position.set(0, L.pitFloorY - 0.06, L.platformD * 0.5 + 0.008);
  animGroup.add(guideStrip);
  guideStripGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_dock_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    for (let x = -h; x < w + h; x += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 28, h);
      ctx2d.lineTo(x + 28 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.24, h * 0.14, w * 0.52, h * 0.72);
    ctx2d.strokeStyle = '#E6B422';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.24 + 4, h * 0.14 + 4, w * 0.52 - 8, h * 0.72 - 8);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOCK BAY 04', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 512, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('dock_front_bay_stencil', plinthMesh, matHazardDecal, [1.18, 0.24], {
    face: '+z',
    offsetUV: [0, -0.02],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const rearStripeGeo = makeRoundedBox(1.88, 0.012, 0.075, 0.003, 1, 2.4);
  const rearStripe = makeMesh('dock_rear_safety_stripe', rearStripeGeo, matSafety);
  rearStripe.position.set(0, L.deckY + 0.004, -L.platformD * 0.5 + 0.055);
  animGroup.add(rearStripe);
  rearStripeGeo.dispose();

  const rearBumperBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.84, 0.072, 0.048, 0.010, 1, 2.6));
  const rearBumperBar = makeMesh('dock_rear_kick_beam', rearBumperBarGeo, matDarkIron);
  rearBumperBar.position.set(0, 0.08, -L.platformD * 0.5 - 0.016);
  animGroup.add(rearBumperBar);
  rearBumperBarGeo.dispose();

  const rearConduitGeo = makeTaperedTube(
    [[0.78, L.deckY - 0.04, -0.35], [0.78, L.deckY - 0.04, -L.platformD * 0.5 - 0.022], [0.78, 0.28, -L.platformD * 0.5 - 0.022], [0.22, 0.28, -L.platformD * 0.5 - 0.022]],
    0.018, 16, 8
  );
  const rearConduit = makeMesh('dock_rear_hydraulic_conduit', rearConduitGeo, matDarkIron);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY - L.rampThick * 0.5, L.pitRearZ + 0.02], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 8] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.36, 0, 0] });

  const rampDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampThick, L.rampD, 0.010, 2, 2.6));
  const rampDeck = markNamedPart(makeMesh('dock_leveler_ramp', rampDeckGeo, matSteel));
  rampDeck.position.set(0, 0, L.rampD * 0.5);
  lidOffset.add(rampDeck);
  rampDeckGeo.dispose();

  const ribGeo = makeRoundedBox(0.048, 0.068, L.rampD - 0.12, 0.008, 1, 2.8);
  for (const [ri, rx] of [[1, -0.42], [2, 0], [3, 0.42]]) {
    const rib = makeMesh(`dock_ramp_rib_${ri}`, ribGeo, matDarkIron);
    rib.position.set(rx, -L.rampThick * 0.5 - 0.028, L.rampD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const toeGuardGeo = makeRoundedBox(0.024, 0.20, L.rampD - 0.06, 0.006, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tg = makeMesh(`dock_ramp_toeguard_${sgn > 0 ? 'l' : 'r'}`, toeGuardGeo, matSafety);
    tg.position.set(sgn * (L.rampW * 0.5 - 0.016), -0.105, L.rampD * 0.5);
    lidOffset.add(tg);
  }
  toeGuardGeo.dispose();

  const lipProfile = [[0, 0.022], [L.lipD, 0.006], [L.lipD, -0.012], [0, -0.024]];
  const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lipProfile, L.rampW - 0.02, 0.006, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }));
  const rampLip = markNamedPart(makeMesh('dock_ramp_front_lip', lipGeo, matSafety));
  rampLip.position.set(0, 0.002, L.rampD - 0.008);
  lidOffset.add(rampLip);
  lipGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.14, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -0.44], [2, 0], [3, 0.44]]) {
    const hb = makeMesh(`dock_lip_hinge_${hi}`, hingeBarrelGeo, matChrome);
    hb.position.set(hx, -0.006, L.rampD - 0.004);
    lidOffset.add(hb);
  }
  hingeBarrelGeo.dispose();

  buildTelescopingPiston(
    'dock_hydraulic_ram',
    animGroup,
    [0, L.pitFloorY + 0.022, L.pitRearZ + 0.28],
    lidOffset,
    [0, -0.048, 0.62],
    [0.052, 0.032],
    { cylinder: matDarkIron, rod: matChrome },
    { embed: 0.02, maxStrokeRatio: 1.85 }
  );

  const ctrlX = 0.80;
  const ctrlZ = -0.34;
  const ctrlBase = makeMesh('control_stanchion_flange', makeRoundedBox(0.16, 0.024, 0.16, 0.006, 1, 2.8), matDarkIron);
  ctrlBase.position.set(ctrlX, L.deckY + 0.006, ctrlZ);
  animGroup.add(ctrlBase);

  const ctrlPost = markNamedPart(makeMesh('control_stanchion_post', makeRoundedBox(0.068, 1.38, 0.068, 0.012, 2, 2.5), matDarkIron));
  ctrlPost.position.set(ctrlX, L.deckY + 0.69, ctrlZ);
  animGroup.add(ctrlPost);

  const ctrlBoxGeo = makeRecessedPanel(0.24, 0.30, 0.15, 0.022, 0.024, 0.010, { upAxis: '+z' });
  const ctrlBox = markNamedPart(makeMesh('control_panel_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(ctrlX, L.deckY + 0.88, ctrlZ + 0.06);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const matCtrlDecal = makeCanvasDecal('mat_dock_ctrl_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8696';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.beginPath(); ctx2d.arc(w * 0.34, h * 0.34, 24, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#E04F4F';
    ctx2d.beginPath(); ctx2d.arc(w * 0.68, h * 0.34, 24, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillRect(w * 0.18, h * 0.62, w * 0.64, h * 0.22);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LEVELER', w * 0.5, h * 0.73, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('control_panel_faceplate', ctrlBox, matCtrlDecal, [0.18, 0.24], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024,
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlX - 0.12, L.deckY + 0.88, ctrlZ + 0.06], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 0.9, 0, 0] });
  const leverArm = makeMesh('control_lever_arm', makeRoundedBox(0.024, 0.14, 0.024, 0.006, 1, 2.4), matChrome);
  leverArm.position.set(-0.012, 0.06, 0);
  const leverKnob = makeMesh('control_lever_knob', new THREE.SphereGeometry(0.028, 10, 8), matSafety);
  leverKnob.position.set(-0.012, 0.135, 0);
  leverOffset.add(leverArm, leverKnob);

  const beaconBase = makeMesh('dock_beacon_housing', makeRoundedBox(0.14, 0.10, 0.14, 0.014, 2, 2.5), matDarkIron);
  beaconBase.position.set(ctrlX, L.deckY + 1.40, ctrlZ);
  const beaconCore = markNamedPart(makeMesh('dock_beacon_core', new THREE.CylinderGeometry(0.042, 0.042, 0.10, 12), matBeacon, false));
  beaconCore.position.set(ctrlX, L.deckY + 1.49, ctrlZ);
  const beaconLens = makeMesh('dock_beacon_lens', new THREE.CylinderGeometry(0.056, 0.058, 0.12, 12), matGlass, false);
  beaconLens.position.set(ctrlX, L.deckY + 1.50, ctrlZ);
  const beaconCap = makeMesh('dock_beacon_cap', makeRoundedBox(0.13, 0.028, 0.13, 0.010, 1, 2.6), matDarkIron);
  beaconCap.position.set(ctrlX, L.deckY + 1.57, ctrlZ);
  animGroup.add(beaconBase, beaconCore, beaconLens, beaconCap);

  if (hasGuardRails) {
    const postGeo = makeRoundedBox(0.052, L.railH, 0.052, 0.010, 2, 2.5);
    const flangeGeo = makeRoundedBox(0.11, 0.020, 0.11, 0.006, 1, 2.8);
    const kickGeo = makeRoundedBox(0.024, 0.11, L.platformD - 0.34, 0.005, 1, 2.6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rx = sgn * 0.90;
      const zFront = L.platformD * 0.5 - 0.18;
      const zRear = -L.platformD * 0.5 + 0.18;

      for (const [pi, pz] of [['f', zFront], ['m', 0], ['b', zRear]]) {
        const fl = makeMesh(`guardrail_flange_${tag}_${pi}`, flangeGeo, matDarkIron);
        fl.position.set(rx, L.deckY + 0.005, pz);
        const post = makeMesh(`guardrail_post_${tag}_${pi}`, postGeo, matSafety);
        post.position.set(rx, L.deckY + L.railH * 0.5, pz);
        animGroup.add(fl, post);
      }

      makeStrutBetween(`guardrail_top_${tag}`, [rx, L.deckY + L.railH - 0.04, zRear], [rx, L.deckY + L.railH - 0.04, zFront], 0.022, matSafety, { embed: 0.018, radialSeg: 8, parent: animGroup });
      makeStrutBetween(`guardrail_mid_${tag}`, [rx, L.deckY + L.railH * 0.52, zRear], [rx, L.deckY + L.railH * 0.52, zFront], 0.018, matSafety, { embed: 0.018, radialSeg: 8, parent: animGroup });

      const kick = makeMesh(`guardrail_kickplate_${tag}`, kickGeo, matSafety);
      kick.position.set(rx, L.deckY + 0.068, 0);
      animGroup.add(kick);
    }
    postGeo.dispose(); flangeGeo.dispose(); kickGeo.dispose();
  }

  if (hasCargoPallet) {
    const palX = -0.22;
    const palZ = -0.59;
    const palW = 0.84;
    const palD = 0.64;
    const stringerH = 0.082;
    const slatH = 0.024;
    const palBaseY = L.deckY - 0.008;

    const stringerGeo = makeRoundedBox(0.068, stringerH, palD, 0.008, 1, 2.5);
    for (const [si, sx] of [[1, -0.35], [2, 0], [3, 0.35]]) {
      const st = makeMesh(`pallet_stringer_${si}`, stringerGeo, matWood);
      st.position.set(palX + sx, palBaseY + stringerH * 0.5, palZ);
      animGroup.add(st);
    }
    stringerGeo.dispose();

    const slatGeo = makeRoundedBox(palW, slatH, 0.098, 0.006, 1, 2.5);
    for (const [di, dz] of [[1, -0.25], [2, -0.125], [3, 0], [4, 0.125], [5, 0.25]]) {
      const sl = makeMesh(`pallet_slat_${di}`, slatGeo, matWood);
      sl.position.set(palX, palBaseY + stringerH + slatH * 0.5 - 0.004, palZ + dz);
      animGroup.add(sl);
    }
    slatGeo.dispose();

    const crateW = 0.64;
    const crateH = 0.44;
    const crateD = 0.48;
    const crateY = palBaseY + stringerH + slatH - 0.010 + crateH * 0.5;
    const crateMesh = markNamedPart(makeMesh('dock_cargo_crate', makeRoundedBox(crateW, crateH, crateD, 0.018, 2, 2.4), matCrate));
    crateMesh.position.set(palX, crateY, palZ);
    animGroup.add(crateMesh);

    const strapGeo = makeRoundedBox(0.028, crateH + 0.016, crateD + 0.016, 0.005, 1, 2.6);
    for (const [bi, bx] of [[1, -0.18], [2, 0.18]]) {
      const strap = makeMesh(`cargo_crate_strap_${bi}`, strapGeo, matDarkIron);
      strap.position.set(palX + bx, crateY, palZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const matLabelDecal = makeCanvasDecal('mat_dock_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2EFE9';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E232A';
      for (let i = 0; i < 16; i++) {
        const bw = (i % 3 === 0) ? 8 : 4;
        ctx2d.fillRect(20 + i * 13, 18, bw, 56);
      }
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CARGO #04', w * 0.5, 106, w - 24);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('cargo_crate_label', crateMesh, matLabelDecal, [0.22, 0.11], {
      face: '+z',
      offsetUV: [0, 0.04],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
  addSocket('top_stack', lidOffset, [0, L.rampThick * 0.5, L.rampD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [-0.22, L.deckY, -0.59], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider([plinthMesh, rearDeck], { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(rampDeck, { name: 'col_dock_ramp', type: 'box', parentNode: lidOffset, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}