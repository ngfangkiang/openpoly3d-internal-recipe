// Asset: fabric_pin_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted woven fabric pin board with chamfered frame, recessed pinning bed, rear French cleat & bumpers, top LED gallery light bar, optional aluminum pin tray with cup/markers, and curated asymmetric pinned notes & yarn connectors.

export const meta = {
  id: 'fabric_pin_board',
  name: 'Fabric Pin Board',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'notice_display', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['pinboard', 'bulletin_board', 'fabric', 'office', 'wall_mount', 'workspace', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Upper-left fabric surface anchor for custom pinned notes or badges',
    slot_2: 'Upper-right fabric surface anchor for photos, passes, or small wall props',
    top_stack: 'Top frame rail center for lightweight desk collectibles or signage clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_oak',
      options: ['sage_oak', 'slate_aluminum', 'terracotta_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.75,
      max: 1.50,
      step: 0.05
    },
    hasPinTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPinnedNotes: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Sage Oak Studio Board',
      values: { colorway: 'sage_oak', accentColor: '', boardWidth: 1.10, hasPinTray: true, hasPinnedNotes: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Board',
      values: { colorway: 'slate_aluminum', accentColor: '', boardWidth: 0.75, hasPinTray: false, hasPinnedNotes: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Project Wall',
      values: { colorway: 'terracotta_walnut', accentColor: '', boardWidth: 1.50, hasPinTray: true, hasPinnedNotes: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Studio Pinboard',
      values: { colorway: 'slate_aluminum', accentColor: '#00E5FF', boardWidth: 1.15, hasPinTray: true, hasPinnedNotes: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Trayless Clean Gallery',
      values: { colorway: 'terracotta_walnut', accentColor: '#FF9E2C', boardWidth: 1.25, hasPinTray: false, hasPinnedNotes: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'magnetic_glass_whiteboard',
    'acoustic_felt_wall_panel',
    'desktop_sticky_note_caddy',
    'articulated_desk_task_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_oak', 'slate_aluminum', 'terracotta_walnut'], 'sage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.75, 1.50, 1.10);
  const hasPinTray = options.hasPinTray !== undefined ? Boolean(options.hasPinTray) : true;
  const hasPinnedNotes = options.hasPinnedNotes !== undefined ? Boolean(options.hasPinnedNotes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasPinTray, hasPinnedNotes, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sage_oak: {
      frame: '#9C6B3F', fabric: '#6D8B74', backing: '#5A4A3A',
      metal: '#D4A24C', darkMetal: '#3A414A', accent: '#E05A47',
      noteA: '#FFF4B8', noteB: '#B8E4E0', glow: '#FFF0C2'
    },
    slate_aluminum: {
      frame: '#5A6370', fabric: '#465466', backing: '#323842',
      metal: '#B8C4D0', darkMetal: '#2B3038', accent: '#2F6FD6',
      noteA: '#F7E99B', noteB: '#F4C1B8', glow: '#D8F5FF'
    },
    terracotta_walnut: {
      frame: '#6E4726', fabric: '#B5634E', backing: '#47362A',
      metal: '#D8A852', darkMetal: '#383432', accent: '#3B8C5A',
      noteA: '#FFF3CC', noteB: '#C7DCF2', glow: '#FFD99E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_oak;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = clamp(boardWidth * 0.68, 0.56, 0.96, 0.74) * S;
  const frameD = 0.044 * S;
  const frameBorder = 0.044 * S;
  const recessD = 0.018 * S;
  const standoffZ = 0.012 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const frameCenterZ = standoffZ + frameD * 0.5;
  const fabricDepth = 0.014 * S;
  const fabricCenterZ = standoffZ + frameD - recessD + fabricDepth * 0.5 - 0.002 * S;
  const fabricFrontZ = fabricCenterZ + fabricDepth * 0.5;
  const trayW = Math.min(boardW * 0.74, 0.88 * S);
  const trayH = 0.024 * S;
  const trayD = 0.066 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, boardW, boardH, frameD, frameBorder, recessD, standoffZ,
    innerW, innerH, frameCenterZ, fabricDepth, fabricCenterZ, fabricFrontZ,
    trayW, trayH, trayD, smooth, hasPinTray, hasPinnedNotes
  });

  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.70, metalness: 0.03
  });
  const matFabric = makeMat('mat_board_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65
  });
  const matBacking = makeMat('mat_board_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.84, metalness: 0.02
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_board_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#2B2E34', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_pin_paper', 'primary_surface', {
    color: '#FAF6EE', roughness: 0.82, metalness: 0.0
  });
  const matNoteA = makeMat('mat_sticky_a', 'primary_surface', {
    color: pal.noteA, roughness: 0.80, metalness: 0.0
  });
  const matNoteB = makeMat('mat_sticky_b', 'primary_surface', {
    color: pal.noteB, roughness: 0.80, metalness: 0.0
  });
  const matPinAccent = makeMat('mat_pin_accent', 'primary_surface', {
    color: accentHex, roughness: 0.18, metalness: 0.06
  });
  const matPinBlue = makeMat('mat_pin_blue', 'primary_surface', {
    color: '#2F6FD6', roughness: 0.18, metalness: 0.06
  });
  const matPinGreen = makeMat('mat_pin_green', 'primary_surface', {
    color: '#3B8C5A', roughness: 0.18, metalness: 0.06
  });
  const matPinAmber = makeMat('mat_pin_amber', 'primary_surface', {
    color: '#E69F2C', roughness: 0.18, metalness: 0.06
  });
  const matGlow = makeMat('mat_board_light_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_fabric) matByName.mat_board_fabric.color.set(p.fabric);
    if (matByName.mat_board_backing) matByName.mat_board_backing.color.set(p.backing);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_dark_metal) matByName.mat_board_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sticky_a) matByName.mat_sticky_a.color.set(p.noteA);
    if (matByName.mat_sticky_b) matByName.mat_sticky_b.color.set(p.noteB);
    if (matByName.mat_pin_accent) matByName.mat_pin_accent.color.set(aHex);
    if (matByName.mat_board_light_glow) {
      matByName.mat_board_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_light_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_board_light_glow, gHex, 1.50);
    }
  });

  // Primary outer frame with recessed +Z pinning bay
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessD, 0.009 * S, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, 0, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Padded woven fabric pinning surface seated inside the frame recess
  const fabricGeo = makeRoundedBox(
    L.innerW - 0.004 * S, L.innerH - 0.004 * S, L.fabricDepth, 0.005 * S, 2, L.smooth
  );
  const fabricMesh = markNamedPart(makeMesh('fabric_surface', fabricGeo, matFabric));
  fabricMesh.position.set(0, 0, L.fabricCenterZ);
  animGroup.add(fabricMesh);
  fabricGeo.dispose();

  // Corner miter splines & chunky brass/metal corner rivets on front frame
  const miterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const cornerX = L.boardW * 0.5 - L.frameBorder * 0.5;
  const cornerY = L.boardH * 0.5 - L.frameBorder * 0.5;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const miter = makeMesh(`frame_miter_${tag}`, miterGeo, matMetal);
      miter.position.set(sx * cornerX, sy * cornerY, L.standoffZ + L.frameD + 0.001 * S);
      miter.rotation.z = sx * sy > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
      animGroup.add(miter);

      const rivet = makeMesh(`frame_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * cornerX, sy * cornerY, L.standoffZ + L.frameD + 0.004 * S);
      animGroup.add(rivet);
    }
  }
  miterGeo.dispose();
  rivetGeo.dispose();

  // Rear (-Z) architectural backing, French cleats, corner brackets, rubber wall bumpers & spec label
  const rearPanelGeo = makeRoundedBox(L.innerW + 0.02 * S, L.innerH + 0.02 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const rearPanel = markNamedPart(makeMesh('rear_backing_panel', rearPanelGeo, matBacking));
  rearPanel.position.set(0, 0, L.standoffZ + 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.58, 0.036 * S, L.standoffZ + 0.006 * S, 0.004 * S, 1, 2.5));
  for (const [cTag, cy] of [['upper', L.boardH * 0.28], ['lower', -L.boardH * 0.28]]) {
    const cleat = markNamedPart(makeMesh(`rear_cleat_${cTag}`, cleatGeo, matDarkMetal));
    cleat.position.set(0, cy, (L.standoffZ + 0.006 * S) * 0.5);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, L.standoffZ + 0.004 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`rear_keyhole_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    bracket.position.set(sx * (L.boardW * 0.36), L.boardH * 0.34, (L.standoffZ + 0.004 * S) * 0.5);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  const rBumper = 0.016 * S;
  const bumperGeo = makeLatheProfile([[0, 0], [rBumper, 0], [rBumper, L.standoffZ + 0.004 * S], [0, L.standoffZ + 0.004 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const bumper = makeMesh(`rear_bumper_${tag}`, bumperGeo, matRubber);
      bumper.rotation.x = Math.PI * 0.5;
      bumper.position.set(sx * (L.boardW * 0.5 - 0.055 * S), sy * (L.boardH * 0.5 - 0.055 * S), 0);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFECE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STUDIO ACOUSTIC PINBOARD', 20, 38, w - 40);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillStyle = '#525964';
    ctx2d.fillText('SERIES PB-100  |  WALL MOUNT', 20, 66, w - 40);
    ctx2d.fillText('MAX LOAD: 4.5 KG', 20, 92, w - 40);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02 });
  mountSurfaceDecal('rear_spec_label', rearPanel, matRearDecal, [0.22 * S, 0.10 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top-mounted gallery LED picture light bar (illuminates in nightMode)
  const lightBarW = Math.min(L.boardW * 0.52, 0.62 * S);
  const lightBarY = L.boardH * 0.5 + 0.044 * S;
  const lightBarZ = L.fabricFrontZ + 0.095 * S;
  const armSpanX = lightBarW * 0.34;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * armSpanX, L.boardH * 0.5 - 0.012 * S, L.frameCenterZ],
      [sx * armSpanX, L.boardH * 0.5 + 0.042 * S, L.frameCenterZ + 0.016 * S],
      [sx * armSpanX, lightBarY + 0.008 * S, lightBarZ - 0.028 * S],
      [sx * armSpanX, lightBarY, lightBarZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.009 * S, 0.008 * S, 0.0075 * S, 0.0075 * S], 12, 8);
    const armMesh = makeMesh(`light_arm_${tag}`, armGeo, matMetal);
    animGroup.add(armMesh);
    armGeo.dispose();
  }
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lightBarW, 0.024 * S, 0.032 * S, 0.008 * S, 2, 2.4));
  const hoodMesh = markNamedPart(makeMesh('light_bar_hood', hoodGeo, matDarkMetal));
  hoodMesh.position.set(0, lightBarY, lightBarZ);
  hoodMesh.rotation.x = 0.28;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const capGeo = makeRoundedBox(0.014 * S, 0.026 * S, 0.034 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`light_bar_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matMetal);
    cap.position.set(sx * (lightBarW * 0.5 + 0.002 * S), lightBarY, lightBarZ);
    cap.rotation.x = 0.28;
    animGroup.add(cap);
  }
  capGeo.dispose();

  const emitterGeo = makeRoundedBox(lightBarW - 0.028 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const emitterMesh = markNamedPart(makeMesh('light_bar_emitter', emitterGeo, matGlow, false));
  emitterMesh.position.set(0, lightBarY - 0.011 * S, lightBarZ - 0.004 * S);
  emitterMesh.rotation.x = 0.28;
  animGroup.add(emitterMesh);
  emitterGeo.dispose();

  // Optional lower pin & marker tray with pushpin cup and markers
  if (hasPinTray) {
    const trayY = -L.boardH * 0.5 - L.trayH * 0.35;
    const trayZ = L.standoffZ + L.frameD + L.trayD * 0.5 - 0.012 * S;
    const trayGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.008 * S, 0.013 * S, 0.004 * S, { upAxis: '+y' })
    );
    const trayMesh = markNamedPart(makeMesh('pin_tray_ledge', trayGeo, matDarkMetal));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayCapGeo = makeRoundedBox(0.012 * S, L.trayH + 0.004 * S, L.trayD + 0.004 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tCap = makeMesh(`tray_endcap_${sx > 0 ? 'l' : 'r'}`, trayCapGeo, matMetal);
      tCap.position.set(sx * (L.trayW * 0.5 + 0.002 * S), trayY, trayZ);
      animGroup.add(tCap);
    }
    trayCapGeo.dispose();

    const trayFloorY = trayY + L.trayH * 0.5 - 0.013 * S;
    const rCup = 0.022 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCup * 0.86, 0], [rCup, 0.036 * S], [rCup * 0.84, 0.036 * S], [rCup * 0.74, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const cupX = L.trayW * 0.32;
    const cupMesh = markNamedPart(makeMesh('tray_pin_cup', cupGeo, matMetal));
    cupMesh.position.set(cupX, trayFloorY - 0.002 * S, trayZ + 0.004 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const rSpare = 0.0075 * S;
    const spareGeo = new THREE.SphereGeometry(rSpare, 8, 6);
    const spareMats = [matPinAccent, matPinBlue, matPinAmber];
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + 0.3;
      const spare = makeMesh(`tray_spare_pin_${i + 1}`, spareGeo, spareMats[i]);
      spare.position.set(
        cupX + Math.cos(ang) * 0.008 * S,
        trayFloorY + 0.026 * S + (i % 2) * 0.004 * S,
        trayZ + 0.004 * S + Math.sin(ang) * 0.008 * S
      );
      animGroup.add(spare);
    }
    spareGeo.dispose();

    const rMarker = 0.0085 * S;
    const markerBodyGeo = makeLatheProfile([
      [0, 0], [rMarker, 0], [rMarker, 0.11 * S], [rMarker * 0.72, 0.125 * S], [0, 0.125 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
      [0, 0], [rMarker * 1.06, 0], [rMarker * 1.06, 0.034 * S], [0, 0.034 * S]
    ], 10);
    for (const [mIdx, mx, mz, mMat] of [
      [1, -L.trayW * 0.26, trayZ - 0.006 * S, matPinAccent],
      [2, -L.trayW * 0.14, trayZ + 0.012 * S, matPinBlue]
    ]) {
      const mGrp = makeGroup(`tray_marker_grp_${mIdx}`);
      mGrp.position.set(mx, trayFloorY + rMarker - 0.001 * S, mz);
      mGrp.rotation.set(0, (rand() - 0.5) * 0.12, -Math.PI * 0.5);
      const mBody = makeMesh(`tray_marker_body_${mIdx}`, markerBodyGeo, matPaper);
      const mCap = makeMesh(`tray_marker_cap_${mIdx}`, markerCapGeo, mMat);
      mCap.position.set(0, 0.095 * S, 0);
      mGrp.add(mBody, mCap);
      animGroup.add(mGrp);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();
  }

  // Optional curated pinned notes, concept card, sticky notes, chunky pushpins & yarn connector
  if (hasPinnedNotes) {
    const rPinHead = 0.0115 * S;
    const rPinNeck = 0.0052 * S;
    const pinHeadGeo = makeLatheProfile([
      [0, 0], [rPinNeck, 0], [rPinNeck, 0.008 * S],
      [rPinHead * 0.92, 0.011 * S], [rPinHead, 0.018 * S],
      [rPinHead * 0.72, 0.024 * S], [0, 0.025 * S]
    ], 10);
    const addPushpin = (name, x, y, zBase, mat) => {
      const pin = makeMesh(name, pinHeadGeo, mat);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(x, y, zBase - 0.003 * S);
      animGroup.add(pin);
      return [x, y, zBase + 0.012 * S];
    };

    const noteW1 = Math.min(L.innerW * 0.30, 0.29 * S);
    const noteH1 = Math.min(L.innerH * 0.48, 0.31 * S);
    const n1X = -L.innerW * 0.26;
    const n1Y = L.innerH * 0.14;
    const card1Grp = makeGroup('note_schedule_grp');
    card1Grp.position.set(n1X, n1Y, L.fabricFrontZ + 0.003 * S);
    card1Grp.rotation.z = 0.042;
    const card1Geo = makeRoundedBox(noteW1, noteH1, 0.005 * S, 0.002 * S, 1, 2.5);
    const card1Mesh = markNamedPart(makeMesh('note_schedule_card', card1Geo, matPaper));
    card1Grp.add(card1Mesh);
    animGroup.add(card1Grp);
    card1Geo.dispose();

    const matSchedDecal = makeCanvasDecal('mat_note_schedule_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF6EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(16, 18, w - 32, 34);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('SPRINT BOARD', 26, 42, w - 52);
      const colors = ['#E05A47', '#3B8C5A', '#E69F2C', '#2F6FD6'];
      for (let r = 0; r < 4; r++) {
        const ry = 74 + r * 42;
        ctx2d.fillStyle = colors[r];
        ctx2d.fillRect(20, ry, 18, 18);
        ctx2d.fillStyle = '#3A414A';
        ctx2d.fillRect(48, ry + 3, w - 76 - (r % 2) * 32, 6);
        ctx2d.fillStyle = '#9BA4B0';
        ctx2d.fillRect(48, ry + 13, w - 104, 4);
      }
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('note_schedule_decal', card1Mesh, matSchedDecal, [noteW1 * 0.94, noteH1 * 0.94], {
      face: '+z', surfaceOffset: 0.0042 * S, parent: card1Grp
    });
    const pin1Pos = addPushpin('pushpin_schedule', n1X - 0.005 * S, n1Y + noteH1 * 0.42, L.fabricFrontZ + 0.006 * S, matPinAccent);

    // Upper-Right Polaroid / Concept Card
    const photoW = Math.min(L.innerW * 0.24, 0.23 * S);
    const photoH = Math.min(L.innerH * 0.42, 0.26 * S);
    const pX = L.innerW * 0.24;
    const pY = L.innerH * 0.16;
    const photoGrp = makeGroup('note_photo_grp');
    photoGrp.position.set(pX, pY, L.fabricFrontZ + 0.003 * S);
    photoGrp.rotation.z = -0.062;
    const photoGeo = makeRoundedBox(photoW, photoH, 0.005 * S, 0.002 * S, 1, 2.5);
    const photoMesh = markNamedPart(makeMesh('note_photo_card', photoGeo, matPaper));
    photoGrp.add(photoMesh);
    animGroup.add(photoGrp);
    photoGeo.dispose();

    const matPhotoDecal = makeCanvasDecal('mat_note_photo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#8FD3F4';
      ctx2d.fillRect(18, 18, w - 36, h - 68);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.72, h * 0.26, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.moveTo(18, h - 50);
      ctx2d.lineTo(w * 0.42, h * 0.38);
      ctx2d.lineTo(w * 0.74, h - 50);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#2E6F40';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.48, h - 50);
      ctx2d.lineTo(w * 0.76, h * 0.46);
      ctx2d.lineTo(w - 18, h - 50);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#525964';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('CONCEPT REF 04', 24, h - 20, w - 48);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.04 });
    mountSurfaceDecal('note_photo_decal', photoMesh, matPhotoDecal, [photoW * 0.94, photoH * 0.94], {
      face: '+z', surfaceOffset: 0.0042 * S, parent: photoGrp
    });
    const pin2Pos = addPushpin('pushpin_photo', pX + 0.006 * S, pY + photoH * 0.42, L.fabricFrontZ + 0.006 * S, matPinBlue);

    // Lower-Left Overlapping Sticky Note A (stepped cleanly in +Z)
    const stSize = Math.min(L.innerW * 0.16, 0.15 * S);
    const s1X = -L.innerW * 0.16;
    const s1Y = -L.innerH * 0.22;
    const s1Grp = makeGroup('note_sticky_a_grp');
    s1Grp.position.set(s1X, s1Y, L.fabricFrontZ + 0.009 * S);
    s1Grp.rotation.z = -0.075;
    const stickyGeo = makeRoundedBox(stSize, stSize, 0.004 * S, 0.002 * S, 1, 2.5);
    const s1Mesh = markNamedPart(makeMesh('note_sticky_a', stickyGeo, matNoteA));
    s1Grp.add(s1Mesh);
    animGroup.add(s1Grp);

    const matStickyDecal = makeCanvasDecal('mat_sticky_lines_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#5A4A3A';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('TODO:', 14, 30, w - 28);
      for (let i = 0; i < 3; i++) {
        ctx2d.fillRect(14, 48 + i * 22, w - 28 - (i % 2) * 20, 6);
      }
    }, { width: 128, height: 128, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('note_sticky_a_decal', s1Mesh, matStickyDecal, [stSize * 0.88, stSize * 0.88], {
      face: '+z', surfaceOffset: 0.0042 * S, parent: s1Grp
    });
    addPushpin('pushpin_sticky_a', s1X + 0.004 * S, s1Y + stSize * 0.36, L.fabricFrontZ + 0.011 * S, matPinGreen);

    // Center-Right Sticky Note B
    const s2X = L.innerW * 0.04;
    const s2Y = -L.innerH * 0.14;
    const s2Grp = makeGroup('note_sticky_b_grp');
    s2Grp.position.set(s2X, s2Y, L.fabricFrontZ + 0.003 * S);
    s2Grp.rotation.z = 0.085;
    const s2Mesh = markNamedPart(makeMesh('note_sticky_b', stickyGeo, matNoteB));
    s2Grp.add(s2Mesh);
    animGroup.add(s2Grp);
    stickyGeo.dispose();
    const pin4Pos = addPushpin('pushpin_sticky_b', s2X - 0.004 * S, s2Y + stSize * 0.36, L.fabricFrontZ + 0.006 * S, matPinAmber);

    // Lower-Right Wide Memo Strip
    const memoW = Math.min(L.innerW * 0.25, 0.24 * S);
    const memoH = Math.min(L.innerH * 0.18, 0.11 * S);
    const mX = L.innerW * 0.26;
    const mY = -L.innerH * 0.26;
    const memoGrp = makeGroup('note_memo_grp');
    memoGrp.position.set(mX, mY, L.fabricFrontZ + 0.003 * S);
    memoGrp.rotation.z = -0.028;
    const memoGeo = makeRoundedBox(memoW, memoH, 0.004 * S, 0.002 * S, 1, 2.5);
    const memoMesh = makeMesh('note_memo_strip', memoGeo, matPaper);
    memoGrp.add(memoMesh);
    animGroup.add(memoGrp);
    memoGeo.dispose();
    addPushpin('pushpin_memo_l', mX - memoW * 0.36, mY + memoH * 0.28, L.fabricFrontZ + 0.006 * S, matPinAccent);
    addPushpin('pushpin_memo_r', mX + memoW * 0.36, mY + memoH * 0.24, L.fabricFrontZ + 0.006 * S, matPinAccent);

    // Tactile red/accent yarn connecting upper pins & sticky note
    const midYarnX = (pin1Pos[0] + pin2Pos[0]) * 0.5;
    const midYarnY = (pin1Pos[1] + pin2Pos[1]) * 0.5 - 0.048 * S;
    const yarnPtsA = [
      pin1Pos,
      [midYarnX, midYarnY, L.fabricFrontZ + 0.019 * S],
      pin2Pos
    ];
    const yarnGeoA = makeTaperedTube(yarnPtsA, 0.0026 * S, 14, 6);
    const yarnMeshA = markNamedPart(makeMesh('pin_yarn_connector_a', yarnGeoA, matPinAccent));
    animGroup.add(yarnMeshA);
    yarnGeoA.dispose();

    const yarnPtsB = [
      pin2Pos,
      [(pin2Pos[0] + pin4Pos[0]) * 0.5 + 0.015 * S, (pin2Pos[1] + pin4Pos[1]) * 0.5 - 0.025 * S, L.fabricFrontZ + 0.018 * S],
      pin4Pos
    ];
    const yarnGeoB = makeTaperedTube(yarnPtsB, 0.0024 * S, 12, 6);
    const yarnMeshB = makeMesh('pin_yarn_connector_b', yarnGeoB, matPinAccent);
    animGroup.add(yarnMeshB);
    yarnGeoB.dispose();

    pinHeadGeo.dispose();
  }

  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.innerH * 0.15, L.fabricFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.innerH * 0.15, L.fabricFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.boardH * 0.5, L.frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_pinboard_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}