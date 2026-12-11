// Asset: office_cork_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized office cork board with beveled frame, French-cleat rear hardware,
// top LED task bar, pinned sprint/calendar cards, sticky notes, yarn links, and lower supply tray.

export const meta = {
  id: 'office_cork_board',
  name: 'Office Cork Board',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'pinboard_display', 'customizable_colorway', 'task_lighting'],
  sceneTags: ['office', 'corkboard', 'pinboard', 'workspace', 'wall_fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against wall surface',
    slot_1: 'Left cork surface pin slot for additional notes or small props',
    slot_2: 'Right cork surface pin slot for additional notes or small props',
    tray_slot: 'Lower aluminum supply tray slot for markers or small desk tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_natural',
      options: ['oak_natural', 'walnut_studio', 'matte_aluminum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.88,
      max: 1.68,
      step: 0.08
    },
    noteDensity: {
      type: 'select',
      group: 'structure',
      default: 'standard',
      options: ['minimal', 'standard', 'packed']
    },
    hasMarkerTray: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Studio Pinboard',
      values: { colorway: 'oak_natural', accentColor: '', boardWidth: 1.24, noteDensity: 'standard', hasMarkerTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Board',
      values: { colorway: 'matte_aluminum', accentColor: '', boardWidth: 0.88, noteDensity: 'minimal', hasMarkerTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sprint Warboard',
      values: { colorway: 'walnut_studio', accentColor: '', boardWidth: 1.68, noteDensity: 'packed', hasMarkerTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Night Sprint Board',
      values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', boardWidth: 1.32, noteDensity: 'packed', hasMarkerTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Aluminum Board',
      values: { colorway: 'matte_aluminum', accentColor: '#00E5FF', boardWidth: 1.44, noteDensity: 'minimal', hasMarkerTray: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_ergonomic_chair',
    'standing_office_desk',
    'desktop_monitor_rig',
    'office_filing_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_natural', 'walnut_studio', 'matte_aluminum'], 'oak_natural');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.88, 1.68, 1.24);
  const noteDensity = pick(options.noteDensity, ['minimal', 'standard', 'packed'], 'standard');
  const hasMarkerTray = options.hasMarkerTray !== undefined ? Boolean(options.hasMarkerTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, noteDensity, hasMarkerTray, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    oak_natural:    { frame: '#B5804B', cork: '#C6945E', metal: '#B8C4D0', darkMetal: '#3E4652', backing: '#5E4632', glow: '#FFF2C6' },
    walnut_studio:  { frame: '#6E4726', cork: '#B88450', metal: '#D4A24C', darkMetal: '#2F3540', backing: '#3E2D20', glow: '#FF9E2C' },
    matte_aluminum: { frame: '#9AA6B4', cork: '#CCA06E', metal: '#CFD8E2', darkMetal: '#363E4A', backing: '#4A5260', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_natural;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = boardWidth * S;
  const boardH = clamp(boardWidth * 0.66, 0.64, 1.02, 0.82) * S;
  const frameD = 0.048 * S;
  const frameBorder = 0.052 * S;
  const recessD = 0.024 * S;
  const innerW = boardW - frameBorder * 2.04;
  const innerH = boardH - frameBorder * 2.04;
  const corkD = 0.014 * S;
  const corkCenterZ = frameD * 0.5 - recessD + corkD * 0.5 + 0.002 * S;
  const corkFrontZ = corkCenterZ + corkD * 0.5;
  const trayW = boardW * 0.56;
  const trayH = 0.032 * S;
  const trayD = 0.068 * S;
  const rPin = 0.0085 * S;
  const rMarker = 0.0095 * S;

  const L = strictLayout({
    S, boardW, boardH, frameD, frameBorder, recessD,
    innerW, innerH, corkD, corkCenterZ, corkFrontZ,
    trayW, trayH, trayD, rPin, rMarker
  });

  const isMetalFrame = colorway === 'matte_aluminum';
  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame,
    roughness: isMetalFrame ? 0.34 : 0.70,
    metalness: isMetalFrame ? 0.48 : 0.03,
    hdrMetalness: isMetalFrame ? 0.82 : 0.04
  });
  const matCork = makeMat('mat_board_cork', 'primary_surface', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.75
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_board_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matBacking = makeMat('mat_board_backing', 'secondary_trim', {
    color: pal.backing,
    roughness: 0.82,
    metalness: 0.02
  });
  const matPaperWhite = makeMat('mat_paper_white', 'cloth_accent', {
    color: '#F7F4EC',
    roughness: 0.84,
    metalness: 0.0
  });
  const matNoteYellow = makeMat('mat_note_yellow', 'cloth_accent', {
    color: '#FCE277',
    roughness: 0.84,
    metalness: 0.0
  });
  const matNoteMint = makeMat('mat_note_mint', 'cloth_accent', {
    color: '#9BE8C8',
    roughness: 0.84,
    metalness: 0.0
  });
  const matNoteCoral = makeMat('mat_note_coral', 'cloth_accent', {
    color: '#FCA5A5',
    roughness: 0.84,
    metalness: 0.0
  });
  const matNoteBlue = makeMat('mat_note_blue', 'cloth_accent', {
    color: '#93C5FD',
    roughness: 0.84,
    metalness: 0.0
  });
  const matPinRed = makeMat('mat_pin_red', 'primary_surface', {
    color: '#E04848',
    roughness: 0.18,
    metalness: 0.08
  });
  const matPinBlue = makeMat('mat_pin_blue', 'primary_surface', {
    color: '#2F6FD6',
    roughness: 0.18,
    metalness: 0.08
  });
  const matPinAmber = makeMat('mat_pin_amber', 'primary_surface', {
    color: '#F2B83B',
    roughness: 0.18,
    metalness: 0.08
  });
  const matPinGreen = makeMat('mat_pin_green', 'primary_surface', {
    color: '#3B8C5A',
    roughness: 0.18,
    metalness: 0.08
  });
  const matYarn = makeMat('mat_yarn_red', 'cloth_accent', {
    color: '#C93B4B',
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_light_diffuser', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_natural;
    const gHex = rHex(applied.accentColor, p.glow);
    const metalF = applied.colorway === 'matte_aluminum';
    if (matByName.mat_board_frame) {
      matByName.mat_board_frame.color.set(p.frame);
      setBasePbr(matByName.mat_board_frame, {
        roughness: metalF ? 0.34 : 0.70,
        metalness: metalF ? 0.48 : 0.03,
        hdrMetalness: metalF ? 0.82 : 0.04
      });
    }
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_dark_metal) matByName.mat_board_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_board_backing) matByName.mat_board_backing.color.set(p.backing);
    if (matByName.mat_light_diffuser) {
      matByName.mat_light_diffuser.color.set(gHex);
      setDayEmissive(matByName.mat_light_diffuser, gHex, 0.18);
      setNightEmissive(matByName.mat_light_diffuser, gHex, 1.45);
    }
  });

  // 1. Primary Frame & Cork Surface
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessD, 0.011 * S, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, 0, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const corkGeo = makeRoundedBox(L.innerW, L.innerH, L.corkD, 0.004 * S, 1, roleProfile.smoothness || 2.5);
  const corkMesh = markNamedPart(makeMesh('board_cork_surface', corkGeo, matCork));
  corkMesh.position.set(0, 0, L.corkCenterZ);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // 2. Chunky Beveled Corner L-Brackets & Rivets
  const bracketPts = [
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S],
    [0.028 * S, 0.028 * S], [0.028 * S, 0.072 * S], [0, 0.072 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(bracketPts, L.frameD + 0.010 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 })
  );
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const corners = [
    ['tl', -1, 1, 0],
    ['tr', 1, 1, -Math.PI * 0.5],
    ['br', 1, -1, Math.PI],
    ['bl', -1, -1, Math.PI * 0.5]
  ];
  for (const [tag, sx, sy, rotZ] of corners) {
    const bracket = makeMesh(`board_corner_${tag}`, bracketGeo, matMetal);
    bracket.rotation.z = rotZ;
    bracket.position.set(sx * (L.boardW * 0.5 + 0.004 * S), sy * (L.boardH * 0.5 + 0.004 * S), 0);
    // Shift extruded L-bracket so its corner aligns with outer corner
    if (tag === 'tl') bracket.position.set(-L.boardW * 0.5 - 0.004 * S, L.boardH * 0.5 + 0.004 * S, 0);
    if (tag === 'tr') bracket.position.set(L.boardW * 0.5 + 0.004 * S, L.boardH * 0.5 + 0.004 * S, 0);
    if (tag === 'br') bracket.position.set(L.boardW * 0.5 + 0.004 * S, -L.boardH * 0.5 - 0.004 * S, 0);
    if (tag === 'bl') bracket.position.set(-L.boardW * 0.5 - 0.004 * S, -L.boardH * 0.5 - 0.004 * S, 0);
    // Rotate so inner L arms run inward along frame edges
    if (tag === 'tl') bracket.rotation.z = -Math.PI * 0.5;
    if (tag === 'tr') bracket.rotation.z = Math.PI;
    if (tag === 'br') bracket.rotation.z = Math.PI * 0.5;
    if (tag === 'bl') bracket.rotation.z = 0;
    animGroup.add(bracket);

    const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matDarkMetal);
    rivet.position.set(
      sx * (L.boardW * 0.5 - 0.015 * S),
      sy * (L.boardH * 0.5 - 0.015 * S),
      L.frameD * 0.5 + 0.007 * S
    );
    animGroup.add(rivet);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 3. Rear Wall-Mount Hardware (Back-3/4 Polish)
  const rearPanelGeo = makeRoundedBox(L.boardW - 0.09 * S, L.boardH - 0.09 * S, 0.012 * S, 0.006 * S, 1, 2.5);
  const rearPanel = markNamedPart(makeMesh('board_rear_backing', rearPanelGeo, matBacking));
  rearPanel.position.set(0, 0, -L.frameD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.62, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const cleatTop = markNamedPart(makeMesh('board_cleat_top', cleatGeo, matMetal));
  cleatTop.position.set(0, L.boardH * 0.30, -L.frameD * 0.5 - 0.011 * S);
  const cleatBot = makeMesh('board_cleat_bot', cleatGeo, matMetal);
  cleatBot.position.set(0, -L.boardH * 0.30, -L.frameD * 0.5 - 0.011 * S);
  animGroup.add(cleatTop, cleatBot);
  cleatGeo.dispose();

  const bumperGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.013 * S, 0.010 * S], [0, 0.010 * S]], 10);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`board_rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matDarkMetal);
    bumper.rotation.x = -Math.PI * 0.5;
    bumper.position.set(sx * (L.boardW * 0.42), -L.boardH * 0.40, -L.frameD * 0.5 - 0.006 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 4. Top Gallery LED Task Light Bar (Localized Night Emissive)
  const lightBarW = L.boardW * 0.46;
  const lightBarY = L.boardH * 0.5 + 0.048 * S;
  const lightBarZ = L.frameD * 0.5 + 0.072 * S;
  const lightHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lightBarW, 0.024 * S, 0.042 * S, 0.008 * S, 2, 2.4));
  const lightHood = markNamedPart(makeMesh('board_light_hood', lightHoodGeo, matDarkMetal));
  lightHood.position.set(0, lightBarY, lightBarZ);
  lightHood.rotation.x = 0.22;
  animGroup.add(lightHood);
  lightHoodGeo.dispose();

  const diffuserGeo = makeRoundedBox(lightBarW - 0.024 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.6);
  const diffuser = markNamedPart(makeMesh('board_light_diffuser', diffuserGeo, matGlow, false));
  diffuser.position.set(0, lightBarY - 0.011 * S, lightBarZ - 0.002 * S);
  diffuser.rotation.x = 0.22;
  animGroup.add(diffuser);
  diffuserGeo.dispose();

  for (const sx of [-1, 1]) {
    const ax = sx * lightBarW * 0.32;
    const armGeo = makeTaperedTube(
      [
        [ax, L.boardH * 0.5 - 0.012 * S, -0.004 * S],
        [ax, L.boardH * 0.5 + 0.056 * S, 0.004 * S],
        [ax, lightBarY + 0.004 * S, lightBarZ - 0.008 * S]
      ],
      [0.007 * S, 0.0065 * S, 0.006 * S],
      10,
      8
    );
    const arm = makeMesh(`board_light_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal);
    animGroup.add(arm);
    armGeo.dispose();
  }

  // 5. Shared Pushpin Builder Geometry
  const pinHeadGeo = makeLatheProfile([
    [0, 0],
    [L.rPin * 0.95, 0.001 * S],
    [L.rPin * 0.65, 0.006 * S],
    [L.rPin * 0.52, 0.011 * S],
    [L.rPin * 0.88, 0.016 * S],
    [L.rPin * 0.72, 0.019 * S],
    [0, 0.020 * S]
  ], 10);
  const pinNeedleGeo = makeLatheProfile([[0, -0.008 * S], [0.0016 * S, -0.008 * S], [0.0016 * S, 0.002 * S], [0, 0.002 * S]], 6);
  const pinMats = [matPinRed, matPinBlue, matPinAmber, matPinGreen];
  let pinIdx = 0;

  const placePin = (x, y, zSurface, matChoice) => {
    pinIdx += 1;
    const pMat = matChoice || pinMats[pinIdx % pinMats.length];
    const head = makeMesh(`cork_pushpin_${pinIdx}`, pinHeadGeo, pMat);
    head.rotation.x = Math.PI * 0.5;
    head.rotation.z = (rand() - 0.5) * 0.14;
    head.position.set(x, y, zSurface);
    const needle = makeMesh(`cork_pin_needle_${pinIdx}`, pinNeedleGeo, matMetal, false);
    needle.rotation.x = Math.PI * 0.5;
    needle.position.set(x, y, zSurface);
    animGroup.add(head, needle);
    return [x, y, zSurface + 0.010 * S];
  };

  // 6. Hero Sprint Roadmap Sheet (Always Present)
  const chartW = Math.min(L.innerW * 0.36, 0.42 * S);
  const chartH = Math.min(L.innerH * 0.58, 0.44 * S);
  const chartX = -L.innerW * 0.27;
  const chartY = L.innerH * 0.06;
  const chartZ = L.corkFrontZ + 0.004 * S;
  const chartGeo = makeRoundedBox(chartW, chartH, 0.004 * S, 0.0015 * S, 1, 2.5);
  const chartMesh = markNamedPart(makeMesh('pinned_sprint_chart', chartGeo, matPaperWhite));
  chartMesh.position.set(chartX, chartY, chartZ);
  chartMesh.rotation.z = 0.028;
  animGroup.add(chartMesh);
  chartGeo.dispose();

  const matSprintDecal = makeCanvasDecal('mat_sprint_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(16, 18, w - 32, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('Q4 SPRINT PLAN', w * 0.5, 50, w - 48);

    const cols = [
      { label: 'TODO', color: '#E05252', bars: [0.72, 0.55, 0.64] },
      { label: 'DOING', color: '#F2B83B', bars: [0.85, 0.62] },
      { label: 'DONE', color: '#3B8C5A', bars: [0.90, 0.78, 0.82, 0.68] }
    ];
    const colW = (w - 56) / 3;
    cols.forEach((c, ci) => {
      const cx = 20 + ci * (colW + 8);
      ctx2d.fillStyle = '#E8E3D5';
      ctx2d.fillRect(cx, 78, colW, h - 102);
      ctx2d.fillStyle = c.color;
      ctx2d.fillRect(cx, 78, colW, 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(c.label, cx + colW * 0.5, 95, colW - 8);
      c.bars.forEach((b, bi) => {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(cx + 8, 114 + bi * 38, colW - 16, 28);
        ctx2d.fillStyle = c.color;
        ctx2d.fillRect(cx + 12, 122 + bi * 38, (colW - 28) * b, 10);
      });
    });
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('sprint_chart_face', chartMesh, matSprintDecal, [chartW * 0.94, chartH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0028 * S,
    parent: animGroup
  });

  const pinChartL = placePin(chartX - chartW * 0.36, chartY + chartH * 0.42, chartZ + 0.002 * S, matPinRed);
  placePin(chartX + chartW * 0.36, chartY + chartH * 0.44, chartZ + 0.002 * S, matPinRed);

  // 7. Mini Calendar Card (Top Right — Always Present)
  const calW = Math.min(L.innerW * 0.24, 0.26 * S);
  const calH = Math.min(L.innerH * 0.36, 0.24 * S);
  const calX = L.innerW * 0.32;
  const calY = L.innerH * 0.24;
  const calZ = L.corkFrontZ + 0.004 * S;
  const calGeo = makeRoundedBox(calW, calH, 0.004 * S, 0.0015 * S, 1, 2.5);
  const calMesh = markNamedPart(makeMesh('pinned_calendar_card', calGeo, matPaperWhite));
  calMesh.position.set(calX, calY, calZ);
  calMesh.rotation.z = -0.032;
  animGroup.add(calMesh);
  calGeo.dispose();

  const matCalDecal = makeCanvasDecal('mat_calendar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF8F2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(10, 10, w - 20, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEC 2026', w * 0.5, 40, w - 32);
    const cellW = (w - 32) / 7;
    const cellH = (h - 74) / 5;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 7; c++) {
        const gx = 16 + c * cellW;
        const gy = 62 + r * cellH;
        ctx2d.strokeStyle = '#D6D0C4';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(gx, gy, cellW - 2, cellH - 2);
        if (r === 2 && c === 4) {
          ctx2d.strokeStyle = '#C93B4B';
          ctx2d.lineWidth = 4;
          ctx2d.beginPath();
          ctx2d.arc(gx + cellW * 0.5, gy + cellH * 0.5, cellH * 0.36, 0, Math.PI * 2);
          ctx2d.stroke();
        }
      }
    }
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('calendar_card_face', calMesh, matCalDecal, [calW * 0.94, calH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0028 * S,
    parent: animGroup
  });
  const pinCal = placePin(calX, calY + calH * 0.42, calZ + 0.002 * S, matPinBlue);

  // 8. Core Sticky Notes (Always Present)
  const noteSize = 0.115 * S;
  const noteGeo = makeRoundedBox(noteSize, noteSize, 0.0035 * S, 0.0012 * S, 1, 2.5);
  const coreNotes = [
    ['sticky_core_1', 0.04 * L.innerW, 0.24 * L.innerH, 0.004 * S, 0.055, matNoteYellow, matPinAmber],
    ['sticky_core_2', 0.06 * L.innerW, -0.08 * L.innerH, 0.004 * S, -0.048, matNoteMint, matPinGreen],
    ['sticky_core_3', 0.28 * L.innerW, -0.18 * L.innerH, 0.004 * S, 0.042, matNoteCoral, matPinRed]
  ];
  const notePins = [];
  for (const [nName, nx, ny, nzOff, nRot, nMat, pMat] of coreNotes) {
    const note = makeMesh(nName, noteGeo, nMat);
    note.position.set(nx, ny, L.corkFrontZ + nzOff);
    note.rotation.z = nRot;
    animGroup.add(note);
    notePins.push(placePin(nx, ny + noteSize * 0.38, L.corkFrontZ + nzOff + 0.002 * S, pMat));
  }

  // 9. Standard & Packed Artifacts (Photo Card, Memo, Extra Notes, Connector Yarn)
  if (noteDensity === 'standard' || noteDensity === 'packed') {
    const photoW = 0.17 * S;
    const photoH = 0.20 * S;
    const photoX = -L.innerW * 0.02;
    const photoY = -L.innerH * 0.28;
    const photoZ = L.corkFrontZ + 0.009 * S;
    const photoGeo = makeRoundedBox(photoW, photoH, 0.0045 * S, 0.0015 * S, 1, 2.5);
    const photoMesh = markNamedPart(makeMesh('pinned_photo_card', photoGeo, matPaperWhite));
    photoMesh.position.set(photoX, photoY, photoZ);
    photoMesh.rotation.z = -0.065;
    animGroup.add(photoMesh);
    photoGeo.dispose();

    const matPhotoDecal = makeCanvasDecal('mat_photo_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      const grad = ctx2d.createLinearGradient(16, 16, 16, h * 0.76);
      grad.addColorStop(0, '#4DA8DA');
      grad.addColorStop(1, '#AEE2FF');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(16, 16, w - 32, h * 0.68);
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.68 + 16);
      ctx2d.lineTo(w * 0.42, h * 0.40);
      ctx2d.lineTo(w * 0.72, h * 0.68 + 16);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.74, h * 0.28, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#4A5260';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TEAM OFFSITE', w * 0.5, h - 18, w - 32);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.02 });
    mountSurfaceDecal('photo_card_face', photoMesh, matPhotoDecal, [photoW * 0.94, photoH * 0.94], {
      face: '+z',
      surfaceOffset: 0.0028 * S,
      parent: animGroup
    });
    const pinPhoto = placePin(photoX, photoY + photoH * 0.42, photoZ + 0.002 * S, matPinAmber);

    const stdNotes = [
      ['sticky_std_1', -L.innerW * 0.34, -L.innerH * 0.30, 0.009 * S, -0.055, matNoteBlue, matPinBlue],
      ['sticky_std_2', L.innerW * 0.16, 0.04 * L.innerH, 0.009 * S, 0.062, matNoteYellow, matPinRed]
    ];
    for (const [nName, nx, ny, nzOff, nRot, nMat, pMat] of stdNotes) {
      const note = makeMesh(nName, noteGeo, nMat);
      note.position.set(nx, ny, L.corkFrontZ + nzOff);
      note.rotation.z = nRot;
      animGroup.add(note);
      placePin(nx, ny + noteSize * 0.38, L.corkFrontZ + nzOff + 0.002 * S, pMat);
    }

    // Crimson Yarn Link between Sprint Chart and Calendar / Photo
    const yarnMid1 = [
      (pinChartL[0] + notePins[0][0]) * 0.5,
      (pinChartL[1] + notePins[0][1]) * 0.5 - 0.028 * S,
      L.corkFrontZ + 0.015 * S
    ];
    const yarnGeo1 = makeTaperedTube([pinChartL, yarnMid1, notePins[0]], 0.0026 * S, 10, 6);
    animGroup.add(markNamedPart(makeMesh('cork_yarn_link_1', yarnGeo1, matYarn, false)));
    yarnGeo1.dispose();

    const yarnMid2 = [
      (notePins[0][0] + pinCal[0]) * 0.5,
      (notePins[0][1] + pinCal[1]) * 0.5 - 0.024 * S,
      L.corkFrontZ + 0.015 * S
    ];
    const yarnGeo2 = makeTaperedTube([notePins[0], yarnMid2, pinCal], 0.0026 * S, 10, 6);
    animGroup.add(makeMesh('cork_yarn_link_2', yarnGeo2, matYarn, false));
    yarnGeo2.dispose();

    if (noteDensity === 'packed') {
      const packedNotes = [
        ['sticky_pack_1', -L.innerW * 0.18, -L.innerH * 0.32, 0.014 * S, 0.075, matNoteCoral, matPinAmber],
        ['sticky_pack_2', L.innerW * 0.35, -0.02 * L.innerH, 0.014 * S, -0.068, matNoteMint, matPinBlue],
        ['sticky_pack_3', L.innerW * 0.14, -L.innerH * 0.28, 0.014 * S, 0.052, matNoteBlue, matPinGreen],
        ['sticky_pack_4', -L.innerW * 0.08, 0.30 * L.innerH, 0.014 * S, -0.042, matNoteYellow, matPinRed]
      ];
      let lastPackPin = pinPhoto;
      for (const [nName, nx, ny, nzOff, nRot, nMat, pMat] of packedNotes) {
        const note = makeMesh(nName, noteGeo, nMat);
        note.position.set(nx, ny, L.corkFrontZ + nzOff);
        note.rotation.z = nRot;
        animGroup.add(note);
        lastPackPin = placePin(nx, ny + noteSize * 0.38, L.corkFrontZ + nzOff + 0.002 * S, pMat);
      }

      const yarnMid3 = [
        (pinPhoto[0] + lastPackPin[0]) * 0.5,
        (pinPhoto[1] + lastPackPin[1]) * 0.5 - 0.026 * S,
        L.corkFrontZ + 0.020 * S
      ];
      const yarnGeo3 = makeTaperedTube([pinPhoto, yarnMid3, lastPackPin], 0.0026 * S, 10, 6);
      animGroup.add(makeMesh('cork_yarn_link_3', yarnGeo3, matYarn, false));
      yarnGeo3.dispose();
    }
  }
  noteGeo.dispose();
  pinHeadGeo.dispose();
  pinNeedleGeo.dispose();

  // 10. Lower Aluminum Marker & Pushpin Supply Tray
  if (hasMarkerTray) {
    const trayY = -L.boardH * 0.5 - L.trayH * 0.38;
    const trayZ = L.frameD * 0.5 + L.trayD * 0.42;
    const trayGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.008 * S, L.trayH * 0.68, 0.005 * S, { upAxis: '+y' })
    );
    const trayMesh = markNamedPart(makeMesh('board_supply_tray', trayGeo, matMetal));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `tray_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.trayW * 0.38, -L.boardH * 0.5 + 0.015 * S, L.frameD * 0.25],
        [sx * L.trayW * 0.38, trayY - 0.004 * S, trayZ - L.trayD * 0.22],
        0.008 * S,
        matDarkMetal,
        { parent: animGroup, embed: 0.008 * S }
      );
    }

    const trayFloorY = trayY - L.trayH * 0.16;
    // Pushpin Cup Dish
    const cupGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.028 * S, 0.018 * S],
      [0.024 * S, 0.022 * S], [0.020 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const cup = markNamedPart(makeMesh('tray_pin_dish', cupGeo, matDarkMetal));
    cup.position.set(-L.trayW * 0.32, trayFloorY, trayZ);
    animGroup.add(cup);
    cupGeo.dispose();

    // Two Stylized Highlighters / Markers
    const markerBodyGeo = makeLatheProfile([
      [0, 0], [L.rMarker, 0], [L.rMarker, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
      [0, 0], [L.rMarker * 1.08, 0], [L.rMarker * 1.04, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const markers = [
      ['tray_marker_blue', -0.03 * S, trayZ - 0.011 * S, matPinBlue],
      ['tray_marker_red', 0.01 * S, trayZ + 0.012 * S, matPinRed]
    ];
    for (const [mName, mx, mz, capMat] of markers) {
      const mBody = makeMesh(`${mName}_body`, markerBodyGeo, matPaperWhite);
      mBody.rotation.z = -Math.PI * 0.5;
      mBody.position.set(mx, trayFloorY + L.rMarker, mz);
      const mCap = makeMesh(`${mName}_cap`, markerCapGeo, capMat);
      mCap.rotation.z = -Math.PI * 0.5;
      mCap.position.set(mx + 0.092 * S, trayFloorY + L.rMarker, mz);
      animGroup.add(mBody, mCap);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    // Spare Sticky Note Pad Stack
    const padStackGeo = makeRoundedBox(0.075 * S, 0.016 * S, 0.044 * S, 0.002 * S, 1, 2.6);
    const padStack = makeMesh('tray_sticky_pad_stack', padStackGeo, matNoteYellow);
    padStack.position.set(L.trayW * 0.32, trayFloorY + 0.008 * S, trayZ);
    animGroup.add(padStack);
    padStackGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, 0, -L.frameD * 0.5 - 0.015 * S], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.26, -L.innerH * 0.16, L.corkFrontZ + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.26, 0.04 * L.innerH, L.corkFrontZ + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasMarkerTray) {
    addSocket('tray_slot', animGroup, [0, -L.boardH * 0.5 - L.trayH * 0.22, L.frameD * 0.5 + L.trayD * 0.42], [0, 0, 0], {
      accepts: ['prop_small', 'tool']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_office_cork_board',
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