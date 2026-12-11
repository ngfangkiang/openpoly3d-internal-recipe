// Asset: prison_security_gate | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (#12) | Rig: hinge_mechanism | Grid: 2.000m Locked
// Primary concrete/steel frame + articulated barred security gate + optional keypad/beacon rig

export const meta = {
  id: 'prison_security_gate',
  name: 'Prison Security Gate',
  pack: 'prison_escape',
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
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'security_checkpoint'],
  sceneTags: ['prison', 'security', 'gate', 'bars', 'modular', 'cellblock', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating plane (-X)',
    snap_right: 'Right 2.0m modular wall mating plane (+X)',
    top_stack: 'Top cornice center for mounting floodlights, cameras, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'max_security_slate',
      options: ['max_security_slate', 'hazard_industrial', 'rust_cellblock']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSecurityRig: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Max Security Gate',
      values: { colorway: 'max_security_slate', accentColor: '', wallHeight: 3.0, barCount: 5, hasSecurityRig: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Cell Gate',
      values: { colorway: 'max_security_slate', accentColor: '', wallHeight: 2.6, barCount: 3, hasSecurityRig: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Industrial Checkpoint',
      values: { colorway: 'hazard_industrial', accentColor: '', wallHeight: 3.4, barCount: 7, hasSecurityRig: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Lockdown Alert Night',
      values: { colorway: 'max_security_slate', accentColor: '#FF3B30', wallHeight: 3.0, barCount: 6, hasSecurityRig: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Weathered Cellblock Gate',
      values: { colorway: 'rust_cellblock', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 4, hasSecurityRig: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'prison_cell_wall_module',
    'prison_guard_control_desk',
    'prison_searchlight_tower',
    'prison_keycard_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['max_security_slate', 'hazard_industrial', 'rust_cellblock'], 'max_security_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const barCount = clampInt(options.barCount, 3, 7, 5);
  const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, barCount, hasSecurityRig, openAmount, nightMode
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
    max_security_slate: {
      concrete: '#767E8A',
      concreteTrim: '#545B66',
      steelDark: '#363D47',
      steelBright: '#9AA6B5',
      hazard: '#E5A93B',
      beacon: '#FF453A',
      led: '#00E5FF'
    },
    hazard_industrial: {
      concrete: '#82878F',
      concreteTrim: '#4E545E',
      steelDark: '#2F353E',
      steelBright: '#B0BCC9',
      hazard: '#F2B830',
      beacon: '#FF9E2C',
      led: '#3FB950'
    },
    rust_cellblock: {
      concrete: '#7D766D',
      concreteTrim: '#59534B',
      steelDark: '#473B35',
      steelBright: '#8D8279',
      hazard: '#C96A32',
      beacon: '#FF6B35',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.max_security_slate;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const wallD = 0.34;
  const dadoH = 0.44;
  const corniceH = 0.22;
  const doorW = 1.12;
  const doorH = 2.08;
  const frameThick = 0.068;
  const thresholdH = 0.026;
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallHeight - corniceH - doorH;
  const leafW = doorW - frameThick * 2 - 0.024;
  const leafH = doorH - frameThick - thresholdH - 0.02;
  const leafD = 0.056;
  const kickH = 0.46;
  const rBar = 0.015;
  const rConduit = 0.014;
  const rRivet = 0.011;
  const rBeacon = 0.052;
  const sm = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    wallW, wallH: wallHeight, wallD, dadoH, corniceH,
    doorW, doorH, frameThick, thresholdH, sidePierW, headerH,
    leafW, leafH, leafD, kickH, rBar, rConduit, rRivet, rBeacon,
    barCount, hasSecurityRig: hasSecurityRig ? 1 : 0, sm
  });

  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matConcreteTrim = makeMat('mat_gate_concrete_trim', 'stone_mineral', {
    color: pal.concreteTrim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
  });
  const matSteelDark = makeMat('mat_gate_steel_dark', 'metal_hardware', {
    color: pal.steelDark, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
  });
  const matSteelBright = makeMat('mat_gate_steel_bright', 'metal_hardware', {
    color: pal.steelBright, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_gate_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.48, metalness: 0.08
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_gate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_gate_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.40 : 0.25,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.max_security_slate;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
    if (matByName.mat_gate_concrete_trim) matByName.mat_gate_concrete_trim.color.set(p.concreteTrim);
    if (matByName.mat_gate_steel_dark) matByName.mat_gate_steel_dark.color.set(p.steelDark);
    if (matByName.mat_gate_steel_bright) matByName.mat_gate_steel_bright.color.set(p.steelBright);
    if (matByName.mat_gate_hazard) matByName.mat_gate_hazard.color.set(p.hazard);
    if (matByName.mat_gate_beacon) {
      matByName.mat_gate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_gate_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_gate_beacon, bHex, 1.55);
    }
    if (matByName.mat_gate_led) {
      matByName.mat_gate_led.color.set(p.led);
      setDayEmissive(matByName.mat_gate_led, p.led, 0.25);
      setNightEmissive(matByName.mat_gate_led, p.led, 1.40);
    }
  });

  // ---- Primary Concrete Architecture (Strict 2.000m flat mating ends) ----
  const pierH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.sm, flatAxes: ['x'] });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.024, L.dadoH, L.wallD + 0.036, 0.012, 1, L.sm);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.044, 0.082, L.wallD + 0.056, 0.010, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const leftPierNodes = [];
  const rightPierNodes = [];

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(pierX, pierH * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matConcreteTrim);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const bumper = makeMesh(`wall_bumper_${tag}`, bumperGeo, matSteelDark);
    bumper.position.set(pierX, L.dadoH + 0.036, 0);
    animGroup.add(bumper);

    const ribGeo = makeRoundedBox(0.068, pierH - L.dadoH - 0.14, L.wallD + 0.028, 0.010, 1, L.sm);
    const rib = makeMesh(`wall_pier_rib_${tag}`, ribGeo, matConcreteTrim);
    rib.position.set(sgn * (L.wallW * 0.5 - 0.068), L.dadoH + 0.07 + (pierH - L.dadoH - 0.14) * 0.5, 0);
    animGroup.add(rib);
    ribGeo.dispose();

    for (const sz of [-1, 1]) {
      for (const ry of [0.22, 0.48, 2.18]) {
        const rv = makeMesh(`pier_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${Math.round(ry * 10)}`, rivetGeo, matSteelBright);
        rv.position.set(pierX, ry, sz * (L.wallD * 0.5 + 0.024));
        animGroup.add(rv);
      }
    }

    if (sgn < 0) leftPierNodes.push(pier, dado);
    else rightPierNodes.push(pier, dado);
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  bumperGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.sm, flatAxes: ['x'] });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matConcrete));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: L.sm, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matConcreteTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.026, L.wallD + 0.02, 0.006, 1, 2.8));
  for (const [ti, tx] of [[1, -0.62], [2, 0.62]]) {
    const tp = makeMesh(`cornice_tie_plate_${ti}`, tiePlateGeo, matSteelDark);
    tp.position.set(tx, L.wallH + 0.012, 0);
    animGroup.add(tp);
  }
  tiePlateGeo.dispose();

  const ventGeo = makeRecessedPanel(0.46, 0.032, 0.22, 0.032, 0.018, 0.006, { upAxis: '+y' });
  const topVent = makeMesh('cornice_top_vent', ventGeo, matSteelDark);
  topVent.position.set(0, L.wallH + 0.014, 0);
  animGroup.add(topVent);
  ventGeo.dispose();

  // ---- Reinforced Steel Doorframe & Floor Threshold ----
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.doorH, L.wallD + 0.028, 0.009, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const jamb = markNamedPart(makeMesh(`gate_jamb_${tag}`, jambGeo, matSteelDark));
    jamb.position.set(sgn * (L.doorW * 0.5 - L.frameThick * 0.5), L.doorH * 0.5, 0);
    animGroup.add(jamb);
  }
  jambGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, L.frameThick + 0.02, L.wallD + 0.044, 0.010, 1, 2.8));
  const lintel = markNamedPart(makeMesh('gate_lintel', lintelGeo, matSteelDark));
  lintel.position.set(0, L.doorH - L.frameThick * 0.5 + 0.01, 0);
  animGroup.add(lintel);
  lintelGeo.dispose();

  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.frameThick * 2, L.thresholdH, L.wallD + 0.04, 0.006, 1, 2.8));
  const threshold = makeMesh('gate_threshold', threshGeo, matSteelBright);
  threshold.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(threshold);
  threshGeo.dispose();

  // ---- Header Hazard Signage Decal (Front +Z & Back -Z) ----
  const matHeaderSign = makeCanvasDecal('mat_gate_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    for (let sx = -h; sx < w + h; sx += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 16, 0);
      ctx2d.lineTo(sx + 16 - 24, 24);
      ctx2d.lineTo(sx - 24, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 28, w - 12, h - 34);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 - MAX SEC', w * 0.5, h * 0.62, w - 36);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });

  const signPlateGeo = makeRoundedBox(0.86, 0.20, 0.022, 0.006, 1, 2.8);
  const frontSignPlate = makeMesh('header_sign_plate_front', signPlateGeo, matSteelDark);
  frontSignPlate.position.set(0, L.doorH + Math.min(0.18, L.headerH * 0.45), L.wallD * 0.5 + 0.012);
  animGroup.add(frontSignPlate);
  mountSurfaceDecal('header_sign_decal_front', frontSignPlate, matHeaderSign, [0.80, 0.17], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const backSignPlate = makeMesh('header_sign_plate_back', signPlateGeo, matSteelDark);
  backSignPlate.position.set(0, L.doorH + Math.min(0.18, L.headerH * 0.45), -L.wallD * 0.5 - 0.012);
  animGroup.add(backSignPlate);
  mountSurfaceDecal('header_sign_decal_back', backSignPlate, matHeaderSign, [0.80, 0.17], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });
  signPlateGeo.dispose();

  // ---- Back-Face Structural Detail (Rear Override Box & Conduit) ----
  const rearBoxGeo = makeRecessedPanel(0.22, 0.28, 0.075, 0.026, 0.032, 0.008, { upAxis: '-z' });
  const rearOverrideBox = markNamedPart(makeMesh('rear_override_box', rearBoxGeo, matSteelDark));
  rearOverrideBox.position.set(-0.76, 1.24, -L.wallD * 0.5 - 0.034);
  animGroup.add(rearOverrideBox);
  rearBoxGeo.dispose();

  const rearHandleGeo = makeRoundedBox(0.032, 0.12, 0.042, 0.008, 1, 2.6);
  const rearHandle = makeMesh('rear_override_lever', rearHandleGeo, matHazard);
  rearHandle.position.set(-0.76, 1.24, -L.wallD * 0.5 - 0.068);
  rearHandle.rotation.x = 0.22;
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const rearPipeGeo = makeTaperedTube(
    [[-0.76, 1.36, -L.wallD * 0.5 - 0.024], [-0.76, L.wallH - L.corniceH - 0.08, -L.wallD * 0.5 - 0.024], [-0.76, L.wallH - L.corniceH - 0.08, -L.wallD * 0.5 + 0.02]],
    L.rConduit, 12, 8
  );
  const rearPipe = makeMesh('rear_conduit_pipe', rearPipeGeo, matSteelBright);
  animGroup.add(rearPipe);
  rearPipeGeo.dispose();

  // ---- Articulated Heavy Barred Security Gate (door_l_pivot) ----
  const hingeX = -L.doorW * 0.5 + L.frameThick + 0.012;
  const hingeZ = L.wallD * 0.5 - 0.046;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileW = 0.062;
  const railH = 0.068;
  const leafBaseY = L.thresholdH + 0.012;
  const leafTopY = leafBaseY + L.leafH;
  const midRailY = leafBaseY + L.kickH + (L.leafH - L.kickH) * 0.42;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, L.leafD, 0.008, 1, 2.8));
  const stileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matSteelDark));
  stileL.position.set(stileW * 0.5, leafBaseY + L.leafH * 0.5, 0);
  doorOff.add(stileL);

  const stileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matSteelDark));
  stileR.position.set(L.leafW - stileW * 0.5, leafBaseY + L.leafH * 0.5, 0);
  doorOff.add(stileR);
  stileGeo.dispose();

  const innerSpanW = L.leafW - stileW * 2;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, railH, L.leafD + 0.008, 0.008, 1, 2.8));
  const topRail = makeMesh('gate_rail_top', railGeo, matSteelDark);
  topRail.position.set(L.leafW * 0.5, leafTopY - railH * 0.5, 0);
  doorOff.add(topRail);

  const midRail = makeMesh('gate_rail_mid', railGeo, matSteelDark);
  midRail.position.set(L.leafW * 0.5, midRailY, 0);
  doorOff.add(midRail);
  railGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, L.kickH, L.leafD - 0.008, 0.008, 1, 2.6));
  const kickPlate = markNamedPart(makeMesh('gate_kickplate', kickGeo, matSteelDark));
  kickPlate.position.set(L.leafW * 0.5, leafBaseY + L.kickH * 0.5, 0);
  doorOff.add(kickPlate);
  kickGeo.dispose();

  const kickTrimGeo = makeRoundedBox(innerSpanW - 0.02, 0.036, L.leafD + 0.012, 0.006, 1, 2.6);
  const kickTrim = makeMesh('gate_kickplate_cap', kickTrimGeo, matHazard);
  kickTrim.position.set(L.leafW * 0.5, leafBaseY + L.kickH + 0.014, 0);
  doorOff.add(kickTrim);
  kickTrimGeo.dispose();

  // Vertical Jail Bars (Watertight Lathe with Collar Rings)
  const barBotY = leafBaseY + L.kickH;
  const barTopY = leafTopY - railH * 0.5;
  const barLen = barTopY - barBotY;
  const barGeo = makeLatheProfile([
    [0, 0],
    [L.rBar * 1.32, 0],
    [L.rBar * 1.32, 0.028],
    [L.rBar, 0.034],
    [L.rBar, barLen - 0.034],
    [L.rBar * 1.32, barLen - 0.028],
    [L.rBar * 1.32, barLen],
    [0, barLen]
  ], 10);

  for (let i = 0; i < L.barCount; i++) {
    const frac = (i + 1) / (L.barCount + 1);
    const bx = stileW + innerSpanW * frac;
    const bar = makeMesh(`gate_bar_${i + 1}`, barGeo, matSteelBright);
    bar.position.set(bx, barBotY, 0);
    doorOff.add(bar);
  }
  barGeo.dispose();

  // Heavy Deadbolt Lockbox, Bolt Tongue & Pull Handles
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.26, L.leafD + 0.038, 0.010, 1, 2.8));
  const lockBox = markNamedPart(makeMesh('gate_lockbox', lockBoxGeo, matSteelDark));
  lockBox.position.set(L.leafW - stileW - 0.045, 1.06, 0);
  doorOff.add(lockBox);
  lockBoxGeo.dispose();

  const boltGeo = makeRoundedBox(0.056, 0.042, 0.034, 0.006, 1, 2.8);
  const deadbolt = makeMesh('gate_deadbolt', boltGeo, matSteelBright);
  deadbolt.position.set(L.leafW - 0.006, 1.06, 0);
  doorOff.add(deadbolt);
  boltGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [[0, -0.075, 0], [0, -0.075, 0.044], [0, 0.075, 0.044], [0, 0.075, 0]],
    0.011, 10, 8
  );
  for (const sz of [-1, 1]) {
    const hdl = makeMesh(`gate_pull_handle_${sz > 0 ? 'f' : 'b'}`, handleBarGeo, matSteelBright);
    hdl.position.set(L.leafW - stileW - 0.052, 1.06, sz * (L.leafD * 0.5 + 0.012));
    if (sz < 0) hdl.rotation.y = Math.PI;
    doorOff.add(hdl);
  }
  handleBarGeo.dispose();

  // 3 Heavy Barrel Hinge Knuckles bridging Jamb and Gate Stile
  const hingeGeo = makeLatheProfile([
    [0, -0.045], [0.022, -0.045], [0.022, 0.045], [0, 0.045]
  ], 10);
  for (const [hi, hy] of [[1, 0.34], [2, 1.04], [3, 1.74]]) {
    const kn = makeMesh(`gate_hinge_knuckle_${hi}`, hingeGeo, matSteelBright);
    kn.position.set(0, hy, 0);
    doorOff.add(kn);
  }
  hingeGeo.dispose();

  // ---- Optional Security Rig (Keypad Terminal, Beacon & Top Deterrent Rail) ----
  if (hasSecurityRig) {
    const keypadGeo = makeRecessedPanel(0.20, 0.30, 0.068, 0.024, 0.026, 0.008, { upAxis: '+z' });
    const keypad = markNamedPart(makeMesh('security_keypad_housing', keypadGeo, matSteelDark));
    keypad.position.set(0.75, 1.24, L.wallD * 0.5 + 0.032);
    animGroup.add(keypad);
    keypadGeo.dispose();

    const matKeypadDecal = makeCanvasDecal('mat_gate_keypad_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182028';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#0F303D';
      ctx2d.fillRect(20, 20, w - 40, 72);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(20, 20, w - 40, 72);
      ctx2d.fillStyle = '#7CEEFF';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LOCKED', w * 0.5, 56, w - 56);
      ctx2d.fillStyle = '#8FA0B2';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillRect(36 + c * 64, 118 + r * 44, 48, 30);
        }
      }
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.12, transparent: false });

    const screenGeo = makeRoundedBox(0.145, 0.21, 0.012, 0.003, 1, 2.4);
    const keypadScreen = makeMesh('security_keypad_face', screenGeo, matSteelDark);
    keypadScreen.position.set(0.75, 1.24, L.wallD * 0.5 + 0.056);
    animGroup.add(keypadScreen);
    mountSurfaceDecal('security_keypad_decal', keypadScreen, matKeypadDecal, [0.135, 0.195], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });
    screenGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.14, 0.022, 0.018, 0.004, 1, 2.4);
    const keypadLed = makeMesh('security_keypad_led', ledStripGeo, matLed, false);
    keypadLed.position.set(0.75, 1.375, L.wallD * 0.5 + 0.064);
    animGroup.add(keypadLed);
    ledStripGeo.dispose();

    const frontConduitGeo = makeTaperedTube(
      [[0.75, 1.39, L.wallD * 0.5 + 0.022], [0.75, L.doorH + 0.22, L.wallD * 0.5 + 0.022], [0.18, L.doorH + 0.22, L.wallD * 0.5 + 0.022]],
      L.rConduit, 14, 8
    );
    const frontConduit = makeMesh('security_front_conduit', frontConduitGeo, matSteelBright);
    animGroup.add(frontConduit);
    frontConduitGeo.dispose();

    // Overhead Rotating-Style Security Beacon
    const beaconY = L.wallH - L.corniceH - 0.14;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.072, 0], [0.068, 0.036], [0.054, 0.048], [0, 0.048]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('security_beacon_base', beaconBaseGeo, matSteelDark));
    beaconBase.position.set(0.46, beaconY, L.wallD * 0.5 + 0.004);
    beaconBase.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.72, 0], [L.rBeacon * 0.68, 0.055], [L.rBeacon * 0.42, 0.082], [0, 0.088]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('security_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(0.46, beaconY, L.wallD * 0.5 + 0.044);
    beaconCore.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.064], [L.rBeacon * 0.78, 0.098], [L.rBeacon * 0.36, 0.114], [0, 0.118]
    ], 14);
    const beaconDome = makeMesh('security_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(0.46, beaconY, L.wallD * 0.5 + 0.042);
    beaconDome.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Top Cornice Deterrent Roller Rail (Strictly inside x in [-0.94, +0.94])
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024, 0], [0.024, 0], [0.038, 0.16], [-0.014, 0.16]],
      0.036, 0.005, { axis: 'x', cornerRadius: 0.005 }
    ));
    for (const [bi, bx] of [[1, -0.84], [2, 0.0], [3, 0.84]]) {
      const brk = makeMesh(`deterrent_bracket_${bi}`, bracketGeo, matSteelDark);
      brk.position.set(bx, L.wallH - 0.01, 0.02);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const rollerGeo = makeLatheProfile([
      [0, -0.92], [0.024, -0.92], [0.024, 0.92], [0, 0.92]
    ], 10);
    const deterrentBar = markNamedPart(makeMesh('deterrent_top_rail', rollerGeo, matSteelBright));
    deterrentBar.position.set(0, L.wallH + 0.13, 0.032);
    deterrentBar.rotation.z = -Math.PI * 0.5;
    animGroup.add(deterrentBar);
    rollerGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.056, 0.008, 6, 12);
    for (let ci = 0; ci < 7; ci++) {
      const cx = -0.78 + ci * 0.26;
      const coil = makeMesh(`deterrent_coil_${ci + 1}`, coilGeo, matSteelBright);
      coil.position.set(cx, L.wallH + 0.13, 0.032);
      coil.rotation.y = Math.PI * 0.36;
      animGroup.add(coil);
    }
    coilGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(leftPierNodes, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(rightPierNodes, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([headerMesh, corniceMesh], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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