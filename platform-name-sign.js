// Asset: platform_name_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding double-sided railway & metro platform name sign with twin plinth posts,
// backlit enamel signboard, optional overhead luminaire canopy, suspended sub-board, and platform badge.

export const meta = {
  id: 'platform_name_sign',
  name: 'Platform Name Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['signage', 'railway', 'metro', 'station', 'platform', 'wayfinding', 'lightbox', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of signboard or canopy for mounting small station cameras, birds, or status icons',
    front_entry: 'Ground-level center reference in front of the sign for passenger wayfinding placement',
    wall_mount: 'Right support post mounting point for attaching small timetable boxes or status lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_navy',
      options: ['metro_navy', 'heritage_green', 'express_vermilion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.50,
      max: 2.45,
      step: 0.05
    },
    hasOverheadLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubBoard: {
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
      label: 'Metro Central Sign',
      values: { colorway: 'metro_navy', accentColor: '', boardWidth: 1.95, hasOverheadLamp: true, hasSubBoard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Branch Sign',
      values: { colorway: 'heritage_green', accentColor: '', boardWidth: 1.50, hasOverheadLamp: false, hasSubBoard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Terminal Sign',
      values: { colorway: 'express_vermilion', accentColor: '', boardWidth: 2.45, hasOverheadLamp: true, hasSubBoard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Illuminated Sign',
      values: { colorway: 'metro_navy', accentColor: '#00E5FF', boardWidth: 2.05, hasOverheadLamp: true, hasSubBoard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Canopy Sign',
      values: { colorway: 'heritage_green', accentColor: '#FF9E2C', boardWidth: 1.80, hasOverheadLamp: true, hasSubBoard: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'station_departure_board',
    'platform_waiting_bench',
    'metro_ticket_validator',
    'railway_platform_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_navy', 'heritage_green', 'express_vermilion'], 'metro_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.50, 2.45, 1.95);
  const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
  const hasSubBoard = options.hasSubBoard !== undefined ? Boolean(options.hasSubBoard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasOverheadLamp, hasSubBoard, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    metro_navy: {
      frame: '#2C3E57',
      trim: '#465A73',
      hardware: '#B8C4D0',
      concrete: '#7A828E',
      band: '#2F6FD6',
      lamp: '#FFF6E5',
      led: '#00E5FF',
      station: 'CENTRAL',
      code: 'M-04',
      prev: 'NORTHGATE',
      next: 'HARBOR BAY'
    },
    heritage_green: {
      frame: '#264A38',
      trim: '#3D6B52',
      hardware: '#D4A24C',
      concrete: '#82857D',
      band: '#3B8C5A',
      lamp: '#FFE8B8',
      led: '#FF9E2C',
      station: 'OLD TOWN',
      code: 'H-02',
      prev: 'BOTANIC',
      next: 'RIVERMILL'
    },
    express_vermilion: {
      frame: '#423944',
      trim: '#A8323B',
      hardware: '#C2CCD6',
      concrete: '#767D87',
      band: '#C93B4B',
      lamp: '#FFF8EE',
      led: '#FF9E2C',
      station: 'SKYPORT',
      code: 'X-01',
      prev: 'MIDTOWN',
      next: 'TERMINAL 2'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_navy;
  const accentHex = resolveHex(accentColor, pal.band);
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.68 * S;
  const boardD = 0.14 * S;
  const rPost = 0.052 * S;
  const postX = boardW * 0.5 + rPost * 0.85;
  const plinthW = 0.34 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.34 * S;
  const flangeH = 0.055 * S;
  const rFlange = 0.115 * S;
  const rBolt = 0.015 * S;
  const boardCenterY = 2.04 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const postTopY = boardTopY + 0.16 * S;
  const subBoardW = boardW * 0.68;
  const subBoardH = 0.23 * S;
  const subBoardD = 0.092 * S;
  const subGap = 0.11 * S;
  const subBoardY = boardBotY - subGap - subBoardH * 0.5;
  const canopyW = boardW + 0.24 * S;
  const canopyH = 0.075 * S;
  const canopyD = 0.44 * S;
  const canopyY = boardTopY + 0.22 * S;
  const rBadge = 0.165 * S;
  const badgeD = 0.068 * S;
  const badgeX = postX + rPost + rBadge + 0.065 * S;
  const badgeY = boardCenterY - 0.04 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, rPost, postX,
    plinthW, plinthH, plinthD, flangeH, rFlange, rBolt,
    boardCenterY, boardBotY, boardTopY, postTopY,
    subBoardW, subBoardH, subBoardD, subGap, subBoardY,
    canopyW, canopyH, canopyD, canopyY,
    rBadge, badgeD, badgeX, badgeY
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.26
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLampGlow = makeMat('mat_sign_lamp_glow', 'emissive_core', {
    color: pal.lamp, roughness: 0.16, metalness: 0.06,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.45
  });
  const matAccentLed = makeMat('mat_sign_accent_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const drawMainBoard = (ctx2d, w, h, isBack) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.frame;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const bandY = Math.round(h * 0.62);
    const bandH = Math.round(h * 0.16);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(14, bandY, w - 28, bandH);

    ctx2d.fillStyle = '#1D2530';
    ctx2d.font = 'bold 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.station, w * 0.5, h * 0.36, w - 64);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(`PLATFORM ${pal.code}`, w * 0.5, bandY + bandH * 0.5, w - 120);

    const leftLabel = isBack ? `◀ ${pal.next}` : `◀ ${pal.prev}`;
    const rightLabel = isBack ? `${pal.prev} ▶` : `${pal.next} ▶`;
    ctx2d.fillStyle = '#2C3748';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(leftLabel, 28, h * 0.88, w * 0.44);
    ctx2d.textAlign = 'right';
    ctx2d.fillText(rightLabel, w - 28, h * 0.88, w * 0.44);
  };

  const matSignFront = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => drawMainBoard(ctx2d, w, h, false), {
    width: 512, height: 256, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.68
  });
  const matSignBack = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => drawMainBoard(ctx2d, w, h, true), {
    width: 512, height: 256, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.68
  });

  const drawSubBoard = (ctx2d, w, h, isBack) => {
    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const label = isBack ? '◀ EXIT B  ·  CONCOURSE' : 'EXIT A  ·  TRANSFER ▶';
    ctx2d.fillText(label, w * 0.5, h * 0.52, w - 48);
  };

  const matSubFront = makeCanvasDecal('mat_sub_front_decal', (ctx2d, w, h) => drawSubBoard(ctx2d, w, h, false), {
    width: 512, height: 128, roughness: 0.30, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.03,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.52
  });
  const matSubBack = makeCanvasDecal('mat_sub_back_decal', (ctx2d, w, h) => drawSubBoard(ctx2d, w, h, true), {
    width: 512, height: 128, roughness: 0.30, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.03,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.52
  });

  const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code.slice(-2), cx, cy + 4, w * 0.64);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.08, clipCircle: true,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.58
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_navy;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_lamp_glow) {
      matByName.mat_sign_lamp_glow.color.set(p.lamp);
      setDayEmissive(matByName.mat_sign_lamp_glow, p.lamp, 0.08);
      setNightEmissive(matByName.mat_sign_lamp_glow, p.lamp, 1.45);
    }
    if (matByName.mat_sign_accent_led) {
      matByName.mat_sign_accent_led.color.set(lHex);
      setDayEmissive(matByName.mat_sign_accent_led, lHex, 0.16);
      setNightEmissive(matByName.mat_sign_accent_led, lHex, 1.55);
    }
    for (const dName of ['mat_sign_front_decal', 'mat_sign_back_decal']) {
      if (matByName[dName]) {
        setDayEmissive(matByName[dName], '#FFFFFF', 0.04);
        setNightEmissive(matByName[dName], '#FFF6E5', 0.68);
      }
    }
    for (const sName of ['mat_sub_front_decal', 'mat_sub_back_decal']) {
      if (matByName[sName]) {
        setDayEmissive(matByName[sName], '#FFFFFF', 0.03);
        setNightEmissive(matByName[sName], '#FFF6E5', 0.52);
      }
    }
    if (matByName.mat_badge_decal) {
      setDayEmissive(matByName.mat_badge_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_badge_decal, '#FFF6E5', 0.58);
    }
  });

  // 1. Twin Concrete Plinths, Cast-Metal Base Flanges, Anchor Bolts & Fluted Support Posts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, smooth, 0.88));
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.42],
    [L.rFlange * 0.80, L.flangeH * 0.58],
    [L.rPost * 1.24, L.flangeH],
    [0, L.flangeH]
  ], 16);
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.06, 0],
    [L.rPost * 1.06, L.postTopY * 0.35],
    [L.rPost * 0.96, L.postTopY * 0.40],
    [L.rPost * 0.96, L.postTopY - 0.05 * S],
    [L.rPost * 1.18, L.postTopY - 0.02 * S],
    [L.rPost * 0.68, L.postTopY + 0.04 * S],
    [0, L.postTopY + 0.065 * S]
  ], 16);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.078 * S, L.boardD + 0.034 * S, 0.016 * S, 2, smooth));

  const postNodesL = [];
  const postNodesR = [];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;
    const bucket = sx > 0 ? postNodesL : postNodesR;

    const plinth = markNamedPart(makeMesh(`sign_plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    bucket.push(plinth);

    const flange = makeMesh(`sign_flange_${tag}`, flangeGeo, matTrim);
    flange.position.set(px, L.plinthH - 0.010 * S, 0);
    animGroup.add(flange);
    bucket.push(flange);

    const post = markNamedPart(makeMesh(`sign_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.plinthH * 0.65, 0);
    animGroup.add(post);
    bucket.push(post);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) / 2 + Math.PI / 4;
      const bolt = makeMesh(`sign_bolt_${tag}_${bi + 1}`, boltGeo, matHardware);
      bolt.position.set(
        px + Math.cos(ang) * (L.rFlange * 0.72),
        L.plinthH + L.flangeH * 0.42,
        Math.sin(ang) * (L.rFlange * 0.72)
      );
      animGroup.add(bolt);
    }

    for (const [ci, cy] of [[1, L.boardCenterY + L.boardH * 0.28], [2, L.boardCenterY - L.boardH * 0.28]]) {
      const clampMesh = makeMesh(`sign_clamp_${tag}_${ci}`, clampGeo, matHardware);
      clampMesh.position.set(px - sx * (L.rPost * 0.35), cy, 0);
      animGroup.add(clampMesh);
    }
  }
  plinthGeo.dispose();
  flangeGeo.dispose();
  postGeo.dispose();
  boltGeo.dispose();
  clampGeo.dispose();

  // 2. Main Double-Sided Illuminated Signboard Housing & Beveled Trim Rails
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.026 * S, 2, smooth));
  const boardMesh = markNamedPart(makeMesh('sign_board_main', boardGeo, matFrame));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.045 * S, 0.044 * S, L.boardD + 0.024 * S, 0.012 * S, 2, smooth));
  const topRail = makeMesh('sign_board_rail_top', railGeo, matTrim);
  topRail.position.set(0, L.boardTopY + 0.012 * S, 0);
  animGroup.add(topRail);

  const botRail = makeMesh('sign_board_rail_bot', railGeo, matTrim);
  botRail.position.set(0, L.boardBotY - 0.012 * S, 0);
  animGroup.add(botRail);
  railGeo.dispose();

  const decalW = L.boardW - 0.095 * S;
  const decalH = L.boardH - 0.088 * S;
  mountSurfaceDecal('sign_face_front', boardMesh, matSignFront, [decalW, decalH], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('sign_face_back', boardMesh, matSignBack, [decalW, decalH], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Top Waterproof Junction Box & Right-Post Power Conduit (Hero Asymmetry)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.13 * S, 0.016 * S, 2, smooth));
  const jboxMesh = markNamedPart(makeMesh('sign_junction_box', jboxGeo, matTrim));
  jboxMesh.position.set(-L.boardW * 0.28, L.boardTopY + 0.068 * S, 0);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const statusLed = makeMesh('sign_status_led', statusLedGeo, matAccentLed, false);
  statusLed.position.set(-L.boardW * 0.28, L.boardTopY + 0.068 * S, 0.064 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const conduitPts = [
    [-L.postX - L.rPost * 0.85, L.plinthH + 0.08 * S, -L.rPost * 0.25],
    [-L.postX - L.rPost * 1.15, L.boardBotY * 0.65, -L.rPost * 0.35],
    [-L.postX - L.rPost * 1.15, L.boardTopY + 0.06 * S, -L.rPost * 0.20],
    [-L.boardW * 0.28, L.boardTopY + 0.07 * S, 0]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 16, 8);
  const conduitMesh = makeMesh('sign_power_conduit', conduitGeo, matHardware);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 4. Asymmetric Left-Post Circular Platform Number Medallion
  const badgeArm = makeStrutBetween(
    'sign_badge_bracket',
    [L.postX, L.badgeY, 0],
    [L.badgeX, L.badgeY, 0],
    0.022 * S,
    matHardware,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(badgeArm);

  const badgeGeo = makeLatheProfile([
    [0, -L.badgeD * 0.5],
    [L.rBadge * 0.92, -L.badgeD * 0.5],
    [L.rBadge, -L.badgeD * 0.30],
    [L.rBadge, L.badgeD * 0.30],
    [L.rBadge * 0.92, L.badgeD * 0.5],
    [0, L.badgeD * 0.5]
  ], 24);
  const badgeMesh = markNamedPart(makeMesh('sign_platform_badge', badgeGeo, matTrim));
  badgeMesh.position.set(L.badgeX, L.badgeY, 0);
  badgeMesh.rotation.x = Math.PI / 2;
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const badgeDecalDia = L.rBadge * 2 * 0.84;
  mountSurfaceDecal('sign_badge_front', badgeMesh, matBadgeDecal, [badgeDecalDia, badgeDecalDia], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('sign_badge_back', badgeMesh, matBadgeDecal, [badgeDecalDia, badgeDecalDia], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Optional Overhead Weather Canopy & Twin-Sided Luminaire Bar (Structure Knob 1)
  const boardAssembly = [boardMesh, topRail, botRail];
  if (hasOverheadLamp) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.022 * S, 2, smooth, 0.90));
    const canopyMesh = markNamedPart(makeMesh('sign_overhead_canopy', canopyGeo, matFrame));
    canopyMesh.position.set(0, L.canopyY, 0);
    animGroup.add(canopyMesh);
    boardAssembly.push(canopyMesh);
    canopyGeo.dispose();

    const canopyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.88, 0.030 * S, L.canopyD * 0.72, 0.010 * S, 2, smooth));
    const canopyCap = makeMesh('sign_canopy_cap', canopyCapGeo, matTrim);
    canopyCap.position.set(0, L.canopyY + L.canopyH * 0.5 + 0.008 * S, 0);
    animGroup.add(canopyCap);
    canopyCapGeo.dispose();

    const riserOffsets = [-L.boardW * 0.38, L.boardW * 0.38];
    for (const [ri, rx] of riserOffsets.entries()) {
      makeStrutBetween(
        `sign_canopy_riser_${ri + 1}`,
        [rx, L.boardTopY + 0.01 * S, 0],
        [rx, L.canopyY - 0.01 * S, 0],
        0.022 * S,
        matHardware,
        { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const lampBarGeo = makeRoundedBox(L.boardW * 0.86, 0.036 * S, 0.056 * S, 0.014 * S, 2, smooth);
    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.90, 0.026 * S, 0.072 * S, 0.010 * S, 2, smooth));
    for (const sz of [-1, 1]) {
      const sideTag = sz > 0 ? 'f' : 'b';
      const lz = sz * (L.canopyD * 0.34);
      const hood = makeMesh(`sign_lamp_hood_${sideTag}`, lampHoodGeo, matHardware);
      hood.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.006 * S, lz);
      animGroup.add(hood);

      const diffuser = markNamedPart(makeMesh(`sign_lamp_diffuser_${sideTag}`, lampBarGeo, matLampGlow, false));
      diffuser.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.028 * S, lz);
      animGroup.add(diffuser);
    }
    lampBarGeo.dispose();
    lampHoodGeo.dispose();
  }

  // 6. Optional Suspended Directional Sub-Board with Twin Hanger Rods (Structure Knob 2)
  if (hasSubBoard) {
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subBoardW, L.subBoardH, L.subBoardD, 0.018 * S, 2, smooth));
    const subMesh = markNamedPart(makeMesh('sign_sub_board', subGeo, matTrim));
    subMesh.position.set(0, L.subBoardY, 0);
    animGroup.add(subMesh);
    boardAssembly.push(subMesh);
    subGeo.dispose();

    const rodCollarGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.024 * S, 10);
    for (const [si, sx] of [-L.subBoardW * 0.34, L.subBoardW * 0.34].entries()) {
      makeStrutBetween(
        `sign_sub_hanger_${si + 1}`,
        [sx, L.boardBotY - 0.01 * S, 0],
        [sx, L.subBoardY + L.subBoardH * 0.5 - 0.01 * S, 0],
        0.012 * S,
        matHardware,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      const collarTop = makeMesh(`sign_sub_collar_top_${si + 1}`, rodCollarGeo, matHardware);
      collarTop.position.set(sx, L.boardBotY - 0.028 * S, 0);
      animGroup.add(collarTop);

      const collarBot = makeMesh(`sign_sub_collar_bot_${si + 1}`, rodCollarGeo, matHardware);
      collarBot.position.set(sx, L.subBoardY + L.subBoardH * 0.5 + 0.008 * S, 0);
      animGroup.add(collarBot);
    }
    rodCollarGeo.dispose();

    const subDecalW = L.subBoardW - 0.068 * S;
    const subDecalH = L.subBoardH - 0.056 * S;
    mountSurfaceDecal('sign_sub_front', subMesh, matSubFront, [subDecalW, subDecalH], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_sub_back', subMesh, matSubBack, [subDecalW, subDecalH], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  const topSocketY = hasOverheadLamp ? (L.canopyY + L.canopyH * 0.5 + 0.025 * S) : (L.boardTopY + 0.036 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('wall_mount', animGroup, [-L.postX - L.rPost - 0.02 * S, L.boardBotY * 0.72, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(boardAssembly, {
    name: 'col_sign_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(postNodesL, {
    name: 'col_sign_post_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(postNodesR, {
    name: 'col_sign_post_r',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}