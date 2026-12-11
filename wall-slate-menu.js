// Asset: wall_slate_menu | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan bistro slate menu board with optional twin gooseneck sconce lamps and chalk tray.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back (+Z front)

export const meta = {
  id: 'wall_slate_menu',
  name: 'Wall Slate Menu',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_wall', 'readable_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['cafe', 'bistro', 'menu', 'slate', 'chalkboard', 'signage', 'wall', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the crown cornice for small decorative props or potted plants',
    slot_1: 'Upper-right frame anchor for hanging daily tags or small charms',
    slot_2: 'Lower chalk ledge resting surface for small café props or cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_oak',
      options: ['bistro_oak', 'espresso_walnut', 'nordic_pine']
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
      min: 0.84,
      max: 1.76,
      step: 0.04
    },
    hasTopLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTray: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Bistro Menu',
      values: { colorway: 'bistro_oak', accentColor: '', boardWidth: 1.24, hasTopLamps: true, hasChalkTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Board',
      values: { colorway: 'nordic_pine', accentColor: '', boardWidth: 0.84, hasTopLamps: false, hasChalkTray: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Roastery Menu',
      values: { colorway: 'espresso_walnut', accentColor: '', boardWidth: 1.76, hasTopLamps: true, hasChalkTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'espresso_walnut', accentColor: '#FF9E2C', boardWidth: 1.36, hasTopLamps: true, hasChalkTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Trayless Illuminated Menu',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', boardWidth: 1.12, hasTopLamps: true, hasChalkTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sidewalk_chalk_aframe',
    'cafe_pendant_lamp',
    'wooden_menu_stand',
    'hanging_bakery_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_oak', 'espresso_walnut', 'nordic_pine'], 'bistro_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.84, 1.76, 1.24);
  const hasTopLamps = options.hasTopLamps !== undefined ? Boolean(options.hasTopLamps) : true;
  const hasChalkTray = options.hasChalkTray !== undefined ? Boolean(options.hasChalkTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopLamps, hasChalkTray, nightMode, scale: scaleVal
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
    bistro_oak:      { wood: '#9C6B3F', trim: '#6E4726', slate: '#2A3038', brass: '#D4A24C', iron: '#3A414A', bulb: '#FF9E2C', note: '#FFF6E5' },
    espresso_walnut: { wood: '#5C3A24', trim: '#3D2516', slate: '#232830', brass: '#DEAE54', iron: '#2C313A', bulb: '#FFB347', note: '#F7EBD2' },
    nordic_pine:     { wood: '#C49A6C', trim: '#8F6842', slate: '#2E3640', brass: '#C99E4E', iron: '#444C56', bulb: '#FFD166', note: '#FFFDF7' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_oak;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.86 * S;
  const frameD = 0.056 * S;
  const frameBorder = 0.072 * S;
  const recessD = 0.028 * S;
  const backThick = 0.018 * S;
  const cleatD = 0.014 * S;
  const centerY = 0;
  const topY = centerY + boardH * 0.5;
  const botY = centerY - boardH * 0.5;
  const frameCenterZ = cleatD + backThick + frameD * 0.5 - 0.008 * S;
  const frameFrontZ = frameCenterZ + frameD * 0.5;
  const recessFloorZ = frameFrontZ - recessD;
  const slateThick = 0.016 * S;
  const slateFrontZ = recessFloorZ + slateThick - 0.004 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const crownH = 0.044 * S;
  const crownD = frameD + 0.032 * S;
  const trayW = boardW + 0.04 * S;
  const trayD = 0.095 * S;
  const trayH = 0.032 * S;
  const rRivet = 0.0095 * S;
  const rBulb = 0.026 * S;
  const rChalk = 0.0085 * S;

  const L = strictLayout({
    S, boardW, boardH, frameD, frameBorder, recessD, backThick, cleatD,
    centerY, topY, botY, frameCenterZ, frameFrontZ, recessFloorZ,
    slateThick, slateFrontZ, innerW, innerH, crownH, crownD,
    trayW, trayD, trayH, rRivet, rBulb, rChalk
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_menu_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matTrim = makeMat('mat_menu_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matSlate = makeMat('mat_menu_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_menu_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_menu_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'cloth_accent', {
    color: '#F6F2E8', roughness: 0.90, metalness: 0.0
  });
  const matChalkTint = makeMat('mat_chalk_tint', 'cloth_accent', {
    color: '#E8927C', roughness: 0.89, metalness: 0.0
  });
  const matEraserFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: '#3E424B', roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matNotePaper = makeMat('mat_special_note', 'cloth_accent', {
    color: pal.note, roughness: 0.84, metalness: 0.0
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.18,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_oak;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_menu_wood) matByName.mat_menu_wood.color.set(p.wood);
    if (matByName.mat_menu_trim) matByName.mat_menu_trim.color.set(p.trim);
    if (matByName.mat_menu_slate) matByName.mat_menu_slate.color.set(p.slate);
    if (matByName.mat_menu_brass) matByName.mat_menu_brass.color.set(p.brass);
    if (matByName.mat_menu_iron) matByName.mat_menu_iron.color.set(p.iron);
    if (matByName.mat_special_note) matByName.mat_special_note.color.set(p.note);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.18);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.55);
    }
  });

  // 1. Rear wall-mount cleat & backing board (back-3/4 craftsmanship)
  const backBoardGeo = makeRoundedBox(L.boardW - 0.036 * S, L.boardH - 0.036 * S, L.backThick, 0.008 * S, 2, smoothVal);
  const backBoard = markNamedPart(makeMesh('menu_back_board', backBoardGeo, matTrim));
  backBoard.position.set(0, L.centerY, L.cleatD + L.backThick * 0.5 - 0.003 * S);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.052 * S, L.cleatD, 0.004 * S, 1, 2.8));
  for (const [tag, cy] of [['top', L.topY - 0.14 * S], ['bot', L.botY + 0.14 * S]]) {
    const cleat = makeMesh(`wall_cleat_${tag}`, cleatGeo, matIron);
    cleat.position.set(0, cy, L.cleatD * 0.5);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`wall_hang_ring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matBrass);
    ring.position.set(sx * (L.boardW * 0.34), L.topY - 0.095 * S, L.cleatD * 0.55);
    animGroup.add(ring);
  }
  dRingGeo.dispose();

  // 2. Primary recessed wooden frame + recessed matte slate chalkboard
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessD, 0.011 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('menu_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.centerY, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const slateGeo = makeRoundedBox(L.innerW + 0.014 * S, L.innerH + 0.014 * S, L.slateThick, 0.004 * S, 1, 2.6);
  const slateMesh = markNamedPart(makeMesh('slate_board', slateGeo, matSlate));
  slateMesh.position.set(0, L.centerY, L.recessFloorZ + L.slateThick * 0.5 - 0.004 * S);
  animGroup.add(slateMesh);
  slateGeo.dispose();

  // 3. Crown cornice header, fillet trim, and bottom apron
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.076 * S, L.crownH, L.crownD, 0.010 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('crown_header', crownGeo, matTrim));
  crownMesh.position.set(0, L.topY + L.crownH * 0.5 - 0.008 * S, L.frameCenterZ + 0.012 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const filletGeo = makeRoundedBox(L.boardW + 0.032 * S, 0.022 * S, L.frameD + 0.014 * S, 0.006 * S, 1, smoothVal);
  const filletMesh = makeMesh('crown_fillet', filletGeo, matWood);
  filletMesh.position.set(0, L.topY - 0.006 * S, L.frameCenterZ + 0.006 * S);
  animGroup.add(filletMesh);
  filletGeo.dispose();

  const apronGeo = makeRoundedBox(L.boardW + 0.024 * S, 0.028 * S, L.frameD + 0.012 * S, 0.007 * S, 1, smoothVal);
  const apronMesh = makeMesh('bottom_apron_trim', apronGeo, matTrim);
  apronMesh.position.set(0, L.botY - 0.006 * S, L.frameCenterZ + 0.005 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // 4. Chunky brass L-brackets, domed rivets, and top brass crest plaque
  const bracketPts = [
    [0, 0], [0.095 * S, 0], [0.095 * S, -0.028 * S],
    [0.028 * S, -0.028 * S], [0.028 * S, -0.095 * S], [0, -0.095 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const corners = [
    ['tl', -1, 1, 0],
    ['tr', 1, 1, -Math.PI * 0.5],
    ['br', 1, -1, Math.PI],
    ['bl', -1, -1, Math.PI * 0.5]
  ];
  for (const [cTag, sx, sy, rotZ] of corners) {
    const bx = sx * (L.boardW * 0.5 - 0.008 * S);
    const by = L.centerY + sy * (L.boardH * 0.5 - 0.008 * S);
    const brk = makeMesh(`corner_bracket_${cTag}`, bracketGeo, matBrass);
    brk.rotation.z = rotZ;
    brk.position.set(bx, by, L.frameFrontZ + 0.004 * S);
    animGroup.add(brk);

    const r1 = makeMesh(`corner_rivet_${cTag}_a`, rivetGeo, matBrass);
    r1.position.set(bx - sx * 0.068 * S, by - sy * 0.014 * S, L.frameFrontZ + 0.012 * S);
    animGroup.add(r1);

    const r2 = makeMesh(`corner_rivet_${cTag}_b`, rivetGeo, matBrass);
    r2.position.set(bx - sx * 0.014 * S, by - sy * 0.068 * S, L.frameFrontZ + 0.012 * S);
    animGroup.add(r2);
  }
  bracketGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const crestMesh = markNamedPart(makeMesh('top_crest_plate', crestGeo, matBrass));
  crestMesh.position.set(0, L.topY - L.frameBorder * 0.5, L.frameFrontZ + 0.005 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  for (const sx of [-1, 1]) {
    const cr = makeMesh(`crest_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    cr.position.set(sx * 0.098 * S, L.topY - L.frameBorder * 0.5, L.frameFrontZ + 0.012 * S);
    animGroup.add(cr);
  }
  rivetGeo.dispose();

  // 5. Crisp 512px chalk menu decal mounted directly on the slate
  const matMenuDecal = makeCanvasDecal('mat_menu_chalk_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    // Subtle chalk dust vignette border
    ctx2d.strokeStyle = 'rgba(246, 242, 232, 0.85)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(246, 242, 232, 0.45)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Header
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('CAFE MENU', w * 0.5, 68, w - 84);

    // Gold chalk divider + steam cup emblem
    ctx2d.strokeStyle = '#E8C068';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(54, 102);
    ctx2d.lineTo(w * 0.5 - 32, 102);
    ctx2d.moveTo(w * 0.5 + 32, 102);
    ctx2d.lineTo(w - 54, 102);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8C068';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 102, 7, 0, Math.PI * 2);
    ctx2d.fill();

    // Two-column menu items
    const leftItems = [
      ['ESPRESSO', '3.50'],
      ['FLAT WHITE', '4.25'],
      ['CARAMEL LATTE', '4.75'],
      ['COLD BREW', '4.50']
    ];
    const rightItems = [
      ['CROISSANT', '3.25'],
      ['CINNAMON ROLL', '3.75'],
      ['BERRY TART', '4.50'],
      ['CHAI TEA', '3.90']
    ];

    const colMid = w * 0.5;
    ctx2d.strokeStyle = 'rgba(246, 242, 232, 0.35)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(colMid, 128);
    ctx2d.lineTo(colMid, 316);
    ctx2d.stroke();

    ctx2d.font = 'bold 19px sans-serif';
    for (let i = 0; i < leftItems.length; i++) {
      const yRow = 152 + i * 44;
      ctx2d.fillStyle = '#F6F2E8';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(leftItems[i][0], 46, yRow, 134);
      ctx2d.fillStyle = '#F2C97D';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(leftItems[i][1], colMid - 18, yRow, 56);

      ctx2d.fillStyle = '#F6F2E8';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(rightItems[i][0], colMid + 18, yRow, 134);
      ctx2d.fillStyle = '#F2C97D';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(rightItems[i][1], w - 46, yRow, 56);
    }

    // Footer banner
    ctx2d.fillStyle = '#E8927C';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('* FRESH ROASTED DAILY *', w * 0.5, 344, w - 96);
  }, { width: 512, height: 384, roughness: 0.85, metalness: 0.02, transparent: true, alphaTest: 0.12 });

  mountSurfaceDecal('menu_chalk_decal', slateMesh, matMenuDecal, [L.innerW * 0.92, L.innerH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Optional Structure 1: Twin Gooseneck Brass Sconce Lamps
  if (hasTopLamps) {
    const mountPlateGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.032 * S, 0.008 * S],
      [0.022 * S, 0.014 * S], [0.015 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const shadeGeo = makeLatheProfile([
      [0, 0.088 * S], [0.018 * S, 0.088 * S], [0.024 * S, 0.072 * S],
      [0.056 * S, 0.036 * S], [0.078 * S, 0.006 * S], [0.080 * S, 0],
      [0.072 * S, 0], [0.050 * S, 0.032 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
    ], 18);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
    const collarGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.022 * S, 10);

    const lampXSpan = Math.min(L.boardW * 0.27, 0.42 * S);
    const armYBase = L.topY + L.crownH * 0.48;
    const armZBase = L.frameCenterZ + L.crownD * 0.5 - 0.012 * S;

    for (const [lIdx, sx] of [[1, -1], [2, 1]]) {
      const lx = sx * lampXSpan;
      const plate = makeMesh(`lamp_mount_${lIdx}`, mountPlateGeo, matBrass);
      plate.rotation.x = Math.PI * 0.5;
      plate.position.set(lx, armYBase, armZBase);
      animGroup.add(plate);

      const armPts = [
        [lx, armYBase, armZBase],
        [lx, armYBase + 0.085 * S, armZBase + 0.055 * S],
        [lx, armYBase + 0.112 * S, armZBase + 0.165 * S],
        [lx, armYBase + 0.058 * S, armZBase + 0.228 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.009 * S, 0.010 * S], 14, 10);
      const armMesh = markNamedPart(makeMesh(`lamp_arm_${lIdx}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const tipPos = [lx, armYBase + 0.052 * S, armZBase + 0.228 * S];
      const collar = makeMesh(`lamp_collar_${lIdx}`, collarGeo, matBrass);
      collar.position.set(tipPos[0], tipPos[1] - 0.002 * S, tipPos[2]);
      collar.rotation.x = -0.34;
      animGroup.add(collar);

      const shade = markNamedPart(makeMesh(`lamp_shade_${lIdx}`, shadeGeo, matIron));
      shade.position.set(tipPos[0], tipPos[1] - 0.086 * S, tipPos[2] - 0.026 * S);
      shade.rotation.x = -0.34;
      animGroup.add(shade);

      const bulb = markNamedPart(makeMesh(`lamp_bulb_${lIdx}`, bulbGeo, matBulb, false));
      bulb.position.set(tipPos[0], tipPos[1] - 0.056 * S, tipPos[2] - 0.016 * S);
      animGroup.add(bulb);
    }
    mountPlateGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();
    collarGeo.dispose();
  }

  // 7. Optional Structure 2: Lower Sculpted Chalk Tray, Corbels, Chalks, Eraser & Special Note Clip
  if (hasChalkTray) {
    const trayY = L.botY - L.trayH * 0.5 - 0.006 * S;
    const trayZ = L.frameFrontZ + L.trayD * 0.5 - 0.016 * S;
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('chalk_tray', trayGeo, matWood));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const corbelPts = [
      [0, 0], [0.068 * S, 0], [0.068 * S, -0.014 * S],
      [0.022 * S, -0.052 * S], [0, -0.072 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.018 * S, 0.003 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const corbel = makeMesh(`tray_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matIron);
      corbel.position.set(sx * (L.boardW * 0.34), trayY - L.trayH * 0.5 + 0.006 * S, L.frameFrontZ - 0.008 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const trayFloorY = trayY + L.trayH * 0.5 - 0.014 * S;
    const chalkGeo = new THREE.CylinderGeometry(L.rChalk, L.rChalk, 0.076 * S, 8);
    const chalkSpecs = [
      [-L.boardW * 0.24, 0.004 * S, 0.08, matChalkWhite],
      [-L.boardW * 0.14, -0.008 * S, -0.14, matChalkTint],
      [-L.boardW * 0.05, 0.006 * S, 0.05, matChalkWhite]
    ];
    for (const [ci, spec] of chalkSpecs.entries()) {
      const stick = makeMesh(`chalk_stick_${ci + 1}`, chalkGeo, spec[3]);
      stick.rotation.set(0, spec[2] + (rand() - 0.5) * 0.06, Math.PI * 0.5);
      stick.position.set(spec[0], trayFloorY + L.rChalk * 0.85, trayZ + spec[1]);
      animGroup.add(stick);
    }
    chalkGeo.dispose();

    // Two-piece felt & wood chalkboard eraser
    const eraserX = L.boardW * 0.24;
    const feltGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.4);
    const feltMesh = makeMesh('board_eraser_felt', feltGeo, matEraserFelt);
    feltMesh.position.set(eraserX, trayFloorY + 0.008 * S, trayZ);
    feltMesh.rotation.y = -0.06;
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const eraserWoodGeo = makeRoundedBox(0.118 * S, 0.022 * S, 0.046 * S, 0.006 * S, 1, smoothVal);
    const eraserWood = markNamedPart(makeMesh('board_eraser_wood', eraserWoodGeo, matTrim));
    eraserWood.position.set(eraserX, trayFloorY + 0.024 * S, trayZ);
    eraserWood.rotation.y = -0.06;
    animGroup.add(eraserWood);
    eraserWoodGeo.dispose();

    // Asymmetric focal detail: Brass clip + cream "TODAY'S SPECIAL" pinned card on lower-right frame
    const noteX = L.boardW * 0.34;
    const noteY = L.botY + L.frameBorder * 1.15;
    const noteGeo = makeRoundedBox(0.135 * S, 0.105 * S, 0.006 * S, 0.003 * S, 1, 2.2);
    const noteMesh = markNamedPart(makeMesh('special_note_card', noteGeo, matNotePaper));
    noteMesh.position.set(noteX, noteY, L.slateFrontZ + 0.008 * S);
    noteMesh.rotation.z = -0.08;
    animGroup.add(noteMesh);
    noteGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const clipMesh = makeMesh('special_note_clip', clipGeo, matBrass);
    clipMesh.position.set(noteX + 0.004 * S, noteY + 0.048 * S, L.slateFrontZ + 0.012 * S);
    clipMesh.rotation.z = -0.08;
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topY + L.crownH - 0.008 * S, L.frameCenterZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.boardW * 0.42, L.topY - L.frameBorder * 0.5, L.frameFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, hasChalkTray ? L.botY - 0.014 * S : L.botY + L.frameBorder * 0.4, hasChalkTray ? L.frameFrontZ + L.trayD * 0.5 - 0.016 * S : L.frameFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wall_slate_menu',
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