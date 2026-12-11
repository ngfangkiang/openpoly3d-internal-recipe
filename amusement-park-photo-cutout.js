// Asset: amusement_park_photo_cutout | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Classic carnival face-in-hole photo standee with true through-holes, lit marquee header,
// rear A-frame timber easel, optional kids' step stool, and asymmetric balloon/sign accents.

export const meta = {
  id: 'amusement_park_photo_cutout',
  name: 'Amusement Park Photo Cutout',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'photo_standee', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'fairground', 'photo_cutout', 'standee', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Photographer standing point in front of the cutout board facing +Z',
    slot_1: 'Primary visitor standing spot behind the left or center face cutout',
    slot_2: 'Secondary visitor standing spot behind the right face cutout or step stool',
    top_stack: 'Top center of the arched marquee header for flags, mascots, or vfx'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'pastel_boardwalk', 'starlight_circus']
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
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    cutoutCount: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['dual', 'single']
    },
    hasStepStool: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Dual Standee',
      values: { colorway: 'carnival_red', accentColor: '', boardWidth: 1.50, cutoutCount: 'dual', hasStepStool: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Boardwalk Solo Cutout',
      values: { colorway: 'pastel_boardwalk', accentColor: '', boardWidth: 1.15, cutoutCount: 'single', hasStepStool: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Starlight Park Standee',
      values: { colorway: 'starlight_circus', accentColor: '', boardWidth: 1.80, cutoutCount: 'dual', hasStepStool: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Lit Carnival Marquee',
      values: { colorway: 'starlight_circus', accentColor: '#FF9E2C', boardWidth: 1.55, cutoutCount: 'dual', hasStepStool: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Boardwalk Solo With Step Stool',
      values: { colorway: 'pastel_boardwalk', accentColor: '#FF3B6B', boardWidth: 1.35, cutoutCount: 'single', hasStepStool: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carnival_ticket_booth',
    'fairground_popcorn_cart',
    'amusement_park_trash_bin',
    'festive_bunting_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'pastel_boardwalk', 'starlight_circus'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 1.85, 1.50);
  const cutoutCount = pick(options.cutoutCount, ['dual', 'single'], 'dual');
  const hasStepStool = options.hasStepStool !== undefined ? Boolean(options.hasStepStool) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, cutoutCount, hasStepStool, nightMode, scale: scaleVal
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
    carnival_red: {
      primary: '#C93B4B',
      cream: '#FFF4DE',
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      accent: '#2F6FD6',
      brass: '#D4A24C',
      iron: '#3A414A',
      balloonA: '#FF4F6D',
      balloonB: '#36B5E8',
      balloonC: '#FFC83D',
      bulb: '#FF9E2C',
      bannerTitle: 'FUN FAIR PHOTO'
    },
    pastel_boardwalk: {
      primary: '#3AA6A6',
      cream: '#FFF8EB',
      wood: '#B08257',
      darkWood: '#7A5636',
      accent: '#F26B8A',
      brass: '#DFB35C',
      iron: '#45505C',
      balloonA: '#FF7EA5',
      balloonB: '#FFD166',
      balloonC: '#6EE2C5',
      bulb: '#FFE08A',
      bannerTitle: 'BOARDWALK SNAP'
    },
    starlight_circus: {
      primary: '#2A438A',
      cream: '#F9EEDB',
      wood: '#7E5332',
      darkWood: '#52341E',
      accent: '#C93B4B',
      brass: '#E2B14B',
      iron: '#303744',
      balloonA: '#FF3B6B',
      balloonB: '#00C4E8',
      balloonC: '#FFB732',
      bulb: '#FFAE38',
      bannerTitle: 'STARLIGHT PARK'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const boardW = boardWidth * S;
  const boardH = 1.82 * S;
  const boardD = 0.056 * S;
  const padH = 0.022 * S;
  const skidH = 0.072 * S;
  const skidW = 0.092 * S;
  const skidFrontZ = 0.28 * S;
  const skidRearZ = -0.78 * S;
  const skidLen = skidFrontZ - skidRearZ;
  const skidCenterZ = (skidFrontZ + skidRearZ) * 0.5;
  const skidX = boardW * 0.36;
  const plinthH = 0.095 * S;
  const plinthW = boardW + 0.16 * S;
  const plinthD = 0.20 * S;
  const boardBotY = padH + skidH + plinthH * 0.52;
  const postX = boardW * 0.5 + 0.046 * S;
  const rPost = 0.042 * S;
  const marqueeW = boardW * 0.88;
  const marqueeH = 0.34 * S;
  const marqueeD = 0.11 * S;
  const marqueeCenterY = boardBotY + boardH + 0.11 * S;
  const postTopY = marqueeCenterY + marqueeH * 0.5 + 0.06 * S;
  const rHoleX = 0.138 * S;
  const rHoleY = 0.184 * S;
  const isDual = cutoutCount === 'dual';
  const stoolW = 0.42 * S;
  const stoolH = 0.27 * S;
  const stoolD = 0.28 * S;
  const stoolX = isDual ? Math.min(boardW * 0.15, Math.max(0, skidX - stoolW * 0.5 - skidW * 0.5 - 0.03 * S)) : 0;
  const stoolZ = -0.44 * S;

  const L = strictLayout({
    S, smoothness, boardW, boardH, boardD, padH, skidH, skidW, skidFrontZ, skidRearZ, skidLen, skidCenterZ, skidX,
    plinthH, plinthW, plinthD, boardBotY, postX, rPost, marqueeW, marqueeH, marqueeD, marqueeCenterY, postTopY,
    rHoleX, rHoleY, isDual, hasStepStool, stoolW, stoolH, stoolD, stoolX, stoolZ
  });

  const matWood = makeMat('mat_cutout_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cutout_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matPrimary = makeMat('mat_cutout_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.48, metalness: 0.04, weathering: 'none'
  });
  const matCream = makeMat('mat_cutout_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.54, metalness: 0.02, weathering: 'none'
  });
  const matAccent = makeMat('mat_cutout_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cutout_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cutout_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_cutout_rubber', 'secondary_trim', {
    color: '#2F343C', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBalloonA = makeMat('mat_cutout_balloon_a', 'secondary_trim', {
    color: pal.balloonA, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matBalloonB = makeMat('mat_cutout_balloon_b', 'secondary_trim', {
    color: pal.balloonB, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matBalloonC = makeMat('mat_cutout_balloon_c', 'secondary_trim', {
    color: pal.balloonC, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matBulb = makeMat('mat_cutout_bulb', 'emissive_core', {
    color: '#FFF8E2', roughness: 0.14, metalness: 0.06,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cream;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.primary;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = pal.primary;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.bannerTitle, w * 0.5, h * 0.48, w - 90);
    ctx2d.fillStyle = pal.accent;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('★  STEP BEHIND & SMILE  ★', w * 0.5, h * 0.78, w - 90);
  }, {
    width: 512, height: 160, roughness: 0.42, metalness: 0.05,
    emissive: '#FFF3D6', emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#FFF3D6', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF3D6', nightEmissiveIntensity: 0.42
  });

  const matArtDecal = makeCanvasDecal('mat_cutout_art_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#5EC6F2');
    grad.addColorStop(0.58, '#A9E4F7');
    grad.addColorStop(0.60, '#56A846');
    grad.addColorStop(1, '#3B8C5A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.cream;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.58);
    ctx2d.bezierCurveTo(w * 0.25, h * 0.16, w * 0.42, h * 0.62, w * 0.68, h * 0.24);
    ctx2d.bezierCurveTo(w * 0.82, h * 0.06, w * 0.92, h * 0.42, w, h * 0.48);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.primary;
    ctx2d.lineWidth = 4;
    for (let sx = 40; sx < w; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h * 0.62);
      ctx2d.lineTo(sx, h * 0.36);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.primary;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.72);
    ctx2d.lineTo(w * 0.24, h * 0.44);
    ctx2d.lineTo(w * 0.36, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.cream;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.72);
    ctx2d.lineTo(w * 0.24, h * 0.44);
    ctx2d.lineTo(w * 0.30, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.26, 24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.cream;
    ctx2d.fillRect(w * 0.22, h * 0.78, w * 0.56, h * 0.16);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.22, h * 0.78, w * 0.56, h * 0.16);
    ctx2d.fillStyle = pal.primary;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOUVENIR PHOTO', w * 0.5, h * 0.86, w * 0.50);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DE';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAND HERE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PARK PROP #04', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.22 });

  const matSideSignDecal = makeCanvasDecal('mat_side_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cream;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.primary;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.primary;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMILE!', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_cutout_wood) matByName.mat_cutout_wood.color.set(p.wood);
    if (matByName.mat_cutout_dark_wood) matByName.mat_cutout_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cutout_primary) matByName.mat_cutout_primary.color.set(p.primary);
    if (matByName.mat_cutout_cream) matByName.mat_cutout_cream.color.set(p.cream);
    if (matByName.mat_cutout_accent) matByName.mat_cutout_accent.color.set(p.accent);
    if (matByName.mat_cutout_brass) matByName.mat_cutout_brass.color.set(p.brass);
    if (matByName.mat_cutout_iron) matByName.mat_cutout_iron.color.set(p.iron);
    if (matByName.mat_cutout_balloon_a) matByName.mat_cutout_balloon_a.color.set(p.balloonA);
    if (matByName.mat_cutout_balloon_b) matByName.mat_cutout_balloon_b.color.set(p.balloonB);
    if (matByName.mat_cutout_balloon_c) matByName.mat_cutout_balloon_c.color.set(p.balloonC);
    if (matByName.mat_cutout_bulb) {
      setDayEmissive(matByName.mat_cutout_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_cutout_bulb, bHex, 1.65);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF3D6', 0.0);
      setNightEmissive(matByName.mat_marquee_decal, '#FFF3D6', 0.42);
    }
  });

  // --- Primary Base Skids, Rubber Leveling Pads & Plinth ---
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.014 * S, 2, L.smoothness));
  const padGeo = makeRoundedBox(L.skidW + 0.018 * S, L.padH, 0.13 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matDarkWood));
    skid.position.set(sx * L.skidX, L.padH + L.skidH * 0.5, L.skidCenterZ);
    animGroup.add(skid);

    for (const [pTag, pz] of [['f', L.skidFrontZ - 0.08 * S], ['b', L.skidRearZ + 0.08 * S]]) {
      const pad = makeMesh(`base_pad_${tag}_${pTag}`, padGeo, matRubber);
      pad.position.set(sx * L.skidX, L.padH * 0.5, pz);
      animGroup.add(pad);
    }
  }
  skidGeo.dispose();
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('cutout_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.padH + L.skidH + L.plinthH * 0.42, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeRoundedBox(L.plinthW + 0.016 * S, 0.022 * S, L.plinthD + 0.016 * S, 0.006 * S, 1, 2.4);
  const plinthTrim = makeMesh('cutout_plinth_trim', plinthTrimGeo, matCream);
  plinthTrim.position.set(0, L.padH + L.skidH + L.plinthH * 0.84, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  // --- Main Cutout Board with True Through-Holes ---
  const holeSpecs = L.isDual
    ? [
      { id: 'l', cx: -L.boardW * 0.22, cy: L.boardH * 0.66, rX: L.rHoleX, rY: L.rHoleY, crownColor: matBrass },
      { id: 'r', cx: L.boardW * 0.22, cy: L.boardH * 0.57, rX: L.rHoleX * 0.94, rY: L.rHoleY * 0.94, crownColor: matAccent }
    ]
    : [
      { id: 'c', cx: 0, cy: L.boardH * 0.64, rX: L.rHoleX * 1.06, rY: L.rHoleY * 1.06, crownColor: matBrass }
    ];

  const boardOutline = [
    [-L.boardW * 0.5, 0],
    [L.boardW * 0.5, 0],
    [L.boardW * 0.5, L.boardH * 0.84],
    [L.boardW * 0.43, L.boardH * 0.92],
    [L.boardW * 0.26, L.boardH * 0.98],
    [0, L.boardH],
    [-L.boardW * 0.26, L.boardH * 0.98],
    [-L.boardW * 0.43, L.boardH * 0.92],
    [-L.boardW * 0.5, L.boardH * 0.84]
  ];

  const holePolys = holeSpecs.map((h) => {
    const pts = [];
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([h.cx + Math.cos(a) * h.rX, h.cy + Math.sin(a) * h.rY]);
    }
    return pts;
  });

  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardOutline, L.boardD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.024 * S,
    cornerSegments: 2,
    bevelSegments: 2,
    holes: holePolys
  }));
  const boardMesh = markNamedPart(makeMesh('cutout_main_board', boardGeo, matPrimary));
  boardMesh.position.set(0, L.boardBotY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Front lower painted souvenir artwork decal (strictly below all face cutout holes)
  const lowerArtH = 0.62 * S;
  const lowerArtCenterLocalY = 0.40 * S;
  const lowerOffsetV = lowerArtCenterLocalY - L.boardH * 0.5;
  mountSurfaceDecal('cutout_front_artwork', boardMesh, matArtDecal, [L.boardW * 0.80, lowerArtH], {
    face: '+z',
    offsetUV: [0, lowerOffsetV],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Rear staff/visitor stenciled plate decal (strictly below face cutout holes)
  mountSurfaceDecal('cutout_rear_plate', boardMesh, matRearPlateDecal, [0.36 * S, 0.18 * S], {
    face: '-z',
    offsetUV: [0, -L.boardH * 0.30],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // --- Sculpted Face Hole Trim Rings, 3D Relief Crowns & Bow Ties ---
  const bowWingGeo = makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0.048 * S], [0.105 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  );
  const bowKnotGeo = makeRoundedBox(0.038 * S, 0.042 * S, 0.028 * S, 0.010 * S, 1, 2.3);
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.12 * S, 0], [0.12 * S, 0], [0.145 * S, 0.105 * S],
      [0.065 * S, 0.055 * S], [0, 0.135 * S], [-0.065 * S, 0.055 * S], [-0.145 * S, 0.105 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const h of holeSpecs) {
    const ringPts = [];
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      ringPts.push([
        h.cx + Math.cos(a) * (h.rX + 0.010 * S),
        L.boardBotY + h.cy + Math.sin(a) * (h.rY + 0.010 * S),
        0
      ]);
    }

    const frontRingGeo = makeTaperedTube(
      ringPts.map(([px, py]) => [px, py, L.boardD * 0.5 + 0.006 * S]),
      0.017 * S, 24, 10, { closed: true, profile: 'round' }
    );
    const frontRing = markNamedPart(makeMesh(`hole_rim_front_${h.id}`, frontRingGeo, matCream));
    animGroup.add(frontRing);
    frontRingGeo.dispose();

    const rearRingGeo = makeTaperedTube(
      ringPts.map(([px, py]) => [px, py, -(L.boardD * 0.5 + 0.006 * S)]),
      0.015 * S, 24, 8, { closed: true, profile: 'round' }
    );
    const rearRing = makeMesh(`hole_rim_rear_${h.id}`, rearRingGeo, matWood);
    animGroup.add(rearRing);
    rearRingGeo.dispose();

    const crown = markNamedPart(makeMesh(`hole_crown_${h.id}`, crownGeo, h.crownColor));
    crown.position.set(h.cx, L.boardBotY + h.cy + h.rY + 0.018 * S, L.boardD * 0.5 + 0.014 * S);
    crown.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(crown);

    const bowY = L.boardBotY + h.cy - h.rY - 0.048 * S;
    const bowZ = L.boardD * 0.5 + 0.015 * S;
    const bowL = makeMesh(`hole_bowtie_l_${h.id}`, bowWingGeo, matAccent);
    bowL.position.set(h.cx, bowY, bowZ);
    bowL.rotation.z = Math.PI;
    animGroup.add(bowL);

    const bowR = makeMesh(`hole_bowtie_r_${h.id}`, bowWingGeo, matAccent);
    bowR.position.set(h.cx, bowY, bowZ);
    animGroup.add(bowR);

    const bowKnot = makeMesh(`hole_bowtie_knot_${h.id}`, bowKnotGeo, matBrass);
    bowKnot.position.set(h.cx, bowY, bowZ + 0.006 * S);
    animGroup.add(bowKnot);
  }
  bowWingGeo.dispose();
  bowKnotGeo.dispose();
  crownGeo.dispose();

  // --- Side Carnival Posts, Turned Brass Finials & Corner Brackets ---
  const postH = L.postTopY - (L.padH + L.skidH + L.plinthH * 0.45);
  const postProfile = [
    [0, 0],
    [L.rPost * 1.28, 0],
    [L.rPost * 1.28, 0.06 * S],
    [L.rPost * 1.02, 0.11 * S],
    [L.rPost, postH - 0.14 * S],
    [L.rPost * 1.22, postH - 0.10 * S],
    [L.rPost * 0.85, postH - 0.05 * S],
    [L.rPost * 1.15, postH],
    [0, postH]
  ];
  const postGeo = makeLatheProfile(postProfile, 14);
  const finialProfile = [
    [0, 0],
    [L.rPost * 0.95, 0],
    [L.rPost * 0.62, 0.03 * S],
    [L.rPost * 1.38, 0.085 * S],
    [L.rPost * 1.32, 0.135 * S],
    [L.rPost * 0.48, 0.18 * S],
    [0, 0.21 * S]
  ];
  const finialGeo = makeLatheProfile(finialProfile, 14);
  const collarRingGeo = new THREE.TorusGeometry(L.rPost * 1.12, 0.011 * S, 8, 14);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.boardD + 0.022 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`side_post_${tag}`, postGeo, matCream));
    post.position.set(sx * L.postX, L.padH + L.skidH + L.plinthH * 0.45, 0);
    animGroup.add(post);

    const finial = markNamedPart(makeMesh(`side_finial_${tag}`, finialGeo, matBrass));
    finial.position.set(sx * L.postX, L.postTopY - 0.01 * S, 0);
    animGroup.add(finial);

    for (const cy of [L.boardBotY + 0.36 * S, L.boardBotY + 1.05 * S, L.boardBotY + 1.62 * S]) {
      const collar = makeMesh(`post_collar_${tag}_${Math.round(cy * 100)}`, collarRingGeo, matPrimary);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(sx * L.postX, cy, 0);
      animGroup.add(collar);
    }

    for (const [bTag, by] of [['bot', L.boardBotY + 0.06 * S], ['top', L.boardBotY + L.boardH * 0.78]]) {
      const br = makeMesh(`corner_bracket_${tag}_${bTag}`, bracketGeo, matBrass);
      br.position.set(sx * (L.boardW * 0.5 - 0.03 * S), by, 0);
      animGroup.add(br);

      const rvF = makeMesh(`corner_rivet_${tag}_${bTag}_f`, rivetGeo, matIron);
      rvF.position.set(sx * (L.boardW * 0.5 - 0.03 * S), by, L.boardD * 0.5 + 0.014 * S);
      animGroup.add(rvF);
    }
  }
  postGeo.dispose();
  finialGeo.dispose();
  collarRingGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // --- Arched Marquee Header, Recessed Frame, Bulbs & Bunting ---
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.022 * S, 2, L.smoothness));
  const marqueeMesh = markNamedPart(makeMesh('marquee_header_body', marqueeGeo, matPrimary));
  marqueeMesh.position.set(0, L.marqueeCenterY, 0);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const marqueeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW + 0.08 * S, 0.044 * S, L.marqueeD + 0.045 * S, 0.012 * S, 2, L.smoothness));
  const marqueeCap = markNamedPart(makeMesh('marquee_header_cap', marqueeCapGeo, matBrass));
  marqueeCap.position.set(0, L.marqueeCenterY + L.marqueeH * 0.5 + 0.012 * S, 0);
  animGroup.add(marqueeCap);
  marqueeCapGeo.dispose();

  const marqueeRecessGeo = makeRecessedPanel(
    L.marqueeW - 0.06 * S, L.marqueeH - 0.06 * S, 0.032 * S, 0.028 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }
  );
  const marqueeRecess = markNamedPart(makeMesh('marquee_front_frame', marqueeRecessGeo, matBrass));
  marqueeRecess.position.set(0, L.marqueeCenterY, L.marqueeD * 0.5 + 0.012 * S);
  animGroup.add(marqueeRecess);
  marqueeRecessGeo.dispose();

  mountSurfaceDecal('marquee_banner_text', marqueeRecess, matMarqueeDecal, [L.marqueeW - 0.13 * S, L.marqueeH - 0.13 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Marquee incandescent bulbs (top & bottom border)
  const socketGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.018 * S, 8);
  const bulbGeo = new THREE.SphereGeometry(0.021 * S, 10, 8);
  const bulbCols = 6;
  const bulbSpanX = L.marqueeW * 0.44;
  for (let i = 0; i < bulbCols; i++) {
    const t = bulbCols > 1 ? i / (bulbCols - 1) : 0.5;
    const bx = -bulbSpanX + t * bulbSpanX * 2;
    for (const [rowTag, by] of [['top', L.marqueeCenterY + L.marqueeH * 0.5 - 0.012 * S], ['bot', L.marqueeCenterY - L.marqueeH * 0.5 + 0.012 * S]]) {
      const sock = makeMesh(`marquee_socket_${rowTag}_${i}`, socketGeo, matBrass);
      sock.rotation.x = Math.PI * 0.5;
      sock.position.set(bx, by, L.marqueeD * 0.5 + 0.024 * S);
      animGroup.add(sock);

      const bulb = makeMesh(`marquee_bulb_${rowTag}_${i}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, L.marqueeD * 0.5 + 0.042 * S);
      animGroup.add(bulb);
    }
  }
  socketGeo.dispose();
  bulbGeo.dispose();

  // Top decorative carnival pennant bunting bridging marquee to side posts
  const pennantGeo = makeBeveledExtrude(
    [[-0.044 * S, 0], [0.044 * S, 0], [0, -0.095 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const buntCount = 7;
  for (let i = 0; i < buntCount; i++) {
    const u = (i + 0.5) / buntCount;
    const px = -L.marqueeW * 0.42 + u * L.marqueeW * 0.84;
    const matFlag = i % 2 === 0 ? matAccent : matCream;
    const flag = makeMesh(`marquee_pennant_${i}`, pennantGeo, matFlag);
    flag.position.set(px, L.marqueeCenterY - L.marqueeH * 0.5 - 0.004 * S, L.marqueeD * 0.5 + 0.006 * S);
    flag.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(flag);
  }
  pennantGeo.dispose();

  // --- Rear A-Frame Timber Easel, Battens & Optional Kids' Step Stool ---
  const battenGeo = makeRoundedBox(L.boardW * 0.90, 0.058 * S, 0.032 * S, 0.008 * S, 1, 2.5);
  for (const [bTag, by] of [
    ['bot', L.boardBotY + 0.16 * S],
    ['mid', L.boardBotY + 0.64 * S],
    ['top', L.boardBotY + L.boardH * 0.87]
  ]) {
    const batten = markNamedPart(makeMesh(`rear_batten_${bTag}`, battenGeo, matDarkWood));
    batten.position.set(0, by, -(L.boardD * 0.5 + 0.015 * S));
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.095 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const rearBraceTopY = L.boardBotY + L.boardH * 0.84;
  const rearBraceBotY = L.padH + L.skidH * 0.72;
  const rearBraceBotZ = L.skidRearZ + 0.11 * S;
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const hx = sx * L.skidX;
    const hTop = makeMesh(`rear_hinge_top_${tag}`, hingeBlockGeo, matIron);
    hTop.position.set(hx, rearBraceTopY, -(L.boardD * 0.5 + 0.022 * S));
    animGroup.add(hTop);

    const hBot = makeMesh(`rear_hinge_bot_${tag}`, hingeBlockGeo, matIron);
    hBot.position.set(hx, rearBraceBotY + 0.02 * S, rearBraceBotZ);
    animGroup.add(hBot);

    const strut = markNamedPart(makeStrutBetween(
      `rear_easel_strut_${tag}`,
      [hx, rearBraceTopY, -(L.boardD * 0.5 + 0.022 * S)],
      [hx, rearBraceBotY, rearBraceBotZ],
      [0.032 * S, 0.036 * S],
      matWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    ));
    void strut;

    const midStrutY = L.padH + L.skidH + 0.42 * S;
    const midStrutT = (midStrutY - rearBraceBotY) / (rearBraceTopY - rearBraceBotY);
    const midStrutZ = rearBraceBotZ + midStrutT * (-(L.boardD * 0.5 + 0.022 * S) - rearBraceBotZ);
    makeStrutBetween(
      `rear_tie_bar_${tag}`,
      [hx, midStrutY, -(L.boardD * 0.5 + 0.018 * S)],
      [hx, midStrutY, midStrutZ],
      0.015 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  hingeBlockGeo.dispose();

  const crossY = L.padH + L.skidH + 0.62 * S;
  const crossT = (crossY - rearBraceBotY) / (rearBraceTopY - rearBraceBotY);
  const crossZ = rearBraceBotZ + crossT * (-(L.boardD * 0.5 + 0.022 * S) - rearBraceBotZ);
  makeStrutBetween(
    'rear_easel_crossbar',
    [-L.skidX, crossY, crossZ],
    [L.skidX, crossY, crossZ],
    0.024 * S,
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  if (L.hasStepStool) {
    const stoolTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoolW, 0.036 * S, L.stoolD, 0.008 * S, 2, L.smoothness));
    const stoolTop = markNamedPart(makeMesh('rear_step_stool_top', stoolTopGeo, matWood));
    stoolTop.position.set(L.stoolX, L.stoolH - 0.018 * S, L.stoolZ);
    animGroup.add(stoolTop);
    stoolTopGeo.dispose();

    const stoolLegGeo = makeRoundedBox(0.038 * S, L.stoolH - 0.026 * S, L.stoolD - 0.024 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const leg = makeMesh(`rear_step_stool_leg_${sx < 0 ? 'l' : 'r'}`, stoolLegGeo, matDarkWood);
      leg.position.set(L.stoolX + sx * (L.stoolW * 0.5 - 0.032 * S), (L.stoolH - 0.026 * S) * 0.5, L.stoolZ);
      animGroup.add(leg);
    }
    stoolLegGeo.dispose();

    const stoolKickGeo = makeRoundedBox(L.stoolW - 0.06 * S, 0.09 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    const stoolKick = makeMesh('rear_step_stool_brace', stoolKickGeo, matPrimary);
    stoolKick.position.set(L.stoolX, L.stoolH * 0.55, L.stoolZ);
    animGroup.add(stoolKick);
    stoolKickGeo.dispose();

    const treadGeo = makeRoundedBox(L.stoolW - 0.07 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4);
    for (const [ti, tz] of [[1, -0.07 * S], [2, 0], [3, 0.07 * S]]) {
      const tread = makeMesh(`rear_step_tread_${ti}`, treadGeo, matRubber);
      tread.position.set(L.stoolX, L.stoolH + 0.003 * S, L.stoolZ + tz);
      animGroup.add(tread);
    }
    treadGeo.dispose();
  }

  // --- Hero Asymmetry: Left Post Carnival Balloon Bouquet + Right Hanging "SMILE!" Plaque ---
  const balloonProfile = [
    [0, 0],
    [0.016 * S, 0.006 * S],
    [0.010 * S, 0.024 * S],
    [0.088 * S, 0.095 * S],
    [0.122 * S, 0.175 * S],
    [0.114 * S, 0.255 * S],
    [0.072 * S, 0.305 * S],
    [0, 0.322 * S]
  ];
  const balloonGeo = makeLatheProfile(balloonProfile, 16);
  const anchorL = [-L.postX, L.postTopY - 0.06 * S, 0];
  const balloonDefs = [
    { id: '1', pos: [-L.postX - 0.20 * S, L.postTopY + 0.36 * S, 0.04 * S], rot: [0.06, 0.12, 0.18], mat: matBalloonA },
    { id: '2', pos: [-L.postX - 0.04 * S, L.postTopY + 0.48 * S, -0.04 * S], rot: [-0.05, -0.1, 0.04], mat: matBalloonB },
    { id: '3', pos: [-L.postX - 0.24 * S, L.postTopY + 0.14 * S, -0.09 * S], rot: [0.08, 0.2, 0.28], mat: matBalloonC }
  ];
  for (const b of balloonDefs) {
    const bMesh = markNamedPart(makeMesh(`carnival_balloon_${b.id}`, balloonGeo, b.mat));
    bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
    bMesh.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
    animGroup.add(bMesh);

    const midX = (anchorL[0] + b.pos[0]) * 0.5 - 0.025 * S;
    const midY = (anchorL[1] + b.pos[1]) * 0.5;
    const midZ = (anchorL[2] + b.pos[2]) * 0.5 + 0.015 * S;
    const stringGeo = makeTaperedTube(
      [anchorL, [midX, midY, midZ], [b.pos[0], b.pos[1] + 0.012 * S, b.pos[2]]],
      0.0045 * S, 10, 6, { profile: 'round' }
    );
    const sMesh = makeMesh(`balloon_string_${b.id}`, stringGeo, matCream, false);
    animGroup.add(sMesh);
    stringGeo.dispose();
  }
  balloonGeo.dispose();

  // Right post hanging "SMILE!" wooden plaque on wrought-iron bracket arm
  const armY = L.boardBotY + L.boardH * 0.72;
  const armGeo = makeTaperedTube(
    [
      [L.postX - 0.01 * S, armY, 0],
      [L.postX + 0.16 * S, armY + 0.03 * S, 0],
      [L.postX + 0.34 * S, armY + 0.01 * S, 0]
    ],
    0.013 * S, 12, 8, { profile: 'round' }
  );
  const armMesh = markNamedPart(makeMesh('side_sign_arm', armGeo, matIron));
  animGroup.add(armMesh);
  armGeo.dispose();

  const plaqueW = 0.28 * S;
  const plaqueH = 0.14 * S;
  const plaqueD = 0.026 * S;
  const plaqueX = L.postX + 0.21 * S;
  const plaqueY = armY - 0.13 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('side_smile_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(plaqueX, plaqueY, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const [cIdx, cx] of [[1, plaqueX - 0.08 * S], [2, plaqueX + 0.08 * S]]) {
    makeStrutBetween(
      `side_sign_chain_${cIdx}`,
      [cx, armY + 0.015 * S, 0],
      [cx, plaqueY + plaqueH * 0.45, 0],
      0.006 * S,
      matBrass,
      { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );
  }

  mountSurfaceDecal('side_sign_front_decal', plaqueMesh, matSideSignDecal, [plaqueW * 0.86, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('front_entry', animGroup, [0, 0, L.skidFrontZ + 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [holeSpecs[0].cx, 0, -0.32 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.isDual) {
    addSocket('slot_2', animGroup, [holeSpecs[1].cx, L.hasStepStool ? L.stoolH : 0, L.stoolZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('top_stack', animGroup, [0, L.marqueeCenterY + L.marqueeH * 0.5 + 0.034 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([boardMesh, marqueeMesh], {
    name: 'col_cutout_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_cutout_easel_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.padH + L.skidH + L.plinthH) * 0.5, L.skidCenterZ],
    halfExtents: [L.plinthW * 0.5, (L.padH + L.skidH + L.plinthH) * 0.5, L.skidLen * 0.5],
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