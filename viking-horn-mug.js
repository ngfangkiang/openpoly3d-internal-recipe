// Asset: viking_horn_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Curved Nordic Drinking Horn Mug
// Features: Fluted ox-horn loft, hammered metal bands, rune medallion decal, frothy mead crown & leather-wrapped handle

export const meta = {
  id: 'viking_horn_mug',
  name: 'Viking Horn Mug',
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
  affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'horn', 'mug', 'mead', 'tavern', 'drink', 'food', 'pickup', 'vinyl_chibi'],
  region: ['nordic'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip and pickup anchor for holding or placing the Viking horn mug',
    foam_top: 'Top surface of the mead crown for steam VFX or tabletop garnish'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mead_hall',
      options: ['mead_hall', 'frost_jarl', 'ember_berserker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasFoamCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRuneBands: {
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
      label: 'Jarl Mead Horn Mug',
      values: { colorway: 'mead_hall', accentColor: '', hornHeight: 0.38, hasFoamCrown: true, hasRuneBands: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Plain Camp Horn Cup',
      values: { colorway: 'mead_hall', accentColor: '', hornHeight: 0.30, hasFoamCrown: false, hasRuneBands: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Feast Tankard',
      values: { colorway: 'frost_jarl', accentColor: '', hornHeight: 0.48, hasFoamCrown: true, hasRuneBands: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Runic Hearth Brew',
      values: { colorway: 'ember_berserker', accentColor: '#FF9E2C', hornHeight: 0.40, hasFoamCrown: true, hasRuneBands: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unfrosted Horn',
      values: { colorway: 'frost_jarl', accentColor: '#00E5FF', hornHeight: 0.44, hasFoamCrown: false, hasRuneBands: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'nordic_mead_keg',
    'roasted_boar_platter',
    'carved_oak_trencher',
    'viking_iron_goblet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mead_hall', 'frost_jarl', 'ember_berserker'], 'mead_hall');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornHeight = clamp(options.hornHeight, 0.30, 0.48, 0.38);
  const hasFoamCrown = options.hasFoamCrown !== undefined ? Boolean(options.hasFoamCrown) : true;
  const hasRuneBands = options.hasRuneBands !== undefined ? Boolean(options.hasRuneBands) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornHeight, hasFoamCrown, hasRuneBands, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    mead_hall: {
      horn: '#D9C29C',
      hornInner: '#5E442A',
      trim: '#D4A24C',
      iron: '#3A414A',
      leather: '#5A3A22',
      mead: '#D9821E',
      foam: '#FFF6E5',
      rune: '#FF9E2C'
    },
    frost_jarl: {
      horn: '#D7DCE2',
      hornInner: '#47515E',
      trim: '#B8C4D0',
      iron: '#353E4A',
      leather: '#3E4856',
      mead: '#4DA8DA',
      foam: '#EEF5FB',
      rune: '#00E5FF'
    },
    ember_berserker: {
      horn: '#7A5B44',
      hornInner: '#3A281E',
      trim: '#C97B3A',
      iron: '#2E323A',
      leather: '#4A261B',
      mead: '#B8332A',
      foam: '#F7E3D0',
      rune: '#FF5722'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mead_hall;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const footH = 0.038 * S;
  const hornH = hornHeight * S;
  const rBase = 0.068 * S;
  const rRim = 0.106 * S;
  const rFoot = rBase * 1.32;
  const bellyBulge = 0.014 * S;
  const curveAmp = 0.032 * S;
  const tipShiftX = 0.018 * S;
  const curveZ = 0.014 * S;
  const wallThick = 0.013 * S;
  const rMedallion = 0.036 * S;
  const rHandle = 0.016 * S;

  const L = strictLayout({
    S, footH, hornH, rBase, rRim, rFoot, bellyBulge,
    curveAmp, tipShiftX, curveZ, wallThick, rMedallion, rHandle
  });

  const weatheringPreset = roleProfile.weatheringPreset || 'subtle';

  const matHorn = makeMat('mat_horn_body', 'organic_skin', {
    color: pal.horn,
    roughness: 0.44,
    metalness: 0.03,
    microKind: 'horn_bone',
    aoMode: 'warm',
    weathering: weatheringPreset
  });
  const matHornInner = makeMat('mat_horn_inner', 'wood_natural', {
    color: pal.hornInner,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'horn_bone'
  });
  const matTrim = makeMat('mat_mug_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.27,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: weatheringPreset
  });
  const matIron = makeMat('mat_mug_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: weatheringPreset
  });
  const matLeather = makeMat('mat_mug_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matMead = makeMat('mat_mug_mead', 'primary_surface', {
    color: pal.mead,
    roughness: 0.14,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matFoam = makeMat('mat_mug_foam', 'secondary_trim', {
    color: pal.foam,
    roughness: 0.84,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matRune = makeMat('mat_mug_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_mug_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad + 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.52);
    ctx2d.lineTo(cx, cy + rad * 0.52);
    ctx2d.moveTo(cx, cy - rad * 0.08);
    ctx2d.lineTo(cx - rad * 0.34, cy - rad * 0.40);
    ctx2d.moveTo(cx, cy - rad * 0.08);
    ctx2d.lineTo(cx + rad * 0.34, cy - rad * 0.40);
    ctx2d.moveTo(cx - rad * 0.22, cy + rad * 0.22);
    ctx2d.lineTo(cx, cy + rad * 0.42);
    ctx2d.lineTo(cx + rad * 0.22, cy + rad * 0.22);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.26,
    metalness: 0.42,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mead_hall;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.horn);
    if (matByName.mat_horn_inner) matByName.mat_horn_inner.color.set(p.hornInner);
    if (matByName.mat_mug_trim) matByName.mat_mug_trim.color.set(p.trim);
    if (matByName.mat_mug_iron) matByName.mat_mug_iron.color.set(p.iron);
    if (matByName.mat_mug_leather) matByName.mat_mug_leather.color.set(p.leather);
    if (matByName.mat_mug_mead) matByName.mat_mug_mead.color.set(p.mead);
    if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
    if (matByName.mat_mug_rune) {
      matByName.mat_mug_rune.color.set(gHex);
      setDayEmissive(matByName.mat_mug_rune, gHex, 0.20);
      setNightEmissive(matByName.mat_mug_rune, gHex, 1.45);
    }
    if (matByName.mat_mug_rune_decal) {
      setDayEmissive(matByName.mat_mug_rune_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_mug_rune_decal, gHex, 1.15);
    }
  });

  const evalHornSpine = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const y = L.footH * 0.72 + t * L.hornH;
    const x = -L.curveAmp * Math.sin(t * Math.PI * 0.88) + L.tipShiftX * Math.pow(t, 1.55);
    const z = -L.curveZ * Math.sin(t * Math.PI);
    return [x, y, z];
  };

  const evalHornRadius = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rBase + (L.rRim - L.rBase) * Math.pow(t, 0.76) + L.bellyBulge * Math.sin(t * Math.PI);
  };

  const makeFlutedHornProfile = (segs, fluteAmp) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const flute = 1.0 + fluteAmp * Math.cos(a * 6);
      pts.push([Math.cos(a) * flute, Math.sin(a) * flute * 0.94]);
    }
    return pts;
  };

  const makeRingBandLoft = (uStart, uEnd, extraR, flareTop, segs) => {
    const steps = 4;
    const path = [];
    const stations = [];
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const u = uStart + (uEnd - uStart) * frac;
      const bulge = Math.sin(frac * Math.PI) * 0.003 * S + frac * flareTop;
      const rad = evalHornRadius(u) + extraR + bulge;
      path.push(evalHornSpine(u));
      stations.push({ t: frac, profile: 'circle', scaleX: rad, scaleY: rad * 0.94 });
    }
    return makeLoftSurface(path, stations, {
      tubularSeg: 6,
      radialSeg: segs,
      normalHint: [1, 0, 0],
      binormalHint: [0, 0, 1],
      smoothCapNormals: false
    });
  };

  // 1. Flared forged-iron tabletop foot base
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.34],
    [L.rFoot * 0.88, L.footH * 0.68],
    [L.rBase * 1.08, L.footH * 1.12],
    [0, L.footH * 1.12]
  ], 18));
  const footMesh = markNamedPart(makeMesh('mug_base_foot', footGeo, matIron));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Sculpted curved ox-horn vessel body
  const hornPath = [];
  const hornStations = [];
  const hornProfile = makeFlutedHornProfile(18, 0.022);
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    const rad = evalHornRadius(u);
    hornPath.push(evalHornSpine(u));
    hornStations.push({ t: u, profile: hornProfile, scaleX: rad, scaleY: rad });
  }
  const hornGeo = makeLoftSurface(hornPath, hornStations, {
    tubularSeg: 14,
    radialSeg: 18,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const hornMesh = markNamedPart(makeMesh('mug_horn_body', hornGeo, matHorn));
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // 3. Recessed dark inner cavity liner & opaque glossy mead surface
  const topSpine = evalHornSpine(1.0);
  const meadU = 0.90;
  const meadSpine = evalHornSpine(meadU);
  const rTopInner = Math.max(0.03 * S, evalHornRadius(1.0) - L.wallThick);
  const rMead = Math.max(0.03 * S, evalHornRadius(meadU) - L.wallThick * 0.92);

  const innerWallGeo = makeLatheProfile([
    [rMead * 0.94, 0],
    [rTopInner, (topSpine[1] - meadSpine[1]) + 0.008 * S],
    [rTopInner + 0.008 * S, (topSpine[1] - meadSpine[1]) + 0.008 * S],
    [rMead * 0.96, 0]
  ], 18, [1.0, 1.0, 0.94]);
  const innerWall = markNamedPart(makeMesh('mug_inner_cavity', innerWallGeo, matHornInner));
  innerWall.position.set(topSpine[0], meadSpine[1], topSpine[2]);
  animGroup.add(innerWall);
  innerWallGeo.dispose();

  const meadGeo = makeLatheProfile([
    [0, 0],
    [rMead * 0.98, 0],
    [rMead * 0.98, 0.014 * S],
    [rMead * 0.65, 0.018 * S],
    [0, 0.016 * S]
  ], 18, [1.0, 1.0, 0.94]);
  const meadMesh = markNamedPart(makeMesh('mug_mead_liquid', meadGeo, matMead));
  meadMesh.position.set(meadSpine[0], meadSpine[1] + 0.004 * S, meadSpine[2]);
  animGroup.add(meadMesh);
  meadGeo.dispose();

  // 4. Hammered metal lip rim band & base collar
  const rimBandGeo = bakeConvexEdgeHighlight(makeRingBandLoft(0.89, 1.01, 0.009 * S, 0.005 * S, 18));
  const rimBand = markNamedPart(makeMesh('mug_rim_band', rimBandGeo, matTrim));
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeRingBandLoft(0.01, 0.14, 0.009 * S, -0.002 * S, 16));
  const baseCollar = markNamedPart(makeMesh('mug_base_collar', baseCollarGeo, matTrim));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // Rivets around rim and base collar
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const rimMidU = 0.95;
  const rimMidPt = evalHornSpine(rimMidU);
  const rRimRiv = evalHornRadius(rimMidU) + 0.011 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const riv = makeMesh(`mug_rim_rivet_${i + 1}`, rivetGeo, matIron);
    riv.position.set(
      rimMidPt[0] + Math.cos(a) * rRimRiv,
      rimMidPt[1],
      rimMidPt[2] + Math.sin(a) * rRimRiv * 0.94
    );
    animGroup.add(riv);
  }

  const baseMidU = 0.075;
  const baseMidPt = evalHornSpine(baseMidU);
  const rBaseRiv = evalHornRadius(baseMidU) + 0.010 * S;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const riv = makeMesh(`mug_base_rivet_${i + 1}`, rivetGeo, matIron);
    riv.position.set(
      baseMidPt[0] + Math.cos(a) * rBaseRiv,
      baseMidPt[1],
      baseMidPt[2] + Math.sin(a) * rBaseRiv * 0.94
    );
    animGroup.add(riv);
  }

  // 5. Forged iron & leather-wrapped ergonomic side handle (+X side)
  const hTopU = 0.78;
  const hBotU = 0.22;
  const hTopPt = evalHornSpine(hTopU);
  const hBotPt = evalHornSpine(hBotU);
  const rHTop = evalHornRadius(hTopU);
  const rHBot = evalHornRadius(hBotU);
  const handleOutX = Math.max(hTopPt[0] + rHTop, hBotPt[0] + rHBot) + 0.088 * S;

  const handlePts = [
    [hTopPt[0] + rHTop - 0.016 * S, hTopPt[1], hTopPt[2]],
    [hTopPt[0] + rHTop + 0.044 * S, hTopPt[1] + 0.012 * S, hTopPt[2]],
    [handleOutX, hTopPt[1] - L.hornH * 0.14, (hTopPt[2] + hBotPt[2]) * 0.5],
    [handleOutX - 0.006 * S, hBotPt[1] + L.hornH * 0.14, (hTopPt[2] + hBotPt[2]) * 0.5],
    [hBotPt[0] + rHBot + 0.042 * S, hBotPt[1] - 0.006 * S, hBotPt[2]],
    [hBotPt[0] + rHBot - 0.016 * S, hBotPt[1], hBotPt[2]]
  ];
  const handleGeo = makeTaperedTube(handlePts, [
    L.rHandle * 0.95, L.rHandle * 1.05, L.rHandle * 1.12, L.rHandle * 1.08, L.rHandle * 0.98, L.rHandle * 0.92
  ], 18, 10, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('mug_handle_arc', handleGeo, matIron));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const mountBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const mountTop = makeMesh('mug_handle_mount_top', mountBracketGeo, matTrim);
  mountTop.position.set(hTopPt[0] + rHTop + 0.002 * S, hTopPt[1], hTopPt[2]);
  animGroup.add(mountTop);

  const mountBot = makeMesh('mug_handle_mount_bot', mountBracketGeo, matTrim);
  mountBot.position.set(hBotPt[0] + rHBot + 0.002 * S, hBotPt[1], hBotPt[2]);
  animGroup.add(mountBot);
  mountBracketGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.032 * S, 0.009 * S, 2, 2.4));
  const thumbRest = makeMesh('mug_handle_thumb_scroll', thumbRestGeo, matTrim);
  thumbRest.position.set(hTopPt[0] + rHTop + 0.048 * S, hTopPt[1] + 0.024 * S, hTopPt[2]);
  thumbRest.rotation.z = -0.32;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const wrapRingGeo = new THREE.TorusGeometry(L.rHandle * 1.18, 0.0065 * S, 8, 14);
  const wrapMidY = (hTopPt[1] + hBotPt[1]) * 0.5;
  const wrapZ = (hTopPt[2] + hBotPt[2]) * 0.5;
  for (let i = 0; i < 3; i++) {
    const dy = (i - 1) * 0.028 * S;
    const wrap = makeMesh(`mug_handle_wrap_${i + 1}`, wrapRingGeo, matLeather);
    wrap.position.set(handleOutX - 0.003 * S, wrapMidY + dy, wrapZ);
    wrap.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.08;
    wrap.scale.set(1.0, 1.32, 1.0);
    animGroup.add(wrap);
  }
  wrapRingGeo.dispose();

  // Back (-Z) forged clasp & belt-hook ring for 4-view detail
  const backU = 0.50;
  const backPt = evalHornSpine(backU);
  const rBackZ = evalHornRadius(backU) * 0.94;
  const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.056 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const backClasp = makeMesh('mug_back_clasp', backClaspGeo, matIron);
  backClasp.position.set(backPt[0], backPt[1], backPt[2] - rBackZ - 0.006 * S);
  animGroup.add(backClasp);
  backClaspGeo.dispose();

  const backRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 14);
  const backRing = makeMesh('mug_back_ring', backRingGeo, matTrim);
  backRing.position.set(backPt[0], backPt[1] - 0.026 * S, backPt[2] - rBackZ - 0.018 * S);
  backRing.rotation.x = 0.25;
  animGroup.add(backRing);
  backRingGeo.dispose();

  // 6. Optional mid-body rune band, front Norse medallion decal & glowing rune gems
  if (hasRuneBands) {
    const midBandGeo = bakeConvexEdgeHighlight(makeRingBandLoft(0.45, 0.56, 0.010 * S, 0.0, 18));
    const midBand = markNamedPart(makeMesh('mug_mid_band', midBandGeo, matTrim));
    animGroup.add(midBand);
    midBandGeo.dispose();

    const midPt = evalHornSpine(0.505);
    const rMidX = evalHornRadius(0.505) + 0.011 * S;
    const rMidZ = rMidX * 0.94;

    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rMedallion, 0],
      [L.rMedallion * 1.05, 0.010 * S],
      [L.rMedallion * 0.88, 0.018 * S],
      [0, 0.018 * S]
    ], 18));
    const medallion = markNamedPart(makeMesh('mug_front_medallion', medallionGeo, matIron));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(midPt[0], midPt[1], midPt[2] + rMidZ - 0.004 * S);
    animGroup.add(medallion);
    medallionGeo.dispose();

    mountSurfaceDecal('mug_rune_decal', medallion, matRuneDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0042 * S,
      parent: animGroup
    });

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (const [gi, ang] of [[1, Math.PI * 0.24], [2, Math.PI * 0.76], [3, -Math.PI * 0.24], [4, -Math.PI * 0.76]]) {
      const gem = makeMesh(`mug_rune_gem_${gi}`, gemGeo, matRune, false);
      gem.position.set(
        midPt[0] + Math.cos(ang) * (rMidX + 0.004 * S),
        midPt[1],
        midPt[2] + Math.sin(ang) * (rMidZ + 0.004 * S)
      );
      gem.rotation.set(0.4 * gi, ang, 0.25);
      animGroup.add(gem);
    }
    gemGeo.dispose();

    for (const [ri, ang] of [[1, Math.PI * 0.10], [2, Math.PI * 0.90], [3, -Math.PI * 0.10], [4, -Math.PI * 0.90]]) {
      const riv = makeMesh(`mug_mid_rivet_${ri}`, rivetGeo, matIron);
      riv.position.set(
        midPt[0] + Math.cos(ang) * (rMidX + 0.003 * S),
        midPt[1],
        midPt[2] + Math.sin(ang) * (rMidZ + 0.003 * S)
      );
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 7. Optional overflowing frothy mead foam crown & drips
  if (hasFoamCrown) {
    const foamBasePt = evalHornSpine(0.98);
    const rFoam = evalHornRadius(1.0) * 0.92;

    const foamCrownGeo = makeSmoothBlob(rFoam, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.8, scaleX: 1.04, scaleY: 0.46, scaleZ: 0.96, seed: 11
    });
    const foamCrown = markNamedPart(makeMesh('mug_foam_crown', foamCrownGeo, matFoam));
    foamCrown.position.set(foamBasePt[0], foamBasePt[1] + 0.016 * S, foamBasePt[2]);
    animGroup.add(foamCrown);
    foamCrownGeo.dispose();

    const puffSpecs = [
      [1, 0.042, 0.032, 0.034, 0.044, 17],
      [2, -0.046, 0.028, 0.028, 0.046, 23],
      [3, -0.022, 0.040, -0.040, 0.042, 31],
      [4, 0.038, 0.026, -0.036, 0.038, 41],
      [5, 0.002, 0.048, 0.008, 0.048, 53]
    ];
    for (const [pi, px, py, pz, pr, pSeed] of puffSpecs) {
      const puffGeo = makeSmoothBlob(pr * S, {
        wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.08, scaleY: 0.82, scaleZ: 1.0, seed: pSeed
      });
      const puff = makeMesh(`mug_foam_puff_${pi}`, puffGeo, matFoam);
      puff.position.set(foamBasePt[0] + px * S, foamBasePt[1] + py * S, foamBasePt[2] + pz * S);
      puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(puff);
      puffGeo.dispose();
    }

    // Two smooth foam drips cascading outside the rim band
    for (const [di, dAng, dLen] of [[1, Math.PI * 0.64, 0.16], [2, Math.PI * 0.38, 0.11]]) {
      const dripPts = [];
      const dripRads = [];
      for (let k = 0; k <= 5; k++) {
        const frac = k / 5;
        const u = Math.max(0.52, 0.99 - frac * dLen);
        const sp = evalHornSpine(u);
        const radOut = evalHornRadius(u) + (u >= 0.88 ? 0.017 * S : 0.011 * S);
        dripPts.push([
          sp[0] + Math.cos(dAng) * radOut,
          sp[1] + (k === 0 ? 0.018 * S : 0),
          sp[2] + Math.sin(dAng) * radOut * 0.94
        ]);
        dripRads.push((0.016 - frac * 0.005 + (k === 5 ? 0.004 : 0)) * S);
      }
      const dripGeo = makeTaperedTube(dripPts, dripRads, 10, 8, { profile: 'round', capEnds: true });
      animGroup.add(makeMesh(`mug_foam_drip_${di}`, dripGeo, matFoam));
      dripGeo.dispose();
    }

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [[1, -0.028, 0.072, 0.024, 1.0], [2, 0.032, 0.064, -0.014, 0.78]]) {
      const bub = makeMesh(`mug_foam_bubble_${bi}`, bubbleGeo, matFoam);
      bub.position.set(foamBasePt[0] + bx * S, foamBasePt[1] + by * S, foamBasePt[2] + bz * S);
      bub.scale.setScalar(bs);
      animGroup.add(bub);
    }
    bubbleGeo.dispose();
  }

  // Sockets & Analytical Collider
  const centerPt = evalHornSpine(0.48);
  addSocket('pickup_center', animGroup, [centerPt[0], centerPt[1], centerPt[2]], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('foam_top', animGroup, [
    topSpine[0],
    topSpine[1] + (hasFoamCrown ? 0.056 * S : 0.008 * S),
    topSpine[2]
  ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_viking_horn_mug',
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