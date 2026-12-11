// Asset: motel_room_door_numbered | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked retro motel room doorway with numbered brass plaque, hinged door, recessed vestibule, and porch sconce.
// Rig: hinge_mechanism (door_l_pivot) | alignMode: locked | Zeroed Rest Pose

export const meta = {
  id: 'motel_room_door_numbered',
  name: 'Motel Room Door (Numbered)',
  pack: 'modular_building_kit',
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
  affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall', 'customizable_colorway', 'night_lit'],
  sceneTags: ['motel', 'door', 'room', 'numbered', 'modular', 'wall', 'retro', 'architecture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating face',
    snap_right: 'Right 2.0m modular wall mating face',
    wall_mount: 'Exterior wall mount beside the doorway for notices or small props',
    interior_socket: 'Doorway threshold floor slot for small mats or interior props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_teal',
      options: ['retro_teal', 'sunset_coral', 'desert_mustard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    roomNumber: {
      type: 'select',
      group: 'style',
      default: '104',
      options: ['104', '207', '312', '409']
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasPorchLightAndHanger: {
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
      label: 'Room 104 Retro Teal',
      values: { colorway: 'retro_teal', accentColor: '', roomNumber: '104', wallHeight: 3.0, hasPorchLightAndHanger: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Room 207',
      values: { colorway: 'desert_mustard', accentColor: '', roomNumber: '207', wallHeight: 2.6, hasPorchLightAndHanger: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Room 312',
      values: { colorway: 'sunset_coral', accentColor: '', roomNumber: '312', wallHeight: 3.4, hasPorchLightAndHanger: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Lit Room 409',
      values: { colorway: 'retro_teal', accentColor: '#FF9E2C', roomNumber: '409', wallHeight: 3.2, hasPorchLightAndHanger: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bare Coral Room 207',
      values: { colorway: 'sunset_coral', accentColor: '#00E5FF', roomNumber: '207', wallHeight: 3.0, hasPorchLightAndHanger: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'motel_neon_vacancy_sign',
    'motel_ice_machine',
    'motel_exterior_window_module',
    'motel_walkway_railing_2m'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_teal', 'sunset_coral', 'desert_mustard'], 'retro_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const roomNumber = pick(options.roomNumber, ['104', '207', '312', '409'], '104');
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasPorchLightAndHanger = options.hasPorchLightAndHanger !== undefined ? Boolean(options.hasPorchLightAndHanger) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, roomNumber, wallHeight, hasPorchLightAndHanger, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    retro_teal: {
      wall: '#EDE4D3',
      dado: '#9B9285',
      trim: '#F7F1E3',
      door: '#2B8A8A',
      doorAccent: '#1E6666',
      brass: '#D4A24C',
      metal: '#3A414A',
      lamp: '#FF9E2C',
      hanger: '#C93B4B'
    },
    sunset_coral: {
      wall: '#F2E6D8',
      dado: '#8D7D72',
      trim: '#FAF4EA',
      door: '#D45B4E',
      doorAccent: '#A63F35',
      brass: '#D9A74A',
      metal: '#3D3B42',
      lamp: '#FFB347',
      hanger: '#2B8A8A'
    },
    desert_mustard: {
      wall: '#E8DEC8',
      dado: '#8A8070',
      trim: '#F5EFE0',
      door: '#C99632',
      doorAccent: '#9A6F1F',
      brass: '#D4A24C',
      metal: '#383C42',
      lamp: '#FF9E2C',
      hanger: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_teal;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    wallD: 0.30,
    dadoH: 0.54,
    corniceH: 0.20,
    doorW: 1.04,
    doorH: 2.08,
    doorThick: 0.064,
    frameW: 0.075,
    thresholdH: 0.022,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWall = makeMat('mat_motel_wall', 'stone_mineral', {
    color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matDado = makeMat('mat_motel_dado', 'stone_mineral', {
    color: pal.dado, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_motel_trim', 'wood_natural', {
    color: pal.trim, roughness: 0.68, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matDoor = makeMat('mat_motel_door', 'primary_surface', {
    color: pal.door, roughness: 0.48, metalness: 0.04, microKind: 'wood'
  });
  const matDoorInset = makeMat('mat_motel_door_inset', 'secondary_trim', {
    color: pal.doorAccent, roughness: 0.54, metalness: 0.04
  });
  const matBrass = makeMat('mat_motel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMetal = makeMat('mat_motel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_motel_glass', 'glass_clear', {
    color: '#2A3A46', roughness: 0.10, metalness: 0.18
  });
  const matHanger = makeMat('mat_motel_hanger', 'cloth_accent', {
    color: pal.hanger, roughness: 0.62, metalness: 0.02
  });
  const matLampGlow = makeMat('mat_motel_lamp_glow', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.05,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matNumberDecal = makeCanvasDecal('mat_motel_number_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.45)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROOM', w * 0.5, h * 0.24, w - 80);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 124px sans-serif';
    ctx2d.fillText(roomNumber, w * 0.5, h * 0.66, w - 72);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.22 });

  const matRulesDecal = makeCanvasDecal('mat_motel_rules_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(22, 22, w - 44, 42);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRE EXIT PLAN', w * 0.5, 43, w - 64);
    ctx2d.strokeStyle = '#2B8A8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 82, w - 64, 108);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 136, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText(`ROOM ${roomNumber} - CHECKOUT 11AM`, w * 0.5, 222, w - 48);
  }, { width: 256, height: 256, roughness: 0.55, metalness: 0.04 });

  const matHangerDecal = makeCanvasDecal('mat_motel_hanger_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.hanger;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DO NOT', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillText('DISTURB', w * 0.5, h * 0.64, w - 44);
  }, { width: 256, height: 256, roughness: 0.60, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_teal;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_motel_wall) matByName.mat_motel_wall.color.set(p.wall);
    if (matByName.mat_motel_dado) matByName.mat_motel_dado.color.set(p.dado);
    if (matByName.mat_motel_trim) matByName.mat_motel_trim.color.set(p.trim);
    if (matByName.mat_motel_door) matByName.mat_motel_door.color.set(p.door);
    if (matByName.mat_motel_door_inset) matByName.mat_motel_door_inset.color.set(p.doorAccent);
    if (matByName.mat_motel_brass) matByName.mat_motel_brass.color.set(p.brass);
    if (matByName.mat_motel_metal) matByName.mat_motel_metal.color.set(p.metal);
    if (matByName.mat_motel_hanger) matByName.mat_motel_hanger.color.set(p.hanger);
    if (matByName.mat_motel_lamp_glow) {
      setDayEmissive(matByName.mat_motel_lamp_glow, lHex, 0.22);
      setNightEmissive(matByName.mat_motel_lamp_glow, lHex, 1.65);
    }
  });

  // 1. Primary 2.000m Grid-Locked Wall Shell (Flat X mating faces)
  const sidePierW = (L.wallW - L.doorW) * 0.5;
  const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(sidePierW - 0.008, L.dadoH, L.wallD + 0.028, 0.010, 1, L.smooth);
  const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePierW - 0.008, 0.044, L.wallD + 0.046, 0.008, 1, L.smooth));
  const intBaseGeo = makeRoundedBox(sidePierW - 0.008, 0.11, 0.022, 0.006, 1, L.smooth);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
    pier.position.set(cx, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matDado);
    dado.position.set(cx, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
    dadoCap.position.set(cx, L.dadoH + 0.014, 0);
    animGroup.add(dadoCap);

    const intBase = makeMesh(`interior_baseboard_${tag}`, intBaseGeo, matTrim);
    intBase.position.set(cx, 0.055, -L.wallD * 0.5 - 0.018);
    animGroup.add(intBase);
  }
  pierGeo.dispose(); dadoGeo.dispose(); dadoCapGeo.dispose(); intBaseGeo.dispose();

  const headerH = L.wallH - L.corniceH - L.doorH;
  const headerGeo = makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWall));
  headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  }));
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const fasciaStripGeo = makeRoundedBox(L.wallW - 0.008, 0.042, 0.022, 0.006, 1, L.smooth);
  const fasciaStrip = makeMesh('wall_fascia_accent', fasciaStripGeo, matDoor);
  fasciaStrip.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.044);
  animGroup.add(fasciaStrip);
  fasciaStripGeo.dispose();

  // Subtle exterior & interior relief tiles inboard of x = ±0.88m
  const reliefGeo = makeRoundedBox(0.22, 0.09, 0.016, 0.006, 1, L.smooth);
  const reliefCoords = [
    [-0.76, 0.28, L.wallD * 0.5 + 0.016],
    [0.74, 0.38, L.wallD * 0.5 + 0.016],
    [-0.76, 1.38, -L.wallD * 0.5 - 0.006],
    [0.76, 1.62, -L.wallD * 0.5 - 0.006]
  ];
  for (let i = 0; i < reliefCoords.length; i++) {
    const tile = makeMesh(`wall_relief_tile_${i + 1}`, reliefGeo, i < 2 ? matDado : matTrim);
    tile.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
    animGroup.add(tile);
  }
  reliefGeo.dispose();

  // 2. Recessed Door Vestibule, Molded Casing & Aluminum Threshold
  const vestibuleGeo = makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.24, 0.052, 0.20, 0.010);
  const vestibule = markNamedPart(makeMesh('door_vestibule', vestibuleGeo, matTrim));
  vestibule.position.set(0, L.doorH * 0.5, -0.02);
  vestibule.userData.aoOccluder = false;
  animGroup.add(vestibule);
  vestibuleGeo.dispose();

  const jambSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.doorH + 0.04, L.wallD + 0.042, 0.010, 1, L.smooth));
  for (const sgn of [-1, 1]) {
    const jamb = makeMesh(`door_casing_${sgn > 0 ? 'l' : 'r'}`, jambSideGeo, matTrim);
    jamb.position.set(sgn * (L.doorW * 0.5 + L.frameW * 0.42), (L.doorH + 0.04) * 0.5, 0);
    animGroup.add(jamb);
  }
  jambSideGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.frameW * 2.1, 0.095, L.wallD + 0.056, 0.012, 1, L.smooth));
  const lintel = markNamedPart(makeMesh('door_casing_lintel', lintelGeo, matTrim));
  lintel.position.set(0, L.doorH + 0.042, 0);
  animGroup.add(lintel);
  lintelGeo.dispose();

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, L.thresholdH, L.wallD + 0.08, 0.006, 1, 2.8));
  const threshold = markNamedPart(makeMesh('door_threshold_sill', thresholdGeo, matMetal));
  threshold.position.set(0, L.thresholdH * 0.5, 0.015);
  animGroup.add(threshold);
  thresholdGeo.dispose();

  // 3. Articulated Hinged Door Assembly (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.042, 0, L.wallD * 0.5 - 0.040], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const leafW = L.doorW - 0.084;
  const leafH = L.doorH - L.thresholdH - 0.018;
  const leafCenterY = L.thresholdH + 0.008 + leafH * 0.5;

  const doorLeafGeo = makeRoundedBox(leafW, leafH, L.doorThick, 0.010, 2, L.smooth);
  const doorLeaf = markNamedPart(makeMesh('motel_door_leaf', doorLeafGeo, matDoor));
  doorLeaf.position.set(leafW * 0.5, leafCenterY, 0);
  doorOff.add(doorLeaf);
  doorLeafGeo.dispose();

  // Mid-century raised molding panels (both exterior +Z and interior -Z)
  const upperPanelGeo = makeRoundedBox(leafW * 0.70, 0.42, 0.014, 0.006, 1, L.smooth);
  const lowerPanelGeo = makeRoundedBox(leafW * 0.70, 0.62, 0.014, 0.006, 1, L.smooth);
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'ext' : 'int';
    const zFace = sz * (L.doorThick * 0.5 + 0.004);
    const upPanel = makeMesh(`door_panel_upper_${faceTag}`, upperPanelGeo, matDoorInset);
    upPanel.position.set(leafW * 0.5, 1.62, zFace);
    doorOff.add(upPanel);

    const lowPanel = makeMesh(`door_panel_lower_${faceTag}`, lowerPanelGeo, matDoorInset);
    lowPanel.position.set(leafW * 0.5, 0.66, zFace);
    doorOff.add(lowPanel);
  }
  upperPanelGeo.dispose(); lowerPanelGeo.dispose();

  // Exterior brass kickplate
  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.04, 0.22, 0.012, 0.004, 1, 2.8));
  const kickPlate = markNamedPart(makeMesh('door_brass_kickplate', kickGeo, matBrass));
  kickPlate.position.set(leafW * 0.5, L.thresholdH + 0.125, L.doorThick * 0.5 + 0.005);
  doorOff.add(kickPlate);
  kickGeo.dispose();

  // 3 Brass Butt Hinges along left edge
  const rHinge = 0.011;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.095, 8);
  for (const [hi, hy] of [[1, 0.34], [2, 1.06], [3, 1.78]]) {
    const hinge = makeMesh(`door_butt_hinge_${hi}`, hingeGeo, matBrass);
    hinge.position.set(-0.004, hy, L.doorThick * 0.5 + 0.004);
    doorOff.add(hinge);
  }
  hingeGeo.dispose();

  // Hero Numbered Brass Room Plaque + 512px Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.145, 0.072], [0.145, 0.072], [0.165, 0], [0.145, -0.072], [-0.145, -0.072], [-0.165, 0]],
    0.018, 0.005, { axis: 'z', cornerRadius: 0.012, bevelSegments: 1 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('door_number_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(leafW * 0.5, 1.62, L.doorThick * 0.5 + 0.016);
  doorOff.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('door_number_decal', plaqueMesh, matNumberDecal, [0.24, 0.115], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: doorOff
  });

  // Peephole Viewer (Exterior & Interior)
  const rPeephole = 0.022;
  const peepBezelGeo = makeLatheProfile([
    [0, 0], [rPeephole, 0], [rPeephole, 0.008], [rPeephole * 0.68, 0.016], [0, 0.016]
  ], 12);
  const peepLensGeo = new THREE.SphereGeometry(rPeephole * 0.54, 10, 8);
  for (const sz of [-1, 1]) {
    const pTag = sz > 0 ? 'ext' : 'int';
    const bezel = makeMesh(`door_peephole_${pTag}`, peepBezelGeo, matBrass);
    bezel.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    bezel.position.set(leafW * 0.5, 1.38, sz * (L.doorThick * 0.5 + 0.002));
    doorOff.add(bezel);

    const lens = makeMesh(`door_peephole_lens_${pTag}`, peepLensGeo, matGlass, false);
    lens.position.set(leafW * 0.5, 1.38, sz * (L.doorThick * 0.5 + 0.013));
    doorOff.add(lens);
  }
  peepBezelGeo.dispose(); peepLensGeo.dispose();

  // Handle, Escutcheon & Deadbolt Assembly (Exterior + Interior)
  const handleX = leafW * 0.86;
  const handleY = 1.00;
  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.24, 0.014, 0.008, 1, 2.6));
  const rKnob = 0.032;
  const knobGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.016, 0.018], [0.014, 0.036], [rKnob, 0.048],
    [rKnob, 0.068], [rKnob * 0.72, 0.080], [0, 0.082]
  ], 12);
  const deadboltGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.026, 0.014], [0.020, 0.020], [0, 0.020]
  ], 10);

  for (const sz of [-1, 1]) {
    const hTag = sz > 0 ? 'ext' : 'int';
    const esc = markNamedPart(makeMesh(`door_escutcheon_${hTag}`, escGeo, matBrass));
    esc.position.set(handleX, handleY + 0.03, sz * (L.doorThick * 0.5 + 0.005));
    doorOff.add(esc);

    const knob = markNamedPart(makeMesh(`door_knob_${hTag}`, knobGeo, matBrass));
    knob.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    knob.position.set(handleX, handleY, sz * (L.doorThick * 0.5 + 0.008));
    doorOff.add(knob);

    const bolt = makeMesh(`door_deadbolt_${hTag}`, deadboltGeo, matBrass);
    bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    bolt.position.set(handleX, handleY + 0.115, sz * (L.doorThick * 0.5 + 0.008));
    doorOff.add(bolt);
  }
  escGeo.dispose(); knobGeo.dispose(); deadboltGeo.dispose();

  // Interior security swing-latch & framed fire-exit card (back_34 detail)
  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.016, 0.004, 1, 2.6));
  const latchBar = makeMesh('door_interior_security_latch', latchBarGeo, matBrass);
  latchBar.position.set(handleX - 0.02, 1.32, -L.doorThick * 0.5 - 0.010);
  doorOff.add(latchBar);
  latchBarGeo.dispose();

  const rulesCardGeo = makeRoundedBox(0.24, 0.24, 0.012, 0.004, 1, 2.6);
  const rulesCard = makeMesh('door_interior_rules_card', rulesCardGeo, matMetal);
  rulesCard.position.set(leafW * 0.5, 1.62, -L.doorThick * 0.5 - 0.014);
  doorOff.add(rulesCard);
  rulesCardGeo.dispose();

  mountSurfaceDecal('door_rules_decal', rulesCard, matRulesDecal, [0.21, 0.21], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: doorOff
  });

  // 4. Structure-Toggled Accessories: Retro Porch Sconce + Key Drop + Do Not Disturb Hanger
  if (hasPorchLightAndHanger) {
    const sconceX = 0.74;
    const sconceY = 1.90;
    const wallFrontZ = L.wallD * 0.5;

    const backplateGeo = makeLatheProfile([
      [0, 0], [0.068, 0], [0.068, 0.016], [0.054, 0.028], [0, 0.028]
    ], 12);
    const backplate = markNamedPart(makeMesh('porch_sconce_base', backplateGeo, matMetal));
    backplate.rotation.x = Math.PI * 0.5;
    backplate.position.set(sconceX, sconceY, wallFrontZ - 0.004);
    animGroup.add(backplate);
    backplateGeo.dispose();

    const armGeo = makeTaperedTube(
      [[sconceX, sconceY, wallFrontZ + 0.012], [sconceX, sconceY + 0.055, wallFrontZ + 0.085], [sconceX, sconceY + 0.045, wallFrontZ + 0.165]],
      [0.013, 0.011, 0.010], 10, 8
    );
    const armMesh = makeMesh('porch_sconce_arm', armGeo, matMetal);
    animGroup.add(armMesh);
    armGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.095], [0.036, 0.095], [0.052, 0.072], [0.118, 0.012],
      [0.124, 0], [0.110, 0], [0.046, 0.062], [0, 0.066]
    ], 14);
    const shadeMesh = markNamedPart(makeMesh('porch_sconce_shade', shadeGeo, matDoor));
    shadeMesh.position.set(sconceX, sconceY - 0.048, wallFrontZ + 0.165);
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const rBulb = 0.046;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);
    const bulbMesh = markNamedPart(makeMesh('porch_sconce_bulb', bulbGeo, matLampGlow, false));
    bulbMesh.position.set(sconceX, sconceY - 0.052, wallFrontZ + 0.165);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Small brass card-key / notice box below sconce
    const keyBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.19, 0.052, 0.008, 1, 2.6));
    const keyBox = makeMesh('motel_key_card_box', keyBoxGeo, matMetal);
    keyBox.position.set(sconceX, 1.32, wallFrontZ + 0.022);
    animGroup.add(keyBox);
    keyBoxGeo.dispose();

    const slotBarGeo = makeRoundedBox(0.086, 0.016, 0.012, 0.003, 1, 2.6);
    const slotBar = makeMesh('motel_key_card_slot', slotBarGeo, matBrass);
    slotBar.position.set(sconceX, 1.375, wallFrontZ + 0.048);
    animGroup.add(slotBar);
    slotBarGeo.dispose();

    // "DO NOT DISTURB" Hanger on exterior doorknob
    const hangerGeo = makeBeveledExtrude(
      [[-0.048, 0.01], [0.048, 0.01], [0.054, -0.175], [-0.054, -0.175]],
      0.008, 0.002, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }
    );
    const hangerMesh = markNamedPart(makeMesh('door_hanger_tag', hangerGeo, matHanger));
    hangerMesh.position.set(handleX, handleY - 0.018, L.doorThick * 0.5 + 0.036);
    hangerMesh.rotation.z = -0.05;
    doorOff.add(hangerMesh);
    hangerGeo.dispose();

    mountSurfaceDecal('door_hanger_decal', hangerMesh, matHangerDecal, [0.090, 0.135], {
      face: '+z',
      offsetUV: [0, -0.025],
      surfaceOffset: 0.0045,
      parent: doorOff
    });
  }

  // 5. Modular Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [-0.74, 1.56, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
  addSocket('interior_socket', animGroup, [0, L.thresholdH, -0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_motel_wall_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorOff, {
    name: 'col_motel_door_leaf',
    type: 'box',
    parentNode: doorOff,
    layer: 'mechanism'
  });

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