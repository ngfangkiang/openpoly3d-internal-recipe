// Asset: face_hole_photo_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Arch: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'face_hole_photo_board',
  name: 'Face Hole Photo Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'photo_op_standee', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['carnival', 'boardwalk', 'photo_board', 'standee', 'signage', 'fairground', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Viewer and photographer focal point in front of the photo board (+Z)',
    top_stack: 'Top center crest mount for flags, balloons, or decorative toppers',
    slot_1: 'Rear posing position behind the primary face cutout (-Z)',
    slot_2: 'Rear posing position behind the secondary face cutout in double mode (-Z)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_royal',
      options: ['carnival_royal', 'beach_tropical', 'space_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.90,
      step: 0.05
    },
    holeCount: {
      type: 'select',
      group: 'structure',
      default: 'double',
      options: ['single', 'double']
    },
    hasMarqueeLights: {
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
      label: 'Carnival Duo Photo Board',
      values: { colorway: 'carnival_royal', accentColor: '', boardWidth: 1.55, holeCount: 'double', hasMarqueeLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Beach Standee',
      values: { colorway: 'beach_tropical', accentColor: '', boardWidth: 1.25, holeCount: 'single', hasMarqueeLights: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Fairground Photo Wall',
      values: { colorway: 'carnival_royal', accentColor: '#FF9E2C', boardWidth: 1.90, holeCount: 'double', hasMarqueeLights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Space Arcade Photo Op',
      values: { colorway: 'space_arcade', accentColor: '#00E5FF', boardWidth: 1.65, holeCount: 'double', hasMarqueeLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Marquee Boardwalk Cutout',
      values: { colorway: 'beach_tropical', accentColor: '#FF3B6B', boardWidth: 1.40, holeCount: 'single', hasMarqueeLights: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_tripod_camera',
    'carnival_ticket_booth',
    'wooden_direction_signpost',
    'festival_bunting_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_royal', 'beach_tropical', 'space_arcade'], 'carnival_royal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.25, 1.90, 1.55);
  const holeCount = pick(options.holeCount, ['single', 'double'], 'double');
  const hasMarqueeLights = options.hasMarqueeLights !== undefined ? Boolean(options.hasMarqueeLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, holeCount, hasMarqueeLights, nightMode, scale: scaleVal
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
    carnival_royal: {
      wood: '#9C6B3F', woodDark: '#6E4726', boardBg: '#FFF6E5', trim: '#C93B4B',
      brass: '#D4A24C', iron: '#3A414A', cloth: '#C93B4B', bulb: '#FF9E2C',
      skyTop: '#2F6FD6', skyBot: '#8FD3F4', costumeA: '#C93B4B', costumeB: '#2F6FD6', bannerText: 'SNAP A MEMORY!'
    },
    beach_tropical: {
      wood: '#B07D4B', woodDark: '#7C532C', boardBg: '#FFF4DC', trim: '#2AA6A4',
      brass: '#E2B44B', iron: '#434C57', cloth: '#FF8A80', bulb: '#FFCA3A',
      skyTop: '#1E88E5', skyBot: '#80DEEA', costumeA: '#FF7043', costumeB: '#26A69A', bannerText: 'ALOHA PHOTO OP!'
    },
    space_arcade: {
      wood: '#5A5268', woodDark: '#383244', boardBg: '#1C2338', trim: '#4F5BD5',
      brass: '#B8C4D0', iron: '#2B313C', cloth: '#FF3B6B', bulb: '#00E5FF',
      skyTop: '#11162B', skyBot: '#2B3A67', costumeA: '#EEF5FB', costumeB: '#FF3B6B', bannerText: 'SPACE HEROES!'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_royal;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const isDouble = holeCount === 'double';
  const boardW = boardWidth * S;
  const boardH = 1.56 * S;
  const boardT = 0.046 * S;
  const skidH = 0.068 * S;
  const sillH = 0.082 * S;
  const headerH = 0.088 * S;
  const postW = 0.084 * S;
  const postD = 0.094 * S;
  const sillD = 0.082 * S;
  const boardCenterY = skidH + sillH + boardH * 0.5;
  const postH = sillH + boardH + headerH + 0.04 * S;
  const postX = boardW * 0.5 + postW * 0.38;
  const skidFrontZ = 0.34 * S;
  const skidRearZ = -0.68 * S;
  const skidLen = skidFrontZ - skidRearZ;
  const skidCenterZ = (skidFrontZ + skidRearZ) * 0.5;
  const rHoleX = (isDouble ? 0.128 : 0.148) * S;
  const rHoleY = (isDouble ? 0.156 : 0.178) * S;
  const holeOffsetX = isDouble ? Math.min(boardW * 0.23, 0.38 * S) : 0;
  const holeLocalYPrimary = 0.34 * S;
  const holeLocalYSecondary = 0.25 * S;
  const marqueeH = 0.26 * S;
  const headerTopY = skidH + sillH + boardH + headerH;
  const topMountY = hasMarqueeLights ? headerTopY + marqueeH : headerTopY;
  const artW = boardW - 0.04 * S;
  const artH = boardH - 0.04 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, boardW, boardH, boardT, skidH, sillH, headerH, postW, postD, sillD,
    boardCenterY, postH, postX, skidFrontZ, skidRearZ, skidLen, skidCenterZ,
    rHoleX, rHoleY, holeOffsetX, holeLocalYPrimary, holeLocalYSecondary,
    marqueeH, headerTopY, topMountY, artW, artH, smooth
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBoardPanel = makeMat('mat_board_panel', 'primary_surface', {
    color: pal.boardBg, roughness: 0.48, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06, weathering: 'none'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_board_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_royal;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_board_panel) matByName.mat_board_panel.color.set(p.boardBg);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_cloth) matByName.mat_board_cloth.color.set(p.cloth);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.65);
    }
  });

  const holeSpecs = isDouble
    ? [
        { x: -L.holeOffsetX, yLocal: L.holeLocalYPrimary, costume: pal.costumeA, label: 'l' },
        { x: L.holeOffsetX, yLocal: L.holeLocalYSecondary, costume: pal.costumeB, label: 'r' }
      ]
    : [
        { x: 0, yLocal: L.holeLocalYPrimary, costume: pal.costumeA, label: 'c' }
      ];

  const holeSegs = lodSeg(20, 12);
  const holeLoops = holeSpecs.map((h) => {
    const pts = [];
    for (let i = 0; i < holeSegs; i++) {
      const a = (i / holeSegs) * Math.PI * 2;
      pts.push([h.x + Math.cos(a) * L.rHoleX, h.yLocal - Math.sin(a) * L.rHoleY]);
    }
    return pts;
  });

  const outerBoardPts = [
    [-L.boardW * 0.5, -L.boardH * 0.5],
    [L.boardW * 0.5, -L.boardH * 0.5],
    [L.boardW * 0.5, L.boardH * 0.5],
    [-L.boardW * 0.5, L.boardH * 0.5]
  ];
  const boardGeo = makeBeveledExtrude(outerBoardPts, L.boardT, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2,
    holes: holeLoops
  });
  const boardMesh = markNamedPart(makeMesh('photo_board_panel', boardGeo, matBoardPanel));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const matFrontArt = makeCanvasDecal('mat_photo_board_art', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.skyTop);
    grad.addColorStop(0.68, pal.skyBot);
    grad.addColorStop(0.69, colorway === 'space_arcade' ? '#202642' : '#56A846');
    grad.addColorStop(1, colorway === 'space_arcade' ? '#13182D' : '#3B8C5A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.save();
    ctx2d.globalAlpha = 0.16;
    ctx2d.fillStyle = '#FFF6E5';
    const sunX = w * 0.5;
    const sunY = h * 0.36;
    for (let r = 0; r < 12; r++) {
      const a0 = (r / 12) * Math.PI * 2;
      const a1 = a0 + Math.PI / 24;
      ctx2d.beginPath();
      ctx2d.moveTo(sunX, sunY);
      ctx2d.lineTo(sunX + Math.cos(a0) * w, sunY + Math.sin(a0) * w);
      ctx2d.lineTo(sunX + Math.cos(a1) * w, sunY + Math.sin(a1) * w);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    for (const hs of holeSpecs) {
      const cx = (0.5 + hs.x / L.artW) * w;
      const cy = (0.5 - hs.yLocal / L.artH) * h;
      const rx = (L.rHoleX / L.artW) * w;
      const ry = (L.rHoleY / L.artH) * h;

      ctx2d.fillStyle = hs.costume;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - rx * 1.15, cy + ry * 1.05);
      ctx2d.quadraticCurveTo(cx, cy + ry * 0.85, cx + rx * 1.15, cy + ry * 1.05);
      ctx2d.lineTo(cx + rx * 1.45, h * 0.84);
      ctx2d.lineTo(cx - rx * 1.45, h * 0.84);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = pal.brass;
      ctx2d.fillRect(cx - rx * 1.25, cy + ry * 2.45, rx * 2.5, h * 0.045);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + ry * 1.15, rx * 0.75, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx2d.stroke();

      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.ellipse(cx, cy, rx * 1.06, ry * 1.06, 0, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(w * 0.10, h * 0.84, w * 0.80, h * 0.11);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.10, h * 0.84, w * 0.80, h * 0.11);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.bannerText, w * 0.5, h * 0.895, w * 0.72);

    ctx2d.save();
    ctx2d.globalCompositeOperation = 'destination-out';
    for (const hs of holeSpecs) {
      const cx = (0.5 + hs.x / L.artW) * w;
      const cy = (0.5 - hs.yLocal / L.artH) * h;
      const rx = (L.rHoleX / L.artW) * w * 1.03;
      const ry = (L.rHoleY / L.artH) * h * 1.03;
      ctx2d.beginPath();
      ctx2d.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.04, alphaTest: 0.42, transparent: false });

  mountSurfaceDecal('photo_board_front_art', boardMesh, matFrontArt, [L.artW, L.artH], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const hs of holeSpecs) {
    const collarPts = [];
    const ringSegs = lodSeg(24, 14);
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      collarPts.push([
        hs.x + Math.cos(a) * (L.rHoleX + 0.012 * S),
        L.boardCenterY + hs.yLocal + Math.sin(a) * (L.rHoleY + 0.012 * S),
        L.boardT * 0.5 + 0.008 * S
      ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, ringSegs, lodSeg(10, 6), { closed: true });
    const collar = markNamedPart(makeMesh(`face_hole_collar_${hs.label}`, collarGeo, matTrim));
    animGroup.add(collar);
    collarGeo.dispose();

    const crownPts = [
      [-0.085 * S, 0], [0.085 * S, 0], [0.098 * S, 0.085 * S],
      [0.045 * S, 0.045 * S], [0, 0.105 * S], [-0.045 * S, 0.045 * S], [-0.098 * S, 0.085 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.020 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const crown = makeMesh(`face_hole_crown_${hs.label}`, crownGeo, matBrass);
    crown.position.set(hs.x, L.boardCenterY + hs.yLocal + L.rHoleY + 0.025 * S, L.boardT * 0.5 + 0.014 * S);
    crown.rotation.z = (hs.label === 'r' ? -1 : 1) * 0.10;
    animGroup.add(crown);
    crownGeo.dispose();

    for (const sideSgn of [-1, 1]) {
      const gx = hs.x + sideSgn * (L.rHoleX + 0.085 * S);
      const gy = L.boardCenterY + hs.yLocal - 0.04 * S;
      const grip = makeStrutBetween(
        `rear_handgrip_${hs.label}_${sideSgn > 0 ? 'l' : 'r'}`,
        [gx, gy - 0.075 * S, -L.boardT * 0.5 - 0.052 * S],
        [gx, gy + 0.075 * S, -L.boardT * 0.5 - 0.052 * S],
        0.013 * S, matBrass, { embed: 0.005 * S, radialSeg: 8, parent: animGroup }
      );
      void grip;
      for (const endSgn of [-1, 1]) {
        makeStrutBetween(
          `rear_handgrip_standoff_${hs.label}_${sideSgn > 0 ? 'l' : 'r'}_${endSgn > 0 ? 't' : 'b'}`,
          [gx, gy + endSgn * 0.068 * S, -L.boardT * 0.5 + 0.008 * S],
          [gx, gy + endSgn * 0.068 * S, -L.boardT * 0.5 - 0.052 * S],
          0.010 * S, matIron, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, L.smooth, 0.96));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.022 * S], [0.024 * S, 0.042 * S],
    [0.038 * S, 0.078 * S], [0.032 * S, 0.110 * S], [0.012 * S, 0.132 * S], [0, 0.138 * S]
  ], lodSeg(14, 10));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, L.skidH, L.skidLen, 0.012 * S, 2, L.smooth));
  const toePadGeo = makeRoundedBox(0.112 * S, 0.022 * S, 0.12 * S, 0.006 * S, 1, 2.6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.postD + 0.016 * S, 0.006 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.skidH + L.postH * 0.5 - 0.008 * S, 0);
    animGroup.add(post);

    const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx * L.postX, L.skidH + L.postH - 0.012 * S, 0);
    animGroup.add(finial);

    const skid = markNamedPart(makeMesh(`floor_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(sx * L.postX, L.skidH * 0.5, L.skidCenterZ);
    animGroup.add(skid);

    for (const [endTag, zEnd] of [['f', L.skidFrontZ - 0.065 * S], ['b', L.skidRearZ + 0.065 * S]]) {
      const pad = makeMesh(`skid_pad_${tag}_${endTag}`, toePadGeo, matIron);
      pad.position.set(sx * L.postX, 0.011 * S, zEnd);
      animGroup.add(pad);
    }

    for (const [bTag, by] of [['bot', L.skidH + L.sillH * 0.5], ['top', L.headerTopY - L.headerH * 0.5]]) {
      const brk = makeMesh(`corner_bracket_${tag}_${bTag}`, bracketGeo, matIron);
      brk.position.set(sx * (L.postX - 0.012 * S), by, 0);
      animGroup.add(brk);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`corner_bolt_${tag}_${bTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(sx * (L.postX - 0.012 * S), by, sz * (L.postD * 0.5 + 0.010 * S));
        animGroup.add(bolt);
      }
    }

    makeStrutBetween(
      `rear_kickstand_${tag}`,
      [sx * L.postX, L.skidH + L.sillH + L.boardH * 0.72, -L.postD * 0.35],
      [sx * L.postX, L.skidH * 0.65, L.skidRearZ + 0.07 * S],
      [0.026 * S, 0.030 * S], matWoodDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `rear_stay_arm_${tag}`,
      [sx * L.postX, L.skidH + L.sillH + L.boardH * 0.34, -L.postD * 0.35],
      [sx * L.postX, L.skidH + L.sillH + L.boardH * 0.34, L.skidRearZ * 0.52],
      0.012 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); finialGeo.dispose(); skidGeo.dispose(); toePadGeo.dispose(); bracketGeo.dispose(); boltGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.04 * S, L.sillH, L.sillD, 0.012 * S, 2, L.smooth));
  const sillMesh = markNamedPart(makeMesh('frame_bottom_sill', sillGeo, matWood));
  sillMesh.position.set(0, L.skidH + L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.04 * S, L.headerH, L.sillD, 0.012 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('frame_top_header', headerGeo, matWood));
  headerMesh.position.set(0, L.headerTopY - L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const battenGeo = makeRoundedBox(L.boardW - 0.02 * S, 0.056 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  for (const [idx, yFrac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
    const batten = makeMesh(`rear_batten_${idx}`, battenGeo, matWoodDark);
    batten.position.set(0, L.skidH + L.sillH + L.boardH * yFrac, -L.boardT * 0.5 - 0.012 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const rearTie = makeStrutBetween(
    'rear_kickstand_tie',
    [-L.postX, L.skidH + 0.09 * S, L.skidRearZ + 0.12 * S],
    [L.postX, L.skidH + 0.09 * S, L.skidRearZ + 0.12 * S],
    0.018 * S, matWoodDark, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  void rearTie;

  const stoolW = 0.58 * S;
  const stoolD = 0.34 * S;
  const stoolH = 0.24 * S;
  const stoolZ = -0.34 * S;
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoolW, 0.032 * S, stoolD * 0.56, 0.008 * S, 1, 2.4));
  const treadTop = markNamedPart(makeMesh('rear_step_stool_top', treadGeo, matWood));
  treadTop.position.set(0, stoolH - 0.016 * S, stoolZ + 0.06 * S);
  animGroup.add(treadTop);

  const treadLow = makeMesh('rear_step_stool_low', treadGeo, matWood);
  treadLow.position.set(0, stoolH * 0.5 - 0.016 * S, stoolZ - 0.10 * S);
  animGroup.add(treadLow);
  treadGeo.dispose();

  const stoolLegGeo = makeRoundedBox(0.036 * S, stoolH - 0.02 * S, stoolD * 0.92, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sLeg = makeMesh(`rear_step_stool_side_${sx > 0 ? 'l' : 'r'}`, stoolLegGeo, matWoodDark);
    sLeg.position.set(sx * (stoolW * 0.5 - 0.048 * S), (stoolH - 0.02 * S) * 0.5, stoolZ - 0.015 * S);
    animGroup.add(sLeg);
  }
  stoolLegGeo.dispose();

  if (hasMarqueeLights) {
    const mW = L.boardW * 0.78;
    const marqueePts = [
      [-mW * 0.5, 0],
      [mW * 0.5, 0],
      [mW * 0.46, L.marqueeH * 0.72],
      [mW * 0.22, L.marqueeH],
      [-mW * 0.22, L.marqueeH],
      [-mW * 0.46, L.marqueeH * 0.72]
    ];
    const marqueeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(marqueePts, 0.072 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const marqueeMesh = markNamedPart(makeMesh('marquee_header_crest', marqueeGeo, matTrim));
    marqueeMesh.position.set(0, L.headerTopY - 0.012 * S, 0);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_title_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.trim;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PHOTO OP', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.08 });

    mountSurfaceDecal('marquee_title_sign', marqueeMesh, matMarqueeDecal, [mW * 0.68, L.marqueeH * 0.56], {
      face: '+z',
      offsetUV: [0, -0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(0.022 * S, lodSeg(12, 8), lodSeg(10, 6));
    const socketGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.018 * S, 8);
    const bulbCount = 7;
    for (let i = 0; i < bulbCount; i++) {
      const t = i / (bulbCount - 1);
      const bx = (t - 0.5) * (mW * 0.82);
      const archLift = Math.sin(t * Math.PI) * 0.048 * S;
      const by = L.headerTopY + L.marqueeH * 0.74 + archLift;
      const sock = makeMesh(`marquee_bulb_socket_${i + 1}`, socketGeo, matBrass);
      sock.rotation.x = Math.PI * 0.5;
      sock.position.set(bx, by, 0.040 * S);
      animGroup.add(sock);

      const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, 0.056 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose(); socketGeo.dispose();
  }

  const pennantArm = makeStrutBetween(
    'side_bunting_arm',
    [-L.postX - L.postW * 0.35, L.headerTopY - 0.14 * S, 0],
    [-L.postX - 0.24 * S, L.headerTopY - 0.10 * S, 0],
    0.011 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  void pennantArm;

  const flagPts = [[-0.085 * S, 0.095 * S], [0.085 * S, 0.095 * S], [0.065 * S, -0.065 * S], [0, -0.115 * S], [-0.065 * S, -0.065 * S]];
  const flagGeo = makeBeveledExtrude(flagPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const flagMesh = markNamedPart(makeMesh('side_bunting_pennant', flagGeo, matCloth));
  flagMesh.position.set(-L.postX - 0.16 * S, L.headerTopY - 0.21 * S, 0);
  flagMesh.rotation.z = (rand() - 0.5) * 0.06;
  animGroup.add(flagMesh);
  flagGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.skidFrontZ + 0.35 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topMountY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  for (let i = 0; i < holeSpecs.length; i++) {
    const hs = holeSpecs[i];
    addSocket(`slot_${i + 1}`, animGroup, [hs.x, L.boardCenterY + hs.yLocal - 0.15 * S, -0.28 * S], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }

  addCollider({
    name: 'col_board_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.topMountY * 0.5, 0],
    halfExtents: [L.postX + L.postW * 0.5, L.topMountY * 0.5, L.postD * 0.55],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rear_support',
    type: 'box',
    parentNode: animGroup,
    center: [0, 0.42 * S, L.skidCenterZ],
    halfExtents: [L.postX + 0.05 * S, 0.42 * S, L.skidLen * 0.5],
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