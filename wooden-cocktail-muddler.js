// Asset: wooden_cocktail_muddler | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'wooden_cocktail_muddler',
  name: 'Wooden Cocktail Muddler',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.14,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'barware_tool', 'customizable_colorway'],
  sceneTags: ['cocktail', 'muddler', 'barware', 'wood', 'kitchen', 'culinary', 'food', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor centered at the ergonomic palm grip',
    grip: 'Handheld barware grip origin for bartender or character hand sockets'
  },
  parameters: {
    woodFinish: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_copper', 'ebony_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    muddlerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasMetalFerrule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLeatherLoop: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Bartender Muddler',
      values: { woodFinish: 'walnut_brass', accentColor: '', muddlerHeight: 0.38, hasMetalFerrule: true, hasLeatherLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Maple Muddler',
      values: { woodFinish: 'maple_copper', accentColor: '', muddlerHeight: 0.30, hasMetalFerrule: false, hasLeatherLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Master Muddler',
      values: { woodFinish: 'ebony_steel', accentColor: '', muddlerHeight: 0.48, hasMetalFerrule: true, hasLeatherLoop: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Speakeasy Lounge Muddler',
      values: { woodFinish: 'ebony_steel', accentColor: '#FF9E2C', muddlerHeight: 0.40, hasMetalFerrule: true, hasLeatherLoop: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rustic Maple Strap Muddler',
      values: { woodFinish: 'maple_copper', accentColor: '#3FB950', muddlerHeight: 0.34, hasMetalFerrule: false, hasLeatherLoop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'boston_cocktail_shaker',
    'brass_double_jigger',
    'citrus_garnish_board',
    'crystal_rocks_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const woodFinish = pick(options.woodFinish, ['walnut_brass', 'maple_copper', 'ebony_steel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const muddlerHeight = clamp(options.muddlerHeight, 0.30, 0.48, 0.38);
  const hasMetalFerrule = options.hasMetalFerrule !== undefined ? Boolean(options.hasMetalFerrule) : true;
  const hasLeatherLoop = options.hasLeatherLoop !== undefined ? Boolean(options.hasLeatherLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    woodFinish, accentColor, muddlerHeight, hasMetalFerrule, hasLeatherLoop, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    walnut_brass: { wood: '#8B5A32', darkWood: '#52321A', metal: '#D4A24C', leather: '#5A3A22', inlay: '#FF9E2C' },
    maple_copper: { wood: '#C9975B', darkWood: '#7E522B', metal: '#C97848', leather: '#6B4226', inlay: '#3FB950' },
    ebony_steel:  { wood: '#4A3B34', darkWood: '#2A221E', metal: '#B8C4D0', leather: '#3B281E', inlay: '#00E5FF' }
  };
  const pal = PALETTES[woodFinish] || PALETTES.walnut_brass;
  const inlayHex = resolveHex(accentColor, pal.inlay);

  const totalH = muddlerHeight * S;
  const toothH = 0.012 * S;
  const bodySpan = totalH - toothH;
  const rHead = 0.044 * S;
  const rNeck = 0.023 * S;
  const rGrip = 0.036 * S;
  const rPommel = 0.039 * S;
  const rTopFlat = rPommel * 0.58;
  const rInlay = rTopFlat * 0.80;
  const yHeadTop = toothH + bodySpan * 0.24;
  const yNeckBot = toothH + bodySpan * 0.33;
  const yNeckMid = toothH + bodySpan * 0.43;
  const yGripBot = toothH + bodySpan * 0.56;
  const yGripMid = toothH + bodySpan * 0.70;
  const yCove = toothH + bodySpan * 0.83;
  const yPommelMid = toothH + bodySpan * 0.92;

  const L = strictLayout({
    S, totalH, toothH, bodySpan, rHead, rNeck, rGrip, rPommel, rTopFlat, rInlay,
    yHeadTop, yNeckBot, yNeckMid, yGripBot, yGripMid, yCove, yPommelMid
  });

  const matWood = makeMat('mat_muddler_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_muddler_dark_wood', 'secondary_trim', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_muddler_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_muddler_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matInlay = makeMat('mat_muddler_inlay', 'emissive_core', {
    color: inlayHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: inlayHex,
    emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: inlayHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: inlayHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.woodFinish] || PALETTES.walnut_brass;
    const iHex = rHex(applied.accentColor, p.inlay);
    if (matByName.mat_muddler_wood) matByName.mat_muddler_wood.color.set(p.wood);
    if (matByName.mat_muddler_dark_wood) matByName.mat_muddler_dark_wood.color.set(p.darkWood);
    if (matByName.mat_muddler_metal) matByName.mat_muddler_metal.color.set(p.metal);
    if (matByName.mat_muddler_leather) matByName.mat_muddler_leather.color.set(p.leather);
    if (matByName.mat_muddler_inlay) {
      matByName.mat_muddler_inlay.color.set(iHex);
      setDayEmissive(matByName.mat_muddler_inlay, iHex, 0.08);
      setNightEmissive(matByName.mat_muddler_inlay, iHex, 1.15);
    }
  });

  const bodyProfile = [
    [0, L.toothH],
    [L.rHead * 0.90, L.toothH],
    [L.rHead, L.toothH + 0.010 * S],
    [L.rHead * 1.02, L.toothH + L.bodySpan * 0.12],
    [L.rHead * 0.96, L.yHeadTop],
    [L.rNeck * 1.14, L.yNeckBot],
    [L.rNeck, L.yNeckMid],
    [L.rGrip * 0.92, L.yGripBot],
    [L.rGrip, L.yGripMid],
    [L.rGrip * 0.94, L.toothH + L.bodySpan * 0.77],
    [L.rGrip * 0.76, L.yCove],
    [L.rPommel * 0.96, L.toothH + L.bodySpan * 0.88],
    [L.rPommel, L.yPommelMid],
    [L.rPommel * 0.86, L.totalH - 0.012 * S],
    [L.rTopFlat, L.totalH],
    [0, L.totalH]
  ];

  const evalBodyR = (y) => {
    const outerPts = bodyProfile.slice(1, -1);
    if (y <= outerPts[0][1]) return outerPts[0][0];
    if (y >= outerPts[outerPts.length - 1][1]) return outerPts[outerPts.length - 1][0];
    for (let i = 0; i < outerPts.length - 1; i++) {
      const [r0, y0] = outerPts[i];
      const [r1, y1] = outerPts[i + 1];
      if (y >= y0 && y <= y1) {
        const t = (y - y0) / Math.max(1e-6, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rGrip;
  };

  const bodyGeo = makeLatheProfile(bodyProfile, 22);
  const bodyMesh = markNamedPart(makeMesh('muddler_wood_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const mashPlateGeo = makeLatheProfile([
    [0, L.toothH * 0.72],
    [L.rHead * 0.84, L.toothH * 0.72],
    [L.rHead * 0.90, L.toothH + 0.005 * S],
    [0, L.toothH + 0.005 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('muddler_mashing_plate', mashPlateGeo, matDarkWood)));
  mashPlateGeo.dispose();

  const toothTotalH = L.toothH + 0.006 * S;
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0125 * S, toothTotalH, 0.0125 * S, 0.0025 * S, {
    segments: 1, smoothness: 2.4, taper: 1.28, taperAnchor: 'bottom'
  }));
  const rToothRing = L.rHead * 0.56;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const tooth = makeMesh(`muddler_tooth_${i + 1}`, toothGeo, matDarkWood);
    tooth.position.set(Math.cos(ang) * rToothRing, toothTotalH * 0.5, Math.sin(ang) * rToothRing);
    tooth.rotation.y = ang + Math.PI * 0.25;
    animGroup.add(tooth);
  }
  const centerTooth = markNamedPart(makeMesh('muddler_tooth_center', toothGeo, matDarkWood));
  centerTooth.position.set(0, toothTotalH * 0.5, 0);
  centerTooth.rotation.y = Math.PI * 0.25;
  animGroup.add(centerTooth);
  toothGeo.dispose();

  for (const [bIdx, yBand, hBand] of [
    [1, L.yNeckBot - 0.008 * S, 0.011 * S],
    [2, L.yCove, 0.010 * S]
  ]) {
    const rBase = evalBodyR(yBand);
    const bandGeo = makeLatheProfile([
      [rBase - 0.003 * S, yBand - hBand * 0.5],
      [rBase + 0.0028 * S, yBand - hBand * 0.32],
      [rBase + 0.0028 * S, yBand + hBand * 0.32],
      [rBase - 0.003 * S, yBand + hBand * 0.5]
    ], 18);
    animGroup.add(makeMesh(`muddler_burn_ring_${bIdx}`, bandGeo, matDarkWood));
    bandGeo.dispose();
  }

  const fluteY0 = L.yGripBot + 0.008 * S;
  const fluteY1 = L.yCove - 0.012 * S;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const pts = [];
    const rads = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const y = fluteY0 + (fluteY1 - fluteY0) * u;
      const r = evalBodyR(y) + 0.0012 * S;
      pts.push([c * r, y, s * r]);
      rads.push((0.0018 + 0.0028 * Math.sin(u * Math.PI)) * S);
    }
    const fluteGeo = makeTaperedTube(pts, rads, 10, 6);
    animGroup.add(makeMesh(`muddler_grip_flute_${i + 1}`, fluteGeo, matDarkWood));
    fluteGeo.dispose();
  }

  const inlayGeo = makeLatheProfile([
    [0, L.totalH - 0.004 * S],
    [L.rInlay, L.totalH - 0.004 * S],
    [L.rInlay, L.totalH + 0.004 * S],
    [L.rInlay * 0.90, L.totalH + 0.0055 * S],
    [0, L.totalH + 0.0055 * S]
  ], 18);
  const inlayMesh = markNamedPart(makeMesh('muddler_pommel_inlay', inlayGeo, matInlay));
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_muddler_top_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.34);
    ctx2d.lineTo(w * 0.70, h * 0.34);
    ctx2d.lineTo(w * 0.50, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(w * 0.475, h * 0.54, w * 0.05, h * 0.16);
    ctx2d.fillRect(w * 0.38, h * 0.68, w * 0.24, h * 0.05);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.20 });

  mountSurfaceDecal('muddler_top_medallion_decal', inlayMesh, matTopDecal, [L.rInlay * 1.66, L.rInlay * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const matBrandDecal = makeCanvasDecal('mat_muddler_brand_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2212';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2212';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRAFT BAR', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EST. 1924', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.70, metalness: 0.02 });

  const hostMidY = L.toothH + L.bodySpan * 0.5;
  const stampTargetY = L.toothH + L.bodySpan * 0.12;
  mountSurfaceDecal('muddler_brand_decal', bodyMesh, matBrandDecal, [L.rHead * 1.08, L.bodySpan * 0.11], {
    face: '+z',
    offsetUV: [0, stampTargetY - hostMidY],
    surfaceOffset: 0.003 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasMetalFerrule) {
    const fY0 = L.yNeckMid - 0.020 * S;
    const fY1 = L.yNeckMid + 0.020 * S;
    const rF0 = evalBodyR(fY0);
    const rFM = evalBodyR(L.yNeckMid);
    const rF1 = evalBodyR(fY1);
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rF0 - 0.002 * S, fY0],
      [rF0 + 0.0055 * S, fY0 + 0.004 * S],
      [rFM + 0.0062 * S, L.yNeckMid],
      [rF1 + 0.0055 * S, fY1 - 0.004 * S],
      [rF1 - 0.002 * S, fY1]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('muddler_neck_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const cY0 = L.yHeadTop - 0.008 * S;
    const cY1 = L.yHeadTop + 0.008 * S;
    const rC0 = evalBodyR(cY0);
    const rC1 = evalBodyR(cY1);
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rC0 - 0.002 * S, cY0],
      [rC0 + 0.0045 * S, cY0 + 0.003 * S],
      [rC1 + 0.0045 * S, cY1 - 0.003 * S],
      [rC1 - 0.002 * S, cY1]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('muddler_head_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rInlay * 0.96, L.totalH - 0.005 * S],
      [L.rTopFlat * 1.08, L.totalH - 0.005 * S],
      [L.rTopFlat * 1.08, L.totalH + 0.0055 * S],
      [L.rInlay * 0.96, L.totalH + 0.0065 * S],
      [L.rInlay * 0.96, L.totalH - 0.005 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('muddler_pommel_bezel', bezelGeo, matMetal)));
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const rF = rFM + 0.0055 * S;
      const rivF = makeMesh(`muddler_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
      rivF.position.set(Math.cos(ang) * rF, L.yNeckMid, Math.sin(ang) * rF);
      animGroup.add(rivF);

      const angC = ang + Math.PI * 0.25;
      const rC = (rC0 + rC1) * 0.5 + 0.004 * S;
      const rivC = makeMesh(`muddler_collar_rivet_${i + 1}`, rivetGeo, matMetal);
      rivC.position.set(Math.cos(angC) * rC, L.yHeadTop, Math.sin(angC) * rC);
      animGroup.add(rivC);
    }
    rivetGeo.dispose();
  }

  if (hasLeatherLoop) {
    const eyeAng = Math.PI * 0.72;
    const cE = Math.cos(eyeAng);
    const sE = Math.sin(eyeAng);
    const rEyeBase = evalBodyR(L.yPommelMid);
    const eyeY = L.yPommelMid;

    makeStrutBetween(
      'muddler_eyelet_post',
      [cE * (rEyeBase - 0.012 * S), eyeY, sE * (rEyeBase - 0.012 * S)],
      [cE * (rEyeBase + 0.010 * S), eyeY, sE * (rEyeBase + 0.010 * S)],
      0.0042 * S,
      matMetal,
      { parent: animGroup }
    );

    const ringCenterR = rEyeBase + 0.014 * S;
    const eyeRing = markNamedPart(makeMesh('muddler_eyelet_ring', new THREE.TorusGeometry(0.0105 * S, 0.0032 * S, 8, 12), matMetal));
    eyeRing.position.set(cE * ringCenterR, eyeY, sE * ringCenterR);
    eyeRing.rotation.y = -eyeAng;
    animGroup.add(eyeRing);

    const tX = -sE;
    const tZ = cE;
    const loopPts = [
      [cE * (ringCenterR + 0.006 * S), eyeY - 0.002 * S, sE * (ringCenterR + 0.006 * S)],
      [cE * (ringCenterR + 0.022 * S) + tX * 0.010 * S, eyeY - 0.022 * S, sE * (ringCenterR + 0.022 * S) + tZ * 0.010 * S],
      [cE * (ringCenterR + 0.032 * S) + tX * 0.014 * S, eyeY - 0.068 * S, sE * (ringCenterR + 0.032 * S) + tZ * 0.014 * S],
      [cE * (ringCenterR + 0.026 * S), eyeY - 0.105 * S, sE * (ringCenterR + 0.026 * S)],
      [cE * (ringCenterR + 0.024 * S) - tX * 0.014 * S, eyeY - 0.068 * S, sE * (ringCenterR + 0.024 * S) - tZ * 0.014 * S],
      [cE * (ringCenterR + 0.018 * S) - tX * 0.010 * S, eyeY - 0.022 * S, sE * (ringCenterR + 0.018 * S) - tZ * 0.010 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0046 * S, 16, 6, { profile: 'strap', closed: true });
    animGroup.add(markNamedPart(makeMesh('muddler_leather_loop', loopGeo, matLeather)));
    loopGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.015 * S, 0.018 * S, 0.003 * S, 1, 2.4));
    const keeper = makeMesh('muddler_leather_keeper', keeperGeo, matLeather);
    keeper.position.set(cE * (ringCenterR + 0.017 * S), eyeY - 0.018 * S, sE * (ringCenterR + 0.017 * S));
    keeper.rotation.y = -eyeAng;
    animGroup.add(keeper);
    keeperGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const strapStud = makeMesh('muddler_strap_stud', studGeo, matMetal);
    strapStud.position.set(cE * (ringCenterR + 0.024 * S), eyeY - 0.018 * S, sE * (ringCenterR + 0.024 * S));
    animGroup.add(strapStud);
    studGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.yGripMid, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('grip', animGroup, [0, L.yGripMid, 0], [0, 0, 0], { provides: 'tool' });
  addAutoCollider(animGroup, {
    name: 'col_muddler_main',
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