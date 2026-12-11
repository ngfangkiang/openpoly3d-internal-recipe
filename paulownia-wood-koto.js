// Asset: paulownia_wood_koto | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional 13-string Japanese paulownia wood (kiri) koto with arched soundboard,
// movable ivory kotoji bridges, silk strings, brocade trim, optional concert trestle stand & music rest.

export const meta = {
  id: 'paulownia_wood_koto',
  name: 'Paulownia Wood Koto',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['koto', 'music', 'instrument', 'japan', 'paulownia', 'wood', 'stage', 'zither', 'traditional'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.74 },
  socketDescriptions: {
    tabletop_center: 'Center deck above the koto soundboard for small props or performance accessories',
    top_stack: 'Dragon-head brocade end surface for resting a plectrum box or tuning key'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_kiri',
      options: ['natural_kiri', 'roasted_yakigiri', 'imperial_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kotoLength: {
      type: 'number',
      group: 'proportion',
      default: 1.78,
      min: 1.45,
      max: 1.95,
      step: 0.05
    },
    hasConcertStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMusicRest: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Kiri Concert Koto',
      values: { colorway: 'natural_kiri', accentColor: '', kotoLength: 1.78, hasConcertStand: true, hasMusicRest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tatami Floor Koto',
      values: { colorway: 'roasted_yakigiri', accentColor: '', kotoLength: 1.45, hasConcertStand: false, hasMusicRest: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Imperial Grand Concert Koto',
      values: { colorway: 'imperial_lacquer', accentColor: '', kotoLength: 1.95, hasConcertStand: true, hasMusicRest: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Recital Koto',
      values: { colorway: 'imperial_lacquer', accentColor: '#FF9E2C', kotoLength: 1.85, hasConcertStand: true, hasMusicRest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Tatami Recital Set',
      values: { colorway: 'natural_kiri', accentColor: '#C93B4B', kotoLength: 1.65, hasConcertStand: false, hasMusicRest: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lacquered_shamisen_stand',
    'taiko_concert_drum',
    'bamboo_shakuhachi_rack',
    'folding_gold_byobu_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_kiri', 'roasted_yakigiri', 'imperial_lacquer'], 'natural_kiri');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kotoLength = clamp(options.kotoLength, 1.45, 1.95, 1.78);
  const hasConcertStand = options.hasConcertStand !== undefined ? Boolean(options.hasConcertStand) : true;
  const hasMusicRest = options.hasMusicRest !== undefined ? Boolean(options.hasMusicRest) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, kotoLength, hasConcertStand, hasMusicRest, nightMode, scale: S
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
    natural_kiri: {
      wood: '#C2935B',
      woodDark: '#8A5C32',
      lacquer: '#2D211B',
      brocade: '#A82832',
      ivory: '#F5EDE0',
      silk: '#EFE5CE',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    roasted_yakigiri: {
      wood: '#7E5230',
      woodDark: '#52331C',
      lacquer: '#221E24',
      brocade: '#28446E',
      ivory: '#EAE0C8',
      silk: '#E5DAC0',
      brass: '#C89844',
      glow: '#FFE08A'
    },
    imperial_lacquer: {
      wood: '#B87D3E',
      woodDark: '#6B3F1D',
      lacquer: '#1F1B22',
      brocade: '#C6382B',
      ivory: '#FAF4E8',
      silk: '#F4EBD6',
      brass: '#E6B84C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_kiri;
  const brocadeHex = resolveHex(accentColor, pal.brocade);
  const glowHex = resolveHex(accentColor, pal.glow);

  const kotoLen = kotoLength * S;
  const halfLen = kotoLen * 0.5;
  const bodyW = 0.265 * S;
  const halfW = bodyW * 0.5;
  const bodyArchH = 0.068 * S;
  const longArchLift = 0.018 * S;
  const baseBodyY = hasConcertStand ? 0.65 * S : 0.145 * S;
  const standSpanX = halfLen * 0.64;
  const nutHeadX = halfLen - 0.145 * S;
  const nutTailX = -halfLen + 0.145 * S;
  const deckTopCenterY = baseBodyY + longArchLift + bodyArchH;
  const deckTopEndY = baseBodyY + bodyArchH * 0.92;

  const L = strictLayout({
    S,
    kotoLen,
    halfLen,
    bodyW,
    halfW,
    bodyArchH,
    longArchLift,
    baseBodyY,
    standSpanX,
    nutHeadX,
    nutTailX,
    deckTopCenterY,
    deckTopEndY,
    hasConcertStand,
    hasMusicRest,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_koto_paulownia', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_koto_stand_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.02
  });
  const matLacquer = makeMat('mat_koto_lacquer', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.32, metalness: 0.06, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
  });
  const matBrocade = makeMat('mat_koto_brocade', 'cloth_accent', {
    color: brocadeHex, roughness: 0.84, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_koto_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.38, metalness: 0.02, microKind: 'horn_bone'
  });
  const matSilk = makeMat('mat_koto_silk', 'secondary_trim', {
    color: pal.silk, roughness: 0.62, metalness: 0.04
  });
  const matBrass = makeMat('mat_koto_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_koto_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_kiri;
    const bHex = rHex(applied.accentColor, p.brocade);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_koto_paulownia) matByName.mat_koto_paulownia.color.set(p.wood);
    if (matByName.mat_koto_stand_wood) matByName.mat_koto_stand_wood.color.set(p.woodDark);
    if (matByName.mat_koto_lacquer) matByName.mat_koto_lacquer.color.set(p.lacquer);
    if (matByName.mat_koto_brocade) matByName.mat_koto_brocade.color.set(bHex);
    if (matByName.mat_koto_ivory) matByName.mat_koto_ivory.color.set(p.ivory);
    if (matByName.mat_koto_silk) matByName.mat_koto_silk.color.set(p.silk);
    if (matByName.mat_koto_brass) matByName.mat_koto_brass.color.set(p.brass);
    if (matByName.mat_koto_glow) {
      matByName.mat_koto_glow.color.set(gHex);
      setDayEmissive(matByName.mat_koto_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_koto_glow, gHex, 1.45);
    }
  });

  const evalArchY = (xVal) => {
    const u = Math.max(-1, Math.min(1, xVal / L.halfLen));
    return L.baseBodyY + L.longArchLift * (1 - u * u);
  };
  const evalDeckTopY = (xVal, zVal) => {
    const u = Math.max(-1, Math.min(1, xVal / L.halfLen));
    const widthScale = 0.94 + 0.06 * (1 - u * u) + 0.03 * u;
    const localHalfW = L.halfW * widthScale;
    const zn = Math.max(-0.96, Math.min(0.96, zVal / localHalfW));
    const crossArch = Math.sqrt(Math.max(0.08, 1 - zn * zn * 0.72));
    return evalArchY(xVal) + L.bodyArchH * (0.94 + 0.06 * (1 - u * u)) * crossArch;
  };

  // --- Primary: Arched Paulownia Wood Soundboard (Kō) ---
  const bodyStations = [
    { t: 0.00, x: -L.halfLen, wScale: 0.91, hScale: 0.90 },
    { t: 0.25, x: -L.halfLen * 0.5, wScale: 0.98, hScale: 0.98 },
    { t: 0.50, x: 0, wScale: 1.00, hScale: 1.00 },
    { t: 0.75, x: L.halfLen * 0.5, wScale: 1.01, hScale: 0.99 },
    { t: 1.00, x: L.halfLen, wScale: 0.96, hScale: 0.93 }
  ];
  const loftPath = bodyStations.map((st) => [st.x, evalArchY(st.x) + L.bodyArchH * 0.24, 0]);
  const loftSpecs = bodyStations.map((st) => ({
    t: st.t,
    profile: 'd_trim',
    scaleX: L.bodyArchH * 0.76 * st.hScale,
    scaleY: L.halfW * st.wScale
  }));
  const bodyGeo = makeLoftSurface(loftPath, loftSpecs, {
    tubularSeg: 24,
    radialSeg: 14,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: false
  });
  const soundboardMesh = markNamedPart(makeMesh('koto_soundboard', bodyGeo, matWood));
  animGroup.add(soundboardMesh);
  bodyGeo.dispose();

  // Underside uraita backplate + twin acoustic sound holes (onketu)
  const underPlateGeo = makeRoundedBox(L.kotoLen * 0.92, 0.018 * S, L.bodyW * 0.84, 0.006 * S, 2, L.smoothness);
  const underPlate = markNamedPart(makeMesh('koto_uraita_base', underPlateGeo, matWoodDark));
  underPlate.position.set(0, L.baseBodyY + 0.006 * S, 0);
  animGroup.add(underPlate);
  underPlateGeo.dispose();

  const soundHoleGeo = makeRecessedPanel(0.14 * S, 0.016 * S, 0.095 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-y' });
  for (const [tag, hx] of [['head', L.halfLen * 0.52], ['tail', -L.halfLen * 0.52]]) {
    const hole = makeMesh(`koto_sound_hole_${tag}`, soundHoleGeo, matLacquer);
    hole.position.set(hx, evalArchY(hx) - 0.002 * S, 0);
    animGroup.add(hole);
  }
  soundHoleGeo.dispose();

  // Side lacquer binding rails (isobe trim)
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const railPts = [
      [-L.halfLen + 0.04 * S, evalArchY(-L.halfLen) + 0.018 * S, sz * (L.halfW * 0.91)],
      [-L.halfLen * 0.5, evalArchY(-L.halfLen * 0.5) + 0.020 * S, sz * (L.halfW * 0.97)],
      [0, evalArchY(0) + 0.022 * S, sz * (L.halfW * 0.99)],
      [L.halfLen * 0.5, evalArchY(L.halfLen * 0.5) + 0.020 * S, sz * (L.halfW * 0.99)],
      [L.halfLen - 0.04 * S, evalArchY(L.halfLen) + 0.018 * S, sz * (L.halfW * 0.95)]
    ];
    const railGeo = makeTaperedTube(railPts, 0.008 * S, 16, 6, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 0, sz] });
    const rail = makeMesh(`koto_side_trim_${sideTag}`, railGeo, matLacquer);
    animGroup.add(rail);
    railGeo.dispose();
  }

  // --- Secondary: Dragon Head (Ryūtō +X) & Dragon Tail (Ryūbi -X) Caps, Brocade & Nuts ---
  const capHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyArchH * 0.96, L.bodyW * 0.98, 0.014 * S, 2, L.smoothness));
  const capHead = markNamedPart(makeMesh('koto_ryuto_head_cap', capHeadGeo, matLacquer));
  capHead.position.set(L.halfLen - 0.018 * S, evalArchY(L.halfLen) + L.bodyArchH * 0.44, 0);
  animGroup.add(capHead);
  capHeadGeo.dispose();

  const capTailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.bodyArchH * 0.90, L.bodyW * 0.92, 0.014 * S, 2, L.smoothness));
  const capTail = markNamedPart(makeMesh('koto_ryubi_tail_cap', capTailGeo, matLacquer));
  capTail.position.set(-L.halfLen + 0.016 * S, evalArchY(-L.halfLen) + L.bodyArchH * 0.42, 0);
  animGroup.add(capTail);
  capTailGeo.dispose();

  // Brocade end wraps (kuchi-mae & o-gire) + Canvas brocade decal
  const matBrocadeDecal = makeCanvasDecal('mat_koto_brocade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = brocadeHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#F6D888';
    ctx2d.lineWidth = 2;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 6; col++) {
        const cx = (col + (row % 2) * 0.5) * (w / 5);
        const cy = (row + 0.5) * (h / 4);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, Math.PI, 0);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 7, Math.PI, 0);
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.12 });

  const brocadeHeadGeo = makeRoundedBox(0.095 * S, L.bodyArchH * 0.98, L.bodyW * 0.97, 0.012 * S, 2, L.smoothness);
  const brocadeHead = markNamedPart(makeMesh('koto_head_brocade', brocadeHeadGeo, matBrocade));
  brocadeHead.position.set(L.halfLen - 0.088 * S, evalArchY(L.halfLen - 0.088 * S) + L.bodyArchH * 0.48, 0);
  animGroup.add(brocadeHead);
  brocadeHeadGeo.dispose();

  mountSurfaceDecal('koto_head_brocade_pattern', brocadeHead, matBrocadeDecal, [0.082 * S, L.bodyW * 0.84], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const brocadeTailGeo = makeRoundedBox(0.085 * S, L.bodyArchH * 0.92, L.bodyW * 0.91, 0.012 * S, 2, L.smoothness);
  const brocadeTail = markNamedPart(makeMesh('koto_tail_brocade', brocadeTailGeo, matBrocade));
  brocadeTail.position.set(-L.halfLen + 0.082 * S, evalArchY(-L.halfLen + 0.082 * S) + L.bodyArchH * 0.45, 0);
  animGroup.add(brocadeTail);
  brocadeTailGeo.dispose();

  mountSurfaceDecal('koto_tail_brocade_pattern', brocadeTail, matBrocadeDecal, [0.072 * S, L.bodyW * 0.78], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Brass corner clasps on brocade borders
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyArchH * 0.82, 0.018 * S, 0.004 * S, 1, 2.6));
  for (const [endTag, ex, wFac] of [['head', L.halfLen - 0.045 * S, 0.97], ['tail', -L.halfLen + 0.042 * S, 0.91]]) {
    for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
      const clasp = makeMesh(`koto_brass_clasp_${endTag}_${sTag}`, ferruleGeo, matBrass);
      clasp.position.set(ex, evalArchY(ex) + L.bodyArchH * 0.44, sz * (L.halfW * wFac));
      animGroup.add(clasp);
    }
  }
  ferruleGeo.dispose();

  // Transverse Ivory Nuts: Dragon Horn (Ryūkaku +X) & Cloud Horn (Unkaku -X)
  const nutHeadY = evalDeckTopY(L.nutHeadX, 0) + 0.006 * S;
  const nutTailY = evalDeckTopY(L.nutTailX, 0) + 0.005 * S;
  const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, L.bodyW * 0.88, 0.006 * S, 2, 2.5));
  const ryukakuMesh = markNamedPart(makeMesh('koto_ryukaku_head_nut', nutGeo, matIvory));
  ryukakuMesh.position.set(L.nutHeadX, nutHeadY, 0);
  const unkakuMesh = markNamedPart(makeMesh('koto_unkaku_tail_nut', nutGeo, matIvory));
  unkakuMesh.position.set(L.nutTailX, nutTailY, 0);
  animGroup.add(ryukakuMesh, unkakuMesh);
  nutGeo.dispose();

  // Asymmetric Silk Tail Cord & Tassels (Kuchio) at -X end
  const tailY = evalArchY(-L.halfLen) + L.bodyArchH * 0.36;
  const cordPts = [
    [-L.halfLen + 0.01 * S, tailY, 0.032 * S],
    [-L.halfLen - 0.045 * S, tailY - 0.025 * S, 0.048 * S],
    [-L.halfLen - 0.065 * S, tailY - 0.085 * S, 0.022 * S],
    [-L.halfLen - 0.052 * S, tailY - 0.145 * S, 0.012 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.007 * S, 12, 6, { capEnds: true });
  const tailCord = markNamedPart(makeMesh('koto_tail_silk_cord', cordGeo, matBrocade));
  animGroup.add(tailCord);
  cordGeo.dispose();

  const rTassel = 0.014 * S;
  const tasselGeo = makeLatheProfile([
    [0, 0], [rTassel, 0.008 * S], [rTassel * 0.82, 0.045 * S], [rTassel * 0.42, 0.065 * S], [0, 0.072 * S]
  ], 10);
  const tasselCapGeo = makeLatheProfile([
    [0, 0], [rTassel * 0.55, 0.006 * S], [rTassel * 0.48, 0.018 * S], [0, 0.020 * S]
  ], 10);
  const tassel = makeMesh('koto_tail_tassel', tasselGeo, matBrocade);
  tassel.position.set(-L.halfLen - 0.052 * S, tailY - 0.215 * S, 0.012 * S);
  const tasselCap = makeMesh('koto_tail_tassel_cap', tasselCapGeo, matBrass);
  tasselCap.position.set(-L.halfLen - 0.052 * S, tailY - 0.155 * S, 0.012 * S);
  animGroup.add(tassel, tasselCap);
  tasselGeo.dispose();
  tasselCapGeo.dispose();

  // --- Tertiary: 13 Movable Ivory Bridges (Kotoji) & 13 Tensioned Silk Strings ---
  const bridgeH = 0.054 * S;
  const bridgeProfile = [
    [-0.022 * S, 0], [-0.012 * S, 0], [-0.006 * S, 0.020 * S],
    [0.006 * S, 0.020 * S], [0.012 * S, 0], [0.022 * S, 0],
    [0.015 * S, 0.036 * S], [0.006 * S, bridgeH], [-0.006 * S, bridgeH],
    [-0.015 * S, 0.036 * S]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgeProfile, 0.010 * S, 0.0022 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));

  const stringCount = 13;
  const stringSpanZ = L.bodyW * 0.74;
  const rString = 0.0018 * S;
  const headNutTopY = nutHeadY + 0.010 * S;
  const tailNutTopY = nutTailY + 0.010 * S;

  for (let i = 0; i < stringCount; i++) {
    const frac = i / (stringCount - 1);
    const sz = -stringSpanZ * 0.5 + frac * stringSpanZ;
    // Classic Hirajōshi diagonal tuning progression across the 13 strings
    const diagCurve = -0.26 + frac * 0.48 + Math.sin(frac * Math.PI * 2) * 0.035;
    const bx = diagCurve * L.kotoLen;
    const deckY = evalDeckTopY(bx, sz);

    const bridge = makeMesh(`koto_ji_bridge_${i + 1}`, bridgeGeo, matIvory);
    bridge.position.set(bx, deckY - 0.003 * S, sz);
    animGroup.add(bridge);

    const apexY = deckY + bridgeH - 0.002 * S;
    makeStrutBetween(`koto_string_${i + 1}_tail`, [L.nutTailX, tailNutTopY, sz], [bx, apexY, sz], rString, matSilk, {
      parent: animGroup, radialSeg: 6, embed: 0.004 * S, shadow: false
    });
    makeStrutBetween(`koto_string_${i + 1}_head`, [bx, apexY, sz], [L.nutHeadX, headNutTopY, sz], rString, matSilk, {
      parent: animGroup, radialSeg: 6, embed: 0.004 * S, shadow: false
    });
  }
  bridgeGeo.dispose();

  // --- Structure Knob 1: Concert Stage Trestle Stand vs Traditional Tatami Floor Rests ---
  if (L.hasConcertStand) {
    const cradleY = L.baseBodyY + 0.002 * S;
    const footSpreadZ = 0.21 * S;
    const topSpreadZ = L.halfW * 0.88;
    const rPost = 0.022 * S;
    const shelfY = 0.22 * S;

    const footPadGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 1, 2.6);
    const yokeGeo = makeRoundedBox(0.062 * S, 0.032 * S, L.bodyW * 1.06, 0.010 * S, 2, L.smoothness);
    const padGeo = makeRoundedBox(0.056 * S, 0.014 * S, L.bodyW * 0.94, 0.005 * S, 1, 2.5);

    for (const [endTag, sx] of [['head', L.standSpanX], ['tail', -L.standSpanX]]) {
      const standY = evalArchY(sx);
      const yoke = markNamedPart(makeMesh(`koto_stand_yoke_${endTag}`, yokeGeo, matWoodDark));
      yoke.position.set(sx, standY - 0.008 * S, 0);
      const pad = makeMesh(`koto_stand_pad_${endTag}`, padGeo, matBrocade);
      pad.position.set(sx, standY + 0.006 * S, 0);
      animGroup.add(yoke, pad);

      for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
        makeStrutBetween(
          `koto_stand_leg_${endTag}_${zTag}`,
          [sx, 0.014 * S, sz * footSpreadZ],
          [sx, standY - 0.006 * S, sz * topSpreadZ],
          [rPost * 1.08, rPost * 0.92],
          matWoodDark,
          { parent: animGroup, radialSeg: 8, embed: 0.014 * S }
        );
        const foot = makeMesh(`koto_stand_foot_${endTag}_${zTag}`, footPadGeo, matLacquer);
        foot.position.set(sx, 0.012 * S, sz * footSpreadZ);
        animGroup.add(foot);
      }

      // Crossbar between front & back trestle legs
      makeStrutBetween(
        `koto_stand_cross_${endTag}`,
        [sx, shelfY, -footSpreadZ * 0.72],
        [sx, shelfY, footSpreadZ * 0.72],
        0.016 * S,
        matWoodDark,
        { parent: animGroup, radialSeg: 8, embed: 0.014 * S }
      );
    }
    footPadGeo.dispose();
    yokeGeo.dispose();
    padGeo.dispose();

    // Longitudinal lower stretcher rail connecting left & right trestles
    makeStrutBetween(
      'koto_stand_stretcher_center',
      [-L.standSpanX, shelfY, 0],
      [L.standSpanX, shelfY, 0],
      0.018 * S,
      matWoodDark,
      { parent: animGroup, radialSeg: 8, embed: 0.018 * S }
    );

    // Lower accessory shelf + lacquered tsume-bako (plectrum box)
    const shelfGeo = makeRoundedBox(0.36 * S, 0.022 * S, 0.20 * S, 0.007 * S, 2, L.smoothness);
    const shelfMesh = markNamedPart(makeMesh('koto_accessory_shelf', shelfGeo, matWoodDark));
    shelfMesh.position.set(0, shelfY + 0.012 * S, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const tsumeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.095 * S, 0.008 * S, 2, L.smoothness));
    const tsumeBox = markNamedPart(makeMesh('koto_tsume_plectrum_box', tsumeBoxGeo, matLacquer));
    tsumeBox.position.set(-0.05 * S, shelfY + 0.044 * S, 0.01 * S);
    tsumeBox.rotation.y = 0.06;
    const tsumeClasp = makeMesh('koto_tsume_box_clasp', makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
    tsumeClasp.position.set(-0.05 * S, shelfY + 0.048 * S, 0.058 * S);
    animGroup.add(tsumeBox, tsumeClasp);
    tsumeBoxGeo.dispose();

    // 3 Ivory koto plectra (tsume) resting neatly on the accessory shelf
    const pickGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.030 * S, 0.003 * S, 1, 2.4);
    for (let pi = 0; pi < 3; pi++) {
      const pickMesh = makeMesh(`koto_tsume_pick_${pi + 1}`, pickGeo, matIvory);
      pickMesh.position.set((0.065 + pi * 0.032) * S, shelfY + 0.026 * S, (pi - 1) * 0.012 * S);
      pickMesh.rotation.y = -0.18 + pi * 0.14;
      animGroup.add(pickMesh);
    }
    pickGeo.dispose();
  } else {
    // Traditional low tatami floor rests: neko-ashi (cat-paw feet at head) + tori-i cradle (at tail)
    const pawGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.036 * S, 0.025 * S], [0.024 * S, 0.075 * S],
      [0.034 * S, L.baseBodyY - 0.008 * S], [0, L.baseBodyY - 0.008 * S]
    ], 10);
    const headRestX = L.halfLen * 0.68;
    const headCrossGeo = makeRoundedBox(0.058 * S, 0.026 * S, L.bodyW * 1.02, 0.009 * S, 2, L.smoothness);
    const headCross = markNamedPart(makeMesh('koto_neko_ashi_bar', headCrossGeo, matWoodDark));
    headCross.position.set(headRestX, evalArchY(headRestX) - 0.008 * S, 0);
    animGroup.add(headCross);
    headCrossGeo.dispose();

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const paw = markNamedPart(makeMesh(`koto_neko_ashi_foot_${zTag}`, pawGeo, matLacquer));
      paw.position.set(headRestX, 0, sz * (L.halfW * 0.78));
      animGroup.add(paw);
    }
    pawGeo.dispose();

    const tailRestX = -L.halfLen * 0.68;
    const toriiBaseGeo = makeRoundedBox(0.064 * S, 0.024 * S, L.bodyW * 1.08, 0.008 * S, 2, L.smoothness);
    const toriiBase = markNamedPart(makeMesh('koto_torii_floor_base', toriiBaseGeo, matWoodDark));
    toriiBase.position.set(tailRestX, 0.012 * S, 0);
    const toriiTop = makeMesh('koto_torii_cradle_top', makeRoundedBox(0.054 * S, 0.024 * S, L.bodyW * 1.02, 0.008 * S, 2, L.smoothness), matBrocade);
    toriiTop.position.set(tailRestX, evalArchY(tailRestX) - 0.006 * S, 0);
    animGroup.add(toriiBase, toriiTop);
    toriiBaseGeo.dispose();

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      makeStrutBetween(
        `koto_torii_post_${zTag}`,
        [tailRestX, 0.018 * S, sz * (L.halfW * 0.74)],
        [tailRestX, evalArchY(tailRestX) - 0.004 * S, sz * (L.halfW * 0.74)],
        0.016 * S,
        matWoodDark,
        { parent: animGroup, radialSeg: 8, embed: 0.010 * S }
      );
    }
  }

  // --- Structure Knob 2: Traditional Wooden Kendai Sheet-Music Stand + Stage Clip Lamp ---
  if (L.hasMusicRest) {
    const mx = L.halfLen * 0.16;
    const mz = -0.35 * S;
    const restBaseH = L.hasConcertStand ? 0.94 * S : 0.48 * S;

    const standFootGeo = makeRoundedBox(0.28 * S, 0.024 * S, 0.24 * S, 0.008 * S, 2, L.smoothness);
    const standFoot = markNamedPart(makeMesh('koto_music_stand_base', standFootGeo, matLacquer));
    standFoot.position.set(mx, 0.012 * S, mz);
    animGroup.add(standFoot);
    standFootGeo.dispose();

    const postGeo = makeLatheProfile([
      [0, 0.012 * S], [0.024 * S, 0.012 * S], [0.018 * S, 0.08 * S],
      [0.014 * S, restBaseH], [0, restBaseH]
    ], 10);
    const postMesh = makeMesh('koto_music_stand_post', postGeo, matWoodDark);
    postMesh.position.set(mx, 0, mz);
    animGroup.add(postMesh);
    postGeo.dispose();

    // Tilted wooden bookplate facing +Z player
    const deskW = 0.38 * S;
    const deskH = 0.26 * S;
    const deskTilt = -0.36;
    const plateGeo = makeRoundedBox(deskW, deskH, 0.018 * S, 0.006 * S, 2, L.smoothness);
    const plateMesh = markNamedPart(makeMesh('koto_music_stand_plate', plateGeo, matWoodDark));
    plateMesh.position.set(mx, restBaseH + 0.08 * S, mz + 0.018 * S);
    plateMesh.rotation.x = deskTilt;
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const ledgeGeo = makeRoundedBox(deskW + 0.016 * S, 0.016 * S, 0.042 * S, 0.005 * S, 1, 2.5);
    const ledgeMesh = makeMesh('koto_music_stand_ledge', ledgeGeo, matLacquer);
    ledgeMesh.position.set(mx, restBaseH + 0.08 * S - Math.cos(deskTilt) * (deskH * 0.48), mz + 0.018 * S - Math.sin(deskTilt) * (deskH * 0.48) + 0.018 * S);
    ledgeMesh.rotation.x = deskTilt;
    animGroup.add(ledgeMesh);
    ledgeGeo.dispose();

    // 512px Traditional Japanese Koto Score Decal (Sōkyoku Vertical Tablature)
    const matScoreDecal = makeCanvasDecal('mat_koto_score_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F0DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A2A1E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#B89E7E';
      ctx2d.lineWidth = 2;
      for (let c = 1; c <= 7; c++) {
        const cx = 24 + c * ((w - 48) / 8);
        ctx2d.beginPath();
        ctx2d.moveTo(cx, 24);
        ctx2d.lineTo(cx, h - 24);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2B221C';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      const cols = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '斗', '為', '巾'];
      for (let c = 0; c < 7; c++) {
        const cx = 42 + c * ((w - 84) / 6);
        for (let r = 0; r < 6; r++) {
          const sym = cols[(c * 3 + r * 2) % cols.length];
          ctx2d.fillText(sym, cx, 64 + r * 38, 36);
        }
      }
      ctx2d.fillStyle = '#C6382B';
      ctx2d.fillRect(30, h - 72, 34, 34);
      ctx2d.fillStyle = '#F7F0DF';
      ctx2d.font = 'bold 18px serif';
      ctx2d.fillText('琴', 47, h - 49, 28);
    }, { width: 512, height: 340, roughness: 0.86, metalness: 0.0 });

    mountSurfaceDecal('koto_music_score_sheet', plateMesh, matScoreDecal, [deskW * 0.84, deskH * 0.80], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Brass Gooseneck Clip Lamp on Top of Music Stand (Localized Night Emissive)
    const lampTopY = restBaseH + 0.08 * S + Math.cos(deskTilt) * (deskH * 0.48);
    const lampTopZ = mz + 0.018 * S + Math.sin(deskTilt) * (deskH * 0.48);
    const neckPts = [
      [mx, lampTopY - 0.006 * S, lampTopZ],
      [mx, lampTopY + 0.055 * S, lampTopZ - 0.008 * S],
      [mx, lampTopY + 0.082 * S, lampTopZ + 0.048 * S],
      [mx, lampTopY + 0.068 * S, lampTopZ + 0.088 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, 0.006 * S, 12, 6, { capEnds: true });
    const lampNeck = makeMesh('koto_stage_lamp_neck', neckGeo, matBrass);
    animGroup.add(lampNeck);
    neckGeo.dispose();

    const rLamp = 0.014 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, rLamp * 1.5, 0.032 * S, 0.006 * S, 2, 2.5));
    const lampHood = markNamedPart(makeMesh('koto_stage_lamp_hood', hoodGeo, matBrass));
    lampHood.position.set(mx, lampTopY + 0.066 * S, lampTopZ + 0.095 * S);
    lampHood.rotation.x = 0.35;
    const lampBulb = makeMesh('koto_stage_lamp_bulb', makeRoundedBox(0.088 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.4), matGlow, false);
    lampBulb.position.set(mx, lampTopY + 0.056 * S, lampTopZ + 0.092 * S);
    lampBulb.rotation.x = 0.35;
    animGroup.add(lampHood, lampBulb);
    hoodGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.deckTopCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.halfLen - 0.09 * S, L.deckTopEndY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(soundboardMesh, {
    name: 'col_koto_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_koto_stand_envelope',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseBodyY * 0.5, 0],
    halfExtents: [L.halfLen * 0.85, L.baseBodyY * 0.5, L.hasConcertStand ? 0.24 * S : L.halfW * 1.05],
    layer: 'prop'
  });
  if (L.hasMusicRest) {
    const restH = L.hasConcertStand ? 1.15 * S : 0.70 * S;
    addCollider({
      name: 'col_koto_music_stand',
      type: 'box',
      parentNode: animGroup,
      center: [L.halfLen * 0.16, restH * 0.5, -0.35 * S],
      halfExtents: [0.21 * S, restH * 0.5, 0.14 * S],
      layer: 'prop'
    });
  }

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