// Asset: dry_erase_wall_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'dry_erase_wall_board',
  name: 'Dry Erase Wall Board',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'office_presentation', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['whiteboard', 'dry_erase', 'office', 'classroom', 'wall_board', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    tray_slot_1: 'Left marker tray resting slot for small office tools or extra markers',
    tray_slot_2: 'Right marker tray resting slot for erasers, spray bottles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_studio',
      options: ['silver_studio', 'warm_oak', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.00,
      max: 2.00,
      step: 0.10
    },
    hasMarkerSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopLightBar: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Silver Wall Board',
      values: { colorway: 'silver_studio', accentColor: '', boardWidth: 1.50, hasMarkerSet: true, hasTopLightBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Huddle Board',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 1.00, hasMarkerSet: false, hasTopLightBar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Executive Conference Board',
      values: { colorway: 'obsidian_pro', accentColor: '', boardWidth: 2.00, hasMarkerSet: true, hasTopLightBar: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Sprint Board',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', boardWidth: 1.60, hasMarkerSet: true, hasTopLightBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Warm Oak Minimal Board',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', boardWidth: 1.40, hasMarkerSet: true, hasTopLightBar: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_ergonomic_chair',
    'standing_studio_desk',
    'rolling_file_pedestal',
    'conference_speaker_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_studio', 'warm_oak', 'obsidian_pro'], 'silver_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.00, 2.00, 1.50);
  const hasMarkerSet = options.hasMarkerSet !== undefined ? Boolean(options.hasMarkerSet) : true;
  const hasTopLightBar = options.hasTopLightBar !== undefined ? Boolean(options.hasTopLightBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasMarkerSet, hasTopLightBar, nightMode, scale: scaleVal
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
    silver_studio: {
      frame: '#C2CCD6',
      trim: '#434C59',
      rubber: '#2F353F',
      surface: '#F6F9FC',
      backPlate: '#6E7885',
      tray: '#B3BFC9',
      led: '#EAF6FF',
      frameRough: 0.28,
      frameMetal: 0.56,
      frameHdrMetal: 0.88
    },
    warm_oak: {
      frame: '#B58352',
      trim: '#6E4726',
      rubber: '#3D3129',
      surface: '#FAF7F0',
      backPlate: '#7E6B58',
      tray: '#C89A68',
      led: '#FFE0A3',
      frameRough: 0.72,
      frameMetal: 0.04,
      frameHdrMetal: 0.08
    },
    obsidian_pro: {
      frame: '#2E343E',
      trim: '#8C99A8',
      rubber: '#1E2229',
      surface: '#F3F7FB',
      backPlate: '#252A33',
      tray: '#3A424F',
      led: '#00E5FF',
      frameRough: 0.30,
      frameMetal: 0.54,
      frameHdrMetal: 0.86
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_studio;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = clamp(boardWidth * 0.62, 0.72, 1.12, 0.92) * S;
  const spacerD = 0.022 * S;
  const frameD = 0.046 * S;
  const frameBorder = 0.044 * S;
  const recessDepth = 0.024 * S;
  const surfaceW = boardW - frameBorder * 2.08;
  const surfaceH = boardH - frameBorder * 2.08;
  const surfaceThick = 0.012 * S;
  const frameCenterZ = spacerD + frameD * 0.5;
  const surfaceFrontZ = spacerD + frameD - recessDepth + surfaceThick;
  const trayW = boardW * 0.66;
  const trayD = 0.082 * S;
  const trayH = 0.026 * S;
  const trayY = -boardH * 0.5 - 0.008 * S;
  const lightBarW = boardW * 0.62;
  const lightBarY = boardH * 0.5 + 0.082 * S;
  const lightBarZ = spacerD + frameD + 0.125 * S;
  const L = strictLayout({
    S, boardW, boardH, spacerD, frameD, frameBorder, recessDepth,
    surfaceW, surfaceH, surfaceThick, frameCenterZ, surfaceFrontZ,
    trayW, trayD, trayH, trayY, lightBarW, lightBarY, lightBarZ
  });

  const frameSlot = colorway === 'warm_oak' ? 'wood_natural' : 'metal_hardware';
  const matFrame = makeMat('mat_board_frame', frameSlot, {
    color: pal.frame,
    roughness: pal.frameRough,
    metalness: pal.frameMetal,
    hdrMetalness: pal.frameHdrMetal
  });
  const matTrim = makeMat('mat_board_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSurface = makeMat('mat_board_surface', 'primary_surface', {
    color: pal.surface,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.82,
    clearcoatRoughness: 0.10,
    hdrClearcoat: 0.90
  });
  const matBackPlate = makeMat('mat_board_backplate', 'metal_hardware', {
    color: pal.backPlate,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microKind: 'panel_lines'
  });
  const matTray = makeMat('mat_board_tray', frameSlot, {
    color: pal.tray,
    roughness: pal.frameRough,
    metalness: pal.frameMetal,
    hdrMetalness: pal.frameHdrMetal
  });
  const matMarkerBody = makeMat('mat_marker_body', 'primary_surface', {
    color: '#F2F5F8',
    roughness: 0.34,
    metalness: 0.04
  });
  const matMarkerBlue = makeMat('mat_marker_blue', 'secondary_trim', {
    color: '#2F6FD6',
    roughness: 0.28,
    metalness: 0.06
  });
  const matMarkerRed = makeMat('mat_marker_red', 'secondary_trim', {
    color: '#C93B4B',
    roughness: 0.28,
    metalness: 0.06
  });
  const matMarkerGreen = makeMat('mat_marker_green', 'secondary_trim', {
    color: '#3B8C5A',
    roughness: 0.28,
    metalness: 0.06
  });
  const matEraserFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: '#4E5663',
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matStickyYellow = makeMat('mat_sticky_yellow', 'cloth_accent', {
    color: '#FFE57F',
    roughness: 0.82,
    metalness: 0.0
  });
  const matStickyMint = makeMat('mat_sticky_mint', 'cloth_accent', {
    color: '#A7F0D1',
    roughness: 0.82,
    metalness: 0.0
  });
  const matLed = makeMat('mat_board_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_studio;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_board_frame) {
      matByName.mat_board_frame.color.set(p.frame);
      setBasePbr(matByName.mat_board_frame, { roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameHdrMetal });
    }
    if (matByName.mat_board_tray) {
      matByName.mat_board_tray.color.set(p.tray);
      setBasePbr(matByName.mat_board_tray, { roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameHdrMetal });
    }
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
    if (matByName.mat_board_surface) matByName.mat_board_surface.color.set(p.surface);
    if (matByName.mat_board_backplate) matByName.mat_board_backplate.color.set(p.backPlate);
    if (matByName.mat_board_led) {
      matByName.mat_board_led.color.set(gHex);
      setDayEmissive(matByName.mat_board_led, gHex, 0.22);
      setNightEmissive(matByName.mat_board_led, gHex, 1.45);
    }
  });

  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessDepth, 0.010 * S, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, 0, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const surfaceGeo = makeRoundedBox(L.surfaceW, L.surfaceH, L.surfaceThick, 0.004 * S, 1, roleProfile.smoothness);
  const surfaceMesh = markNamedPart(makeMesh('board_writing_surface', surfaceGeo, matSurface));
  surfaceMesh.position.set(0, 0, L.surfaceFrontZ - L.surfaceThick * 0.5);
  animGroup.add(surfaceMesh);
  surfaceGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_board_notes_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(45, 95, 185, 0.14)';
    ctx2d.lineWidth = 1;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 14);
      ctx2d.lineTo(gx, h - 14);
      ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, gy);
      ctx2d.lineTo(w - 14, gy);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E3A6D';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('Q4 SPRINT ROADMAP', 28, 44, 240);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 52);
    ctx2d.lineTo(245, 52);
    ctx2d.stroke();

    const cols = [
      { title: 'TODO', x: 28, color: '#2F6FD6' },
      { title: 'ACTIVE', x: 174, color: '#C93B4B' },
      { title: 'DONE', x: 320, color: '#3B8C5A' }
    ];
    for (const col of cols) {
      ctx2d.strokeStyle = col.color;
      ctx2d.lineWidth = 2.5;
      ctx2d.strokeRect(col.x, 68, 128, 122);
      ctx2d.fillStyle = col.color;
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(col.title, col.x + 10, 88, 108);
      ctx2d.strokeStyle = col.color;
      ctx2d.lineWidth = 2;
      for (let row = 0; row < 3; row++) {
        const ry = 108 + row * 26;
        ctx2d.strokeRect(col.x + 10, ry - 8, 10, 10);
        ctx2d.beginPath();
        ctx2d.moveTo(col.x + 28, ry - 3);
        ctx2d.lineTo(col.x + 114 - row * 12, ry - 3);
        ctx2d.stroke();
      }
    }

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(36, 224);
    ctx2d.lineTo(92, 210);
    ctx2d.lineTo(156, 218);
    ctx2d.lineTo(222, 198);
    ctx2d.lineTo(298, 206);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('VELOCITY +24%', 318, 218, 130);
  }, { width: 512, height: 256, roughness: 0.24, metalness: 0.02, transparent: true });

  mountSurfaceDecal('board_notes_decal', surfaceMesh, matBoardDecal, [L.surfaceW * 0.90, L.surfaceH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, L.frameD + 0.012 * S, 0.014 * S, 2, 2.4));
  const rBolt = 0.0075 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.boardW * 0.5 - 0.022 * S);
      const cy = sy * (L.boardH * 0.5 - 0.022 * S);
      const cap = makeMesh(`board_corner_cap_${tag}`, cornerGeo, matRubber);
      cap.position.set(cx, cy, L.frameCenterZ);
      animGroup.add(cap);

      const bolt = makeMesh(`board_corner_bolt_${tag}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(cx, cy, L.frameCenterZ + (L.frameD + 0.012 * S) * 0.5 + 0.002 * S);
      animGroup.add(bolt);
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  const trayProfile = [
    [0, 0],
    [L.trayD, 0],
    [L.trayD, L.trayH * 0.78],
    [L.trayD - 0.012 * S, L.trayH * 0.78],
    [L.trayD - 0.012 * S, 0.012 * S],
    [0.012 * S, 0.012 * S],
    [0.012 * S, L.trayH],
    [0, L.trayH]
  ];
  const trayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trayProfile, L.trayW, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const trayMesh = markNamedPart(makeMesh('board_marker_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.trayY, L.spacerD + L.frameD - 0.014 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.trayH + 0.008 * S, L.trayD + 0.010 * S, 0.006 * S, 2, 2.4));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.trayD * 0.72, 0], [0, -0.042 * S]],
    0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const tCap = makeMesh(`board_tray_cap_${tag}`, trayCapGeo, matRubber);
    tCap.position.set(sgn * (L.trayW * 0.5 + 0.006 * S), L.trayY + L.trayH * 0.5, L.spacerD + L.frameD - 0.014 * S + L.trayD * 0.5);
    animGroup.add(tCap);

    const gusset = makeMesh(`board_tray_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(sgn * (L.trayW * 0.34), L.trayY + 0.004 * S, L.spacerD + L.frameD - 0.014 * S);
    animGroup.add(gusset);
  }
  trayCapGeo.dispose();
  gussetGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const clampMesh = makeMesh(`board_top_clamp_${tag}`, clampGeo, matTrim);
    clampMesh.position.set(sgn * (L.boardW * 0.28), L.boardH * 0.5 + 0.010 * S, L.frameCenterZ + 0.006 * S);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const stickyGeo = makeRoundedBox(0.095 * S, 0.095 * S, 0.004 * S, 0.0015 * S, 1, 2.6);
  const sticky1 = makeMesh('board_sticky_note_1', stickyGeo, matStickyYellow);
  sticky1.position.set(L.surfaceW * 0.37, L.surfaceH * 0.24, L.surfaceFrontZ + 0.007 * S);
  sticky1.rotation.z = -0.05 + (rand() - 0.5) * 0.04;
  const sticky2 = makeMesh('board_sticky_note_2', stickyGeo, matStickyMint);
  sticky2.position.set(L.surfaceW * 0.35, L.surfaceH * 0.04, L.surfaceFrontZ + 0.007 * S);
  sticky2.rotation.z = 0.04 + (rand() - 0.5) * 0.04;
  animGroup.add(sticky1, sticky2);
  stickyGeo.dispose();

  const rMagnet = 0.014 * S;
  const magnetGeo = makeLatheProfile([
    [0, 0], [rMagnet, 0], [rMagnet, 0.007 * S], [rMagnet * 0.82, 0.013 * S], [0, 0.015 * S]
  ], 10);
  const magnetSpecs = [
    ['1', L.surfaceW * 0.37, L.surfaceH * 0.28, L.surfaceFrontZ + 0.008 * S, matMarkerRed],
    ['2', L.surfaceW * 0.35, L.surfaceH * 0.08, L.surfaceFrontZ + 0.008 * S, matMarkerBlue],
    ['3', -L.surfaceW * 0.42, L.surfaceH * 0.36, L.surfaceFrontZ + 0.003 * S, matMarkerGreen],
    ['4', -L.surfaceW * 0.42, -L.surfaceH * 0.34, L.surfaceFrontZ + 0.003 * S, matMarkerBlue]
  ];
  for (const [mId, mx, my, mz, mMat] of magnetSpecs) {
    const mag = makeMesh(`board_magnet_pin_${mId}`, magnetGeo, mMat);
    mag.rotation.x = Math.PI * 0.5;
    mag.position.set(mx, my, mz);
    animGroup.add(mag);
  }
  magnetGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.boardW - 0.09 * S, L.boardH - 0.09 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const backPlate = markNamedPart(makeMesh('board_rear_backing', backPlateGeo, matBackPlate));
  backPlate.position.set(0, 0, L.spacerD - 0.003 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [cTag, cy] of [['top', L.boardH * 0.30], ['bot', -L.boardH * 0.30]]) {
    const cleat = makeMesh(`board_rear_cleat_${cTag}`, cleatGeo, matTrim);
    cleat.position.set(0, cy, 0.008 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rSpacer = 0.018 * S;
  const spacerGeo = new THREE.CylinderGeometry(rSpacer, rSpacer, L.spacerD + 0.006 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sp = makeMesh(`board_wall_spacer_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, spacerGeo, matRubber);
      sp.rotation.x = Math.PI * 0.5;
      sp.position.set(sx * (L.boardW * 0.36), sy * (L.boardH * 0.30), L.spacerD * 0.5);
      animGroup.add(sp);
    }
  }
  spacerGeo.dispose();

  if (hasMarkerSet) {
    const rMarker = 0.0105 * S;
    const markerLen = 0.132 * S;
    const markerBodyGeo = makeLatheProfile([
      [0, 0], [rMarker * 0.85, 0], [rMarker, 0.012 * S], [rMarker, markerLen * 0.74], [rMarker * 0.75, markerLen * 0.74], [0, markerLen * 0.74]
    ], 10);
    const markerCapGeo = makeLatheProfile([
      [0, markerLen * 0.72], [rMarker * 1.08, markerLen * 0.72], [rMarker * 1.04, markerLen], [0, markerLen]
    ], 10);

    const markerConfigs = [
      ['blue', -L.trayW * 0.32, matMarkerBlue],
      ['red', -L.trayW * 0.14, matMarkerRed],
      ['green', 0.04 * S, matMarkerGreen]
    ];
    for (const [mName, mx, capMat] of markerConfigs) {
      const my = L.trayY + 0.012 * S + rMarker;
      const mz = L.spacerD + L.frameD - 0.014 * S + L.trayD * 0.44 + (rand() - 0.5) * 0.008 * S;
      const yawJitter = (rand() - 0.5) * 0.06;
      const mBody = markNamedPart(makeMesh(`tray_marker_body_${mName}`, markerBodyGeo, matMarkerBody));
      mBody.rotation.set(0, yawJitter, -Math.PI * 0.5);
      mBody.position.set(mx - markerLen * 0.5, my, mz);
      const mCap = makeMesh(`tray_marker_cap_${mName}`, markerCapGeo, capMat);
      mCap.rotation.set(0, yawJitter, -Math.PI * 0.5);
      mCap.position.set(mx - markerLen * 0.5, my, mz);
      animGroup.add(mBody, mCap);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    const eraserX = L.trayW * 0.24;
    const eraserZ = L.spacerD + L.frameD - 0.014 * S + L.trayD * 0.46;
    const eraserFelt = makeMesh('tray_eraser_felt', makeRoundedBox(0.118 * S, 0.016 * S, 0.046 * S, 0.004 * S, 1, 2.6), matEraserFelt);
    eraserFelt.position.set(eraserX, L.trayY + 0.012 * S + 0.008 * S, eraserZ);
    const eraserGrip = markNamedPart(makeMesh('tray_eraser_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.126 * S, 0.024 * S, 0.052 * S, 0.009 * S, 2, 2.3)), matRubber));
    eraserGrip.position.set(eraserX, L.trayY + 0.012 * S + 0.026 * S, eraserZ);
    animGroup.add(eraserFelt, eraserGrip);

    const rBottle = 0.021 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, 0.092 * S], [rBottle * 0.52, 0.115 * S], [rBottle * 0.52, 0.135 * S], [rBottle * 0.62, 0.145 * S], [0, 0.148 * S]
    ], 12);
    const bottle = markNamedPart(makeMesh('tray_cleaner_bottle', bottleGeo, matMarkerBlue));
    bottle.position.set(L.trayW * 0.42, L.trayY + 0.012 * S, eraserZ);
    animGroup.add(bottle);
    bottleGeo.dispose();
  }

  if (hasTopLightBar) {
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightBarW, 0.032 * S, 0.054 * S, 0.009 * S, 2, 2.4));
    const housing = markNamedPart(makeMesh('board_lightbar_housing', housingGeo, matTrim));
    housing.position.set(0, L.lightBarY, L.lightBarZ);
    housing.rotation.x = 0.24;
    animGroup.add(housing);
    housingGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.lightBarW - 0.04 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.6);
    const ledStrip = markNamedPart(makeMesh('board_lightbar_led', ledStripGeo, matLed, false));
    ledStrip.position.set(0, L.lightBarY - 0.015 * S, L.lightBarZ - 0.004 * S);
    ledStrip.rotation.x = 0.24;
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const collarGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * (L.lightBarW * 0.36);
      const collar = makeMesh(`board_lightbar_collar_${tag}`, collarGeo, matRubber);
      collar.position.set(ax, L.boardH * 0.5 - 0.008 * S, L.frameCenterZ);
      animGroup.add(collar);
      makeStrutBetween(
        `board_lightbar_arm_${tag}`,
        [ax, L.boardH * 0.5, L.frameCenterZ],
        [ax, L.lightBarY, L.lightBarZ - 0.018 * S],
        0.009 * S,
        matTrim,
        { parent: animGroup, embed: 0.012 * S }
      );
    }
    collarGeo.dispose();
  }

  addSocket('tray_slot_1', animGroup, [-L.trayW * 0.22, L.trayY + 0.014 * S, L.spacerD + L.frameD + L.trayD * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tray_slot_2', animGroup, [L.trayW * 0.24, L.trayY + 0.014 * S, L.spacerD + L.frameD + L.trayD * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_whiteboard_main',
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