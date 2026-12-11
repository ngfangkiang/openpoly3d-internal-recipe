// Asset: electronic_chess_piece_plug | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Electronic Chess Piece Plug — Industrial puzzle-key plug with hinged crown PCB bay & brass prongs
export const meta = {
  id: 'electronic_chess_piece_plug',
  name: 'Electronic Chess Piece Plug',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'puzzle_trigger', 'customizable_colorway'],
  sceneTags: ['puzzle', 'chess', 'plug', 'electronic', 'trigger', 'retro_tech', 'key_item'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed upper PCB bay under hinged chess crown for micro-chip or status VFX',
    top_stack: 'Top center of the hinged chess crown finial for status indicators or mini props',
    slot_1: 'Bottom brass plug contact interface for socket docking or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_brass',
      options: ['ivory_brass', 'obsidian_cyan', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pieceType: {
      type: 'select',
      group: 'structure',
      default: 'king',
      options: ['king', 'rook', 'bishop']
    },
    hasGuardShroud: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Brass King Plug',
      values: { colorway: 'ivory_brass', accentColor: '', pieceType: 'king', hasGuardShroud: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Bishop',
      values: { colorway: 'obsidian_cyan', accentColor: '', pieceType: 'bishop', hasGuardShroud: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Rook Plug',
      values: { colorway: 'hazard_amber', accentColor: '', pieceType: 'rook', hasGuardShroud: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Live Diagnostic King',
      values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', pieceType: 'king', hasGuardShroud: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stripped Amber Rook',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', pieceType: 'rook', hasGuardShroud: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'chess_socket_junction_panel',
    'industrial_fuse_cartridge',
    'retro_voltage_breaker_lever',
    'diagnostic_keycard_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_brass', 'obsidian_cyan', 'hazard_amber'], 'ivory_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pieceType = pick(options.pieceType, ['king', 'rook', 'bishop'], 'king');
  const hasGuardShroud = options.hasGuardShroud !== undefined ? Boolean(options.hasGuardShroud) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pieceType, hasGuardShroud, openAmount, nightMode, scale: scaleVal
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
    ivory_brass:   { body: '#EDE6D8', insulator: '#383E47', brass: '#D6A44B', steel: '#5A6472', pcb: '#1F4F3B', led: '#00E5FF', glass: '#9CE0FA' },
    obsidian_cyan: { body: '#2E3440', insulator: '#1D2129', brass: '#B8C4D0', steel: '#465060', pcb: '#183C4A', led: '#00E5FF', glass: '#8FD3F4' },
    hazard_amber:  { body: '#D98A2B', insulator: '#2B2F36', brass: '#E2B452', steel: '#424954', pcb: '#254231', led: '#FF9E2C', glass: '#FFE0A3' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.056 * S;
  const rFootRing = 0.148 * S;
  const baseBotY = 0.095 * S;
  const baseTopY = 0.235 * S;
  const rBaseOuter = 0.184 * S;
  const colBotY = 0.218 * S;
  const colTopY = 0.495 * S;
  const rWaist = 0.092 * S;
  const rLedRing = 0.108 * S;
  const ledY = 0.325 * S;
  const bayW = 0.236 * S;
  const bayH = 0.098 * S;
  const bayCenterY = 0.522 * S;
  const lidHingeY = bayCenterY + bayH * 0.5;
  const lidHingeZ = -bayW * 0.5;
  const crownCenterZ = bayW * 0.5;
  const crownBaseH = 0.028 * S;
  const L = strictLayout({
    S, footH, rFootRing, baseBotY, baseTopY, rBaseOuter,
    colBotY, colTopY, rWaist, rLedRing, ledY,
    bayW, bayH, bayCenterY, lidHingeY, lidHingeZ, crownCenterZ, crownBaseH
  });

  const matBody = makeMat('mat_plug_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matInsulator = makeMat('mat_plug_insulator', 'secondary_trim', {
    color: pal.insulator, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_plug_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_plug_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matPcb = makeMat('mat_plug_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.62, metalness: 0.08
  });
  const matGlass = makeMat('mat_plug_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_plug_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_plug_body) matByName.mat_plug_body.color.set(p.body);
    if (matByName.mat_plug_insulator) matByName.mat_plug_insulator.color.set(p.insulator);
    if (matByName.mat_plug_brass) matByName.mat_plug_brass.color.set(p.brass);
    if (matByName.mat_plug_steel) matByName.mat_plug_steel.color.set(p.steel);
    if (matByName.mat_plug_pcb) matByName.mat_plug_pcb.color.set(p.pcb);
    if (matByName.mat_plug_glass) matByName.mat_plug_glass.color.set(p.glass);
    if (matByName.mat_plug_led) {
      matByName.mat_plug_led.color.set(eHex);
      setDayEmissive(matByName.mat_plug_led, eHex, 0.24);
      setNightEmissive(matByName.mat_plug_led, eHex, 1.45);
    }
  });

  // 1. Lower Protective Foot Pads & Recessed Brass Contact Prongs (grounded at y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.055 * S, 0.052 * S, 0.010 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`plug_bumper_foot_${i + 1}`, footGeo, matInsulator);
    foot.position.set(Math.cos(ang) * L.rFootRing, (L.footH + 0.055 * S) * 0.5, Math.sin(ang) * L.rFootRing);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const busbarGeo = makeLatheProfile([
    [0, 0.068 * S],
    [0.136 * S, 0.068 * S],
    [0.146 * S, 0.076 * S],
    [0.146 * S, 0.112 * S],
    [0, 0.112 * S]
  ], lodSeg(20, 14));
  const busbar = markNamedPart(makeMesh('plug_terminal_busbar', busbarGeo, matInsulator));
  animGroup.add(busbar);
  busbarGeo.dispose();

  const bladeProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const bladeAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  for (let i = 0; i < bladeAngles.length; i++) {
    const a = bladeAngles[i];
    const rProng = 0.078 * S;
    const prong = makeMesh(`plug_brass_prong_${i + 1}`, bladeProngGeo, matBrass);
    prong.position.set(Math.sin(a) * rProng, 0.048 * S, Math.cos(a) * rProng);
    prong.rotation.y = a;
    animGroup.add(prong);
  }
  bladeProngGeo.dispose();

  const groundPinGeo = makeLatheProfile([
    [0, 0.014 * S],
    [0.014 * S, 0.018 * S],
    [0.018 * S, 0.026 * S],
    [0.018 * S, 0.082 * S],
    [0, 0.082 * S]
  ], lodSeg(12, 8));
  const groundPin = markNamedPart(makeMesh('plug_ground_pin', groundPinGeo, matBrass));
  animGroup.add(groundPin);
  groundPinGeo.dispose();

  // 2. Stepped Industrial Plug Base Collar + Alignment Ribs + Front/Back Details
  const baseCollarGeo = makeLatheProfile([
    [0, L.baseBotY],
    [0.162 * S, L.baseBotY],
    [L.rBaseOuter, L.baseBotY + 0.018 * S],
    [L.rBaseOuter, L.baseBotY + 0.074 * S],
    [0.168 * S, L.baseBotY + 0.094 * S],
    [0.152 * S, L.baseTopY - 0.012 * S],
    [0.136 * S, L.baseTopY],
    [0, L.baseTopY]
  ], lodSeg(24, 16));
  const baseCollar = markNamedPart(makeMesh('plug_base_collar', baseCollarGeo, matBody));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.092 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI * 0.5);
    const rib = makeMesh(`plug_align_rib_${i + 1}`, ribGeo, matSteel);
    rib.position.set(Math.sin(a) * (L.rBaseOuter - 0.004 * S), L.baseBotY + 0.052 * S, Math.cos(a) * (L.rBaseOuter - 0.004 * S));
    rib.rotation.y = a;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front (+Z) Serial Nameplate Housing + Canvas Decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.074 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  const plateMesh = markNamedPart(makeMesh('plug_front_nameplate', plateGeo, matSteel));
  plateMesh.position.set(0, L.baseBotY + 0.054 * S, L.rBaseOuter - 0.002 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const pieceLabel = pieceType === 'king' ? 'KING-01' : pieceType === 'rook' ? 'ROOK-04' : 'BISH-03';
  const matPlateDecal = makeCanvasDecal('mat_plug_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A44B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pieceLabel, w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('24V CHESS-KEY', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('plug_serial_decal', plateMesh, matPlateDecal, [0.122 * S, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back (-Z) Engineering Detail: Cooling Fins + Test-Lead Jumper Loop
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.032 * S, 0.003 * S, 1, 2.6));
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`plug_rear_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(0, L.baseBotY + 0.028 * S + fi * 0.024 * S, -(L.rBaseOuter - 0.002 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const jumperGeo = makeTaperedTube([
    [-0.044 * S, L.baseBotY + 0.082 * S, -(L.rBaseOuter - 0.018 * S)],
    [-0.056 * S, L.baseBotY + 0.115 * S, -(L.rBaseOuter + 0.018 * S)],
    [0, L.baseBotY + 0.132 * S, -(L.rBaseOuter + 0.026 * S)],
    [0.056 * S, L.baseBotY + 0.115 * S, -(L.rBaseOuter + 0.018 * S)],
    [0.044 * S, L.baseBotY + 0.082 * S, -(L.rBaseOuter - 0.018 * S)]
  ], 0.009 * S, lodSeg(14, 10), lodSeg(8, 6));
  const jumper = markNamedPart(makeMesh('plug_rear_jumper_cable', jumperGeo, matInsulator));
  animGroup.add(jumper);
  jumperGeo.dispose();

  // 3. Sculpted Staunton Chess Waist Column + Illuminated LED Telemetry Ring
  const waistGeo = makeLatheProfile([
    [0, L.colBotY],
    [0.132 * S, L.colBotY],
    [0.124 * S, L.colBotY + 0.032 * S],
    [0.098 * S, L.ledY - 0.028 * S],
    [L.rWaist, L.ledY],
    [0.098 * S, L.ledY + 0.032 * S],
    [0.116 * S, L.colTopY - 0.055 * S],
    [0.136 * S, L.colTopY - 0.018 * S],
    [0.126 * S, L.colTopY],
    [0, L.colTopY]
  ], lodSeg(24, 16));
  const waistMesh = markNamedPart(makeMesh('chess_waist_column', waistGeo, matBody));
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const ledRing = markNamedPart(makeMesh(
    'plug_led_ring',
    new THREE.TorusGeometry(L.rLedRing, 0.011 * S, 8, lodSeg(24, 16)),
    matLed,
    false
  ));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.ledY, 0);
  animGroup.add(ledRing);

  const bezelGeo = new THREE.TorusGeometry(L.rLedRing + 0.004 * S, 0.008 * S, 8, lodSeg(24, 16));
  for (const [bTag, dy] of [['bot', -0.020 * S], ['top', 0.020 * S]]) {
    const bezel = makeMesh(`plug_led_bezel_${bTag}`, bezelGeo, matSteel);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, L.ledY + dy, 0);
    animGroup.add(bezel);
  }
  bezelGeo.dispose();

  const lensGeo = new THREE.CylinderGeometry(L.rLedRing + 0.011 * S, L.rLedRing + 0.011 * S, 0.034 * S, lodSeg(24, 16), 1, true);
  const lensMesh = markNamedPart(makeMesh('plug_led_glass_sleeve', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.ledY, 0);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 4. Optional Industrial Protective Guard Shroud & Tactile Side Grip Handles
  if (hasGuardShroud) {
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.064 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const archGeo = makeTaperedTube([
        [sx * 0.145 * S, L.baseTopY - 0.025 * S, 0],
        [sx * 0.172 * S, L.baseTopY + 0.035 * S, 0],
        [sx * 0.168 * S, L.ledY, 0],
        [sx * 0.162 * S, L.colTopY - 0.055 * S, 0],
        [sx * 0.112 * S, L.colTopY - 0.018 * S, 0]
      ], 0.013 * S, lodSeg(14, 10), lodSeg(8, 6));
      const arch = markNamedPart(makeMesh(`plug_guard_arch_${side}`, archGeo, matSteel));
      animGroup.add(arch);
      archGeo.dispose();

      const grip = makeMesh(`plug_side_grip_${side}`, gripGeo, matInsulator);
      grip.position.set(sx * 0.172 * S, L.ledY, 0);
      animGroup.add(grip);

      const rTop = makeMesh(`plug_guard_rivet_top_${side}`, rivetGeo, matBrass);
      rTop.position.set(sx * 0.144 * S, L.colTopY - 0.036 * S, 0.012 * S);
      animGroup.add(rTop);

      const rBot = makeMesh(`plug_guard_rivet_bot_${side}`, rivetGeo, matBrass);
      rBot.position.set(sx * 0.166 * S, L.baseTopY + 0.006 * S, 0.012 * S);
      animGroup.add(rBot);
    }
    gripGeo.dispose();
    rivetGeo.dispose();
  }

  // 5. Upper Hollow PCB Bay + Energy Core Pivot (core_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayW, 0.032 * S, L.bayH * 0.72, 0.012 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('plug_upper_pcb_bay', bayGeo, matBody));
  bayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const pcbDisc = makeMesh('plug_pcb_substrate', new THREE.CylinderGeometry(0.078 * S, 0.078 * S, 0.014 * S, lodSeg(16, 12)), matPcb);
  pcbDisc.position.set(0, L.bayCenterY - 0.012 * S, 0);
  animGroup.add(pcbDisc);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY + 0.014 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreCrystal = makeMesh('plug_core_chip', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matLed, false);
  corePivot.add(coreCrystal);

  const capPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.026 * S, 8);
  for (let pi = 0; pi < 4; pi++) {
    const a = (Math.PI * 0.25) + pi * (Math.PI * 0.5);
    const pin = makeMesh(`plug_pcb_pin_${pi + 1}`, capPinGeo, matBrass);
    pin.position.set(Math.cos(a) * 0.056 * S, L.bayCenterY + 0.004 * S, Math.sin(a) * 0.056 * S);
    animGroup.add(pin);
  }
  capPinGeo.dispose();

  const frontLatch = makeMesh('plug_front_latch_catch', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8)), matBrass);
  frontLatch.position.set(0, L.lidHingeY - 0.022 * S, L.bayW * 0.5 + 0.006 * S);
  animGroup.add(frontLatch);

  // 6. Hinged Chess Crown Cap (lid_pivot at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const hingeKnuckle = makeMesh('plug_hinge_knuckle', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.112 * S, 10), matSteel);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  lidPivot.add(hingeKnuckle);

  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const capPlate = markNamedPart(makeMesh(
    'chess_crown_cap_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.006 * S, L.crownBaseH, L.bayW + 0.006 * S, 0.009 * S, 2, 2.4)),
    matSteel
  ));
  capPlate.position.set(0, L.crownBaseH * 0.5, L.crownCenterZ);
  lidOffset.add(capPlate);

  const capHasp = makeMesh(
    'chess_crown_clasp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.016 * S, 0.004 * S, 1, 2.8)),
    matBrass
  );
  capHasp.position.set(0, -0.006 * S, L.bayW + 0.008 * S);
  lidOffset.add(capHasp);

  // 7. Piece-Specific Sculpted Chess Crown Finial (king | rook | bishop)
  let crownTopLocalY = L.crownBaseH;
  if (pieceType === 'king') {
    const cupGeo = makeLatheProfile([
      [0, L.crownBaseH - 0.004 * S],
      [0.088 * S, L.crownBaseH - 0.004 * S],
      [0.074 * S, L.crownBaseH + 0.022 * S],
      [0.106 * S, L.crownBaseH + 0.098 * S],
      [0.094 * S, L.crownBaseH + 0.114 * S],
      [0.056 * S, L.crownBaseH + 0.126 * S],
      [0, L.crownBaseH + 0.132 * S]
    ], lodSeg(20, 14));
    const cup = markNamedPart(makeMesh('chess_king_crown_cup', cupGeo, matBody));
    cup.position.set(0, 0, L.crownCenterZ);
    lidOffset.add(cup);
    cupGeo.dispose();

    const bandRing = makeMesh('chess_king_crown_band', new THREE.TorusGeometry(0.098 * S, 0.009 * S, 8, lodSeg(20, 14)), matBrass);
    bandRing.rotation.x = Math.PI * 0.5;
    bandRing.position.set(0, L.crownBaseH + 0.098 * S, L.crownCenterZ);
    lidOffset.add(bandRing);

    const crossPts = [
      [-0.016 * S, 0], [0.016 * S, 0], [0.016 * S, 0.042 * S],
      [0.048 * S, 0.042 * S], [0.048 * S, 0.072 * S], [0.016 * S, 0.072 * S],
      [0.016 * S, 0.108 * S], [-0.016 * S, 0.108 * S], [-0.016 * S, 0.072 * S],
      [-0.048 * S, 0.072 * S], [-0.048 * S, 0.042 * S], [-0.016 * S, 0.042 * S]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const crossMesh = markNamedPart(makeMesh('chess_king_cross_finial', crossGeo, matBrass));
    crossMesh.position.set(0, L.crownBaseH + 0.122 * S, L.crownCenterZ);
    lidOffset.add(crossMesh);
    crossGeo.dispose();

    const crossGem = makeMesh('chess_king_cross_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matLed, false);
    crossGem.position.set(0, L.crownBaseH + 0.179 * S, L.crownCenterZ + 0.015 * S);
    lidOffset.add(crossGem);
    crownTopLocalY = L.crownBaseH + 0.232 * S;
  } else if (pieceType === 'rook') {
    const turretGeo = makeLatheProfile([
      [0, L.crownBaseH - 0.004 * S],
      [0.092 * S, L.crownBaseH - 0.004 * S],
      [0.086 * S, L.crownBaseH + 0.032 * S],
      [0.108 * S, L.crownBaseH + 0.092 * S],
      [0.108 * S, L.crownBaseH + 0.122 * S],
      [0.074 * S, L.crownBaseH + 0.122 * S],
      [0, L.crownBaseH + 0.112 * S]
    ], lodSeg(20, 14));
    const turret = markNamedPart(makeMesh('chess_rook_turret', turretGeo, matBody));
    turret.position.set(0, 0, L.crownCenterZ);
    lidOffset.add(turret);
    turretGeo.dispose();

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.032 * S, 0.005 * S, 1, 2.8));
    for (let mi = 0; mi < 6; mi++) {
      const a = mi * (Math.PI / 3);
      const merlon = makeMesh(`chess_rook_merlon_${mi + 1}`, merlonGeo, matBrass);
      merlon.position.set(Math.sin(a) * 0.088 * S, L.crownBaseH + 0.138 * S, L.crownCenterZ + Math.cos(a) * 0.088 * S);
      merlon.rotation.y = a;
      lidOffset.add(merlon);
    }
    merlonGeo.dispose();

    const beacon = makeMesh('chess_rook_beacon', new THREE.SphereGeometry(0.026 * S, 12, 10), matLed, false);
    beacon.position.set(0, L.crownBaseH + 0.126 * S, L.crownCenterZ);
    lidOffset.add(beacon);
    crownTopLocalY = L.crownBaseH + 0.164 * S;
  } else {
    const mitreGeo = makeLatheProfile([
      [0, L.crownBaseH - 0.004 * S],
      [0.084 * S, L.crownBaseH - 0.004 * S],
      [0.096 * S, L.crownBaseH + 0.056 * S],
      [0.082 * S, L.crownBaseH + 0.118 * S],
      [0.044 * S, L.crownBaseH + 0.162 * S],
      [0, L.crownBaseH + 0.178 * S]
    ], lodSeg(20, 14));
    const mitre = markNamedPart(makeMesh('chess_bishop_mitre', mitreGeo, matBody));
    mitre.position.set(0, 0, L.crownCenterZ);
    lidOffset.add(mitre);
    mitreGeo.dispose();

    const cleftBand = markNamedPart(makeMesh(
      'chess_bishop_cleft_trim',
      bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.118 * S, 0.162 * S, 0.005 * S, 1, 2.8)),
      matBrass
    ));
    cleftBand.position.set(0, L.crownBaseH + 0.094 * S, L.crownCenterZ);
    cleftBand.rotation.z = 0.28;
    lidOffset.add(cleftBand);

    const orb = markNamedPart(makeMesh('chess_bishop_orb', new THREE.SphereGeometry(0.026 * S, 12, 10), matBrass));
    orb.position.set(0, L.crownBaseH + 0.196 * S, L.crownCenterZ);
    lidOffset.add(orb);

    const orbRing = makeMesh('chess_bishop_orb_ring', new THREE.TorusGeometry(0.028 * S, 0.005 * S, 8, 16), matLed, false);
    orbRing.rotation.x = Math.PI * 0.5;
    orbRing.position.set(0, L.crownBaseH + 0.182 * S, L.crownCenterZ);
    lidOffset.add(orbRing);
    crownTopLocalY = L.crownBaseH + 0.222 * S;
  }

  // 8. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bayCenterY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, crownTopLocalY, L.crownCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.014 * S, 0], [Math.PI, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_electronic_chess_plug',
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