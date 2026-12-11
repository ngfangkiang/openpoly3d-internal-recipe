// Asset: tactical_siren_horn | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical field siren horn with armored mast, hinged control box, manual alarm lever,
// configurable exponential acoustic horn array, and rotary emergency strobe beacon.

export const meta = {
  id: 'tactical_siren_horn',
  name: 'Tactical Siren Horn',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'audio_beacon', 'customizable_colorway'],
  sceneTags: ['tactical', 'siren', 'horn', 'alarm', 'military', 'trigger', 'industrial', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed tactical control box behind hinged cover for keycard or trigger module',
    slot_1: 'Primary acoustic siren horn mouth (+Z) for soundwave or alert VFX attachment',
    top_stack: 'Top center of protective strobe cage for optional status icon or antenna attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'hazard_amber', 'stealth_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    hornArray: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['single', 'dual', 'quad']
    },
    triggered: {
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
      label: 'Dual Olive Field Siren',
      values: { colorway: 'olive_tactical', accentColor: '', mastHeight: 1.55, hornArray: 'dual', triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Ops Horn',
      values: { colorway: 'stealth_ops', accentColor: '', mastHeight: 1.15, hornArray: 'single', triggered: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Quad Hazard Tower',
      values: { colorway: 'hazard_amber', accentColor: '', mastHeight: 2.05, hornArray: 'quad', triggered: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Red-Alert Active',
      values: { colorway: 'stealth_ops', accentColor: '#FF3B6B', mastHeight: 1.65, hornArray: 'dual', triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Quad Perimeter Siren',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', mastHeight: 1.40, hornArray: 'quad', triggered: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_field_generator',
    'portable_radar_beacon',
    'armored_ammo_crate',
    'perimeter_tripwire_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'hazard_amber', 'stealth_ops'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.15, 2.05, 1.55);
  const hornArray = pick(options.hornArray, ['single', 'dual', 'quad'], 'dual');
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hornArray, triggered, nightMode, scale: scaleVal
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
    olive_tactical: { armor: '#4B5B45', frame: '#323942', steel: '#A8B5C2', brass: '#D4A24C', rubber: '#262A30', alert: '#FF4B3E' },
    hazard_amber:   { armor: '#D6942A', frame: '#2E343D', steel: '#B4C0CC', brass: '#E2B454', rubber: '#23272D', alert: '#FF9E2C' },
    stealth_ops:    { armor: '#3B424D', frame: '#252A32', steel: '#8B98A8', brass: '#C49A48', rubber: '#1E2228', alert: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const alertHex = resolveHex(accentColor, pal.alert);

  const S = scaleVal;
  const footH = 0.032 * S;
  const plinthW = 0.64 * S;
  const plinthH = 0.095 * S;
  const plinthD = 0.58 * S;
  const plinthTopY = footH + plinthH;

  const mastZ = -0.145 * S;
  const rMast = 0.048 * S;
  const mastH = mastHeight * S;
  const mastTopY = plinthTopY + mastH;

  const boxW = 0.38 * S;
  const boxH = 0.28 * S;
  const boxD = 0.23 * S;
  const boxZ = 0.095 * S;
  const boxBotY = plinthTopY - 0.008 * S;
  const boxTopY = boxBotY + boxH;
  const lidThick = 0.032 * S;
  const lidHingeZ = boxZ - boxD * 0.5;

  const hubH = 0.17 * S;
  const rHub = 0.095 * S;
  const beaconBaseY = hubH + 0.012 * S;
  const rBeacon = 0.072 * S;
  const beaconH = 0.145 * S;
  const cageTopY = beaconBaseY + beaconH + 0.038 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    mastZ, rMast, mastH, mastTopY,
    boxW, boxH, boxD, boxZ, boxBotY, boxTopY, lidThick, lidHingeZ,
    hubH, rHub, beaconBaseY, rBeacon, beaconH, cageTopY
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matArmor = makeMat('mat_siren_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_siren_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_siren_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_siren_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_siren_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matRotor = makeMat('mat_siren_rotor', 'metal_hardware', {
    color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_siren_glass', 'glass_clear', {
    color: alertHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_siren_emissive', 'emissive_core', {
    color: alertHex, roughness: 0.14, metalness: 0.18,
    emissive: alertHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
    dayEmissive: alertHex, dayEmissiveIntensity: 0.34,
    nightEmissive: alertHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const aHex = rHex(applied.accentColor, p.alert);
    if (matByName.mat_siren_armor) matByName.mat_siren_armor.color.set(p.armor);
    if (matByName.mat_siren_frame) matByName.mat_siren_frame.color.set(p.frame);
    if (matByName.mat_siren_steel) matByName.mat_siren_steel.color.set(p.steel);
    if (matByName.mat_siren_brass) matByName.mat_siren_brass.color.set(p.brass);
    if (matByName.mat_siren_rubber) matByName.mat_siren_rubber.color.set(p.rubber);
    if (matByName.mat_siren_glass) matByName.mat_siren_glass.color.set(aHex);
    if (matByName.mat_siren_emissive) {
      matByName.mat_siren_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_siren_emissive, aHex, 0.34);
      setNightEmissive(matByName.mat_siren_emissive, aHex, 1.65);
    }
  });

  // --- Primary Base Plinth & Rubber Isolation Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('siren_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`base_foot_${tag}`, footPadGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`base_anchor_bolt_${tag}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.072 * S), L.plinthTopY + 0.004 * S, sz * (L.plinthD * 0.5 - 0.072 * S));
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  // --- Armored Vertical Mast, Gussets & Rear Conduit ---
  const latheSeg = lodSeg(18, 12);
  const mastPts = [
    [0, 0], [L.rMast * 2.15, 0], [L.rMast * 2.15, 0.045 * S], [L.rMast * 1.45, 0.075 * S],
    [L.rMast * 1.25, L.mastH * 0.42], [L.rMast * 1.38, L.mastH * 0.44], [L.rMast * 1.38, L.mastH * 0.48],
    [L.rMast * 1.0, L.mastH * 0.50], [L.rMast * 0.96, L.mastH - 0.05 * S],
    [L.rMast * 1.45, L.mastH - 0.03 * S], [L.rMast * 1.45, L.mastH + 0.015 * S], [0, L.mastH + 0.015 * S]
  ];
  const mastGeo = makeLatheProfile(mastPts, latheSeg, null, 40);
  const mastMesh = markNamedPart(makeMesh('siren_mast_column', mastGeo, matFrame));
  mastMesh.position.set(0, L.plinthTopY - 0.012 * S, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const gussetOffsets = [
    [-0.18 * S, -0.07 * S], [0.18 * S, -0.07 * S],
    [-0.17 * S, 0.08 * S], [0.17 * S, 0.08 * S]
  ];
  for (let i = 0; i < gussetOffsets.length; i++) {
    const [gx, gz] = gussetOffsets[i];
    makeStrutBetween(
      `mast_gusset_${i + 1}`,
      [gx, L.plinthTopY - 0.006 * S, L.mastZ + gz],
      [gx * 0.18, L.plinthTopY + 0.28 * S, L.mastZ + gz * 0.18],
      0.016 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.16 * S, 0.22 * S, 0.08 * S, 0.022 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }
  ));
  const rearJunction = markNamedPart(makeMesh('mast_rear_junction', rearJunctionGeo, matArmor));
  rearJunction.position.set(0, L.plinthTopY + L.mastH * 0.56, L.mastZ - L.rMast - 0.028 * S);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const cablePts = [
    [0.10 * S, L.boxBotY + L.boxH * 0.45, L.boxZ - L.boxD * 0.42],
    [0.14 * S, L.boxBotY + L.boxH * 0.36, L.mastZ + 0.02 * S],
    [0.09 * S, L.plinthTopY + L.mastH * 0.38, L.mastZ - 0.03 * S],
    [0.04 * S, L.plinthTopY + L.mastH * 0.54, L.mastZ - L.rMast - 0.02 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.014 * S, lodSeg(16, 10), 8, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('siren_power_umbilical', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // --- Recessed Tactical Control Box & Hinged Protective Lid ---
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.032 * S, L.boxH * 0.68, 0.012 * S, { upAxis: '+y' });
  const boxMesh = markNamedPart(makeMesh('control_box_body', boxGeo, matArmor));
  boxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const deckGeo = makeRoundedBox(L.boxW - 0.072 * S, 0.028 * S, L.boxD - 0.072 * S, 0.006 * S, 1, 2.4);
  const deckMesh = makeMesh('control_circuit_deck', deckGeo, matFrame);
  deckMesh.position.set(0, L.boxBotY + L.boxH * 0.36, L.boxZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cellGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.068 * S, 10);
  for (const [idx, cx] of [[-0.085 * S], [0.085 * S]].map((v, i) => [i + 1, v[0]])) {
    const cell = makeMesh(`control_battery_cell_${idx}`, cellGeo, matBrass);
    cell.position.set(cx, L.boxBotY + L.boxH * 0.50, L.boxZ - 0.02 * S);
    animGroup.add(cell);
  }
  cellGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [idx, lx] of [[-0.032 * S], [0.032 * S]].map((v, i) => [i + 1, v[0]])) {
    const led = makeMesh(`control_status_led_${idx}`, ledGeo, matEmissive, false);
    led.position.set(lx, L.boxBotY + L.boxH * 0.46, L.boxZ + 0.042 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Front Hazard Stencil Decal & Circular dB Dial Gauge
  const matHazardDecal = makeCanvasDecal('mat_siren_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.32, h * 0.28);
      ctx2d.lineTo(x - h * 0.32, h * 0.28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIREN-01', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('control_front_stencil', boxMesh, matHazardDecal, [0.24 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [-0.035 * S, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rDial = 0.042 * S;
  const dialBezelPts = [
    [0, 0], [rDial * 1.15, 0], [rDial * 1.15, 0.018 * S],
    [rDial * 0.96, 0.022 * S], [rDial * 0.96, 0.012 * S], [0, 0.012 * S]
  ];
  const dialBezelGeo = makeLatheProfile(dialBezelPts, 16, null, 35);
  const dialBezel = makeMesh('control_db_gauge_bezel', dialBezelGeo, matBrass);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(L.boxW * 0.31, L.boxBotY + L.boxH * 0.52, L.boxZ + L.boxD * 0.5 - 0.004 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_siren_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F5F1E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, Math.PI * 0.75, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E63946';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D62828';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('130dB', cx, cy + r * 0.52, r * 1.3);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.08 });
  mountSurfaceDecal('control_db_gauge_face', dialBezel, matDialDecal, [rDial * 1.72, rDial * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: dialBezel
  });

  // Hinged Armored Cover (lid_pivot at upper-rear rim Z <= 0, clears mast cleanly through -78 deg)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: triggered
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-triggered * 1.18, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, L.lidThick, L.boxD + 0.018 * S, 0.010 * S, 1, 2.6));
  const lidMesh = markNamedPart(makeMesh('control_box_lid', lidGeo, matFrame));
  lidMesh.position.set(0, L.lidThick * 0.5, L.boxD * 0.5 + 0.004 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const claspMesh = makeMesh('control_lid_clasp', claspGeo, matBrass);
  claspMesh.position.set(0, 0.004 * S, L.boxD + 0.016 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // Manual Alarm Pull-Lever (lever_pivot on right flank of control box)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.boxW * 0.5 - 0.012 * S, L.boxBotY + L.boxH * 0.54, L.boxZ + 0.015 * S
  ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 25] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-triggered * 0.85, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.036 * S, 10);
  const leverHub = makeMesh('alarm_lever_hub', leverHubGeo, matSteel);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('alarm_lever_arm', [-0.014 * S, 0, 0], [-0.026 * S, 0.16 * S, 0.045 * S], 0.011 * S, matSteel, {
    embed: 0.008 * S, radialSeg: 8, parent: leverOffset
  });
  const gripGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.2);
  const gripMesh = markNamedPart(makeMesh('alarm_lever_grip', gripGeo, matEmissive, false));
  gripMesh.position.set(-0.028 * S, 0.165 * S, 0.048 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // --- Swiveling Siren Manifold Head (siren_yaw_pivot) ---
  const sirenYawPivot = markNamedPart(mountPivotAtLocal('siren_yaw_pivot', animGroup, [0, L.mastTopY, L.mastZ], {
    role: 'siren_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const hubPts = [
    [0, 0], [L.rHub * 0.92, 0], [L.rHub * 1.06, 0.025 * S], [L.rHub * 1.06, L.hubH - 0.028 * S],
    [L.rHub * 0.88, L.hubH], [0, L.hubH]
  ];
  const hubGeo = makeLatheProfile(hubPts, latheSeg, null, 38);
  const hubMesh = markNamedPart(makeMesh('siren_manifold_hub', hubGeo, matArmor));
  sirenYawPivot.add(hubMesh);
  hubGeo.dispose();

  // Reusable Exponential Acoustic Horn Geometry (Watertight Lathe along +Y, rotated +90 deg X to aim +Z)
  const hornScale = hornArray === 'single' ? 1.18 : (hornArray === 'quad' ? 0.86 : 1.0);
  const HS = S * hornScale;
  const hornBellPts = [
    [0, -0.02 * HS], [0.048 * HS, -0.02 * HS], [0.056 * HS, 0.04 * HS],
    [0.078 * HS, 0.11 * HS], [0.122 * HS, 0.19 * HS], [0.175 * HS, 0.27 * HS],
    [0.192 * HS, 0.285 * HS], [0.184 * HS, 0.298 * HS], [0.168 * HS, 0.292 * HS],
    [0.112 * HS, 0.195 * HS], [0.062 * HS, 0.11 * HS], [0.036 * HS, 0.045 * HS], [0, 0.045 * HS]
  ];
  const hornBellGeo = makeLatheProfile(hornBellPts, latheSeg, null, 36);

  const driverPts = [
    [0, -0.145 * HS], [0.056 * HS, -0.145 * HS], [0.074 * HS, -0.125 * HS],
    [0.074 * HS, -0.045 * HS], [0.054 * HS, -0.015 * HS], [0, -0.015 * HS]
  ];
  const driverGeo = makeLatheProfile(driverPts, lodSeg(14, 10), null, 40);

  const phasePlugPts = [
    [0, 0.035 * HS], [0.032 * HS, 0.035 * HS], [0.030 * HS, 0.095 * HS],
    [0.016 * HS, 0.155 * HS], [0, 0.185 * HS]
  ];
  const phasePlugGeo = makeLatheProfile(phasePlugPts, lodSeg(12, 8), null, 45);

  const hornConfigs = hornArray === 'single'
    ? [{ tag: 'center', pos: [0, L.hubH * 0.52, L.rHub + 0.065 * S], yaw: 0, pitch: -0.08 }]
    : hornArray === 'dual'
      ? [
          { tag: 'l', pos: [0.165 * S, L.hubH * 0.54, L.rHub + 0.035 * S], yaw: 0.34, pitch: -0.06 },
          { tag: 'r', pos: [-0.165 * S, L.hubH * 0.54, L.rHub + 0.035 * S], yaw: -0.34, pitch: -0.06 }
        ]
      : [
          { tag: 'f', pos: [0, L.hubH * 0.54, L.rHub + 0.095 * S], yaw: 0, pitch: -0.05 },
          { tag: 'b', pos: [0, L.hubH * 0.54, -(L.rHub + 0.095 * S)], yaw: Math.PI, pitch: -0.05 },
          { tag: 'l', pos: [L.rHub + 0.095 * S, L.hubH * 0.54, 0], yaw: Math.PI * 0.5, pitch: -0.05 },
          { tag: 'r', pos: [-(L.rHub + 0.095 * S), L.hubH * 0.54, 0], yaw: -Math.PI * 0.5, pitch: -0.05 }
        ];

  for (const cfg of hornConfigs) {
    const hGroup = makeGroup(`siren_horn_unit_${cfg.tag}`);
    hGroup.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    hGroup.rotation.set(cfg.pitch, cfg.yaw, 0);
    sirenYawPivot.add(hGroup);

    const bell = markNamedPart(makeMesh(`horn_bell_${cfg.tag}`, hornBellGeo, matArmor));
    bell.rotation.x = Math.PI * 0.5;
    hGroup.add(bell);

    const driver = makeMesh(`horn_driver_${cfg.tag}`, driverGeo, matFrame);
    driver.rotation.x = Math.PI * 0.5;
    hGroup.add(driver);

    const plug = makeMesh(`horn_phase_plug_${cfg.tag}`, phasePlugGeo, matBrass);
    plug.rotation.x = Math.PI * 0.5;
    hGroup.add(plug);

    makeStrutBetween(
      `horn_yoke_strut_${cfg.tag}`,
      [0, L.hubH * 0.44, 0],
      [cfg.pos[0] * 0.88, cfg.pos[1] - 0.02 * S, cfg.pos[2] * 0.88],
      0.020 * S, matSteel, { embed: 0.016 * S, radialSeg: 8, parent: sirenYawPivot }
    );
  }
  hornBellGeo.dispose();
  driverGeo.dispose();
  phasePlugGeo.dispose();

  // --- Top Rotary Emergency Strobe Beacon & Protective Steel Cage ---
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.24, 0], [L.rBeacon * 1.24, 0.028 * S],
    [L.rBeacon * 1.06, 0.036 * S], [0, 0.036 * S]
  ], latheSeg, null, 35);
  const beaconBase = makeMesh('strobe_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(0, L.beaconBaseY - 0.016 * S, 0);
  sirenYawPivot.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconRotorPivot = markNamedPart(mountPivotAtLocal('beacon_rotor_pivot', sirenYawPivot, [0, L.beaconBaseY + 0.018 * S, 0], {
    role: 'strobe_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'y' }
  }));

  const reflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.044 * S, 0.088 * S], [-0.044 * S, 0.088 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const reflectorMesh = makeMesh('strobe_parabolic_reflector', reflectorGeo, matRotor);
  reflectorMesh.position.set(0, 0.006 * S, -0.012 * S);
  beaconRotorPivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const coreBulbGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.012 * S], [0.030 * S, 0.048 * S], [0.022 * S, 0.082 * S], [0, 0.094 * S]
  ], 12, null, 45);
  const coreBulb = markNamedPart(makeMesh('strobe_emissive_core', coreBulbGeo, matEmissive, false));
  coreBulb.position.set(0, 0.008 * S, 0.014 * S);
  beaconRotorPivot.add(coreBulb);
  coreBulbGeo.dispose();

  const domePts = [
    [0, 0], [L.rBeacon, 0], [L.rBeacon, L.beaconH * 0.62],
    [L.rBeacon * 0.88, L.beaconH * 0.82], [L.rBeacon * 0.56, L.beaconH * 0.96], [0, L.beaconH]
  ];
  const domeGeo = makeLatheProfile(domePts, latheSeg, null, 48);
  const domeMesh = markNamedPart(makeMesh('strobe_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.beaconBaseY + 0.016 * S, 0);
  sirenYawPivot.add(domeMesh);
  domeGeo.dispose();

  // Protective Steel Strobe Cage (4 vertical guard ribs + crown ring)
  const rCage = L.rBeacon + 0.022 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang) * rCage;
    const cz = Math.sin(ang) * rCage;
    makeStrutBetween(
      `strobe_cage_rib_${i + 1}`,
      [cx, L.beaconBaseY + 0.004 * S, cz],
      [cx * 0.86, L.cageTopY, cz * 0.86],
      0.008 * S, matSteel, { embed: 0.008 * S, radialSeg: 6, parent: sirenYawPivot }
    );
  }
  const cageRingGeo = new THREE.TorusGeometry(rCage * 0.86, 0.009 * S, 8, 16);
  const cageRing = makeMesh('strobe_cage_crown', cageRingGeo, matSteel);
  cageRing.rotation.x = Math.PI * 0.5;
  cageRing.position.set(0, L.cageTopY, 0);
  sirenYawPivot.add(cageRing);
  cageRingGeo.dispose();

  // --- Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.boxBotY + L.boxH * 0.56, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', sirenYawPivot, [0, L.hubH * 0.54, L.rHub + 0.34 * HS], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', sirenYawPivot, [0, L.cageTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, boxMesh], {
    name: 'col_siren_base_unit',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastMesh, {
    name: 'col_siren_mast',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sirenYawPivot, {
    name: 'col_siren_head',
    type: 'box',
    parentNode: sirenYawPivot,
    layer: 'mechanism'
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