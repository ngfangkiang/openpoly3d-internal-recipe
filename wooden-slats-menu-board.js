// Asset: wooden_slats_menu_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Artisan wall-mounted wooden slats cafe menu board with brass tracks, chalk ledge & optional canopy lamps.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'wooden_slats_menu_board',
  name: 'Wooden Slats Menu Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_wall', 'signage_display', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['cafe', 'menu', 'wooden', 'slats', 'board', 'signage', 'shop', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting anchor flush against wall plane',
    top_stack: 'Top center rail for small potted plants or cafe ornaments',
    slot_1: 'Right-side chalk tray slot for markers or small cafe props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'walnut_brass', 'nordic_birch']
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
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    slatCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasCanopyLamp: {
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
      label: 'Warm Oak Cafe Board',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 1.10, slatCount: 5, hasCanopyLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Board',
      values: { colorway: 'nordic_birch', accentColor: '', boardWidth: 0.85, slatCount: 4, hasCanopyLamp: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Roastery',
      values: { colorway: 'walnut_brass', accentColor: '', boardWidth: 1.45, slatCount: 7, hasCanopyLamp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lit Bistro Board',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', boardWidth: 1.15, slatCount: 6, hasCanopyLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Slats',
      values: { colorway: 'nordic_birch', accentColor: '#3B8C5A', boardWidth: 1.35, slatCount: 4, hasCanopyLamp: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'a_frame_sidewalk_chalkboard',
    'cafe_pendant_brass_lamp',
    'artisan_espresso_counter_sign',
    'wooden_bakery_display_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'walnut_brass', 'nordic_birch'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.85, 1.45, 1.10);
  const slatCount = clampInt(options.slatCount, 4, 7, 5);
  const hasCanopyLamp = options.hasCanopyLamp !== undefined ? Boolean(options.hasCanopyLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, slatCount, hasCanopyLamp, nightMode, scale: scaleVal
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
    warm_oak: {
      frameWood: '#8B5A32',
      slatWood: '#B57F4B',
      slatAlt: '#A36E3D',
      slate: '#2E343B',
      brass: '#D4A24C',
      iron: '#3A414A',
      chalk: '#FFF6E5',
      felt: '#3B8C5A',
      glow: '#FF9E2C',
      textInk: '#2D1D10'
    },
    walnut_brass: {
      frameWood: '#52341F',
      slatWood: '#754B2E',
      slatAlt: '#663F25',
      slate: '#23272D',
      brass: '#E2B354',
      iron: '#2F3540',
      chalk: '#F7EFE2',
      felt: '#C93B4B',
      glow: '#FFAE42',
      textInk: '#FFF6E5'
    },
    nordic_birch: {
      frameWood: '#C9A477',
      slatWood: '#DFC196',
      slatAlt: '#D2B284',
      slate: '#3D4652',
      brass: '#B89B6A',
      iron: '#48525E',
      chalk: '#FFFDF8',
      felt: '#2F6FD6',
      glow: '#FFE08A',
      textInk: '#36271A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const frameBorder = 0.058 * S;
  const headerH = 0.165 * S;
  const slatH = 0.105 * S;
  const slatGap = 0.026 * S;
  const slatBayPadY = 0.042 * S;
  const slatBayH = slatCount * slatH + (slatCount - 1) * slatGap + slatBayPadY * 2;
  const boardH = frameBorder * 2 + headerH + 0.032 * S + slatBayH;
  const cleatD = 0.018 * S;
  const frameD = 0.056 * S;
  const recessD = 0.022 * S;
  const frameCenterZ = cleatD + frameD * 0.5 - 0.004 * S;
  const frontRimZ = frameCenterZ + frameD * 0.5;
  const recessBackZ = frontRimZ - recessD;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const slateD = 0.008 * S;
  const slateFrontZ = recessBackZ + slateD;
  const railD = 0.012 * S;
  const railX = innerW * 0.37;
  const slatW = innerW - 0.044 * S;
  const slatD = 0.022 * S;
  const slatCenterZ = slateFrontZ + railD + slatD * 0.5 - 0.005 * S;
  const headerW = innerW - 0.036 * S;
  const headerD = 0.026 * S;
  const headerCenterY = boardH - frameBorder - 0.018 * S - headerH * 0.5;
  const headerCenterZ = slateFrontZ + headerD * 0.5 - 0.003 * S;
  const ledgeD = 0.072 * S;
  const ledgeH = 0.026 * S;
  const ledgeCenterY = frameBorder * 0.52;
  const ledgeCenterZ = frontRimZ + ledgeD * 0.5 - 0.010 * S;
  const ledgeTopY = ledgeCenterY + ledgeH * 0.5;

  const L = strictLayout({
    S, boardW, boardH, frameBorder, headerH, slatH, slatGap, slatBayPadY, slatBayH,
    cleatD, frameD, recessD, frameCenterZ, frontRimZ, recessBackZ,
    innerW, innerH, slateD, slateFrontZ, railD, railX, slatW, slatD, slatCenterZ,
    headerW, headerD, headerCenterY, headerCenterZ,
    ledgeD, ledgeH, ledgeCenterY, ledgeCenterZ, ledgeTopY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matFrameWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.frameWood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matSlatWood = makeMat('mat_slat_wood', 'wood_natural', {
    color: pal.slatWood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'none'
  });
  const matSlatAlt = makeMat('mat_slat_alt', 'wood_natural', {
    color: pal.slatAlt, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'none'
  });
  const matSlate = makeMat('mat_back_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matChalk = makeMat('mat_chalk', 'stone_mineral', {
    color: pal.chalk, roughness: 0.90, metalness: 0.0
  });
  const matFelt = makeMat('mat_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLampBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frameWood);
    if (matByName.mat_slat_wood) matByName.mat_slat_wood.color.set(p.slatWood);
    if (matByName.mat_slat_alt) matByName.mat_slat_alt.color.set(p.slatAlt);
    if (matByName.mat_back_slate) matByName.mat_back_slate.color.set(p.slate);
    if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
    if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
    if (matByName.mat_chalk) matByName.mat_chalk.color.set(p.chalk);
    if (matByName.mat_felt) matByName.mat_felt.color.set(p.felt);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.65);
    }
  });

  // 1. Rear French-cleat wall mounting rails & keyhole plates (back_34 craftsmanship)
  const cleatGeo = makeRoundedBox(L.boardW - 0.16 * S, 0.055 * S, L.cleatD, 0.005 * S, 2, smoothVal);
  for (const [ci, cy] of [[1, L.boardH * 0.22], [2, L.boardH * 0.78]]) {
    const cleat = makeMesh(`rear_french_cleat_${ci}`, cleatGeo, matFrameWood);
    cleat.position.set(0, cy, L.cleatD * 0.5);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [ki, ky] of [[1, L.boardH * 0.22], [2, L.boardH * 0.78]]) {
      const plate = makeMesh(`rear_bracket_${sx > 0 ? 'l' : 'r'}_${ki}`, keyholeGeo, matIron);
      plate.position.set(sx * (L.boardW * 0.5 - 0.11 * S), ky, L.cleatD * 0.45);
      animGroup.add(plate);
    }
  }
  keyholeGeo.dispose();

  // 2. Main recessed timber frame & inset matte slate backing panel
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessD, 0.012 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('menu_board_frame', frameGeo, matFrameWood));
  frameMesh.position.set(0, L.boardH * 0.5, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const slateGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, L.slateD, 0.003 * S, 1, 2.5);
  const slateMesh = markNamedPart(makeMesh('menu_slate_backing', slateGeo, matSlate));
  slateMesh.position.set(0, L.boardH * 0.5, L.recessBackZ + L.slateD * 0.5);
  animGroup.add(slateMesh);
  slateGeo.dispose();

  // 3. Brass corner L-brackets & domed rivets
  const cornerW = 0.068 * S;
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerW, cornerW, L.frameD + 0.014 * S, 0.008 * S, 2, 2.6));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.boardW * 0.5 - cornerW * 0.44);
      const cy = L.boardH * 0.5 + sy * (L.boardH * 0.5 - cornerW * 0.44);
      const corner = makeMesh(`frame_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(cx, cy, L.frameCenterZ);
      animGroup.add(corner);

      const rivet = makeMesh(`frame_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rivet.position.set(cx, cy, L.frontRimZ + 0.008 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 4. Sculpted Wooden Header Plaque + 512x128 Artisan Menu Header Decal
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.009 * S, 2, smoothVal));
  const headerMesh = markNamedPart(makeMesh('menu_header_plaque', headerGeo, matSlatAlt));
  headerMesh.position.set(0, L.headerCenterY, L.headerCenterZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_menu_header_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 12, w - 28, h - 24);
    ctx2d.fillStyle = pal.textInk;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROASTERY · MENU', w * 0.5, h * 0.44, w - 64);
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillText('FRESHLY BREWED DAILY', w * 0.5, h * 0.76, w - 80);
  }, { width: 512, height: 128, roughness: 0.58, metalness: 0.08 });
  mountSurfaceDecal('menu_header_decal', headerMesh, matHeaderDecal, [L.headerW * 0.90, L.headerH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Twin Vertical Brass Mounting Rails inside slat bay
  const railH = L.slatBayH - 0.024 * S;
  const railCenterY = L.frameBorder + L.slatBayH * 0.5;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, railH, L.railD + 0.006 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`slat_brass_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass));
    rail.position.set(sx * L.railX, railCenterY, L.slateFrontZ + L.railD * 0.5 - 0.002 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 6. Interchangeable Wooden Menu Slats + Brass Pin Pegs + Per-Slat Menu Typography Decals
  const MENU_ROWS = [
    ['ESPRESSO', '$3.50'],
    ['FLAT WHITE', '$4.50'],
    ['OAT CORTADO', '$4.75'],
    ['MATCHA LATTE', '$5.25'],
    ['COLD BREW', '$4.80'],
    ['BUTTER CROISSANT', '$4.25'],
    ['SPICED CHAI', '$4.90']
  ];

  const rPeg = 0.010 * S;
  const pegGeo = makeLatheProfile([
    [0, 0],
    [rPeg * 0.65, 0],
    [rPeg * 0.65, 0.012 * S],
    [rPeg * 1.15, 0.015 * S],
    [rPeg * 1.15, 0.024 * S],
    [rPeg * 0.72, 0.028 * S],
    [0, 0.028 * S]
  ], 10);
  pegGeo.rotateX(Math.PI * 0.5);

  const slatGeo = makeRoundedBox(L.slatW, L.slatH, L.slatD, 0.008 * S, 2, smoothVal);
  const topSlatY = L.frameBorder + L.slatBayH - L.slatBayPadY - L.slatH * 0.5;

  for (let i = 0; i < slatCount; i++) {
    const sy = topSlatY - i * (L.slatH + L.slatGap);
    const slatMat = i % 2 === 0 ? matSlatWood : matSlatAlt;
    const slatMesh = markNamedPart(makeMesh(`menu_wood_slat_${i + 1}`, slatGeo, slatMat));
    slatMesh.position.set(0, sy, L.slatCenterZ);
    const microTilt = (rand() - 0.5) * 0.018;
    slatMesh.rotation.z = microTilt;
    animGroup.add(slatMesh);

    for (const sx of [-1, 1]) {
      const peg = makeMesh(`slat_${i + 1}_peg_${sx > 0 ? 'l' : 'r'}`, pegGeo, matBrass);
      peg.position.set(sx * L.railX, sy + Math.sin(microTilt) * sx * L.railX, L.slatCenterZ + L.slatD * 0.30);
      animGroup.add(peg);
    }

    const [itemLabel, itemPrice] = MENU_ROWS[i % MENU_ROWS.length];
    const matRowDecal = makeCanvasDecal(`mat_slat_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = pal.textInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(itemLabel, 44, h * 0.52, w * 0.58);
      ctx2d.textAlign = 'right';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.fillText(itemPrice, w - 44, h * 0.52, w * 0.26);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 3;
      ctx2d.setLineDash([5, 7]);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.64, h * 0.56);
      ctx2d.lineTo(w * 0.74, h * 0.56);
      ctx2d.stroke();
    }, { width: 512, height: 80, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal(`slat_text_${i + 1}`, slatMesh, matRowDecal, [L.slatW * 0.76, L.slatH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  slatGeo.dispose();
  pegGeo.dispose();

  // 7. Bottom Chalk Ledge + Front Lip + Eraser & Chalk Sticks (Asymmetric Foreground Detail)
  const ledgeGeo = makeRoundedBox(L.boardW * 0.86, L.ledgeH, L.ledgeD, 0.007 * S, 2, smoothVal);
  const ledgeMesh = markNamedPart(makeMesh('menu_chalk_ledge', ledgeGeo, matFrameWood));
  ledgeMesh.position.set(0, L.ledgeCenterY, L.ledgeCenterZ);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const lipGeo = makeRoundedBox(L.boardW * 0.86, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const lipMesh = makeMesh('menu_chalk_ledge_lip', lipGeo, matBrass);
  lipMesh.position.set(0, L.ledgeTopY + 0.004 * S, L.ledgeCenterZ + L.ledgeD * 0.5 - 0.006 * S);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // Felt-backed wooden eraser on left side of tray
  const eraserX = -L.boardW * 0.26;
  const eraserBodyGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.3);
  const eraserFeltGeo = makeRoundedBox(0.092 * S, 0.012 * S, 0.034 * S, 0.003 * S, 1, 2.4);
  const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matFelt);
  eraserFelt.position.set(eraserX, L.ledgeTopY + 0.004 * S, L.ledgeCenterZ);
  eraserFelt.rotation.y = 0.08;
  animGroup.add(eraserFelt);
  const eraserWood = markNamedPart(makeMesh('chalk_eraser_handle', eraserBodyGeo, matSlatWood));
  eraserWood.position.set(eraserX, L.ledgeTopY + 0.019 * S, L.ledgeCenterZ);
  eraserWood.rotation.y = 0.08;
  animGroup.add(eraserWood);
  eraserBodyGeo.dispose();
  eraserFeltGeo.dispose();

  // Two chalk sticks on right side of tray
  const rChalk = 0.0075 * S;
  const chalkGeo = makeLatheProfile([
    [0, -0.036 * S],
    [rChalk, -0.035 * S],
    [rChalk, 0.035 * S],
    [0, 0.036 * S]
  ], 8);
  chalkGeo.rotateZ(Math.PI * 0.5);
  for (const [chi, cx, cz, ry] of [
    [1, L.boardW * 0.14, L.ledgeCenterZ - 0.006 * S, 0.12],
    [2, L.boardW * 0.24, L.ledgeCenterZ + 0.005 * S, -0.18]
  ]) {
    const chalk = makeMesh(`chalk_stick_${chi}`, chalkGeo, matChalk);
    chalk.position.set(cx, L.ledgeTopY + rChalk - 0.002 * S, cz);
    chalk.rotation.y = ry;
    animGroup.add(chalk);
  }
  chalkGeo.dispose();

  // Asymmetric brass "SPECIAL" corner clip tag at upper-right
  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.048 * S, -0.022 * S], [-0.032 * S, -0.022 * S], [-0.056 * S, 0]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const clipMesh = markNamedPart(makeMesh('special_corner_tag', clipGeo, matBrass));
  clipMesh.position.set(L.boardW * 0.5 - 0.030 * S, L.headerCenterY + L.headerH * 0.32, L.frontRimZ + 0.006 * S);
  clipMesh.rotation.z = -0.14;
  animGroup.add(clipMesh);
  clipGeo.dispose();

  // 8. Optional Overhead Brass Gooseneck Canopy Lamps (structure knob)
  if (hasCanopyLamp) {
    const lampSpanX = L.boardW * 0.28;
    const barY = L.boardH - 0.028 * S;
    const barZ = L.frameCenterZ + 0.006 * S;

    const conduitGeo = makeRoundedBox(lampSpanX * 2 + 0.08 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6);
    const conduit = markNamedPart(makeMesh('lamp_conduit_bar', conduitGeo, matIron));
    conduit.position.set(0, barY + 0.018 * S, barZ);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const rShadeTop = 0.022 * S;
    const rShadeRim = 0.072 * S;
    const shadeGeo = makeLatheProfile([
      [0, 0.055 * S],
      [rShadeTop, 0.052 * S],
      [rShadeTop * 1.25, 0.032 * S],
      [rShadeRim * 0.82, 0.006 * S],
      [rShadeRim, -0.012 * S],
      [rShadeRim * 0.92, -0.015 * S],
      [rShadeTop * 0.85, 0.024 * S],
      [0, 0.026 * S]
    ], 16);

    const rBulb = 0.026 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 8);

    const flangeGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.026 * S, 0.012 * S],
      [0.016 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const lx = sx * lampSpanX;
      const sideTag = sx > 0 ? 'l' : 'r';

      const flange = makeMesh(`lamp_flange_${sideTag}`, flangeGeo, matBrass);
      flange.position.set(lx, L.boardH - 0.006 * S, barZ);
      animGroup.add(flange);

      const rArm = 0.009 * S;
      const armPts = [
        [lx, L.boardH - 0.010 * S, barZ],
        [lx, L.boardH + 0.068 * S, barZ + 0.020 * S],
        [lx, L.boardH + 0.125 * S, barZ + 0.095 * S],
        [lx, L.boardH + 0.132 * S, barZ + 0.185 * S],
        [lx, L.boardH + 0.095 * S, barZ + 0.235 * S],
        [lx, L.boardH + 0.052 * S, barZ + 0.245 * S]
      ];
      const armGeo = makeTaperedTube(armPts, rArm, 14, 8);
      const arm = markNamedPart(makeMesh(`lamp_gooseneck_${sideTag}`, armGeo, matBrass));
      animGroup.add(arm);
      armGeo.dispose();

      const shade = markNamedPart(makeMesh(`lamp_shade_${sideTag}`, shadeGeo, matIron));
      shade.position.set(lx, L.boardH + 0.032 * S, barZ + 0.245 * S);
      shade.rotation.x = -0.36;
      animGroup.add(shade);

      const bulb = makeMesh(`lamp_bulb_${sideTag}`, bulbGeo, matLampBulb, false);
      bulb.position.set(lx, L.boardH + 0.018 * S, barZ + 0.236 * S);
      animGroup.add(bulb);
    }

    shadeGeo.dispose();
    bulbGeo.dispose();
    flangeGeo.dispose();
  }

  // Subtle recessed top under-lip warm LED accent bar (keeps nightMode illuminated even without canopy lamp)
  const ledStripGeo = makeRoundedBox(L.innerW * 0.78, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledStrip = makeMesh('frame_top_led_strip', ledStripGeo, matLampBulb, false);
  ledStrip.position.set(0, L.boardH - L.frameBorder - 0.005 * S, L.frontRimZ - 0.010 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.boardH * 0.5, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.boardH, L.frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.boardW * 0.30, L.ledgeTopY, L.ledgeCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_menu_board',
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