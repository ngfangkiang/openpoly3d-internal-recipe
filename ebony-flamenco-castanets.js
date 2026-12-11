// Asset: ebony_flamenco_castanets | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted concert-grade Andalusian ebony flamenco castanets (hembra & macho pair)
// on a velvet-lined rosewood presentation plinth with articulated clap hinges and skinned silk tassels.

export const meta = {
  id: 'ebony_flamenco_castanets',
  name: 'Ebony Flamenco Castanets',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'musical_instrument', 'articulated_clapper', 'customizable_colorway'],
  sceneTags: ['flamenco', 'castanets', 'ebony', 'music', 'percussion', 'spanish', 'artisan', 'showcase'],
  region: ['andalusia', 'spain'],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the castanet pair for product specs or price tags',
    pickup_center: 'Center grab reference between the paired ebony castanets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sevilla_ebony',
      options: ['sevilla_ebony', 'granada_rosewood', 'cordoba_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.23,
      max: 0.34,
      step: 0.01
    },
    hasSilkTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clapOpen: {
      type: 'number',
      group: 'state',
      default: 0.28,
      min: 0.0,
      max: 1.0,
      step: 0.04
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sevilla Concert Ebony',
      values: { colorway: 'sevilla_ebony', accentColor: '', shellWidth: 0.28, hasSilkTassels: true, clapOpen: 0.28, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Pair',
      values: { colorway: 'cordoba_ivory', accentColor: '', shellWidth: 0.23, hasSilkTassels: false, clapOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Granada Rosewood',
      values: { colorway: 'granada_rosewood', accentColor: '', shellWidth: 0.34, hasSilkTassels: true, clapOpen: 0.72, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Tablao Spotlight Edition',
      values: { colorway: 'sevilla_ebony', accentColor: '#FF9E2C', shellWidth: 0.29, hasSilkTassels: true, clapOpen: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Studio Pair',
      values: { colorway: 'granada_rosewood', accentColor: '#00E5FF', shellWidth: 0.31, hasSilkTassels: false, clapOpen: 0.16, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spanish_flamenco_guitar',
    'handcrafted_cajon_drum',
    'andalusian_velvet_instrument_case',
    'brass_sheet_music_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeSkinnedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sevilla_ebony', 'granada_rosewood', 'cordoba_ivory'], 'sevilla_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellWidth = clamp(options.shellWidth, 0.23, 0.34, 0.28);
  const hasSilkTassels = options.hasSilkTassels !== undefined ? Boolean(options.hasSilkTassels) : true;
  const clapOpen = clamp(options.clapOpen, 0.0, 1.0, 0.28);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellWidth, hasSilkTassels, clapOpen, nightMode, scale: S
  });

  const PALETTES = {
    sevilla_ebony:    { ebony: '#1E1B1A', inner: '#352A26', plinth: '#5C3422', velvet: '#8E1B2A', cord: '#C9283E', metal: '#D8A648', leather: '#3B261A', glow: '#FF9E2C' },
    granada_rosewood: { ebony: '#3E1F1A', inner: '#5E332A', plinth: '#4A2B1D', velvet: '#1D4D3E', cord: '#2E8B63', metal: '#E0B96A', leather: '#472B1C', glow: '#FFB84D' },
    cordoba_ivory:    { ebony: '#242326', inner: '#3D3B42', plinth: '#362D2A', velvet: '#203660', cord: '#3A66B8', metal: '#C6D0DC', leather: '#2E2B2A', glow: '#66D9FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sevilla_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.036 * S;
  const plinthW = Math.max(0.78 * S, shellWidth * 2.85 * S);
  const plinthH = 0.135 * S;
  const plinthD = 0.52 * S;
  const trayH = 0.038 * S;
  const plinthTopY = footH + plinthH + trayH;
  const shellW = shellWidth * S;
  const shellH = shellWidth * 1.28 * S;
  const shellThick = 0.044 * S;
  const standStemH = 0.165 * S;
  const standTopY = plinthTopY + standStemH;
  const pairOffsetX = Math.max(shellW * 0.68, 0.205 * S);

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, trayH, plinthTopY,
    shellW, shellH, shellThick, standStemH, standTopY, pairOffsetX,
    rFoot: 0.036 * S, rStem: 0.016 * S, rCord: 0.0105 * S, rEyelet: 0.015 * S
  });

  const matEbony = makeMat('mat_castanet_ebony', 'wood_natural', {
    color: pal.ebony, roughness: 0.25, metalness: 0.04,
    hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
  });
  const matInner = makeMat('mat_castanet_inner', 'wood_natural', {
    color: pal.inner, roughness: 0.58, metalness: 0.02
  });
  const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinth, roughness: 0.66, metalness: 0.02
  });
  const matVelvet = makeMat('mat_velvet_cloth', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_silk_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.72, metalness: 0.04, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.metal, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_pad', 'secondary_trim', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sevilla_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_castanet_ebony) matByName.mat_castanet_ebony.color.set(p.ebony);
    if (matByName.mat_castanet_inner) matByName.mat_castanet_inner.color.set(p.inner);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
    if (matByName.mat_velvet_cloth) matByName.mat_velvet_cloth.color.set(p.velvet);
    if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.cord);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.metal);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_stage_glow) {
      matByName.mat_stage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stage_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stage_glow, gHex, 1.45);
    }
  });

  // 1. Presentation Plinth, Turned Feet, Recessed Velvet Cushion & Brass Hardware
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness || 2.5);
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.014 * S, 0.020 * S, L.plinthD + 0.014 * S, 0.008 * S, 2, 2.5));
  const trimBand = makeMesh('plinth_brass_waist_band', trimBandGeo, matMetal);
  trimBand.position.set(0, L.footH + L.plinthH * 0.16, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const trayGeo = makeRecessedPanel(L.plinthW - 0.048 * S, L.trayH, L.plinthD - 0.048 * S, 0.036 * S, L.trayH * 0.65, 0.009 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('plinth_velvet_tray', trayGeo, matPlinth));
  trayMesh.position.set(0, L.footH + L.plinthH + L.trayH * 0.5 - 0.004 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const pillowGeo = makeRoundedBox(L.plinthW - 0.132 * S, 0.044 * S, L.plinthD - 0.132 * S, 0.020 * S, 3, 2.2);
  const pillowMesh = markNamedPart(makeMesh('plinth_velvet_cushion', pillowGeo, matVelvet));
  pillowMesh.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  const uplightGeo = makeRoundedBox(L.plinthW - 0.18 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const uplightStrip = makeMesh('plinth_uplight_strip', uplightGeo, matGlow, false);
  uplightStrip.position.set(0, L.plinthTopY - 0.002 * S, L.plinthD * 0.5 - 0.056 * S);
  animGroup.add(uplightStrip);
  uplightGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.85, L.footH * 0.82],
    [L.rFoot * 0.68, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.046 * S, 0.008 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.085 * S), 0, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const clasp = makeMesh(`plinth_corner_clasp_${tag}`, claspGeo, matMetal);
      clasp.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.72, sz * (L.plinthD * 0.5 - 0.012 * S));
      animGroup.add(clasp);

      const rivet = makeMesh(`plinth_clasp_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.plinthW * 0.5 + 0.011 * S), L.footH + L.plinthH * 0.72, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  claspGeo.dispose();
  rivetGeo.dispose();

  // Front Engraved Brass Nameplate + Rear Maker Medallion (Back 3/4 Polish)
  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.082 * S, 0.028 * S, 0.008 * S, 2, 2.6));
  const plaqueBezel = markNamedPart(makeMesh('plinth_front_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.008 * S, [0, 0.004 * S, 0], animGroup);

  const matFrontPlaque = makeCanvasDecal('mat_plaque_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C1410';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEVILLA · ÉBANO', w * 0.5, h * 0.44, w - 76);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('CASTAÑUELAS DE CONCIERTO', w * 0.5, h * 0.74, w - 84);
  }, {
    width: 512, height: 144, roughness: 0.28, metalness: 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('plinth_front_plaque_face', plaqueBezel, matFrontPlaque, [0.30 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBezel = makeMesh('plinth_rear_plaque_bezel', plaqueBezelGeo, matMetal);
  mountOnBounds(rearBezel, plinthMesh, '-z', 0.008 * S, [0, 0.004 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matRearPlaque = makeCanvasDecal('mat_plaque_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#201814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8D5AE';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTESANÍA · PAR N.º 5', w * 0.5, h * 0.5, w - 68);
  }, { width: 512, height: 144, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('plinth_rear_plaque_face', rearBezel, matRearPlaque, [0.30 * S, 0.064 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Sculpted Castanet Shell Geometry Builders (Teardrop Clamshell with Twin Orejas)
  const hw = L.shellW * 0.5;
  const hh = L.shellH * 0.5;
  const shellOutline = [
    [-hw * 0.42,  hh * 0.96],
    [ hw * 0.42,  hh * 0.96],
    [ hw * 0.48,  hh * 0.72],
    [ hw * 0.34,  hh * 0.58],
    [ hw * 0.78,  hh * 0.32],
    [ hw * 0.98, -hh * 0.08],
    [ hw * 0.88, -hh * 0.58],
    [ hw * 0.48, -hh * 0.92],
    [ 0,         -hh * 1.00],
    [-hw * 0.48, -hh * 0.92],
    [-hw * 0.88, -hh * 0.58],
    [-hw * 0.98, -hh * 0.08],
    [-hw * 0.78,  hh * 0.32],
    [-hw * 0.34,  hh * 0.58],
    [-hw * 0.48,  hh * 0.72]
  ];
  const innerHeartOutline = [
    [-hw * 0.50,  hh * 0.24],
    [ hw * 0.50,  hh * 0.24],
    [ hw * 0.72, -hh * 0.10],
    [ hw * 0.58, -hh * 0.58],
    [ 0,         -hh * 0.76],
    [-hw * 0.58, -hh * 0.58],
    [-hw * 0.72, -hh * 0.10]
  ];

  const shellBodyGeo = makeBeveledExtrude(shellOutline, L.shellThick, 0.011 * S, {
    axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true
  });
  const shellDomeGeo = makeSmoothBlob(hw * 0.92, {
    wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.94, scaleY: 1.06, scaleZ: 0.38, seed: 11
  });
  const innerHeartGeo = makeBeveledExtrude(innerHeartOutline, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
  });
  const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0045 * S, 8, 14);
  const inlayMedallionGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.008 * S], [0.012 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.5));

  // Brass Display Cradle Shared Geometries
  const stemBaseGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.014 * S], [0.032 * S, 0.026 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const stemGeo = makeLatheProfile([
    [0, 0], [L.rStem * 1.15, 0], [L.rStem * 0.88, L.standStemH * 0.45],
    [L.rStem * 1.25, L.standStemH * 0.72], [L.rStem * 0.92, L.standStemH], [0, L.standStemH]
  ], 12);
  const cradlePadGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.034 * S, 0.008 * S, 2, 2.4);

  // Filigree Tassel Cap & Fluted Crown (for hasSilkTassels)
  const tasselCapGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.022 * S, 0.012 * S], [0.024 * S, 0.032 * S],
    [0.014 * S, 0.044 * S], [0.010 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const tasselKnotGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);

  // 3. Build Left (Macho) & Right (Hembra) Concert Castanets + Brass Cradles + Silk Cords
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const isHembra = sgn < 0; // Right-hand castanet carries authentic twin hembra notches
    const cx = sgn * L.pairOffsetX;
    const cz = -0.015 * S;

    // Brass Cradle Pedestal & Y-Fork Arms
    const stemBase = makeMesh(`cradle_base_${tag}`, stemBaseGeo, matMetal);
    stemBase.position.set(cx, L.plinthTopY - 0.012 * S, cz);
    const stem = markNamedPart(makeMesh(`cradle_stem_${tag}`, stemGeo, matMetal));
    stem.position.set(cx, L.plinthTopY + 0.014 * S, cz);
    animGroup.add(stemBase, stem);

    const forkTopY = L.standTopY + 0.042 * S;
    for (const fs of [-1, 1]) {
      const armGeo = makeTaperedTube([
        [cx, L.standTopY - 0.006 * S, cz],
        [cx + fs * L.shellW * 0.24, L.standTopY + 0.014 * S, cz + 0.012 * S],
        [cx + fs * L.shellW * 0.34, forkTopY, cz + 0.024 * S]
      ], [0.011 * S, 0.009 * S, 0.008 * S], 10, 8);
      const arm = makeMesh(`cradle_fork_${tag}_${fs > 0 ? 'o' : 'i'}`, armGeo, matMetal);
      animGroup.add(arm);
      armGeo.dispose();

      const pad = makeMesh(`cradle_pad_${tag}_${fs > 0 ? 'o' : 'i'}`, cradlePadGeo, matLeather);
      pad.position.set(cx + fs * L.shellW * 0.34, forkTopY + 0.004 * S, cz + 0.024 * S);
      animGroup.add(pad);
    }

    // Tilted Showcase Pose Group (keeps child *_pivot strictly zeroed)
    const poseGroup = makeGroup(`castanet_${tag}_display_pose`);
    poseGroup.position.set(cx, forkTopY + hh * 0.94, cz + 0.022 * S);
    poseGroup.rotation.set(-0.20, -sgn * 0.24, -sgn * 0.05);
    animGroup.add(poseGroup);

    // Rear (Lower) Ebony Clamshell seated in cradle
    const rearZ = -L.shellThick * 0.56;
    const rearBody = markNamedPart(makeMesh(`castanet_${tag}_rear_shell`, shellBodyGeo, matEbony));
    rearBody.position.set(0, 0, rearZ);
    const rearDome = makeMesh(`castanet_${tag}_rear_dome`, shellDomeGeo, matEbony);
    rearDome.position.set(0, -hh * 0.14, rearZ - L.shellThick * 0.32);
    const rearHeart = makeMesh(`castanet_${tag}_rear_heart`, innerHeartGeo, matInner);
    rearHeart.position.set(0, -hh * 0.04, rearZ + L.shellThick * 0.44);
    poseGroup.add(rearBody, rearDome, rearHeart);

    // Articulated Front (Upper) Clamshell Pivot at Top Ear-Bridge Cord Hinge
    const hingeY = hh * 0.78;
    const hingeZ = 0.002 * S;
    const jawPivot = markNamedPart(mountPivotAtLocal(`castanet_${tag}_pivot`, poseGroup, [0, hingeY, hingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-46, 0] },
      defaultOpenRatio: clapOpen
    }));
    const jawOffset = makeOffsetGroup(jawPivot, `castanet_${tag}_open_offset`, {
      rot: [-clapOpen * 0.56, 0, 0]
    });

    const frontZ = L.shellThick * 0.56;
    const frontBody = markNamedPart(makeMesh(`castanet_${tag}_front_shell`, shellBodyGeo, matEbony));
    frontBody.position.set(0, -hingeY, frontZ);
    const frontDome = makeMesh(`castanet_${tag}_front_dome`, shellDomeGeo, matEbony);
    frontDome.position.set(0, -hingeY - hh * 0.14, frontZ + L.shellThick * 0.32);
    const frontHeart = makeMesh(`castanet_${tag}_front_heart`, innerHeartGeo, matInner);
    frontHeart.position.set(0, -hingeY - hh * 0.04, frontZ - L.shellThick * 0.44);
    jawOffset.add(frontBody, frontDome, frontHeart);

    // Gold Filigree Rosette Medallion on Front Dome + Rear Dome
    const frontMedallion = makeMesh(`castanet_${tag}_front_rosette`, inlayMedallionGeo, matMetal);
    frontMedallion.rotation.x = Math.PI * 0.5;
    frontMedallion.position.set(0, -hingeY - hh * 0.14, frontZ + L.shellThick * 0.32 + hw * 0.34);
    const frontPearl = makeMesh(`castanet_${tag}_front_gem`, new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    frontPearl.position.set(0, -hingeY - hh * 0.14, frontZ + L.shellThick * 0.32 + hw * 0.35 + 0.009 * S);
    jawOffset.add(frontMedallion, frontPearl);

    const rearMedallion = makeMesh(`castanet_${tag}_rear_rosette`, inlayMedallionGeo, matMetal);
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, -hh * 0.14, rearZ - L.shellThick * 0.32 - hw * 0.34);
    poseGroup.add(rearMedallion);

    // Twin Brass Cord Eyelets (Ojales) on Top Ear Bridge
    for (const ex of [-hw * 0.22, hw * 0.22]) {
      const eTag = ex > 0 ? 'o' : 'i';
      const eyeletF = makeMesh(`castanet_${tag}_eyelet_f_${eTag}`, eyeletGeo, matMetal);
      eyeletF.position.set(ex, hh * 0.01, frontZ + L.shellThick * 0.46);
      jawOffset.add(eyeletF);

      const eyeletR = makeMesh(`castanet_${tag}_eyelet_r_${eTag}`, eyeletGeo, matMetal);
      eyeletR.position.set(ex, hingeY + hh * 0.01, rearZ - L.shellThick * 0.46);
      poseGroup.add(eyeletR);
    }

    // Authentic Hembra Twin Top-Edge Notches (Piquete) on Right-Hand Castanet
    if (isHembra) {
      for (const [ni, nx] of [[1, -0.015 * S], [2, 0.015 * S]]) {
        const notch = makeMesh(`castanet_hembra_notch_${ni}`, notchGeo, matMetal);
        notch.position.set(nx, hh * 0.18, frontZ);
        jawOffset.add(notch);
      }
    }

    // Braided Crimson/Gold Silk Thumb-Cord Loop (Cordón)
    const cordLoopGeo = makeTaperedTube([
      [-hw * 0.22, hingeY + hh * 0.02, rearZ - 0.012 * S],
      [-hw * 0.26, hingeY + hh * 0.34, -0.016 * S],
      [ 0,         hingeY + hh * 0.54,  0.004 * S],
      [ hw * 0.26, hingeY + hh * 0.34,  0.016 * S],
      [ hw * 0.22, hingeY + hh * 0.02,  frontZ + 0.012 * S]
    ], L.rCord, 18, 8);
    const cordLoop = markNamedPart(makeMesh(`castanet_${tag}_cord_loop`, cordLoopGeo, matCord));
    poseGroup.add(cordLoop);
    cordLoopGeo.dispose();

    const cordBridgeGeo = makeTaperedTube([
      [-hw * 0.22, hingeY + hh * 0.01, rearZ - 0.012 * S],
      [-hw * 0.22, hingeY + hh * 0.01, frontZ + 0.012 * S]
    ], L.rCord * 0.85, 6, 8);
    const cordBridgeA = makeMesh(`castanet_${tag}_cord_pin_a`, cordBridgeGeo, matCord);
    const cordBridgeB = makeMesh(`castanet_${tag}_cord_pin_b`, cordBridgeGeo, matCord);
    cordBridgeB.position.x = hw * 0.44;
    poseGroup.add(cordBridgeA, cordBridgeB);
    cordBridgeGeo.dispose();

    // Decorative Silk Knot & Skinned Flowing Tassel (when hasSilkTassels is active)
    if (hasSilkTassels) {
      const knotWorldX = cx + sgn * (hw * 0.88);
      const knotWorldY = forkTopY + hh * 1.56;
      const knotWorldZ = cz - 0.018 * S;

      const tailDropGeo = makeTaperedTube([
        [cx + sgn * hw * 0.26, forkTopY + hh * 1.88, cz + 0.006 * S],
        [cx + sgn * hw * 0.72, forkTopY + hh * 1.82, cz - 0.008 * S],
        [knotWorldX, knotWorldY, knotWorldZ]
      ], L.rCord * 0.92, 10, 8);
      const tailDrop = makeMesh(`tassel_${tag}_cord_lead`, tailDropGeo, matCord);
      animGroup.add(tailDrop);
      tailDropGeo.dispose();

      const knotMesh = makeMesh(`tassel_${tag}_knot`, tasselKnotGeo, matCord);
      knotMesh.position.set(knotWorldX, knotWorldY, knotWorldZ);
      const capMesh = makeMesh(`tassel_${tag}_filigree_cap`, tasselCapGeo, matMetal);
      capMesh.position.set(knotWorldX, knotWorldY - 0.056 * S, knotWorldZ);
      animGroup.add(knotMesh, capMesh);

      const tasselLen = 0.24 * S;
      const tasselPts = [
        [knotWorldX, knotWorldY - 0.048 * S, knotWorldZ],
        [knotWorldX + sgn * 0.018 * S, knotWorldY - 0.048 * S - tasselLen * 0.36, knotWorldZ + 0.010 * S],
        [knotWorldX + sgn * 0.028 * S, knotWorldY - 0.048 * S - tasselLen * 0.72, knotWorldZ + 0.018 * S],
        [knotWorldX + sgn * 0.020 * S, knotWorldY - 0.048 * S - tasselLen, knotWorldZ + 0.012 * S]
      ];
      const tasselRadii = [0.015 * S, 0.024 * S, 0.027 * S, 0.014 * S];
      makeSkinnedTube(`tassel_${tag}_skirt`, tasselPts, tasselRadii, matCord, {
        boneCount: 3,
        bonePrefix: `tassel_${tag}`,
        parent: animGroup,
        pinRoot: true,
        tubularSeg: 12,
        radialSeg: 10
      });
    }
  }

  shellBodyGeo.dispose();
  shellDomeGeo.dispose();
  innerHeartGeo.dispose();
  eyeletGeo.dispose();
  inlayMedallionGeo.dispose();
  notchGeo.dispose();
  stemBaseGeo.dispose();
  stemGeo.dispose();
  cradlePadGeo.dispose();
  tasselCapGeo.dispose();
  tasselKnotGeo.dispose();

  // 4. Showcase Sockets & Analytical Physics Collider
  const topLabelY = L.standTopY + L.shellH * 1.18 + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.standTopY + L.shellH * 0.48, 0.02 * S], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_castanets_showcase',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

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