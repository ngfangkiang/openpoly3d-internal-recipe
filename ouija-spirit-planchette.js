// Asset: ouija_spirit_planchette | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Victorian heart-teardrop Ouija spirit planchette with magnifying bezel, tripod brass-felt feet, arcane reticle core & engraved decals.
export const meta = {
  id: 'ouija_spirit_planchette',
  name: 'Ouija Spirit Planchette',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'mystery_relic', 'customizable_colorway'],
  sceneTags: ['ouija', 'planchette', 'occult', 'mystery', 'detective', 'seance', 'victorian', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor centered on the planchette viewing lens',
    lens_fx: 'Top center of the glass viewing bezel for spectral mist or spirit glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_walnut',
      options: ['victorian_walnut', 'midnight_ebony', 'ivory_seance']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasArcaneFittings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpiritRing: {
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
      label: 'Victorian Seance Planchette',
      values: { colorway: 'victorian_walnut', accentColor: '', bodyLength: 0.44, hasArcaneFittings: true, hasSpiritRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Parlour Pointer',
      values: { colorway: 'ivory_seance', accentColor: '', bodyLength: 0.34, hasArcaneFittings: false, hasSpiritRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Medium Planchette',
      values: { colorway: 'midnight_ebony', accentColor: '', bodyLength: 0.56, hasArcaneFittings: true, hasSpiritRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spectral Seance Glow',
      values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', bodyLength: 0.46, hasArcaneFittings: true, hasSpiritRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Ivory Oracle',
      values: { colorway: 'ivory_seance', accentColor: '#FF3B6B', bodyLength: 0.48, hasArcaneFittings: false, hasSpiritRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'victorian_spirit_board',
    'brass_seance_candlestick',
    'antique_magnifying_loupe',
    'velvet_tarot_deck_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_walnut', 'midnight_ebony', 'ivory_seance'], 'victorian_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.34, 0.56, 0.44);
  const hasArcaneFittings = options.hasArcaneFittings !== undefined ? Boolean(options.hasArcaneFittings) : true;
  const hasSpiritRing = options.hasSpiritRing !== undefined ? Boolean(options.hasSpiritRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasArcaneFittings, hasSpiritRing, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    victorian_walnut: {
      wood: '#7A4928', trimWood: '#522E18', brass: '#D4A24C', darkMetal: '#3E4550',
      felt: '#5B1F2B', spirit: '#00E5FF', ink: '#E8C574'
    },
    midnight_ebony: {
      wood: '#2F2C38', trimWood: '#1F1D26', brass: '#C79B4B', darkMetal: '#48505E',
      felt: '#321E4A', spirit: '#A371F7', ink: '#DFB868'
    },
    ivory_seance: {
      wood: '#E8DCC4', trimWood: '#C9B48E', brass: '#CFA049', darkMetal: '#4A433B',
      felt: '#2D524A', spirit: '#FF9E2C', ink: '#7A5428'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_walnut;
  const spiritHex = resolveHex(accentColor, pal.spirit);

  const bLen = bodyLength * S;
  const bW = bLen * 0.78;
  const bodyThick = 0.036 * S;
  const footH = 0.048 * S;
  const deckY = footH + bodyThick;
  const zLens = -0.06 * bLen;
  const rLens = 0.135 * bLen;
  const rBezelOuter = rLens * 1.24;
  const rFoot = 0.022 * S;
  const zBboxCenter = 0.02 * bLen;

  const L = strictLayout({
    S, bLen, bW, bodyThick, footH, deckY, zLens, rLens, rBezelOuter, rFoot, zBboxCenter,
    hasArcaneFittings, hasSpiritRing
  });

  const matWood = makeMat('mat_planchette_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_planchette_trim_wood', 'secondary_trim', {
    color: pal.trimWood, roughness: 0.56, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_planchette_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_planchette_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matFelt = makeMat('mat_planchette_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_planchette_glass', 'glass_clear', {
    color: '#D9F4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matSpirit = makeMat('mat_planchette_spirit', 'emissive_core', {
    color: spiritHex, roughness: 0.14, metalness: 0.12,
    emissive: spiritHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: spiritHex, dayEmissiveIntensity: 0.22,
    nightEmissive: spiritHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_walnut;
    const gHex = rHex(applied.accentColor, p.spirit);
    if (matByName.mat_planchette_wood) matByName.mat_planchette_wood.color.set(p.wood);
    if (matByName.mat_planchette_trim_wood) matByName.mat_planchette_trim_wood.color.set(p.trimWood);
    if (matByName.mat_planchette_brass) matByName.mat_planchette_brass.color.set(p.brass);
    if (matByName.mat_planchette_dark_metal) matByName.mat_planchette_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_planchette_felt) matByName.mat_planchette_felt.color.set(p.felt);
    if (matByName.mat_planchette_spirit) {
      matByName.mat_planchette_spirit.color.set(gHex);
      setDayEmissive(matByName.mat_planchette_spirit, gHex, 0.22);
      setNightEmissive(matByName.mat_planchette_spirit, gHex, 1.45);
    }
  });

  const outlineNorm = [
    [0.00,  0.52],
    [0.10,  0.37],
    [0.27,  0.17],
    [0.45, -0.05],
    [0.50, -0.23],
    [0.44, -0.39],
    [0.30, -0.48],
    [0.14, -0.46],
    [0.00, -0.35],
    [-0.14, -0.46],
    [-0.30, -0.48],
    [-0.44, -0.39],
    [-0.50, -0.23],
    [-0.45, -0.05],
    [-0.27,  0.17],
    [-0.10,  0.37]
  ];
  const outerPts = outlineNorm.slice().reverse().map(([nx, nz]) => [nx * L.bW, nz * L.bLen]);
  const holePts = [];
  const holeSeg = 20;
  for (let i = 0; i < holeSeg; i++) {
    const a = -(i / holeSeg) * Math.PI * 2;
    holePts.push([Math.cos(a) * L.rLens, L.zLens + Math.sin(a) * L.rLens]);
  }

  const bodyGeo = makeBeveledExtrude(outerPts, L.bodyThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [holePts]
  });
  bodyGeo.rotateX(Math.PI * 0.5);
  const bodyMesh = markNamedPart(makeMesh('planchette_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.footH + L.bodyThick * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLens * 0.96, L.footH - 0.004 * S],
    [L.rBezelOuter * 0.96, L.footH - 0.004 * S],
    [L.rBezelOuter, L.footH + 0.006 * S],
    [L.rBezelOuter, L.deckY + 0.012 * S],
    [L.rLens * 1.15, L.deckY + 0.022 * S],
    [L.rLens * 0.98, L.deckY + 0.018 * S],
    [L.rLens * 0.94, L.deckY + 0.004 * S],
    [L.rLens * 0.94, L.footH + 0.004 * S],
    [L.rLens * 0.96, L.footH - 0.004 * S]
  ], 24));
  const bezelMesh = markNamedPart(makeMesh('planchette_lens_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, 0, L.zLens);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const lensMidY = L.footH + L.bodyThick * 0.54;
  const lensGeo = makeLatheProfile([
    [0, lensMidY - 0.008 * S],
    [L.rLens * 0.65, lensMidY - 0.006 * S],
    [L.rLens * 0.97, lensMidY - 0.002 * S],
    [L.rLens * 0.97, lensMidY + 0.004 * S],
    [L.rLens * 0.65, lensMidY + 0.010 * S],
    [0, lensMidY + 0.013 * S]
  ], 20);
  const lensMesh = markNamedPart(makeMesh('planchette_glass_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, 0, L.zLens);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rStudPos = L.rLens * 1.13;
    const stud = makeMesh(`planchette_bezel_stud_${i + 1}`, studGeo, matDarkMetal);
    stud.position.set(Math.cos(a) * rStudPos, L.deckY + 0.019 * S, L.zLens + Math.sin(a) * rStudPos);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.008 * S], [0.010 * S, -0.008 * S], [0, 0.026 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  sightGeo.rotateX(Math.PI * 0.5);
  const sightMesh = markNamedPart(makeMesh('planchette_lens_pointer', sightGeo, matBrass));
  sightMesh.position.set(0, L.deckY + 0.016 * S, L.zLens + L.rBezelOuter + 0.004 * S);
  animGroup.add(sightMesh);
  sightGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, lensMidY, L.zLens], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  if (L.hasSpiritRing) {
    const rRing = L.rLens * 0.86;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0042 * S, 8, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMesh = markNamedPart(makeMesh('planchette_spirit_ring', ringGeo, matSpirit, false));
    corePivot.add(ringMesh);
    ringGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5;
      const pip = makeMesh(`planchette_rune_pip_${i + 1}`, pipGeo, matSpirit, false);
      pip.position.set(Math.cos(a) * rRing, 0.002 * S, Math.sin(a) * rRing);
      corePivot.add(pip);
    }
    pipGeo.dispose();
  }

  const footStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008 * S],
    [L.rFoot * 0.72, 0.008 * S],
    [L.rFoot * 0.84, L.footH * 0.34],
    [L.rFoot * 0.52, L.footH * 0.62],
    [L.rFoot * 0.96, L.footH * 0.92],
    [L.rFoot * 0.76, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], 14));
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.05, 0],
    [L.rFoot * 1.05, 0.009 * S],
    [L.rFoot * 0.85, 0.011 * S],
    [0, 0.011 * S]
  ], 14);
  const footCoords = [
    ['front', 0, 0.32 * L.bLen],
    ['rear_l', 0.25 * L.bW, -0.32 * L.bLen],
    ['rear_r', -0.25 * L.bW, -0.32 * L.bLen]
  ];
  for (const [fTag, fx, fz] of footCoords) {
    const stem = markNamedPart(makeMesh(`planchette_foot_stem_${fTag}`, footStemGeo, matBrass));
    stem.position.set(fx, 0, fz);
    animGroup.add(stem);

    const pad = makeMesh(`planchette_foot_pad_${fTag}`, footPadGeo, matFelt);
    pad.position.set(fx, 0, fz);
    animGroup.add(pad);
  }
  footStemGeo.dispose();
  footPadGeo.dispose();

  const underMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH - 0.007 * S],
    [0.042 * S, L.footH - 0.007 * S],
    [0.048 * S, L.footH - 0.002 * S],
    [0.048 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14));
  const underMed = makeMesh('planchette_under_medallion', underMedGeo, matDarkMetal);
  underMed.position.set(0, 0, 0.16 * L.bLen);
  animGroup.add(underMed);
  underMedGeo.dispose();

  const noseCapPts = [
    [0.00, 0.056 * S],
    [-0.036 * S, -0.022 * S],
    [-0.018 * S, -0.036 * S],
    [0.018 * S, -0.036 * S],
    [0.036 * S, -0.022 * S]
  ];
  const noseCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(noseCapPts, L.bodyThick + 0.012 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  noseCapGeo.rotateX(Math.PI * 0.5);
  const noseCap = markNamedPart(makeMesh('planchette_nose_cap', noseCapGeo, matBrass));
  noseCap.position.set(0, L.footH + L.bodyThick * 0.5, 0.47 * L.bLen);
  animGroup.add(noseCap);
  noseCapGeo.dispose();

  const needleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.008 * S, 0.018 * S],
    [0.0025 * S, 0.046 * S],
    [0, 0.050 * S]
  ], 10));
  needleGeo.rotateX(Math.PI * 0.5);
  const needleMesh = markNamedPart(makeMesh('planchette_pointer_needle', needleGeo, matDarkMetal));
  needleMesh.position.set(0, L.footH + L.bodyThick * 0.5, 0.51 * L.bLen);
  animGroup.add(needleMesh);
  needleGeo.dispose();

  const noseGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const noseGem = markNamedPart(makeMesh('planchette_nose_gem', noseGemGeo, matSpirit, false));
  noseGem.position.set(0, L.deckY + 0.011 * S, 0.465 * L.bLen);
  noseGem.scale.set(1.0, 0.65, 1.3);
  animGroup.add(noseGem);
  noseGemGeo.dispose();

  if (L.hasArcaneFittings) {
    const railPts = outlineNorm.map(([nx, nz]) => [nx * L.bW * 0.84, L.deckY + 0.003 * S, nz * L.bLen * 0.84]);
    const railGeo = makeTaperedTube(railPts, 0.0045 * S, 36, 6, { closed: true, profile: 'd_trim' });
    const railMesh = markNamedPart(makeMesh('planchette_inlay_rail', railGeo, matBrass));
    animGroup.add(railMesh);
    railGeo.dispose();

    const gripGeo = makeRoundedBox(0.024 * S, L.bodyThick * 0.72, 0.105 * S, 0.008 * S, 2, 2.35);
    const scrollStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const grip = markNamedPart(makeMesh(`planchette_grip_${sideTag}`, gripGeo, matTrimWood));
      grip.position.set(sx * (L.bW * 0.47), L.footH + L.bodyThick * 0.5, -0.11 * L.bLen);
      grip.rotation.y = sx * 0.24;
      animGroup.add(grip);

      const scrollPts = [
        [sx * L.bW * 0.41, L.deckY + 0.004 * S, -0.02 * L.bLen],
        [sx * L.bW * 0.48, L.deckY + 0.011 * S, -0.11 * L.bLen],
        [sx * L.bW * 0.45, L.deckY + 0.005 * S, -0.22 * L.bLen]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.005 * S, 0.0075 * S, 0.005 * S], 12, 6, { profile: 'strap' });
      const scrollMesh = makeMesh(`planchette_grip_scroll_${sideTag}`, scrollGeo, matBrass);
      animGroup.add(scrollMesh);
      scrollGeo.dispose();

      const lStud = makeMesh(`planchette_lobe_stud_${sideTag}`, scrollStudGeo, matBrass);
      lStud.position.set(sx * L.bW * 0.36, L.deckY + 0.005 * S, -0.41 * L.bLen);
      animGroup.add(lStud);
    }
    gripGeo.dispose();
    scrollStudGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, -0.014 * S], [-0.026 * S, 0.022 * S], [0, 0.012 * S], [0.026 * S, 0.022 * S], [0.044 * S, -0.014 * S], [0, -0.026 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    crestGeo.rotateX(Math.PI * 0.5);
    const crestMesh = markNamedPart(makeMesh('planchette_rear_crest', crestGeo, matBrass));
    crestMesh.position.set(0, L.deckY + 0.006 * S, -0.34 * L.bLen);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const rearGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const rearGem = makeMesh('planchette_rear_gem', rearGemGeo, matSpirit, false);
    rearGem.position.set(0, L.deckY + 0.016 * S, -0.34 * L.bLen);
    rearGem.scale.set(1.1, 0.65, 1.1);
    animGroup.add(rearGem);
    rearGemGeo.dispose();
  }

  const matSunDecal = makeCanvasDecal('mat_planchette_sun_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * h * 0.41);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.18, cy);
    ctx2d.quadraticCurveTo(cx, cy - h * 0.16, cx + w * 0.18, cy);
    ctx2d.quadraticCurveTo(cx, cy + h * 0.16, cx - w * 0.18, cy);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

  const sunDiam = 0.125 * L.bLen;
  mountSurfaceDecal('planchette_front_sun_decal', bodyMesh, matSunDecal, [sunDiam, sunDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -(0.23 * L.bLen - L.zBboxCenter)],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matMoonDecal = makeCanvasDecal('mat_planchette_moon_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    ctx2d.arc(cx - w * 0.04, cy, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.beginPath();
    ctx2d.arc(cx + w * 0.08, cy - h * 0.04, w * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.globalCompositeOperation = 'source-over';
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.35 });

  const moonDiam = 0.105 * L.bLen;
  for (const [mTag, sx] of [['l', 1], ['r', -1]]) {
    mountSurfaceDecal(`planchette_lobe_moon_${mTag}_decal`, bodyMesh, matMoonDecal, [moonDiam, moonDiam], {
      face: '+y',
      shape: 'circle',
      offsetUV: [sx * 0.23 * L.bW, -(-0.29 * L.bLen - L.zBboxCenter)],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.bodyThick * 0.5, L.zLens], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('lens_fx', animGroup, [0, L.deckY + 0.022 * S, L.zLens], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_planchette_body',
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