// Asset: chess_knight | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi Staunton

export const meta = {
  id: 'chess_knight',
  name: 'Chess Knight',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'knight', 'boardgame', 'tabletop', 'horse', 'staunton', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp point for boardgame piece pickup or hand placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_gold',
      options: ['ivory_gold', 'obsidian_brass', 'emerald_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pieceHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasBardingArmor: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ivory Royal Knight',
      values: { colorway: 'ivory_gold', accentColor: '', pieceHeight: 0.44, hasBardingArmor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Pawn-Scale',
      values: { colorway: 'obsidian_brass', accentColor: '', pieceHeight: 0.34, hasBardingArmor: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Emerald Sovereign',
      values: { colorway: 'emerald_marble', accentColor: '', pieceHeight: 0.58, hasBardingArmor: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Runic Knight',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', pieceHeight: 0.46, hasBardingArmor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Carved Staunton',
      values: { colorway: 'ivory_gold', accentColor: '#C93B4B', pieceHeight: 0.48, hasBardingArmor: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chess_king',
    'chess_rook',
    'chess_board_tray',
    'polyhedral_dice_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeFaceted,
    makeCreatureHeadLoft, makeConformedHeadArmor, evalCreatureHeadPoint,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_gold', 'obsidian_brass', 'emerald_marble'], 'ivory_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pieceHeight = clamp(options.pieceHeight, 0.34, 0.58, 0.44);
  const hasBardingArmor = options.hasBardingArmor !== undefined ? Boolean(options.hasBardingArmor) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, pieceHeight, hasBardingArmor, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'paladin_knight',
    rarity: hasBardingArmor ? 'epic' : 'rare'
  });

  const PALETTES = {
    ivory_gold: {
      body: '#F2E8D5',
      mane: '#DFD0B6',
      trim: '#D4A24C',
      felt: '#2E6F40',
      eye: '#2B241D',
      glow: '#FF9E2C'
    },
    obsidian_brass: {
      body: '#2C313A',
      mane: '#1E222A',
      trim: '#C9963E',
      felt: '#8E2934',
      eye: '#E6B84C',
      glow: '#00E5FF'
    },
    emerald_marble: {
      body: '#2D6B56',
      mane: '#1F4E3E',
      trim: '#E0B456',
      felt: '#3E2B14',
      eye: '#FFF6E5',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = pieceHeight * S;
  const rBase = totalH * 0.34;
  const feltH = totalH * 0.026;
  const plinthH = totalH * 0.27;
  const rCollar = rBase * 0.62;
  const neckBaseY = plinthH;
  const bustH = totalH * 0.43;
  const headY = neckBaseY + bustH * 0.88;
  const headZ = -rBase * 0.08;
  const headLen = totalH * 0.36;
  const craniumW = totalH * 0.145;
  const craniumH = totalH * 0.155;
  const snoutW = totalH * 0.088;
  const snoutH = totalH * 0.092;
  const headPitch = 0.44;

  const L = strictLayout({
    S, totalH, rBase, feltH, plinthH, rCollar, neckBaseY, bustH,
    headY, headZ, headLen, craniumW, craniumH, snoutW, snoutH, headPitch
  });

  const matBody = makeMat('mat_knight_body', 'stone_mineral', {
    color: pal.body, roughness: 0.38, metalness: 0.04, clearcoat: 0.26, clearcoatRoughness: 0.22, aoMode: 'warm'
  });
  const matMane = makeMat('mat_knight_mane', 'secondary_trim', {
    color: pal.mane, roughness: 0.56, metalness: 0.04, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_knight_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_knight_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matEye = makeMat('mat_knight_eye', 'glass_clear', {
    color: pal.eye, roughness: 0.10, metalness: 0.18
  });
  const matCore = makeMat('mat_knight_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_knight_body) matByName.mat_knight_body.color.set(p.body);
    if (matByName.mat_knight_mane) matByName.mat_knight_mane.color.set(p.mane);
    if (matByName.mat_knight_trim) matByName.mat_knight_trim.color.set(p.trim);
    if (matByName.mat_knight_felt) matByName.mat_knight_felt.color.set(p.felt);
    if (matByName.mat_knight_eye) matByName.mat_knight_eye.color.set(p.eye);
    if (matByName.mat_knight_core) {
      matByName.mat_knight_core.color.set(gHex);
      setDayEmissive(matByName.mat_knight_core, gHex, 0.20);
      setNightEmissive(matByName.mat_knight_core, gHex, 1.45);
    }
  });

  // 1. Baize felt base pad + turned Staunton pedestal
  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 0.98, L.feltH * 0.55],
    [L.rBase * 0.95, L.feltH],
    [0, L.feltH]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('knight_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, L.feltH * 0.78],
    [L.rBase * 0.98, L.feltH * 0.78],
    [L.rBase * 1.00, L.plinthH * 0.18],
    [L.rBase * 0.96, L.plinthH * 0.30],
    [L.rBase * 0.86, L.plinthH * 0.38],
    [L.rBase * 0.88, L.plinthH * 0.47],
    [L.rBase * 0.74, L.plinthH * 0.62],
    [L.rBase * 0.62, L.plinthH * 0.80],
    [L.rCollar * 1.08, L.plinthH * 0.90],
    [L.rCollar * 0.96, L.plinthH],
    [0, L.plinthH]
  ], 26);
  animGroup.add(markNamedPart(makeMesh('knight_pedestal', pedGeo, matBody)));
  pedGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.84, L.plinthH * 0.36],
    [L.rBase * 0.915, L.plinthH * 0.39],
    [L.rBase * 0.915, L.plinthH * 0.46],
    [L.rBase * 0.84, L.plinthH * 0.49]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('knight_base_ring', baseRingGeo, matTrim)));
  baseRingGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCollar * 0.90, L.plinthH * 0.84],
    [L.rCollar * 1.15, L.plinthH * 0.88],
    [L.rCollar * 1.15, L.plinthH * 0.97],
    [L.rCollar * 0.90, L.plinthH * 1.01]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('knight_neck_collar', collarRingGeo, matTrim)));
  collarRingGeo.dispose();

  // Energy core pivot (zeroed rest pose) holding localized collar rune ring
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH * 0.925, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));
  const runeBandGeo = makeLatheProfile([
    [L.rCollar * 1.12, -0.004 * S],
    [L.rCollar * 1.19, -0.003 * S],
    [L.rCollar * 1.19, 0.003 * S],
    [L.rCollar * 1.12, 0.004 * S]
  ], 24);
  corePivot.add(markNamedPart(makeMesh('knight_rune_inlay', runeBandGeo, matCore, false)));
  runeBandGeo.dispose();

  // Front pedestal heraldic medallion + crisp circular canvas decal
  const rMedallion = L.rBase * 0.24;
  const medPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    medPts.push([Math.cos(a) * rMedallion, Math.sin(a) * rMedallion]);
  }
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.014 * S, 0.003 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const medallionMesh = markNamedPart(makeMesh('knight_front_medallion', medallionGeo, matTrim));
  medallionMesh.position.set(0, L.plinthH * 0.56, L.rBase * 0.76);
  medallionMesh.rotation.x = -0.32;
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_knight_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.28, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2B241D';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', w * 0.5, h * 0.52, w * 0.42);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('knight_crest_emblem', medallionMesh, matCrestDecal, [rMedallion * 1.62, rMedallion * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 2. Arched muscular equine neck bust
  const makePearProfile = (rx, rzFront, rzBack, segs = 16) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rz = sa >= 0 ? rzFront : rzBack;
      const pinch = sa < 0 ? 1.0 - 0.22 * (-sa) : 1.0 + 0.06 * sa;
      pts.push([ca * rx * pinch, sa * rz]);
    }
    return pts;
  };

  const neckPath = [
    [0, L.neckBaseY - 0.014 * S, 0.0],
    [0, L.neckBaseY + L.bustH * 0.28, L.rCollar * 0.22],
    [0, L.neckBaseY + L.bustH * 0.62, L.rCollar * 0.06],
    [0, L.headY + 0.010 * S, L.headZ - 0.008 * S]
  ];
  const neckStations = [
    { t: 0.0, profile: makePearProfile(L.rCollar * 0.92, L.rCollar * 0.98, L.rCollar * 0.90) },
    { t: 0.30, profile: makePearProfile(L.rCollar * 0.80, L.rCollar * 1.02, L.rCollar * 0.86) },
    { t: 0.68, profile: makePearProfile(L.rCollar * 0.62, L.rCollar * 0.78, L.rCollar * 0.74) },
    { t: 1.0, profile: makePearProfile(L.craniumW * 0.44, L.craniumH * 0.46, L.craniumH * 0.48) }
  ];
  const neckGeo = makeLoftSurface(neckPath, neckStations, {
    tubularSeg: 18,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  animGroup.add(markNamedPart(makeMesh('knight_neck_bust', neckGeo, matBody)));
  neckGeo.dispose();

  // 3. Sculpted equine head assembly (pitched forward-downward in Staunton stance)
  const headGroup = makeGroup('knight_head_group');
  headGroup.position.set(0, L.headY, L.headZ);
  headGroup.rotation.set(L.headPitch, 0, 0);
  animGroup.add(headGroup);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: L.headLen * 0.16,
    browRidge: 0.14,
    orbitIndent: 0.10,
    cheekboneFlare: 0.16,
    tubularSeg: 18,
    radialSeg: 16
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('knight_head', headGeo, matBody));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Sculpted jowl / cheek bolster bridging jaw into neck cleanly
  const jowlGeo = makeSmoothBlob(L.craniumW * 0.44, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.08, scaleY: 0.84, scaleZ: 1.18, seed: 11
  });
  const jowlMesh = markNamedPart(makeMesh('knight_jowl_cheek', jowlGeo, matBody));
  jowlMesh.position.set(0, -L.craniumH * 0.24, L.headLen * 0.12);
  headGroup.add(jowlMesh);
  jowlGeo.dispose();

  // Glossy eyes + sculpted brow ridges + flared nostrils
  const rEye = L.craniumH * 0.15;
  const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
  const browGeo = makeSmoothBlob(rEye * 1.15, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.68, scaleY: 0.46, scaleZ: 1.45, seed: 3
  });
  const rNostril = L.snoutW * 0.17;
  const nostrilGeo = makeSmoothBlob(rNostril, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.0, scaleX: 0.65, scaleY: 0.85, scaleZ: 1.25, seed: 5
  });

  for (const [idx, sgn] of [-1, 1].entries()) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyePt = evalCreatureHeadPoint(headSpec, 0.38, sgn * 72, -rEye * 0.32);
    const eyeMesh = makeMesh(`knight_eye_${tag}`, eyeGeo, matEye);
    eyeMesh.position.set(eyePt[0], eyePt[1], eyePt[2]);
    headGroup.add(eyeMesh);

    const browPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 54, 0.002 * S);
    const browMesh = makeMesh(`knight_brow_${tag}`, browGeo, matBody);
    browMesh.position.set(browPt[0], browPt[1] + rEye * 0.65, browPt[2]);
    browMesh.rotation.set(0.18, sgn * 0.22, -sgn * 0.28);
    headGroup.add(browMesh);

    const nosPt = evalCreatureHeadPoint(headSpec, 0.86, sgn * 64, -rNostril * 0.25);
    const nosMesh = makeMesh(`knight_nostril_${tag}`, nostrilGeo, matMane);
    nosMesh.position.set(nosPt[0], nosPt[1], nosPt[2]);
    nosMesh.rotation.set(0.12 * idx, sgn * 0.28, 0);
    headGroup.add(nosMesh);
  }
  eyeGeo.dispose();
  browGeo.dispose();
  nostrilGeo.dispose();

  // Alert pointed equine ears mounted on cranium crown
  const earH = L.craniumH * 0.72;
  const earPath = [
    [0, -0.010 * S, 0],
    [0, earH * 0.48, 0.006 * S],
    [0, earH, 0.012 * S]
  ];
  const earStations = [
    { t: 0.0, profile: 'd_trim', scaleX: L.craniumW * 0.22, scaleY: L.craniumW * 0.16 },
    { t: 0.55, profile: 'd_trim', scaleX: L.craniumW * 0.18, scaleY: L.craniumW * 0.12 },
    { t: 1.0, profile: 'd_trim', scaleX: L.craniumW * 0.04, scaleY: L.craniumW * 0.03 }
  ];
  const earGeo = makeLoftSurface(earPath, earStations, {
    tubularSeg: 8, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const earMesh = markNamedPart(makeMesh(`knight_ear_${tag}`, earGeo, matBody));
    earMesh.position.set(sgn * L.craniumW * 0.34, L.craniumH * 0.34, -L.headLen * 0.02);
    earMesh.rotation.set(0.24, sgn * 0.25, -sgn * 0.22);
    headGroup.add(earMesh);
  }
  earGeo.dispose();

  // Forelock tuft between ears
  const forelockGeo = makeTaperedTube(
    [
      [0, L.craniumH * 0.44, -L.headLen * 0.04],
      [0, L.craniumH * 0.50, L.headLen * 0.08],
      [0.008 * S, L.craniumH * 0.38, L.headLen * 0.22]
    ],
    [0.016 * S, 0.018 * S, 0.005 * S],
    10, 8, { profile: 'ribbon', aspect: 0.72, normalHint: [0, 1, 0] }
  );
  headGroup.add(markNamedPart(makeMesh('knight_forelock', forelockGeo, matMane)));
  forelockGeo.dispose();

  // 4. Sweeping dorsal mane ridge + shingled carved mane locks (back_34 & top_down hero detail)
  const maneSpinePts = [
    [0, L.headY + L.craniumH * 0.54, L.headZ - L.craniumH * 0.12],
    [0, L.headY + L.craniumH * 0.24, L.headZ - L.rCollar * 0.62],
    [0, L.neckBaseY + L.bustH * 0.56, -L.rCollar * 0.78],
    [0, L.neckBaseY + L.bustH * 0.24, -L.rCollar * 0.76],
    [0, L.neckBaseY + 0.008 * S, -L.rCollar * 0.86]
  ];
  const maneRidgeGeo = makeTaperedTube(
    maneSpinePts,
    [0.015 * S, 0.026 * S, 0.030 * S, 0.028 * S, 0.014 * S],
    18, 10, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 0, -1] }
  );
  animGroup.add(markNamedPart(makeMesh('knight_mane_crest', maneRidgeGeo, matMane)));
  maneRidgeGeo.dispose();

  const lockFinPts = [
    [0, 0.028 * S],
    [0.034 * S, 0.016 * S],
    [0.044 * S, -0.018 * S],
    [0.016 * S, -0.032 * S],
    [-0.010 * S, -0.014 * S]
  ];
  const lockFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockFinPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const maneLockAnchors = [
    [0.0, L.headY + L.craniumH * 0.20, L.headZ - L.rCollar * 0.52, -0.25, 0.04],
    [0.0, L.neckBaseY + L.bustH * 0.70, -L.rCollar * 0.68, -0.10, -0.04],
    [0.0, L.neckBaseY + L.bustH * 0.50, -L.rCollar * 0.74, 0.06, 0.05],
    [0.0, L.neckBaseY + L.bustH * 0.30, -L.rCollar * 0.74, 0.20, -0.04],
    [0.0, L.neckBaseY + L.bustH * 0.12, -L.rCollar * 0.76, 0.34, 0.03]
  ];
  for (let i = 0; i < maneLockAnchors.length; i++) {
    const [mx, my, mz, pitch, roll] = maneLockAnchors[i];
    const lockMesh = makeMesh(`knight_mane_lock_${i + 1}`, lockFinGeo, matMane);
    lockMesh.position.set(mx, my, mz);
    lockMesh.rotation.set(pitch, Math.PI, roll);
    const sc = 1.0 - Math.abs(i - 2) * 0.12;
    lockMesh.scale.set(1.0, sc, sc);
    animGroup.add(lockMesh);
  }
  lockFinGeo.dispose();

  // 5. Optional Barding Armor (structure knob: chanfron, brow gem, bridle, bit rings, chest plate, studs, asymmetric side plume)
  if (hasBardingArmor) {
    const chanfronGeo = bakeConvexEdgeHighlight(makeConformedHeadArmor(headSpec, {
      tStart: 0.10,
      tEnd: 0.76,
      segZ: 12,
      segA: 12,
      spanAngleDeg: 86,
      thickness: 0.007 * S,
      clearance: 0.004 * S,
      crestHeight: 0.011 * S
    }));
    headGroup.add(markNamedPart(makeMesh('knight_chanfron_plate', chanfronGeo, matTrim)));
    chanfronGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const browPt = evalCreatureHeadPoint(headSpec, 0.30, 0, 0.016 * S);
    const browGem = markNamedPart(makeMesh('knight_brow_gem', gemGeo, matCore, false));
    browGem.position.set(browPt[0], browPt[1], browPt[2]);
    browGem.scale.set(0.85, 0.72, 1.30);
    headGroup.add(browGem);
    gemGeo.dispose();

    const bitRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 14);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bitPt = evalCreatureHeadPoint(headSpec, 0.78, sgn * 96, 0.005 * S);
      const bitRing = makeMesh(`knight_bit_ring_${tag}`, bitRingGeo, matTrim);
      bitRing.position.set(bitPt[0], bitPt[1] - 0.008 * S, bitPt[2]);
      bitRing.rotation.y = Math.PI * 0.5;
      headGroup.add(bitRing);

      const cheekA = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, 0.004 * S);
      const cheekB = evalCreatureHeadPoint(headSpec, 0.52, sgn * 88, 0.004 * S);
      const strapGeo = makeTaperedTube(
        [cheekA, cheekB, [bitPt[0], bitPt[1] - 0.006 * S, bitPt[2]]],
        0.0048 * S, 10, 6, { profile: 'strap', aspect: 0.55 }
      );
      headGroup.add(makeMesh(`knight_bridle_${tag}`, strapGeo, matTrim));
      strapGeo.dispose();
    }
    bitRingGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
      L.rCollar * 1.18, L.bustH * 0.36, 0.010 * S, 3.8 / S, 1.4 / S, { segX: 10, segY: 8, oval: 0.72 }
    ));
    const chestPlate = markNamedPart(makeMesh('knight_chest_plate', chestPlateGeo, matTrim));
    chestPlate.position.set(0, L.neckBaseY + L.bustH * 0.28, L.rCollar * 0.96);
    chestPlate.rotation.x = -0.14;
    animGroup.add(chestPlate);
    chestPlateGeo.dispose();

    const plumeGeo = makeTaperedTube(
      [
        [L.craniumW * 0.38, L.craniumH * 0.26, -L.headLen * 0.04],
        [L.craniumW * 0.56, L.craniumH * 0.08, -L.headLen * 0.20],
        [L.craniumW * 0.44, -L.craniumH * 0.16, -L.headLen * 0.32]
      ],
      [0.011 * S, 0.014 * S, 0.004 * S],
      10, 8, { profile: 'ribbon', aspect: 0.65, normalHint: [1, 0, 0] }
    );
    headGroup.add(markNamedPart(makeMesh('knight_side_plume', plumeGeo, matTrim)));
    plumeGeo.dispose();

    const rStud = 0.0075 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const stud = makeMesh(`knight_base_stud_${i + 1}`, studGeo, matTrim);
      stud.position.set(Math.cos(a) * L.rBase * 0.90, L.plinthH * 0.425, Math.sin(a) * L.rBase * 0.90);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.44, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_chess_knight',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}