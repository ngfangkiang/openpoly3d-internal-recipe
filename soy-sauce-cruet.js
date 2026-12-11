// Asset: soy_sauce_cruet | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Iconic Japanese tabletop soy sauce cruet with teardrop glass body, opaque glossy shoyu core,
// twin-spout dispenser cap, curved washi label decal, mizuhiki neck cord, and optional hinoki coaster.

export const meta = {
  id: 'soy_sauce_cruet',
  name: 'Soy Sauce Cruet',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'tabletop_condiment', 'customizable_colorway'],
  sceneTags: ['soy_sauce', 'cruet', 'condiment', 'bottle', 'food', 'japanese', 'tableware', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor of the soy sauce cruet for hand pickup or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'ceramic_indigo', 'gold_reserve']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.35,
      max: 0.90,
      step: 0.05
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasCoasterTray: {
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
      label: 'Classic Red Cruet',
      values: { colorway: 'classic_red', accentColor: '', fillRatio: 0.76, bodyHeight: 0.34, hasCoasterTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Bottle',
      values: { colorway: 'classic_red', accentColor: '', fillRatio: 0.40, bodyHeight: 0.26, hasCoasterTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gold Reserve Cruet',
      values: { colorway: 'gold_reserve', accentColor: '', fillRatio: 0.88, bodyHeight: 0.42, hasCoasterTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Lantern Indigo',
      values: { colorway: 'ceramic_indigo', accentColor: '#FF9E2C', fillRatio: 0.72, bodyHeight: 0.36, hasCoasterTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Indigo Shoyu Flask',
      values: { colorway: 'ceramic_indigo', accentColor: '#E6B84C', fillRatio: 0.55, bodyHeight: 0.30, hasCoasterTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_chopsticks_rest',
    'ceramic_ramen_bowl',
    'steamed_dumpling_basket',
    'matcha_tea_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'ceramic_indigo', 'gold_reserve'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.76);
  const bodyHeight = clamp(options.bodyHeight, 0.26, 0.44, 0.34);
  const hasCoasterTray = options.hasCoasterTray !== undefined ? Boolean(options.hasCoasterTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, bodyHeight, hasCoasterTray, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_red:    { cap: '#C92A32', sauce: '#260D06', meniscus: '#4E1F0D', metal: '#C8CFD8', wood: '#B98754', paper: '#F5EFE0', cord: '#C93B4B', seal: '#E6B84C' },
    ceramic_indigo: { cap: '#284B8C', sauce: '#220B05', meniscus: '#461C0B', metal: '#B8C4D0', wood: '#8B5A32', paper: '#EFE9DB', cord: '#2F6FD6', seal: '#FF9E2C' },
    gold_reserve:   { cap: '#C48829', sauce: '#2B1007', meniscus: '#5B2510', metal: '#D9A74A', wood: '#6E4726', paper: '#FBF3E2', cord: '#9B2226', seal: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const sealHex = resolveHex(accentColor, pal.seal);

  const coasterFootH = 0.008 * S;
  const coasterH = 0.026 * S;
  const baseY = hasCoasterTray ? (coasterFootH + 0.012 * S) : 0;
  const bodyH = bodyHeight * S;
  const neckH = 0.068 * S;
  const rBase = 0.088 * S;
  const rBelly = 0.112 * S;
  const rNeck = 0.044 * S;
  const rCap = rNeck * 1.24;
  const capBotY = baseY + bodyH + neckH * 0.42;
  const capH = 0.072 * S;
  const capTopY = capBotY + capH;

  const L = strictLayout({
    S, hasCoasterTray, coasterFootH, coasterH, baseY, bodyH, neckH,
    rBase, rBelly, rNeck, rCap, capBotY, capH, capTopY
  });

  const matGlass = makeMat('mat_cruet_glass', 'glass_clear', {
    color: '#EAF7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matSauce = makeMat('mat_cruet_sauce', 'primary_surface', {
    color: pal.sauce, roughness: 0.10, metalness: 0.08
  });
  const matMeniscus = makeMat('mat_cruet_meniscus', 'primary_surface', {
    color: pal.meniscus, roughness: 0.12, metalness: 0.10
  });
  const matCap = makeMat('mat_cruet_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.26, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matMetal = makeMat('mat_cruet_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_cruet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matPaper = makeMat('mat_cruet_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matCord = makeMat('mat_cruet_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.74, metalness: 0.02, microKind: 'cloth'
  });
  const matSeal = makeMat('mat_cruet_seal', 'emissive_core', {
    color: sealHex, roughness: 0.18, metalness: 0.22,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.06,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_cruet_cap) matByName.mat_cruet_cap.color.set(p.cap);
    if (matByName.mat_cruet_sauce) matByName.mat_cruet_sauce.color.set(p.sauce);
    if (matByName.mat_cruet_meniscus) matByName.mat_cruet_meniscus.color.set(p.meniscus);
    if (matByName.mat_cruet_metal) matByName.mat_cruet_metal.color.set(p.metal);
    if (matByName.mat_cruet_wood) matByName.mat_cruet_wood.color.set(p.wood);
    if (matByName.mat_cruet_paper) matByName.mat_cruet_paper.color.set(p.paper);
    if (matByName.mat_cruet_cord) matByName.mat_cruet_cord.color.set(p.cord);
    if (matByName.mat_cruet_seal) {
      matByName.mat_cruet_seal.color.set(sHex);
      setDayEmissive(matByName.mat_cruet_seal, sHex, 0.06);
      setNightEmissive(matByName.mat_cruet_seal, sHex, 1.15);
    }
  });

  const profileKnots = [
    [0.0, L.rBase * 0.92],
    [0.012 * S, L.rBase],
    [L.bodyH * 0.24, L.rBelly],
    [L.bodyH * 0.48, L.rBelly * 0.88],
    [L.bodyH * 0.74, L.rBelly * 0.62],
    [L.bodyH, L.rNeck]
  ];

  const evalOuterR = (yRel) => {
    if (yRel <= profileKnots[0][0]) return profileKnots[0][1];
    for (let i = 0; i < profileKnots.length - 1; i++) {
      const [y0, r0] = profileKnots[i];
      const [y1, r1] = profileKnots[i + 1];
      if (yRel <= y1) {
        const t = (yRel - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rNeck;
  };

  if (L.hasCoasterTray) {
    const rCoasterOuter = L.rBelly * 1.24;
    const rCoasterInner = L.rBase + 0.010 * S;
    const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.coasterFootH * 0.6],
      [rCoasterOuter * 0.88, L.coasterFootH * 0.6],
      [rCoasterOuter, L.coasterFootH + L.coasterH * 0.42],
      [rCoasterOuter * 0.98, L.coasterFootH + L.coasterH],
      [rCoasterInner + 0.016 * S, L.coasterFootH + L.coasterH],
      [rCoasterInner, L.coasterFootH + 0.010 * S],
      [0, L.coasterFootH + 0.010 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('cruet_coaster_tray', coasterGeo, matWood)));
    coasterGeo.dispose();

    const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCoasterOuter * 0.96, L.coasterFootH + L.coasterH * 0.56],
      [rCoasterOuter + 0.005 * S, L.coasterFootH + L.coasterH * 0.62],
      [rCoasterOuter + 0.005 * S, L.coasterFootH + L.coasterH * 0.88],
      [rCoasterOuter * 0.95, L.coasterFootH + L.coasterH * 0.92]
    ], 24));
    animGroup.add(makeMesh('cruet_coaster_rim_band', coasterRimGeo, matMetal));
    coasterRimGeo.dispose();

    const footGeo = makeRoundedBox(0.032 * S, L.coasterFootH + 0.004 * S, 0.032 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const foot = makeMesh(`cruet_coaster_foot_${i + 1}`, footGeo, matSauce);
      foot.position.set(
        Math.cos(ang) * rCoasterOuter * 0.66,
        (L.coasterFootH + 0.004 * S) * 0.5,
        Math.sin(ang) * rCoasterOuter * 0.66
      );
      foot.rotation.y = ang;
      animGroup.add(foot);
    }
    footGeo.dispose();
  }

  const glassGeo = makeLatheProfile([
    [0, L.baseY],
    [L.rBase * 0.92, L.baseY],
    [L.rBase, L.baseY + 0.012 * S],
    [L.rBelly, L.baseY + L.bodyH * 0.24],
    [L.rBelly * 0.88, L.baseY + L.bodyH * 0.48],
    [L.rBelly * 0.62, L.baseY + L.bodyH * 0.74],
    [L.rNeck, L.baseY + L.bodyH],
    [L.rNeck, L.baseY + L.bodyH + L.neckH * 0.78],
    [L.rNeck * 1.14, L.baseY + L.bodyH + L.neckH],
    [L.rNeck * 0.76, L.baseY + L.bodyH + L.neckH],
    [L.rNeck * 0.76, L.baseY + L.bodyH],
    [0, L.baseY + L.bodyH]
  ], 22);
  const glassMesh = markNamedPart(makeMesh('cruet_outer_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const liqBotRel = 0.018 * S;
  const liqTopRel = liqBotRel + (L.bodyH * 0.84 - liqBotRel) * fillRatio;
  const liqPairs = [[0, L.baseY + liqBotRel]];
  const liqSteps = 7;
  for (let i = 0; i <= liqSteps; i++) {
    const yRel = liqBotRel + (liqTopRel - liqBotRel) * (i / liqSteps);
    liqPairs.push([evalOuterR(yRel) * 0.86, L.baseY + yRel]);
  }
  liqPairs.push([0, L.baseY + liqTopRel]);
  const liqGeo = makeLatheProfile(liqPairs, 20);
  animGroup.add(markNamedPart(makeMesh('cruet_soy_sauce_liquid', liqGeo, matSauce, false)));
  liqGeo.dispose();

  const rMeniscus = evalOuterR(liqTopRel) * 0.855;
  const meniscusGeo = makeLatheProfile([
    [rMeniscus * 0.68, L.baseY + liqTopRel],
    [rMeniscus, L.baseY + liqTopRel + 0.005 * S],
    [rMeniscus, L.baseY + liqTopRel - 0.003 * S],
    [rMeniscus * 0.68, L.baseY + liqTopRel - 0.002 * S]
  ], 18);
  animGroup.add(makeMesh('cruet_sauce_meniscus', meniscusGeo, matMeniscus, false));
  meniscusGeo.dispose();

  const labelY0 = L.bodyH * 0.19;
  const labelY1 = L.bodyH * 0.51;
  const labelPairs = [];
  const lSteps = 5;
  for (let i = 0; i <= lSteps; i++) {
    const yRel = labelY0 + (labelY1 - labelY0) * (i / lSteps);
    labelPairs.push([evalOuterR(yRel) + 0.0045 * S, L.baseY + yRel]);
  }
  for (let i = lSteps; i >= 0; i--) {
    const yRel = labelY0 + (labelY1 - labelY0) * (i / lSteps);
    labelPairs.push([evalOuterR(yRel) + 0.0012 * S, L.baseY + yRel]);
  }
  const labelBandGeo = makeLatheProfile(labelPairs, 22);
  const labelBandMesh = markNamedPart(makeMesh('cruet_label_band', labelBandGeo, matPaper));
  animGroup.add(labelBandMesh);
  labelBandGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_cruet_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C92A32';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#C92A32';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.72, h * 0.38);
    ctx2d.lineTo(w * 0.5, h * 0.58);
    ctx2d.lineTo(w * 0.28, h * 0.38);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FBF3E2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOY', w * 0.5, h * 0.38, w * 0.36);
    ctx2d.fillStyle = '#26140C';
    ctx2d.font = 'bold 38px serif';
    ctx2d.fillText('SHOYU', w * 0.5, h * 0.74, w - 64);
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BREWED RESERVE', w * 0.5, h * 0.87, w - 72);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('cruet_front_label_decal', labelBandMesh, matFrontLabel, [0.108 * S, (labelY1 - labelY0) * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_cruet_back_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AGED 180 DAYS', w * 0.5, h * 0.34, w - 36);
    ctx2d.fillStyle = '#C92A32';
    ctx2d.font = 'bold 20px serif';
    ctx2d.fillText('150 ML', w * 0.5, h * 0.68, w - 36);
  }, { width: 192, height: 128, roughness: 0.76, metalness: 0.02 });

  mountSurfaceDecal('cruet_back_stamp_decal', labelBandMesh, matBackStamp, [0.076 * S, (labelY1 - labelY0) * 0.58], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const shoulderY = L.bodyH * 0.72;
  const rShoulder = evalOuterR(shoulderY);
  const shoulderSlope = Math.atan2(L.rBelly * 0.88 - L.rNeck, L.bodyH * 0.52);

  const sealBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S], [0.021 * S, -0.005 * S], [0.023 * S, 0.003 * S], [0.017 * S, 0.006 * S], [0, 0.006 * S]
  ], 14));
  const sealBezel = makeMesh('cruet_seal_bezel', sealBezelGeo, matMetal);
  sealBezel.position.set(0, L.baseY + shoulderY, rShoulder + 0.001 * S);
  sealBezel.rotation.x = Math.PI * 0.5 - shoulderSlope;
  animGroup.add(sealBezel);
  sealBezelGeo.dispose();

  const sealCoreGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.007 * S], [0, 0.009 * S]
  ], 14);
  const sealCore = markNamedPart(makeMesh('cruet_seal_medallion', sealCoreGeo, matSeal, false));
  sealCore.position.set(0, L.baseY + shoulderY + Math.sin(shoulderSlope) * 0.003 * S, rShoulder + Math.cos(shoulderSlope) * 0.004 * S);
  sealCore.rotation.x = Math.PI * 0.5 - shoulderSlope;
  animGroup.add(sealCore);
  sealCoreGeo.dispose();

  const neckBandGeo = makeLatheProfile([
    [L.rNeck + 0.001 * S, L.baseY + L.bodyH - 0.006 * S],
    [L.rNeck + 0.004 * S, L.baseY + L.bodyH - 0.005 * S],
    [L.rNeck + 0.004 * S, L.baseY + L.bodyH + L.neckH * 0.34],
    [L.rNeck + 0.001 * S, L.baseY + L.bodyH + L.neckH * 0.34]
  ], 18);
  animGroup.add(makeMesh('cruet_neck_band', neckBandGeo, matPaper));
  neckBandGeo.dispose();

  const cordY = L.baseY + L.bodyH + L.neckH * 0.16;
  const rCordRing = L.rNeck + 0.007 * S;
  const cordRingPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    cordRingPts.push([Math.cos(a) * rCordRing, cordY, Math.sin(a) * rCordRing]);
  }
  const cordRingGeo = makeTaperedTube(cordRingPts, 0.0042 * S, 18, 6, { closed: true });
  animGroup.add(makeMesh('cruet_neck_cord', cordRingGeo, matCord));
  cordRingGeo.dispose();

  const knotMesh = makeMesh('cruet_cord_knot', new THREE.SphereGeometry(0.0085 * S, 8, 6), matCord);
  knotMesh.position.set(rCordRing + 0.003 * S, cordY, 0.006 * S);
  animGroup.add(knotMesh);

  for (const [ti, zOff, dropLen, zDrift] of [[1, 0.009, 0.056, 0.018], [2, -0.004, 0.044, -0.012]]) {
    const yEnd = L.bodyH + L.neckH * 0.16 - dropLen;
    const rMid = evalOuterR(Math.max(0.02 * S, L.bodyH - dropLen * 0.5)) + 0.009 * S;
    const rEnd = evalOuterR(Math.max(0.02 * S, yEnd)) + 0.010 * S;
    const tailPts = [
      [rCordRing + 0.002 * S, cordY, zOff * S],
      [rMid, cordY - dropLen * 0.48, (zOff + zDrift * 0.5) * S],
      [rEnd, L.baseY + yEnd, (zOff + zDrift) * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.0036 * S, 0.0032 * S, 0.0026 * S], 8, 6);
    animGroup.add(makeMesh(`cruet_cord_tassel_${ti}`, tailGeo, matCord));
    tailGeo.dispose();

    const bead = makeMesh(`cruet_cord_bead_${ti}`, new THREE.SphereGeometry(0.0055 * S, 8, 6), matMetal);
    bead.position.set(rEnd, L.baseY + yEnd, (zOff + zDrift) * S);
    animGroup.add(bead);
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.96, L.baseY + L.bodyH + L.neckH * 0.30],
    [L.rCap * 0.96, L.baseY + L.bodyH + L.neckH * 0.34],
    [L.rCap * 0.96, L.capBotY + 0.010 * S],
    [L.rNeck * 0.96, L.capBotY + 0.010 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('cruet_neck_collar', collarGeo, matMetal)));
  collarGeo.dispose();

  const capSkirtGeo = makeLatheProfile([
    [0, L.capBotY],
    [L.rCap, L.capBotY],
    [L.rCap * 1.04, L.capBotY + L.capH * 0.46],
    [L.rCap * 0.92, L.capBotY + L.capH * 0.82],
    [L.rCap * 0.68, L.capTopY],
    [L.rCap * 0.46, L.capTopY],
    [L.rCap * 0.42, L.capTopY - 0.008 * S],
    [0, L.capTopY - 0.008 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('cruet_dispenser_cap', capSkirtGeo, matCap)));
  capSkirtGeo.dispose();

  const capButtonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capTopY - 0.010 * S],
    [L.rCap * 0.40, L.capTopY - 0.010 * S],
    [L.rCap * 0.36, L.capTopY + 0.003 * S],
    [0, L.capTopY + 0.005 * S]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('cruet_cap_top_button', capButtonGeo, matMetal)));
  capButtonGeo.dispose();

  const gripGeo = makeRoundedBox(0.009 * S, L.capH * 0.42, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const grip = makeMesh(`cruet_cap_grip_${i + 1}`, gripGeo, matCap);
    grip.position.set(
      Math.cos(ang) * (L.rCap * 1.01),
      L.capBotY + L.capH * 0.38,
      Math.sin(ang) * (L.rCap * 1.01)
    );
    grip.rotation.y = -ang;
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const spoutBaseY = L.capBotY + L.capH * 0.50;
  const frontSpoutPts = [
    [0, spoutBaseY - 0.006 * S, L.rCap * 0.52],
    [0, spoutBaseY + 0.010 * S, L.rCap + 0.016 * S],
    [0, spoutBaseY + 0.034 * S, L.rCap + 0.044 * S]
  ];
  const frontSpoutGeo = makeTaperedTube(frontSpoutPts, [0.015 * S, 0.011 * S, 0.0085 * S], 10, 10);
  animGroup.add(markNamedPart(makeMesh('cruet_spout_front', frontSpoutGeo, matCap)));
  frontSpoutGeo.dispose();

  const frontTipFerrule = makeMesh('cruet_spout_front_tip', new THREE.TorusGeometry(0.0082 * S, 0.0028 * S, 8, 12), matMetal);
  frontTipFerrule.position.set(0, spoutBaseY + 0.034 * S, L.rCap + 0.044 * S);
  frontTipFerrule.rotation.x = -Math.atan2(0.024, 0.028);
  animGroup.add(frontTipFerrule);

  const rearSpoutPts = [
    [0, spoutBaseY - 0.006 * S, -L.rCap * 0.52],
    [0, spoutBaseY + 0.009 * S, -(L.rCap + 0.014 * S)],
    [0, spoutBaseY + 0.030 * S, -(L.rCap + 0.038 * S)]
  ];
  const rearSpoutGeo = makeTaperedTube(rearSpoutPts, [0.014 * S, 0.010 * S, 0.0080 * S], 10, 10);
  animGroup.add(markNamedPart(makeMesh('cruet_spout_rear', rearSpoutGeo, matCap)));
  rearSpoutGeo.dispose();

  const rearTipFerrule = makeMesh('cruet_spout_rear_tip', new THREE.TorusGeometry(0.0076 * S, 0.0026 * S, 8, 12), matMetal);
  rearTipFerrule.position.set(0, spoutBaseY + 0.030 * S, -(L.rCap + 0.038 * S));
  rearTipFerrule.rotation.x = Math.atan2(0.021, 0.024);
  animGroup.add(rearTipFerrule);

  addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_cruet_main',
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