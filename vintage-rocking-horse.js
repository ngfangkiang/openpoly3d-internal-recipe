// Asset: vintage_rocking_horse | Pack: holiday | OpenPoly3D V1.0 Recipe
// Heirloom carved wooden rocking horse with curved rockers, sculpted equine body, optional leather saddle & brass night-lantern

export const meta = {
  id: 'vintage_rocking_horse',
  name: 'Vintage Rocking Horse',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rideable_prop', 'rocking_motion', 'customizable_colorway'],
  sceneTags: ['holiday', 'nursery', 'vintage', 'toy', 'horse', 'wood', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of the horse saddle for seating a plush toy or chibi rider',
    reins_anchor: 'Turned wooden neck grab handles for hands or ribbon attachment',
    slot_1: 'Rear wooden cross-spar platform for stacking small gift boxes or holiday props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_dapple',
      options: ['heirloom_dapple', 'cherry_crimson', 'nordic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rockerSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.96,
      max: 1.42,
      step: 0.04
    },
    hasSaddleAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      label: 'Heirloom Dapple Horse',
      values: { colorway: 'heirloom_dapple', accentColor: '', rockerSpan: 1.18, hasSaddleAndLantern: true, rockAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Nordic Bare-Wood Pony',
      values: { colorway: 'nordic_cream', accentColor: '', rockerSpan: 0.96, hasSaddleAndLantern: false, rockAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Victorian Charger',
      values: { colorway: 'cherry_crimson', accentColor: '', rockerSpan: 1.42, hasSaddleAndLantern: true, rockAngle: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nursery Glow Rocker',
      values: { colorway: 'heirloom_dapple', accentColor: '#FF9E2C', rockerSpan: 1.22, hasSaddleAndLantern: true, rockAngle: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Minimalist Rocker',
      values: { colorway: 'cherry_crimson', accentColor: '#D4A24C', rockerSpan: 1.30, hasSaddleAndLantern: false, rockAngle: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_wooden_toy_train',
    'holiday_gift_box_stack',
    'cozy_nursery_floor_lamp',
    'carved_nutcracker_figurine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_dapple', 'cherry_crimson', 'nordic_cream'], 'heirloom_dapple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rockerSpan = clamp(options.rockerSpan, 0.96, 1.42, 1.18);
  const hasSaddleAndLantern = options.hasSaddleAndLantern !== undefined ? Boolean(options.hasSaddleAndLantern) : true;
  const rockAngle = clamp(options.rockAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rockerSpan, hasSaddleAndLantern, rockAngle, nightMode, scale: scaleVal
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
    heirloom_dapple: {
      body: '#EAE2D3',
      wood: '#8C5830',
      woodDark: '#633C1F',
      saddle: '#A8323E',
      blanket: '#2E5B4C',
      mane: '#5A3B24',
      brass: '#D4A24C',
      hoof: '#3E332B',
      glow: '#FF9E2C'
    },
    cherry_crimson: {
      body: '#9E3339',
      wood: '#5C371E',
      woodDark: '#3E2414',
      saddle: '#2F5241',
      blanket: '#D9A74A',
      mane: '#E6D6B8',
      brass: '#E2B455',
      hoof: '#2F2620',
      glow: '#FFD166'
    },
    nordic_cream: {
      body: '#F4EEE1',
      wood: '#B88B58',
      woodDark: '#8A643B',
      saddle: '#3B6B8C',
      blanket: '#C95A4B',
      mane: '#9E744B',
      brass: '#B8C4D0',
      hoof: '#5E4B3C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_dapple;
  const glowHex = resolveHex(accentColor, pal.glow);
  const saddleHex = resolveHex(accentColor, pal.saddle);

  const S = scaleVal;
  const halfSpan = rockerSpan * 0.5 * S;
  const rockerRise = 0.145 * S;
  const rockerBeamH = 0.068 * S;
  const rockerThick = 0.036 * S;
  const rockerHalfW = 0.195 * S;
  const torsoY = 0.50 * S;
  const bodyLen = 0.54 * S;
  const chestRx = 0.118 * S;
  const chestRy = 0.125 * S;
  const headLen = 0.25 * S;
  const headW = 0.128 * S;
  const headH = 0.135 * S;
  const headY = 0.77 * S;
  const headZ = 0.34 * S;
  const handleY = 0.715 * S;
  const handleZ = 0.275 * S;
  const frontLegFootZ = halfSpan * 0.62;
  const rearLegFootZ = -halfSpan * 0.62;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, halfSpan, rockerRise, rockerBeamH, rockerThick, rockerHalfW,
    torsoY, bodyLen, chestRx, chestRy,
    headLen, headW, headH, headY, headZ,
    handleY, handleZ, frontLegFootZ, rearLegFootZ,
    smoothVal, hasSaddleAndLantern
  });

  const evalRockerBottomY = (zVal) => {
    const u = Math.min(1.0, Math.abs(zVal) / L.halfSpan);
    return L.rockerRise * u * u;
  };
  const evalRockerTopY = (zVal) => evalRockerBottomY(zVal) + L.rockerBeamH;

  const matBody = makeMat('mat_horse_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.03, microTexture: true, microKind: 'wood', normalScale: 0.18
  });
  const matWood = makeMat('mat_rocker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', normalScale: 0.42
  });
  const matWoodDark = makeMat('mat_rocker_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', normalScale: 0.46
  });
  const matMane = makeMat('mat_horse_mane', 'secondary_trim', {
    color: pal.mane, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood', normalScale: 0.55
  });
  const matSaddle = makeMat('mat_horse_saddle', 'cloth_accent', {
    color: saddleHex, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather', normalScale: 0.48
  });
  const matBlanket = makeMat('mat_horse_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matBrass = makeMat('mat_horse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHoof = makeMat('mat_horse_hoof', 'secondary_trim', {
    color: pal.hoof, roughness: 0.64, metalness: 0.04
  });
  const matEye = makeMat('mat_horse_eye', 'glass_clear', {
    color: '#1C1613', roughness: 0.10, metalness: 0.12
  });
  const matEyeGlint = makeMat('mat_horse_eye_glint', 'primary_surface', {
    color: '#FFFDF8', roughness: 0.12, metalness: 0.0
  });
  const matGlow = makeMat('mat_horse_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_dapple;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.saddle);
    if (matByName.mat_horse_body) matByName.mat_horse_body.color.set(p.body);
    if (matByName.mat_rocker_wood) matByName.mat_rocker_wood.color.set(p.wood);
    if (matByName.mat_rocker_wood_dark) matByName.mat_rocker_wood_dark.color.set(p.woodDark);
    if (matByName.mat_horse_mane) matByName.mat_horse_mane.color.set(p.mane);
    if (matByName.mat_horse_saddle) matByName.mat_horse_saddle.color.set(sHex);
    if (matByName.mat_horse_blanket) matByName.mat_horse_blanket.color.set(p.blanket);
    if (matByName.mat_horse_brass) matByName.mat_horse_brass.color.set(p.brass);
    if (matByName.mat_horse_hoof) matByName.mat_horse_hoof.color.set(p.hoof);
    if (matByName.mat_horse_lantern_glow) {
      matByName.mat_horse_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_horse_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_horse_lantern_glow, gHex, 1.45);
    }
  });

  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, 0, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    defaultOpenRatio: rockAngle
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_offset', { rot: [rockAngle * 0.24, 0, 0] });

  // 1. Curved Wooden Rockers + Cross-Spars + Footrests
  const rockerPts2D = [];
  const arcSegs = 14;
  for (let i = 0; i <= arcSegs; i++) {
    const t = -1 + (2 * i) / arcSegs;
    const zPos = t * L.halfSpan;
    const yBot = evalRockerBottomY(zPos);
    rockerPts2D.push([zPos, yBot]);
  }
  rockerPts2D.push([L.halfSpan + 0.018 * S, evalRockerBottomY(L.halfSpan) + L.rockerBeamH * 0.58]);
  for (let i = arcSegs; i >= 0; i--) {
    const t = -1 + (2 * i) / arcSegs;
    const zPos = t * L.halfSpan;
    const flare = Math.pow(Math.abs(t), 3) * 0.014 * S;
    const yTop = evalRockerTopY(zPos) + flare;
    rockerPts2D.push([zPos, yTop]);
  }
  rockerPts2D.push([-L.halfSpan - 0.018 * S, evalRockerBottomY(-L.halfSpan) + L.rockerBeamH * 0.58]);

  const rockerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rockerPts2D, L.rockerThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  const footRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.095 * S, 0.007 * S, 2, L.smoothVal));
  const footStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.008 * S, 0.072 * S, 0.003 * S, 1, 2.8));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = markNamedPart(makeMesh(`rocker_rail_${sideTag}`, rockerGeo, matWood));
    rail.position.set(sx * L.rockerHalfW, 0, 0);
    rockerOffset.add(rail);

    const restZ = L.halfSpan * 0.24;
    const restY = evalRockerTopY(restZ);
    const footRest = makeMesh(`rocker_footrest_${sideTag}`, footRestGeo, matWoodDark);
    footRest.position.set(sx * (L.rockerHalfW + 0.016 * S), restY + 0.006 * S, restZ);
    footRest.rotation.x = -0.14;
    rockerOffset.add(footRest);

    const footStrip = makeMesh(`rocker_footstrip_${sideTag}`, footStripGeo, matBrass);
    footStrip.position.set(sx * (L.rockerHalfW + 0.016 * S), restY + 0.018 * S, restZ);
    footStrip.rotation.x = -0.14;
    rockerOffset.add(footStrip);
  }
  rockerGeo.dispose(); footRestGeo.dispose(); footStripGeo.dispose();

  const sparSpan = L.rockerHalfW * 2 + 0.012 * S;
  const halfSpar = sparSpan * 0.5;
  const sparGeo = makeLatheProfile([
    [0, -halfSpar],
    [0.018 * S, -halfSpar],
    [0.018 * S, -halfSpar * 0.72],
    [0.025 * S, -halfSpar * 0.55],
    [0.020 * S, -halfSpar * 0.25],
    [0.027 * S, 0],
    [0.020 * S, halfSpar * 0.25],
    [0.025 * S, halfSpar * 0.55],
    [0.018 * S, halfSpar * 0.72],
    [0.018 * S, halfSpar],
    [0, halfSpar]
  ], 14);

  const sparZList = [
    ['front', L.halfSpan * 0.78],
    ['mid', 0.0],
    ['rear', -L.halfSpan * 0.78]
  ];
  for (const [tag, sz] of sparZList) {
    const sy = evalRockerBottomY(sz) + L.rockerBeamH * 0.54;
    const spar = markNamedPart(makeMesh(`rocker_crossbar_${tag}`, sparGeo, matWoodDark));
    spar.rotation.z = Math.PI * 0.5;
    spar.position.set(0, sy, sz);
    rockerOffset.add(spar);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bolt = makeMesh(`rocker_bolt_${tag}_${sideTag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.rockerHalfW + L.rockerThick * 0.5 + 0.002 * S), sy, sz);
      rockerOffset.add(bolt);
    }
  }
  sparGeo.dispose();

  // Rear plank shelf on rear crossbar for stacking holiday gifts
  const rearShelfZ = -L.halfSpan * 0.78;
  const rearShelfY = evalRockerTopY(rearShelfZ) + 0.004 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rockerHalfW * 1.72, 0.020 * S, 0.115 * S, 0.006 * S, 2, L.smoothVal));
  const rearShelf = makeMesh('rocker_rear_platform', shelfGeo, matWood);
  rearShelf.position.set(0, rearShelfY, rearShelfZ);
  rockerOffset.add(rearShelf);
  shelfGeo.dispose();

  // Front nursery medallion inlay (ensures nightMode glow even when hasSaddleAndLantern is false)
  const frontBarZ = L.halfSpan * 0.78;
  const frontBarY = evalRockerBottomY(frontBarZ) + L.rockerBeamH * 0.54;
  const medBezelGeo = makeLatheProfile([
    [0, -0.010 * S], [0.032 * S, -0.010 * S], [0.034 * S, 0.004 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const medBezel = makeMesh('front_bow_medallion', medBezelGeo, matBrass);
  medBezel.rotation.x = Math.PI * 0.5;
  medBezel.position.set(0, frontBarY, frontBarZ + 0.024 * S);
  rockerOffset.add(medBezel);
  medBezelGeo.dispose();

  const medGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const medGem = makeMesh('front_bow_gem', medGemGeo, matGlow, false);
  medGem.position.set(0, frontBarY, frontBarZ + 0.036 * S);
  rockerOffset.add(medGem);
  medGemGeo.dispose();

  // 2. Sculpted Wooden Horse Torso + Flank Rosette Decals
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.90, 0.96, 0.035 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.010 * S,
    bellyFlat: 0.04
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('horse_torso', torsoGeo, matBody));
  torsoMesh.position.set(0, L.torsoY, 0);
  rockerOffset.add(torsoMesh);
  torsoGeo.dispose();

  const matFlankDecal = makeCanvasDecal('mat_horse_flank_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = 'rgba(212, 162, 76, 0.22)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#B84A39';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? rOuter * 0.62 : rOuter * 0.28;
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  for (const [sideTag, faceStr] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`horse_flank_rosette_${sideTag}`, torsoMesh, matFlankDecal, [0.115 * S, 0.115 * S], {
      face: faceStr,
      shape: 'circle',
      offsetUV: [faceStr === '+x' ? -0.11 * S : 0.11 * S, 0.015 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: rockerOffset
    });
  }

  // 3. Arched Carved Wooden Neck + Sculpted Equine Head + Ears + Eyes + Grab Handles
  const neckPath = [
    [0, L.torsoY + 0.015 * S, L.bodyLen * 0.24],
    [0, L.torsoY + 0.115 * S, L.bodyLen * 0.42],
    [0, L.torsoY + 0.215 * S, L.bodyLen * 0.54],
    [0, L.headY - 0.015 * S, L.headZ - 0.015 * S]
  ];
  const neckGeo = makeLoftSurface(neckPath, [
    { t: 0.0, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.105 * S },
    { t: 0.35, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.088 * S },
    { t: 0.75, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.072 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.056 * S }
  ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  const neckMesh = markNamedPart(makeMesh('horse_neck', neckGeo, matBody));
  rockerOffset.add(neckMesh);
  neckGeo.dispose();

  const headGroup = makeGroup('horse_head_group');
  headGroup.position.set(0, L.headY, L.headZ);
  headGroup.rotation.set(0.38, 0, 0);
  rockerOffset.add(headGroup);

  const headGeo = makeCreatureHeadLoft({
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: L.headW,
    craniumH: L.headH,
    snoutW: L.headW * 0.54,
    snoutH: L.headH * 0.56,
    snoutDrop: 0.025 * S,
    browRidge: 0.010 * S,
    cheekboneFlare: 0.012 * S
  });
  const headMesh = markNamedPart(makeMesh('horse_head', headGeo, matBody));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Sculpted Ears
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.010 * S],
    [0.018 * S, -0.010 * S],
    [0.013 * S, 0.045 * S],
    [0, 0.072 * S],
    [-0.013 * S, 0.045 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`horse_ear_${sideTag}`, earGeo, matBody);
    ear.position.set(sx * 0.036 * S, 0.056 * S, -0.005 * S);
    ear.rotation.set(-0.22, sx * 0.18, -sx * 0.24);
    headGroup.add(ear);
  }
  earGeo.dispose();

  // Glossy Painted Button Eyes + Specular Glints + Nostril Accents
  const rEye = 0.016 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
  const glintGeo = new THREE.SphereGeometry(rEye * 0.34, 8, 6);
  const nostrilGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const eye = makeMesh(`horse_eye_${sideTag}`, eyeGeo, matEye);
    eye.position.set(sx * 0.056 * S, 0.016 * S, 0.068 * S);
    eye.scale.set(0.72, 1.0, 1.0);
    headGroup.add(eye);

    const glint = makeMesh(`horse_eye_glint_${sideTag}`, glintGeo, matEyeGlint, false);
    glint.position.set(sx * 0.063 * S, 0.022 * S, 0.076 * S);
    headGroup.add(glint);

    const nostril = makeMesh(`horse_nostril_${sideTag}`, nostrilGeo, matHoof);
    nostril.position.set(sx * 0.022 * S, -0.018 * S, L.headLen * 0.72);
    nostril.scale.set(0.65, 1.0, 1.25);
    headGroup.add(nostril);
  }
  eyeGeo.dispose(); glintGeo.dispose(); nostrilGeo.dispose();

  // Turned Wooden Grab Handles protruding laterally from neck poll
  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.035 * S],
    [0.020 * S, 0.072 * S],
    [0.017 * S, 0.095 * S],
    [0.008 * S, 0.104 * S],
    [0, 0.106 * S]
  ], 12);
  const handleCapGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const handle = markNamedPart(makeMesh(`horse_grab_handle_${sideTag}`, handleGeo, matWoodDark));
    handle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    handle.position.set(sx * 0.044 * S, L.handleY, L.handleZ);
    rockerOffset.add(handle);

    const cap = makeMesh(`horse_handle_cap_${sideTag}`, handleCapGeo, matBrass);
    cap.position.set(sx * (0.044 * S + 0.102 * S), L.handleY, L.handleZ);
    rockerOffset.add(cap);
  }
  handleGeo.dispose(); handleCapGeo.dispose();

  // 4. Carved Scalloped Wooden Mane + Forelock + Sweeping Carved Tail
  const manePts2D = [
    [L.bodyLen * 0.18, L.torsoY + 0.095 * S],
    [L.bodyLen * 0.30, L.torsoY + 0.165 * S],
    [L.bodyLen * 0.42, L.torsoY + 0.255 * S],
    [L.headZ - 0.030 * S, L.headY + 0.045 * S],
    [L.headZ - 0.055 * S, L.headY + 0.088 * S],
    [L.headZ - 0.095 * S, L.headY + 0.045 * S],
    [L.bodyLen * 0.32, L.torsoY + 0.255 * S],
    [L.bodyLen * 0.24, L.torsoY + 0.210 * S],
    [L.bodyLen * 0.18, L.torsoY + 0.175 * S],
    [L.bodyLen * 0.10, L.torsoY + 0.138 * S]
  ];
  const maneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(manePts2D, 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const maneMesh = markNamedPart(makeMesh('horse_mane', maneGeo, matMane));
  rockerOffset.add(maneMesh);
  maneGeo.dispose();

  const forelockGeo = makeTaperedTube([
    [0, 0.058 * S, 0.015 * S],
    [0.010 * S, 0.056 * S, 0.068 * S],
    [0.016 * S, 0.032 * S, 0.105 * S]
  ], [0.022 * S, 0.018 * S, 0.006 * S], 8, 8);
  const forelock = makeMesh('horse_forelock', forelockGeo, matMane);
  headGroup.add(forelock);
  forelockGeo.dispose();

  const tailGeo = makeTaperedTube([
    [0, L.torsoY + 0.042 * S, -L.bodyLen * 0.42],
    [0, L.torsoY + 0.032 * S, -L.bodyLen * 0.58],
    [0, L.torsoY - 0.065 * S, -L.bodyLen * 0.68],
    [0, L.torsoY - 0.175 * S, -L.bodyLen * 0.72],
    [0, L.torsoY - 0.235 * S, -L.bodyLen * 0.79]
  ], [0.034 * S, 0.044 * S, 0.048 * S, 0.036 * S, 0.014 * S], 14, 10);
  const tailMesh = markNamedPart(makeMesh('horse_tail', tailGeo, matMane));
  rockerOffset.add(tailMesh);
  tailGeo.dispose();

  // 5. Four Outstretched Rocking-Horse Legs + Hooves + Brass Joinery Bolts
  const hoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.066 * S, 0.010 * S, 2, 2.5, 0.88));
  const kneeCapGeo = new THREE.SphereGeometry(0.033 * S, 10, 8);

  const legSpecs = [
    {
      name: 'fl', sx: 1,
      hip: [L.chestRx * 0.62, L.torsoY - 0.035 * S, L.bodyLen * 0.30],
      knee: [L.rockerHalfW * 0.78, L.torsoY * 0.56, L.frontLegFootZ * 0.74],
      foot: [L.rockerHalfW, evalRockerTopY(L.frontLegFootZ) - 0.010 * S, L.frontLegFootZ]
    },
    {
      name: 'fr', sx: -1,
      hip: [-L.chestRx * 0.62, L.torsoY - 0.035 * S, L.bodyLen * 0.30],
      knee: [-L.rockerHalfW * 0.78, L.torsoY * 0.56, L.frontLegFootZ * 0.74],
      foot: [-L.rockerHalfW, evalRockerTopY(L.frontLegFootZ) - 0.010 * S, L.frontLegFootZ]
    },
    {
      name: 'bl', sx: 1,
      hip: [L.chestRx * 0.64, L.torsoY - 0.030 * S, -L.bodyLen * 0.32],
      knee: [L.rockerHalfW * 0.78, L.torsoY * 0.54, L.rearLegFootZ * 0.74],
      foot: [L.rockerHalfW, evalRockerTopY(L.rearLegFootZ) - 0.010 * S, L.rearLegFootZ]
    },
    {
      name: 'br', sx: -1,
      hip: [-L.chestRx * 0.64, L.torsoY - 0.030 * S, -L.bodyLen * 0.32],
      knee: [-L.rockerHalfW * 0.78, L.torsoY * 0.54, L.rearLegFootZ * 0.74],
      foot: [-L.rockerHalfW, evalRockerTopY(L.rearLegFootZ) - 0.010 * S, L.rearLegFootZ]
    }
  ];

  for (const leg of legSpecs) {
    const legGeo = makeTaperedTube(
      [leg.hip, leg.knee, leg.foot],
      [0.048 * S, 0.032 * S, 0.025 * S],
      12, 10
    );
    const legMesh = markNamedPart(makeMesh(`horse_leg_${leg.name}`, legGeo, matBody));
    rockerOffset.add(legMesh);
    legGeo.dispose();

    const kneeJoint = makeMesh(`horse_knee_${leg.name}`, kneeCapGeo, matBody);
    kneeJoint.position.set(leg.knee[0], leg.knee[1], leg.knee[2]);
    rockerOffset.add(kneeJoint);

    const hoof = makeMesh(`horse_hoof_${leg.name}`, hoofGeo, matHoof);
    hoof.position.set(leg.foot[0], leg.foot[1] + 0.018 * S, leg.foot[2]);
    rockerOffset.add(hoof);

    const hoofBolt = makeMesh(`horse_hoof_bolt_${leg.name}`, boltGeo, matBrass);
    hoofBolt.position.set(leg.foot[0] + leg.sx * (L.rockerThick * 0.5 + 0.003 * S), leg.foot[1] - 0.018 * S, leg.foot[2]);
    rockerOffset.add(hoofBolt);
  }
  hoofGeo.dispose(); kneeCapGeo.dispose(); boltGeo.dispose();

  // 6. Structure Toggle: Leather Saddle, Blanket, Stirrups, Bridle & Vintage Brass Bow Lantern
  if (hasSaddleAndLantern) {
    const blanketGeo = makeConformedSaddlePad(torsoSpec, -0.155 * S, 0.145 * S, {
      segZ: 12, segA: 14, spanAngleDeg: 142, thickness: 0.010 * S, clearance: 0.005 * S
    });
    const blanket = markNamedPart(makeMesh('horse_saddle_blanket', blanketGeo, matBlanket));
    blanket.position.set(0, L.torsoY, 0);
    rockerOffset.add(blanket);
    blanketGeo.dispose();

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -0.125 * S, 0.115 * S, {
      segZ: 12, segA: 14, spanAngleDeg: 118, thickness: 0.020 * S, clearance: 0.016 * S
    });
    const saddle = markNamedPart(makeMesh('horse_saddle', saddleGeo, matSaddle));
    saddle.position.set(0, L.torsoY, 0);
    rockerOffset.add(saddle);
    saddleGeo.dispose();

    const cantleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.048 * S, 0.046 * S, 0.014 * S, 2, 2.4, 0.85));
    const cantle = makeMesh('horse_saddle_cantle', cantleGeo, matSaddle);
    cantle.position.set(0, L.torsoY + L.chestRy + 0.024 * S, -0.115 * S);
    cantle.rotation.x = -0.32;
    rockerOffset.add(cantle);
    cantleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.040 * S, 0.012 * S, 2, 2.4, 0.88));
    const pommel = makeMesh('horse_saddle_pommel', pommelGeo, matSaddle);
    pommel.position.set(0, L.torsoY + L.chestRy + 0.022 * S, 0.105 * S);
    pommel.rotation.x = 0.28;
    rockerOffset.add(pommel);
    pommelGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.010 * S, 0.020 * S], [0.019 * S, 0.032 * S], [0.014 * S, 0.038 * S], [0, 0.039 * S]
    ], 12);
    const horn = makeMesh('horse_saddle_horn', hornGeo, matBrass);
    horn.position.set(0, L.torsoY + L.chestRy + 0.034 * S, 0.112 * S);
    rockerOffset.add(horn);
    hornGeo.dispose();

    // Belly girth strap
    const girthPts = [];
    const girthSegs = 16;
    const midSlice = torsoSpec.evalAtZ(0.0);
    for (let i = 0; i < girthSegs; i++) {
      const ang = (i / girthSegs) * Math.PI * 2;
      const gx = Math.cos(ang) * (midSlice.rx + 0.012 * S);
      const gy = L.torsoY + midSlice.cy + Math.sin(ang) * (midSlice.ry + 0.012 * S);
      girthPts.push([gx, gy, 0.0]);
    }
    const girthGeo = makeTaperedTube(girthPts, 0.011 * S, 20, 8, { closed: true, profile: 'strap' });
    const girth = makeMesh('horse_girth_strap', girthGeo, matWoodDark);
    rockerOffset.add(girth);
    girthGeo.dispose();

    // Stirrups on both sides
    const stirrupRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 14);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const strapGeo = makeTaperedTube([
        [sx * (L.chestRx + 0.014 * S), L.torsoY + 0.03 * S, 0.01 * S],
        [sx * (L.chestRx + 0.028 * S), L.torsoY - 0.10 * S, 0.01 * S],
        [sx * (L.chestRx + 0.030 * S), L.torsoY - 0.165 * S, 0.01 * S]
      ], 0.008 * S, 8, 6, { profile: 'strap' });
      const strap = makeMesh(`horse_stirrup_strap_${sideTag}`, strapGeo, matSaddle);
      rockerOffset.add(strap);
      strapGeo.dispose();

      const stirrup = makeMesh(`horse_stirrup_iron_${sideTag}`, stirrupRingGeo, matBrass);
      stirrup.position.set(sx * (L.chestRx + 0.030 * S), L.torsoY - 0.190 * S, 0.01 * S);
      rockerOffset.add(stirrup);
    }
    stirrupRingGeo.dispose();

    // Leather Bridle & Reins
    const noseBandGeo = new THREE.TorusGeometry(0.042 * S, 0.007 * S, 8, 16);
    const noseBand = makeMesh('horse_bridle_noseband', noseBandGeo, matSaddle);
    noseBand.position.set(0, -0.014 * S, L.headLen * 0.56);
    headGroup.add(noseBand);
    noseBandGeo.dispose();

    const bitRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 12);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bitRing = makeMesh(`horse_bit_ring_${sideTag}`, bitRingGeo, matBrass);
      bitRing.rotation.y = Math.PI * 0.5;
      bitRing.position.set(sx * 0.046 * S, -0.022 * S, L.headLen * 0.56);
      headGroup.add(bitRing);

      const reinGeo = makeTaperedTube([
        [sx * 0.048 * S, L.headY - 0.072 * S, L.headZ + 0.125 * S],
        [sx * 0.088 * S, L.torsoY + 0.145 * S, L.bodyLen * 0.36],
        [sx * 0.064 * S, L.torsoY + L.chestRy + 0.032 * S, 0.105 * S]
      ], 0.006 * S, 12, 6, { profile: 'strap' });
      const rein = makeMesh(`horse_rein_${sideTag}`, reinGeo, matSaddle);
      rockerOffset.add(rein);
      reinGeo.dispose();
    }
    bitRingGeo.dispose();

    // Vintage Brass Nursery Lantern mounted on front crossbar scroll bracket
    const lanternZ = frontBarZ + 0.010 * S;
    const bracketGeo = makeTaperedTube([
      [0, frontBarY + 0.015 * S, frontBarZ],
      [0, frontBarY + 0.095 * S, frontBarZ - 0.015 * S],
      [0, frontBarY + 0.145 * S, frontBarZ + 0.045 * S],
      [0, frontBarY + 0.125 * S, frontBarZ + 0.075 * S]
    ], [0.010 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8);
    const bracket = markNamedPart(makeMesh('bow_lantern_bracket', bracketGeo, matBrass));
    rockerOffset.add(bracket);
    bracketGeo.dispose();

    const lanternCenterY = frontBarY + 0.078 * S;
    const lanternCenterZ = lanternZ + 0.065 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.014 * S], [0.014 * S, 0.030 * S], [0.008 * S, 0.038 * S], [0, 0.040 * S]
    ], 12);
    const lanternCap = makeMesh('bow_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(0, lanternCenterY + 0.022 * S, lanternCenterZ);
    rockerOffset.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.022 * S], [0.014 * S, -0.018 * S], [0.030 * S, -0.006 * S], [0.032 * S, 0.004 * S], [0, 0.004 * S]
    ], 12);
    const lanternBase = makeMesh('bow_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, lanternCenterY - 0.024 * S, lanternCenterZ);
    rockerOffset.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 1)));
    const lanternCore = markNamedPart(makeMesh('bow_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(0, lanternCenterY, lanternCenterZ);
    lanternCore.scale.set(0.88, 1.05, 0.88);
    rockerOffset.add(lanternCore);
    lanternCoreGeo.dispose();
  }

  addSocket('seat_point', rockerOffset, [0, L.torsoY + L.chestRy + (hasSaddleAndLantern ? 0.036 : 0.010) * S, -0.01 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('reins_anchor', rockerOffset, [0, L.handleY, L.handleZ], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });
  addSocket('slot_1', rockerOffset, [0, rearShelfY + 0.010 * S, rearShelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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