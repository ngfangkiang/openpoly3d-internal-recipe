// Asset: hanging_menu_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan cafe hanging chalkboard menu board with twin forged-iron brackets,
// chain suspension, gooseneck brass lamps, chalk tray, and optional dangling specials banner.

export const meta = {
  id: 'hanging_menu_board',
  name: 'Hanging Menu Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'illuminated_signage', 'sway_responsive', 'customizable_colorway'],
  sceneTags: ['cafe', 'bistro', 'menu', 'chalkboard', 'signage', 'hanging', 'restaurant'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall contact anchor centered at the upper bracket bar',
    top_stack: 'Top center of the wooden crown header for small plants or ornaments',
    slot_1: 'Front chalk tray ledge slot for small cafe props or chalk holders'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_bistro',
      options: ['cozy_bistro', 'espresso_iron', 'patisserie_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.00,
      max: 2.00,
      step: 0.05
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSpecialsBanner: {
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
      label: 'Cozy Bistro Dual Board',
      values: { colorway: 'cozy_bistro', accentColor: '', boardWidth: 1.45, panelCount: 2, hasSpecialsBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Slate',
      values: { colorway: 'espresso_iron', accentColor: '', boardWidth: 1.00, panelCount: 1, hasSpecialsBanner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Patisserie Triple Menu',
      values: { colorway: 'patisserie_cream', accentColor: '', boardWidth: 2.00, panelCount: 3, hasSpecialsBanner: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'espresso_iron', accentColor: '#FF9E2C', boardWidth: 1.50, panelCount: 2, hasSpecialsBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cafe Triple Board',
      values: { colorway: 'patisserie_cream', accentColor: '#00E5FF', boardWidth: 1.75, panelCount: 3, hasSpecialsBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sidewalk_aframe_chalkboard',
    'wall_mounted_cafe_sign',
    'vintage_pendant_cafe_lamp',
    'wooden_pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_bistro', 'espresso_iron', 'patisserie_cream'], 'cozy_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.00, 2.00, 1.45);
  const panelCount = clampInt(options.panelCount, 1, 3, 2);
  const hasSpecialsBanner = options.hasSpecialsBanner !== undefined ? Boolean(options.hasSpecialsBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, panelCount, hasSpecialsBanner, nightMode, scale: scaleVal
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
    cozy_bistro:      { wood: '#8F5D36', darkWood: '#633D21', slate: '#262C33', iron: '#353C45', brass: '#D4A24C', shade: '#2F5E48', felt: '#C93B4B', bulb: '#FF9E2C' },
    espresso_iron:    { wood: '#5C3B24', darkWood: '#3F2717', slate: '#1F242B', iron: '#2A3038', brass: '#C79844', shade: '#3A414A', felt: '#D4A24C', bulb: '#FFB347' },
    patisserie_cream: { wood: '#D9C2A3', darkWood: '#B59670', slate: '#2A333D', iron: '#444C56', brass: '#DFB15B', shade: '#C94C58', felt: '#2F6FD6', bulb: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_bistro;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.86 * S;
  const boardD = 0.064 * S;
  const frameBorder = 0.056 * S;
  const recessDepth = 0.022 * S;
  const crownH = 0.058 * S;
  const plateD = 0.026 * S;
  const boardZ = 0.22 * S;
  const chainDrop = 0.22 * S;
  const subDrop = hasSpecialsBanner ? 0.25 * S : 0.0;
  const boardBottomY = 0.08 * S + subDrop;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const barY = boardTopY + crownH + chainDrop;
  const barHalfW = boardW * 0.5 + 0.12 * S;
  const bracketX = boardW * 0.36;
  const chainX = boardW * 0.34;
  const boardTopRelY = boardTopY - barY;
  const boardCenterRelY = boardCenterY - barY;
  const trayTopRelY = (boardBottomY + 0.026 * S) - barY;
  const subW = Math.min(boardW * 0.72, 1.05 * S);
  const subH = 0.17 * S;
  const subD = 0.044 * S;
  const subChainX = subW * 0.38;
  const subCenterRelY = (boardBottomY - 0.075 * S - subH * 0.5) - barY;
  const lampCount = panelCount >= 3 ? 3 : 2;
  const lampHeadY = barY + 0.16 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessDepth, crownH,
    plateD, boardZ, chainDrop, subDrop,
    boardBottomY, boardCenterY, boardTopY, barY, barHalfW,
    bracketX, chainX, boardTopRelY, boardCenterRelY, trayTopRelY,
    subW, subH, subD, subChainX, subCenterRelY, lampCount, lampHeadY,
    panelCount, hasSpecialsBanner: hasSpecialsBanner ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.4;
  const bevSeg = roleProfile.bevelSegments || 2;

  const matWood = makeMat('mat_menu_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkWood = makeMat('mat_menu_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matSlate = makeMat('mat_menu_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_menu_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_menu_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matShade = makeMat('mat_menu_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.32, metalness: 0.18
  });
  const matChalkWhite = makeMat('mat_menu_chalk_white', 'secondary_trim', {
    color: '#F4F1E8', roughness: 0.90, metalness: 0.0
  });
  const matChalkGold = makeMat('mat_menu_chalk_gold', 'secondary_trim', {
    color: '#F2C14E', roughness: 0.90, metalness: 0.0
  });
  const matFelt = makeMat('mat_menu_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matBulb = makeMat('mat_menu_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.18,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_bistro;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_menu_wood) matByName.mat_menu_wood.color.set(p.wood);
    if (matByName.mat_menu_dark_wood) matByName.mat_menu_dark_wood.color.set(p.darkWood);
    if (matByName.mat_menu_slate) matByName.mat_menu_slate.color.set(p.slate);
    if (matByName.mat_menu_iron) matByName.mat_menu_iron.color.set(p.iron);
    if (matByName.mat_menu_brass) matByName.mat_menu_brass.color.set(p.brass);
    if (matByName.mat_menu_shade) matByName.mat_menu_shade.color.set(p.shade);
    if (matByName.mat_menu_felt) matByName.mat_menu_felt.color.set(p.felt);
    if (matByName.mat_menu_bulb) {
      matByName.mat_menu_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_menu_bulb, bHex, 0.18);
      setNightEmissive(matByName.mat_menu_bulb, bHex, 1.65);
    }
  });

  const bracketGroup = makeGroup('wall_bracket_assembly');
  animGroup.add(bracketGroup);

  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.34 * S, L.plateD, 0.010 * S, {
    segments: bevSeg, smoothness: smooth, flatAxes: ['z']
  }));
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, L.boardZ + 0.045 * S, 0.008 * S, {
    segments: bevSeg, smoothness: smooth
  }));
  const rBolt = 0.011 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  const capFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, 0.014 * S], [0.018 * S, 0.030 * S],
    [0.024 * S, 0.048 * S], [0.012 * S, 0.068 * S], [0, 0.076 * S]
  ], 12));

  const bracketXs = L.panelCount >= 3 ? [-L.bracketX, 0, L.bracketX] : [-L.bracketX, L.bracketX];
  for (const [bIdx, bx] of bracketXs.entries()) {
    const tag = bIdx === 0 ? 'l' : (bIdx === bracketXs.length - 1 ? 'r' : 'c');
    const plate = markNamedPart(makeMesh(`wall_plate_${tag}`, wallPlateGeo, matIron));
    plate.position.set(bx, L.barY - 0.09 * S, L.plateD * 0.5);
    bracketGroup.add(plate);

    for (const sy of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const bolt = makeMesh(`wall_bolt_${tag}_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(bx + sx * 0.026 * S, L.barY - 0.09 * S + sy * 0.125 * S, L.plateD + 0.004 * S);
        bracketGroup.add(bolt);
      }
    }

    const arm = markNamedPart(makeMesh(`bracket_arm_${tag}`, armGeo, matIron));
    arm.position.set(bx, L.barY, L.plateD * 0.5 + (L.boardZ + 0.045 * S) * 0.5 - 0.01 * S);
    bracketGroup.add(arm);

    const armCap = makeMesh(`bracket_finial_${tag}`, capFinialGeo, matBrass);
    armCap.rotation.x = Math.PI * 0.5;
    armCap.position.set(bx, L.barY, L.boardZ + 0.042 * S);
    bracketGroup.add(armCap);

    makeStrutBetween(
      `bracket_brace_${tag}`,
      [bx, L.barY - 0.21 * S, L.plateD * 0.7],
      [bx, L.barY - 0.01 * S, L.boardZ - 0.04 * S],
      0.012 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: bracketGroup }
    );

    const scrollPts = [
      [bx, L.barY - 0.14 * S, L.plateD + 0.005 * S],
      [bx, L.barY - 0.13 * S, L.plateD + 0.065 * S],
      [bx, L.barY - 0.075 * S, L.plateD + 0.095 * S],
      [bx, L.barY - 0.035 * S, L.plateD + 0.065 * S],
      [bx, L.barY - 0.055 * S, L.plateD + 0.040 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.008 * S, 0.007 * S, 0.007 * S, 0.006 * S, 0.005 * S], 14, 6);
    const scrollMesh = makeMesh(`bracket_scroll_${tag}`, scrollGeo, matIron);
    bracketGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  wallPlateGeo.dispose();
  armGeo.dispose();

  const rBar = 0.017 * S;
  const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.barHalfW * 2, 12);
  barGeo.rotateZ(Math.PI * 0.5);
  const topBar = markNamedPart(makeMesh('suspension_bar', barGeo, matIron));
  topBar.position.set(0, L.barY, L.boardZ);
  bracketGroup.add(topBar);
  barGeo.dispose();

  for (const sx of [-1, 1]) {
    const endFinial = makeMesh(`bar_finial_${sx > 0 ? 'l' : 'r'}`, capFinialGeo, matBrass);
    endFinial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endFinial.position.set(sx * (L.barHalfW - 0.008 * S), L.barY, L.boardZ);
    bracketGroup.add(endFinial);
  }
  capFinialGeo.dispose();

  const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.095 * S], [0.028 * S, 0.095 * S], [0.036 * S, 0.072 * S],
    [0.078 * S, 0.038 * S], [0.118 * S, 0.006 * S], [0.122 * S, 0],
    [0.108 * S, 0], [0.068 * S, 0.034 * S], [0.024 * S, 0.068 * S], [0, 0.072 * S]
  ], 16));
  const lampCollarGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.034 * S, 10);
  const rBulb = 0.030 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);
  const lampRosetteGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.044 * S, 0.048 * S, L.plateD, 12));
  lampRosetteGeo.rotateX(Math.PI * 0.5);

  const lampXs = L.lampCount === 3
    ? [-L.boardW * 0.34, 0, L.boardW * 0.34]
    : [-L.boardW * 0.27, L.boardW * 0.27];

  for (const [lIdx, lx] of lampXs.entries()) {
    const rosette = makeMesh(`lamp_rosette_${lIdx + 1}`, lampRosetteGeo, matIron);
    rosette.position.set(lx, L.barY + 0.08 * S, L.plateD * 0.5);
    bracketGroup.add(rosette);

    const neckPts = [
      [lx, L.barY + 0.08 * S, L.plateD * 0.6],
      [lx, L.barY + 0.14 * S, L.boardZ * 0.55],
      [lx, L.lampHeadY + 0.14 * S, L.boardZ + 0.12 * S],
      [lx, L.lampHeadY + 0.11 * S, L.boardZ + 0.24 * S],
      [lx, L.lampHeadY + 0.055 * S, L.boardZ + 0.26 * S]
    ];
    const rLampArm = 0.011 * S;
    const neckGeo = makeTaperedTube(neckPts, rLampArm, 16, 8);
    const neckMesh = makeMesh(`lamp_gooseneck_${lIdx + 1}`, neckGeo, matIron);
    bracketGroup.add(neckMesh);
    neckGeo.dispose();

    const lampHead = makeGroup(`lamp_head_${lIdx + 1}`);
    lampHead.position.set(lx, L.lampHeadY - 0.025 * S, L.boardZ + 0.255 * S);
    lampHead.rotation.x = 0.24;
    bracketGroup.add(lampHead);

    const collar = makeMesh(`lamp_collar_${lIdx + 1}`, lampCollarGeo, matBrass);
    collar.position.set(0, 0.096 * S, 0);
    lampHead.add(collar);

    const shade = markNamedPart(makeMesh(`lamp_shade_${lIdx + 1}`, shadeGeo, matShade));
    lampHead.add(shade);

    const bulb = makeMesh(`lamp_bulb_${lIdx + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(0, 0.036 * S, 0);
    lampHead.add(bulb);
  }
  shadeGeo.dispose();
  lampCollarGeo.dispose();
  bulbGeo.dispose();
  lampRosetteGeo.dispose();

  const boardSwingPivot = markNamedPart(mountPivotAtLocal('board_swing_pivot', animGroup, [0, L.barY, L.boardZ], {
    role: 'sign_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 12] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  const rLink = 0.018 * S;
  const rLinkTube = 0.0055 * S;
  const linkGeo = new THREE.TorusGeometry(rLink, rLinkTube, 7, 12);
  const collarRingGeo = new THREE.TorusGeometry(rBar + 0.006 * S, 0.007 * S, 8, 14);
  const eyeBoltGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 7, 12);
  const eyeStemGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.032 * S, 8);

  const linkCount = 6;
  const chainStartY = -0.022 * S;
  const chainEndY = L.boardTopRelY + L.crownH + 0.018 * S;
  for (const sx of [-1, 1]) {
    const cx = sx * L.chainX;
    const tag = sx > 0 ? 'l' : 'r';

    const topCollar = makeMesh(`chain_bar_collar_${tag}`, collarRingGeo, matBrass);
    topCollar.rotation.y = Math.PI * 0.5;
    topCollar.position.set(cx, 0, 0);
    boardSwingPivot.add(topCollar);

    for (let i = 0; i < linkCount; i++) {
      const t = linkCount > 1 ? i / (linkCount - 1) : 0.5;
      const ly = chainStartY + (chainEndY - chainStartY) * t;
      const link = makeMesh(`chain_link_${tag}_${i + 1}`, linkGeo, matIron);
      link.position.set(cx, ly, 0);
      link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
      link.scale.set(0.76, 1.22, 1.0);
      boardSwingPivot.add(link);
    }

    const eyeRing = makeMesh(`board_eyebolt_ring_${tag}`, eyeBoltGeo, matBrass);
    eyeRing.position.set(cx, L.boardTopRelY + L.crownH + 0.015 * S, 0);
    boardSwingPivot.add(eyeRing);

    const eyeStem = makeMesh(`board_eyebolt_stem_${tag}`, eyeStemGeo, matBrass);
    eyeStem.position.set(cx, L.boardTopRelY + L.crownH - 0.006 * S, 0);
    boardSwingPivot.add(eyeStem);
  }
  collarRingGeo.dispose();

  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.010 * S, {
    face: '+z'
  });
  const frameMesh = markNamedPart(makeMesh('menu_board_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.boardCenterRelY, 0);
  boardSwingPivot.add(frameMesh);
  frameGeo.dispose();

  const innerW = L.boardW - L.frameBorder * 2 + 0.012 * S;
  const innerH = L.boardH - L.frameBorder * 2 + 0.012 * S;
  const slateThick = 0.010 * S;
  const slateGeo = makeRoundedBox(innerW, innerH, slateThick, 0.004 * S, {
    segments: 1, smoothness: 2.2, flatAxes: ['z']
  });
  const slateMesh = markNamedPart(makeMesh('menu_board_slate', slateGeo, matSlate));
  const slateFrontZ = L.boardD * 0.5 - L.recessDepth + slateThick;
  slateMesh.position.set(0, L.boardCenterRelY, slateFrontZ - slateThick * 0.5);
  boardSwingPivot.add(slateMesh);
  slateGeo.dispose();

  if (L.panelCount >= 2) {
    const mullionW = 0.036 * S;
    const mullionD = L.recessDepth - slateThick + 0.008 * S;
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(mullionW, innerH + 0.008 * S, mullionD, 0.006 * S, {
      segments: bevSeg, smoothness: smooth
    }));
    const usableW = L.boardW - L.frameBorder * 2;
    for (let m = 1; m < L.panelCount; m++) {
      const mx = -usableW * 0.5 + (usableW * m) / L.panelCount;
      const mullion = markNamedPart(makeMesh(`board_mullion_${m}`, mullionGeo, matDarkWood));
      mullion.position.set(mx, L.boardCenterRelY, slateFrontZ + mullionD * 0.5 - 0.004 * S);
      boardSwingPivot.add(mullion);
    }
    mullionGeo.dispose();
  }

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.068 * S, L.crownH, L.boardD + 0.030 * S, 0.012 * S, {
    segments: bevSeg, smoothness: smooth
  }));
  const crownMesh = markNamedPart(makeMesh('menu_board_crown', crownGeo, matDarkWood));
  crownMesh.position.set(0, L.boardTopRelY + L.crownH * 0.5 - 0.006 * S, 0.004 * S);
  boardSwingPivot.add(crownMesh);
  crownGeo.dispose();

  const crestPts = [
    [-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, 0.062 * S],
    [0.06 * S, 0.094 * S], [-0.06 * S, 0.094 * S], [-0.16 * S, 0.062 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.034 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: bevSeg
  }));
  const crestMesh = markNamedPart(makeMesh('menu_board_crest', crestGeo, matDarkWood));
  crestMesh.position.set(0, L.boardTopRelY + L.crownH - 0.014 * S, 0.004 * S);
  boardSwingPivot.add(crestMesh);
  crestGeo.dispose();

  const rBadge = 0.036 * S;
  const badgeGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rBadge, rBadge, 0.014 * S, 16));
  badgeGeo.rotateX(Math.PI * 0.5);
  const badgeMesh = makeMesh('crest_brass_medallion', badgeGeo, matBrass);
  badgeMesh.position.set(0, L.boardTopRelY + L.crownH + 0.032 * S, 0.022 * S);
  boardSwingPivot.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_crest_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2514';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('crest_badge_art', badgeMesh, matBadgeDecal, [rBadge * 1.72, rBadge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: boardSwingPivot
  });

  const trayD = 0.068 * S;
  const trayH = 0.028 * S;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.036 * S, trayH, trayD, 0.008 * S, {
    segments: bevSeg, smoothness: smooth
  }));
  const trayMesh = markNamedPart(makeMesh('chalk_tray_ledge', trayGeo, matDarkWood));
  trayMesh.position.set(0, L.boardCenterRelY - L.boardH * 0.5 + trayH * 0.5, L.boardD * 0.5 + trayD * 0.5 - 0.014 * S);
  boardSwingPivot.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = makeRoundedBox(L.boardW + 0.028 * S, 0.014 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const trayLip = makeMesh('chalk_tray_lip', trayLipGeo, matDarkWood);
  trayLip.position.set(0, L.trayTopRelY + 0.004 * S, L.boardD * 0.5 + trayD - 0.020 * S);
  boardSwingPivot.add(trayLip);
  trayLipGeo.dispose();

  const rChalk = 0.0075 * S;
  const chalkGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.072 * S, 8);
  chalkGeo.rotateZ(Math.PI * 0.5);
  for (const [ci, cxOff, cMat] of [[1, -0.18 * S, matChalkWhite], [2, -0.07 * S, matChalkGold], [3, 0.04 * S, matChalkWhite]]) {
    const chalk = makeMesh(`chalk_stick_${ci}`, chalkGeo, cMat);
    chalk.position.set(cxOff, L.trayTopRelY + rChalk - 0.002 * S, L.boardD * 0.5 + 0.024 * S);
    chalk.rotation.y = (rand() - 0.5) * 0.14;
    boardSwingPivot.add(chalk);
  }
  chalkGeo.dispose();

  const eraserWoodGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.034 * S, 0.005 * S, { segments: 1, smoothness: 2.2 });
  const eraserFeltGeo = makeRoundedBox(0.110 * S, 0.014 * S, 0.032 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const eraserX = L.boardW * 0.28;
  const eraserZ = L.boardD * 0.5 + 0.024 * S;
  const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matFelt);
  eraserFelt.position.set(eraserX, L.trayTopRelY + 0.006 * S, eraserZ);
  eraserFelt.rotation.y = -0.06;
  boardSwingPivot.add(eraserFelt);
  const eraserTop = markNamedPart(makeMesh('chalk_eraser_handle', eraserWoodGeo, matWood));
  eraserTop.position.set(eraserX, L.trayTopRelY + 0.019 * S, eraserZ);
  eraserTop.rotation.y = -0.06;
  boardSwingPivot.add(eraserTop);
  eraserWoodGeo.dispose();
  eraserFeltGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.boardD + 0.014 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5
  }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cPlate = makeMesh(`board_corner_plate_${cTag}`, cornerBracketGeo, matBrass);
      cPlate.position.set(
        sx * (L.boardW * 0.5 - 0.028 * S),
        L.boardCenterRelY + sy * (L.boardH * 0.5 - 0.028 * S),
        0
      );
      boardSwingPivot.add(cPlate);

      const cRivet = makeMesh(`board_corner_rivet_${cTag}`, boltGeo, matIron);
      cRivet.position.set(
        sx * (L.boardW * 0.5 - 0.028 * S),
        L.boardCenterRelY + sy * (L.boardH * 0.5 - 0.028 * S),
        L.boardD * 0.5 + 0.009 * S
      );
      boardSwingPivot.add(cRivet);
    }
  }
  cornerBracketGeo.dispose();
  boltGeo.dispose();

  const battenGeo = makeRoundedBox(L.boardW - 0.14 * S, 0.052 * S, 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.3 });
  for (const [bi, byOff] of [[1, L.boardH * 0.28], [2, -L.boardH * 0.28]]) {
    const batten = makeMesh(`board_rear_batten_${bi}`, battenGeo, matDarkWood);
    batten.position.set(0, L.boardCenterRelY + byOff, -L.boardD * 0.5 - 0.006 * S);
    boardSwingPivot.add(batten);
  }
  battenGeo.dispose();

  const PANEL_CONTENT = [
    {
      title: 'COFFEE BAR',
      items: [
        ['ESPRESSO', '$3.50'],
        ['CAPPUCCINO', '$4.50'],
        ['MATCHA LATTE', '$5.00'],
        ['FLAT WHITE', '$4.25'],
        ['COLD BREW', '$4.75']
      ],
      footer: 'FRESH ROASTED DAILY'
    },
    {
      title: 'ARTISAN BAKERY',
      items: [
        ['CROISSANT', '$3.75'],
        ['SOURDOUGH', '$6.00'],
        ['CINNAMON ROLL', '$4.25'],
        ['BERRY TART', '$5.50'],
        ['ALMOND BUN', '$4.00']
      ],
      footer: 'BAKED EVERY MORNING'
    },
    {
      title: 'SEASONAL SIPS',
      items: [
        ['HONEY OAT', '$5.50'],
        ['SPICED CHAI', '$4.75'],
        ['YUZU TONIC', '$5.25'],
        ['AFFOGATO', '$6.25'],
        ['ICED MOCHA', '$5.00']
      ],
      footer: 'LIMITED EDITION'
    }
  ];

  const usableSpanW = L.boardW - L.frameBorder * 2;
  const singleSlotW = usableSpanW / L.panelCount;
  const decalW = singleSlotW - (L.panelCount >= 2 ? 0.052 * S : 0.040 * S);
  const decalH = innerH - 0.048 * S;

  for (let p = 0; p < L.panelCount; p++) {
    const content = PANEL_CONTENT[p % PANEL_CONTENT.length];
    const matPanelDecal = makeCanvasDecal(`mat_menu_panel_decal_${p + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(244, 241, 232, 0.45)';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = 'rgba(242, 193, 78, 0.65)';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(28, 28, w - 56, h - 56);

      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(content.title, w * 0.5, 76, w - 88);

      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(64, 108);
      ctx2d.lineTo(w - 64, 108);
      ctx2d.stroke();

      ctx2d.font = 'bold 28px Arial, sans-serif';
      content.items.forEach(([itemName, price], idx) => {
        const y = 162 + idx * 54;
        ctx2d.fillStyle = '#F6F3EB';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(itemName, 46, y, w * 0.60);
        ctx2d.fillStyle = '#FFD166';
        ctx2d.textAlign = 'right';
        ctx2d.fillText(price, w - 46, y, w * 0.24);
      });

      ctx2d.fillStyle = 'rgba(244, 241, 232, 0.78)';
      ctx2d.font = 'italic 22px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(content.footer, w * 0.5, h - 54, w - 92);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

    const centerX = -usableSpanW * 0.5 + singleSlotW * (p + 0.5);
    mountSurfaceDecal(`menu_panel_text_${p + 1}`, slateMesh, matPanelDecal, [decalW, decalH], {
      face: '+z',
      offsetUV: [centerX, 0],
      surfaceOffset: 0.0045 * S,
      parent: boardSwingPivot
    });
  }

  if (hasSpecialsBanner) {
    const subFrameGeo = makeRecessedPanel(L.subW, L.subH, L.subD, 0.028 * S, 0.014 * S, 0.007 * S, {
      face: '+z'
    });
    const subFrameMesh = markNamedPart(makeMesh('specials_banner_frame', subFrameGeo, matDarkWood));
    subFrameMesh.position.set(0, L.subCenterRelY, 0);
    boardSwingPivot.add(subFrameMesh);
    subFrameGeo.dispose();

    const subSlateGeo = makeRoundedBox(L.subW - 0.048 * S, L.subH - 0.048 * S, 0.008 * S, 0.003 * S, {
      segments: 1, smoothness: 2.2, flatAxes: ['z']
    });
    const subSlateMesh = makeMesh('specials_banner_slate', subSlateGeo, matSlate);
    subSlateMesh.position.set(0, L.subCenterRelY, L.subD * 0.5 - 0.014 * S + 0.004 * S);
    boardSwingPivot.add(subSlateMesh);
    subSlateGeo.dispose();

    const matSpecialsDecal = makeCanvasDecal('mat_specials_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(242, 193, 78, 0.80)';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText("TODAY'S SPECIAL: CARAMEL LATTE", w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.86, metalness: 0.0 });

    mountSurfaceDecal('specials_banner_text', subSlateMesh, matSpecialsDecal, [L.subW - 0.072 * S, L.subH - 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: boardSwingPivot
    });

    const subTopY = L.subCenterRelY + L.subH * 0.5;
    const mainBotY = L.boardCenterRelY - L.boardH * 0.5;
    for (const sx of [-1, 1]) {
      const scx = sx * L.subChainX;
      const tag = sx > 0 ? 'l' : 'r';

      const topEye = makeMesh(`sub_top_eye_${tag}`, eyeBoltGeo, matBrass);
      topEye.position.set(scx, mainBotY - 0.014 * S, 0);
      boardSwingPivot.add(topEye);

      const botEye = makeMesh(`sub_bot_eye_${tag}`, eyeBoltGeo, matBrass);
      botEye.position.set(scx, subTopY + 0.014 * S, 0);
      boardSwingPivot.add(botEye);

      const midLink = makeMesh(`sub_chain_link_${tag}`, linkGeo, matIron);
      midLink.position.set(scx, (mainBotY + subTopY) * 0.5, 0);
      midLink.rotation.y = Math.PI * 0.5;
      midLink.scale.set(0.75, 1.15, 1.0);
      boardSwingPivot.add(midLink);
    }
  }

  linkGeo.dispose();
  eyeBoltGeo.dispose();
  eyeStemGeo.dispose();

  addSocket('wall_mount', animGroup, [0, L.barY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', boardSwingPivot, [0, L.boardTopRelY + L.crownH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', boardSwingPivot, [-L.boardW * 0.28, L.trayTopRelY, L.boardD * 0.5 + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(boardSwingPivot, {
    name: 'col_menu_board',
    type: 'box',
    parentNode: boardSwingPivot,
    layer: 'prop'
  });
  addAutoCollider(bracketGroup, {
    name: 'col_wall_brackets',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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