// Asset: wooden_rocking_horse | Pack: interior | OpenPoly3D V1.0 Recipe
// Heirloom carved wooden rocking horse with circular-arc floor-tangent rockers, turned handgrips,
// quilted saddle blanket toggle, leather bridle, and localized nursery nightlight charm.

export const meta = {
  id: 'wooden_rocking_horse',
  name: 'Wooden Rocking Horse',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'rocking_motion', 'seating_play', 'customizable_colorway'],
  sceneTags: ['interior', 'nursery', 'rocking_horse', 'wooden_toy', 'furniture', 'heirloom', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Contoured leather saddle seat for a child rider or plush companion',
    top_stack: 'Saddle crest anchor for small decorative toys or cushions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heirloom_oak',
      options: ['heirloom_oak', 'nordic_birch', 'carousel_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rockerSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.88,
      max: 1.22,
      step: 0.04
    },
    hasSaddleBlanket: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heirloom Oak Rocker',
      values: { colorway: 'heirloom_oak', accentColor: '', rockerSpan: 1.04, hasSaddleBlanket: true, rockTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Birch',
      values: { colorway: 'nordic_birch', accentColor: '', rockerSpan: 0.88, hasSaddleBlanket: false, rockTilt: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Carousel Steed',
      values: { colorway: 'carousel_crimson', accentColor: '', rockerSpan: 1.22, hasSaddleBlanket: true, rockTilt: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Nursery Nightlight Horse',
      values: { colorway: 'heirloom_oak', accentColor: '#FF9E2C', rockerSpan: 1.04, hasSaddleBlanket: true, rockTilt: -0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Birch Silhouette',
      values: { colorway: 'nordic_birch', accentColor: '#2F6FD6', rockerSpan: 1.12, hasSaddleBlanket: false, rockTilt: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_nursery_crib',
    'painted_toy_chest',
    'kids_wooden_step_stool',
    'nursery_bookshelf_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heirloom_oak', 'nordic_birch', 'carousel_crimson'], 'heirloom_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rockerSpan = clamp(options.rockerSpan, 0.88, 1.22, 1.04);
  const hasSaddleBlanket = options.hasSaddleBlanket !== undefined ? Boolean(options.hasSaddleBlanket) : true;
  const rockTilt = clamp(options.rockTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, rockerSpan, hasSaddleBlanket, rockTilt, nightMode, scale: S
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
    heirloom_oak: {
      wood: '#9C6B3F',
      darkWood: '#5A381E',
      cream: '#F3E6D0',
      leather: '#6B3E26',
      cloth: '#C43B4B',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    nordic_birch: {
      wood: '#D9BE94',
      darkWood: '#8A5632',
      cream: '#FFF8EC',
      leather: '#96653E',
      cloth: '#2F6FD6',
      brass: '#D8B362',
      glow: '#FFE39A'
    },
    carousel_crimson: {
      wood: '#F0E4D0',
      darkWood: '#5E3922',
      cream: '#FFF9F0',
      leather: '#6E2632',
      cloth: '#C93B4B',
      brass: '#E5B84B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heirloom_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rArc = 1.28 * S;
  const railSpan = rockerSpan * S;
  const railThick = 0.030 * S;
  const railH = 0.044 * S;
  const railX = 0.165 * S;
  const bodyLen = 0.56 * S;
  const chestRx = 0.112 * S;
  const chestRy = 0.118 * S;
  const bodyY = 0.345 * S;
  const bodyZ = -0.02 * S;
  const seatY = 0.455 * S;
  const neckBaseY = bodyY + 0.035 * S;
  const neckBaseZ = bodyZ + 0.21 * S;
  const headY = bodyY + 0.265 * S;
  const headZ = bodyZ + 0.315 * S;

  const L = strictLayout({
    S,
    rArc,
    railSpan,
    railThick,
    railH,
    railX,
    bodyLen,
    chestRx,
    chestRy,
    bodyY,
    bodyZ,
    seatY,
    neckBaseY,
    neckBaseZ,
    headY,
    headZ,
    hasSaddleBlanket
  });

  const evalRailTopY = (zVal) => {
    const clampedZ = Math.max(-L.rArc * 0.65, Math.min(L.rArc * 0.65, zVal));
    const rInner = L.rArc - L.railH;
    const sq = Math.max(0.01, rInner * rInner - clampedZ * clampedZ);
    return L.rArc - Math.sqrt(sq);
  };

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_rocker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matDarkWood = makeMat('mat_rocker_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matCream = makeMat('mat_rocker_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
  });
  const matLeather = makeMat('mat_rocker_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_rocker_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_rocker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEye = makeMat('mat_rocker_eye', 'glass_clear', {
    color: '#191614', roughness: 0.08, metalness: 0.14
  });
  const matGlow = makeMat('mat_rocker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRosetteDecal = makeCanvasDecal('mat_rocker_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#3B2316';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B84B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6D365';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rr = i % 2 === 0 ? rad * 0.58 : rad * 0.26;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heirloom_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rocker_wood) matByName.mat_rocker_wood.color.set(p.wood);
    if (matByName.mat_rocker_dark_wood) matByName.mat_rocker_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rocker_cream) matByName.mat_rocker_cream.color.set(p.cream);
    if (matByName.mat_rocker_leather) matByName.mat_rocker_leather.color.set(p.leather);
    if (matByName.mat_rocker_cloth) matByName.mat_rocker_cloth.color.set(p.cloth);
    if (matByName.mat_rocker_brass) matByName.mat_rocker_brass.color.set(p.brass);
    if (matByName.mat_rocker_glow) {
      matByName.mat_rocker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rocker_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rocker_glow, gHex, 1.35);
    }
  });

  // Zeroed circular-arc rocking pivot at center of curvature so tilting rolls tangentially on y = 0
  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.rArc, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 15] },
    defaultOpenRatio: (rockTilt + 1) * 0.5
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [rockTilt * 0.21, 0, 0] });
  const horseFrame = makeGroup('rocker_horse_frame');
  horseFrame.position.set(0, -L.rArc, 0);
  rockerOffset.add(horseFrame);

  // 1. Curved Wooden Rocker Rails + Crossbars + Footrest
  const thetaMax = Math.asin(Math.min(0.49, (L.railSpan * 0.5) / L.rArc));
  const arcSteps = 16;
  const rInner = L.rArc - L.railH;
  const railPts = [];
  for (let i = 0; i <= arcSteps; i++) {
    const t = -thetaMax + (2 * thetaMax * i) / arcSteps;
    railPts.push([L.rArc * Math.sin(t), L.rArc * (1 - Math.cos(t))]);
  }
  const tipFrontU = (L.rArc - L.railH * 0.35) * Math.sin(thetaMax + 0.025);
  const tipFrontV = L.rArc - (L.rArc - L.railH * 0.35) * Math.cos(thetaMax + 0.025);
  railPts.push([tipFrontU, tipFrontV]);
  for (let i = arcSteps; i >= 0; i--) {
    const t = -thetaMax + (2 * thetaMax * i) / arcSteps;
    railPts.push([rInner * Math.sin(t), L.rArc - rInner * Math.cos(t)]);
  }
  const tipRearU = (L.rArc - L.railH * 0.35) * Math.sin(-thetaMax - 0.025);
  const tipRearV = L.rArc - (L.rArc - L.railH * 0.35) * Math.cos(-thetaMax - 0.025);
  railPts.push([tipRearU, tipRearV]);

  const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, L.railThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`rocker_rail_${tag}`, railGeo, matWood));
    rail.position.set(sgn * L.railX, 0, 0);
    horseFrame.add(rail);

    for (const [bTag, bz] of [['f', L.railSpan * 0.34], ['b', -L.railSpan * 0.34]]) {
      const boltY = evalRailTopY(bz) - L.railH * 0.48;
      const bolt = makeMesh(`rocker_rail_bolt_${tag}_${bTag}`, boltGeo, matBrass);
      bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      bolt.position.set(sgn * (L.railX + L.railThick * 0.5 - 0.002 * S), boltY, bz);
      horseFrame.add(bolt);
    }
  }
  railGeo.dispose();

  for (const [cTag, cz] of [['front', L.railSpan * 0.34], ['rear', -L.railSpan * 0.34]]) {
    const cy = evalRailTopY(cz) - L.railH * 0.48;
    makeStrutBetween(`rocker_crossbar_${cTag}`, [-L.railX, cy, cz], [L.railX, cy, cz], 0.016 * S, matDarkWood, {
      parent: horseFrame, embed: 0.014 * S, radialSeg: 10
    });
  }

  const footRestZ = 0.14 * S;
  const footRestY = evalRailTopY(footRestZ) + 0.006 * S;
  const footRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 + L.railThick * 0.9, 0.020 * S, 0.082 * S, 0.006 * S, 2, smoothVal));
  const footRest = markNamedPart(makeMesh('rocker_footrest_plank', footRestGeo, matDarkWood));
  footRest.position.set(0, footRestY, footRestZ);
  horseFrame.add(footRest);
  footRestGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fRivet = makeMesh(`footrest_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      fRivet.position.set(sx * L.railX, footRestY + 0.008 * S, footRestZ + sz * 0.022 * S);
      horseFrame.add(fRivet);
    }
  }
  boltGeo.dispose();

  // 2. Sculpted Wooden Horse Torso
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.88, 0.98, 0.016 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.006 * S,
    bellyFlat: 0.008 * S
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('horse_torso', torsoGeo, matWood));
  torsoMesh.position.set(0, L.bodyY, L.bodyZ);
  horseFrame.add(torsoMesh);
  torsoGeo.dispose();

  // 3. Four Splayed Galloping Wooden Legs + Flared Hooves
  const hoofGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.038 * S, 0.016 * S],
    [0.030 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  const legPinGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const legConfigs = [
    { tag: 'fl', sx: 1, zTop: L.bodyZ + 0.17 * S, zMid: 0.21 * S, zBot: L.railSpan * 0.27 },
    { tag: 'fr', sx: -1, zTop: L.bodyZ + 0.17 * S, zMid: 0.21 * S, zBot: L.railSpan * 0.27 },
    { tag: 'rl', sx: 1, zTop: L.bodyZ - 0.17 * S, zMid: -0.23 * S, zBot: -L.railSpan * 0.27 },
    { tag: 'rr', sx: -1, zTop: L.bodyZ - 0.17 * S, zMid: -0.23 * S, zBot: -L.railSpan * 0.27 }
  ];

  for (const cfg of legConfigs) {
    const railY = evalRailTopY(cfg.zBot);
    const pTop = [cfg.sx * 0.072 * S, L.bodyY - 0.015 * S, cfg.zTop];
    const pMid = [cfg.sx * (L.railX * 0.84), L.bodyY * 0.56, cfg.zMid];
    const pBot = [cfg.sx * L.railX, railY - 0.014 * S, cfg.zBot];

    const legGeo = makeTaperedTube([pTop, pMid, pBot], [0.046 * S, 0.032 * S, 0.027 * S], 12, 10, {
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`horse_leg_${cfg.tag}`, legGeo, matWood));
    horseFrame.add(legMesh);
    legGeo.dispose();

    const hoof = makeMesh(`horse_hoof_${cfg.tag}`, hoofGeo, matDarkWood);
    hoof.position.set(cfg.sx * L.railX, railY - 0.012 * S, cfg.zBot);
    horseFrame.add(hoof);

    const pin = makeMesh(`horse_leg_pin_${cfg.tag}`, legPinGeo, matBrass);
    pin.position.set(cfg.sx * (L.railX + L.railThick * 0.48), railY - L.railH * 0.45, cfg.zBot);
    horseFrame.add(pin);
  }
  hoofGeo.dispose();
  legPinGeo.dispose();

  // 4. Arched Carved Neck, Equine Head, Ears, Eyes, Handgrips, Mane & Tail
  const neckPts = [
    [0, L.bodyY - 0.005 * S, L.bodyZ + 0.17 * S],
    [0, L.neckBaseY + 0.055 * S, L.neckBaseZ + 0.042 * S],
    [0, L.headY - 0.075 * S, L.headZ - 0.025 * S],
    [0, L.headY + 0.005 * S, L.headZ - 0.005 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.088 * S, 0.074 * S, 0.062 * S, 0.054 * S], 14, 12, {
    capEnds: true, aspect: 1.18, normalHint: [0, 0, 1]
  });
  const neckMesh = markNamedPart(makeMesh('horse_neck', neckGeo, matWood));
  horseFrame.add(neckMesh);
  neckGeo.dispose();

  const headGroup = makeGroup('horse_head_group');
  headGroup.position.set(0, L.headY, L.headZ);
  headGroup.rotation.x = 0.64;
  horseFrame.add(headGroup);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: 0.245 * S,
    craniumW: 0.066 * S,
    craniumH: 0.074 * S,
    snoutW: 0.044 * S,
    snoutH: 0.048 * S,
    snoutDrop: 0.024 * S,
    tubularSeg: 14,
    radialSeg: 12
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('horse_head', headGeo, matWood));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Cream painted muzzle & forehead blaze
  const muzzleGeo = makeRoundedBox(0.086 * S, 0.078 * S, 0.064 * S, 0.026 * S, 2, 2.2);
  const muzzleMesh = makeMesh('horse_muzzle_cream', muzzleGeo, matCream);
  muzzleMesh.position.set(0, -0.022 * S, 0.172 * S);
  headGroup.add(muzzleMesh);
  muzzleGeo.dispose();

  const blazeGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.115 * S, 0.007 * S, 1, 2.4);
  const blazeMesh = makeMesh('horse_forehead_blaze', blazeGeo, matCream);
  blazeMesh.position.set(0, 0.044 * S, 0.078 * S);
  blazeMesh.rotation.x = 0.16;
  headGroup.add(blazeMesh);
  blazeGeo.dispose();

  // Perky carved wooden ears
  const earGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0.008 * S],
    [0.022 * S, 0.030 * S],
    [0.011 * S, 0.062 * S],
    [0, 0.074 * S]
  ], 10, [0.72, 1.0, 1.1]);
  const rEye = 0.0145 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
  const eyeRingGeo = new THREE.TorusGeometry(rEye * 1.04, 0.0035 * S, 6, 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ear = makeMesh(`horse_ear_${tag}`, earGeo, matWood);
    ear.position.set(sgn * 0.034 * S, 0.056 * S, -0.012 * S);
    ear.rotation.set(-0.22, sgn * 0.18, -sgn * 0.24);
    headGroup.add(ear);

    const eye = makeMesh(`horse_eye_${tag}`, eyeGeo, matEye, false);
    eye.position.set(sgn * 0.056 * S, 0.018 * S, 0.054 * S);
    headGroup.add(eye);

    const ring = makeMesh(`horse_eye_ring_${tag}`, eyeRingGeo, matCream, false);
    ring.position.set(sgn * 0.058 * S, 0.018 * S, 0.054 * S);
    ring.rotation.y = Math.PI * 0.5;
    headGroup.add(ring);
  }
  earGeo.dispose();
  eyeGeo.dispose();
  eyeRingGeo.dispose();

  // Turned wooden handgrips through upper neck/head junction
  const gripY = L.headY - 0.032 * S;
  const gripZ = L.headZ + 0.012 * S;
  const gripHalfW = 0.148 * S;
  makeStrutBetween('horse_handgrip_bar', [-gripHalfW, gripY, gripZ], [gripHalfW, gripY, gripZ], 0.014 * S, matDarkWood, {
    parent: horseFrame, embed: 0.006 * S, radialSeg: 10
  });
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.023 * S, 0.014 * S],
    [0.022 * S, 0.028 * S],
    [0.012 * S, 0.036 * S],
    [0, 0.038 * S]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.017 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const knob = markNamedPart(makeMesh(`horse_handgrip_knob_${tag}`, knobGeo, matWood));
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sgn * (gripHalfW - 0.004 * S), gripY, gripZ);
    horseFrame.add(knob);

    const fer = makeMesh(`horse_handgrip_ferrule_${tag}`, ferruleGeo, matBrass);
    fer.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fer.position.set(sgn * 0.062 * S, gripY, gripZ);
    horseFrame.add(fer);
  }
  knobGeo.dispose();
  ferruleGeo.dispose();

  // Scalloped carved wooden mane crest along arched neck
  const manePts = [
    [L.bodyZ + 0.14 * S, L.bodyY + 0.075 * S],
    [L.bodyZ + 0.18 * S, L.bodyY + 0.165 * S],
    [L.bodyZ + 0.22 * S, L.bodyY + 0.255 * S],
    [L.headZ - 0.02 * S, L.headY + 0.055 * S],
    [L.headZ - 0.058 * S, L.headY + 0.028 * S],
    [L.headZ - 0.095 * S, L.headY - 0.055 * S],
    [L.bodyZ + 0.14 * S, L.bodyY + 0.165 * S],
    [L.bodyZ + 0.08 * S, L.bodyY + 0.095 * S]
  ];
  const maneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(manePts, 0.028 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const maneMesh = markNamedPart(makeMesh('horse_carved_mane', maneGeo, matDarkWood));
  horseFrame.add(maneMesh);
  maneGeo.dispose();

  // Flowing carved wooden tail (back-3/4 focal silhouette)
  const tailPts = [
    [0, L.bodyY + 0.032 * S, L.bodyZ - 0.23 * S],
    [0, L.bodyY + 0.022 * S, L.bodyZ - 0.32 * S],
    [0, L.bodyY - 0.065 * S, L.bodyZ - 0.38 * S],
    [0, L.bodyY - 0.165 * S, L.bodyZ - 0.42 * S],
    [0, L.bodyY - 0.215 * S, L.bodyZ - 0.47 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.036 * S, 0.044 * S, 0.040 * S, 0.028 * S, 0.014 * S], 14, 10, {
    capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('horse_carved_tail', tailGeo, matDarkWood));
  horseFrame.add(tailMesh);
  tailGeo.dispose();

  // Leather bridle, brass bit rings, looped reins & warm nightlight star-bell charm
  const bridleRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bRing = makeMesh(`horse_bit_ring_${tag}`, bridleRingGeo, matBrass);
    bRing.position.set(sgn * 0.046 * S, -0.026 * S, 0.155 * S);
    bRing.rotation.y = Math.PI * 0.5;
    headGroup.add(bRing);

    const cheekStrapGeo = makeTaperedTube([
      [sgn * 0.045 * S, -0.026 * S, 0.152 * S],
      [sgn * 0.062 * S, 0.004 * S, 0.075 * S],
      [sgn * 0.056 * S, 0.044 * S, 0.008 * S]
    ], 0.007 * S, 8, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
    headGroup.add(makeMesh(`horse_bridle_cheek_${tag}`, cheekStrapGeo, matLeather));
    cheekStrapGeo.dispose();

    const reinGeo = makeTaperedTube([
      [sgn * 0.048 * S, L.headY - 0.115 * S, L.headZ + 0.118 * S],
      [sgn * 0.095 * S, L.bodyY + 0.125 * S, L.bodyZ + 0.24 * S],
      [sgn * 0.088 * S, L.seatY - 0.01 * S, L.bodyZ + 0.10 * S],
      [0, L.seatY + 0.026 * S, L.bodyZ + 0.095 * S]
    ], 0.0075 * S, 12, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
    horseFrame.add(makeMesh(`horse_rein_${tag}`, reinGeo, matLeather));
    reinGeo.dispose();
  }
  bridleRingGeo.dispose();

  const noseBandGeo = makeTaperedTube([
    [-0.044 * S, -0.024 * S, 0.154 * S],
    [-0.044 * S, 0.020 * S, 0.146 * S],
    [0, 0.028 * S, 0.144 * S],
    [0.044 * S, 0.020 * S, 0.146 * S],
    [0.044 * S, -0.024 * S, 0.154 * S]
  ], 0.0075 * S, 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true });
  headGroup.add(makeMesh('horse_bridle_noseband', noseBandGeo, matLeather));
  noseBandGeo.dispose();

  // Chest martingale collar + localized brass star-bell nightlight charm
  const collarY = L.bodyY + 0.042 * S;
  const collarZ = L.bodyZ + 0.275 * S;
  const bellCapGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.016 * S],
    [0.014 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 10);
  const bellCap = markNamedPart(makeMesh('horse_chest_bell_cap', bellCapGeo, matBrass));
  bellCap.position.set(0, collarY - 0.018 * S, collarZ);
  horseFrame.add(bellCap);
  bellCapGeo.dispose();

  const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const starCore = makeMesh('horse_nightlight_star', starCoreGeo, matGlow, false);
  starCore.position.set(0, collarY - 0.028 * S, collarZ + 0.004 * S);
  horseFrame.add(starCore);
  starCoreGeo.dispose();

  // 5. Ergonomic Contoured Leather Saddle + Pommel & Cantle
  const saddleGeo = makeConformedSaddlePad(torsoSpec, -0.13 * S, 0.12 * S, {
    segZ: 12, segA: 14, spanAngleDeg: 112, thickness: 0.018 * S, clearance: 0.008 * S
  });
  const saddleMesh = markNamedPart(makeMesh('horse_leather_saddle', saddleGeo, matLeather));
  saddleMesh.position.set(0, L.bodyY, L.bodyZ);
  horseFrame.add(saddleMesh);
  saddleGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.048 * S, 0.016 * S, 2, smoothVal));
  const pommel = makeMesh('horse_saddle_pommel', pommelGeo, matLeather);
  pommel.position.set(0, L.seatY + 0.014 * S, L.bodyZ + 0.105 * S);
  pommel.rotation.x = -0.22;
  horseFrame.add(pommel);
  pommelGeo.dispose();

  const cantleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.058 * S, 0.052 * S, 0.018 * S, 2, smoothVal));
  const cantle = makeMesh('horse_saddle_cantle', cantleGeo, matLeather);
  cantle.position.set(0, L.seatY + 0.022 * S, L.bodyZ - 0.115 * S);
  cantle.rotation.x = 0.28;
  horseFrame.add(cantle);
  cantleGeo.dispose();

  // 6. Conditional Quilted Saddle Blanket, Brass Stirrups, Folk Rosette & Asymmetric Side Pouch
  if (L.hasSaddleBlanket) {
    const blanketGeo = makeConformedSaddlePad(torsoSpec, -0.175 * S, 0.155 * S, {
      segZ: 14, segA: 16, spanAngleDeg: 148, thickness: 0.012 * S, clearance: 0.003 * S
    });
    const blanketMesh = markNamedPart(makeMesh('horse_saddle_blanket', blanketGeo, matCloth));
    blanketMesh.position.set(0, L.bodyY, L.bodyZ);
    horseFrame.add(blanketMesh);
    blanketGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [si, sx] of [[1, -0.052], [2, -0.026], [3, 0], [4, 0.026], [5, 0.052]]) {
      const stud = makeMesh(`horse_cantle_stud_${si}`, studGeo, matBrass);
      stud.position.set(sx * S, L.seatY + 0.036 * S, L.bodyZ - 0.132 * S);
      horseFrame.add(stud);
    }
    studGeo.dispose();

    const stirrupGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sStrapGeo = makeTaperedTube([
        [sgn * 0.095 * S, L.seatY - 0.015 * S, L.bodyZ + 0.01 * S],
        [sgn * 0.122 * S, L.bodyY - 0.015 * S, L.bodyZ + 0.015 * S],
        [sgn * 0.126 * S, L.bodyY - 0.095 * S, L.bodyZ + 0.018 * S]
      ], 0.008 * S, 8, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
      horseFrame.add(makeMesh(`horse_stirrup_strap_${tag}`, sStrapGeo, matLeather));
      sStrapGeo.dispose();

      const stirrup = markNamedPart(makeMesh(`horse_stirrup_iron_${tag}`, stirrupGeo, matBrass));
      stirrup.position.set(sgn * 0.126 * S, L.bodyY - 0.115 * S, L.bodyZ + 0.018 * S);
      stirrup.rotation.y = Math.PI * 0.5;
      horseFrame.add(stirrup);
    }
    stirrupGeo.dispose();

    // Folk-art medallion badge on the right blanket flank
    const badgeBackGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.008 * S], [0.030 * S, 0.011 * S], [0, 0.011 * S]
    ], 14);
    const badgeBack = makeMesh('horse_flank_medallion', badgeBackGeo, matBrass);
    badgeBack.rotation.z = Math.PI * 0.5;
    badgeBack.position.set(-0.114 * S, L.bodyY + 0.018 * S, L.bodyZ - 0.075 * S);
    horseFrame.add(badgeBack);
    badgeBackGeo.dispose();

    mountSurfaceDecal('horse_flank_rosette', badgeBack, matRosetteDecal, [0.062 * S, 0.062 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: badgeBack
    });

    // Asymmetric heirloom saddle pouch on the left flank (+X)
    const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.082 * S, 0.092 * S, 0.012 * S, 2, smoothVal));
    const pouch = markNamedPart(makeMesh('horse_left_saddle_pouch', pouchGeo, matLeather));
    pouch.position.set(0.118 * S, L.bodyY + 0.010 * S, L.bodyZ - 0.085 * S);
    pouch.rotation.z = -0.14;
    horseFrame.add(pouch);
    pouchGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.8));
    const clasp = makeMesh('horse_pouch_clasp', claspGeo, matBrass);
    clasp.position.set(0.136 * S, L.bodyY + 0.014 * S, L.bodyZ - 0.085 * S);
    horseFrame.add(clasp);
    claspGeo.dispose();
  }

  // Sockets & Physics Collider
  addSocket('seat_point', horseFrame, [0, L.seatY, L.bodyZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', horseFrame, [0, L.seatY + 0.015 * S, L.bodyZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rocking_horse_main',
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