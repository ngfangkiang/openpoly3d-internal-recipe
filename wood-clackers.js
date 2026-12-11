// Asset: wood_clackers | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional 3-paddle hinged wooden hand clackers with brass clevis yoke, silk wrist tassel, and optional display stand.
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wood_clackers',
  name: 'Wood Clackers',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'handheld_instrument', 'customizable_colorway'],
  sceneTags: ['holiday', 'festival', 'wood', 'clackers', 'percussion', 'folk', 'toy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Ergonomic handle grip center for hand attachment or acoustic VFX',
    top_stack: 'Top crown of the center wooden paddle for ribbons or small charms',
    slot_1: 'Front outer clacker medallion face for festive badges or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_maple',
      options: ['festival_maple', 'crimson_lacquer', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paddleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Festival Maple Clackers',
      values: { colorway: 'festival_maple', accentColor: '', paddleWidth: 0.24, hasDisplayStand: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Clackers',
      values: { colorway: 'walnut_brass', accentColor: '', paddleWidth: 0.18, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Crimson Clackers',
      values: { colorway: 'crimson_lacquer', accentColor: '', paddleWidth: 0.32, hasDisplayStand: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Parade Clackers',
      values: { colorway: 'crimson_lacquer', accentColor: '#FF9E2C', paddleWidth: 0.26, hasDisplayStand: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Handheld Clackers',
      values: { colorway: 'festival_maple', accentColor: '#00E5FF', paddleWidth: 0.30, hasDisplayStand: false, openAmount: 0.40, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_festival_drum',
    'painted_paper_lantern',
    'bamboo_wind_chime',
    'carved_folk_rattle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_maple', 'crimson_lacquer', 'walnut_brass'], 'festival_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paddleWidth = clamp(options.paddleWidth, 0.18, 0.32, 0.24);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, paddleWidth, hasDisplayStand, openAmount, nightMode, scale: scaleVal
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
    festival_maple:  { wood: '#B47B46', darkWood: '#6E4726', paint: '#C93B4B', brass: '#D4A24C', cord: '#C93B4B', gem: '#FF9E2C' },
    crimson_lacquer: { wood: '#9E3832', darkWood: '#4E231F', paint: '#E6B84C', brass: '#E2B452', cord: '#D99B26', gem: '#FF3B6B' },
    walnut_brass:    { wood: '#7D5333', darkWood: '#472E1B', paint: '#2F6FD6', brass: '#D4A24C', cord: '#3B8C5A', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_maple;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const standBaseH = 0.044 * S;
  const standFootH = 0.010 * S;
  const standTopY = standFootH + standBaseH;
  const handleBaseY = hasDisplayStand ? standTopY - 0.008 * S : 0;
  const handleLen = 0.205 * S;
  const ferruleH = 0.036 * S;
  const paddleBaseY = handleBaseY + handleLen - 0.006 * S;
  const paddleW = paddleWidth * S;
  const paddleH = 0.345 * S;
  const centerThick = 0.022 * S;
  const outerThick = 0.018 * S;
  const paddleBevel = 0.004 * S;
  const hingeY = paddleBaseY + 0.058 * S;
  const hingeZ = centerThick * 0.5 + outerThick * 0.5 + paddleBevel * 2 + 0.010 * S;
  const neckHalfW = 0.036 * S;
  const spreadRad = openAmount * 0.72;
  const smoothness = roleProfile.smoothness || 2.3;

  const L = strictLayout({
    S, standBaseH, standFootH, standTopY, handleBaseY, handleLen, ferruleH,
    paddleBaseY, paddleW, paddleH, centerThick, outerThick, paddleBevel,
    hingeY, hingeZ, neckHalfW, spreadRad, smoothness, hasDisplayStand
  });

  const matWood = makeMat('mat_clacker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_clacker_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_clacker_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_clacker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_clacker_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_clacker_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.32 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_maple;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_clacker_wood) matByName.mat_clacker_wood.color.set(p.wood);
    if (matByName.mat_clacker_dark_wood) matByName.mat_clacker_dark_wood.color.set(p.darkWood);
    if (matByName.mat_clacker_paint) matByName.mat_clacker_paint.color.set(p.paint);
    if (matByName.mat_clacker_brass) matByName.mat_clacker_brass.color.set(p.brass);
    if (matByName.mat_clacker_cord) matByName.mat_clacker_cord.color.set(p.cord);
    if (matByName.mat_clacker_gem) {
      matByName.mat_clacker_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clacker_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clacker_gem, gHex, 1.32);
    }
  });

  const makePaddlePoints = (w, h, neckHW) => [
    [-neckHW, 0],
    [neckHW, 0],
    [neckHW * 1.16, h * 0.24],
    [w * 0.46, h * 0.48],
    [w * 0.50, h * 0.68],
    [w * 0.40, h * 0.88],
    [w * 0.19, h * 0.98],
    [0, h],
    [-w * 0.19, h * 0.98],
    [-w * 0.40, h * 0.88],
    [-w * 0.50, h * 0.68],
    [-w * 0.46, h * 0.48],
    [-neckHW * 1.16, h * 0.24]
  ];

  const handleProfile = [
    [0, 0],
    [0.034 * S, 0],
    [0.041 * S, 0.016 * S],
    [0.043 * S, 0.036 * S],
    [0.032 * S, 0.056 * S],
    [0.025 * S, 0.102 * S],
    [0.028 * S, 0.155 * S],
    [0.034 * S, 0.186 * S],
    [0.032 * S, L.handleLen],
    [0, L.handleLen]
  ];
  const handleGeo = makeLatheProfile(handleProfile, 18);
  const handleMesh = markNamedPart(makeMesh('clacker_handle', handleGeo, matDarkWood));
  handleMesh.position.set(0, L.handleBaseY, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const pommelCapGeo = makeLatheProfile([
    [0, 0],
    [0.035 * S, 0],
    [0.037 * S, 0.008 * S],
    [0.030 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 16);
  const pommelCap = makeMesh('clacker_pommel_cap', pommelCapGeo, matBrass);
  pommelCap.position.set(0, L.handleBaseY, 0);
  animGroup.add(pommelCap);
  pommelCapGeo.dispose();

  for (const [rIdx, ry, rRing] of [[1, 0.072, 0.030], [2, 0.104, 0.028], [3, 0.136, 0.030]]) {
    const ringGeo = new THREE.TorusGeometry(rRing * S, 0.0045 * S, 8, 16);
    const gripRing = makeMesh(`clacker_grip_ring_${rIdx}`, ringGeo, matBrass);
    gripRing.rotation.x = Math.PI * 0.5;
    gripRing.position.set(0, L.handleBaseY + ry * S, 0);
    animGroup.add(gripRing);
    ringGeo.dispose();
  }

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.041 * S, L.ferruleH * 0.35],
    [0.042 * S, L.ferruleH * 0.72],
    [0.038 * S, L.ferruleH],
    [0, L.ferruleH]
  ], 18);
  const ferruleMesh = markNamedPart(makeMesh('clacker_ferrule', ferruleGeo, matBrass));
  ferruleMesh.position.set(0, L.handleBaseY + L.handleLen - L.ferruleH * 0.45, 0);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const centerPts = makePaddlePoints(L.paddleW, L.paddleH, L.neckHalfW);
  const centerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(centerPts, L.centerThick, L.paddleBevel, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
  }));
  const centerPaddle = markNamedPart(makeMesh('clacker_center_paddle', centerGeo, matWood));
  centerPaddle.position.set(0, L.paddleBaseY, 0);
  animGroup.add(centerPaddle);
  centerGeo.dispose();

  const crownCapPts = [
    [-L.paddleW * 0.36, L.paddleH * 0.84],
    [L.paddleW * 0.36, L.paddleH * 0.84],
    [L.paddleW * 0.31, L.paddleH * 0.93],
    [L.paddleW * 0.16, L.paddleH * 0.99],
    [0, L.paddleH * 1.005],
    [-L.paddleW * 0.16, L.paddleH * 0.99],
    [-L.paddleW * 0.31, L.paddleH * 0.93]
  ];
  const crownTrimGeo = makeBeveledExtrude(crownCapPts, L.centerThick + 0.005 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  });
  const crownTrim = makeMesh('clacker_center_crown_trim', crownTrimGeo, matPaint);
  crownTrim.position.set(0, L.paddleBaseY, 0);
  animGroup.add(crownTrim);
  crownTrimGeo.dispose();

  const strikePadGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.038 * S, 0.005 * S],
    [0.030 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  for (const sz of [-1, 1]) {
    const pad = makeMesh(`clacker_strike_pad_${sz > 0 ? 'f' : 'b'}`, strikePadGeo, matDarkWood);
    pad.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    pad.position.set(0, L.paddleBaseY + L.paddleH * 0.66, sz * (L.centerThick * 0.5 + L.paddleBevel - 0.001 * S));
    animGroup.add(pad);
  }
  strikePadGeo.dispose();

  const yokeLenZ = L.hingeZ * 2 + 0.028 * S;
  const yokeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, yokeLenZ, 0.005 * S, 2, L.smoothness));
  const yokeX = L.neckHalfW + 0.011 * S;
  for (const sx of [-1, 1]) {
    const yoke = markNamedPart(makeMesh(`clacker_hinge_yoke_${sx > 0 ? 'l' : 'r'}`, yokeSideGeo, matBrass));
    yoke.position.set(sx * yokeX, L.hingeY, 0);
    animGroup.add(yoke);
  }
  yokeSideGeo.dispose();

  const axleSpan = (yokeX + 0.012 * S) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [0.0085 * S, -axleSpan * 0.5],
    [0.0085 * S, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 12);
  const acornGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.014 * S, 0.006 * S],
    [0.010 * S, 0.013 * S],
    [0, 0.015 * S]
  ], 12);
  const washerGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.018 * S, -0.004 * S],
    [0.018 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 14);

  for (const sz of [-1, 1]) {
    const tagZ = sz > 0 ? 'f' : 'b';
    const axle = makeMesh(`clacker_hinge_axle_${tagZ}`, axleGeo, matBrass);
    axle.rotation.z = -Math.PI * 0.5;
    axle.position.set(0, L.hingeY, sz * L.hingeZ);
    animGroup.add(axle);

    for (const sx of [-1, 1]) {
      const nut = makeMesh(`clacker_axle_nut_${tagZ}_${sx > 0 ? 'l' : 'r'}`, acornGeo, matBrass);
      nut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      nut.position.set(sx * (yokeX + 0.006 * S), L.hingeY, sz * L.hingeZ);
      animGroup.add(nut);

      const washer = makeMesh(`clacker_washer_${tagZ}_${sx > 0 ? 'l' : 'r'}`, washerGeo, matDarkWood);
      washer.rotation.z = -Math.PI * 0.5;
      washer.position.set(sx * (L.neckHalfW + 0.002 * S), L.hingeY, sz * L.hingeZ);
      animGroup.add(washer);
    }
  }
  axleGeo.dispose();
  acornGeo.dispose();
  washerGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_clacker_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E2B452';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -14);
      ctx2d.quadraticCurveTo(18, -rOuter * 0.52, 0, -rOuter * 0.80);
      ctx2d.quadraticCurveTo(-18, -rOuter * 0.52, 0, -14);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.14 });

  const outerH = L.paddleH - 0.032 * S;
  const outerW = L.paddleW * 0.94;
  const outerPivotDropY = -0.026 * S;
  const outerPts = makePaddlePoints(outerW, outerH, L.neckHalfW * 0.94);
  const outerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.outerThick, L.paddleBevel, {
    axis: 'z', cornerRadius: 0.013 * S, bevelSegments: 2, smoothBevel: true
  }));
  const outerBandPts = [
    [-outerW * 0.44, outerH * 0.44],
    [outerW * 0.44, outerH * 0.44],
    [outerW * 0.48, outerH * 0.55],
    [-outerW * 0.48, outerH * 0.55]
  ];
  const outerBandGeo = makeBeveledExtrude(outerBandPts, L.outerThick + 0.005 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  });
  const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.0055 * S, 8, 18);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  const frontPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'clacker_front_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const frontOffset = makeOffsetGroup(frontPivot, 'clacker_front_offset', { rot: [L.spreadRad, 0, 0] });

  const rearPivot = markNamedPart(mountPivotAtLocal('clacker_rear_pivot', animGroup, [0, L.hingeY, -L.hingeZ], {
    role: 'clacker_rear_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const rearOffset = makeOffsetGroup(rearPivot, 'clacker_rear_offset', { rot: [-L.spreadRad, 0, 0] });

  const outerSides = [
    { tag: 'front', sz: 1, host: frontOffset, face: '+z' },
    { tag: 'rear', sz: -1, host: rearOffset, face: '-z' }
  ];
  for (const side of outerSides) {
    const paddle = markNamedPart(makeMesh(`clacker_${side.tag}_paddle`, outerGeo, matWood));
    paddle.position.set(0, outerPivotDropY, 0);
    side.host.add(paddle);

    const band = makeMesh(`clacker_${side.tag}_paint_band`, outerBandGeo, matPaint);
    band.position.set(0, outerPivotDropY, 0);
    side.host.add(band);

    const faceZ = side.sz * (L.outerThick * 0.5 + L.paddleBevel);
    const rosetteY = outerPivotDropY + outerH * 0.70;
    const decalDiam = Math.min(outerW * 0.52, 0.115 * S);
    mountSurfaceDecal(`clacker_${side.tag}_rosette`, paddle, matRosetteDecal, [decalDiam, decalDiam], {
      face: side.face,
      shape: 'circle',
      offsetUV: [0, outerH * 0.20],
      surfaceOffset: 0.0042 * S,
      parent: side.host
    });

    const bezel = makeMesh(`clacker_${side.tag}_bezel`, bezelGeo, matBrass);
    bezel.position.set(0, rosetteY, faceZ + side.sz * 0.003 * S);
    side.host.add(bezel);

    const gem = makeMesh(`clacker_${side.tag}_gem`, gemGeo, matGem, false);
    gem.position.set(0, rosetteY, faceZ + side.sz * 0.011 * S);
    gem.scale.set(1.0, 1.0, 0.62);
    side.host.add(gem);

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`clacker_${side.tag}_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * (outerW * 0.34), outerPivotDropY + outerH * 0.495, faceZ + side.sz * 0.004 * S);
      side.host.add(riv);
    }
  }
  outerGeo.dispose();
  outerBandGeo.dispose();
  bezelGeo.dispose();
  gemGeo.dispose();
  rivetGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14);
  const eyelet = makeMesh('clacker_lanyard_eyelet', eyeletGeo, matBrass);
  eyelet.position.set(0.044 * S, L.handleBaseY + 0.032 * S, 0);
  animGroup.add(eyelet);
  eyeletGeo.dispose();

  const cordY0 = L.handleBaseY + 0.028 * S;
  const cordLowY = Math.max(L.hasDisplayStand ? L.standTopY + 0.022 * S : 0.028 * S, cordY0 - 0.010 * S);
  const cordPts = [
    [0.048 * S, cordY0, 0],
    [0.092 * S, cordY0 + 0.008 * S, 0.014 * S],
    [0.128 * S, cordLowY + 0.024 * S, 0.022 * S],
    [0.146 * S, cordLowY + 0.004 * S, 0.016 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.0055 * S, 0.0052 * S, 0.0050 * S, 0.0052 * S], 14, 8, {
    capEnds: true
  });
  const cordMesh = markNamedPart(makeMesh('clacker_wrist_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.010 * S, -0.006 * S],
    [0.012 * S, 0],
    [0.010 * S, 0.006 * S],
    [0, 0.010 * S]
  ], 12);
  const beadMesh = makeMesh('clacker_cord_bead', beadGeo, matBrass);
  beadMesh.position.set(0.114 * S, cordLowY + 0.026 * S, 0.020 * S);
  beadMesh.rotation.z = -0.65;
  animGroup.add(beadMesh);
  beadGeo.dispose();

  const tasselTop = cordPts[3];
  const tasselCapGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.013 * S, -0.010 * S],
    [0, -0.012 * S]
  ], 12);
  const tasselCap = makeMesh('clacker_tassel_cap', tasselCapGeo, matBrass);
  tasselCap.position.set(tasselTop[0], tasselTop[1], tasselTop[2]);
  tasselCap.rotation.z = 0.14 + (rand() - 0.5) * 0.06;
  animGroup.add(tasselCap);
  tasselCapGeo.dispose();

  const tasselBellGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.011 * S, -0.010 * S],
    [0.018 * S, -0.036 * S],
    [0.021 * S, -0.056 * S],
    [0, -0.054 * S]
  ], 14);
  const tasselBell = markNamedPart(makeMesh('clacker_wrist_tassel', tasselBellGeo, matCord));
  tasselBell.position.set(tasselTop[0], tasselTop[1], tasselTop[2]);
  tasselBell.rotation.z = tasselCap.rotation.z;
  animGroup.add(tasselBell);
  tasselBellGeo.dispose();

  if (L.hasDisplayStand) {
    const standW = 0.27 * S;
    const standD = 0.165 * S;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, L.standBaseH, standD, 0.012 * S, 2, L.smoothness, 0.88));
    const plinthMesh = markNamedPart(makeMesh('clacker_stand_plinth', plinthGeo, matDarkWood));
    plinthMesh.position.set(0, L.standFootH + L.standBaseH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0],
      [0.021 * S, L.standFootH * 0.65],
      [0.017 * S, L.standFootH + 0.004 * S],
      [0, L.standFootH + 0.004 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`clacker_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (standW * 0.37), 0, sz * (standD * 0.35));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.060 * S, -0.006 * S],
      [0.056 * S, 0.014 * S],
      [0.049 * S, 0.030 * S],
      [0.043 * S, 0.030 * S],
      [0.041 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 18);
    const cradleMesh = markNamedPart(makeMesh('clacker_stand_cradle', cradleGeo, matWood));
    cradleMesh.position.set(0, L.standTopY, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `clacker_stand_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.088 * S, L.standTopY - 0.004 * S, 0],
        [sx * 0.044 * S, L.standTopY + 0.024 * S, 0],
        [0.0065 * S, 0.0055 * S],
        matBrass,
        { embed: 0.008 * S, parent: animGroup }
      );
    }

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('clacker_stand_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.standFootH + L.standBaseH * 0.50, standD * 0.495);
    plaqueMesh.rotation.x = -0.14;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_clacker_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2812';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLACKERS', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('clacker_plaque_label', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.024 * S], {
      face: '+z',
      surfaceOffset: 0.0038 * S,
      parent: animGroup
    });

    const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const pip = makeMesh(`clacker_plaque_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGem, false);
      pip.position.set(sx * 0.052 * S, L.standFootH + L.standBaseH * 0.50, standD * 0.50 + 0.004 * S);
      animGroup.add(pip);
    }
    pipGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.handleBaseY + L.handleLen * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.paddleBaseY + L.paddleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', frontOffset, [0, outerPivotDropY + outerH * 0.70, L.outerThick * 0.5 + L.paddleBevel + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wood_clackers_body',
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