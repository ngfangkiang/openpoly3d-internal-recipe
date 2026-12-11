// Asset: pneumatic_tube_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Floor-standing pneumatic dispatch terminal with hinged airtight bay door, pull lever, pressure gauge & optional twin tube.

export const meta = {
  id: 'pneumatic_tube_terminal',
  name: 'Pneumatic Tube Terminal',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'pneumatic', 'terminal', 'postal', 'steampunk', 'console', 'dispatch'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the airtight receiving bay cradle for pneumatic capsules or small parcels',
    top_stack: 'Flat cabinet shoulder beside the pneumatic column for clipboards or small props',
    pipe_port_top: 'Upper brass flange port for overhead pneumatic ceiling conduits',
    slot_1: 'Front console ledge slot for stamps, logbooks, or keycards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_postal',
      options: ['brass_postal', 'mint_retro', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.00,
      min: 1.70,
      max: 2.40,
      step: 0.10
    },
    hasTwinTube: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasCapsule: {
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
      label: 'Brass Postal Terminal',
      values: { colorway: 'brass_postal', accentColor: '', tubeHeight: 2.00, hasTwinTube: false, hasCapsule: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mint Station',
      values: { colorway: 'mint_retro', accentColor: '', tubeHeight: 1.70, hasTwinTube: false, hasCapsule: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Twin-Tube Hub',
      values: { colorway: 'brass_postal', accentColor: '', tubeHeight: 2.40, hasTwinTube: true, hasCapsule: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Dispatch',
      values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', tubeHeight: 2.10, hasTwinTube: true, hasCapsule: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Dual-Line Standby',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', tubeHeight: 1.85, hasTwinTube: true, hasCapsule: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'pneumatic_brass_capsule',
    'retro_telegraph_desk',
    'wall_mounted_pressure_manifold',
    'vintage_sorting_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_postal', 'mint_retro', 'industrial_hazard'], 'brass_postal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 1.70, 2.40, 2.00);
  const hasTwinTube = options.hasTwinTube !== undefined ? Boolean(options.hasTwinTube) : false;
  const hasCapsule = options.hasCapsule !== undefined ? Boolean(options.hasCapsule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tubeHeight, hasTwinTube, hasCapsule, openAmount, nightMode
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
    brass_postal:      { body: '#2E4C4B', trim: '#383F47', brass: '#D4A24C', copper: '#B86B43', leather: '#6B3E26', glass: '#9CE0F5', glow: '#FF9E2C', valve: '#C93B4B' },
    mint_retro:        { body: '#6EA89E', trim: '#455059', brass: '#D8B36A', copper: '#C47A53', leather: '#7A4E33', glass: '#B5EAFA', glow: '#4CE8B8', valve: '#E05A47' },
    industrial_hazard: { body: '#49525E', trim: '#2B3038', brass: '#E0A83B', copper: '#9E5D3B', leather: '#4D3324', glass: '#8FD3F4', glow: '#00E5FF', valve: '#D94336' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_postal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.032;
  const plinthH = 0.088;
  const cabW = hasTwinTube ? 0.74 : 0.62;
  const cabH = 1.06;
  const cabD = 0.50;
  const cabBotY = footH + plinthH;
  const cabTopY = cabBotY + cabH;
  const bayW = 0.34;
  const bayH = 0.36;
  const bayD = 0.24;
  const bayCenterY = cabBotY + cabH * 0.64;
  const bayFrontZ = cabD * 0.5;
  const rTube = 0.072;
  const rCollar = 0.098;
  const rGauge = 0.086;
  const rCapsule = 0.044;
  const rPipe = 0.018;
  const rValve = 0.078;
  const rButton = 0.014;
  const tubeOffsetX = hasTwinTube ? 0.145 : 0.0;
  const tubeBaseY = cabTopY + 0.045;
  const tubeTopY = tubeHeight;
  const tubeSpanH = Math.max(0.45, tubeTopY - tubeBaseY - 0.045);
  const doorThick = 0.026;
  const leverY = cabBotY + cabH * 0.56;
  const leverZ = 0.05;

  const L = strictLayout({
    footH, plinthH, cabW, cabH, cabD, cabBotY, cabTopY,
    bayW, bayH, bayD, bayCenterY, bayFrontZ,
    rTube, rCollar, rGauge, rCapsule, rPipe, rValve, rButton,
    tubeOffsetX, tubeBaseY, tubeTopY, tubeSpanH, doorThick, leverY, leverZ,
    hasTwinTube, hasCapsule
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: weather
  });
  const matTrim = makeMat('mat_term_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.08,
    microTexture: true, microKind: 'rubber', weathering: weather
  });
  const matBrass = makeMat('mat_term_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: weather
  });
  const matCopper = makeMat('mat_term_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    weathering: weather
  });
  const matLeather = makeMat('mat_term_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matValve = makeMat('mat_term_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.42, metalness: 0.16
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_term_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_postal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
    if (matByName.mat_term_brass) matByName.mat_term_brass.color.set(p.brass);
    if (matByName.mat_term_copper) matByName.mat_term_copper.color.set(p.copper);
    if (matByName.mat_term_leather) matByName.mat_term_leather.color.set(p.leather);
    if (matByName.mat_term_valve) matByName.mat_term_valve.color.set(p.valve);
    if (matByName.mat_term_glass) matByName.mat_term_glass.color.set(p.glass);
    if (matByName.mat_term_glow) {
      matByName.mat_term_glow.color.set(gHex);
      setDayEmissive(matByName.mat_term_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_term_glow, gHex, 1.45);
    }
  });

  // 1. Floor Plinth & Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08, L.plinthH, L.cabD + 0.08, 0.018, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('terminal_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.038, 0.012], [0.028, L.footH + 0.010], [0, L.footH + 0.010]], 12);
  const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.016, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.03);
      const fz = sz * (L.cabD * 0.5 - 0.03);
      const foot = makeMesh(`level_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.016), L.footH + L.plinthH + 0.004, sz * (L.cabD * 0.5 + 0.016));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Main Cabinet Body & Recessed Capsule Receiving Bay
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028, 2, smooth, 0.97);
  const cabMesh = markNamedPart(makeMesh('terminal_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5 - 0.008, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036, 0.048, L.cabD + 0.036, 0.014, 2, smooth, 0.96));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_cap', crownGeo, matBrass));
  crownMesh.position.set(0, L.cabTopY + 0.016, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW + 0.056, L.bayH + 0.056, L.bayD, 0.030, L.bayD - 0.032, 0.012, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('receiving_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayCenterY, L.bayFrontZ - L.bayD * 0.5 + 0.022);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW + 0.080, L.bayH + 0.080, 0.030, 0.026, 0.022, 0.008, { upAxis: '+z', omitBack: true }));
  const bayBezel = makeMesh('receiving_bay_bezel', bayBezelGeo, matBrass);
  bayBezel.position.set(0, L.bayCenterY, L.bayFrontZ + 0.014);
  animGroup.add(bayBezel);
  bayBezelGeo.dispose();

  // Interior Velvet/Leather Cradle & Bay Lamp
  const cradleGeo = makeRoundedBox(L.bayW * 0.72, 0.028, L.bayD * 0.62, 0.008, 1, 2.4);
  const cradle = makeMesh('capsule_cradle', cradleGeo, matLeather);
  cradle.position.set(0, L.bayCenterY - L.bayH * 0.5 + 0.022, L.bayFrontZ - L.bayD * 0.42 + 0.018);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const bayLampGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.022, 0.012], [0.012, 0.020], [0, 0.022]], 12);
  const bayLamp = makeMesh('bay_interior_lamp', bayLampGeo, matEmissive, false);
  bayLamp.rotation.x = Math.PI;
  bayLamp.position.set(0, L.bayCenterY + L.bayH * 0.5 - 0.008, L.bayFrontZ - L.bayD * 0.38);
  animGroup.add(bayLamp);
  bayLampGeo.dispose();

  // Optional Dispatch Capsule inside Receiving Bay
  if (L.hasCapsule) {
    const capBodyGeo = makeLatheProfile([
      [0, 0], [L.rCapsule * 0.85, 0], [L.rCapsule, 0.018],
      [L.rCapsule, 0.165], [L.rCapsule * 0.88, 0.185], [0, 0.190]
    ], 16);
    const bayCap = markNamedPart(makeMesh('dispatch_capsule_bay', capBodyGeo, matBrass));
    bayCap.position.set(0, L.bayCenterY - L.bayH * 0.5 + 0.028, L.bayFrontZ - L.bayD * 0.42 + 0.018);
    animGroup.add(bayCap);

    const padGeo = makeLatheProfile([[0, 0], [L.rCapsule + 0.007, 0], [L.rCapsule + 0.007, 0.024], [0, 0.024]], 16);
    for (const [idx, py] of [[1, 0.008], [2, 0.158]]) {
      const pad = makeMesh(`capsule_bumper_${idx}`, padGeo, matLeather);
      pad.position.set(0, L.bayCenterY - L.bayH * 0.5 + 0.028 + py, L.bayFrontZ - L.bayD * 0.42 + 0.018);
      animGroup.add(pad);
    }
    capBodyGeo.dispose();
    padGeo.dispose();
  }

  // 3. Hinged Airtight Hatch Door (door_l_pivot on viewer-left -X)
  const doorHingeX = -L.bayW * 0.5 - 0.014;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.bayCenterY, L.bayFrontZ + 0.026], {
    role: 'hatch_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorW = L.bayW + 0.028;
  const doorH = L.bayH + 0.028;
  const doorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, L.doorThick, 0.048, L.doorThick * 0.55, 0.008, { upAxis: '+z', omitBack: true }));
  const doorFrame = markNamedPart(makeMesh('hatch_door_frame', doorFrameGeo, matBrass));
  doorFrame.position.set(doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - 0.088, doorH - 0.088, 0.010, 0.004, 1, 2.2);
  const doorGlass = makeMesh('hatch_door_window', doorGlassGeo, matGlass, false);
  doorGlass.position.set(doorW * 0.5, 0, L.doorThick * 0.48);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.095, 0.032, 0.008, 1, 2.6));
  const doorLatch = makeMesh('hatch_door_latch', latchGeo, matCopper);
  doorLatch.position.set(doorW - 0.024, 0, L.doorThick + 0.012);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.024], [0.013, -0.024], [0.013, 0.024], [0, 0.024]], 10);
  for (const [hi, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
    const kn = makeMesh(`door_hinge_knuckle_${hi}`, hingeKnuckleGeo, matCopper);
    kn.position.set(0, hy, 0);
    doorOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 4. Lower Front Control Apron, Buttons & Station Plaque
  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11, 0], [0.11, 0.045], [0, 0.145]],
    L.cabW - 0.09, 0.010, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const apronMesh = markNamedPart(makeMesh('control_apron', apronGeo, matTrim));
  apronMesh.position.set(0, L.cabBotY + L.cabH * 0.23, L.bayFrontZ - 0.012);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton, 0.016], [L.rButton * 0.85, 0.022], [0, 0.022]], 10);
  for (let i = 0; i < 4; i++) {
    const bx = -0.135 + i * 0.090;
    const btn = makeMesh(`console_button_${i + 1}`, btnGeo, i === 3 ? matValve : matBrass);
    btn.rotation.x = 0.72;
    btn.position.set(bx, L.cabBotY + L.cabH * 0.315, L.bayFrontZ + 0.048);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Status Beacon on Front Fascia
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.022, 0.018], [0, 0.018]], 12);
  const beaconBulbGeo = makeLatheProfile([[0, 0], [0.017, 0], [0.018, 0.018], [0.010, 0.030], [0, 0.032]], 12);
  const beaconBase = makeMesh('status_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.rotation.x = Math.PI * 0.5;
  beaconBase.position.set(L.cabW * 0.36, L.cabTopY - 0.085, L.bayFrontZ - 0.004);
  animGroup.add(beaconBase);
  const beaconBulb = markNamedPart(makeMesh('status_beacon_lamp', beaconBulbGeo, matEmissive, false));
  beaconBulb.rotation.x = Math.PI * 0.5;
  beaconBulb.position.set(L.cabW * 0.36, L.cabTopY - 0.085, L.bayFrontZ + 0.012);
  animGroup.add(beaconBulb);
  beaconBaseGeo.dispose();
  beaconBulbGeo.dispose();

  // Station Directory Plaque Decal (front lower face)
  const matPlaqueDecal = makeCanvasDecal('mat_station_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E252B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8C678';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PNEUMATIC DISPATCH', w * 0.5, 86, w - 64);
    ctx2d.fillStyle = '#9CE0F5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LINE 04 · CENTRAL HUB', w * 0.5, 146, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(48, 178, w - 96, 6);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('PRESSURE: 45 PSI · SEAL DOOR', w * 0.5, 222, w - 64);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25, transparent: false });

  mountSurfaceDecal('terminal_front_plaque', cabMesh, matPlaqueDecal, [L.cabW * 0.64, 0.16], {
    face: '+z',
    offsetUV: [0, -L.cabH * 0.36],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 5. Right-Side Dispatch Lever (lever_pivot on +X)
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.16, 0.12, 0.012, 1, 2.5));
  const leverBox = makeMesh('lever_housing', leverBoxGeo, matTrim);
  leverBox.position.set(L.cabW * 0.5 + 0.018, L.leverY, L.leverZ);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.cabW * 0.5 + 0.044, L.leverY, L.leverZ], {
    role: 'dispatch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.72, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, -0.022], [0.026, -0.022], [0.026, 0.022], [0, 0.022]], 12);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lever_arm', [0.014, 0, 0], [0.036, 0.26, 0.03], [0.012, 0.010], matBrass, {
    embed: 0.012, radialSeg: 10, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, -0.038], [0.018, -0.034], [0.024, 0], [0.018, 0.034], [0, 0.038]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matValve));
  leverKnob.rotation.z = -Math.PI * 0.5;
  leverKnob.position.set(0.056, 0.26, 0.03);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Side Louvers & Back-3/4 Utility Manifold + Valve Wheel
  const louverGeo = makeRecessedPanel(0.032, 0.26, 0.28, 0.024, 0.018, 0.006, { upAxis: '-x' });
  const leftLouver = makeMesh('side_vent_left', louverGeo, matTrim);
  leftLouver.position.set(-L.cabW * 0.5 - 0.004, L.cabBotY + L.cabH * 0.36, 0);
  animGroup.add(leftLouver);
  louverGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.66, L.cabH * 0.56, 0.030, 0.028, 0.016, 0.008, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_hatch', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.42, -L.cabD * 0.5 - 0.004);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const boosterGeo = makeLatheProfile([
    [0, 0], [0.082, 0], [0.088, 0.025], [0.088, 0.34], [0.072, 0.37], [0, 0.38]
  ], 16);
  const booster = markNamedPart(makeMesh('rear_vacuum_booster', boosterGeo, matCopper));
  booster.position.set(-L.cabW * 0.20, L.cabBotY + 0.14, -L.cabD * 0.5 - 0.078);
  animGroup.add(booster);
  boosterGeo.dispose();

  makeStrutBetween('booster_bracket_top', [-L.cabW * 0.20, L.cabBotY + 0.44, -L.cabD * 0.5 + 0.02], [-L.cabW * 0.20, L.cabBotY + 0.44, -L.cabD * 0.5 - 0.078], 0.018, matTrim, { parent: animGroup });
  makeStrutBetween('booster_bracket_bot', [-L.cabW * 0.20, L.cabBotY + 0.22, -L.cabD * 0.5 + 0.02], [-L.cabW * 0.20, L.cabBotY + 0.22, -L.cabD * 0.5 - 0.078], 0.018, matTrim, { parent: animGroup });

  // Rear Shutoff Valve Wheel
  const valvePos = [L.cabW * 0.22, L.cabBotY + L.cabH * 0.62, -L.cabD * 0.5 - 0.058];
  makeStrutBetween('rear_valve_stem', [valvePos[0], valvePos[1], -L.cabD * 0.5 + 0.015], valvePos, 0.016, matBrass, { parent: animGroup });
  const valveRingGeo = new THREE.TorusGeometry(L.rValve, 0.013, 8, 18);
  const valveWheel = markNamedPart(makeMesh('rear_shutoff_valve', valveRingGeo, matValve));
  valveWheel.position.set(valvePos[0], valvePos[1], valvePos[2]);
  animGroup.add(valveWheel);
  valveRingGeo.dispose();

  for (let s = 0; s < 3; s++) {
    const ang = (s * Math.PI) / 3;
    const dx = Math.cos(ang) * L.rValve;
    const dy = Math.sin(ang) * L.rValve;
    makeStrutBetween(`valve_spoke_${s + 1}`, [valvePos[0] - dx, valvePos[1] - dy, valvePos[2]], [valvePos[0] + dx, valvePos[1] + dy, valvePos[2]], 0.008, matValve, { radialSeg: 6, parent: animGroup });
  }

  // 7. Upper Pneumatic Glass Dispatch Tube(s) & Brass Manifold Collars
  const tubeXs = L.hasTwinTube ? [-L.tubeOffsetX, L.tubeOffsetX] : [0];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar + 0.010, 0.016], [L.rCollar + 0.010, 0.044],
    [L.rCollar - 0.008, 0.060], [L.rTube + 0.012, 0.068], [0, 0.068]
  ], 18));
  const glassTubeGeo = makeLatheProfile([
    [0, 0], [L.rTube, 0], [L.rTube, L.tubeSpanH], [0, L.tubeSpanH]
  ], 20);
  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTube - 0.004, -0.018], [L.rTube + 0.018, -0.018], [L.rTube + 0.022, 0],
    [L.rTube + 0.018, 0.018], [L.rTube - 0.004, 0.018]
  ], 18));

  tubeXs.forEach((tx, idx) => {
    const tag = idx === 0 ? 'main' : 'return';
    const baseCollar = markNamedPart(makeMesh(`tube_base_collar_${tag}`, collarGeo, matBrass));
    baseCollar.position.set(tx, L.cabTopY + 0.032, -0.02);
    animGroup.add(baseCollar);

    const glassCol = markNamedPart(makeMesh(`pneumatic_glass_tube_${tag}`, glassTubeGeo, matGlass, false));
    glassCol.position.set(tx, L.tubeBaseY + 0.02, -0.02);
    animGroup.add(glassCol);

    const midBand = makeMesh(`tube_mid_collar_${tag}`, midRingGeo, matBrass);
    midBand.position.set(tx, L.tubeBaseY + L.tubeSpanH * 0.52, -0.02);
    animGroup.add(midBand);

    const topCollar = markNamedPart(makeMesh(`tube_top_flange_${tag}`, collarGeo, matBrass));
    topCollar.rotation.x = Math.PI;
    topCollar.position.set(tx, L.tubeTopY, -0.02);
    animGroup.add(topCollar);

    // Docked capsule resting on bottom brass valve seat inside primary tube
    if (L.hasCapsule && idx === 0) {
      const seatCapGeo = makeLatheProfile([
        [0, 0], [L.rCapsule * 0.92, 0], [L.rCapsule * 0.98, 0.022],
        [L.rCapsule * 0.98, 0.165], [L.rCapsule * 0.80, 0.185], [0, 0.190]
      ], 14);
      const transitCap = makeMesh('transit_capsule_docked', seatCapGeo, matCopper);
      transitCap.position.set(tx, L.cabTopY + 0.088, -0.02);
      animGroup.add(transitCap);
      seatCapGeo.dispose();
    }
  });
  collarGeo.dispose();
  glassTubeGeo.dispose();
  midRingGeo.dispose();

  // Twin-Tube Cross-Bridge Manifold
  if (L.hasTwinTube) {
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubeOffsetX * 2 + 0.06, 0.056, 0.095, 0.012, 1, 2.4));
    const midBridge = markNamedPart(makeMesh('twin_tube_bridge', bridgeGeo, matTrim));
    midBridge.position.set(0, L.tubeBaseY + L.tubeSpanH * 0.52, -0.02);
    animGroup.add(midBridge);

    const topBridge = makeMesh('twin_tube_top_bridge', bridgeGeo, matBrass);
    topBridge.position.set(0, L.tubeTopY - 0.036, -0.02);
    animGroup.add(topBridge);
    bridgeGeo.dispose();
  }

  // Curved Copper Pressure-Equalizer Bypass Pipe (top manifold -> rear cabinet)
  const bypassPts = [
    [tubeXs[0], L.tubeTopY - 0.055, -0.02],
    [tubeXs[0] - 0.06, L.tubeTopY - 0.075, -0.17],
    [tubeXs[0] - 0.06, L.cabTopY + 0.18, -0.22],
    [-L.cabW * 0.20, L.cabBotY + 0.46, -L.cabD * 0.5 - 0.078]
  ];
  const bypassGeo = makeTaperedTube(bypassPts, L.rPipe, 18, 10, { capEnds: true });
  const bypassPipe = markNamedPart(makeMesh('copper_bypass_pipe', bypassGeo, matCopper));
  animGroup.add(bypassPipe);
  bypassGeo.dispose();

  // 8. Hero Asymmetric Pressure Gauge on Left Stalk (-X)
  const gaugeX = tubeXs[0] - L.rCollar - 0.115;
  const gaugeY = L.tubeBaseY + L.tubeSpanH * 0.52 + 0.095;
  const gaugeZ = 0.025;
  const stalkPts = [
    [tubeXs[0] - L.rTube, L.tubeBaseY + L.tubeSpanH * 0.52, -0.02],
    [gaugeX, L.tubeBaseY + L.tubeSpanH * 0.52, 0.01],
    [gaugeX, gaugeY - L.rGauge * 0.85, gaugeZ]
  ];
  const stalkGeo = makeTaperedTube(stalkPts, 0.015, 10, 8, { capEnds: true });
  const gaugeStalk = makeMesh('pressure_gauge_stalk', stalkGeo, matCopper);
  animGroup.add(gaugeStalk);
  stalkGeo.dispose();

  const gaugeDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028], [L.rGauge * 0.92, -0.028], [L.rGauge, -0.016],
    [L.rGauge, 0.020], [L.rGauge * 0.94, 0.028], [0, 0.028]
  ], 20));
  const gaugeDrum = markNamedPart(makeMesh('pressure_gauge_drum', gaugeDrumGeo, matBrass));
  gaugeDrum.rotation.x = Math.PI * 0.5;
  gaugeDrum.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeDrum);
  gaugeDrumGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#383F47';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 10; t++) {
      const a = Math.PI * 0.78 + (t / 10) * Math.PI * 1.44;
      const r0 = rad * 0.72;
      const r1 = rad * 0.88;
      ctx2d.strokeStyle = t >= 8 ? '#C93B4B' : '#2B3038';
      ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.46, w * 0.5);
    const needleA = Math.PI * 1.62;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleA) * rad * 0.68, cy + Math.sin(needleA) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  mountSurfaceDecal('pressure_gauge_face', gaugeDrum, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY - L.bayH * 0.5 + 0.036, L.bayFrontZ - L.bayD * 0.42 + 0.018], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.cabW * 0.30, L.cabTopY + 0.040, 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_top', animGroup, [tubeXs[0], L.tubeTopY, -0.02], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('slot_1', animGroup, [0, L.cabBotY + L.cabH * 0.35, L.bayFrontZ + 0.06], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_terminal_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.cabTopY + 0.04) * 0.5, 0],
    halfExtents: [L.cabW * 0.5 + 0.04, (L.cabTopY + 0.04) * 0.5, L.cabD * 0.5 + 0.05],
    layer: 'prop'
  });
  addCollider({
    name: 'col_terminal_tube',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.cabTopY + L.tubeTopY) * 0.5, -0.02],
    halfExtents: [L.hasTwinTube ? L.tubeOffsetX + L.rCollar + 0.02 : L.rCollar + 0.02, (L.tubeTopY - L.cabTopY) * 0.5, L.rCollar + 0.04],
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