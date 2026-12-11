// Asset: chess_bishop | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Iconic Staunton-inspired vinyl_chibi Chess Bishop with sculpted 3D miter cleft, rear lappets, and glowing crest accents.

export const meta = {
  id: 'chess_bishop',
  name: 'Chess Bishop',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.20,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'customizable_colorway'],
  sceneTags: ['chess', 'bishop', 'boardgame', 'tabletop', 'piece', 'staunton', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for player pickup, drag, or board-cell snapping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_classic',
      options: ['ivory_classic', 'ebony_royal', 'emerald_jade']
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
      max: 0.60,
      step: 0.04
    },
    hasOrnateCollar: {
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
      label: 'Classic Ivory Bishop',
      values: { colorway: 'ivory_classic', accentColor: '', bodyHeight: 0.48, hasOrnateCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ebony Bishop',
      values: { colorway: 'ebony_royal', accentColor: '', bodyHeight: 0.36, hasOrnateCollar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Bishop',
      values: { colorway: 'ivory_classic', accentColor: '#FF9E2C', bodyHeight: 0.60, hasOrnateCollar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Jade Bishop',
      values: { colorway: 'emerald_jade', accentColor: '#00E5FF', bodyHeight: 0.52, hasOrnateCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Tournament Bishop',
      values: { colorway: 'ebony_royal', accentColor: '#FF3B6B', bodyHeight: 0.44, hasOrnateCollar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chess_king',
    'chess_queen',
    'chess_knight',
    'chess_rook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_classic', 'ebony_royal', 'emerald_jade'], 'ivory_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.36, 0.60, 0.48);
  const hasOrnateCollar = options.hasOrnateCollar !== undefined ? Boolean(options.hasOrnateCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyHeight, hasOrnateCollar, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    ivory_classic: { body: '#F4ECDC', trim: '#DFC9A6', metal: '#D4A24C', felt: '#2E6F40', gem: '#C93B4B', decalBg: '#3B2818' },
    ebony_royal:   { body: '#363A44', trim: '#525866', metal: '#C8D2DC', felt: '#8C2332', gem: '#2F6FD6', decalBg: '#1F232B' },
    emerald_jade:  { body: '#3B8C6E', trim: '#2A6350', metal: '#E2B654', felt: '#244A3B', gem: '#00E5FF', decalBg: '#1A3A2E' }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_classic;
  const gemHex = resolveHex(accentColor, pal.gem);

  const bodyH = bodyHeight * S;
  const rBase = bodyH * 0.265;
  const feltH = 0.012 * S;
  const yBaseTop = bodyH * 0.24;
  const yWaist = bodyH * 0.54;
  const yCollar = bodyH * 0.61;
  const rCollar = rBase * 0.66;
  const yMiterBot = yCollar + 0.016 * S;
  const miterH = bodyH * 0.285;
  const rMiter = rBase * 0.54;
  const yMiterTop = yMiterBot + miterH;
  const rFinial = bodyH * 0.046;
  const yFinialCenter = yMiterTop + rFinial * 0.68;

  const L = strictLayout({
    S, bodyH, rBase, feltH, yBaseTop, yWaist, yCollar, rCollar,
    yMiterBot, miterH, rMiter, yMiterTop, rFinial, yFinialCenter
  });

  const matPrimary = makeMat('mat_bishop_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matSecondary = makeMat('mat_bishop_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.04, aoMode: 'warm'
  });
  const matMetal = makeMat('mat_bishop_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_bishop_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_bishop_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_classic;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_bishop_body) matByName.mat_bishop_body.color.set(p.body);
    if (matByName.mat_bishop_trim) matByName.mat_bishop_trim.color.set(p.trim);
    if (matByName.mat_bishop_metal) matByName.mat_bishop_metal.color.set(p.metal);
    if (matByName.mat_bishop_felt) matByName.mat_bishop_felt.color.set(p.felt);
    if (matByName.mat_bishop_gem) {
      matByName.mat_bishop_gem.color.set(gHex);
      setDayEmissive(matByName.mat_bishop_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_bishop_gem, gHex, 1.35);
    }
  });

  const evalStemR = (y) => {
    const u = clamp((y - L.yBaseTop) / (L.yCollar - L.yBaseTop), 0, 1, 0);
    return L.rBase * (0.60 - 0.25 * Math.sin(u * Math.PI * 0.78) + 0.03 * u * u);
  };

  // 1. Felt base pad & turned Staunton pedestal
  const feltGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.feltH * 0.6], [L.rBase * 0.92, L.feltH], [0, L.feltH]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bishop_felt_pad', feltGeo, matFelt)));
  feltGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.feltH - 0.002 * S],
    [L.rBase * 0.97, L.feltH - 0.002 * S],
    [L.rBase * 1.00, L.feltH + L.bodyH * 0.035],
    [L.rBase * 0.95, L.feltH + L.bodyH * 0.072],
    [L.rBase * 0.84, L.feltH + L.bodyH * 0.095],
    [L.rBase * 0.87, L.feltH + L.bodyH * 0.132],
    [L.rBase * 0.78, L.feltH + L.bodyH * 0.168],
    [L.rBase * 0.64, L.yBaseTop],
    [0, L.yBaseTop]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bishop_base_pedestal', baseGeo, matPrimary)));
  baseGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.82, L.feltH + L.bodyH * 0.088],
    [L.rBase * 0.92, L.feltH + L.bodyH * 0.098],
    [L.rBase * 0.92, L.feltH + L.bodyH * 0.122],
    [L.rBase * 0.82, L.feltH + L.bodyH * 0.132]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('bishop_base_ring', baseRingGeo, matMetal)));
  baseRingGeo.dispose();

  // 2. Sweeping turned column & collar flange
  const stemPts = [[0, L.yBaseTop - 0.008 * S]];
  const stemSegs = 10;
  for (let i = 0; i <= stemSegs; i++) {
    const t = i / stemSegs;
    const y = (L.yBaseTop - 0.008 * S) + t * (L.yCollar - L.yBaseTop + 0.014 * S);
    stemPts.push([evalStemR(y), y]);
  }
  stemPts.push([0, L.yCollar + 0.006 * S]);
  const stemGeo = makeLatheProfile(stemPts, 24);
  animGroup.add(markNamedPart(makeMesh('bishop_stem', stemGeo, matPrimary)));
  stemGeo.dispose();

  const rWaistVal = evalStemR(L.yWaist);
  const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rWaistVal * 0.92, L.yWaist - 0.012 * S],
    [rWaistVal + 0.012 * S, L.yWaist - 0.006 * S],
    [rWaistVal + 0.012 * S, L.yWaist + 0.006 * S],
    [rWaistVal * 0.92, L.yWaist + 0.012 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('bishop_waist_ring', waistRingGeo, matMetal)));
  waistRingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.yCollar - 0.014 * S],
    [evalStemR(L.yCollar) * 0.92, L.yCollar - 0.014 * S],
    [L.rCollar * 0.94, L.yCollar - 0.004 * S],
    [L.rCollar, L.yCollar + 0.008 * S],
    [L.rCollar * 0.92, L.yCollar + 0.022 * S],
    [L.rMiter * 0.72, L.yCollar + 0.028 * S],
    [0, L.yCollar + 0.028 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bishop_collar_disc', collarGeo, matSecondary)));
  collarGeo.dispose();

  const collarRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCollar * 0.90, L.yCollar - 0.002 * S],
    [L.rCollar + 0.007 * S, L.yCollar + 0.003 * S],
    [L.rCollar + 0.007 * S, L.yCollar + 0.015 * S],
    [L.rCollar * 0.90, L.yCollar + 0.020 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('bishop_collar_rim', collarRimGeo, matMetal)));
  collarRimGeo.dispose();

  // 3. Sculpted Staunton Miter with real open 3D diagonal V-cleft (+Z front)
  const rM = L.rMiter;
  const mH = L.miterH;
  const miterPts = [
    [ rM * 0.56, 0],
    [ rM * 0.80, mH * 0.18],
    [ rM * 0.84, mH * 0.42],
    [ rM * 0.04, mH * 0.25],
    [ rM * 0.74, mH * 0.64],
    [ rM * 0.56, mH * 0.82],
    [ rM * 0.26, mH * 0.95],
    [ 0,         mH],
    [-rM * 0.30, mH * 0.94],
    [-rM * 0.64, mH * 0.76],
    [-rM * 0.84, mH * 0.48],
    [-rM * 0.80, mH * 0.20],
    [-rM * 0.56, 0]
  ];
  const miterGeo = makeBeveledExtrude(miterPts, rM * 1.06, rM * 0.13, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    cornerSegments: 2,
    bevelDepth: rM * 0.38,
    bevelSegments: 4,
    smoothBevel: true,
    bevelHighlight: 0.10
  });
  const miterMesh = markNamedPart(makeMesh('bishop_miter_head', miterGeo, matPrimary));
  miterMesh.position.set(0, L.yMiterBot - 0.006 * S, 0);
  animGroup.add(miterMesh);
  miterGeo.dispose();

  const cleftSpinePts = [
    [-rM * 0.46, L.yMiterBot + mH * 0.27, rM * 0.10],
    [0,          L.yMiterBot + mH * 0.27, rM * 0.14],
    [ rM * 0.46, L.yMiterBot + mH * 0.27, rM * 0.10]
  ];
  const cleftSpineGeo = makeTaperedTube(cleftSpinePts, 0.0055 * S, 8, 6, { profile: 'round' });
  animGroup.add(makeMesh('bishop_cleft_inlay', cleftSpineGeo, matMetal));
  cleftSpineGeo.dispose();

  // 4. Twin Rear Miter Lappets (Infulae) for rich back_34 storytelling
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lappetPts = [
      [sx * rM * 0.24, L.yMiterBot + mH * 0.16, -rM * 0.78],
      [sx * rM * 0.32, L.yCollar + 0.020 * S,   -(L.rCollar + 0.006 * S)],
      [sx * rM * 0.38, L.yCollar - 0.016 * S,   -(L.rCollar + 0.008 * S)],
      [sx * rM * 0.34, L.yWaist + 0.012 * S,    -(evalStemR(L.yWaist + 0.012 * S) + 0.014 * S)],
      [sx * rM * 0.38, L.yWaist - 0.042 * S,    -(evalStemR(L.yWaist - 0.042 * S) + 0.016 * S)]
    ];
    const lappetGeo = makeTaperedTube(lappetPts, [0.009 * S, 0.011 * S, 0.012 * S, 0.013 * S, 0.015 * S], 12, 6, {
      profile: 'strap', aspect: 0.36
    });
    animGroup.add(markNamedPart(makeMesh(`bishop_lappet_${side}`, lappetGeo, matSecondary)));
    lappetGeo.dispose();
  }

  // 5. Crown Finial Collar, Orb & Core Pivot Gem
  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yMiterTop - 0.008 * S],
    [L.rFinial * 1.08, L.yMiterTop - 0.008 * S],
    [L.rFinial * 1.18, L.yMiterTop + 0.006 * S],
    [L.rFinial * 0.86, L.yMiterTop + 0.016 * S],
    [0, L.yMiterTop + 0.016 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('bishop_finial_collar', finialCollarGeo, matMetal)));
  finialCollarGeo.dispose();

  const finialOrbGeo = makeLatheProfile([
    [0, L.yFinialCenter - L.rFinial],
    [L.rFinial * 0.72, L.yFinialCenter - L.rFinial * 0.70],
    [L.rFinial, L.yFinialCenter],
    [L.rFinial * 0.78, L.yFinialCenter + L.rFinial * 0.68],
    [0, L.yFinialCenter + L.rFinial]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('bishop_finial_orb', finialOrbGeo, matPrimary)));
  finialOrbGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yFinialCenter + L.rFinial * 0.85, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFinial * 0.56, 0)));
  const finialGem = markNamedPart(makeMesh('bishop_finial_gem', finialGemGeo, matGem, false));
  finialGem.position.set(0, L.rFinial * 0.24, 0);
  corePivot.add(finialGem);
  finialGemGeo.dispose();

  // 6. Front & Rear Pedestal Heraldic Plaques + Canvas Emblem Decal
  const plaqueW = L.rBase * 0.44;
  const plaqueH = L.bodyH * 0.11;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.004 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('bishop_front_plaque', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.feltH + L.bodyH * 0.115, L.rBase * 0.86);
  animGroup.add(frontPlaque);

  const backPlaque = markNamedPart(makeMesh('bishop_back_plaque', plaqueGeo, matMetal));
  backPlaque.position.set(0, L.feltH + L.bodyH * 0.115, -L.rBase * 0.86);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const backGem = makeMesh('bishop_back_crest_gem', backGemGeo, matGem, false);
  backGem.position.set(0, L.feltH + L.bodyH * 0.115, -(L.rBase * 0.86 + 0.011 * S));
  animGroup.add(backGem);
  backGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bishop_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.44;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = Math.max(4, w * 0.035);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.metal;
    ctx2d.fillRect(cx - w * 0.045, cy - h * 0.25, w * 0.09, h * 0.50);
    ctx2d.fillRect(cx - w * 0.20, cy - h * 0.075, w * 0.40, h * 0.09);
    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - h * 0.03, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });

  const decalDiam = Math.min(plaqueW, plaqueH) * 0.84;
  mountSurfaceDecal('bishop_front_emblem', frontPlaque, matCrestDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Structure Knob: Ornate Collar Filigree, Column Ribs & Plinth Studs
  if (hasOrnateCollar) {
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const c = Math.cos(ang);
      const sn = Math.sin(ang);
      const cStud = makeMesh(`bishop_collar_stud_${i + 1}`, studGeo, matMetal);
      cStud.position.set(c * (L.rCollar + 0.004 * S), L.yCollar + 0.009 * S, sn * (L.rCollar + 0.004 * S));
      animGroup.add(cStud);

      const bStud = makeMesh(`bishop_base_rivet_${i + 1}`, studGeo, matMetal);
      bStud.position.set(c * (L.rBase * 0.915), L.feltH + L.bodyH * 0.110, sn * (L.rBase * 0.915));
      animGroup.add(bStud);
    }
    studGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const c = Math.cos(ang);
      const sn = Math.sin(ang);
      const ribPts = [];
      for (let k = 0; k <= 6; k++) {
        const y = L.yBaseTop + 0.010 * S + (k / 6) * (L.yCollar - L.yBaseTop - 0.022 * S);
        const r = evalStemR(y) + 0.003 * S;
        ribPts.push([c * r, y, sn * r]);
      }
      const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 10, 6, { profile: 'd_trim' });
      animGroup.add(makeMesh(`bishop_stem_rib_${i + 1}`, ribGeo, matMetal));
      ribGeo.dispose();
    }

    const glowRingGeo = makeLatheProfile([
      [L.rCollar * 0.74, L.yCollar - 0.012 * S],
      [L.rCollar * 0.90, L.yCollar - 0.008 * S],
      [L.rCollar * 0.90, L.yCollar - 0.002 * S],
      [L.rCollar * 0.74, L.yCollar - 0.002 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('bishop_collar_glow_ring', glowRingGeo, matGem, false)));
    glowRingGeo.dispose();

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const sashPts = [
        [sx * rM * 0.90, L.yMiterBot + mH * 0.12, -rM * 0.12],
        [sx * rM * 0.92, L.yMiterBot + mH * 0.44, -rM * 0.14],
        [sx * rM * 0.66, L.yMiterBot + mH * 0.78, -rM * 0.08],
        [sx * rM * 0.24, L.yMiterTop - 0.004 * S, 0]
      ];
      const sashGeo = makeTaperedTube(sashPts, 0.005 * S, 10, 6, { profile: 'strap' });
      animGroup.add(makeMesh(`bishop_miter_band_${side}`, sashGeo, matMetal));
      sashGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.bodyH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, {
    name: 'col_chess_bishop_main',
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