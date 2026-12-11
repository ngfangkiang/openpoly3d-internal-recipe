// Asset: metal_dinner_fork | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted forged dinner fork with S-curve handle, bolster, 3–5 tapered tines, hallmark stamp & optional cutlery rest.

export const meta = {
  id: 'metal_dinner_fork',
  name: 'Metal Dinner Fork',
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
  affordances: ['collectible_pickup', 'tableware_utensil', 'customizable_colorway'],
  sceneTags: ['fork', 'cutlery', 'utensil', 'tableware', 'dining', 'metal', 'food', 'pickup'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of balance on the fork neck for tabletop placement or pickup',
    grip: 'Handle midpoint for character hand grip or utensil animation'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'royal_brass', 'obsidian_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forkLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    tineCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOrnateRest: {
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
      label: 'Classic Brushed Dinner Fork',
      values: { colorway: 'brushed_steel', accentColor: '', forkLength: 0.42, tineCount: 4, hasOrnateRest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Tine Salad Fork',
      values: { colorway: 'brushed_steel', accentColor: '', forkLength: 0.32, tineCount: 3, hasOrnateRest: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 5-Tine Banquet Fork',
      values: { colorway: 'royal_brass', accentColor: '', forkLength: 0.54, tineCount: 5, hasOrnateRest: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Obsidian Fork',
      values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', forkLength: 0.44, tineCount: 4, hasOrnateRest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare 4-Tine Bistro Fork',
      values: { colorway: 'royal_brass', accentColor: '#C93B4B', forkLength: 0.40, tineCount: 4, hasOrnateRest: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'metal_dinner_knife',
    'metal_soup_spoon',
    'ceramic_dinner_plate',
    'folded_linen_napkin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'royal_brass', 'obsidian_iron'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forkLength = clamp(options.forkLength, 0.32, 0.56, 0.42);
  const tineCount = clampInt(options.tineCount, 3, 5, 4);
  const hasOrnateRest = options.hasOrnateRest !== undefined ? Boolean(options.hasOrnateRest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, forkLength, tineCount, hasOrnateRest, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C2CDD8', trim: '#D4A24C', gripWood: '#6E4726', restWood: '#8B5A32',
      cloth: '#EAE2D2', inlay: '#2F6FD6', stampBg: '#B0BCC8', stampInk: '#3A414A'
    },
    royal_brass: {
      metal: '#DDB35C', trim: '#B88934', gripWood: '#5A3620', restWood: '#6E3F24',
      cloth: '#F2E7D3', inlay: '#C93B4B', stampBg: '#CCA04A', stampInk: '#4A3114'
    },
    obsidian_iron: {
      metal: '#48505C', trim: '#D4A24C', gripWood: '#4A3528', restWood: '#5E4432',
      cloth: '#D8CFC2', inlay: '#FF9E2C', stampBg: '#3A414A', stampInk: '#E6B84C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const inlayHex = resolveHex(accentColor, pal.inlay);

  const S = scaleVal;
  const forkLen = forkLength * S;
  const zHandleEnd = -forkLen * 0.50;
  const zNeck = forkLen * 0.04;
  const zShoulderStart = forkLen * 0.12;
  const zShoulderEnd = forkLen * 0.24;
  const zTineTip = forkLen * 0.50;
  const handleMaxW = 0.036 * S;
  const neckW = 0.014 * S;
  const neckThick = 0.0095 * S;
  const shoulderW = (0.034 + tineCount * 0.0062) * S;
  const matH = 0.009 * S;
  const matW = shoulderW * 2.55;
  const matD = forkLen * 1.12;
  const restW = shoulderW * 1.85;
  const restNotchTopY = matH + 0.016 * S;

  const L = strictLayout({
    S, forkLen, zHandleEnd, zNeck, zShoulderStart, zShoulderEnd, zTineTip,
    handleMaxW, neckW, neckThick, shoulderW, matH, matW, matD, restW, restNotchTopY,
    tineCount, hasOrnateRest
  });

  const makeSuperOval = (segs = 12, exp = 2.4) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      pts.push([
        Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp),
        Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp)
      ]);
    }
    return pts;
  };
  const sHandleProf = makeSuperOval(12, 2.5);
  const sTineProf = makeSuperOval(10, 2.8);
  const sRestProf = makeSuperOval(12, 2.3);

  const evalForkY = (z) => {
    const u = Math.max(0, Math.min(1, (z - L.zHandleEnd) / L.forkLen));
    if (u <= 0.54) {
      const t = u / 0.54;
      return (0.0085 + Math.sin(t * Math.PI) * 0.0085 + t * 0.0025) * S;
    }
    if (u <= 0.74) {
      const t = (u - 0.54) / 0.20;
      return (0.0110 - Math.sin(t * Math.PI * 0.5) * 0.0042) * S;
    }
    const t = (u - 0.74) / 0.26;
    return (0.0068 + t * t * 0.0255) * S;
  };

  const matMetal = makeMat('mat_fork_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_fork_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGripWood = makeMat('mat_fork_grip_wood', 'wood_natural', {
    color: pal.gripWood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRestWood = makeMat('mat_rest_wood', 'wood_natural', {
    color: pal.restWood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matCloth = makeMat('mat_rest_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matInlay = makeMat('mat_fork_inlay', 'emissive_core', {
    color: inlayHex, roughness: 0.14, metalness: 0.18,
    emissive: inlayHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: inlayHex, dayEmissiveIntensity: 0.08,
    nightEmissive: inlayHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHallmark = makeCanvasDecal('mat_fork_hallmark', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stampBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stampInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.stampInk;
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18/10', w * 0.5, h * 0.52, w - 24);
  }, { width: 128, height: 64, roughness: 0.26, metalness: 0.48, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const iHex = rHex(applied.accentColor, p.inlay);
    if (matByName.mat_fork_metal) matByName.mat_fork_metal.color.set(p.metal);
    if (matByName.mat_fork_trim) matByName.mat_fork_trim.color.set(p.trim);
    if (matByName.mat_fork_grip_wood) matByName.mat_fork_grip_wood.color.set(p.gripWood);
    if (matByName.mat_rest_wood) matByName.mat_rest_wood.color.set(p.restWood);
    if (matByName.mat_rest_cloth) matByName.mat_rest_cloth.color.set(p.cloth);
    if (matByName.mat_fork_inlay) {
      matByName.mat_fork_inlay.color.set(iHex);
      setDayEmissive(matByName.mat_fork_inlay, iHex, 0.08);
      setNightEmissive(matByName.mat_fork_inlay, iHex, 1.15);
    }
  });

  const forkGroup = markNamedPart(makeGroup('fork_body_group'));
  animGroup.add(forkGroup);

  if (L.hasOrnateRest) {
    const matGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.004 * S, 1, 2.3);
    const matMesh = markNamedPart(makeMesh('rest_napkin_mat', matGeo, matCloth));
    matMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matMesh);
    matGeo.dispose();

    const stitchGeo = makeRoundedBox(L.matW - 0.018 * S, 0.0024 * S, 0.006 * S, 0.001 * S, 1, 2.2);
    for (const [si, sz] of [[1, -L.matD * 0.44], [2, L.matD * 0.44]]) {
      const stitch = makeMesh(`rest_napkin_stitch_${si}`, stitchGeo, matTrim);
      stitch.position.set(0, L.matH + 0.0005 * S, sz);
      animGroup.add(stitch);
    }
    stitchGeo.dispose();

    const restPath = [
      [-L.restW * 0.48, L.matH + 0.010 * S, L.zNeck],
      [-L.restW * 0.24, L.matH + 0.009 * S, L.zNeck],
      [0, L.matH + 0.0075 * S, L.zNeck],
      [L.restW * 0.24, L.matH + 0.009 * S, L.zNeck],
      [L.restW * 0.48, L.matH + 0.010 * S, L.zNeck]
    ];
    const restGeo = makeLoftSurface(restPath, [
      { t: 0.0, profile: sRestProf, scaleX: 0.0125 * S, scaleY: 0.012 * S },
      { t: 0.26, profile: sRestProf, scaleX: 0.0105 * S, scaleY: 0.010 * S },
      { t: 0.5, profile: sRestProf, scaleX: 0.0082 * S, scaleY: 0.0095 * S },
      { t: 0.74, profile: sRestProf, scaleX: 0.0105 * S, scaleY: 0.010 * S },
      { t: 1.0, profile: sRestProf, scaleX: 0.0125 * S, scaleY: 0.012 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    animGroup.add(markNamedPart(makeMesh('rest_wood_bar', restGeo, matRestWood)));
    restGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.026 * S, 0.025 * S, 0.004 * S, 1, 2.5));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`rest_endcap_${side}`, capGeo, matTrim);
      cap.position.set(sx * (L.restW * 0.48), L.matH + 0.0105 * S, L.zNeck);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.75, 0.0036 * S, 0.021 * S, 0.0012 * S, 1, 2.4));
    const saddle = makeMesh('rest_cradle_saddle', saddleGeo, matTrim);
    saddle.position.set(0, L.restNotchTopY - 0.0012 * S, L.zNeck);
    animGroup.add(saddle);
    saddleGeo.dispose();

    const neckBotLocalY = evalForkY(L.zNeck) - L.neckThick * 0.5;
    const tiltRad = -Math.atan2(L.restNotchTopY - L.matH - 0.004 * S, L.zNeck - L.zHandleEnd);
    forkGroup.position.set(0, L.restNotchTopY - neckBotLocalY - 0.0012 * S, 0);
    forkGroup.rotation.x = tiltRad;
  }

  // Primary: Sculpted S-curve handle loft (pommel to bolster neck)
  const handlePts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const z = L.zHandleEnd + t * (L.zNeck - L.zHandleEnd);
    handlePts.push([0, evalForkY(z), z]);
  }
  const handleGeo = makeLoftSurface(handlePts, [
    { t: 0.0, profile: sHandleProf, scaleX: L.handleMaxW * 0.28, scaleY: 0.0052 * S },
    { t: 0.10, profile: sHandleProf, scaleX: L.handleMaxW * 0.52, scaleY: 0.0072 * S },
    { t: 0.32, profile: sHandleProf, scaleX: L.handleMaxW * 0.46, scaleY: 0.0068 * S },
    { t: 0.62, profile: sHandleProf, scaleX: L.handleMaxW * 0.34, scaleY: 0.0058 * S },
    { t: 0.88, profile: sHandleProf, scaleX: L.neckW * 0.56, scaleY: L.neckThick * 0.50 },
    { t: 1.0, profile: sHandleProf, scaleX: L.neckW * 0.50, scaleY: L.neckThick * 0.48 }
  ], { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  forkGroup.add(markNamedPart(makeMesh('fork_handle_body', handleGeo, matMetal)));
  handleGeo.dispose();

  // Secondary: Top spine ridge & underside ergonomic keel
  const spinePts = [];
  const keelPts = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const z = L.zHandleEnd + (0.14 + t * 0.72) * (L.zNeck - L.zHandleEnd);
    const y = evalForkY(z);
    spinePts.push([0, y + 0.0062 * S, z]);
    keelPts.push([0, y - 0.0056 * S, z]);
  }
  const spineGeo = makeTaperedTube(spinePts, [0.0032 * S, 0.0042 * S, 0.0036 * S, 0.0028 * S, 0.0022 * S, 0.0018 * S], 12, 8, {
    profile: 'd_trim', normalHint: [0, 1, 0]
  });
  forkGroup.add(makeMesh('fork_handle_spine_rib', spineGeo, matMetal));
  spineGeo.dispose();

  const keelGeo = makeTaperedTube(keelPts, [0.0028 * S, 0.0036 * S, 0.0030 * S, 0.0024 * S, 0.0018 * S, 0.0015 * S], 10, 8, {
    profile: 'd_trim', normalHint: [0, -1, 0]
  });
  forkGroup.add(makeMesh('fork_handle_under_bevel', keelGeo, matMetal));
  keelGeo.dispose();

  // Secondary: Left & right contoured wooden grip inlays (ensures rich matte-vs-metal PBR contrast)
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const scalePts = [];
    for (let i = 0; i <= 4; i++) {
      const t = i / 4;
      const z = L.zHandleEnd + (0.18 + t * 0.56) * (L.zNeck - L.zHandleEnd);
      const halfW = (L.handleMaxW * (0.48 - t * 0.16)) * 0.68;
      scalePts.push([sx * halfW, evalForkY(z) + 0.0016 * S, z]);
    }
    const scaleGeo = makeTaperedTube(scalePts, [0.0044 * S, 0.0052 * S, 0.0048 * S, 0.0038 * S, 0.0028 * S], 12, 8, {
      profile: 'strap', normalHint: [0, 1, 0]
    });
    forkGroup.add(markNamedPart(makeMesh(`fork_grip_scale_${side}`, scaleGeo, matGripWood)));
    scaleGeo.dispose();
  }

  // Tertiary: Pommel finial cap, medallion bezel, gem inlay & 3 brass handle rivets
  const pommelZ = L.zHandleEnd + 0.012 * S;
  const pommelY = evalForkY(pommelZ);
  const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleMaxW * 0.72, 0.0135 * S, 0.020 * S, 0.005 * S, 1, 2.3));
  const pommelMesh = markNamedPart(makeMesh('fork_pommel_cap', pommelGeo, matTrim));
  pommelMesh.position.set(0, pommelY, L.zHandleEnd + 0.006 * S);
  forkGroup.add(pommelMesh);
  pommelGeo.dispose();

  const rMedallion = 0.0092 * S;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rMedallion, 0], [rMedallion * 1.05, 0.0032 * S], [rMedallion * 0.78, 0.0042 * S], [0, 0.0024 * S]
  ], 14));
  const medMesh = makeMesh('fork_pommel_medallion', medGeo, matTrim);
  medMesh.position.set(0, evalForkY(L.zHandleEnd + 0.032 * S) + 0.0058 * S, L.zHandleEnd + 0.032 * S);
  forkGroup.add(medMesh);
  medGeo.dispose();

  const rInlay = 0.0066 * S;
  const inlayGeo = makeLatheProfile([
    [0, 0], [rInlay, 0], [rInlay * 0.85, 0.0032 * S], [rInlay * 0.40, 0.0048 * S], [0, 0.0052 * S]
  ], 12);
  const inlayMesh = markNamedPart(makeMesh('fork_pommel_inlay', inlayGeo, matInlay, false));
  inlayMesh.position.set(0, evalForkY(L.zHandleEnd + 0.032 * S) + 0.0078 * S, L.zHandleEnd + 0.032 * S);
  forkGroup.add(inlayMesh);
  inlayGeo.dispose();

  const rRivet = 0.0032 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, rt] of [[1, 0.28], [2, 0.48], [3, 0.68]]) {
    const rz = L.zHandleEnd + rt * (L.zNeck - L.zHandleEnd);
    const riv = makeMesh(`fork_handle_rivet_${ri}`, rivetGeo, matTrim);
    riv.scale.set(1.0, 0.65, 1.0);
    riv.position.set(0, evalForkY(rz) + 0.0086 * S, rz);
    forkGroup.add(riv);
  }
  rivetGeo.dispose();

  // Hallmark stamp plate + decal on upper handle near bolster
  const hallZ = L.zNeck - 0.036 * S;
  const hallPlateGeo = makeRoundedBox(0.015 * S, 0.004 * S, 0.024 * S, 0.0012 * S, 1, 2.5);
  const hallPlate = makeMesh('fork_hallmark_plate', hallPlateGeo, matMetal);
  hallPlate.position.set(0, evalForkY(hallZ) + 0.0055 * S, hallZ);
  forkGroup.add(hallPlate);
  hallPlateGeo.dispose();

  mountSurfaceDecal('fork_hallmark_decal', hallPlate, matHallmark, [0.012 * S, 0.018 * S], {
    face: '+y', surfaceOffset: 0.0012 * S, parent: forkGroup
  });

  // Forged bolster collar + twin step flanges at neck transition
  const bolsterY = evalForkY(L.zNeck);
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.48, L.neckThick * 1.38, 0.016 * S, 0.004 * S, 1, 2.4));
  const bolster = markNamedPart(makeMesh('fork_bolster_collar', bolsterGeo, matTrim));
  bolster.position.set(0, bolsterY, L.zNeck);
  forkGroup.add(bolster);
  bolsterGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.26, L.neckThick * 1.18, 0.005 * S, 0.0016 * S, 1, 2.5));
  for (const [ftag, fdz] of [['b', -0.009 * S], ['f', 0.009 * S]]) {
    const fl = makeMesh(`fork_bolster_flange_${ftag}`, flangeGeo, matMetal);
    fl.position.set(0, evalForkY(L.zNeck + fdz), L.zNeck + fdz);
    forkGroup.add(fl);
  }
  flangeGeo.dispose();

  // Primary: Sculpted neck-to-shoulder flare loft
  const neckPts = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const z = L.zNeck + t * (L.zShoulderEnd - L.zNeck);
    neckPts.push([0, evalForkY(z), z]);
  }
  const neckGeo = makeLoftSurface(neckPts, [
    { t: 0.0, profile: sHandleProf, scaleX: L.neckW * 0.50, scaleY: L.neckThick * 0.48 },
    { t: 0.35, profile: sHandleProf, scaleX: L.neckW * 0.62, scaleY: L.neckThick * 0.45 },
    { t: 0.72, profile: sHandleProf, scaleX: L.shoulderW * 0.42, scaleY: 0.0046 * S },
    { t: 1.0, profile: sHandleProf, scaleX: L.shoulderW * 0.52, scaleY: 0.0044 * S }
  ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
  forkGroup.add(markNamedPart(makeMesh('fork_neck_bridge', neckGeo, matMetal)));
  neckGeo.dispose();

  // Reinforced curved shoulder arch deck
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderW * 1.04, 0.0084 * S, 0.022 * S, 0.0032 * S, 1, 2.3));
  const deckMesh = markNamedPart(makeMesh('fork_shoulder_deck', deckGeo, matMetal));
  deckMesh.position.set(0, evalForkY(L.zShoulderEnd - 0.006 * S), L.zShoulderEnd - 0.006 * S);
  forkGroup.add(deckMesh);
  deckGeo.dispose();

  // Primary: Individual sculpted tapered tines (3–5) + forged root fillets
  const tineSpanW = L.shoulderW * 0.84;
  const tinePitch = tineSpanW / Math.max(1, L.tineCount - 1);
  const tineRootHalfW = tinePitch * 0.27;
  const tineRootZ = L.zShoulderEnd - 0.010 * S;

  for (let i = 0; i < L.tineCount; i++) {
    const frac = L.tineCount > 1 ? (i / (L.tineCount - 1)) * 2 - 1 : 0;
    const isOuter = Math.abs(frac) > 0.88;
    const tx = frac * (tineSpanW * 0.5);
    const tinePts = [];
    for (let k = 0; k <= 5; k++) {
      const u = k / 5;
      const z = tineRootZ + u * (L.zTineTip - tineRootZ);
      const flareX = isOuter ? Math.sign(frac) * Math.sin(u * Math.PI) * 0.0014 * S : 0;
      tinePts.push([tx + flareX, evalForkY(z), z]);
    }
    const wMult = isOuter ? 1.15 : 1.0;
    const tineGeo = makeLoftSurface(tinePts, [
      { t: 0.0, profile: sTineProf, scaleX: tineRootHalfW * wMult, scaleY: 0.0038 * S },
      { t: 0.35, profile: sTineProf, scaleX: tineRootHalfW * 0.86 * wMult, scaleY: 0.0034 * S },
      { t: 0.72, profile: sTineProf, scaleX: tineRootHalfW * 0.62 * wMult, scaleY: 0.0026 * S },
      { t: 0.94, profile: sTineProf, scaleX: tineRootHalfW * 0.34, scaleY: 0.0018 * S },
      { t: 1.0, profile: sTineProf, scaleX: 0.0010 * S, scaleY: 0.0010 * S }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    forkGroup.add(markNamedPart(makeMesh(`fork_tine_${i + 1}`, tineGeo, matMetal)));
    tineGeo.dispose();

    if (i < L.tineCount - 1) {
      const nextFrac = ((i + 1) / (L.tineCount - 1)) * 2 - 1;
      const midX = ((frac + nextFrac) * 0.5) * (tineSpanW * 0.5);
      const filletGeo = makeRoundedBox(tinePitch * 0.52, 0.0068 * S, 0.010 * S, 0.0024 * S, 1, 2.4);
      const fillet = makeMesh(`fork_tine_root_fillet_${i + 1}`, filletGeo, matMetal);
      fillet.position.set(midX, evalForkY(L.zShoulderEnd), L.zShoulderEnd - 0.001 * S);
      forkGroup.add(fillet);
      filletGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.hasOrnateRest ? L.restNotchTopY + 0.01 * S : 0.015 * S, L.zNeck], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', forkGroup, [0, evalForkY(L.zHandleEnd * 0.45), L.zHandleEnd * 0.45], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_fork_main',
    type: 'box',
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