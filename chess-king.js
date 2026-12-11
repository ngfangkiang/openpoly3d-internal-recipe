// Asset: chess_king | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Royal Staunton Chess King with turned pedestal, crown diadem, pattee cross finial, and optional filigree.

export const meta = {
  id: 'chess_king',
  name: 'Royal Staunton Chess King',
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
  sceneTags: ['chess', 'king', 'boardgame', 'staunton', 'royal', 'crown', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass grip point for picking up or placing the chess king piece'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_gold',
      options: ['ivory_gold', 'obsidian_silver', 'walnut_brass', 'jade_imperial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasRoyalFiligree: {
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
      label: 'Ivory Royal King',
      values: { colorway: 'ivory_gold', accentColor: '', bodyHeight: 0.48, hasRoyalFiligree: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel King',
      values: { colorway: 'walnut_brass', accentColor: '', bodyHeight: 0.36, hasRoyalFiligree: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tournament King',
      values: { colorway: 'obsidian_silver', accentColor: '', bodyHeight: 0.60, hasRoyalFiligree: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Crown King',
      values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', bodyHeight: 0.50, hasRoyalFiligree: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Jade King',
      values: { colorway: 'jade_imperial', accentColor: '#FF9E2C', bodyHeight: 0.54, hasRoyalFiligree: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chess_queen',
    'chess_knight',
    'chess_rook',
    'wooden_chess_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_gold', 'obsidian_silver', 'walnut_brass', 'jade_imperial'], 'ivory_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.36, 0.62, 0.48);
  const hasRoyalFiligree = options.hasRoyalFiligree !== undefined ? Boolean(options.hasRoyalFiligree) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyHeight, hasRoyalFiligree, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    ivory_gold:      { body: '#F4ECE0', trim: '#E5D5BC', metal: '#D4A24C', felt: '#2E6F40', gem: '#C93B4B', bodyRough: 0.42 },
    obsidian_silver: { body: '#2E333B', trim: '#464E5B', metal: '#B8C4D0', felt: '#7A2332', gem: '#00E5FF', bodyRough: 0.38 },
    walnut_brass:    { body: '#7A4C2A', trim: '#5A3A22', metal: '#D4A24C', felt: '#2E6F40', gem: '#FF9E2C', bodyRough: 0.68 },
    jade_imperial:   { body: '#3B8C5A', trim: '#296340', metal: '#E2C285', felt: '#5A2A27', gem: '#FF3B6B', bodyRough: 0.40 }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const totalH = bodyHeight * S;
  const feltH = totalH * 0.032;
  const rimH = totalH * 0.048;
  const baseTopY = feltH + rimH;
  const rBase = totalH * 0.255;
  const rWaist = rBase * 0.43;
  const rNeck = rBase * 0.39;
  const rCollar = rBase * 0.64;
  const rCrown = rBase * 0.59;
  const pedH = totalH * 0.50;
  const collarY = baseTopY + pedH;
  const collarH = totalH * 0.068;
  const crownH = totalH * 0.165;
  const crownTopY = collarY + collarH + crownH;
  const rOrb = rCrown * 0.29;
  const orbCenterY = crownTopY + rOrb * 0.72;
  const crossH = totalH * 0.165;
  const crossW = totalH * 0.138;
  const crossArmW = totalH * 0.022;
  const crossArmTip = totalH * 0.031;
  const crossCenterY = orbCenterY + rOrb + crossH * 0.5 - 0.011 * S;
  const L = strictLayout({
    S, totalH, feltH, rimH, baseTopY, rBase, rWaist, rNeck, rCollar, rCrown,
    pedH, collarY, collarH, crownH, crownTopY, rOrb, orbCenterY,
    crossH, crossW, crossArmW, crossArmTip, crossCenterY
  });

  const matBody = makeMat('mat_king_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matTrim = makeMat('mat_king_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: Math.min(0.76, pal.bodyRough + 0.08),
    metalness: 0.06
  });
  const matMetal = makeMat('mat_king_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_king_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_king_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_king_body) {
      matByName.mat_king_body.color.set(p.body);
      setBasePbr(matByName.mat_king_body, { roughness: p.bodyRough });
    }
    if (matByName.mat_king_trim) {
      matByName.mat_king_trim.color.set(p.trim);
      setBasePbr(matByName.mat_king_trim, { roughness: Math.min(0.76, p.bodyRough + 0.08) });
    }
    if (matByName.mat_king_metal) matByName.mat_king_metal.color.set(p.metal);
    if (matByName.mat_king_felt) matByName.mat_king_felt.color.set(p.felt);
    if (matByName.mat_king_gem) {
      matByName.mat_king_gem.color.set(gHex);
      setDayEmissive(matByName.mat_king_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_king_gem, gHex, 1.45);
    }
  });

  // 1. Weighted Felt Pad & Stepped Metal Plinth Rim
  const feltGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.96, 0], [L.rBase * 0.97, L.feltH * 0.72],
    [L.rBase * 0.92, L.feltH + 0.005 * S], [0, L.feltH + 0.005 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('king_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.feltH * 0.65], [L.rBase * 0.99, L.feltH * 0.65], [L.rBase * 1.02, L.feltH + L.rimH * 0.42],
    [L.rBase * 0.98, L.feltH + L.rimH * 0.85], [L.rBase * 0.91, L.baseTopY + 0.006 * S],
    [0, L.baseTopY + 0.006 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('king_base_rim', rimGeo, matMetal)));
  rimGeo.dispose();

  // 2. Sculpted Staunton Pedestal Column (with exact contour evaluator for filigree ribs)
  const pedProfile = [
    [0, L.baseTopY - 0.004 * S],
    [L.rBase * 0.92, L.baseTopY - 0.004 * S],
    [L.rBase * 0.94, L.baseTopY + L.pedH * 0.06],
    [L.rBase * 0.80, L.baseTopY + L.pedH * 0.14],
    [L.rBase * 0.84, L.baseTopY + L.pedH * 0.23],
    [L.rBase * 0.72, L.baseTopY + L.pedH * 0.34],
    [L.rBase * 0.56, L.baseTopY + L.pedH * 0.52],
    [L.rWaist,       L.baseTopY + L.pedH * 0.72],
    [L.rNeck,        L.baseTopY + L.pedH * 0.90],
    [L.rNeck * 1.06, L.collarY + 0.008 * S],
    [0,              L.collarY + 0.008 * S]
  ];
  const pedGeo = makeLatheProfile(pedProfile, 24);
  const pedMesh = markNamedPart(makeMesh('king_pedestal_body', pedGeo, matBody));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const evalPedestalR = (y) => {
    for (let i = 1; i < pedProfile.length - 2; i++) {
      const [r0, y0] = pedProfile[i];
      const [r1, y1] = pedProfile[i + 1];
      if (y >= y0 && y <= y1) {
        const t = (y - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rWaist;
  };

  // 3. Flared Neck Collar (Gorgerin) & Metallic Accent Ring
  const collarGeo = makeLatheProfile([
    [0, L.collarY - 0.004 * S],
    [L.rNeck * 1.04, L.collarY - 0.004 * S],
    [L.rCollar * 0.92, L.collarY + L.collarH * 0.28],
    [L.rCollar, L.collarY + L.collarH * 0.52],
    [L.rCollar * 0.94, L.collarY + L.collarH * 0.82],
    [L.rNeck * 0.98, L.collarY + L.collarH + 0.006 * S],
    [0, L.collarY + L.collarH + 0.006 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('king_neck_collar', collarGeo, matTrim)));
  collarGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCollar * 0.95, L.collarY + L.collarH * 0.34],
    [L.rCollar + 0.006 * S, L.collarY + L.collarH * 0.46],
    [L.rCollar + 0.006 * S, L.collarY + L.collarH * 0.60],
    [L.rCollar * 0.95, L.collarY + L.collarH * 0.72]
  ], 24));
  animGroup.add(makeMesh('king_collar_ring', collarRingGeo, matMetal));
  collarRingGeo.dispose();

  // 4. Inverted-Bell Royal Crown Cup, Diadem Band & 8 Crown Pearls
  const crownGeo = makeLatheProfile([
    [0, L.collarY + L.collarH - 0.005 * S],
    [L.rNeck * 0.96, L.collarY + L.collarH - 0.005 * S],
    [L.rCrown * 0.76, L.collarY + L.collarH + L.crownH * 0.32],
    [L.rCrown * 0.94, L.collarY + L.collarH + L.crownH * 0.68],
    [L.rCrown, L.crownTopY - L.crownH * 0.08],
    [L.rCrown * 0.86, L.crownTopY],
    [L.rCrown * 0.42, L.crownTopY + L.crownH * 0.08],
    [0, L.crownTopY + L.crownH * 0.10]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('king_crown_cup', crownGeo, matBody)));
  crownGeo.dispose();

  const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCrown * 0.93, L.crownTopY - L.crownH * 0.26],
    [L.rCrown + 0.007 * S, L.crownTopY - L.crownH * 0.18],
    [L.rCrown + 0.007 * S, L.crownTopY - L.crownH * 0.02],
    [L.rCrown * 0.88, L.crownTopY + 0.004 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('king_crown_band', crownBandGeo, matMetal)));
  crownBandGeo.dispose();

  const pearlGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const pearl = makeMesh(`king_crown_pearl_${i + 1}`, pearlGeo, matMetal);
    pearl.position.set(
      Math.cos(ang) * (L.rCrown * 0.94),
      L.crownTopY + 0.004 * S,
      Math.sin(ang) * (L.rCrown * 0.94)
    );
    animGroup.add(pearl);
  }
  pearlGeo.dispose();

  // 5. Royal Finial Orb & Equatorial Meridian Band
  const orbGeo = makeLatheProfile([
    [0, L.crownTopY + L.crownH * 0.02],
    [L.rOrb * 0.58, L.crownTopY + L.crownH * 0.02],
    [L.rOrb * 0.94, L.orbCenterY - L.rOrb * 0.32],
    [L.rOrb, L.orbCenterY],
    [L.rOrb * 0.86, L.orbCenterY + L.rOrb * 0.56],
    [L.rOrb * 0.42, L.orbCenterY + L.rOrb * 0.92],
    [0, L.orbCenterY + L.rOrb]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('king_finial_orb', orbGeo, matMetal)));
  orbGeo.dispose();

  const orbBandGeo = new THREE.TorusGeometry(L.rOrb + 0.0025 * S, 0.0042 * S, 8, 18);
  const orbBand = makeMesh('king_orb_band', orbBandGeo, matTrim);
  orbBand.rotation.x = Math.PI * 0.5;
  orbBand.position.set(0, L.orbCenterY, 0);
  animGroup.add(orbBand);
  orbBandGeo.dispose();

  // 6. Sculpted Pattee Finial Cross & Core Energy Gem Pivot
  const crossHalfH = L.crossH * 0.5;
  const crossHalfW = L.crossW * 0.5;
  const crossPts = [
    [L.crossArmTip, crossHalfH],
    [-L.crossArmTip, crossHalfH],
    [-L.crossArmW, L.crossArmW],
    [-crossHalfW, L.crossArmTip],
    [-crossHalfW, -L.crossArmTip],
    [-L.crossArmW, -L.crossArmW],
    [-L.crossArmTip, -crossHalfH],
    [L.crossArmTip, -crossHalfH],
    [L.crossArmW, -L.crossArmW],
    [crossHalfW, -L.crossArmTip],
    [crossHalfW, L.crossArmTip],
    [L.crossArmW, L.crossArmW]
  ];
  const crossDepth = 0.018 * S;
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, crossDepth, 0.003 * S, {
    axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1
  }));
  const crossMesh = markNamedPart(makeMesh('king_finial_cross', crossGeo, matMetal));
  crossMesh.position.set(0, L.crossCenterY, 0);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crossCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bezelGeo = new THREE.TorusGeometry(L.crossArmW * 0.85, 0.0036 * S, 8, 14);
  const crossBezelF = makeMesh('king_cross_bezel_f', bezelGeo, matMetal);
  crossBezelF.position.set(0, 0, crossDepth * 0.5 + 0.002 * S);
  corePivot.add(crossBezelF);
  const crossBezelB = makeMesh('king_cross_bezel_b', bezelGeo, matMetal);
  crossBezelB.position.set(0, 0, -(crossDepth * 0.5 + 0.002 * S));
  corePivot.add(crossBezelB);
  bezelGeo.dispose();

  const crossGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.crossArmW * 0.78, 0)));
  const crossGemF = markNamedPart(makeMesh('king_cross_gem_f', crossGemGeo, matGem, false));
  crossGemF.scale.set(1.0, 1.0, 0.65);
  crossGemF.position.set(0, 0, crossDepth * 0.5 + 0.004 * S);
  corePivot.add(crossGemF);
  const crossGemB = makeMesh('king_cross_gem_b', crossGemGeo, matGem, false);
  crossGemB.scale.set(1.0, 1.0, 0.65);
  crossGemB.position.set(0, 0, -(crossDepth * 0.5 + 0.004 * S));
  corePivot.add(crossGemB);
  crossGemGeo.dispose();

  // 7. Front Heraldic Crest Medallion (+Z) & Back Hallmark Boss (-Z)
  const escY = L.baseTopY + L.pedH * 0.23;
  const escHostR = evalPedestalR(escY);
  const medR = L.rBase * 0.25;
  const medPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    medPts.push([Math.cos(a) * medR, Math.sin(a) * medR]);
  }
  const medThick = 0.018 * S;
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, medThick, 0.003 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const frontEsc = markNamedPart(makeMesh('king_front_medallion', medGeo, matMetal));
  frontEsc.position.set(0, escY, escHostR + medThick * 0.14);
  animGroup.add(frontEsc);

  const backBoss = makeMesh('king_back_hallmark', medGeo, matMetal);
  backBoss.scale.set(0.74, 0.74, 0.85);
  backBoss.position.set(0, escY, -(escHostR + medThick * 0.10));
  animGroup.add(backBoss);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_king_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 42, cy + 28);
    ctx2d.lineTo(cx - 50, cy - 18);
    ctx2d.lineTo(cx - 20, cy + 4);
    ctx2d.lineTo(cx, cy - 36);
    ctx2d.lineTo(cx + 20, cy + 4);
    ctx2d.lineTo(cx + 50, cy - 18);
    ctx2d.lineTo(cx + 42, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REX', cx, cy + 68, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.28 });

  const decalSize = medR * 1.62;
  mountSurfaceDecal('king_front_crest_decal', frontEsc, matCrestDecal, [decalSize, decalSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional Royal Filigree Ribs, Crown Jewels & Base Studs (Structure Toggle)
  if (hasRoyalFiligree) {
    const ribY0 = L.baseTopY + L.pedH * 0.14;
    const ribY1 = L.collarY + 0.004 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [];
      for (let k = 0; k <= 8; k++) {
        const y = ribY0 + (k / 8) * (ribY1 - ribY0);
        const r = evalPedestalR(y) + 0.005 * S;
        ribPts.push([ca * r, y, sa * r]);
      }
      const ribGeo = makeTaperedTube(ribPts, [0.0085 * S, 0.006 * S, 0.0075 * S], 12, 6, { profile: 'strap' });
      animGroup.add(makeMesh(`king_filigree_rib_${i + 1}`, ribGeo, matMetal));
      ribGeo.dispose();
    }

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0115 * S, 0)));
    const crownSettingGeo = new THREE.TorusGeometry(0.0115 * S, 0.0032 * S, 6, 12);
    const crownGemY = L.crownTopY - L.crownH * 0.11;
    const crownGemR = L.rCrown + 0.008 * S;
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const setting = makeMesh(`king_crown_setting_${i + 1}`, crownSettingGeo, matMetal);
      setting.position.set(ca * crownGemR, crownGemY, sa * crownGemR);
      setting.rotation.y = Math.atan2(ca, sa);
      animGroup.add(setting);

      const gem = makeMesh(`king_crown_gem_${i + 1}`, crownGemGeo, matGem, false);
      gem.position.set(ca * (crownGemR + 0.003 * S), crownGemY, sa * (crownGemR + 0.003 * S));
      gem.rotation.y = Math.atan2(ca, sa);
      animGroup.add(gem);
    }
    crownGemGeo.dispose();
    crownSettingGeo.dispose();

    const baseStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const stud = makeMesh(`king_base_stud_${i + 1}`, baseStudGeo, matTrim);
      stud.position.set(
        Math.cos(ang) * (L.rBase * 0.99),
        L.feltH + L.rimH * 0.45,
        Math.sin(ang) * (L.rBase * 0.99)
      );
      animGroup.add(stud);
    }
    baseStudGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.44, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_chess_king',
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