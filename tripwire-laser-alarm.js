// Asset: tripwire_laser_alarm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Dual-pylon floor-standing tripwire laser alarm with hinged strobe hood, arming lever, and modular beams.
export const meta = {
  id: 'tripwire_laser_alarm',
  name: 'Tripwire Laser Alarm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'alarm_beacon', 'customizable_colorway'],
  sceneTags: ['trap', 'laser', 'alarm', 'security', 'trigger', 'stealth', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside emitter strobe bay beneath armored hood for status VFX or module pickup',
    top_stack: 'Top of hinged armored hood on emitter pylon for small props',
    slot_1: 'Top cap of receiver pylon for auxiliary sensor or status signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_industrial',
      options: ['hazard_industrial', 'stealth_tactical', 'vault_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.60,
      step: 0.05
    },
    beamCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSirenMast: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Hazard Tripwire',
      values: { colorway: 'hazard_industrial', accentColor: '', spanWidth: 1.20, beamCount: 2, hasSirenMast: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stealth Single-Beam',
      values: { colorway: 'stealth_tactical', accentColor: '', spanWidth: 0.90, beamCount: 1, hasSirenMast: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Vault Triple-Beam Siren',
      values: { colorway: 'vault_crimson', accentColor: '', spanWidth: 1.60, beamCount: 3, hasSirenMast: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Triggered Night Alert',
      values: { colorway: 'stealth_tactical', accentColor: '#FF2A55', spanWidth: 1.30, beamCount: 3, hasSirenMast: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Laser Gate',
      values: { colorway: 'vault_crimson', accentColor: '#00E5FF', spanWidth: 1.45, beamCount: 2, hasSirenMast: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'security_wall_keypad',
    'rotating_cctv_camera',
    'pressure_plate_switch',
    'armored_fuse_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_industrial', 'stealth_tactical', 'vault_crimson'], 'hazard_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 0.90, 1.60, 1.20);
  const beamCount = clampInt(options.beamCount, 1, 3, 2);
  const hasSirenMast = options.hasSirenMast !== undefined ? Boolean(options.hasSirenMast) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spanWidth, beamCount, hasSirenMast, openAmount, nightMode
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
    hazard_industrial: { body: '#E0A42B', trim: '#3B424C', rubber: '#262B33', metal: '#A6B4C2', brass: '#D4A24C', laser: '#FF2A4B', beacon: '#FF7A1A' },
    stealth_tactical:  { body: '#46505C', trim: '#282E36', rubber: '#1F242B', metal: '#8F9CAA', brass: '#C49A48', laser: '#FF3355', beacon: '#00E5FF' },
    vault_crimson:     { body: '#B8333E', trim: '#353B45', rubber: '#22262E', metal: '#B8C4D0', brass: '#E2B452', laser: '#FF3B6B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
  const laserHex = resolveHex(accentColor, pal.laser);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const halfSpan = spanWidth * 0.5;
  const basePadH = 0.044;
  const emitW = 0.24;
  const emitH = 0.72;
  const emitD = 0.24;
  const recvW = 0.19;
  const recvH = 0.64;
  const recvD = 0.20;
  const emitX = -halfSpan;
  const recvX = halfSpan;
  const emitTopY = basePadH + emitH;
  const recvTopY = basePadH + recvH;
  const hoodH = 0.125;
  const hoodHingeZ = -emitD * 0.5;
  const conduitH = 0.028;
  const conduitD = 0.12;
  const L = strictLayout({
    spanWidth, halfSpan, beamCount,
    basePadH, emitW, emitH, emitD, recvW, recvH, recvD,
    emitX, recvX, emitTopY, recvTopY, hoodH, hoodHingeZ,
    conduitH, conduitD
  });

  const sm = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);
  const bevSeg = clampInt(roleProfile.bevelSegments, 2, 3, 2);

  const matBody = makeMat('mat_alarm_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.12, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_alarm_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_alarm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_alarm_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLaserCore = makeMat('mat_laser_core', 'emissive_core', {
    color: laserHex, roughness: 0.12, metalness: 0.08,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.65,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLaserHalo = makeMat('mat_laser_halo', 'emissive_core', {
    color: laserHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.10 : 0.45,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matBeacon, { pulseHz: 1.6, pulseAmpRange: [0.65, 1.45] });
  registerMaterialEffect(matLaserCore, { pulseHz: 3.2, pulseAmpRange: [0.85, 1.15] });

  const matScreenDecal = makeCanvasDecal('mat_alarm_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.fillRect(28, 30, w - 56, 46);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LASER ARMED', w * 0.5, 54, w - 76);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i <= 16; i++) {
      const x = 32 + (w - 64) * (i / 16);
      const y = h * 0.62 + Math.sin(i * 1.1) * 24;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS-3B TRIPWIRE', w * 0.5, h - 40, w - 64);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.12, transparent: false,
    dayEmissive: '#3A7CA5', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 256, height: 96, roughness: 0.58, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
    const lHex = rHex(applied.accentColor, p.laser);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_alarm_body) matByName.mat_alarm_body.color.set(p.body);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_rubber) matByName.mat_alarm_rubber.color.set(p.rubber);
    if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
    if (matByName.mat_alarm_brass) matByName.mat_alarm_brass.color.set(p.brass);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(lHex);
      setDayEmissive(matByName.mat_laser_core, lHex, 0.65);
      setNightEmissive(matByName.mat_laser_core, lHex, 1.55);
    }
    if (matByName.mat_laser_halo) {
      matByName.mat_laser_halo.color.set(lHex);
      setDayEmissive(matByName.mat_laser_halo, lHex, 0.45);
      setNightEmissive(matByName.mat_laser_halo, lHex, 1.10);
    }
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_alarm_screen_decal) {
      setDayEmissive(matByName.mat_alarm_screen_decal, '#3A7CA5', 0.22);
      setNightEmissive(matByName.mat_alarm_screen_decal, '#00E5FF', 0.95);
    }
  });

  // ---- Floor Conduit Bridge (connects both pylons cleanly at y = 0) ----
  const conduitSpan = Math.max(0.20, L.spanWidth - (L.emitW + L.recvW) * 0.35);
  const conduitProfile = [
    [-L.conduitD * 0.5, 0],
    [-L.conduitD * 0.32, L.conduitH],
    [L.conduitD * 0.32, L.conduitH],
    [L.conduitD * 0.5, 0]
  ];
  const conduitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(conduitProfile, conduitSpan, 0.005, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  const conduitMesh = markNamedPart(makeMesh('floor_conduit_ramp', conduitGeo, matRubber));
  conduitMesh.position.set(0, 0, 0);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const ribCount = Math.max(3, Math.round(conduitSpan / 0.16));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.009, L.conduitD * 0.58, 0.003, 1, 2.6));
  for (let i = 0; i < ribCount; i++) {
    const u = (i + 0.5) / ribCount - 0.5;
    const rib = makeMesh(`conduit_rib_${i + 1}`, ribGeo, matBody);
    rib.position.set(u * (conduitSpan - 0.14), L.conduitH + 0.002, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // ---- Shared Anchor Bolts & Rivets ----
  const rBolt = 0.014;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rBolt, 0], [rBolt, 0.012], [rBolt * 0.72, 0.018], [0, 0.018]
  ], 6));

  // ---- Left Pylon: Primary Laser Emitter & Strobe Station ----
  const emitPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitW + 0.08, L.basePadH, L.emitD + 0.08, 0.012, bevSeg, sm, 0.92));
  const emitPad = markNamedPart(makeMesh('emitter_base_pad', emitPadGeo, matRubber));
  emitPad.position.set(L.emitX, L.basePadH * 0.5, 0);
  animGroup.add(emitPad);
  emitPadGeo.dispose();

  const emitFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitW + 0.03, 0.032, L.emitD + 0.03, 0.008, 1, 2.8));
  const emitFlange = makeMesh('emitter_steel_flange', emitFlangeGeo, matTrim);
  emitFlange.position.set(L.emitX, L.basePadH + 0.012, 0);
  animGroup.add(emitFlange);
  emitFlangeGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`emitter_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(L.emitX + sx * (L.emitW * 0.5 + 0.018), L.basePadH - 0.004, sz * (L.emitD * 0.5 + 0.018));
      animGroup.add(bolt);
    }
  }

  const emitLowerH = L.emitH * 0.80;
  const emitLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitW, emitLowerH, L.emitD, 0.020, bevSeg, sm, 0.94));
  const emitTower = markNamedPart(makeMesh('emitter_tower', emitLowerGeo, matBody));
  emitTower.position.set(L.emitX, L.basePadH + emitLowerH * 0.5, 0);
  animGroup.add(emitTower);
  emitLowerGeo.dispose();

  const emitCrownH = L.emitH * 0.22;
  const emitCrownGeo = makeRecessedPanel(L.emitW * 0.96, emitCrownH, L.emitD * 0.96, 0.032, emitCrownH * 0.68, 0.010, { upAxis: '+y' });
  const emitCrown = markNamedPart(makeMesh('emitter_beacon_bay', emitCrownGeo, matTrim));
  emitCrown.position.set(L.emitX, L.emitTopY - emitCrownH * 0.5, 0);
  animGroup.add(emitCrown);
  emitCrownGeo.dispose();

  // Front recessed telemetry console on Emitter (+Z)
  const screenBayGeo = makeRecessedPanel(0.145, 0.145, 0.026, 0.016, 0.014, 0.005, { face: '+z' });
  const screenBay = markNamedPart(makeMesh('emitter_console_bezel', screenBayGeo, matTrim));
  screenBay.position.set(L.emitX, L.basePadH + emitLowerH * 0.68, L.emitD * 0.5 + 0.006);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  mountSurfaceDecal('emitter_console_screen', screenBay, matScreenDecal, [0.106, 0.106], {
    face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.004, parent: animGroup
  });

  mountSurfaceDecal('emitter_front_hazard', emitTower, matHazardDecal, [0.165, 0.056], {
    face: '+z', offsetUV: [0, -0.165], surfaceOffset: 0.0045, parent: animGroup
  });

  // Rear maintenance hatch, louvers & braided power conduit on Emitter (-Z, back_34 detail)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.24, 0.022, 0.008, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('emitter_rear_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(L.emitX, L.basePadH + emitLowerH * 0.44, -L.emitD * 0.5 - 0.005);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.012, 0.014, 0.003, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`emitter_louver_${i + 1}`, louverGeo, matMetal);
    lv.position.set(L.emitX, L.basePadH + emitLowerH * 0.34 + i * 0.032, -L.emitD * 0.5 - 0.015);
    lv.rotation.x = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const rCable = 0.011;
  const cablePts = [
    [L.emitX - 0.035, L.basePadH + 0.18, -L.emitD * 0.5 + 0.01],
    [L.emitX - 0.042, L.basePadH + 0.13, -L.emitD * 0.5 - 0.052],
    [L.emitX + 0.020, L.basePadH + 0.08, -L.emitD * 0.5 - 0.058],
    [L.emitX + 0.032, L.basePadH + 0.04, -L.emitD * 0.5 + 0.01]
  ];
  const cableGeo = makeTaperedTube(cablePts, rCable, 12, 8);
  const cableMesh = makeMesh('emitter_rear_cable', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- Rotating Energy/Strobe Core (`core_pivot`, inside Emitter top cavity) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.emitX, L.emitTopY - 0.065, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 45, spinAxis: 'y' }
  }));

  const beaconPedestalGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.054, 0.016], [0.038, 0.024], [0, 0.024]
  ], 12);
  const beaconPedestal = makeMesh('beacon_pedestal', beaconPedestalGeo, matMetal);
  corePivot.add(beaconPedestal);
  beaconPedestalGeo.dispose();

  const rCore = 0.034;
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('beacon_strobe_core', coreGeo, matBeacon, false));
  coreMesh.position.set(0, 0.058, 0);
  coreMesh.scale.set(0.95, 1.25, 0.95);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.058, 0.048, 0.004, 1, 2.8));
  const reflectorMesh = makeMesh('beacon_strobe_reflector', reflectorGeo, matBrass);
  reflectorMesh.position.set(-0.024, 0.058, 0);
  corePivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0.018], [0.056, 0.018], [0.058, 0.068], [0.044, 0.098], [0.018, 0.112], [0, 0.114]
  ], 14);
  const domeMesh = makeMesh('beacon_glass_dome', domeGeo, matGlass, false);
  corePivot.add(domeMesh);
  domeGeo.dispose();

  // ---- Hinged Armored Beacon Hood (`lid_pivot`, upper-rear rim, opens -X) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.emitX, L.emitTopY, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hoodShellGeo = makeRecessedPanel(L.emitW * 0.98, L.hoodH, L.emitD * 0.98, 0.024, L.hoodH * 0.78, 0.014, { upAxis: '-y' });
  const hoodShell = markNamedPart(makeMesh('emitter_armored_hood', hoodShellGeo, matBody));
  hoodShell.position.set(0, L.hoodH * 0.5, L.emitD * 0.5);
  lidOffset.add(hoodShell);
  hoodShellGeo.dispose();

  const hoodCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitW * 0.52, 0.024, L.emitD * 0.72, 0.008, 1, 2.6));
  const hoodCrest = makeMesh('emitter_hood_crest', hoodCrestGeo, matTrim);
  hoodCrest.position.set(0, L.hoodH + 0.008, L.emitD * 0.5);
  lidOffset.add(hoodCrest);
  hoodCrestGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.075], [0.016, -0.075], [0.018, -0.068], [0.018, 0.068], [0.016, 0.075], [0, 0.075]
  ], 10);
  const hingeKnuckle = makeMesh('emitter_hood_hinge_pin', hingeKnuckleGeo, matMetal);
  hingeKnuckle.rotation.z = -Math.PI * 0.5;
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hoodLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.052, 0.022, 0.006, 1, 2.8));
  const hoodLatch = makeMesh('emitter_hood_latch', hoodLatchGeo, matBrass);
  hoodLatch.position.set(0, 0.012, L.emitD + 0.004);
  lidOffset.add(hoodLatch);
  hoodLatchGeo.dispose();

  // ---- Side Arming Lever (`lever_pivot` on outer -X face of Emitter Pylon) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.emitX - L.emitW * 0.5 - 0.006, L.basePadH + emitLowerH * 0.58, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [(0.5 - openAmount) * 1.15, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.014], [0.032, -0.014], [0.032, 0.016], [0.022, 0.024], [0, 0.024]
  ], 10);
  const leverHub = makeMesh('arming_lever_hub', leverHubGeo, matTrim);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('arming_lever_shaft', [-0.018, 0, 0], [-0.044, 0.105, 0], [0.011, 0.009], matMetal, {
    embed: 0.010, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, -0.028], [0.016, -0.028], [0.021, -0.018], [0.021, 0.018], [0.016, 0.028], [0, 0.028]
  ], 10);
  const leverKnob = markNamedPart(makeMesh('arming_lever_knob', knobGeo, matBeacon, false));
  leverKnob.rotation.z = Math.PI * 0.5;
  leverKnob.position.set(-0.046, 0.112, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // ---- Right Pylon: Optical Receiver & Reflector Post ----
  const recvPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW + 0.07, L.basePadH, L.recvD + 0.07, 0.012, bevSeg, sm, 0.92));
  const recvPad = markNamedPart(makeMesh('receiver_base_pad', recvPadGeo, matRubber));
  recvPad.position.set(L.recvX, L.basePadH * 0.5, 0);
  animGroup.add(recvPad);
  recvPadGeo.dispose();

  const recvFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW + 0.026, 0.028, L.recvD + 0.026, 0.008, 1, 2.8));
  const recvFlange = makeMesh('receiver_steel_flange', recvFlangeGeo, matTrim);
  recvFlange.position.set(L.recvX, L.basePadH + 0.010, 0);
  animGroup.add(recvFlange);
  recvFlangeGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`receiver_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(L.recvX + sx * (L.recvW * 0.5 + 0.014), L.basePadH - 0.004, sz * (L.recvD * 0.5 + 0.014));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const recvTowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, L.recvD, 0.018, bevSeg, sm, 0.93));
  const recvTower = markNamedPart(makeMesh('receiver_tower', recvTowerGeo, matBody));
  recvTower.position.set(L.recvX, L.basePadH + L.recvH * 0.5, 0);
  animGroup.add(recvTower);
  recvTowerGeo.dispose();

  const recvCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW + 0.022, 0.048, L.recvD + 0.022, 0.010, bevSeg, sm));
  const recvCap = markNamedPart(makeMesh('receiver_top_cap', recvCapGeo, matTrim));
  recvCap.position.set(L.recvX, L.recvTopY + 0.018, 0);
  animGroup.add(recvCap);
  recvCapGeo.dispose();

  const recvLampGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.026], [0.026, 0.048], [0, 0.052]
  ], 12);
  const recvLamp = makeMesh('receiver_status_lamp', recvLampGeo, matBeacon, false);
  recvLamp.position.set(L.recvX, L.recvTopY + 0.038, 0);
  animGroup.add(recvLamp);
  recvLampGeo.dispose();

  mountSurfaceDecal('receiver_front_hazard', recvTower, matHazardDecal, [0.135, 0.048], {
    face: '+z', offsetUV: [0, -0.14], surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('receiver_rear_hazard', recvTower, matHazardDecal, [0.135, 0.048], {
    face: '-z', offsetUV: [0, -0.14], surfaceOffset: 0.0045, parent: animGroup
  });

  // ---- Modular Laser Emitter Barrels, Receiver Photodiodes & Beams (`beamCount`: 1..3) ----
  const rLens = 0.026;
  const barrelGeo = makeLatheProfile([
    [0, -0.016], [rLens * 1.28, -0.016], [rLens * 1.28, 0.012],
    [rLens * 0.96, 0.018], [rLens * 0.96, 0.052], [rLens * 1.12, 0.058],
    [rLens * 1.12, 0.068], [rLens * 0.62, 0.068], [0, 0.056]
  ], 12);
  const diodeGeo = makeLatheProfile([
    [0, -0.014], [rLens * 1.22, -0.014], [rLens * 1.22, 0.014],
    [rLens * 0.88, 0.032], [rLens * 0.56, 0.032], [0, 0.024]
  ], 12);

  const beamYLevels = beamCount === 1
    ? [L.basePadH + 0.34]
    : beamCount === 2
      ? [L.basePadH + 0.22, L.basePadH + 0.46]
      : [L.basePadH + 0.16, L.basePadH + 0.34, L.basePadH + 0.52];

  const beamStartX = L.emitX + L.emitW * 0.5 + 0.048;
  const beamEndX = L.recvX - L.recvW * 0.5 - 0.024;
  const beamLen = Math.max(0.20, beamEndX - beamStartX);

  for (let i = 0; i < beamYLevels.length; i++) {
    const by = beamYLevels[i];
    const barrel = markNamedPart(makeMesh(`laser_emitter_barrel_${i + 1}`, barrelGeo, matBrass));
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(L.emitX + L.emitW * 0.5 - 0.008, by, 0);
    animGroup.add(barrel);

    const diode = markNamedPart(makeMesh(`laser_receiver_lens_${i + 1}`, diodeGeo, matMetal));
    diode.rotation.z = Math.PI * 0.5;
    diode.position.set(L.recvX - L.recvW * 0.5 + 0.008, by, 0);
    animGroup.add(diode);

    const beamGeo = makeTaperedTube([[beamStartX, by, 0], [beamEndX, by, 0]], 0.011, 4, 8);
    const beamPair = makeVolumetricShellPair(`tripwire_laser_beam_${i + 1}`, beamGeo, matLaserCore, matLaserHalo, {
      coreScale: 0.46, gltfSafeOpaqueCore: true
    });
    beamPair.coreMesh.userData.allowFloat = true;
    beamPair.haloMesh.userData.allowFloat = true;
    animGroup.add(beamPair.group);
    beamGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(rLens * 0.62, 0.0045, 6, 12);
    const ring = makeMesh(`emitter_glow_ring_${i + 1}`, ringGeo, matLaserCore, false);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(L.emitX + L.emitW * 0.5 + 0.056, by, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  barrelGeo.dispose();
  diodeGeo.dispose();

  // ---- Optional Siren Horn, Whip Antenna & Roll-Bar Guards (`hasSirenMast`) ----
  if (hasSirenMast) {
    const hornX = L.emitX - L.emitW * 0.5 - 0.055;
    const hornY = L.basePadH + emitLowerH * 0.88;
    makeStrutBetween('siren_mount_arm', [L.emitX - L.emitW * 0.5 + 0.015, hornY, 0], [hornX, hornY, 0], [0.016, 0.014], matMetal, {
      embed: 0.012, parent: animGroup
    });

    const hornGeo = makeLatheProfile([
      [0, -0.036], [0.026, -0.036], [0.032, -0.012],
      [0.024, 0.012], [0.054, 0.068], [0.068, 0.095],
      [0.058, 0.098], [0.018, 0.035], [0, 0.028]
    ], 14);
    const hornMesh = markNamedPart(makeMesh('acoustic_siren_horn', hornGeo, matBody));
    hornMesh.rotation.x = Math.PI * 0.5;
    hornMesh.position.set(hornX, hornY, 0.018);
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const antPts = [
      [L.recvX + L.recvW * 0.34, L.recvTopY + 0.020, -L.recvD * 0.30],
      [L.recvX + L.recvW * 0.38, L.recvTopY + 0.16, -L.recvD * 0.34],
      [L.recvX + L.recvW * 0.40, L.recvTopY + 0.30, -L.recvD * 0.36]
    ];
    const antGeo = makeTaperedTube(antPts, [0.009, 0.0055, 0.003], 8, 6);
    const antMesh = markNamedPart(makeMesh('receiver_whip_antenna', antGeo, matMetal));
    animGroup.add(antMesh);
    antGeo.dispose();

    const antTip = makeMesh('antenna_beacon_tip', new THREE.SphereGeometry(0.011, 8, 6), matBeacon, false);
    antTip.position.set(antPts[2][0], antPts[2][1], antPts[2][2]);
    animGroup.add(antTip);

    const rGuard = 0.011;
    const guardPts = [
      [L.recvX + L.recvW * 0.5 - 0.01, L.basePadH + 0.14, -L.recvD * 0.36],
      [L.recvX + L.recvW * 0.5 + 0.048, L.basePadH + 0.18, -L.recvD * 0.36],
      [L.recvX + L.recvW * 0.5 + 0.048, L.basePadH + 0.52, -L.recvD * 0.36],
      [L.recvX + L.recvW * 0.5 + 0.048, L.basePadH + 0.52, L.recvD * 0.36],
      [L.recvX + L.recvW * 0.5 + 0.048, L.basePadH + 0.18, L.recvD * 0.36],
      [L.recvX + L.recvW * 0.5 - 0.01, L.basePadH + 0.14, L.recvD * 0.36]
    ];
    const guardGeo = makeTaperedTube(guardPts, rGuard, 16, 8);
    const guardMesh = markNamedPart(makeMesh('receiver_rollbar_guard', guardGeo, matTrim));
    animGroup.add(guardMesh);
    guardGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [L.emitX, L.emitTopY - 0.045, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + 0.020, L.emitD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.recvX, L.recvTopY + 0.090, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([emitPad, emitTower, emitCrown], {
    name: 'col_emitter_pylon',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([recvPad, recvTower, recvCap], {
    name: 'col_receiver_pylon',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(conduitMesh, {
    name: 'col_floor_conduit',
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