// Asset: ballistic_riot_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m modular ballistic riot barrier with recessed polycarbonate viewport, rear A-frame bracing,
// hinged top armored utility hatch (lid_pivot), ground-anchor lock lever (lever_pivot), and night beacons.

export const meta = {
  id: 'ballistic_riot_barrier',
  name: 'Ballistic Riot Barrier',
  pack: 'boundary_fence',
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
  affordances: ['modular_2m_snap', 'ballistic_cover', 'openable_hatch', 'tactical_beacon'],
  sceneTags: ['barrier', 'riot', 'ballistic', 'tactical', 'fence', 'modular', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular interlock mating face',
    snap_right: 'Right 2.0m modular interlock mating face',
    interior_socket: 'Recessed top armored utility bay for tactical radio or power pack',
    top_stack: 'Top center of hinged armored hatch for small deployable sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'hazard_industrial', 'metro_police']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.15,
      step: 0.15
    },
    hasStrobeBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Riot Wall',
      values: { colorway: 'tactical_slate', accentColor: '', barrierHeight: 1.85, hasStrobeBar: true, ribCount: 3, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Perimeter Shield',
      values: { colorway: 'tactical_slate', accentColor: '', barrierHeight: 1.55, hasStrobeBar: false, ribCount: 2, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Hazard Barricade',
      values: { colorway: 'hazard_industrial', accentColor: '', barrierHeight: 2.15, hasStrobeBar: true, ribCount: 4, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Metro Night Checkpoint',
      values: { colorway: 'metro_police', accentColor: '#00E5FF', barrierHeight: 1.85, hasStrobeBar: true, ribCount: 4, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Industrial Baffle',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', barrierHeight: 2.00, hasStrobeBar: false, ribCount: 3, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'modular_security_gate',
    'tactical_checkpoint_booth',
    'concrete_jersey_barrier',
    'portable_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'hazard_industrial', 'metro_police'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 1.55, 2.15, 1.85);
  const hasStrobeBar = options.hasStrobeBar !== undefined ? Boolean(options.hasStrobeBar) : true;
  const ribCount = clampInt(options.ribCount, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, hasStrobeBar, ribCount, openAmount, nightMode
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
    tactical_slate:    { armor: '#434B56', frame: '#2E343D', concrete: '#7A828E', hardware: '#B4C0CC', rubber: '#23272E', beacon: '#FF9E2C', stripe: '#E8B030', stencilBg: '#2B313A', label: 'SECTOR SHIELD' },
    hazard_industrial: { armor: '#525964', frame: '#333840', concrete: '#868D96', hardware: '#C4CDD6', rubber: '#22252A', beacon: '#FF9E2C', stripe: '#F0B429', stencilBg: '#30353D', label: 'CAUTION ZONE' },
    metro_police:      { armor: '#2D4568', frame: '#232C3B', concrete: '#78828E', hardware: '#C2CDD9', rubber: '#1F242B', beacon: '#00E5FF', stripe: '#E6EEF8', stencilBg: '#1D2F4A', label: 'METRO BARRIER' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const wallW = 2.0;
  const barrierH = barrierHeight;
  const plinthH = 0.24;
  const plinthD = 0.56;
  const panelD = 0.24;
  const topCapH = 0.14;
  const viewportH = 0.42;
  const viewportW = 1.14;
  const lowerTopY = barrierH - topCapH - viewportH;
  const viewportCenterY = lowerTopY + viewportH * 0.5;
  const topBayW = 1.06;
  const skidLen = 0.58;
  const skidH = 0.095;
  const skidX = 0.72;
  const L = strictLayout({
    wallW, barrierH, plinthH, plinthD, panelD, topCapH,
    viewportH, viewportW, lowerTopY, viewportCenterY,
    topBayW, skidLen, skidH, skidX, hasStrobeBar, ribCount
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.barrierH]
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.03, microKind: 'rubber'
  });
  const matArmor = makeMat('mat_barrier_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines', aoYRange: [0, L.barrierH]
  });
  const matFrame = makeMat('mat_barrier_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.84, aoYRange: [0, L.barrierH]
  });
  const matHardware = makeMat('mat_barrier_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matBeacon = makeMat('mat_barrier_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_armor) matByName.mat_barrier_armor.color.set(p.armor);
    if (matByName.mat_barrier_frame) matByName.mat_barrier_frame.color.set(p.frame);
    if (matByName.mat_barrier_hardware) matByName.mat_barrier_hardware.color.set(p.hardware);
    if (matByName.mat_barrier_beacon) {
      matByName.mat_barrier_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_barrier_beacon, bHex, 1.55);
    }
  });

  // 1. Primary 2.000m Weighted Ballast Plinth & Rear Stabilizer Outriggers
  const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  const plinthMesh = markNamedPart(makeMesh('barrier_ballast_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.075, 0.068, 0.012, 2, smooth));
  const frontBumper = markNamedPart(makeMesh('barrier_front_bumper', bumperGeo, matRubber));
  frontBumper.position.set(0, 0.085, L.plinthD * 0.5 + 0.018);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.skidH, L.skidLen, 0.014, 2, smooth));
  const padGeo = makeRoundedBox(0.16, 0.028, 0.16, 0.008, 1, smooth);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`barrier_rear_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sgn * L.skidX, L.skidH * 0.5, -L.plinthD * 0.5 - L.skidLen * 0.5 + 0.08);
    animGroup.add(skid);

    const rearPad = makeMesh(`barrier_anchor_pad_${tag}`, padGeo, matRubber);
    rearPad.position.set(sgn * L.skidX, 0.014, -L.plinthD * 0.5 - L.skidLen + 0.14);
    animGroup.add(rearPad);
  }
  skidGeo.dispose();
  padGeo.dispose();

  // 2. Main Lower Ballistic Shield Core (Flat x = ±1.000m Mating) + Sloped Front Glacis
  const lowerH = L.lowerTopY - L.plinthH + 0.02;
  const lowerWallGeo = makeRoundedBox(L.wallW, lowerH, L.panelD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  const lowerWall = markNamedPart(makeMesh('barrier_lower_wall', lowerWallGeo, matArmor));
  lowerWall.position.set(0, L.plinthH - 0.02 + lowerH * 0.5, 0);
  animGroup.add(lowerWall);
  lowerWallGeo.dispose();

  const glacisH = lowerH - 0.08;
  const glacisProfile = [
    [0.0, 0.0],
    [0.12, 0.0],
    [0.05, glacisH],
    [0.0, glacisH]
  ];
  const glacisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(glacisProfile, L.wallW - 0.08, 0.012, {
    axis: 'x', cornerRadius: 0.012, bevelSegments: 2
  }));
  const glacisMesh = markNamedPart(makeMesh('barrier_front_glacis', glacisGeo, matArmor));
  glacisMesh.position.set(0, L.plinthH + 0.02, L.panelD * 0.5 - 0.015);
  animGroup.add(glacisMesh);
  glacisGeo.dispose();

  // Flat tactical placard mounted on front glacis for unobstructed stencil decal
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.26, 0.28, 0.032, 0.008, 1, smooth));
  const placardMesh = markNamedPart(makeMesh('barrier_front_placard', placardGeo, matFrame));
  placardMesh.position.set(0, L.plinthH + glacisH * 0.56, L.panelD * 0.5 + 0.088);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_barrier_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 28;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 22, 22);
      ctx2d.lineTo(sx - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 22);
      ctx2d.lineTo(sx + stripeW, h - 22);
      ctx2d.lineTo(sx + stripeW - 22, h);
      ctx2d.lineTo(sx - 22, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.hardware;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 26, w - 16, h - 52);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('barrier_stencil_decal', placardMesh, matStencilDecal, [1.18, 0.24], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Upper Viewport Tier (Flat-Mating Side Piers + Recessed Bulletproof Polycarbonate Bay)
  const sidePierW = (L.wallW - L.viewportW) * 0.5;
  const pierGeo = makeRoundedBox(sidePierW, L.viewportH + 0.02, L.panelD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pier = markNamedPart(makeMesh(`barrier_viewport_pier_${tag}`, pierGeo, matArmor));
    pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.viewportCenterY, 0);
    animGroup.add(pier);
  }
  pierGeo.dispose();

  const viewportFrameGeo = makeRecessedPanel(L.viewportW, L.viewportH, L.panelD, 0.058, 0.17, 0.012, { face: '+z' });
  const viewportFrame = markNamedPart(makeMesh('barrier_viewport_frame', viewportFrameGeo, matFrame));
  viewportFrame.position.set(0, L.viewportCenterY, 0);
  viewportFrame.userData.aoOccluder = false;
  animGroup.add(viewportFrame);
  viewportFrameGeo.dispose();

  const rearBezelGeo = makeRecessedPanel(L.viewportW - 0.02, L.viewportH - 0.02, 0.055, 0.055, 0.036, 0.008, { face: '-z' });
  const rearBezel = makeMesh('barrier_viewport_rear_bezel', rearBezelGeo, matFrame);
  rearBezel.position.set(0, L.viewportCenterY, -L.panelD * 0.5 - 0.012);
  rearBezel.userData.aoOccluder = false;
  animGroup.add(rearBezel);
  rearBezelGeo.dispose();

  const glassGeo = makeRoundedBox(L.viewportW - 0.11, L.viewportH - 0.11, 0.024, 0.004, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('barrier_ballistic_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.viewportCenterY, 0.01);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.viewportH - 0.09, 0.024, 0.006, 1, smooth));
  for (const [mi, mx] of [[1, -0.32], [2, 0.32]]) {
    const mullion = makeMesh(`barrier_viewport_mullion_${mi}`, mullionGeo, matHardware);
    mullion.position.set(mx, L.viewportCenterY, 0.068);
    animGroup.add(mullion);
  }
  mullionGeo.dispose();

  // 4. Top Header Tier (Split Side Caps + Central Hollow Utility Bay for Hinged Hatch)
  const topSideW = (L.wallW - L.topBayW) * 0.5;
  const topSideGeo = makeRoundedBox(topSideW, L.topCapH, L.panelD + 0.03, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const topCap = markNamedPart(makeMesh(`barrier_top_cap_${tag}`, topSideGeo, matFrame));
    topCap.position.set(sgn * (L.wallW * 0.5 - topSideW * 0.5), L.barrierH - L.topCapH * 0.5, 0);
    animGroup.add(topCap);
  }
  topSideGeo.dispose();

  const topBayGeo = makeRecessedPanel(L.topBayW, L.topCapH, L.panelD + 0.03, 0.048, L.topCapH * 0.72, 0.010, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('barrier_top_utility_bay', topBayGeo, matFrame));
  topBay.position.set(0, L.barrierH - L.topCapH * 0.5, 0);
  topBay.userData.aoOccluder = false;
  animGroup.add(topBay);
  topBayGeo.dispose();

  const radioGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.056, 0.11, 0.008, 1, smooth));
  const radioUnit = makeMesh('barrier_comms_module', radioGeo, matArmor);
  radioUnit.position.set(0, L.barrierH - L.topCapH + 0.064, 0);
  animGroup.add(radioUnit);
  radioGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.36, 0.018, 0.022, 0.004, 1, 2.2);
  const statusLed = makeMesh('barrier_status_led', statusLedGeo, matBeacon, false);
  statusLed.position.set(0, L.barrierH - L.topCapH + 0.096, 0.028);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 5. Hinged Top Armored Utility Hatch (lid_pivot at upper-rear rim Z <= 0)
  const lidHingeZ = -(L.panelD + 0.03) * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.barrierH, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBayW + 0.02, 0.044, L.panelD + 0.05, 0.010, 2, smooth));
  const lidPlate = markNamedPart(makeMesh('barrier_hatch_lid', lidPlateGeo, matArmor));
  lidPlate.position.set(0, 0.022, -lidHingeZ);
  lidOffset.add(lidPlate);
  lidPlateGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.085, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -0.34], [2, 0.34]]) {
    const knuckle = makeMesh(`barrier_lid_hinge_${hi}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, 0.006, 0.008);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.068, 0.028, 0.006, 1, smooth));
  const lidLatch = makeMesh('barrier_lid_latch', latchGeo, matHardware);
  lidLatch.position.set(0, -0.010, -lidHingeZ * 2 + 0.016);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  const lidGripGeo = makeRoundedBox(0.28, 0.024, 0.032, 0.006, 1, smooth);
  const lidGrip = makeMesh('barrier_lid_handle', lidGripGeo, matHardware);
  lidGrip.position.set(0, 0.056, -lidHingeZ + 0.035);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  // 6. Vertical Armor Ribs, Rear A-Frame Struts, Interlock Couplers & Bolts
  const ribH = L.barrierH - L.plinthH - 0.10;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, ribH, 0.042, 0.008, 1, smooth));
  const ribXs = L.ribCount === 2 ? [-0.74, 0.74] : (L.ribCount === 3 ? [-0.76, 0.0, 0.76] : [-0.80, -0.34, 0.34, 0.80]);
  for (let i = 0; i < ribXs.length; i++) {
    const rx = ribXs[i];
    const rearRib = makeMesh(`barrier_rear_rib_${i + 1}`, ribGeo, matFrame);
    rearRib.position.set(rx, L.plinthH + ribH * 0.5, -L.panelD * 0.5 - 0.014);
    animGroup.add(rearRib);

    if (Math.abs(rx) > L.viewportW * 0.5 + 0.04) {
      const frontRib = makeMesh(`barrier_front_rib_${i + 1}`, ribGeo, matFrame);
      frontRib.position.set(rx, L.plinthH + ribH * 0.5, L.panelD * 0.5 + 0.012);
      animGroup.add(frontRib);
    }
  }
  ribGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `barrier_brace_upper_${tag}`,
      [sgn * L.skidX, L.lowerTopY + 0.14, -L.panelD * 0.5],
      [sgn * L.skidX, L.skidH * 0.85, -L.plinthD * 0.5 - L.skidLen + 0.16],
      0.032, matFrame, { embed: 0.028, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `barrier_brace_mid_${tag}`,
      [sgn * L.skidX, L.plinthH + 0.32, -L.panelD * 0.5],
      [sgn * L.skidX, L.skidH * 0.85, -L.plinthD * 0.5 - L.skidLen * 0.52],
      0.024, matHardware, { embed: 0.024, radialSeg: 8, parent: animGroup }
    );

    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.12, 0.075, 0.008, 1, smooth));
    const coupler = makeMesh(`barrier_interlock_hook_${tag}`, couplerGeo, matHardware);
    coupler.position.set(sgn * 0.968, L.plinthH + 0.38, -L.panelD * 0.5 - 0.018);
    animGroup.add(coupler);
    couplerGeo.dispose();
  }

  // Rear Operator Push Handles & Articulated Ground-Anchor Lock Lever (lever_pivot)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * 0.42;
    const hy = Math.min(L.lowerTopY - 0.12, 1.05);
    const barGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8);
    barGeo.rotateZ(Math.PI * 0.5);
    const gripBar = markNamedPart(makeMesh(`barrier_push_handle_${tag}`, barGeo, matRubber));
    gripBar.position.set(hx, hy, -L.panelD * 0.5 - 0.095);
    animGroup.add(gripBar);
    barGeo.dispose();

    for (const [si, sx] of [[1, -0.14], [2, 0.14]]) {
      makeStrutBetween(
        `barrier_handle_mount_${tag}_${si}`,
        [hx + sx, hy, -L.panelD * 0.5],
        [hx + sx, hy, -L.panelD * 0.5 - 0.095],
        0.014, matHardware, { embed: 0.018, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.34, 0.62, -L.panelD * 0.5 - 0.02], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.95, 0, 0] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.24, 0.032, 0.006, 1, smooth));
  const leverArm = makeMesh('barrier_lock_lever_arm', leverArmGeo, matHardware);
  leverArm.position.set(0, 0.11, -0.025);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.032, 10, 8);
  const leverKnob = makeMesh('barrier_lock_lever_knob', leverKnobGeo, matBeacon, false);
  leverKnob.position.set(0, 0.24, -0.025);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Chunky 1.5x Hardware Bolts along Front Armor Corners
  const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.022, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  const boltCoords = [
    [-0.86, L.plinthH + 0.12], [0.86, L.plinthH + 0.12],
    [-0.86, L.lowerTopY - 0.08], [0.86, L.lowerTopY - 0.08],
    [-0.86, L.barrierH - 0.07], [0.86, L.barrierH - 0.07]
  ];
  for (let bi = 0; bi < boltCoords.length; bi++) {
    const bolt = makeMesh(`barrier_bolt_${bi + 1}`, boltGeo, matHardware);
    bolt.position.set(boltCoords[bi][0], boltCoords[bi][1], L.panelD * 0.5 + 0.032);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 7. Optional Twin Tactical Strobe Beacons & Guard Cages (hasStrobeBar structure knob)
  if (L.hasStrobeBar) {
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.062, 0.036], [0.052, 0.044], [0, 0.044]], 12);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.046, 0.058], [0.032, 0.088], [0, 0.096]], 12);
    const cageGeo = new THREE.TorusGeometry(0.062, 0.008, 6, 12, Math.PI);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.78;
      const bBase = markNamedPart(makeMesh(`barrier_beacon_base_${tag}`, beaconBaseGeo, matFrame));
      bBase.position.set(bx, L.barrierH - 0.006, 0);
      animGroup.add(bBase);

      const bDome = markNamedPart(makeMesh(`barrier_beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false));
      bDome.position.set(bx, L.barrierH + 0.036, 0);
      animGroup.add(bDome);

      const cageA = makeMesh(`barrier_beacon_cage_${tag}_1`, cageGeo, matHardware);
      cageA.position.set(bx, L.barrierH + 0.040, 0);
      animGroup.add(cageA);

      const cageB = makeMesh(`barrier_beacon_cage_${tag}_2`, cageGeo, matHardware);
      cageB.position.set(bx, L.barrierH + 0.040, 0);
      cageB.rotation.y = Math.PI * 0.5;
      animGroup.add(cageB);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();
    cageGeo.dispose();
  }

  // 8. Standard Modular Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('interior_socket', animGroup, [0, L.barrierH - 0.07, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('top_stack', lidOffset, [0, 0.048, -lidHingeZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider([plinthMesh, lowerWall, viewportFrame, topBay], {
    name: 'col_barrier_shield',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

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