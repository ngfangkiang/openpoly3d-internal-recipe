// Asset: subway_emergency_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted industrial subway emergency callbox with hinged viewing door, armored handset,
// push-to-talk SOS button, optional caged strobe beacon, and armored conduit assembly.

export const meta = {
  id: 'subway_emergency_phone',
  name: 'Subway Emergency Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'emergency_intercom', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'emergency', 'phone', 'intercom', 'transit', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed callbox bay behind the hinged door for small status indicators or props',
    top_stack: 'Top crown anchor above the rain hood or strobe cage for overhead alerts',
    pipe_port: 'Upper conduit connection port for modular tunnel wiring runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_yellow',
      options: ['metro_yellow', 'emergency_red', 'transit_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideConduit: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Yellow Callbox',
      values: {
        colorway: 'metro_yellow',
        accentColor: '',
        boxHeight: 0.62,
        hasStrobeBeacon: true,
        hasSideConduit: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Tunnel Intercom',
      values: {
        colorway: 'transit_cobalt',
        accentColor: '',
        boxHeight: 0.48,
        hasStrobeBeacon: false,
        hasSideConduit: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Emergency Station',
      values: {
        colorway: 'emergency_red',
        accentColor: '',
        boxHeight: 0.78,
        hasStrobeBeacon: true,
        hasSideConduit: true,
        openAmount: 0.75,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Tunnel Alert',
      values: {
        colorway: 'emergency_red',
        accentColor: '#FF3B6B',
        boxHeight: 0.66,
        hasStrobeBeacon: true,
        hasSideConduit: false,
        openAmount: 0.80,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Conduit Service Unit',
      values: {
        colorway: 'transit_cobalt',
        accentColor: '#00E5FF',
        boxHeight: 0.56,
        hasStrobeBeacon: false,
        hasSideConduit: true,
        openAmount: 0.55,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'subway_platform_sign',
    'subway_fire_alarm_pull',
    'metro_ticket_turnstile',
    'tunnel_bulkhead_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_yellow', 'emergency_red', 'transit_cobalt'], 'metro_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.48, 0.78, 0.62);
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasStrobeBeacon, hasSideConduit, openAmount, nightMode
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
    metro_yellow:   { primary: '#E8A825', iron: '#343A42', steel: '#B4C0CC', handset: '#C9343A', glow: '#FF9E2C' },
    emergency_red:  { primary: '#C93B4B', iron: '#2E343C', steel: '#BCC7D4', handset: '#2D323A', glow: '#FF3B6B' },
    transit_cobalt: { primary: '#2F6FD6', iron: '#333A44', steel: '#B8C4D0', handset: '#E8A825', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boxW = 0.34 + (boxHeight - 0.62) * 0.18;
  const boxH = boxHeight;
  const boxD = 0.21;
  const plateW = boxW + 0.072;
  const plateH = boxH + 0.088;
  const plateD = 0.022;
  const boxCenterY = plateH * 0.5;
  const boxCenterZ = plateD + boxD * 0.5 - 0.008;
  const boxFrontZ = boxCenterZ + boxD * 0.5;
  const boxTopY = boxCenterY + boxH * 0.5;
  const boxBotY = boxCenterY - boxH * 0.5;
  const wallBorder = 0.032;
  const cavityDepth = boxD * 0.64;
  const cavityBackZ = boxFrontZ - cavityDepth;
  const innerW = boxW - wallBorder * 2;
  const innerH = boxH - wallBorder * 2;
  const doorThick = 0.024;
  const doorHingeX = -boxW * 0.5 + 0.004;
  const doorHingeZ = boxFrontZ + 0.008;
  const rBolt = 0.011;
  const rPipe = 0.014;
  const rBeacon = 0.056;
  const rButton = 0.024;
  const rCord = 0.009;

  const L = strictLayout({
    boxW, boxH, boxD, plateW, plateH, plateD,
    boxCenterY, boxCenterZ, boxFrontZ, boxTopY, boxBotY,
    wallBorder, cavityDepth, cavityBackZ, innerW, innerH,
    doorThick, doorHingeX, doorHingeZ,
    rBolt, rPipe, rBeacon, rButton, rCord
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.45;
  const matPrimary = makeMat('mat_phone_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_phone_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.78,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_phone_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matHandset = makeMat('mat_phone_handset', 'secondary_trim', {
    color: pal.handset,
    roughness: 0.34,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
    color: '#A9DCF5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_phone_primary) matByName.mat_phone_primary.color.set(p.primary);
    if (matByName.mat_phone_iron) matByName.mat_phone_iron.color.set(p.iron);
    if (matByName.mat_phone_steel) matByName.mat_phone_steel.color.set(p.steel);
    if (matByName.mat_phone_handset) matByName.mat_phone_handset.color.set(p.handset);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.65);
    }
  });

  // 1. Wall Mounting Backplate & Rear Service Detail
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014, 2, smoothVal));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, L.boxCenterY, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rearGasketGeo = makeRoundedBox(L.boxW * 0.54, L.boxH * 0.42, 0.010, 0.004, 1, 2.5);
  const rearGasket = makeMesh('rear_cable_gasket', rearGasketGeo, matSteel);
  rearGasket.position.set(0, L.boxCenterY, 0.004);
  animGroup.add(rearGasket);
  rearGasketGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
  }
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.014, 0.003, { axis: 'z', bevelSegments: 1 }));
  for (const [bx, by, tag] of [
    [-L.plateW * 0.5 + 0.022, L.plateH - 0.026, 'tl'],
    [L.plateW * 0.5 - 0.022, L.plateH - 0.026, 'tr'],
    [-L.plateW * 0.5 + 0.022, 0.026, 'bl'],
    [L.plateW * 0.5 - 0.022, 0.026, 'br']
  ]) {
    const bolt = makeMesh(`wall_anchor_bolt_${tag}`, boltGeo, matSteel);
    bolt.position.set(bx, by, L.plateD + 0.004);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Primary Armored Housing with Recessed Interior Cavity
  const housingGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallBorder, L.cavityDepth, 0.014, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('phone_housing_body', housingGeo, matPrimary));
  housingMesh.position.set(0, L.boxCenterY, L.boxCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Top Sloped Rain Hood Visor
  const hoodPts = [
    [-L.boxD * 0.50, 0.0],
    [L.boxD * 0.50 + 0.048, 0.0],
    [L.boxD * 0.50 + 0.048, 0.020],
    [-L.boxD * 0.50, 0.048]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.boxW + 0.030, 0.008, {
    axis: 'x',
    cornerRadius: 0.006,
    bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('rain_hood_visor', hoodGeo, matPrimary));
  hoodMesh.position.set(0, L.boxTopY - 0.008, L.boxCenterZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Side Ventilation Louver Slats (+X side)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.014, L.boxD * 0.44, 0.004, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`side_vent_slat_${i + 1}`, louverGeo, matIron);
    slat.position.set(L.boxW * 0.5 + 0.003, L.boxCenterY + 0.06 - i * 0.032, L.boxCenterZ - 0.010);
    slat.rotation.z = -0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Bottom Rubber Bumper Feet / Drain Grommets
  const drainGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.014], [0.010, 0.018], [0, 0.018]], 10);
  for (const [idx, dx] of [[-1, -L.boxW * 0.28], [1, L.boxW * 0.28]]) {
    const drain = makeMesh(`housing_drain_${idx < 0 ? 'l' : 'r'}`, drainGeo, matIron);
    drain.rotation.x = Math.PI;
    drain.position.set(dx, L.boxBotY + 0.006, L.boxCenterZ);
    animGroup.add(drain);
  }
  drainGeo.dispose();

  // 3. Recessed Interior Faceplate, Speaker Grille, SOS Button & Armored Handset
  const faceW = L.innerW - 0.012;
  const faceH = L.innerH - 0.012;
  const faceZ = L.cavityBackZ + 0.008;
  const faceplateGeo = makeRoundedBox(faceW, faceH, 0.016, 0.006, 1, 2.5);
  const faceplateMesh = markNamedPart(makeMesh('interior_faceplate', faceplateGeo, matSteel));
  faceplateMesh.position.set(0, L.boxCenterY, faceZ);
  animGroup.add(faceplateMesh);
  faceplateGeo.dispose();

  // Interior Illuminated Status Strip (Top of Cavity)
  const statusBarGeo = makeRoundedBox(faceW * 0.72, 0.016, 0.014, 0.005, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('interior_status_led', statusBarGeo, matGlow, false));
  statusBar.position.set(0, L.boxCenterY + faceH * 0.41, faceZ + 0.010);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // Upper-Right Speaker Grille
  const speakerX = faceW * 0.20;
  const speakerY = L.boxCenterY + faceH * 0.22;
  const speakerBezelGeo = makeRoundedBox(faceW * 0.44, 0.072, 0.014, 0.006, 1, 2.5);
  const speakerBezel = makeMesh('speaker_grille_bezel', speakerBezelGeo, matIron);
  speakerBezel.position.set(speakerX, speakerY, faceZ + 0.009);
  animGroup.add(speakerBezel);
  speakerBezelGeo.dispose();

  const grilleBarGeo = makeRoundedBox(faceW * 0.36, 0.007, 0.008, 0.002, 1, 2.4);
  for (let g = 0; g < 4; g++) {
    const bar = makeMesh(`speaker_slot_${g + 1}`, grilleBarGeo, matSteel);
    bar.position.set(speakerX, speakerY + 0.020 - g * 0.013, faceZ + 0.015);
    animGroup.add(bar);
  }
  grilleBarGeo.dispose();

  // Interior Instruction Placard Decal (Middle-Right)
  const matInstructionDecal = makeCanvasDecal('mat_instruction_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY HELP', w * 0.5, h * 0.14, w - 20);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('1. LIFT HANDSET', w * 0.5, h * 0.46, w - 24);
    ctx2d.fillText('2. PRESS SOS', w * 0.5, h * 0.66, w - 24);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DIRECT CONTROL', w * 0.5, h * 0.86, w - 24);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('interior_instruction_placard', faceplateMesh, matInstructionDecal, [faceW * 0.44, 0.095], {
    face: '+z',
    offsetUV: [speakerX, -0.015],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Lower-Right Push-to-Talk SOS Button + Illuminated Collar
  const btnX = faceW * 0.20;
  const btnY = L.boxCenterY - faceH * 0.26;
  const btnCollarGeo = makeLatheProfile([
    [0, 0], [L.rButton * 1.48, 0], [L.rButton * 1.42, 0.016], [L.rButton * 1.15, 0.018], [0, 0.018]
  ], 16);
  const btnCollar = makeMesh('sos_button_shroud', btnCollarGeo, matIron);
  btnCollar.rotation.x = Math.PI * 0.5;
  btnCollar.position.set(btnX, btnY, faceZ + 0.006);
  animGroup.add(btnCollar);
  btnCollarGeo.dispose();

  const btnRingGeo = new THREE.TorusGeometry(L.rButton * 1.12, 0.0055, 8, 18);
  const btnRing = markNamedPart(makeMesh('sos_button_led_ring', btnRingGeo, matGlow, false));
  btnRing.position.set(btnX, btnY, faceZ + 0.023);
  animGroup.add(btnRing);
  btnRingGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0], [L.rButton, 0], [L.rButton, 0.016], [L.rButton * 0.84, 0.026], [0, 0.029]
  ], 16);
  const btnCap = markNamedPart(makeMesh('sos_push_button', btnCapGeo, matHandset));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(btnX, btnY, faceZ + 0.012);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // Left-Side Armored Handset Cradle + Chunky Emergency Handset + Coiled Cord
  const cradleX = -faceW * 0.24;
  const cradleY = L.boxCenterY + 0.02;
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.22, 0.024, 0.008, 1, 2.5));
  const cradleBase = markNamedPart(makeMesh('handset_cradle', cradleBaseGeo, matIron));
  cradleBase.position.set(cradleX, cradleY, faceZ + 0.014);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.018, 0.048, 0.005, 1, 2.5));
  for (const [fTag, fy] of [['top', cradleY + 0.088], ['bot', cradleY - 0.088]]) {
    const fork = makeMesh(`cradle_fork_${fTag}`, forkGeo, matSteel);
    fork.position.set(cradleX, fy, faceZ + 0.036);
    animGroup.add(fork);
  }
  forkGeo.dispose();

  const handsetZ = faceZ + 0.068;
  const gripGeo = makeTaperedTube([
    [cradleX, cradleY + 0.085, handsetZ - 0.008],
    [cradleX, cradleY + 0.030, handsetZ + 0.012],
    [cradleX, cradleY - 0.030, handsetZ + 0.012],
    [cradleX, cradleY - 0.085, handsetZ - 0.008]
  ], [0.020, 0.017, 0.017, 0.020], 14, 10, { capEnds: true });
  const handsetGrip = markNamedPart(makeMesh('emergency_handset_grip', gripGeo, matHandset));
  animGroup.add(handsetGrip);
  gripGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.034, 0.012], [0.028, 0.032], [0.016, 0.042], [0, 0.044]
  ], 14);
  for (const [cTag, cy] of [['ear', cradleY + 0.095], ['mouth', cradleY - 0.095]]) {
    const cup = makeMesh(`handset_${cTag}piece`, cupGeo, matHandset);
    cup.rotation.x = Math.PI * 0.5;
    cup.position.set(cradleX, cy, handsetZ - 0.034);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  // Armored Steel Coiled Cord from Mouthpiece to Bottom Strain Relief
  const cordPts = [];
  const cordTopY = cradleY - 0.115;
  const cordBotY = L.boxCenterY - faceH * 0.38;
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const cy = cordTopY + (cordBotY - cordTopY) * t;
    const wave = Math.sin(t * Math.PI * 5) * 0.014 * Math.sin(t * Math.PI);
    const cz = handsetZ - 0.014 - t * 0.034 + Math.cos(t * Math.PI * 5) * 0.008 * Math.sin(t * Math.PI);
    cordPts.push([cradleX + wave, cy, cz]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 24, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('handset_armored_cord', cordGeo, matSteel));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.014], [0.012, 0.022], [0, 0.022]], 10);
  const grommet = makeMesh('cord_strain_grommet', grommetGeo, matIron);
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(cradleX, cordBotY, faceZ + 0.006);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 4. Articulated Hinged Front Weatherproof Door (door_l_pivot at -X edge, opens -Y)
  const knuckleGeo = makeLatheProfile([[0, 0], [0.013, 0], [0.013, 0.056], [0, 0.056]], 10);
  for (const [hTag, hy] of [['top', L.boxCenterY + L.boxH * 0.30], ['bot', L.boxCenterY - L.boxH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hTag}`, knuckleGeo, matSteel);
    knuckle.position.set(L.doorHingeX - 0.006, hy - 0.028, L.doorHingeZ - 0.004);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.boxCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.boxW - 0.008;
  const doorH = L.boxH - 0.012;
  const winPadX = 0.044;
  const winTopY = doorH * 0.5 - 0.115;
  const winBotY = -doorH * 0.5 + 0.048;
  const doorOuterPts = [
    [0, -doorH * 0.5],
    [doorW, -doorH * 0.5],
    [doorW, doorH * 0.5],
    [0, doorH * 0.5]
  ];
  const doorHolePts = [
    [winPadX, winBotY],
    [winPadX, winTopY],
    [doorW - winPadX, winTopY],
    [doorW - winPadX, winBotY]
  ];
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorOuterPts, L.doorThick, 0.006, {
    axis: 'z',
    cornerRadius: 0.010,
    bevelSegments: 2,
    holes: [doorHolePts]
  }));
  const doorFrameMesh = markNamedPart(makeMesh('door_weatherproof_frame', doorFrameGeo, matPrimary));
  doorFrameMesh.position.set(0, 0, L.doorThick * 0.5);
  doorOffset.add(doorFrameMesh);
  doorFrameGeo.dispose();

  const winW = doorW - winPadX * 2 + 0.010;
  const winH = winTopY - winBotY + 0.010;
  const glassGeo = makeRoundedBox(winW, winH, 0.008, 0.002, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('door_viewing_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorW * 0.5, (winTopY + winBotY) * 0.5, L.doorThick * 0.5);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Raised Door Header Plate + "EMERGENCY" Graphic Decal
  const headerW = doorW - 0.036;
  const headerH = 0.078;
  const headerY = doorH * 0.5 - 0.056;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.012, 0.004, 1, 2.5));
  const headerMesh = markNamedPart(makeMesh('door_header_plate', headerGeo, matIron));
  headerMesh.position.set(doorW * 0.5, headerY, L.doorThick + 0.004);
  doorOffset.add(headerMesh);
  headerGeo.dispose();

  const matDoorDecal = makeCanvasDecal('mat_door_emergency_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2027';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, 12);
    ctx2d.fillRect(0, h - 12, w, 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('door_emergency_sign', headerMesh, matDoorDecal, [headerW * 0.92, headerH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: doorOffset
  });

  // Heavy-Duty Chrome Door Pull Handle
  const handleX = doorW - 0.022;
  const handleGeo = makeTaperedTube([
    [handleX, 0.060, L.doorThick - 0.004],
    [handleX, 0.054, L.doorThick + 0.036],
    [handleX, -0.054, L.doorThick + 0.036],
    [handleX, -0.060, L.doorThick - 0.004]
  ], 0.0095, 16, 8, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('door_pull_handle', handleGeo, matSteel));
  doorOffset.add(handleMesh);
  handleGeo.dispose();

  // 5. Structure Knob #1: Caged Top Strobe Beacon Assembly
  if (hasStrobeBeacon) {
    const beaconBaseY = L.boxTopY + 0.024;
    const beaconZ = L.boxCenterZ - 0.010;
    const pedGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.020],
      [L.rBeacon * 0.96, 0.034], [0, 0.034]
    ], 16);
    const pedMesh = markNamedPart(makeMesh('strobe_beacon_base', pedGeo, matIron));
    pedMesh.position.set(0, beaconBaseY, beaconZ);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beaconBaseY + 0.068, beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 45, spinAxis: 'y' }
    }));
    const coreGeo = makeLatheProfile([
      [0, -0.030], [L.rBeacon * 0.46, -0.030], [L.rBeacon * 0.50, 0.012],
      [L.rBeacon * 0.34, 0.036], [0, 0.042]
    ], 14);
    const coreMesh = markNamedPart(makeMesh('strobe_led_core', coreGeo, matGlow, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.90, 0.056],
      [L.rBeacon * 0.72, 0.088], [L.rBeacon * 0.36, 0.104], [0, 0.108]
    ], 18);
    const domeMesh = markNamedPart(makeMesh('strobe_fresnel_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, beaconBaseY + 0.028, beaconZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Protective Steel Wire Cage
    const cageTopY = beaconBaseY + 0.148;
    const cageR = L.rBeacon * 1.14;
    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [ca * cageR, beaconBaseY + 0.018, beaconZ + sa * cageR],
        [ca * cageR, beaconBaseY + 0.095, beaconZ + sa * cageR],
        [ca * (cageR * 0.65), cageTopY - 0.008, beaconZ + sa * (cageR * 0.65)],
        [0, cageTopY, beaconZ]
      ], 0.0065, 12, 6, { capEnds: true });
      animGroup.add(makeMesh(`strobe_cage_rib_${c + 1}`, ribGeo, matSteel));
      ribGeo.dispose();
    }
    const cageRingGeo = new THREE.TorusGeometry(cageR * 0.98, 0.0065, 8, 20);
    const cageRing = makeMesh('strobe_cage_ring', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, beaconBaseY + 0.086, beaconZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 6. Structure Knob #2: Armored Side Conduit & Lower Junction Box (+X Side)
  if (hasSideConduit) {
    const pipeX = L.boxW * 0.5 + 0.044;
    const pipeZ = L.plateD + 0.030;
    const jboxY = L.boxBotY - 0.046;

    const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, 0.082, 0.010, 1, 2.5));
    const jboxMesh = markNamedPart(makeMesh('conduit_junction_box', jboxGeo, matIron));
    jboxMesh.position.set(L.boxW * 0.20, jboxY, L.plateD + 0.036);
    animGroup.add(jboxMesh);
    jboxGeo.dispose();

    const conduitMainGeo = makeTaperedTube([
      [pipeX, L.plateH + 0.090, pipeZ],
      [pipeX, L.boxCenterY + 0.04, pipeZ],
      [pipeX, jboxY, pipeZ],
      [L.boxW * 0.20 + 0.042, jboxY, pipeZ]
    ], L.rPipe, 20, 10, { capEnds: true });
    const conduitMain = markNamedPart(makeMesh('armored_conduit_pipe', conduitMainGeo, matSteel));
    animGroup.add(conduitMain);
    conduitMainGeo.dispose();

    const stubGeo = makeTaperedTube([
      [L.boxW * 0.5 - 0.012, L.boxCenterY - 0.10, pipeZ],
      [pipeX, L.boxCenterY - 0.10, pipeZ]
    ], L.rPipe * 0.92, 6, 8, { capEnds: true });
    animGroup.add(makeMesh('conduit_housing_elbow', stubGeo, matSteel));
    stubGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.022, 0.044, 0.005, 1, 2.4));
    for (const [cIdx, cy] of [[1, L.boxTopY - 0.04], [2, L.boxBotY + 0.06]]) {
      const clampMesh = makeMesh(`conduit_wall_clamp_${cIdx}`, clampGeo, matIron);
      clampMesh.position.set(pipeX - 0.008, cy, L.plateD + 0.016);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.boxCenterY, L.cavityBackZ + 0.055], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasStrobeBeacon ? L.boxTopY + 0.175 : L.boxTopY + 0.042, L.boxCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('pipe_port', animGroup, [
    hasSideConduit ? L.boxW * 0.5 + 0.044 : 0,
    hasSideConduit ? L.plateH + 0.090 : L.boxTopY + 0.040,
    L.plateD + 0.030
  ], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(housingMesh, {
    name: 'col_phone_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_phone_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}