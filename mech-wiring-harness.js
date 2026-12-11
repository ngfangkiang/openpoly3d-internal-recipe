// Asset: mech_wiring_harness | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial mech power & telemetry wiring harness with hinged junction manifold, braided looms, and bayonet couplers.

export const meta = {
  id: 'mech_wiring_harness',
  name: 'Mech Wiring Harness',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_component', 'customizable_colorway'],
  sceneTags: ['mech', 'wiring', 'harness', 'industrial', 'sci-fi', 'crafting', 'hangar', 'junction'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside junction manifold cavity for diagnostic modules or fuse pickups',
    top_stack: 'Top center of hinged inspection cover for stacking tools or small props',
    slot_1: 'Primary left high-voltage bayonet coupler port',
    slot_2: 'Secondary right telemetry quick-disconnect plug port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'tactical_olive', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    harnessSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasAuxCoil: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Mech Harness',
      values: { colorway: 'hazard_yellow', accentColor: '', harnessSpan: 1.0, hasAuxCoil: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Junction',
      values: { colorway: 'tactical_olive', accentColor: '', harnessSpan: 0.80, hasAuxCoil: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Titan Umbilical',
      values: { colorway: 'cyber_cobalt', accentColor: '', harnessSpan: 1.30, hasAuxCoil: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Bus Diagnostic Mode',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', harnessSpan: 1.05, hasAuxCoil: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Tactical Loom',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', harnessSpan: 1.20, hasAuxCoil: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'mech_servo_actuator',
    'fusion_battery_cell',
    'hydraulic_pressure_manifold',
    'industrial_welding_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'cyber_cobalt'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const harnessSpan = clamp(options.harnessSpan, 0.80, 1.30, 1.0);
  const hasAuxCoil = options.hasAuxCoil !== undefined ? Boolean(options.hasAuxCoil) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, harnessSpan, hasAuxCoil, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:  { armor: '#E6A82E', frame: '#363D47', jacket: '#262B33', sleeve: '#D95B26', brass: '#D4A24C', glow: '#00E5FF' },
    tactical_olive: { armor: '#5C6B4E', frame: '#2E343C', jacket: '#23282E', sleeve: '#C88A36', brass: '#C79B4B', glow: '#FF9E2C' },
    cyber_cobalt:   { armor: '#2F6FD6', frame: '#323A46', jacket: '#202630', sleeve: '#E04868', brass: '#C9D2DC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const span = harnessSpan;
  const footH = 0.028 * S;
  const skidH = 0.022 * S;
  const boxW = 0.44 * S;
  const boxH = 0.24 * S;
  const boxD = 0.34 * S;
  const boxBotY = footH + skidH;
  const lidH = 0.056 * S;
  const lidHingeY = boxBotY + boxH;
  const lidHingeZ = -boxD * 0.5;
  const rCableMain = 0.032 * S;
  const rCableSig = 0.021 * S;
  const rCableThin = 0.012 * S;
  const rGland = 0.044 * S;
  const rPlug = 0.048 * S;
  const rCoil = 0.135 * S;
  const smoothVal = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, span, footH, skidH, boxW, boxH, boxD, boxBotY, lidH, lidHingeY, lidHingeZ,
    rCableMain, rCableSig, rCableThin, rGland, rPlug, rCoil, smoothVal, hasAuxCoil
  });

  const matArmor = makeMat('mat_harness_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_harness_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_harness_rubber', 'secondary_trim', {
    color: pal.jacket, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSleeve = makeMat('mat_harness_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matBrass = makeMat('mat_harness_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_harness_pcb', 'stone_mineral', {
    color: '#1F4B3B', roughness: 0.52, metalness: 0.08
  });
  const matGlass = makeMat('mat_harness_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_harness_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_harness_armor) matByName.mat_harness_armor.color.set(p.armor);
    if (matByName.mat_harness_frame) matByName.mat_harness_frame.color.set(p.frame);
    if (matByName.mat_harness_rubber) matByName.mat_harness_rubber.color.set(p.jacket);
    if (matByName.mat_harness_sleeve) matByName.mat_harness_sleeve.color.set(p.sleeve);
    if (matByName.mat_harness_brass) matByName.mat_harness_brass.color.set(p.brass);
    if (matByName.mat_harness_glow) {
      matByName.mat_harness_glow.color.set(gHex);
      setDayEmissive(matByName.mat_harness_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_harness_glow, gHex, 1.35);
    }
  });

  // 1. Skid Base & Vibration-Damping Feet
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.056 * S, L.skidH, L.boxD + 0.056 * S, 0.008 * S, 2, L.smoothVal));
  const skidMesh = markNamedPart(makeMesh('junction_skid_plate', skidGeo, matFrame));
  skidMesh.position.set(0, L.footH + L.skidH * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, L.footH * 0.35],
    [0.038 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`junction_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.024 * S), 0, sz * (L.boxD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Hollow Armored Junction Box
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.042 * S, L.boxH * 0.72, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('junction_box_base', baseGeo, matArmor));
  baseMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner bumper guards & bolts
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH + 0.008 * S, 0.044 * S, 0.009 * S, 2, L.smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`junction_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matFrame);
      bumper.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.boxBotY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`junction_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.boxBotY + L.boxH * 0.78, sz * (L.boxD * 0.5 + 0.012 * S));
      animGroup.add(bolt);
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  // 3. Interior Busbars, PCB & Energy Core (Visible when lid opens)
  const cavityFloorY = L.boxBotY + L.boxH * 0.30;
  const pcbGeo = makeRoundedBox(L.boxW - 0.11 * S, 0.016 * S, L.boxD - 0.11 * S, 0.004 * S, 1, 2.2);
  const pcbMesh = markNamedPart(makeMesh('junction_interior_pcb', pcbGeo, matPcb));
  pcbMesh.position.set(0, cavityFloorY + 0.008 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.14 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  for (const [bIdx, bz] of [[1, -0.068 * S], [2, 0.068 * S]]) {
    const bar = makeMesh(`interior_busbar_${bIdx}`, busbarGeo, matBrass);
    bar.position.set(0, cavityFloorY + 0.025 * S, bz);
    animGroup.add(bar);
  }
  busbarGeo.dispose();

  const fuseGeo = makeLatheProfile([
    [0, -0.044 * S], [0.014 * S, -0.044 * S], [0.014 * S, -0.028 * S],
    [0.011 * S, -0.026 * S], [0.011 * S, 0.026 * S],
    [0.014 * S, 0.028 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  for (const [fIdx, fx] of [[1, -0.105 * S], [2, 0.105 * S]]) {
    const fuse = makeMesh(`interior_fuse_${fIdx}`, fuseGeo, matBrass);
    fuse.rotation.x = Math.PI * 0.5;
    fuse.position.set(fx, cavityFloorY + 0.036 * S, 0);
    animGroup.add(fuse);
  }
  fuseGeo.dispose();

  // Standard core_pivot for diagnostic bus capacitor core
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cavityFloorY + 0.044 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreGeo = makeLatheProfile([
    [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.042 * S, 0],
    [0.036 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const coreMesh = markNamedPart(makeMesh('diagnostic_core_cell', coreGeo, matGlow, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreCageGeo = makeRoundedBox(0.098 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const coreCage = makeMesh('diagnostic_core_clamp', coreCageGeo, matFrame);
  coreCage.position.set(0, 0.028 * S, 0);
  corePivot.add(coreCage);
  coreCageGeo.dispose();

  // 4. Front Telemetry Panel, Latch Catch & Status Beacons (+Z)
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.13 * S, 0.024 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }));
  const frontBezel = markNamedPart(makeMesh('junction_front_bezel', frontBezelGeo, matFrame));
  frontBezel.position.set(0, L.boxBotY + L.boxH * 0.48, L.boxD * 0.5 + 0.008 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_harness_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(18, 22, 68, 12);
    ctx2d.fillRect(18, 42, 46, 10);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 60, 82, 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BUS-04', w - 18, 40, w * 0.44);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('480V DC', w - 18, 66, w * 0.44);
  }, {
    width: 256, height: 128, roughness: 0.30, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('junction_front_telemetry', frontBezel, matFrontDecal, [0.19 * S, 0.085 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const frontGlassGeo = makeRoundedBox(0.195 * S, 0.088 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const frontGlass = makeMesh('junction_front_glass', frontGlassGeo, matGlass, false);
  frontGlass.position.set(0, L.boxBotY + L.boxH * 0.48, L.boxD * 0.5 + 0.025 * S);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [lIdx, lx] of [[1, -0.145 * S], [2, 0.145 * S]]) {
    const led = makeMesh(`junction_status_led_${lIdx}`, ledGeo, matGlow, false);
    led.position.set(lx, L.boxBotY + L.boxH * 0.78, L.boxD * 0.5 + 0.010 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 5. Articulated Master Cutoff Lever (Autonomous Joint on -X Side)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.boxW * 0.5 - 0.014 * S, L.boxBotY + L.boxH * 0.56, 0.085 * S], {
    role: 'cutoff_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] }
  }));
  const leverHubGeo = makeLatheProfile([
    [0, -0.018 * S], [0.028 * S, -0.018 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const leverHub = makeMesh('cutoff_lever_hub', leverHubGeo, matFrame);
  leverHub.rotation.z = Math.PI * 0.5;
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  const leverArm = makeStrutBetween('cutoff_lever_arm', [-0.016 * S, 0, 0], [-0.016 * S, 0.088 * S, 0.042 * S], [0.010 * S, 0.009 * S], matBrass, {
    embed: 0.010 * S, parent: leverPivot
  });
  markNamedPart(leverArm);

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.6));
  const leverGrip = makeMesh('cutoff_lever_grip', leverGripGeo, matSleeve);
  leverGrip.position.set(-0.028 * S, 0.092 * S, 0.044 * S);
  leverPivot.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Hinged Armored Inspection Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.018 * S, L.lidH, L.boxD + 0.018 * S, 0.014 * S, 2, L.smoothVal, 0.94));
  const lidMesh = markNamedPart(makeMesh('junction_lid_cover', lidGeo, matArmor));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rear hinge knuckles bridging base and lid
  const hingeGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.056 * S, 10);
  for (const [hIdx, hx] of [[1, -0.125 * S], [2, 0.125 * S]]) {
    const knuckle = makeMesh(`junction_hinge_knuckle_${hIdx}`, hingeGeo, matFrame);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // Lid top protective roll-ribs & front quick-release hasp
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, L.boxD * 0.78, 0.006 * S, 1, 2.6));
  for (const [rIdx, rx] of [[1, -L.boxW * 0.36], [2, L.boxW * 0.36]]) {
    const rib = makeMesh(`lid_armor_rib_${rIdx}`, ribGeo, matFrame);
    rib.position.set(rx, L.lidH + 0.006 * S, L.boxD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.032 * S], [0.036 * S, 0.032 * S], [0.028 * S, -0.044 * S], [-0.028 * S, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('lid_front_latch', haspGeo, matBrass));
  hasp.position.set(0, L.lidH * 0.25, L.boxD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_harness_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 34, 0);
      ctx2d.lineTo(i * 34 + 16, 0);
      ctx2d.lineTo(i * 34 - 4, 22);
      ctx2d.lineTo(i * 34 - 20, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MECH HV-BUS', w * 0.5, 66, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('ISOLATE BEFORE SERVICE', w * 0.5, 98, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('lid_hazard_stencil', lidMesh, matTopDecal, [0.24 * S, 0.15 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Strain-Relief Cable Glands (Left +X, Right -X, Rear -Z)
  const glandGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rGland * 1.15, -0.020 * S], [L.rGland * 1.15, 0.014 * S],
    [L.rGland * 0.92, 0.022 * S], [L.rGland * 0.92, 0.056 * S],
    [L.rGland * 0.78, 0.068 * S], [0, 0.068 * S]
  ], 10);

  const glandLeft = markNamedPart(makeMesh('gland_power_l', glandGeo, matBrass));
  glandLeft.rotation.z = -Math.PI * 0.5;
  glandLeft.position.set(L.boxW * 0.5 - 0.004 * S, L.boxBotY + L.boxH * 0.46, 0.02 * S);
  animGroup.add(glandLeft);

  const glandRight = markNamedPart(makeMesh('gland_signal_r', glandGeo, matBrass));
  glandRight.rotation.z = Math.PI * 0.5;
  glandRight.position.set(-L.boxW * 0.5 + 0.004 * S, L.boxBotY + L.boxH * 0.42, -0.045 * S);
  animGroup.add(glandRight);

  const glandRear = markNamedPart(makeMesh('gland_trunk_rear', glandGeo, matBrass));
  glandRear.rotation.x = -Math.PI * 0.5;
  glandRear.position.set(0.055 * S, L.boxBotY + L.boxH * 0.46, -L.boxD * 0.5 + 0.004 * S);
  animGroup.add(glandRear);
  glandGeo.dispose();

  // 8. Primary Left High-Voltage Loom (+X -> sweeps forward-left onto floor -> Circular Bayonet Plug)
  const leftEndPos = [(0.48 * span) * S, L.rPlug, (0.34 * span) * S];
  const leftLoomPts = [
    [L.boxW * 0.5 + 0.02 * S, L.boxBotY + L.boxH * 0.46, 0.02 * S],
    [(0.36 * span) * S, L.boxBotY + L.boxH * 0.36, 0.04 * S],
    [(0.50 * span) * S, L.rCableMain + 0.022 * S, (0.14 * span) * S],
    [(0.52 * span) * S, L.rCableMain + 0.008 * S, (0.25 * span) * S],
    [leftEndPos[0], leftEndPos[1], leftEndPos[2] - 0.025 * S]
  ];
  const leftLoomGeo = makeTaperedTube(leftLoomPts, L.rCableMain, 24, 10, { capEnds: true });
  const leftLoomMesh = markNamedPart(makeMesh('loom_hv_primary_l', leftLoomGeo, matRubber));
  animGroup.add(leftLoomMesh);
  leftLoomGeo.dispose();

  // High-contrast corrugated protective sleeve & steel clamps along left loom
  const leftSleeveGeo = makeTaperedTube(leftLoomPts.slice(1, 4), L.rCableMain + 0.007 * S, 14, 10, { capEnds: true });
  const leftSleeveMesh = makeMesh('loom_hv_sleeve_l', leftSleeveGeo, matSleeve);
  animGroup.add(leftSleeveMesh);
  leftSleeveGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rCableMain + 0.009 * S, 0.009 * S, 8, 12);
  for (const [cIdx, cx, cy, cz, ry] of [
    [1, (0.36 * span) * S, L.boxBotY + L.boxH * 0.36, 0.04 * S, Math.PI * 0.38],
    [2, (0.51 * span) * S, L.rCableMain + 0.014 * S, (0.20 * span) * S, 0.12]
  ]) {
    const clampRing = makeMesh(`loom_clamp_l_${cIdx}`, collarGeo, matFrame);
    clampRing.position.set(cx, cy, cz);
    clampRing.rotation.y = ry;
    animGroup.add(clampRing);
  }
  collarGeo.dispose();

  // Circular Multi-Pin Bayonet Plug at end of Left Loom (faces +Z)
  const plugGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rPlug * 0.86, -0.055 * S], [L.rPlug * 1.05, -0.025 * S],
    [L.rPlug * 1.05, 0.032 * S], [L.rPlug * 0.92, 0.042 * S],
    [L.rPlug * 0.92, 0.078 * S], [L.rPlug * 0.78, 0.086 * S], [0, 0.086 * S]
  ], 14);
  const bayonetPlug = markNamedPart(makeMesh('plug_bayonet_l', plugGeo, matFrame));
  bayonetPlug.rotation.x = Math.PI * 0.5;
  bayonetPlug.position.set(leftEndPos[0], leftEndPos[1], leftEndPos[2]);
  animGroup.add(bayonetPlug);
  plugGeo.dispose();

  const plugRingGeo = new THREE.TorusGeometry(L.rPlug * 1.02, 0.008 * S, 8, 14);
  const plugRing = makeMesh('plug_bayonet_lock_ring', plugRingGeo, matArmor);
  plugRing.position.set(leftEndPos[0], leftEndPos[1], leftEndPos[2] + 0.012 * S);
  animGroup.add(plugRing);
  plugRingGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 8);
  for (const [pIdx, px, py] of [[1, 0, 0.018 * S], [2, -0.016 * S, -0.010 * S], [3, 0.016 * S, -0.010 * S]]) {
    const pin = makeMesh(`plug_bayonet_pin_${pIdx}`, pinGeo, matBrass);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(leftEndPos[0] + px, leftEndPos[1] + py, leftEndPos[2] + 0.092 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // 9. Secondary Right Telemetry Loom (-X -> sweeps forward-right -> Rectangular Armored Connector)
  const rightEndPos = [(-0.46 * span) * S, 0.036 * S, (0.30 * span) * S];
  const rightLoomPts = [
    [-L.boxW * 0.5 - 0.02 * S, L.boxBotY + L.boxH * 0.42, -0.045 * S],
    [(-0.36 * span) * S, L.boxBotY + L.boxH * 0.30, -0.02 * S],
    [(-0.48 * span) * S, L.rCableSig + 0.018 * S, (0.10 * span) * S],
    [(-0.49 * span) * S, L.rCableSig + 0.012 * S, (0.21 * span) * S],
    [rightEndPos[0], rightEndPos[1], rightEndPos[2] - 0.030 * S]
  ];
  const rightLoomGeo = makeTaperedTube(rightLoomPts, L.rCableSig, 22, 10, { capEnds: true });
  const rightLoomMesh = markNamedPart(makeMesh('loom_telemetry_r', rightLoomGeo, matSleeve));
  animGroup.add(rightLoomMesh);
  rightLoomGeo.dispose();

  // Companion thin braided sensor wire hugging the telemetry loom
  const twinWirePts = [
    [-L.boxW * 0.5 - 0.015 * S, L.boxBotY + L.boxH * 0.42 + 0.024 * S, -0.045 * S],
    [(-0.34 * span) * S, L.boxBotY + L.boxH * 0.34, 0.01 * S],
    [(-0.44 * span) * S, L.rCableThin + 0.032 * S, (0.12 * span) * S],
    [(-0.45 * span) * S, L.rCableThin + 0.022 * S, (0.22 * span) * S],
    [rightEndPos[0] + 0.018 * S, rightEndPos[1] + 0.008 * S, rightEndPos[2] - 0.025 * S]
  ];
  const twinWireGeo = makeTaperedTube(twinWirePts, L.rCableThin, 20, 8, { capEnds: true });
  const twinWireMesh = makeMesh('loom_sensor_lead_r', twinWireGeo, matRubber);
  animGroup.add(twinWireMesh);
  twinWireGeo.dispose();

  // Rectangular Armored Telemetry Connector Plug
  const rectPlugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, 0.108 * S, 0.012 * S, 2, L.smoothVal));
  const rectPlug = markNamedPart(makeMesh('plug_telemetry_r', rectPlugGeo, matFrame));
  rectPlug.position.set(rightEndPos[0], rightEndPos[1], rightEndPos[2]);
  animGroup.add(rectPlug);
  rectPlugGeo.dispose();

  const rectCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  const rectCollar = makeMesh('plug_telemetry_latch', rectCollarGeo, matArmor);
  rectCollar.position.set(rightEndPos[0], rightEndPos[1] + 0.032 * S, rightEndPos[2] + 0.012 * S);
  animGroup.add(rectCollar);
  rectCollarGeo.dispose();

  const rectLed = makeMesh('plug_telemetry_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  rectLed.position.set(rightEndPos[0], rightEndPos[1] + 0.044 * S, rightEndPos[2] + 0.028 * S);
  animGroup.add(rectLed);

  // 10. Rear Spine Umbilical & Y-Splitter Branch (-Z -> Back-3/4 Polish)
  const splitPos = [0.02 * S, L.rCableMain + 0.020 * S, (-0.36 * span) * S];
  const rearTrunkPts = [
    [0.055 * S, L.boxBotY + L.boxH * 0.46, -L.boxD * 0.5 - 0.018 * S],
    [0.045 * S, L.boxBotY + L.boxH * 0.30, (-0.27 * span) * S],
    [splitPos[0], splitPos[1], splitPos[2]]
  ];
  const rearTrunkGeo = makeTaperedTube(rearTrunkPts, L.rCableMain * 1.05, 16, 10, { capEnds: true });
  const rearTrunk = markNamedPart(makeMesh('loom_rear_trunk', rearTrunkGeo, matRubber));
  animGroup.add(rearTrunk);
  rearTrunkGeo.dispose();

  const splitterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.088 * S, 0.014 * S, 2, L.smoothVal));
  const splitterMesh = markNamedPart(makeMesh('rear_y_splitter_block', splitterGeo, matArmor));
  splitterMesh.position.set(splitPos[0], splitPos[1] + 0.004 * S, splitPos[2]);
  animGroup.add(splitterMesh);
  splitterGeo.dispose();

  // Rear Branch A -> +X rear actuator lug
  const rearBranchAPts = [
    [splitPos[0] + 0.03 * S, splitPos[1], splitPos[2] - 0.02 * S],
    [(0.22 * span) * S, L.rCableSig + 0.012 * S, (-0.44 * span) * S],
    [(0.36 * span) * S, L.rCableSig + 0.006 * S, (-0.36 * span) * S]
  ];
  const rearBranchAGeo = makeTaperedTube(rearBranchAPts, L.rCableSig, 16, 8, { capEnds: true });
  animGroup.add(makeMesh('loom_rear_branch_a', rearBranchAGeo, matSleeve));
  rearBranchAGeo.dispose();

  const lugGeo = makeLatheProfile([
    [0, -0.022 * S], [0.028 * S, -0.022 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const lugMesh = makeMesh('rear_actuator_coupler_a', lugGeo, matBrass);
  lugMesh.rotation.z = -Math.PI * 0.5;
  lugMesh.position.set((0.37 * span) * S, L.rCableSig + 0.006 * S, (-0.36 * span) * S);
  animGroup.add(lugMesh);
  lugGeo.dispose();

  // Rear Branch B -> -X rear ground braid & eyelet terminal
  const rearBranchBPts = [
    [splitPos[0] - 0.03 * S, splitPos[1], splitPos[2] - 0.02 * S],
    [(-0.18 * span) * S, L.rCableSig + 0.010 * S, (-0.45 * span) * S],
    [(-0.34 * span) * S, L.rCableSig + 0.004 * S, (-0.35 * span) * S]
  ];
  const rearBranchBGeo = makeTaperedTube(rearBranchBPts, L.rCableSig * 0.92, 16, 8, { capEnds: true });
  animGroup.add(makeMesh('loom_rear_branch_b', rearBranchBGeo, matRubber));
  rearBranchBGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 12);
  const eyeletMesh = makeMesh('rear_ground_eyelet_b', eyeletGeo, matBrass);
  eyeletMesh.rotation.x = Math.PI * 0.5;
  eyeletMesh.position.set((-0.36 * span) * S, 0.016 * S, (-0.34 * span) * S);
  animGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  // 11. Optional Auxiliary Coiled Jumper Harness & Inline Capacitor Pod (hasAuxCoil structure knob)
  if (L.hasAuxCoil) {
    const coilCenterX = (0.04) * S;
    const coilCenterZ = (0.39 * span) * S;
    const coilPts = [];
    const coilSegs = 28;
    for (let i = 0; i <= coilSegs; i++) {
      const t = i / coilSegs;
      const ang = t * Math.PI * 3.6;
      const rLoop = L.rCoil * (0.86 + 0.14 * Math.sin(t * Math.PI));
      const yLoop = L.rCableThin + 0.004 * S + (i / coilSegs) * (L.rCableThin * 2.1);
      coilPts.push([
        coilCenterX + Math.cos(ang) * rLoop,
        yLoop,
        coilCenterZ + Math.sin(ang) * rLoop * 0.78
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rCableThin * 1.15, 36, 8, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('aux_jumper_coil', coilGeo, matRubber));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Twin retention straps cinching the coil
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.4));
    for (const [sIdx, sx] of [[1, -L.rCoil * 0.88], [2, L.rCoil * 0.88]]) {
      const strap = makeMesh(`aux_coil_strap_${sIdx}`, strapGeo, matArmor);
      strap.position.set(coilCenterX + sx, 0.028 * S, coilCenterZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Inline surge capacitor pod seated beside the coil
    const capGeo = makeLatheProfile([
      [0, -0.052 * S], [0.028 * S, -0.052 * S], [0.032 * S, -0.038 * S],
      [0.032 * S, 0.038 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const capPod = markNamedPart(makeMesh('aux_surge_capacitor_pod', capGeo, matFrame));
    capPod.rotation.z = Math.PI * 0.5;
    capPod.position.set(coilCenterX, 0.032 * S, coilCenterZ + L.rCoil * 0.78);
    animGroup.add(capPod);
    capGeo.dispose();

    const capGlowRing = makeMesh('aux_capacitor_glow_ring', new THREE.TorusGeometry(0.033 * S, 0.006 * S, 8, 14), matGlow, false);
    capGlowRing.rotation.y = Math.PI * 0.5;
    capGlowRing.position.set(coilCenterX, 0.032 * S, coilCenterZ + L.rCoil * 0.78);
    animGroup.add(capGlowRing);
  }

  // 12. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [leftEndPos[0], leftEndPos[1], leftEndPos[2] + 0.095 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [rightEndPos[0], rightEndPos[1], rightEndPos[2] + 0.062 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_junction_box',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_harness_bounds',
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