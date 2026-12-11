// Asset: toy_rocking_horse | Pack: holiday | OpenPoly3D V1.0 Recipe
// Heirloom carved wooden rocking horse with rolling rocker arc, sculpted steed silhouette, and toggleable saddle/bridle tack.
// Rig: static_diorama with zeroed rocker_pivot at arc center for physically accurate rolling tilt.

export const meta = {
  id: 'toy_rocking_horse',
  name: 'Toy Rocking Horse',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rocking_toy', 'sittable_mount', 'customizable_colorway'],
  sceneTags: ['holiday', 'toy', 'rocking_horse', 'nursery', 'wood', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Saddle seat center for plush toys, gifts, or child characters',
    reins_anchor: 'Neck handlebar grip point for character hands or holiday ribbons',
    top_stack: 'Optional crest mount above saddle for small ornaments or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'nordic_pine', 'royal_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rockerSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.88,
      max: 1.28,
      step: 0.04
    },
    hasSaddleAndBridle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      label: 'Classic Crimson Heirloom',
      values: { colorway: 'classic_crimson', accentColor: '', rockerSpan: 1.08, hasSaddleAndBridle: true, rockTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare-Wood Pony',
      values: { colorway: 'nordic_pine', accentColor: '', rockerSpan: 0.88, hasSaddleAndBridle: false, rockTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Ivory Steed',
      values: { colorway: 'royal_ivory', accentColor: '', rockerSpan: 1.28, hasSaddleAndBridle: true, rockTilt: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fireside Holiday Glow',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', rockerSpan: 1.12, hasSaddleAndBridle: true, rockTilt: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Long-Arc Carousel',
      values: { colorway: 'nordic_pine', accentColor: '#FFD166', rockerSpan: 1.20, hasSaddleAndBridle: false, rockTilt: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_box',
    'wooden_toy_train',
    'nutcracker_figurine',
    'nursery_toy_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
    makeConformedSaddlePad, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'royal_ivory'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rockerSpan = clamp(options.rockerSpan, 0.88, 1.28, 1.08);
  const hasSaddleAndBridle = options.hasSaddleAndBridle !== undefined ? Boolean(options.hasSaddleAndBridle) : true;
  const rockTilt = clamp(options.rockTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rockerSpan, hasSaddleAndBridle, rockTilt, nightMode, scale: scaleVal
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
    classic_crimson: {
      paint: '#EFE4D2',
      wood: '#9C6B3F',
      mane: '#5A3A22',
      cloth: '#C93B4B',
      leather: '#6E3B23',
      brass: '#D4A24C',
      blush: '#F09A8E',
      iris: '#4B2E1A',
      glow: '#FF9E2C'
    },
    nordic_pine: {
      paint: '#D8CFC0',
      wood: '#8C6239',
      mane: '#473120',
      cloth: '#2E6F40',
      leather: '#5E3A24',
      brass: '#CFA049',
      blush: '#E89588',
      iris: '#2F3D2B',
      glow: '#FFD166'
    },
    royal_ivory: {
      paint: '#F6F0E4',
      wood: '#7A4E2A',
      mane: '#3D2B22',
      cloth: '#2F5FA8',
      leather: '#4E2E1C',
      brass: '#E0B252',
      blush: '#F4A298',
      iris: '#2B3A55',
      glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = rockerSpan * 0.5 * S;
  const rArc = 1.32 * S;
  const rockerThick = 0.044 * S;
  const rockerWidth = 0.036 * S;
  const rockerHalfX = 0.185 * S;
  const bodyLen = 0.50 * S;
  const chestRx = 0.108 * S;
  const chestRy = 0.118 * S;
  const bodyY = 0.43 * S;
  const headLen = 0.275 * S;
  const craniumW = 0.132 * S;
  const craniumH = 0.140 * S;
  const snoutW = 0.084 * S;
  const snoutH = 0.078 * S;
  const headCenterY = 0.72 * S;
  const headCenterZ = 0.305 * S;
  const headPitch = 0.38;
  const rSpreader = 0.018 * S;
  const rHandle = 0.015 * S;
  const rEye = 0.020 * S;
  const rBell = 0.022 * S;

  const L = strictLayout({
    S, halfSpan, rArc, rockerThick, rockerWidth, rockerHalfX,
    bodyLen, chestRx, chestRy, bodyY,
    headLen, craniumW, craniumH, snoutW, snoutH,
    headCenterY, headCenterZ, headPitch,
    rSpreader, rHandle, rEye, rBell
  });

  const toRockerY = (worldY) => worldY - L.rArc;
  const evalRockerBotY = (z) => L.rArc - Math.sqrt(Math.max(0.01, L.rArc * L.rArc - z * z));

  const matPaint = makeMat('mat_horse_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.46, metalness: 0.03,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_rocker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matMane = makeMat('mat_horse_mane', 'wood_natural', {
    color: pal.mane, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_saddle_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matLeather = makeMat('mat_saddle_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_horse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlush = makeMat('mat_horse_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.50, metalness: 0.02
  });
  const matGlow = makeMat('mat_horse_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_horse_paint) matByName.mat_horse_paint.color.set(p.paint);
    if (matByName.mat_rocker_wood) matByName.mat_rocker_wood.color.set(p.wood);
    if (matByName.mat_horse_mane) matByName.mat_horse_mane.color.set(p.mane);
    if (matByName.mat_saddle_cloth) matByName.mat_saddle_cloth.color.set(p.cloth);
    if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
    if (matByName.mat_horse_brass) matByName.mat_horse_brass.color.set(p.brass);
    if (matByName.mat_horse_blush) matByName.mat_horse_blush.color.set(p.blush);
    if (matByName.mat_horse_glow) {
      matByName.mat_horse_glow.color.set(gHex);
      setDayEmissive(matByName.mat_horse_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_horse_glow, gHex, 1.35);
    }
  });

  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.rArc, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    idleMotion: { swayAmpDeg: 9, swayHz: 0.65 }
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [rockTilt * 0.24, 0, 0] });

  // 1. Curved Wooden Rockers (L & R) + Cross-Spreaders + Brass Bolts
  const rockerPts = [];
  const arcSamples = 18;
  for (let i = 0; i <= arcSamples; i++) {
    const t = i / arcSamples;
    const z = -L.halfSpan + t * (2 * L.halfSpan);
    const tipLift = Math.pow(Math.abs(z) / L.halfSpan, 4) * 0.022 * S;
    rockerPts.push([z, evalRockerBotY(z) + tipLift]);
  }
  const frontTipY = evalRockerBotY(L.halfSpan) + 0.022 * S;
  rockerPts.push([L.halfSpan + 0.018 * S, frontTipY + L.rockerThick * 0.55]);
  for (let i = arcSamples; i >= 0; i--) {
    const t = i / arcSamples;
    const z = -L.halfSpan + t * (2 * L.halfSpan);
    const tipLift = Math.pow(Math.abs(z) / L.halfSpan, 4) * 0.022 * S;
    const midSwel = (1 - Math.abs(z) / L.halfSpan) * 0.008 * S;
    rockerPts.push([z, evalRockerBotY(z) + tipLift + L.rockerThick + midSwel]);
  }
  const rearTipY = evalRockerBotY(-L.halfSpan) + 0.022 * S;
  rockerPts.push([-L.halfSpan - 0.018 * S, rearTipY + L.rockerThick * 0.55]);

  const rockerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rockerPts, L.rockerWidth, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const rockerMeshes = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rMesh = markNamedPart(makeMesh(`rocker_rail_${side}`, rockerGeo, matWood));
    rMesh.position.set(sx * L.rockerHalfX, toRockerY(0), 0);
    rockerOffset.add(rMesh);
    rockerMeshes[side] = rMesh;
  }
  rockerGeo.dispose();

  const barHalfLen = L.rockerHalfX + L.rockerWidth * 0.35;
  const spreaderGeo = makeLatheProfile([
    [0, -barHalfLen],
    [L.rSpreader * 0.85, -barHalfLen],
    [L.rSpreader * 1.05, -barHalfLen * 0.72],
    [L.rSpreader * 0.88, -barHalfLen * 0.35],
    [L.rSpreader * 1.08, 0],
    [L.rSpreader * 0.88, barHalfLen * 0.35],
    [L.rSpreader * 1.05, barHalfLen * 0.72],
    [L.rSpreader * 0.85, barHalfLen],
    [0, barHalfLen]
  ], 12);
  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const spreaderZs = [L.halfSpan * 0.70, 0, -L.halfSpan * 0.70];
  for (const [idx, sz] of spreaderZs.entries()) {
    const barY = evalRockerBotY(sz) + L.rockerThick * 0.52;
    const bar = makeMesh(`rocker_spreader_${idx + 1}`, spreaderGeo, matWood);
    bar.rotation.z = -Math.PI * 0.5;
    bar.position.set(0, toRockerY(barY), sz);
    rockerOffset.add(bar);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const bolt = makeMesh(`rocker_bolt_${idx + 1}_${side}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.rockerHalfX + L.rockerWidth * 0.52), toRockerY(barY), sz);
      rockerOffset.add(bolt);
    }
  }
  spreaderGeo.dispose();
  boltGeo.dispose();

  // 2. Sculpted Wooden Horse Torso (Chibi Steed Proportions)
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.88, 0.94, 0.016 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.04,
    bellyFlat: 0.05
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('horse_torso', torsoGeo, matPaint));
  torsoMesh.position.set(0, toRockerY(L.bodyY), 0);
  rockerOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Painted Rosette Flank Decals (L & R)
  const matFlankDecal = makeCanvasDecal('mat_horse_flank_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = w * 0.06;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8;
      const rad = i % 2 === 0 ? w * 0.24 : w * 0.11;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.44, metalness: 0.08 });

  for (const [side, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`horse_flank_rosette_${side}`, torsoMesh, matFlankDecal, [0.105 * S, 0.105 * S], {
      face,
      shape: 'circle',
      offsetUV: [side === 'l' ? -0.11 * S : 0.11 * S, 0.005 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: rockerOffset
    });
  }

  // 3. Four Galloping Wooden Legs + Hooves + Brass Rocker Brackets
  const hoofGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, 0.022 * S],
    [0.028 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rockerWidth + 0.016 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.8));

  const legConfigs = [
    { name: 'fl', sx: 1, zTop: 0.145 * S, zBot: L.halfSpan * 0.56, kneeZ: 0.25 * S },
    { name: 'fr', sx: -1, zTop: 0.145 * S, zBot: L.halfSpan * 0.56, kneeZ: 0.25 * S },
    { name: 'rl', sx: 1, zTop: -0.145 * S, zBot: -L.halfSpan * 0.56, kneeZ: -0.26 * S },
    { name: 'rr', sx: -1, zTop: -0.145 * S, zBot: -L.halfSpan * 0.56, kneeZ: -0.26 * S }
  ];

  for (const cfg of legConfigs) {
    const yBot = evalRockerBotY(cfg.zBot) + L.rockerThick * 0.72;
    const topX = cfg.sx * (L.chestRx * 0.62);
    const botX = cfg.sx * L.rockerHalfX;
    const midX = (topX + botX) * 0.54;
    const legPts = [
      [topX, toRockerY(L.bodyY - 0.01 * S), cfg.zTop],
      [midX, toRockerY(L.bodyY * 0.62), cfg.kneeZ],
      [botX, toRockerY(yBot + 0.045 * S), cfg.zBot * 0.96],
      [botX, toRockerY(yBot - 0.012 * S), cfg.zBot]
    ];
    const legGeo = makeTaperedTube(legPts, [0.048 * S, 0.036 * S, 0.028 * S, 0.026 * S], 12, 10, {
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`horse_leg_${cfg.name}`, legGeo, matPaint));
    rockerOffset.add(legMesh);
    legGeo.dispose();

    const hoof = makeMesh(`horse_hoof_${cfg.name}`, hoofGeo, matMane);
    hoof.position.set(botX, toRockerY(yBot - 0.008 * S), cfg.zBot);
    rockerOffset.add(hoof);

    const bracket = makeMesh(`horse_bracket_${cfg.name}`, bracketGeo, matBrass);
    bracket.position.set(botX, toRockerY(yBot + 0.004 * S), cfg.zBot);
    rockerOffset.add(bracket);
  }
  hoofGeo.dispose();
  bracketGeo.dispose();

  // 4. Arched Neck + Turned Wooden Handlebar + Sculpted Equine Head
  const neckPts = [
    [0, toRockerY(L.bodyY + 0.02 * S), 0.14 * S],
    [0, toRockerY(L.bodyY + 0.14 * S), 0.22 * S],
    [0, toRockerY(L.headCenterY - 0.04 * S), 0.28 * S],
    [0, toRockerY(L.headCenterY + 0.01 * S), L.headCenterZ]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.078 * S, 0.068 * S, 0.056 * S, 0.048 * S], 14, 12, {
    aspect: 0.86, normalHint: [1, 0, 0], capEnds: true
  });
  const neckMesh = markNamedPart(makeMesh('horse_neck', neckGeo, matPaint));
  rockerOffset.add(neckMesh);
  neckGeo.dispose();

  // Turned Wooden Grab Handlebar through Neck
  const handleHalfW = 0.135 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleHalfW],
    [L.rHandle * 1.25, -handleHalfW + 0.008 * S],
    [L.rHandle * 1.15, -handleHalfW + 0.024 * S],
    [L.rHandle * 0.85, -handleHalfW * 0.55],
    [L.rHandle * 0.92, 0],
    [L.rHandle * 0.85, handleHalfW * 0.55],
    [L.rHandle * 1.15, handleHalfW - 0.024 * S],
    [L.rHandle * 1.25, handleHalfW - 0.008 * S],
    [0, handleHalfW]
  ], 12);
  const handleBar = markNamedPart(makeMesh('horse_handlebar', handleGeo, matWood));
  handleBar.rotation.z = -Math.PI * 0.5;
  handleBar.position.set(0, toRockerY(L.headCenterY - 0.065 * S), 0.268 * S);
  rockerOffset.add(handleBar);
  handleGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(L.rHandle * 1.05, 0.0045 * S, 8, 12);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ferrule = makeMesh(`handlebar_ferrule_${side}`, ferruleGeo, matBrass);
    ferrule.rotation.y = Math.PI * 0.5;
    ferrule.position.set(sx * 0.058 * S, toRockerY(L.headCenterY - 0.065 * S), 0.268 * S);
    rockerOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // Sculpted Equine Head Group
  const headGroup = new THREE.Group();
  headGroup.name = 'horse_head_group';
  headGroup.position.set(0, toRockerY(L.headCenterY), L.headCenterZ);
  headGroup.rotation.x = L.headPitch;
  rockerOffset.add(headGroup);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: 0.028 * S,
    browRidge: 0.006 * S
  };
  const headGeo = makeCreatureHeadLoft({ ...headSpec, tubularSeg: 14, radialSeg: 12 });
  const headMesh = markNamedPart(makeMesh('horse_head', headGeo, matPaint));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Stylized Eyes, Blush Cheeks, Nostrils, and Carved Ears via evalCreatureHeadPoint
  const blushGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.010 * S, 0.006 * S, 1, 2.4);
  const nostrilGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const earGeo = makeTaperedTube([
    [0, -0.012 * S, 0],
    [0, 0.032 * S, 0.004 * S],
    [0, 0.068 * S, 0.008 * S]
  ], [0.020 * S, 0.018 * S, 0.006 * S], 8, 8, { aspect: 0.65, normalHint: [0, 0, 1], capEnds: true });

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const eyePt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 72, 0.002 * S);
    const eyeRes = buildStylizedEye(`horse_eye_${side}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFF8EE',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false
    });
    eyeRes.group.position.set(eyePt[0], eyePt[1], eyePt[2]);
    eyeRes.group.rotation.y = sgn * 1.18;
    headGroup.add(eyeRes.group);

    const blushPt = evalCreatureHeadPoint(headSpec, 0.54, sgn * 84, -0.002 * S);
    const blush = makeMesh(`horse_blush_${side}`, blushGeo, matBlush, false);
    blush.position.set(blushPt[0], blushPt[1], blushPt[2]);
    blush.rotation.y = sgn * 1.32;
    headGroup.add(blush);

    const nosPt = evalCreatureHeadPoint(headSpec, 0.86, sgn * 50, -0.002 * S);
    const nostril = makeMesh(`horse_nostril_${side}`, nostrilGeo, matMane, false);
    nostril.position.set(nosPt[0], nosPt[1], nosPt[2]);
    headGroup.add(nostril);

    const earPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 34, -0.008 * S);
    const ear = markNamedPart(makeMesh(`horse_ear_${side}`, earGeo, matPaint));
    ear.position.set(earPt[0], earPt[1], earPt[2]);
    ear.rotation.set(-0.22, sgn * 0.20, -sgn * 0.26);
    headGroup.add(ear);
  }
  blushGeo.dispose();
  nostrilGeo.dispose();
  earGeo.dispose();

  // 5. Carved Flowing Wooden Mane & Swept Tail
  const manePts = [
    [0, toRockerY(L.bodyY + 0.11 * S), 0.105 * S],
    [0, toRockerY(L.bodyY + 0.20 * S), 0.165 * S],
    [0, toRockerY(L.headCenterY - 0.04 * S), 0.225 * S],
    [0, toRockerY(L.headCenterY + 0.065 * S), 0.275 * S],
    [0, toRockerY(L.headCenterY + 0.058 * S), 0.345 * S]
  ];
  const maneGeo = makeTaperedTube(manePts, [0.022 * S, 0.036 * S, 0.042 * S, 0.038 * S, 0.018 * S], 14, 10, {
    profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
  });
  const maneMesh = markNamedPart(makeMesh('horse_mane', maneGeo, matMane));
  rockerOffset.add(maneMesh);
  maneGeo.dispose();

  // Secondary scalloped mane locks for artisan toy carving detail
  const lockGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.048 * S, 0.011 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const lock = makeMesh(`horse_mane_lock_${i + 1}`, lockGeo, matMane);
    lock.position.set(
      (i % 2 === 0 ? 1 : -1) * 0.008 * S,
      toRockerY(L.bodyY + (0.14 + t * 0.18) * S),
      (0.11 + t * 0.13) * S
    );
    lock.rotation.set(-0.45 + (rand() - 0.5) * 0.10, 0, (i % 2 === 0 ? 0.14 : -0.14));
    rockerOffset.add(lock);
  }
  lockGeo.dispose();

  const tailPts = [
    [0, toRockerY(L.bodyY + 0.045 * S), -0.215 * S],
    [0, toRockerY(L.bodyY + 0.025 * S), -0.295 * S],
    [0, toRockerY(L.bodyY - 0.09 * S), -0.345 * S],
    [0, toRockerY(L.bodyY - 0.21 * S), -0.330 * S],
    [0, toRockerY(L.bodyY - 0.27 * S), -0.365 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.026 * S, 0.044 * S, 0.048 * S, 0.036 * S, 0.014 * S], 14, 10, {
    capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('horse_tail', tailGeo, matMane));
  rockerOffset.add(tailMesh);
  tailGeo.dispose();

  // 6. Toggleable Tack: Quilted Saddle Blanket, Leather Saddle, Stirrups, Bridle, Reins & Festive Bell
  if (hasSaddleAndBridle) {
    const padGeo = makeConformedSaddlePad(torsoSpec, -0.145 * S, 0.125 * S, {
      segZ: 12, segA: 14, spanAngleDeg: 132, thickness: 0.014 * S, clearance: 0.005 * S
    });
    const padMesh = markNamedPart(makeMesh('horse_saddle_blanket', padGeo, matCloth));
    padMesh.position.set(0, toRockerY(L.bodyY), 0);
    rockerOffset.add(padMesh);
    padGeo.dispose();

    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, 0.034 * S, 0.205 * S, 0.014 * S, 2, 2.4));
    const seatMesh = markNamedPart(makeMesh('horse_saddle_seat', seatGeo, matLeather));
    seatMesh.position.set(0, toRockerY(L.bodyY + L.chestRy + 0.012 * S), -0.010 * S);
    rockerOffset.add(seatMesh);
    seatGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.048 * S, 0.046 * S, 0.014 * S, 2, 2.4));
    const pommel = makeMesh('horse_saddle_pommel', pommelGeo, matLeather);
    pommel.position.set(0, toRockerY(L.bodyY + L.chestRy + 0.034 * S), 0.082 * S);
    pommel.rotation.x = -0.25;
    rockerOffset.add(pommel);
    pommelGeo.dispose();

    const cantleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.056 * S, 0.048 * S, 0.015 * S, 2, 2.4));
    const cantle = makeMesh('horse_saddle_cantle', cantleGeo, matLeather);
    cantle.position.set(0, toRockerY(L.bodyY + L.chestRy + 0.038 * S), -0.098 * S);
    cantle.rotation.x = 0.28;
    rockerOffset.add(cantle);
    cantleGeo.dispose();

    // Belly Girth Strap
    const girthPts = [];
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      girthPts.push([
        Math.sin(ang) * (L.chestRx + 0.012 * S),
        toRockerY(L.bodyY + Math.cos(ang) * (L.chestRy + 0.010 * S)),
        -0.008 * S
      ]);
    }
    const girthGeo = makeTaperedTube(girthPts, 0.012 * S, 18, 8, { closed: true, profile: 'strap' });
    const girthMesh = makeMesh('horse_girth_strap', girthGeo, matLeather);
    rockerOffset.add(girthMesh);
    girthGeo.dispose();

    // Stirrup Straps + Brass Stirrups (L & R)
    const stirrupRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const strapGeo = makeTaperedTube([
        [sx * (L.chestRx * 0.92), toRockerY(L.bodyY + L.chestRy * 0.82), -0.005 * S],
        [sx * (L.chestRx + 0.028 * S), toRockerY(L.bodyY + 0.01 * S), -0.005 * S],
        [sx * (L.chestRx + 0.032 * S), toRockerY(L.bodyY - 0.105 * S), -0.005 * S]
      ], 0.009 * S, 8, 6, { profile: 'strap', capEnds: true });
      const strap = makeMesh(`horse_stirrup_strap_${side}`, strapGeo, matLeather);
      rockerOffset.add(strap);
      strapGeo.dispose();

      const stirrup = makeMesh(`horse_stirrup_${side}`, stirrupRingGeo, matBrass);
      stirrup.position.set(sx * (L.chestRx + 0.032 * S), toRockerY(L.bodyY - 0.125 * S), -0.005 * S);
      stirrup.rotation.y = Math.PI * 0.5;
      rockerOffset.add(stirrup);
    }
    stirrupRingGeo.dispose();

    // Bridle Noseband + Bit Rings + Swept Reins
    const nosePts = [];
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      nosePts.push([
        Math.sin(ang) * (L.snoutW * 0.54),
        -0.020 * S + Math.cos(ang) * (L.snoutH * 0.56),
        L.headLen * 0.62
      ]);
    }
    const noseBandGeo = makeTaperedTube(nosePts, 0.0075 * S, 14, 6, { closed: true, profile: 'strap' });
    const noseBand = makeMesh('horse_bridle_noseband', noseBandGeo, matLeather);
    headGroup.add(noseBand);
    noseBandGeo.dispose();

    const bitRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 12);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const bitRing = makeMesh(`horse_bit_ring_${side}`, bitRingGeo, matBrass);
      bitRing.rotation.y = Math.PI * 0.5;
      bitRing.position.set(sx * (L.snoutW * 0.58), -0.032 * S, L.headLen * 0.60);
      headGroup.add(bitRing);

      const reinGeo = makeTaperedTube([
        [sx * 0.052 * S, toRockerY(L.headCenterY - 0.088 * S), L.headCenterZ + 0.145 * S],
        [sx * 0.086 * S, toRockerY(L.bodyY + 0.14 * S), 0.21 * S],
        [sx * 0.068 * S, toRockerY(L.bodyY + L.chestRy + 0.032 * S), 0.082 * S]
      ], 0.007 * S, 10, 6, { profile: 'strap', capEnds: true });
      const rein = makeMesh(`horse_rein_${side}`, reinGeo, matLeather);
      rockerOffset.add(rein);
      reinGeo.dispose();
    }
    bitRingGeo.dispose();

    // Festive Neck Collar + Asymmetric Left Ribbon Bow & Glowing Holiday Jingle Bell
    const collarMesh = makeMesh('horse_holiday_collar', new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 18), matCloth);
    collarMesh.position.set(0, toRockerY(L.bodyY + 0.145 * S), 0.215 * S);
    collarMesh.rotation.set(Math.PI * 0.34, 0, 0);
    rockerOffset.add(collarMesh);

    const bowLoopGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.018 * S, 0.009 * S, 1, 2.4);
    for (const [bIdx, ang] of [[1, 0.42], [2, -0.42]]) {
      const bow = makeMesh(`horse_collar_bow_${bIdx}`, bowLoopGeo, matCloth);
      bow.position.set(0.056 * S, toRockerY(L.bodyY + 0.125 * S + (bIdx === 1 ? 0.012 * S : -0.012 * S)), 0.258 * S);
      bow.rotation.set(0, 0.55, ang);
      rockerOffset.add(bow);
    }
    bowLoopGeo.dispose();

    const bellShellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBell, 1)));
    const bellShell = markNamedPart(makeMesh('horse_jingle_bell', bellShellGeo, matBrass));
    bellShell.position.set(0.042 * S, toRockerY(L.bodyY + 0.095 * S), 0.272 * S);
    rockerOffset.add(bellShell);
    bellShellGeo.dispose();

    const bellCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBell * 0.58, 0)));
    const bellCore = makeMesh('horse_jingle_bell_glow', bellCoreGeo, matGlow, false);
    bellCore.position.set(0.042 * S, toRockerY(L.bodyY + 0.088 * S), 0.285 * S);
    rockerOffset.add(bellCore);
    bellCoreGeo.dispose();
  } else {
    // Bare-Wood Carved Seat Contour + Festive Painted Collar Charm
    const collarGeo = new THREE.TorusGeometry(0.064 * S, 0.010 * S, 8, 16);
    const collar = makeMesh('horse_carved_collar', collarGeo, matBrass);
    collar.position.set(0, toRockerY(L.bodyY + 0.145 * S), 0.215 * S);
    collar.rotation.set(Math.PI * 0.34, 0, 0);
    rockerOffset.add(collar);
    collarGeo.dispose();

    const starCharmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const starCharm = makeMesh('horse_collar_star_glow', starCharmGeo, matGlow, false);
    starCharm.position.set(0, toRockerY(L.bodyY + 0.105 * S), 0.274 * S);
    rockerOffset.add(starCharm);
    starCharmGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  const seatTopY = L.bodyY + L.chestRy + (hasSaddleAndBridle ? 0.032 * S : 0.008 * S);
  addSocket('seat_point', rockerOffset, [0, toRockerY(seatTopY), -0.010 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('reins_anchor', rockerOffset, [0, toRockerY(L.headCenterY - 0.065 * S), 0.268 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });
  addSocket('top_stack', rockerOffset, [0, toRockerY(seatTopY + 0.02 * S), -0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(rockerOffset, {
    name: 'col_rocking_horse_body',
    type: 'box',
    parentNode: rockerOffset,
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