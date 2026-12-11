// Asset: dartboard_cabinet | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Classic Pub Dartboard Cabinet with Hinged Chalkboard Doors, Brass Gooseneck Lamp & Embedded Darts
export const meta = {
  id: 'dartboard_cabinet',
  name: 'Classic Pub Dartboard Cabinet',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_doors', 'minigame_target', 'customizable_colorway'],
  sceneTags: ['dartboard', 'pub', 'cabinet', 'minigame', 'prop', 'recreation', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center bullseye target face on the bristle dartboard for dart impacts or VFX',
    top_stack: 'Top crown shelf of the cabinet for trophies, bottles, or small props',
    slot_1: 'Lower chalk and spare-dart catch tray beneath the cabinet frame'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_mahogany',
      options: ['classic_mahogany', 'emerald_pub', 'arcade_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.58,
      max: 0.76,
      step: 0.02
    },
    hasBrassLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    embeddedDarts: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 3,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Classic Mahogany Pub',
      values: { colorway: 'classic_mahogany', accentColor: '', cabinetWidth: 0.66, hasBrassLamp: true, embeddedDarts: 3, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Closed Compact Cabinet',
      values: { colorway: 'emerald_pub', accentColor: '', cabinetWidth: 0.58, hasBrassLamp: false, embeddedDarts: 0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Championship Cabinet',
      values: { colorway: 'classic_mahogany', accentColor: '#FF9E2C', cabinetWidth: 0.76, hasBrassLamp: true, embeddedDarts: 3, openAmount: 0.90, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Arcade Night Mode',
      values: { colorway: 'arcade_neon', accentColor: '#00E5FF', cabinetWidth: 0.68, hasBrassLamp: true, embeddedDarts: 2, openAmount: 0.80, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Emerald Practice',
      values: { colorway: 'emerald_pub', accentColor: '#FF3B6B', cabinetWidth: 0.72, hasBrassLamp: false, embeddedDarts: 2, openAmount: 0.55, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_flight_dart_set',
    'pub_wooden_barstool',
    'vintage_neon_beer_sign',
    'wall_mounted_chalk_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_mahogany', 'emerald_pub', 'arcade_neon'], 'classic_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.76, 0.66);
  const hasBrassLamp = options.hasBrassLamp !== undefined ? Boolean(options.hasBrassLamp) : true;
  const embeddedDarts = clampInt(options.embeddedDarts, 0, 3, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasBrassLamp, embeddedDarts, openAmount, nightMode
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
    classic_mahogany: {
      wood: '#7A4326', trim: '#542B17', brass: '#D4A24C', iron: '#3A414A',
      flightA: '#C93B4B', flightB: '#2F6FD6', glow: '#FF9E2C'
    },
    emerald_pub: {
      wood: '#2E5B43', trim: '#1F3E2E', brass: '#DFB15B', iron: '#343B44',
      flightA: '#E2A43B', flightB: '#C93B4B', glow: '#FFB84D'
    },
    arcade_neon: {
      wood: '#333A48', trim: '#232833', brass: '#B8C4D0', iron: '#1E232C',
      flightA: '#FF3B6B', flightB: '#00C4E0', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth;
  const cabH = 0.72;
  const cabD = 0.135;
  const frameW = 0.044;
  const recessD = 0.104;
  const backWallZ = cabD - recessD;
  const innerW = cabW - frameW * 2;
  const innerH = cabH - frameW * 2;
  const rBoard = Math.min(0.222, innerW * 0.455, innerH * 0.455);
  const boardThick = 0.042;
  const boardFrontZ = backWallZ - 0.008 + boardThick;
  const crownH = 0.044;
  const apronH = 0.042;
  const doorW = cabW * 0.5 - 0.004;
  const doorH = cabH - 0.014;
  const doorThick = 0.026;
  const openRad = openAmount * 2.18;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const L = strictLayout({
    cabW, cabH, cabD, frameW, recessD, backWallZ, innerW, innerH,
    rBoard, boardThick, boardFrontZ, crownH, apronH,
    doorW, doorH, doorThick, openRad, smooth,
    hasBrassLamp, embeddedDarts
  });

  const matWood = makeMat('mat_cabinet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cabinet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBristle = makeMat('mat_bristle_rim', 'primary_surface', {
    color: '#252930', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matChalk = makeMat('mat_chalk_white', 'stone_mineral', {
    color: '#F4F1EA', roughness: 0.90, metalness: 0.0
  });
  const matFlightA = makeMat('mat_dart_flight_a', 'cloth_accent', {
    color: pal.flightA, roughness: 0.44, metalness: 0.04
  });
  const matFlightB = makeMat('mat_dart_flight_b', 'cloth_accent', {
    color: pal.flightB, roughness: 0.44, metalness: 0.04
  });
  const matLampGlow = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cabinet_wood) matByName.mat_cabinet_wood.color.set(p.wood);
    if (matByName.mat_cabinet_trim) matByName.mat_cabinet_trim.color.set(p.trim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_dart_flight_a) matByName.mat_dart_flight_a.color.set(p.flightA);
    if (matByName.mat_dart_flight_b) matByName.mat_dart_flight_b.color.set(p.flightB);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.55);
    }
  });

  // 1. Primary Cabinet Body (True Recessed Cavity, Back at z = 0)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameW, L.recessD, 0.011, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('dartboard_cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, 0, L.cabD * 0.5);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052, L.crownH, L.cabD + 0.036, 0.011, {
    segments: 2, smoothness: L.smooth, taper: 1.05
  }));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_molding', crownGeo, matTrim));
  crownMesh.position.set(0, L.cabH * 0.5 + L.crownH * 0.5 - 0.008, L.cabD * 0.5 + 0.012);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044, L.apronH, L.cabD + 0.046, 0.010, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  }));
  const apronMesh = markNamedPart(makeMesh('cabinet_lower_apron', apronGeo, matTrim));
  apronMesh.position.set(0, -L.cabH * 0.5 - L.apronH * 0.5 + 0.008, L.cabD * 0.5 + 0.018);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Localized top interior LED accent bar (ensures clean nightMode glow even without brass lamp)
  const ledBarGeo = makeRoundedBox(L.innerW * 0.58, 0.012, 0.016, 0.004, { segments: 1, smoothness: 2.5 });
  const ledBar = markNamedPart(makeMesh('cabinet_top_led_bar', ledBarGeo, matLampGlow, false));
  ledBar.position.set(0, L.cabH * 0.5 - L.frameW - 0.006, L.cabD - 0.022);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Rear wall-mount french cleat & brass keyhole plates (Back-3/4 visual polish)
  const cleatGeo = makeRoundedBox(L.cabW * 0.72, 0.046, 0.012, 0.004, { segments: 1, smoothness: 2.6 });
  const cleatMesh = makeMesh('cabinet_rear_cleat', cleatGeo, matTrim);
  cleatMesh.position.set(0, L.cabH * 0.28, 0.006);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.056, 0.008, 0.003, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    const plate = makeMesh(`cabinet_mount_plate_${sx > 0 ? 'l' : 'r'}`, keyholeGeo, matBrass);
    plate.position.set(sx * (L.cabW * 0.34), L.cabH * 0.28, 0.004);
    animGroup.add(plate);
  }
  keyholeGeo.dispose();

  // Corner brass brackets & chunky rivets on cabinet exterior
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.042, 0.044, 0.008, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(0.0075, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const br = makeMesh(`cabinet_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matBrass);
      br.position.set(sx * (L.cabW * 0.5 - 0.012), sy * (L.cabH * 0.5 - 0.012), L.cabD - 0.020);
      animGroup.add(br);

      const rv = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cabW * 0.5 + 0.009), sy * (L.cabH * 0.5 - 0.016), L.cabD - 0.020);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 2. Sculpted Bristle Dartboard Disc + 512px Regulation Clockface Decal + Wire Ring
  const rFace = L.rBoard * 0.94;
  const boardGeo = makeLatheProfile([
    [0, -L.boardThick * 0.5],
    [L.rBoard * 0.96, -L.boardThick * 0.5],
    [L.rBoard, -L.boardThick * 0.34],
    [L.rBoard, L.boardThick * 0.36],
    [rFace, L.boardThick * 0.5],
    [0, L.boardThick * 0.5]
  ], 36);
  const boardMesh = markNamedPart(makeMesh('dartboard_disc', boardGeo, matBristle));
  boardMesh.rotation.x = Math.PI * 0.5;
  boardMesh.position.set(0, 0, L.boardFrontZ - L.boardThick * 0.5);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_dartboard_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = w * 0.485;
    const nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

    ctx2d.fillStyle = '#181B20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, R, 0, Math.PI * 2);
    ctx2d.fill();

    const rDoubleOut = R * 0.78;
    const rDoubleIn = R * 0.71;
    const rTrebleOut = R * 0.48;
    const rTrebleIn = R * 0.41;
    const rOuterBull = R * 0.11;
    const rInnerBull = R * 0.05;
    const step = (Math.PI * 2) / 20;

    for (let i = 0; i < 20; i++) {
      const a0 = -Math.PI * 0.5 - step * 0.5 + i * step;
      const a1 = a0 + step;
      const isEven = i % 2 === 0;

      // Single wedge
      ctx2d.fillStyle = isEven ? '#1B1E24' : '#F3E5C8';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      // Double ring
      ctx2d.fillStyle = isEven ? '#C9323B' : '#267A45';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.arc(cx, cy, rDoubleIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();

      // Treble ring
      ctx2d.fillStyle = isEven ? '#C9323B' : '#267A45';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rTrebleOut, a0, a1);
      ctx2d.arc(cx, cy, rTrebleIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Spider wires
    ctx2d.strokeStyle = '#C8CFD8';
    ctx2d.lineWidth = 2.2;
    for (let i = 0; i < 20; i++) {
      const ang = -Math.PI * 0.5 - step * 0.5 + i * step;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rOuterBull, cy + Math.sin(ang) * rOuterBull);
      ctx2d.lineTo(cx + Math.cos(ang) * rDoubleOut, cy + Math.sin(ang) * rDoubleOut);
      ctx2d.stroke();
    }
    for (const rr of [rDoubleOut, rDoubleIn, rTrebleOut, rTrebleIn]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    // Outer & Inner Bullseye
    ctx2d.fillStyle = '#267A45';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuterBull, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = '#C9323B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInnerBull, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    // Outer Number Ring
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const rNum = R * 0.89;
    for (let i = 0; i < 20; i++) {
      const ang = -Math.PI * 0.5 + i * step;
      ctx2d.fillText(String(nums[i]), cx + Math.cos(ang) * rNum, cy + Math.sin(ang) * rNum, 44);
    }
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.04, clipCircle: true });

  const decalDiam = rFace * 2 * 0.91;
  mountSurfaceDecal('dartboard_face_decal', boardMesh, matBoardDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3D Brass Outer Rim Ring & Bullseye Spider Ring
  const outerRingGeo = new THREE.TorusGeometry(L.rBoard * 0.96, 0.0075, 8, 32);
  const outerRing = markNamedPart(makeMesh('dartboard_metal_rim', outerRingGeo, matBrass));
  outerRing.position.set(0, 0, L.boardFrontZ - 0.002);
  animGroup.add(outerRing);
  outerRingGeo.dispose();

  const bullWireGeo = new THREE.TorusGeometry(decalDiam * 0.055, 0.0026, 6, 16);
  const bullWire = makeMesh('dartboard_bull_wire', bullWireGeo, matBrass, false);
  bullWire.position.set(0, 0, L.boardFrontZ + 0.0055);
  animGroup.add(bullWire);
  bullWireGeo.dispose();

  // 3. Twin Hinged Wooden Cabinet Doors + Chalkboard Scoreboards + Handles
  const makeScoreboardDecal = (title, scores) => makeCanvasDecal(`mat_chalk_${title.toLowerCase()}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(title, w * 0.5, 58, w - 44);

    ctx2d.strokeStyle = 'rgba(242,239,230,0.65)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(26, 82);
    ctx2d.lineTo(w - 26, 82);
    ctx2d.stroke();

    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    const labels = ['20', '19', '18', '17', '16', '15', 'BULL'];
    labels.forEach((lbl, idx) => {
      const y = 128 + idx * 52;
      ctx2d.fillStyle = '#DDE5DC';
      ctx2d.fillText(lbl, 34, y, 90);
      ctx2d.fillStyle = '#FFD37A';
      ctx2d.fillText(scores[idx] || '---', 132, y, w - 156);
    });
  }, { width: 256, height: 512, roughness: 0.86, metalness: 0.02 });

  const matScoreL = makeScoreboardDecal('HOME', ['XXX', 'XX', 'X', 'XXX', 'XX', 'X', 'OO']);
  const matScoreR = makeScoreboardDecal('GUEST', ['XX', 'XXX', 'XX', 'X', 'XX', '---', 'O']);

  const doorPanelGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.032, 0.008, 0.006, { upAxis: '+z' });
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.056, 10);
  const knobStemGeo = new THREE.CylinderGeometry(0.006, 0.008, 0.022, 8);
  const knobBallGeo = new THREE.SphereGeometry(0.015, 10, 8);
  const ledgeGeo = makeRoundedBox(L.doorW * 0.76, 0.018, 0.024, 0.004, { segments: 1, smoothness: 2.5 });
  const chalkGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.044, 8);

  const doorConfigs = [
    {
      side: 'l', pivotName: 'door_l_pivot', offsetName: 'door_l_open_offset',
      hingeX: L.cabW * 0.5, panelDirX: -1,
      limits: { y: [0, 135] }, openAngle: L.openRad, scoreMat: matScoreL
    },
    {
      side: 'r', pivotName: 'door_r_pivot', offsetName: 'door_r_open_offset',
      hingeX: -L.cabW * 0.5, panelDirX: 1,
      limits: { y: [-135, 0] }, openAngle: -L.openRad, scoreMat: matScoreR
    }
  ];

  const doorOffsets = [];
  for (const dc of doorConfigs) {
    const doorPivot = markNamedPart(mountPivotAtLocal(dc.pivotName, animGroup, [dc.hingeX, 0, L.cabD], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: dc.limits,
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, dc.offsetName, { rot: [0, dc.openAngle, 0] });
    doorOffsets.push({ side: dc.side, node: doorOffset });

    const centerX = dc.panelDirX * (L.doorW * 0.5);
    const doorMesh = markNamedPart(makeMesh(`cabinet_door_${dc.side}`, doorPanelGeo, matWood));
    doorMesh.position.set(centerX, 0, L.doorThick * 0.5 + 0.002);
    doorOffset.add(doorMesh);

    // Inner scoreboard chalkboard decal on -Z face of door
    mountSurfaceDecal(`door_scoreboard_${dc.side}`, doorMesh, dc.scoreMat, [L.doorW * 0.78, L.doorH * 0.78], {
      face: '-z',
      offsetUV: [0, 0.02],
      surfaceOffset: 0.0045,
      parent: doorOffset
    });

    // Inner chalk ledge + chalk stick
    const ledge = makeMesh(`door_chalk_ledge_${dc.side}`, ledgeGeo, matTrim);
    ledge.position.set(centerX, -L.doorH * 0.42, -0.009);
    doorOffset.add(ledge);

    const chalk = makeMesh(`door_chalk_stick_${dc.side}`, chalkGeo, matChalk, false);
    chalk.rotation.z = Math.PI * 0.5;
    chalk.position.set(centerX + dc.panelDirX * 0.02, -L.doorH * 0.42 + 0.013, -0.012);
    doorOffset.add(chalk);

    // Exterior brass pull handle
    const handleX = dc.panelDirX * (L.doorW - 0.036);
    const stem = makeMesh(`door_knob_stem_${dc.side}`, knobStemGeo, matBrass);
    stem.rotation.x = Math.PI * 0.5;
    stem.position.set(handleX, 0, L.doorThick + 0.011);
    doorOffset.add(stem);

    const ball = makeMesh(`door_knob_${dc.side}`, knobBallGeo, matBrass);
    ball.position.set(handleX, 0, L.doorThick + 0.024);
    doorOffset.add(ball);

    // Twin brass barrel hinges on outer hinge axis
    for (const [hIdx, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
      const hinge = makeMesh(`door_hinge_${dc.side}_${hIdx}`, hingeBarrelGeo, matBrass);
      hinge.position.set(0, hy, 0.004);
      doorOffset.add(hinge);
    }
  }
  doorPanelGeo.dispose();
  hingeBarrelGeo.dispose();
  knobStemGeo.dispose();
  knobBallGeo.dispose();
  ledgeGeo.dispose();
  chalkGeo.dispose();

  // 4. Optional Overhead Brass Gooseneck Lamp (Structure Knob)
  if (L.hasBrassLamp) {
    const lampBaseY = L.cabH * 0.5 + L.crownH - 0.008;
    const lampBaseGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.034, 0.012], [0.022, 0.022], [0, 0.022]
    ], 16);
    const lampBase = markNamedPart(makeMesh('brass_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(0, lampBaseY - 0.004, L.cabD * 0.5 + 0.012);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const armGeo = makeTaperedTube([
      [0, lampBaseY + 0.012, L.cabD * 0.5 + 0.012],
      [0, lampBaseY + 0.095, L.cabD * 0.5 + 0.030],
      [0, lampBaseY + 0.132, L.cabD + 0.120],
      [0, lampBaseY + 0.092, L.cabD + 0.195]
    ], [0.011, 0.0095, 0.0085, 0.009], 16, 10);
    const lampArm = markNamedPart(makeMesh('brass_lamp_arm', armGeo, matBrass));
    animGroup.add(lampArm);
    armGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.048],
      [0.016, 0.048],
      [0.028, 0.032],
      [0.072, -0.012],
      [0.068, -0.016],
      [0.024, 0.026],
      [0, 0.026]
    ], 20);
    const lampShade = markNamedPart(makeMesh('brass_lamp_shade', shadeGeo, matBrass));
    lampShade.position.set(0, lampBaseY + 0.076, L.cabD + 0.195);
    lampShade.rotation.x = -0.38;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.022, 12, 10);
    const lampBulb = markNamedPart(makeMesh('brass_lamp_bulb', bulbGeo, matLampGlow, false));
    lampBulb.position.set(0, lampBaseY + 0.068, L.cabD + 0.190);
    animGroup.add(lampBulb);
    bulbGeo.dispose();
  }

  // 5. Optional Embedded Brass & Flight Darts (Structure Knob, Asymmetric Focal Storytelling)
  if (L.embeddedDarts > 0) {
    const barrelGeo = makeLatheProfile([
      [0, -0.018],
      [0.0018, -0.014],
      [0.0022, 0.0],
      [0.0052, 0.006],
      [0.0056, 0.028],
      [0.0036, 0.038],
      [0.0024, 0.056],
      [0, 0.058]
    ], 12);
    const flightGeo = makeBeveledExtrude([
      [0, 0], [0.016, 0.006], [0.018, 0.024], [0.005, 0.030],
      [-0.005, 0.030], [-0.018, 0.024], [-0.016, 0.006]
    ], 0.0022, 0.0005, { axis: 'z', bevelSegments: 1 });

    const dartSpots = [
      { x: 0.006, y: 0.088, rx: 0.08, ry: -0.05, matF: matFlightA },
      { x: -0.012, y: 0.008, rx: -0.06, ry: 0.09, matF: matFlightB },
      { x: 0.048, y: -0.062, rx: 0.11, ry: 0.07, matF: matFlightA }
    ];

    for (let i = 0; i < L.embeddedDarts; i++) {
      const sp = dartSpots[i];
      const dGrp = markNamedPart(new THREE.Group());
      dGrp.name = `embedded_dart_${i + 1}`;
      dGrp.position.set(sp.x, sp.y, L.boardFrontZ);
      dGrp.rotation.set(sp.rx, sp.ry, 0);

      const barrel = makeMesh(`dart_barrel_${i + 1}`, barrelGeo, matBrass, false);
      barrel.rotation.x = Math.PI * 0.5;
      dGrp.add(barrel);

      const f1 = makeMesh(`dart_flight_a_${i + 1}`, flightGeo, sp.matF, false);
      f1.rotation.x = Math.PI * 0.5;
      f1.position.set(0, 0, 0.042);
      dGrp.add(f1);

      const f2 = makeMesh(`dart_flight_b_${i + 1}`, flightGeo, sp.matF, false);
      f2.rotation.x = Math.PI * 0.5;
      f2.rotation.y = Math.PI * 0.5;
      f2.position.set(0, 0, 0.042);
      dGrp.add(f2);

      animGroup.add(dGrp);
    }
    barrelGeo.dispose();
    flightGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, 0, L.boardFrontZ], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.cabH * 0.5 + L.crownH - 0.008, L.cabD * 0.5 + 0.012], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, -L.cabH * 0.5 - L.apronH * 0.1, L.cabD + 0.022], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([cabMesh, crownMesh, apronMesh, boardMesh], {
    name: 'col_dartboard_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const d of doorOffsets) {
    addAutoCollider(d.node, {
      name: `col_cabinet_door_${d.side}`,
      type: 'box',
      parentNode: d.node,
      layer: 'prop'
    });
  }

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