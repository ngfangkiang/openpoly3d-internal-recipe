// Asset: chess_queen | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Royal Staunton Chess Queen (vinyl_chibi tabletop piece, lathe-sculpted column, coronet tines, finial gem)
export const meta = {
  id: 'chess_queen',
  name: 'Royal Chess Queen',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'queen', 'boardgame', 'tabletop', 'royalty', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for hand pickup or board square snapping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_gold',
      options: ['ivory_gold', 'obsidian_brass', 'jade_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    crownPoints: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasRoyalInlay: {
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
      label: 'Ivory & Gold Queen',
      values: { colorway: 'ivory_gold', accentColor: '', bodyHeight: 0.46, crownPoints: 8, hasRoyalInlay: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Piece',
      values: { colorway: 'obsidian_brass', accentColor: '', bodyHeight: 0.36, crownPoints: 6, hasRoyalInlay: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Jade Queen',
      values: { colorway: 'jade_imperial', accentColor: '', bodyHeight: 0.58, crownPoints: 10, hasRoyalInlay: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Queen',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', bodyHeight: 0.48, crownPoints: 8, hasRoyalInlay: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Six-Point Ruby Queen',
      values: { colorway: 'ivory_gold', accentColor: '#FF3B6B', bodyHeight: 0.42, crownPoints: 6, hasRoyalInlay: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chess_king',
    'chess_knight',
    'chess_rook',
    'wooden_chessboard_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_gold', 'obsidian_brass', 'jade_imperial'], 'ivory_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.36, 0.58, 0.46);
  const crownPointsRaw = clampInt(options.crownPoints, 6, 10, 8);
  const crownPoints = crownPointsRaw % 2 === 0 ? crownPointsRaw : Math.min(10, crownPointsRaw + 1);
  const hasRoyalInlay = options.hasRoyalInlay !== undefined ? Boolean(options.hasRoyalInlay) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, crownPoints, hasRoyalInlay, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    ivory_gold: {
      body: '#F4ECDC',
      trim: '#D8A748',
      dark: '#6D5436',
      felt: '#2D6A4F',
      gem: '#C93B4B',
      decalBg: '#3A2A1A'
    },
    obsidian_brass: {
      body: '#2C313A',
      trim: '#D4A24C',
      dark: '#1D2128',
      felt: '#8B2635',
      gem: '#00E5FF',
      decalBg: '#1C2026'
    },
    jade_imperial: {
      body: '#3C7A62',
      trim: '#E6B84C',
      dark: '#254C3D',
      felt: '#7A2E3A',
      gem: '#FF9E2C',
      decalBg: '#1E3D31'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = bodyHeight * S;
  const feltH = 0.014 * S;
  const rBase = totalH * 0.275;
  const rFelt = rBase * 0.95;
  const yPlinthTop = totalH * 0.21;
  const yPlinthMid = feltH + (yPlinthTop - feltH) * 0.44;
  const yCollarBot = totalH * 0.62;
  const yCollar = totalH * 0.675;
  const yCrownBase = totalH * 0.715;
  const yCrownRim = totalH * 0.875;
  const yFinialBase = totalH * 0.855;
  const rWaist = rBase * 0.37;
  const rCollar = rBase * 0.59;
  const rCrownBase = rBase * 0.43;
  const rCrownRim = rBase * 0.63;
  const rOrb = totalH * 0.056;
  const yFinialOrb = yFinialBase + totalH * 0.072;
  const rMedallion = totalH * 0.064;
  const tineH = totalH * 0.092;

  const L = strictLayout({
    S, totalH, feltH, rBase, rFelt, yPlinthTop, yPlinthMid,
    yCollarBot, yCollar, yCrownBase, yCrownRim, yFinialBase,
    rWaist, rCollar, rCrownBase, rCrownRim, rOrb, yFinialOrb,
    rMedallion, tineH, crownPoints
  });

  const matBody = makeMat('mat_queen_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.22,
    aoMode: 'warm',
    aoBottom: 0.78,
    aoTop: 1.0
  });
  const matTrim = makeMat('mat_queen_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_queen_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.50,
    metalness: 0.38,
    hdrMetalness: 0.74
  });
  const matFelt = makeMat('mat_queen_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_queen_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_queen_body) matByName.mat_queen_body.color.set(p.body);
    if (matByName.mat_queen_trim) matByName.mat_queen_trim.color.set(p.trim);
    if (matByName.mat_queen_dark) matByName.mat_queen_dark.color.set(p.dark);
    if (matByName.mat_queen_felt) matByName.mat_queen_felt.color.set(p.felt);
    if (matByName.mat_queen_gem) {
      matByName.mat_queen_gem.color.set(gHex);
      setDayEmissive(matByName.mat_queen_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_queen_gem, gHex, 1.35);
    }
  });

  const evalStemR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.yPlinthTop) / (L.yCollarBot - L.yPlinthTop)));
    const rStart = L.rBase * 0.66;
    const rEnd = L.rBase * 0.42;
    const linearR = rStart + (rEnd - rStart) * u;
    const pinch = Math.sin(u * Math.PI) * (linearR - L.rWaist) * 0.92;
    return linearR - pinch;
  };

  const latheSegs = lodSeg(26, 18);

  const feltGeo = makeLatheProfile([
    [0, 0],
    [L.rFelt * 0.94, 0],
    [L.rFelt, L.feltH * 0.45],
    [L.rFelt * 0.96, L.feltH + 0.005 * S],
    [0, L.feltH + 0.005 * S]
  ], latheSegs);
  animGroup.add(markNamedPart(makeMesh('queen_felt_base', feltGeo, matFelt)));
  feltGeo.dispose();

  const bodyPts = [
    [0, L.feltH],
    [L.rBase * 0.96, L.feltH],
    [L.rBase, L.feltH + L.totalH * 0.025],
    [L.rBase * 0.98, L.feltH + L.totalH * 0.068],
    [L.rBase * 0.88, L.feltH + L.totalH * 0.105],
    [L.rBase * 0.84, L.feltH + L.totalH * 0.145],
    [L.rBase * 0.68, L.yPlinthTop]
  ];
  for (let k = 1; k <= 8; k++) {
    const y = L.yPlinthTop + (k / 8) * (L.yCollarBot - L.yPlinthTop);
    bodyPts.push([evalStemR(y), y]);
  }
  bodyPts.push(
    [L.rCollar * 0.86, L.yCollar - L.totalH * 0.022],
    [L.rCollar, L.yCollar],
    [L.rCollar * 0.84, L.yCollar + L.totalH * 0.020],
    [L.rCrownBase, L.yCrownBase],
    [L.rCrownBase * 1.06, L.yCrownBase + (L.yCrownRim - L.yCrownBase) * 0.35],
    [L.rCrownRim * 0.94, L.yCrownRim - L.totalH * 0.032],
    [L.rCrownRim, L.yCrownRim],
    [L.rCrownRim * 0.84, L.yCrownRim + L.totalH * 0.008],
    [L.rCrownRim * 0.72, L.yCrownRim - L.totalH * 0.018],
    [L.rCrownRim * 0.48, L.yFinialBase + L.totalH * 0.014],
    [0, L.yFinialBase + L.totalH * 0.020]
  );
  const bodyGeo = makeLatheProfile(bodyPts, latheSegs);
  const bodyMesh = markNamedPart(makeMesh('queen_pedestal_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.84, L.feltH + L.totalH * 0.100],
    [L.rBase * 0.93, L.feltH + L.totalH * 0.114],
    [L.rBase * 0.93, L.feltH + L.totalH * 0.136],
    [L.rBase * 0.81, L.feltH + L.totalH * 0.150]
  ], latheSegs));
  animGroup.add(markNamedPart(makeMesh('queen_base_trim_ring', baseTrimGeo, matTrim)));
  baseTrimGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCollar * 0.84, L.yCollar - L.totalH * 0.015],
    [L.rCollar * 1.06, L.yCollar - L.totalH * 0.006],
    [L.rCollar * 1.06, L.yCollar + L.totalH * 0.008],
    [L.rCollar * 0.82, L.yCollar + L.totalH * 0.016]
  ], latheSegs));
  animGroup.add(markNamedPart(makeMesh('queen_collar_ring', collarRingGeo, matTrim)));
  collarRingGeo.dispose();

  const yCoronetBand = L.yCrownBase + (L.yCrownRim - L.yCrownBase) * 0.44;
  const rCoronetBand = L.rCrownBase + (L.rCrownRim - L.rCrownBase) * 0.44;
  const coronetBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rCoronetBand * 0.94, yCoronetBand - L.totalH * 0.018],
    [rCoronetBand * 1.09, yCoronetBand - L.totalH * 0.012],
    [rCoronetBand * 1.09, yCoronetBand + L.totalH * 0.012],
    [rCoronetBand * 0.96, yCoronetBand + L.totalH * 0.018]
  ], latheSegs));
  animGroup.add(markNamedPart(makeMesh('queen_coronet_band', coronetBandGeo, matTrim)));
  coronetBandGeo.dispose();

  const finialPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yFinialBase],
    [L.rOrb * 1.25, L.yFinialBase],
    [L.rOrb * 1.15, L.yFinialBase + L.totalH * 0.018],
    [L.rOrb * 0.64, L.yFinialBase + L.totalH * 0.032],
    [L.rOrb * 0.86, L.yFinialOrb - L.rOrb * 0.65],
    [0, L.yFinialOrb - L.rOrb * 0.50]
  ], lodSeg(18, 12)));
  animGroup.add(markNamedPart(makeMesh('queen_finial_pedestal', finialPedGeo, matTrim)));
  finialPedGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yFinialOrb, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
  corePivot.add(markNamedPart(makeMesh('queen_finial_orb', orbGeo, matGem, false)));
  orbGeo.dispose();

  const prongPts = [
    [L.rOrb * 0.62, -L.rOrb * 0.82, 0],
    [L.rOrb * 1.04, -L.rOrb * 0.25, 0],
    [L.rOrb * 0.92, L.rOrb * 0.42, 0]
  ];
  const prongGeo = makeTaperedTube(prongPts, [0.0055 * S, 0.0045 * S, 0.0032 * S], 8, 6, { profile: 'round' });
  for (let i = 0; i < 4; i++) {
    const prong = makeMesh(`queen_finial_prong_${i + 1}`, prongGeo, matTrim);
    prong.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    corePivot.add(prong);
  }
  prongGeo.dispose();

  const rMidRim = L.rCrownRim * 0.89;
  const rTineBase = Math.min(0.016 * S, (2 * Math.PI * rMidRim) / (L.crownPoints * 2.55));
  const rPearl = rTineBase * 0.84;
  const tineTilt = 0.18;

  const tineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rTineBase, 0],
    [rTineBase * 0.86, L.tineH * 0.36],
    [rTineBase * 0.48, L.tineH * 0.78],
    [rTineBase * 0.34, L.tineH],
    [0, L.tineH]
  ], 10));
  const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);

  for (let i = 0; i < L.crownPoints; i++) {
    const ang = (i / L.crownPoints) * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);

    const tine = makeMesh(`queen_crown_tine_${i + 1}`, tineGeo, matBody);
    tine.position.set(c * rMidRim, L.yCrownRim - 0.009 * S, s * rMidRim);
    tine.rotation.order = 'YXZ';
    tine.rotation.y = -ang;
    tine.rotation.z = -tineTilt;
    animGroup.add(tine);

    const tipDist = L.tineH - 0.002 * S + rPearl * 0.55;
    const rTip = rMidRim + Math.sin(tineTilt) * tipDist;
    const yTip = (L.yCrownRim - 0.009 * S) + Math.cos(tineTilt) * tipDist;
    const pearl = makeMesh(`queen_crown_pearl_${i + 1}`, pearlGeo, matTrim);
    pearl.position.set(c * rTip, yTip, s * rTip);
    animGroup.add(pearl);
  }
  tineGeo.dispose();
  pearlGeo.dispose();

  const medCirclePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    medCirclePts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medDepth = 0.016 * S;
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medCirclePts, medDepth, 0.003 * S, {
    axis: 'z',
    bevelSegments: 2
  }));

  const rPlinthFace = L.rBase * 0.90;
  const frontMed = markNamedPart(makeMesh('queen_front_medallion', medGeo, matTrim));
  frontMed.position.set(0, L.yPlinthMid, rPlinthFace + 0.004 * S);
  animGroup.add(frontMed);

  const backMed = makeMesh('queen_back_medallion', medGeo, matDark);
  backMed.position.set(0, L.yPlinthMid, -(rPlinthFace + 0.004 * S));
  animGroup.add(backMed);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_queen_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.42);
    ctx2d.lineTo(w * 0.34, h * 0.24);
    ctx2d.lineTo(w * 0.44, h * 0.35);
    ctx2d.lineTo(w * 0.50, h * 0.20);
    ctx2d.lineTo(w * 0.56, h * 0.35);
    ctx2d.lineTo(w * 0.66, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 88px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Q', w * 0.5, h * 0.67, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.20, clipCircle: true });

  const decalSize = L.rMedallion * 1.62;
  mountSurfaceDecal('queen_front_crest_decal', frontMed, matCrestDecal, [decalSize, decalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasRoyalInlay) {
    const fluteCount = 6;
    for (let i = 0; i < fluteCount; i++) {
      const ang = (i / fluteCount) * Math.PI * 2 + Math.PI / fluteCount;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const ribPts = [];
      for (let k = 0; k <= 8; k++) {
        const y = L.yPlinthTop + (k / 8) * (L.yCollarBot - L.yPlinthTop);
        const r = evalStemR(y) + 0.003 * S;
        ribPts.push([c * r, y, s * r]);
      }
      const ribGeo = makeTaperedTube(ribPts, [0.006 * S, 0.0045 * S, 0.0055 * S], 12, 6, { profile: 'd_trim' });
      animGroup.add(makeMesh(`queen_stem_flute_${i + 1}`, ribGeo, matTrim));
      ribGeo.dispose();
    }

    const rGem = 0.011 * S;
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
    const bezelGeo = new THREE.TorusGeometry(rGem * 1.15, 0.0032 * S, 6, 12);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const rGemRing = rCoronetBand * 1.11;

      const gem = makeMesh(`queen_crown_gem_${i + 1}`, crownGemGeo, matGem, false);
      gem.position.set(c * rGemRing, yCoronetBand, s * rGemRing);
      gem.rotation.y = -ang;
      animGroup.add(gem);

      const bezel = makeMesh(`queen_crown_bezel_${i + 1}`, bezelGeo, matDark);
      bezel.position.set(c * (rGemRing - 0.002 * S), yCoronetBand, s * (rGemRing - 0.002 * S));
      bezel.rotation.y = Math.PI * 0.5 - ang;
      animGroup.add(bezel);
    }
    crownGemGeo.dispose();
    bezelGeo.dispose();

    const rStud = 0.0085 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    const yStud = L.feltH + L.totalH * 0.125;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
      const stud = makeMesh(`queen_base_stud_${i + 1}`, studGeo, matTrim);
      stud.position.set(Math.cos(ang) * L.rBase * 0.935, yStud, Math.sin(ang) * L.rBase * 0.935);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.42, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_chess_queen',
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