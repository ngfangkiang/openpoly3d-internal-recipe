// Asset: stylized_megaphone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stylized_megaphone',
  name: 'Stylized Retro Megaphone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sound_emitter', 'customizable_colorway'],
  sceneTags: ['megaphone', 'bullhorn', 'retro_tech', 'audio', 'rescue', 'siren', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top battery bay for power cells or glowing energy modules',
    top_stack: 'Top center of battery hatch lid for small attachments or status beacons',
    muzzle_fx: 'Center of acoustic horn mouth for sonic wave or megaphone VFX',
    grip: 'Ergonomic pistol grip center for handheld character equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'hazard_yellow', 'studio_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasSirenBeacon: {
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
      label: 'Rescue Bullhorn',
      values: { colorway: 'rescue_red', accentColor: '', hornLength: 0.36, hasSirenBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Bullhorn',
      values: { colorway: 'studio_navy', accentColor: '', hornLength: 0.26, hasSirenBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Stadium PA Megaphone',
      values: { colorway: 'hazard_yellow', accentColor: '', hornLength: 0.48, hasSirenBeacon: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Patrol Siren',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', hornLength: 0.40, hasSirenBeacon: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Director Field Horn',
      values: { colorway: 'studio_navy', accentColor: '#FF9E2C', hornLength: 0.44, hasSirenBeacon: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_walkie_talkie',
    'portable_cassette_boombox',
    'emergency_strobe_beacon',
    'studio_clapperboard_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'hazard_yellow', 'studio_navy'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornLength = clamp(options.hornLength, 0.26, 0.48, 0.36);
  const hasSirenBeacon = options.hasSirenBeacon !== undefined ? Boolean(options.hasSirenBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornLength, hasSirenBeacon, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    rescue_red:    { primary: '#D63E3E', body: '#ECEFF4', rubber: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C', cell: '#3B8C5A', glass: '#FFE0B2', glow: '#FF9E2C' },
    hazard_yellow: { primary: '#E8AE28', body: '#3A414A', rubber: '#242830', metal: '#B8C4D0', brass: '#D4A24C', cell: '#C93B4B', glass: '#FFD580', glow: '#FF5722' },
    studio_navy:   { primary: '#2F5FA8', body: '#E6ECF2', rubber: '#2A303A', metal: '#C2CDD8', brass: '#D4A24C', cell: '#D4A24C', glass: '#B3ECFF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footW = 0.112 * S;
  const footH = 0.032 * S;
  const footD = 0.148 * S;
  const gripZ = -0.068 * S;
  const gripCenterY = 0.118 * S;
  const bodyW = 0.134 * S;
  const bodyH = 0.128 * S;
  const bodyD = 0.172 * S;
  const bodyY = 0.268 * S;
  const bodyZ = -0.072 * S;
  const bodyFrontZ = bodyZ + bodyD * 0.5;
  const bodyRearZ = bodyZ - bodyD * 0.5;
  const hornLen = hornLength * S;
  const collarZ = bodyFrontZ + 0.018 * S;
  const hornStartZ = bodyFrontZ - 0.008 * S;
  const hornFrontZ = hornStartZ + hornLen;
  const rThroat = 0.056 * S;
  const rMouth = (0.124 + (hornLength - 0.26) * 0.14) * S;
  const rCollar = 0.068 * S;
  const rBattery = 0.018 * S;
  const rMic = 0.044 * S;
  const rKnob = 0.015 * S;
  const rBeacon = 0.030 * S;
  const lidHingeY = bodyY + bodyH * 0.5;
  const lidHingeZ = bodyRearZ + 0.006 * S;

  const L = strictLayout({
    S, footW, footH, footD, gripZ, gripCenterY,
    bodyW, bodyH, bodyD, bodyY, bodyZ, bodyFrontZ, bodyRearZ,
    hornLen, collarZ, hornStartZ, hornFrontZ,
    rThroat, rMouth, rCollar, rBattery, rMic, rKnob, rBeacon,
    lidHingeY, lidHingeZ
  });

  const matPrimary = makeMat('mat_mega_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.36, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_mega_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_mega_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGripPad = makeMat('mat_mega_grip_pad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_mega_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_mega_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matCell = makeMat('mat_mega_cell', 'cloth_accent', {
    color: pal.cell, roughness: 0.46, metalness: 0.06
  });
  const matGlass = makeMat('mat_mega_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_mega_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mega_primary) matByName.mat_mega_primary.color.set(p.primary);
    if (matByName.mat_mega_body) matByName.mat_mega_body.color.set(p.body);
    if (matByName.mat_mega_rubber) matByName.mat_mega_rubber.color.set(p.rubber);
    if (matByName.mat_mega_grip_pad) matByName.mat_mega_grip_pad.color.set(p.rubber);
    if (matByName.mat_mega_metal) matByName.mat_mega_metal.color.set(p.metal);
    if (matByName.mat_mega_cell) matByName.mat_mega_cell.color.set(p.cell);
    if (matByName.mat_mega_glass) matByName.mat_mega_glass.color.set(p.glass);
    if (matByName.mat_mega_glow) {
      matByName.mat_mega_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mega_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_mega_glow, gHex, 1.55);
    }
  });

  // 1. Weighted Stand Foot & Sculpted Pistol Grip
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, 2.5, 0.86));
  const footMesh = markNamedPart(makeMesh('megaphone_base_foot', footGeo, matRubber));
  footMesh.position.set(0, L.footH * 0.5, L.gripZ);
  animGroup.add(footMesh);
  footGeo.dispose();

  const footTrimGeo = makeRoundedBox(L.footW * 0.82, 0.014 * S, L.footD * 0.80, 0.006 * S, 2, 2.5);
  const footTrim = makeMesh('megaphone_foot_collar', footTrimGeo, matMetal);
  footTrim.position.set(0, L.footH + 0.004 * S, L.gripZ);
  animGroup.add(footTrim);
  footTrimGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.0], [0.034 * S, 0.0],
    [0.044 * S, 0.075 * S], [0.052 * S, 0.165 * S],
    [0.040 * S, 0.194 * S], [-0.026 * S, 0.194 * S],
    [-0.032 * S, 0.115 * S], [-0.042 * S, 0.042 * S]
  ], 0.056 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
  const gripMesh = markNamedPart(makeMesh('megaphone_pistol_grip', gripGeo, matPrimary));
  gripMesh.position.set(0, L.footH - 0.006 * S, L.gripZ);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripPadGeo = makeRoundedBox(0.014 * S, 0.125 * S, 0.048 * S, 0.006 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`grip_side_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matGripPad);
    pad.position.set(sx * 0.029 * S, L.gripCenterY, L.gripZ + 0.006 * S);
    pad.rotation.x = 0.08;
    animGroup.add(pad);
  }
  gripPadGeo.dispose();

  const guardLoopGeo = makeTaperedTube([
    [0, 0.198 * S, L.gripZ + 0.042 * S],
    [0, 0.188 * S, L.gripZ + 0.098 * S],
    [0, 0.145 * S, L.gripZ + 0.102 * S],
    [0, 0.118 * S, L.gripZ + 0.078 * S],
    [0, 0.116 * S, L.gripZ + 0.034 * S]
  ], 0.0085 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'strap', aspect: 1.5, widthHint: [1, 0, 0] });
  animGroup.add(makeMesh('megaphone_trigger_guard', guardLoopGeo, matRubber));
  guardLoopGeo.dispose();

  // Articulated Talk/Siren Trigger (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, 0.192 * S, L.gripZ + 0.046 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [-openAmount * 0.42, 0, 0] });
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, 0.008 * S], [0.016 * S, 0.006 * S],
    [0.026 * S, -0.022 * S], [0.018 * S, -0.056 * S],
    [0.002 * S, -0.058 * S], [-0.006 * S, -0.024 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
  leverOffset.add(markNamedPart(makeMesh('megaphone_trigger', triggerGeo, matBrass)));
  triggerGeo.dispose();

  // 2. Amplifier Housing with Recessed Top Battery Bay & Articulated Hatch
  const ampGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, L.bodyH * 0.42, 0.016 * S, { upAxis: '+y' });
  const ampMesh = markNamedPart(makeMesh('megaphone_amp_housing', ampGeo, matBody));
  ampMesh.position.set(0, L.bodyY, L.bodyZ);
  animGroup.add(ampMesh);
  ampGeo.dispose();

  // Interior D-Cell Batteries inside the recessed bay
  const cellGeo = makeLatheProfile([
    [0, -0.048 * S], [L.rBattery, -0.048 * S], [L.rBattery, 0.042 * S],
    [L.rBattery * 0.85, 0.046 * S], [0, 0.046 * S]
  ], lodSeg(14, 10));
  const cellCapGeo = makeLatheProfile([
    [0, 0.044 * S], [L.rBattery * 0.42, 0.044 * S], [L.rBattery * 0.42, 0.054 * S], [0, 0.054 * S]
  ], lodSeg(10, 8));
  for (const [bIdx, bx] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    const cell = makeMesh(`amp_battery_cell_${bIdx}`, cellGeo, matCell);
    cell.rotation.x = Math.PI * 0.5;
    cell.position.set(bx, L.bodyY + 0.028 * S, L.bodyZ);
    animGroup.add(cell);

    const cap = makeMesh(`amp_battery_cap_${bIdx}`, cellCapGeo, matBrass);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(bx, L.bodyY + 0.028 * S, L.bodyZ);
    animGroup.add(cap);
  }
  cellGeo.dispose();
  cellCapGeo.dispose();

  // Top Battery Compartment Hatch (lid_pivot at upper-rear edge, opens upward -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.bodyW - 0.016 * S;
  const lidD = L.bodyD - 0.016 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, 0.018 * S, lidD, 0.006 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('megaphone_battery_lid', lidGeo, matPrimary));
  lidMesh.position.set(0, 0.008 * S, lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const latch = makeMesh('battery_lid_latch', latchGeo, matBrass);
  latch.position.set(0, 0.016 * S, lidD - 0.016 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  const hingeBarGeo = makeRoundedBox(L.bodyW * 0.54, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const hingeBar = makeMesh('battery_lid_hinge', hingeBarGeo, matMetal);
  hingeBar.position.set(0, L.lidHingeY + 0.002 * S, L.lidHingeZ);
  animGroup.add(hingeBar);
  hingeBarGeo.dispose();

  // Side Cooling Louvers & Dedicated Control Nameplate with 512px Decal
  const louverGeoL = makeRecessedPanel(0.014 * S, 0.048 * S, 0.056 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '+x' });
  const louverL = makeMesh('amp_vent_l', louverGeoL, matRubber);
  louverL.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyY - 0.018 * S, L.bodyZ + 0.036 * S);
  animGroup.add(louverL);
  louverGeoL.dispose();

  const louverGeoR = makeRecessedPanel(0.014 * S, 0.048 * S, 0.056 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '-x' });
  const louverR = makeMesh('amp_vent_r', louverGeoR, matRubber);
  louverR.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyY - 0.018 * S, L.bodyZ + 0.036 * S);
  animGroup.add(louverR);
  louverGeoR.dispose();

  const plateGeo = makeRoundedBox(0.012 * S, 0.056 * S, 0.072 * S, 0.004 * S, 1, 2.6);
  const controlPlate = markNamedPart(makeMesh('amp_control_plate', plateGeo, matRubber));
  controlPlate.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyY + 0.008 * S, L.bodyZ - 0.034 * S);
  animGroup.add(controlPlate);
  plateGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_mega_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2F5F9';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BULLHORN-88', 36, 92, w - 72);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(36, 118, w - 72, 18);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('TALK  |  SIREN  |  25W', 36, 198, w - 72);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? '#3FB950' : '#FF9E2C';
      ctx2d.fillRect(36 + i * 68, 224, 52, 46);
    }
  }, { width: 512, height: 320, roughness: 0.30, metalness: 0.20, transparent: false });
  mountSurfaceDecal('amp_control_decal', controlPlate, matPanelDecal, [0.062 * S, 0.044 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Rear Microphone Mouthpiece Grille, Rotary Volume Knob & Power LED (Back 3/4 Polish)
  const micBezelGeo = makeLatheProfile([
    [0, 0], [L.rMic + 0.008 * S, 0], [L.rMic + 0.008 * S, 0.016 * S],
    [L.rMic, 0.024 * S], [L.rMic * 0.84, 0.024 * S], [L.rMic * 0.80, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(18, 12));
  const micBezel = markNamedPart(makeMesh('rear_mic_bezel', micBezelGeo, matRubber));
  micBezel.rotation.x = -Math.PI * 0.5;
  micBezel.position.set(0, L.bodyY + 0.004 * S, L.bodyRearZ + 0.004 * S);
  animGroup.add(micBezel);
  micBezelGeo.dispose();

  const micCapGeo = makeLatheProfile([
    [0, 0], [L.rMic * 0.82, 0], [L.rMic * 0.82, 0.012 * S], [L.rMic * 0.65, 0.018 * S], [0, 0.020 * S]
  ], lodSeg(16, 12));
  const micCap = makeMesh('rear_mic_grille', micCapGeo, matMetal);
  micCap.rotation.x = -Math.PI * 0.5;
  micCap.position.set(0, L.bodyY + 0.004 * S, L.bodyRearZ - 0.006 * S);
  animGroup.add(micCap);
  micCapGeo.dispose();

  const matMicMeshDecal = makeCanvasDecal('mat_mega_mic_mesh', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#181C22';
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 7; col++) {
        const cx = (col + 0.5) * (w / 7);
        const cy = (row + 0.5) * (h / 7);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.042, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.40, clipCircle: true });
  mountSurfaceDecal('rear_mic_mesh_decal', micCap, matMicMeshDecal, [L.rMic * 1.44, L.rMic * 1.44], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.82, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  const volKnob = makeMesh('rear_volume_knob', knobGeo, matBrass);
  volKnob.rotation.x = -Math.PI * 0.5;
  volKnob.position.set(L.bodyW * 0.34, L.bodyY - 0.038 * S, L.bodyRearZ + 0.004 * S);
  animGroup.add(volKnob);
  knobGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const powerLed = makeMesh('rear_power_led', ledGeo, matGlow, false);
  powerLed.position.set(-L.bodyW * 0.34, L.bodyY - 0.038 * S, L.bodyRearZ - 0.004 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // 4. Horn Clamping Collar, Rivets, Flared Hollow Acoustic Bell & Phase Plug
  const collarGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCollar, -0.022 * S], [L.rCollar + 0.005 * S, -0.012 * S],
    [L.rCollar + 0.005 * S, 0.018 * S], [L.rCollar - 0.002 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(20, 14));
  const collarMesh = markNamedPart(makeMesh('megaphone_throat_collar', collarGeo, matMetal));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.bodyY, L.collarZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const riv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(
      Math.cos(ang) * (L.rCollar + 0.005 * S),
      L.bodyY + Math.sin(ang) * (L.rCollar + 0.005 * S),
      L.collarZ + 0.003 * S
    );
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  const hornPts = [[0, 0]];
  const flareSteps = 8;
  for (let i = 0; i <= flareSteps; i++) {
    const t = i / flareSteps;
    const r = L.rThroat + (L.rMouth - L.rThroat) * Math.pow(t, 1.55);
    hornPts.push([r, t * L.hornLen]);
  }
  const wallT = 0.011 * S;
  hornPts.push([L.rMouth - wallT * 0.5, L.hornLen + 0.004 * S]);
  for (let i = flareSteps; i >= 1; i--) {
    const t = i / flareSteps;
    const rInner = Math.max(0.022 * S, (L.rThroat + (L.rMouth - L.rThroat) * Math.pow(t, 1.55)) - wallT);
    hornPts.push([rInner, Math.max(0.042 * S, t * L.hornLen - 0.004 * S)]);
  }
  hornPts.push([0, 0.042 * S]);

  const hornGeo = makeLatheProfile(hornPts, lodSeg(24, 16));
  const hornMesh = markNamedPart(makeMesh('megaphone_acoustic_horn', hornGeo, matPrimary));
  hornMesh.rotation.x = Math.PI * 0.5;
  hornMesh.position.set(0, L.bodyY, L.hornStartZ);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Chunky Protective Rubber Bumper Ring around Horn Mouth
  const bumperGeo = makeLatheProfile([
    [L.rMouth - 0.006 * S, -0.024 * S],
    [L.rMouth + 0.010 * S, -0.020 * S],
    [L.rMouth + 0.016 * S, 0.0],
    [L.rMouth + 0.014 * S, 0.018 * S],
    [L.rMouth - 0.004 * S, 0.020 * S],
    [L.rMouth - 0.015 * S, 0.008 * S],
    [L.rMouth - 0.014 * S, -0.008 * S],
    [L.rMouth - 0.006 * S, -0.024 * S]
  ], lodSeg(24, 16));
  const bumperMesh = markNamedPart(makeMesh('megaphone_mouth_bumper', bumperGeo, matRubber));
  bumperMesh.rotation.x = Math.PI * 0.5;
  bumperMesh.position.set(0, L.bodyY, L.hornFrontZ - 0.004 * S);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Inner Acoustic Phase Plug Diffuser, LED Ring & Radial Struts
  const plugLen = L.hornLen * 0.58;
  const plugGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, plugLen * 0.35],
    [0.028 * S, plugLen * 0.72], [0.014 * S, plugLen * 0.94], [0, plugLen]
  ], lodSeg(16, 12));
  const plugMesh = markNamedPart(makeMesh('megaphone_phase_plug', plugGeo, matBody));
  plugMesh.rotation.x = Math.PI * 0.5;
  plugMesh.position.set(0, L.bodyY, L.hornStartZ + 0.036 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const plugCapGeo = new THREE.SphereGeometry(0.018 * S, 12, 8);
  const plugCap = makeMesh('phase_plug_nose_cap', plugCapGeo, matMetal);
  plugCap.position.set(0, L.bodyY, L.hornStartZ + 0.036 * S + plugLen - 0.006 * S);
  animGroup.add(plugCap);
  plugCapGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0055 * S, 8, lodSeg(18, 12));
  const ledRing = markNamedPart(makeMesh('acoustic_status_ring', ledRingGeo, matGlow, false));
  ledRing.position.set(0, L.bodyY, L.hornStartZ + 0.036 * S + plugLen * 0.42);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const strutZ = L.hornStartZ + L.hornLen * 0.36;
  const rInnerAtStrut = L.rThroat + (L.rMouth - L.rThroat) * Math.pow(0.36, 1.55) - wallT * 0.8;
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
    makeStrutBetween(
      `diffuser_strut_${i + 1}`,
      [Math.cos(ang) * 0.026 * S, L.bodyY + Math.sin(ang) * 0.026 * S, strutZ],
      [Math.cos(ang) * rInnerAtStrut, L.bodyY + Math.sin(ang) * rInnerAtStrut, strutZ],
      0.0065 * S, matMetal, { embed: 0.008 * S, parent: animGroup }
    );
  }

  // Forward Structural Carry Bridge (Strictly forward of battery lid sweep arc)
  const carryArchGeo = makeTaperedTube([
    [0, L.bodyY + L.rCollar - 0.008 * S, L.collarZ + 0.004 * S],
    [0, L.bodyY + L.rCollar + 0.046 * S, L.collarZ + 0.024 * S],
    [0, L.bodyY + L.rCollar + 0.048 * S, L.collarZ + 0.088 * S],
    [0, L.bodyY + L.rThroat + 0.016 * S, L.collarZ + 0.112 * S]
  ], 0.010 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'strap', aspect: 1.6, widthHint: [1, 0, 0] });
  animGroup.add(makeMesh('megaphone_carry_handle', carryArchGeo, matRubber));
  carryArchGeo.dispose();

  // 5. Optional Structure Assembly: Top Siren Beacon + Side Coiled PTT Hand-Mic (Asymmetric Focal)
  if (hasSirenBeacon) {
    const beaconX = 0;
    const beaconY = L.bodyY + L.rCollar + 0.052 * S;
    const beaconZ = L.collarZ + 0.056 * S;

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon + 0.008 * S, 0], [L.rBeacon + 0.008 * S, 0.016 * S],
      [L.rBeacon + 0.003 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10));
    const beaconBase = markNamedPart(makeMesh('siren_beacon_base', beaconBaseGeo, matRubber));
    beaconBase.position.set(beaconX, beaconY - 0.006 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
    const beaconCore = markNamedPart(makeMesh('siren_beacon_core', beaconCoreGeo, matGlow, false));
    beaconCore.position.set(beaconX, beaconY + 0.032 * S, beaconZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.026 * S],
      [L.rBeacon * 0.86, 0.046 * S], [L.rBeacon * 0.50, 0.058 * S], [0, 0.062 * S]
    ], lodSeg(16, 12));
    const beaconDome = markNamedPart(makeMesh('siren_beacon_dome', beaconDomeGeo, matGlass, false));
    beaconDome.position.set(beaconX, beaconY + 0.012 * S, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(L.rBeacon + 0.006 * S, 0.004 * S, 6, lodSeg(14, 10), Math.PI);
    for (const rotY of [0, Math.PI * 0.5]) {
      const cage = makeMesh(`siren_cage_${rotY === 0 ? 'x' : 'z'}`, cageGeo, matMetal);
      cage.position.set(beaconX, beaconY + 0.014 * S, beaconZ);
      cage.rotation.y = rotY;
      animGroup.add(cage);
    }
    cageGeo.dispose();

    // Right-Flank (-X) Docked Push-to-Talk Hand-Mic + Coiled Cord
    const clipX = -L.bodyW * 0.5 - 0.018 * S;
    const clipY = L.bodyY + 0.014 * S;
    const clipZ = L.bodyZ - 0.026 * S;

    const cradleGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.034 * S, 0.005 * S, 1, 2.5);
    const cradle = makeMesh('ptt_mic_cradle', cradleGeo, matMetal);
    cradle.position.set(-L.bodyW * 0.5 - 0.006 * S, clipY, clipZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const pttBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.072 * S, 0.044 * S, 0.009 * S, 2, 2.5));
    const pttBody = markNamedPart(makeMesh('ptt_hand_mic', pttBodyGeo, matRubber));
    pttBody.position.set(clipX - 0.006 * S, clipY + 0.006 * S, clipZ);
    animGroup.add(pttBody);
    pttBodyGeo.dispose();

    const pttBtnGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const pttBtn = makeMesh('ptt_talk_button', pttBtnGeo, matPrimary);
    pttBtn.position.set(clipX - 0.006 * S, clipY + 0.010 * S, clipZ + 0.022 * S);
    animGroup.add(pttBtn);
    pttBtnGeo.dispose();

    const coilPts = [];
    const coilTurns = 5;
    const coilSamples = 26;
    for (let i = 0; i <= coilSamples; i++) {
      const t = i / coilSamples;
      const ang = t * Math.PI * 2 * coilTurns;
      const rLoop = 0.010 * S * Math.sin(t * Math.PI);
      const px = (clipX - 0.006 * S) * (1 - t) + (-0.024 * S) * t + Math.cos(ang) * rLoop;
      const py = (clipY - 0.028 * S) * (1 - t) + (L.bodyY - L.bodyH * 0.48) * t - Math.sin(t * Math.PI) * 0.045 * S;
      const pz = clipZ * (1 - t) + (L.bodyRearZ + 0.024 * S) * t + Math.sin(ang) * rLoop;
      coilPts.push([px, py, pz]);
    }
    const cordGeo = makeTaperedTube(coilPts, 0.0045 * S, lodSeg(26, 18), lodSeg(6, 6));
    animGroup.add(makeMesh('ptt_coiled_cord', cordGeo, matRubber));
    cordGeo.dispose();
  }

  // 6. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyY + 0.032 * S, L.bodyZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.020 * S, lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('muzzle_fx', animGroup, [0, L.bodyY, L.hornFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  addSocket('grip', animGroup, [0, L.gripCenterY, L.gripZ], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_megaphone_body',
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