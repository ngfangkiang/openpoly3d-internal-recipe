// Asset: tactical_fire_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Ruggedized tactical fire suppression & emergency control box with hinged armored viewport door,
// interior pressurized extinguisher kit, pull-lever trigger, side shutoff manifold, and top strobe beacon.

export const meta = {
  id: 'tactical_fire_box',
  name: 'Tactical Fire Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['tactical', 'fire', 'emergency', 'hazard', 'industrial', 'suppression', 'trigger', 'box'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside fire box cavity for replacement extinguisher, flare pack, or emergency pickup',
    top_stack: 'Top utility deck right of the beacon for stacking toolkits, radios, or small props',
    slot_1: 'Front armored door mount for status VFX or tactical patch attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'tactical_olive', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.84,
      step: 0.02
    },
    hasBeacon: {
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
      label: 'Hazard Red Fire Box',
      values: { colorway: 'hazard_red', accentColor: '', boxWidth: 0.64, hasBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Box',
      values: { colorway: 'tactical_olive', accentColor: '', boxWidth: 0.52, hasBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Station',
      values: { colorway: 'industrial_amber', accentColor: '', boxWidth: 0.82, hasBeacon: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Alert',
      values: { colorway: 'hazard_red', accentColor: '#00E5FF', boxWidth: 0.68, hasBeacon: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Cabinet',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', boxWidth: 0.74, hasBeacon: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_fire_extinguisher',
    'emergency_alarm_pull_station',
    'hazard_hose_reel_cabinet',
    'pressurized_foam_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'tactical_olive', 'industrial_amber'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.52, 0.84, 0.64);
  const hasBeacon = options.hasBeacon !== undefined ? Boolean(options.hasBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasBeacon, openAmount, nightMode, scale: scaleVal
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
    hazard_red:       { body: '#C6342F', trim: '#2E343E', hardware: '#B8C4D0', canister: '#D94336', accent: '#FF9E2C', valve: '#E04838' },
    tactical_olive:   { body: '#4A5D44', trim: '#2A2F36', hardware: '#C4A86B', canister: '#C93B3B', accent: '#00E5FF', valve: '#D95338' },
    industrial_amber: { body: '#D48A2A', trim: '#323842', hardware: '#B8C4D0', canister: '#C6342F', accent: '#FF3B6B', valve: '#D94336' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.76 * S;
  const boxD = 0.42 * S;
  const footH = 0.048 * S;
  const wallT = 0.044 * S;
  const recessD = boxD - 0.056 * S;
  const innerW = boxW - wallT * 2;
  const innerH = boxH - wallT * 2;
  const cavityBackZ = boxD * 0.5 - recessD;
  const doorW = boxW - 0.028 * S;
  const doorH = boxH - 0.028 * S;
  const doorThick = 0.036 * S;
  const kickH = doorH * 0.30;
  const frameB = 0.052 * S;
  const rCanister = Math.min(0.080 * S, innerW * 0.205);
  const rFlare = 0.026 * S;
  const rBeacon = 0.056 * S;
  const rValveWheel = 0.068 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, recessD, innerW, innerH, cavityBackZ,
    doorW, doorH, doorThick, kickH, frameB, rCanister, rFlare, rBeacon, rValveWheel,
    hasBeacon, smooth
  });

  const matBody = makeMat('mat_firebox_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_firebox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.70,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_firebox_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_firebox_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCanister = makeMat('mat_firebox_canister', 'primary_surface', {
    color: pal.canister, roughness: 0.30, metalness: 0.28, hdrMetalness: 0.58
  });
  const matValve = makeMat('mat_firebox_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.42, metalness: 0.16
  });
  const matGlass = makeMat('mat_firebox_glass', 'glass_clear', {
    color: '#B8E4F7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_firebox_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_firebox_body) matByName.mat_firebox_body.color.set(p.body);
    if (matByName.mat_firebox_trim) matByName.mat_firebox_trim.color.set(p.trim);
    if (matByName.mat_firebox_hardware) matByName.mat_firebox_hardware.color.set(p.hardware);
    if (matByName.mat_firebox_canister) matByName.mat_firebox_canister.color.set(p.canister);
    if (matByName.mat_firebox_valve) matByName.mat_firebox_valve.color.set(p.valve);
    if (matByName.mat_firebox_emissive) {
      matByName.mat_firebox_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_firebox_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_firebox_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Cabinet Body (upAxis: '+z' front-opening recessed bay)
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('firebox_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Rubberized Skid Feet & Longitudinal Base Rails
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, L.boxD * 0.92, 0.012 * S, 2, L.smooth));
  for (const [si, sx] of [[-1, -L.boxW * 0.5 + 0.068 * S], [1, L.boxW * 0.5 - 0.068 * S]]) {
    const skid = makeMesh(`firebox_skid_${si > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sx, L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.16 * S, L.footH * 0.55, 0.056 * S, 0.008 * S, 1, L.smooth));
  for (const [ri, rz] of [[1, -L.boxD * 0.28], [2, L.boxD * 0.28]]) {
    const rail = makeMesh(`firebox_base_rail_${ri}`, crossRailGeo, matTrim);
    rail.position.set(0, L.footH * 0.65, rz);
    animGroup.add(rail);
  }
  crossRailGeo.dispose();

  // 3. Corner Armor Bumpers & Hex Rivets (4 corners)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.095 * S, 0.054 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const b = makeMesh(`firebox_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, bumperGeo, matTrim);
        b.position.set(
          sx * (L.boxW * 0.5 - 0.014 * S),
          L.footH + L.boxH * 0.5 + sy * (L.boxH * 0.5 - 0.044 * S),
          sz * (L.boxD * 0.5 - 0.014 * S)
        );
        animGroup.add(b);

        if (sz === -1) {
          const rv = makeMesh(`firebox_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
          rv.rotation.x = Math.PI / 2;
          rv.position.set(
            sx * (L.boxW * 0.5 - 0.016 * S),
            L.footH + L.boxH * 0.5 + sy * (L.boxH * 0.5 - 0.044 * S),
            -L.boxD * 0.5 - 0.015 * S
          );
          animGroup.add(rv);
        }
      }
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 4. Top Armored Rim Tray & Tie-Down Bar (top_down visual interest)
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.90, 0.022 * S, L.boxD * 0.86, 0.008 * S, 2, L.smooth));
  const topCap = markNamedPart(makeMesh('firebox_top_plate', topCapGeo, matTrim));
  topCap.position.set(0, L.footH + L.boxH + 0.004 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // 5. Interior Equipment Bay (Backplate, Extinguisher, Hose, Gauge, Pull-Lever, Flare Shelf)
  const backPlateGeo = makeRoundedBox(L.innerW - 0.016 * S, L.innerH - 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const backPlate = makeMesh('firebox_interior_liner', backPlateGeo, matTrim);
  backPlate.position.set(0, L.footH + L.boxH * 0.5, L.cavityBackZ + 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const canX = -L.innerW * 0.21;
  const canZ = L.cavityBackZ + L.rCanister + 0.032 * S;
  const canBotY = L.footH + L.wallT + 0.010 * S;

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCanister * 2.15, 0.022 * S, L.rCanister * 2.15, 0.006 * S, 1, L.smooth));
  const cradle = makeMesh('extinguisher_cradle', cradleGeo, matRubber);
  cradle.position.set(canX, L.footH + L.wallT + 0.008 * S, canZ);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const canH = 0.36 * S;
  const canProfile = [
    [0, 0],
    [L.rCanister * 0.92, 0],
    [L.rCanister, 0.018 * S],
    [L.rCanister, canH * 0.78],
    [L.rCanister * 0.82, canH * 0.92],
    [L.rCanister * 0.42, canH],
    [L.rCanister * 0.34, canH + 0.032 * S],
    [0, canH + 0.032 * S]
  ];
  const canGeo = makeLatheProfile(canProfile, lodSeg(18, 12));
  const canisterMesh = markNamedPart(makeMesh('extinguisher_canister', canGeo, matCanister));
  canisterMesh.position.set(canX, canBotY, canZ);
  animGroup.add(canisterMesh);
  canGeo.dispose();

  // Canister retaining straps
  const strapGeo = new THREE.TorusGeometry(L.rCanister + 0.006 * S, 0.008 * S, 6, lodSeg(16, 10));
  for (const [sti, syFrac] of [[1, 0.28], [2, 0.64]]) {
    const st = makeMesh(`extinguisher_strap_${sti}`, strapGeo, matHardware);
    st.rotation.x = Math.PI / 2;
    st.position.set(canX, canBotY + canH * syFrac, canZ);
    animGroup.add(st);
  }
  strapGeo.dispose();

  // Brass valve head & squeeze handle on canister
  const valveBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, L.smooth));
  const valveBlock = makeMesh('extinguisher_valve_head', valveBlockGeo, matHardware);
  valveBlock.position.set(canX, canBotY + canH + 0.052 * S, canZ);
  animGroup.add(valveBlock);
  valveBlockGeo.dispose();

  const squeezeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.01 * S, 0], [0.09 * S, 0.025 * S], [0.095 * S, 0.042 * S], [-0.01 * S, 0.018 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const squeezeLever = makeMesh('extinguisher_squeeze_handle', squeezeGeo, matTrim);
  squeezeLever.position.set(canX, canBotY + canH + 0.064 * S, canZ);
  animGroup.add(squeezeLever);
  squeezeGeo.dispose();

  // Circular Pressure Gauge with clipCircle decal
  const rGauge = 0.024 * S;
  const gaugeGeo = new THREE.CylinderGeometry(rGauge, rGauge, 0.016 * S, lodSeg(14, 10));
  gaugeGeo.rotateX(Math.PI / 2);
  const gaugeMesh = makeMesh('extinguisher_pressure_gauge', gaugeGeo, matHardware);
  gaugeMesh.position.set(canX, canBotY + canH + 0.052 * S, canZ + 0.028 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_firebox_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C6342F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.85, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2E9E5B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.35, Math.PI * 1.90);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.20, metalness: 0.05 });
  mountSurfaceDecal('extinguisher_gauge_face', gaugeMesh, matGaugeDecal, [rGauge * 1.78, rGauge * 1.78], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Braided rubber discharge hose + conical horn
  const hosePts = [
    [canX - 0.022 * S, canBotY + canH + 0.048 * S, canZ],
    [canX - L.rCanister - 0.026 * S, canBotY + canH * 0.92, canZ + 0.015 * S],
    [canX - L.rCanister - 0.028 * S, canBotY + canH * 0.45, canZ + 0.032 * S],
    [canX - L.rCanister * 0.65, canBotY + canH * 0.16, canZ + L.rCanister * 0.85]
  ];
  const hoseGeo = makeTaperedTube(hosePts, 0.013 * S, lodSeg(14, 8), lodSeg(8, 6));
  const hoseMesh = makeMesh('extinguisher_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const hornProfile = [
    [0, 0],
    [0.014 * S, 0],
    [0.028 * S, 0.068 * S],
    [0.024 * S, 0.068 * S],
    [0.010 * S, 0.012 * S],
    [0, 0.012 * S]
  ];
  const hornGeo = makeLatheProfile(hornProfile, lodSeg(12, 8));
  const hornMesh = makeMesh('extinguisher_nozzle_horn', hornGeo, matTrim);
  hornMesh.position.set(canX - L.rCanister * 0.65, canBotY + canH * 0.16, canZ + L.rCanister * 0.85);
  hornMesh.rotation.set(Math.PI * 0.85, 0, -0.22);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Interior Right-Side Suppression Control Block & Articulated Pull-Lever (lever_pivot)
  const ctrlX = L.innerW * 0.25;
  const ctrlY = L.footH + L.boxH * 0.64;
  const ctrlZ = L.cavityBackZ + 0.028 * S;
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.185 * S, 0.048 * S, 0.008 * S, 2, L.smooth));
  const ctrlBlock = markNamedPart(makeMesh('suppression_control_unit', ctrlGeo, matBody));
  ctrlBlock.position.set(ctrlX, ctrlY, ctrlZ);
  animGroup.add(ctrlBlock);
  ctrlGeo.dispose();

  const ctrlLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const ctrlLed = makeMesh('suppression_status_led', ctrlLedGeo, matEmissive, false);
  ctrlLed.position.set(ctrlX, ctrlY + 0.062 * S, ctrlZ + 0.024 * S);
  animGroup.add(ctrlLed);
  ctrlLedGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlX, ctrlY + 0.012 * S, ctrlZ + 0.026 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: openAmount * 0.6
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.68, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`pull_lever_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matHardware);
    arm.position.set(sx * 0.032 * S, -0.032 * S, 0.022 * S);
    leverOffset.add(arm);
  }
  armGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, L.smooth));
  const pullGrip = markNamedPart(makeMesh('pull_lever_grip', gripGeo, matEmissive));
  pullGrip.position.set(0, -0.064 * S, 0.036 * S);
  leverOffset.add(pullGrip);
  gripGeo.dispose();

  // Lower-right interior shelf with twin thermal foam canisters
  const shelfW = L.innerW * 0.40;
  const shelfY = L.footH + L.wallT + 0.14 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.018 * S, L.recessD * 0.56, 0.004 * S, 1, 2.5));
  const shelfMesh = makeMesh('firebox_interior_shelf', shelfGeo, matTrim);
  shelfMesh.position.set(L.innerW * 0.5 - shelfW * 0.5 - 0.008 * S, shelfY, L.cavityBackZ + L.recessD * 0.28 + 0.006 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const flareProfile = [
    [0, 0],
    [L.rFlare, 0],
    [L.rFlare, 0.125 * S],
    [L.rFlare * 0.72, 0.145 * S],
    [L.rFlare * 0.45, 0.162 * S],
    [0, 0.162 * S]
  ];
  const flareGeo = makeLatheProfile(flareProfile, lodSeg(12, 8));
  for (const [fi, fxOff] of [[1, -0.034 * S], [2, 0.034 * S]]) {
    const fl = makeMesh(`foam_canister_${fi}`, flareGeo, fi === 1 ? matValve : matHardware);
    fl.position.set(ctrlX + fxOff, shelfY + 0.005 * S, L.cavityBackZ + L.recessD * 0.28 + 0.006 * S);
    animGroup.add(fl);
  }
  flareGeo.dispose();

  // 6. Hinged Front Armored Door (door_l_pivot on viewer-left -X edge, swings outward on -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.doorW * 0.5,
    L.footH + L.boxH * 0.5,
    L.boxD * 0.5 + 0.004 * S
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.72, 0] });

  // Lower solid armored kick-panel
  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.kickH, L.doorThick, 0.010 * S, 2, L.smooth));
  const kickMesh = markNamedPart(makeMesh('firebox_door_kickplate', kickGeo, matBody));
  kickMesh.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.kickH * 0.5, L.doorThick * 0.5);
  doorOffset.add(kickMesh);
  kickGeo.dispose();

  // Upper 3-bar perimeter window frame (zero overlap with kickplate)
  const winAreaH = L.doorH - L.kickH;
  const sideStileH = winAreaH - L.frameB;
  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.frameB, L.doorThick, 0.008 * S, 2, L.smooth));
  const topBar = makeMesh('firebox_door_top_bar', topBarGeo, matBody);
  topBar.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.frameB * 0.5, L.doorThick * 0.5);
  doorOffset.add(topBar);
  topBarGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameB, sideStileH, L.doorThick, 0.008 * S, 2, L.smooth));
  const leftStile = makeMesh('firebox_door_stile_l', stileGeo, matBody);
  leftStile.position.set(L.frameB * 0.5, -L.doorH * 0.5 + L.kickH + sideStileH * 0.5, L.doorThick * 0.5);
  doorOffset.add(leftStile);

  const rightStile = makeMesh('firebox_door_stile_r', stileGeo, matBody);
  rightStile.position.set(L.doorW - L.frameB * 0.5, -L.doorH * 0.5 + L.kickH + sideStileH * 0.5, L.doorThick * 0.5);
  doorOffset.add(rightStile);
  stileGeo.dispose();

  // Polycarbonate armored viewport glass
  const winW = L.doorW - L.frameB * 2 + 0.012 * S;
  const winH = sideStileH + 0.012 * S;
  const winCenterY = -L.doorH * 0.5 + L.kickH + sideStileH * 0.5;
  const glassGeo = makeRoundedBox(winW, winH, 0.008 * S, 0.002 * S, 1, 2.0);
  const glassMesh = markNamedPart(makeMesh('firebox_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.doorW * 0.5, winCenterY, L.doorThick * 0.5);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Protective horizontal guard bars across viewport
  const guardBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.frameB * 1.4, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  for (const [gi, gyOff] of [[1, -winH * 0.22], [2, winH * 0.22]]) {
    const gb = makeMesh(`firebox_window_guard_${gi}`, guardBarGeo, matTrim);
    gb.position.set(L.doorW * 0.5, winCenterY + gyOff, L.doorThick + 0.006 * S);
    doorOffset.add(gb);
  }
  guardBarGeo.dispose();

  // Heavy-duty tactical latch & handle on right stile
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.145 * S, 0.018 * S, 0.006 * S, 2, L.smooth));
  const latchPlate = markNamedPart(makeMesh('firebox_door_latch', latchPlateGeo, matTrim));
  latchPlate.position.set(L.doorW - L.frameB * 0.5, 0.02 * S, L.doorThick + 0.009 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handlePts = [
    [L.doorW - L.frameB * 0.5, 0.065 * S, L.doorThick + 0.012 * S],
    [L.doorW - L.frameB * 0.5, 0.055 * S, L.doorThick + 0.048 * S],
    [L.doorW - L.frameB * 0.5, -0.025 * S, L.doorThick + 0.048 * S],
    [L.doorW - L.frameB * 0.5, -0.035 * S, L.doorThick + 0.012 * S]
  ];
  const doorHandleGeo = makeTaperedTube(handlePts, 0.010 * S, lodSeg(10, 6), lodSeg(8, 6));
  const doorHandle = makeMesh('firebox_door_handle', doorHandleGeo, matHardware);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const doorLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const doorLed = makeMesh('firebox_door_status_led', doorLedGeo, matEmissive, false);
  doorLed.position.set(L.doorW - L.frameB * 0.5, 0.115 * S, L.doorThick + 0.006 * S);
  doorOffset.add(doorLed);
  doorLedGeo.dispose();

  // Twin heavy knuckle hinges bridging cabinet and door along -X edge
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.078 * S, lodSeg(10, 8));
  for (const [hi, hy] of [[1, -L.doorH * 0.28], [2, L.doorH * 0.28]]) {
    const kn = makeMesh(`firebox_hinge_knuckle_${hi}`, hingeKnuckleGeo, matHardware);
    kn.position.set(-L.doorW * 0.5 - 0.004 * S, L.footH + L.boxH * 0.5 + hy, L.boxD * 0.5 + 0.004 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // Front Hazard Stencil & Label Decal on door kickplate
  const matFrontDecal = makeCanvasDecal('mat_firebox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x - 16, 44);
      ctx2d.lineTo(x - 40, 44);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 44);
      ctx2d.lineTo(x + 24, h - 44);
      ctx2d.lineTo(x - 16, h);
      ctx2d.lineTo(x - 40, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(16, 48, w - 32, h - 96);
    ctx2d.strokeStyle = '#E6EEF7';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 52, w - 40, h - 104);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE SUPPRESSION', w * 0.5, h * 0.43, w - 64);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('TACTICAL UNIT · TYPE-F', w * 0.5, h * 0.67, w - 64);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('firebox_front_stencil', kickMesh, matFrontDecal, [L.doorW * 0.78, L.kickH * 0.72], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: doorOffset
  });

  // 7. Asymmetric Side Hardware (+X External Pressure Manifold + Red Handwheel; -X Heavy Carry Handle)
  const maniBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.15 * S, 0.12 * S, 0.010 * S, 2, L.smooth));
  const maniBlock = markNamedPart(makeMesh('side_pressure_manifold', maniBlockGeo, matTrim));
  maniBlock.position.set(L.boxW * 0.5 + 0.018 * S, L.footH + L.boxH * 0.52, -0.02 * S);
  animGroup.add(maniBlock);
  maniBlockGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.012 * S, 8, lodSeg(16, 10));
  wheelRimGeo.rotateY(Math.PI / 2);
  const valveWheel = markNamedPart(makeMesh('side_shutoff_handwheel', wheelRimGeo, matValve));
  valveWheel.position.set(L.boxW * 0.5 + 0.068 * S, L.footH + L.boxH * 0.52, -0.02 * S);
  animGroup.add(valveWheel);
  wheelRimGeo.dispose();

  const spokeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.rValveWheel * 1.9, 6);
  for (const [spi, rotX] of [[1, 0], [2, Math.PI / 2]]) {
    const sp = makeMesh(`side_handwheel_spoke_${spi}`, spokeGeo, matValve);
    sp.rotation.x = rotX;
    sp.position.set(L.boxW * 0.5 + 0.068 * S, L.footH + L.boxH * 0.52, -0.02 * S);
    animGroup.add(sp);
  }
  spokeGeo.dispose();

  const stemGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.055 * S, 8);
  stemGeo.rotateZ(Math.PI / 2);
  const valveStem = makeMesh('side_handwheel_stem', stemGeo, matHardware);
  valveStem.position.set(L.boxW * 0.5 + 0.044 * S, L.footH + L.boxH * 0.52, -0.02 * S);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const sidePipePts = [
    [L.boxW * 0.5 + 0.026 * S, L.footH + L.boxH * 0.45, -0.02 * S],
    [L.boxW * 0.5 + 0.026 * S, L.footH + L.boxH * 0.24, -0.02 * S],
    [L.boxW * 0.5 - 0.015 * S, L.footH + L.boxH * 0.24, -0.02 * S]
  ];
  const sidePipeGeo = makeTaperedTube(sidePipePts, 0.013 * S, lodSeg(10, 6), lodSeg(8, 6));
  const sidePipe = makeMesh('side_feed_pipe', sidePipeGeo, matHardware);
  animGroup.add(sidePipe);
  sidePipeGeo.dispose();

  // -X Side Heavy Carry Handle
  const carryPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.064 * S, 0.19 * S, 0.006 * S, 1, L.smooth));
  const carryPlate = makeMesh('side_handle_plate', carryPlateGeo, matTrim);
  carryPlate.position.set(-L.boxW * 0.5 - 0.006 * S, L.footH + L.boxH * 0.58, 0);
  animGroup.add(carryPlate);
  carryPlateGeo.dispose();

  const carryPts = [
    [-L.boxW * 0.5 - 0.006 * S, L.footH + L.boxH * 0.58, -0.068 * S],
    [-L.boxW * 0.5 - 0.048 * S, L.footH + L.boxH * 0.58, -0.056 * S],
    [-L.boxW * 0.5 - 0.048 * S, L.footH + L.boxH * 0.58, 0.056 * S],
    [-L.boxW * 0.5 - 0.006 * S, L.footH + L.boxH * 0.58, 0.068 * S]
  ];
  const carryGeo = makeTaperedTube(carryPts, 0.011 * S, lodSeg(10, 6), lodSeg(8, 6));
  const carryHandle = makeMesh('side_carry_handle', carryGeo, matHardware);
  animGroup.add(carryHandle);
  carryGeo.dispose();

  // 8. Rear Back-3/4 Polish (Recessed Ventilation Louver Bay, Mounting Cleats & Spec Plate)
  const ventGeo = makeRecessedPanel(L.boxW * 0.54, L.boxH * 0.28, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const ventMesh = markNamedPart(makeMesh('rear_vent_bay', ventGeo, matTrim));
  ventMesh.position.set(0, L.footH + L.boxH * 0.70, -L.boxD * 0.5 - 0.012 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2));
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matHardware);
    lv.rotation.x = 0.35;
    lv.position.set(0, L.footH + L.boxH * 0.61 + li * 0.042 * S, -L.boxD * 0.5 - 0.020 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.76, 0.044 * S, 0.024 * S, 0.006 * S, 1, L.smooth));
  for (const [ci, cyFrac] of [[1, 0.18], [2, 0.44]]) {
    const cl = makeMesh(`rear_mount_cleat_${ci}`, cleatGeo, matTrim);
    cl.position.set(0, L.footH + L.boxH * cyFrac, -L.boxD * 0.5 - 0.008 * S);
    animGroup.add(cl);
  }
  cleatGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_firebox_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF7';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: TFB-09X', 22, 46, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PRESSURE: 1.4 MPa MAX', 22, 84, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('INSPECTED · CLASS ABC', 22, 118, w - 44);
  }, { width: 256, height: 144, roughness: 0.40, metalness: 0.25 });
  mountSurfaceDecal('rear_spec_plate', bodyMesh, matBackDecal, [L.boxW * 0.42, 0.11 * S], {
    face: '-z', offsetUV: [0, -L.boxH * 0.18], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 9. Optional Top Armored Emergency Strobe Beacon + Wire Guard + Stubby Antenna (hasBeacon)
  if (L.hasBeacon) {
    const bx = -L.boxW * 0.20;
    const by = L.footH + L.boxH + 0.012 * S;
    const bz = -L.boxD * 0.06;

    const beaconBaseProfile = [
      [0, 0],
      [L.rBeacon * 1.24, 0],
      [L.rBeacon * 1.18, 0.024 * S],
      [L.rBeacon * 1.05, 0.036 * S],
      [0, 0.036 * S]
    ];
    const beaconBaseGeo = makeLatheProfile(beaconBaseProfile, lodSeg(16, 10));
    const beaconBase = markNamedPart(makeMesh('beacon_base_collar', beaconBaseGeo, matTrim));
    beaconBase.position.set(bx, by - 0.006 * S, bz);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [bx, by + 0.054 * S, bz], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));
    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
    const emitterMesh = markNamedPart(makeMesh('beacon_strobe_core', emitterGeo, matEmissive, false));
    emitterMesh.scale.set(1.0, 1.35, 1.0);
    corePivot.add(emitterMesh);
    emitterGeo.dispose();

    const domeProfile = [
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon, 0.068 * S],
      [L.rBeacon * 0.84, 0.104 * S],
      [L.rBeacon * 0.45, 0.122 * S],
      [0, 0.126 * S]
    ];
    const domeGeo = makeLatheProfile(domeProfile, lodSeg(16, 10));
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(bx, by + 0.026 * S, bz);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Crossed protective steel cage arches over beacon dome
    const cageR = L.rBeacon * 1.24;
    const cagePtsA = [];
    const cagePtsB = [];
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * Math.PI;
      const cx = Math.cos(a) * cageR;
      const cy = Math.sin(a) * (0.148 * S);
      cagePtsA.push([bx + cx, by + 0.018 * S + cy, bz]);
      cagePtsB.push([bx, by + 0.018 * S + cy, bz + cx]);
    }
    const cageGeoA = makeTaperedTube(cagePtsA, 0.007 * S, lodSeg(12, 8), 6);
    const cageGeoB = makeTaperedTube(cagePtsB, 0.007 * S, lodSeg(12, 8), 6);
    animGroup.add(makeMesh('beacon_guard_arch_x', cageGeoA, matHardware));
    animGroup.add(makeMesh('beacon_guard_arch_z', cageGeoB, matHardware));
    cageGeoA.dispose();
    cageGeoB.dispose();

    // Stubby tactical radio whip antenna beside beacon
    const antPts = [
      [-L.boxW * 0.36, by - 0.006 * S, -L.boxD * 0.24],
      [-L.boxW * 0.36, by + 0.16 * S, -L.boxD * 0.24],
      [-L.boxW * 0.35, by + 0.25 * S, -L.boxD * 0.25]
    ];
    const antGeo = makeTaperedTube(antPts, [0.012 * S, 0.007 * S, 0.004 * S], lodSeg(8, 6), 6);
    const antMesh = makeMesh('beacon_radio_antenna', antGeo, matRubber);
    animGroup.add(antMesh);
    antGeo.dispose();
  }

  // 10. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.wallT + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.boxW * 0.18, L.footH + L.boxH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', doorOffset, [L.doorW * 0.5, -L.doorH * 0.35, L.doorThick + 0.016 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_firebox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_firebox_door',
    type: 'box',
    parentNode: doorOffset,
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