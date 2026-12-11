// Asset: origami_paper_swan | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Faceted Japanese washi paper origami swan sculpture with layered folding wings, S-curve neck, lantern core & optional gallery plinth.

export const meta = {
  id: 'origami_paper_swan',
  name: 'Origami Paper Swan',
  pack: 'abstract_hero',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'tabletop_sculpture', 'customizable_colorway'],
  sceneTags: ['origami', 'swan', 'paper', 'sculpture', 'abstract', 'art', 'craft', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above swan crown for floating gallery title card or status signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'washi_ivory',
      options: ['washi_ivory', 'sakura_blush', 'indigo_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.6,
      min: 0.2,
      max: 1.0,
      step: 0.1
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHaloRing: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Washi Ivory Gallery Swan',
      values: { colorway: 'washi_ivory', accentColor: '', wingSpread: 0.6, hasPedestal: true, hasHaloRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Sakura Fold',
      values: { colorway: 'sakura_blush', accentColor: '', wingSpread: 0.3, hasPedestal: false, hasHaloRing: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Indigo Gold Swan',
      values: { colorway: 'indigo_gold', accentColor: '', wingSpread: 0.9, hasPedestal: true, hasHaloRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Glow Indigo Swan',
      values: { colorway: 'indigo_gold', accentColor: '#00E5FF', wingSpread: 0.7, hasPedestal: true, hasHaloRing: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Full-Span Sakura Display',
      values: { colorway: 'sakura_blush', accentColor: '#FF9E2C', wingSpread: 1.0, hasPedestal: true, hasHaloRing: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'origami_paper_crane',
    'origami_lotus_blossom',
    'origami_fox_figurine',
    'zen_water_display_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['washi_ivory', 'sakura_blush', 'indigo_gold'], 'washi_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpread = clamp(options.wingSpread, 0.2, 1.0, 0.6);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, wingSpread, hasPedestal, hasHaloRing, nightMode, scale: S
  });

  const PALETTES = {
    washi_ivory:  { paper: '#F5EFE4', inner: '#E5D8C3', foil: '#D4A24C', plinth: '#5C3D28', tray: '#232832', seal: '#C93B4B', glow: '#FF9E2C' },
    sakura_blush: { paper: '#F4CFD4', inner: '#E2ABB4', foil: '#D89A84', plinth: '#2A2D36', tray: '#1F242E', seal: '#C93B4B', glow: '#FF3B6B' },
    indigo_gold:  { paper: '#2F4F82', inner: '#223A61', foil: '#E0B44C', plinth: '#232832', tray: '#181E28', seal: '#F2B83B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.washi_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const plinthH = 0.135 * S;
  const plinthW = 0.78 * S;
  const plinthD = 0.86 * S;
  const plinthTopY = footH + plinthH;
  const swanBaseY = hasPedestal ? plinthTopY + 0.008 * S : 0;
  const hullH = 0.24 * S;
  const rCore = 0.068 * S;
  const rHalo = 0.48 * S;
  const rEye = 0.013 * S;

  const L = strictLayout({
    S, footH, plinthH, plinthW, plinthD, plinthTopY, swanBaseY, hullH, rCore, rHalo, rEye
  });

  const hullProfile = [
    [0.0, 0.95], [0.85, 0.35], [1.0, -0.35], [0.55, -0.95],
    [-0.55, -0.95], [-1.0, -0.35], [-0.85, 0.35]
  ];
  const neckDiamond = [[0.0, 1.0], [0.78, 0.0], [0.0, -0.92], [-0.78, 0.0]];

  const matPaper = makeMat('mat_swan_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matInner = makeMat('mat_swan_inner', 'cloth_accent', {
    color: pal.inner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFoil = makeMat('mat_swan_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_swan_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.68, metalness: 0.04
  });
  const matTray = makeMat('mat_swan_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.60
  });
  const matSeal = makeMat('mat_swan_seal', 'secondary_trim', {
    color: pal.seal, roughness: 0.48, metalness: 0.04
  });
  const matGlow = makeMat('mat_swan_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.washi_ivory;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_swan_paper) matByName.mat_swan_paper.color.set(p.paper);
    if (matByName.mat_swan_inner) matByName.mat_swan_inner.color.set(p.inner);
    if (matByName.mat_swan_foil) matByName.mat_swan_foil.color.set(p.foil);
    if (matByName.mat_swan_plinth) matByName.mat_swan_plinth.color.set(p.plinth);
    if (matByName.mat_swan_tray) matByName.mat_swan_tray.color.set(p.tray);
    if (matByName.mat_swan_seal) matByName.mat_swan_seal.color.set(p.seal);
    if (matByName.mat_swan_glow) {
      matByName.mat_swan_glow.color.set(g);
      setDayEmissive(matByName.mat_swan_glow, g, 0.24);
      setNightEmissive(matByName.mat_swan_glow, g, 1.45);
    }
  });

  if (hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6);
    const plinthMesh = markNamedPart(makeMesh('swan_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`swan_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFoil);
        foot.position.set(sx * (L.plinthW * 0.38), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const trayGeo = makeRecessedPanel(L.plinthW * 0.84, 0.036 * S, L.plinthD * 0.84, 0.044 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('swan_plinth_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.plinthTopY - 0.004 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const [ri, rr] of [[1, 0.23 * S], [2, 0.30 * S]]) {
      const rippleGeo = new THREE.TorusGeometry(rr, 0.0055 * S, 6, 28);
      const ripple = makeMesh(`swan_water_ripple_${ri}`, rippleGeo, matFoil);
      ripple.rotation.x = Math.PI * 0.5;
      ripple.scale.set(1.0, 1.12, 0.45);
      ripple.position.set(0, L.plinthTopY + 0.003 * S, -0.02 * S);
      animGroup.add(ripple);
      rippleGeo.dispose();
    }

    const plaqueGeo = makeRoundedBox(0.32 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5);
    const plaqueHousing = markNamedPart(makeMesh('swan_plaque_bezel', plaqueGeo, matFoil));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_swan_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.foil;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.seal;
      ctx2d.fillRect(30, 34, 42, 42);
      ctx2d.fillStyle = '#F5EFE4';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ORIGAMI SWAN', 92, h * 0.39, w - 120);
      ctx2d.fillStyle = pal.foil;
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('WASHI SERIES · NO. 01', 92, h * 0.72, w - 120);
    }, {
      width: 512, height: 144, roughness: 0.30, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('swan_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlateGeo = makeRoundedBox(0.24 * S, 0.068 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const rearPlate = makeMesh('swan_plinth_rear_plate', rearPlateGeo, matFoil);
    mountOnBounds(rearPlate, plinthMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const stud = makeMesh(`swan_rear_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matTray);
      stud.position.set(sx * 0.085 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.016 * S);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  const keelPts = [
    [-0.14 * S, -0.22 * S], [0.14 * S, -0.22 * S], [0.20 * S, 0.02 * S],
    [0.09 * S, 0.23 * S], [-0.09 * S, 0.23 * S], [-0.20 * S, 0.02 * S]
  ];
  const keelGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(keelPts, 0.036 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 })));
  const keelMesh = markNamedPart(makeMesh('swan_keel_base', keelGeo, matInner));
  keelMesh.position.set(0, L.swanBaseY + 0.016 * S, 0);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const hullGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
    [
      [0, L.swanBaseY + 0.17 * S, -0.34 * S],
      [0, L.swanBaseY + 0.13 * S, -0.17 * S],
      [0, L.swanBaseY + 0.125 * S, 0.01 * S],
      [0, L.swanBaseY + 0.155 * S, 0.19 * S],
      [0, L.swanBaseY + 0.22 * S, 0.29 * S]
    ],
    [
      { t: 0.0, profile: hullProfile, scaleX: 0.055 * S, scaleY: 0.058 * S },
      { t: 0.28, profile: hullProfile, scaleX: 0.185 * S, scaleY: 0.125 * S },
      { t: 0.56, profile: hullProfile, scaleX: 0.235 * S, scaleY: 0.140 * S },
      { t: 0.84, profile: hullProfile, scaleX: 0.160 * S, scaleY: 0.130 * S },
      { t: 1.0, profile: hullProfile, scaleX: 0.052 * S, scaleY: 0.072 * S }
    ],
    { tubularSeg: 10, radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  )));
  const hullMesh = markNamedPart(makeMesh('swan_body_hull', hullGeo, matPaper));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[0, -0.22 * S], [0.15 * S, -0.02 * S], [0, 0.19 * S], [-0.15 * S, -0.02 * S]],
    0.044 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const saddleMesh = makeMesh('swan_back_saddle', saddleGeo, matInner);
  saddleMesh.position.set(0, L.swanBaseY + 0.238 * S, -0.01 * S);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const chestFoldGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.08 * S, -0.06 * S], [0.16 * S, -0.02 * S], [0.13 * S, 0.12 * S], [-0.04 * S, 0.08 * S]],
    0.032 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
  )));
  for (const sx of [-1, 1]) {
    const fold = makeMesh(`swan_chest_fold_${sx > 0 ? 'l' : 'r'}`, chestFoldGeo, matInner);
    fold.position.set(sx * 0.115 * S, L.swanBaseY + 0.155 * S, 0.145 * S);
    fold.rotation.set(0.08, sx * -0.44, sx * -0.18);
    animGroup.add(fold);
  }
  chestFoldGeo.dispose();

  const prowTrimGeo = makeTaperedTube(
    [
      [0, L.swanBaseY + 0.035 * S, 0.22 * S],
      [0, L.swanBaseY + 0.135 * S, 0.285 * S],
      [0, L.swanBaseY + 0.245 * S, 0.295 * S]
    ],
    [0.014 * S, 0.018 * S, 0.012 * S],
    8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
  );
  animGroup.add(makeMesh('swan_prow_gold_spine', prowTrimGeo, matFoil));
  prowTrimGeo.dispose();

  const neckPivot = markNamedPart(mountPivotAtLocal('neck_pivot', animGroup, [0, L.swanBaseY + 0.205 * S, 0.225 * S], {
    role: 'neck_pose',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-15, 20], y: [-25, 25] }
  }));

  const lowerNeckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
    [
      [0, -0.055 * S, -0.045 * S],
      [0, 0.11 * S, 0.045 * S],
      [0, 0.27 * S, 0.065 * S],
      [0, 0.39 * S, 0.042 * S]
    ],
    [
      { t: 0.0, profile: neckDiamond, scaleX: 0.072 * S, scaleY: 0.086 * S },
      { t: 0.35, profile: neckDiamond, scaleX: 0.056 * S, scaleY: 0.068 * S },
      { t: 0.72, profile: neckDiamond, scaleX: 0.044 * S, scaleY: 0.054 * S },
      { t: 1.0, profile: neckDiamond, scaleX: 0.036 * S, scaleY: 0.045 * S }
    ],
    { tubularSeg: 9, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  )));
  neckPivot.add(markNamedPart(makeMesh('swan_neck_lower', lowerNeckGeo, matPaper)));
  lowerNeckGeo.dispose();

  const neckGussetGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.01 * S, -0.02 * S], [0.075 * S, 0.05 * S], [0.062 * S, 0.24 * S], [0.01 * S, 0.28 * S]],
    0.042 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  )));
  const neckGusset = makeMesh('swan_neck_gusset', neckGussetGeo, matInner);
  neckGusset.position.set(0, 0.03 * S, 0.022 * S);
  neckPivot.add(neckGusset);
  neckGussetGeo.dispose();

  const upperNeckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
    [
      [0, 0.345 * S, 0.045 * S],
      [0, 0.465 * S, 0.055 * S],
      [0, 0.545 * S, 0.105 * S],
      [0, 0.535 * S, 0.165 * S]
    ],
    [
      { t: 0.0, profile: neckDiamond, scaleX: 0.039 * S, scaleY: 0.048 * S },
      { t: 0.40, profile: neckDiamond, scaleX: 0.036 * S, scaleY: 0.045 * S },
      { t: 0.78, profile: neckDiamond, scaleX: 0.034 * S, scaleY: 0.042 * S },
      { t: 1.0, profile: neckDiamond, scaleX: 0.030 * S, scaleY: 0.036 * S }
    ],
    { tubularSeg: 8, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  )));
  neckPivot.add(markNamedPart(makeMesh('swan_neck_upper', upperNeckGeo, matPaper)));
  upperNeckGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.075 * S, -0.022 * S], [0.025 * S, -0.042 * S], [0.088 * S, -0.012 * S], [0.035 * S, 0.048 * S], [-0.052 * S, 0.042 * S]],
    0.068 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
  )));
  const headMesh = markNamedPart(makeMesh('swan_head_crown', headGeo, matPaper));
  headMesh.position.set(0, 0.535 * S, 0.175 * S);
  neckPivot.add(headMesh);
  headGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.070 * S, 0.010 * S], [0.022 * S, 0.035 * S], [-0.028 * S, 0.068 * S]],
    0.036 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  )));
  const crestMesh = makeMesh('swan_crown_crest', crestGeo, matInner);
  crestMesh.position.set(0, 0.540 * S, 0.155 * S);
  neckPivot.add(crestMesh);
  crestGeo.dispose();

  const beakGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
    [
      [0, 0.526 * S, 0.228 * S],
      [0, 0.506 * S, 0.295 * S],
      [0, 0.472 * S, 0.352 * S]
    ],
    [
      { t: 0.0, profile: neckDiamond, scaleX: 0.026 * S, scaleY: 0.026 * S },
      { t: 0.55, profile: neckDiamond, scaleX: 0.015 * S, scaleY: 0.016 * S },
      { t: 1.0, profile: neckDiamond, scaleX: 0.003 * S, scaleY: 0.004 * S }
    ],
    { tubularSeg: 6, radialSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  )));
  neckPivot.add(markNamedPart(makeMesh('swan_beak', beakGeo, matFoil)));
  beakGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(L.rEye, 8, 6);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`swan_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matTray);
    eye.position.set(sx * 0.036 * S, 0.542 * S, 0.212 * S);
    neckPivot.add(eye);
  }
  eyeGeo.dispose();

  const outerWingPts = [
    [0.14 * S, -0.02 * S], [0.06 * S, 0.16 * S], [-0.26 * S, 0.43 * S],
    [-0.44 * S, 0.26 * S], [-0.25 * S, -0.03 * S]
  ];
  const midWingPts = [
    [0.10 * S, 0.02 * S], [0.01 * S, 0.19 * S], [-0.30 * S, 0.36 * S],
    [-0.36 * S, 0.16 * S], [-0.18 * S, 0.00 * S]
  ];
  const innerWingPts = [
    [0.08 * S, 0.03 * S], [-0.04 * S, 0.17 * S], [-0.24 * S, 0.25 * S],
    [-0.22 * S, 0.08 * S], [-0.10 * S, 0.01 * S]
  ];
  const gussetPts = [
    [0.12 * S, -0.05 * S], [0.05 * S, 0.08 * S], [-0.18 * S, 0.06 * S], [-0.16 * S, -0.05 * S]
  ];

  const outerWingGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(outerWingPts, 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 })));
  const midWingGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(midWingPts, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 })));
  const innerWingGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(innerWingPts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 })));
  const gussetGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(gussetPts, 0.046 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 })));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [sx * 0.145 * S, L.swanBaseY + 0.165 * S, -0.015 * S], {
      role: 'wing_fold',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z', 'y'],
      limitsDeg: { z: sx > 0 ? [-15, 45] : [-45, 15], y: [-20, 20] }
    }));

    const yawAng = sx * (-0.10 - wingSpread * 0.16);
    const rollAng = sx * (-0.16 - wingSpread * 0.38);
    const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0.06, yawAng, rollAng] });

    const gusset = makeMesh(`swan_wing_gusset_${tag}`, gussetGeo, matPaper);
    gusset.position.set(sx * -0.020 * S, -0.01 * S, 0);
    wingOffset.add(gusset);

    const outerWing = markNamedPart(makeMesh(`swan_wing_outer_${tag}`, outerWingGeo, matPaper));
    outerWing.position.set(sx * 0.018 * S, 0.015 * S, 0);
    wingOffset.add(outerWing);

    const midWing = makeMesh(`swan_wing_mid_${tag}`, midWingGeo, matInner);
    midWing.position.set(sx * 0.048 * S, 0.025 * S, -0.015 * S);
    midWing.rotation.set(0.04, sx * -0.09, sx * -0.14);
    wingOffset.add(midWing);

    const innerWing = makeMesh(`swan_wing_inner_${tag}`, innerWingGeo, matPaper);
    innerWing.position.set(sx * 0.072 * S, 0.032 * S, -0.025 * S);
    innerWing.rotation.set(0.06, sx * -0.16, sx * -0.26);
    wingOffset.add(innerWing);

    const leadTrimGeo = makeTaperedTube(
      [
        [sx * 0.024 * S, 0.01 * S, 0.13 * S],
        [sx * 0.028 * S, 0.18 * S, 0.05 * S],
        [sx * 0.026 * S, 0.43 * S, -0.26 * S]
      ],
      [0.009 * S, 0.011 * S, 0.006 * S],
      8, 6, { profile: 'd_trim', normalHint: [sx, 0, 0] }
    );
    wingOffset.add(makeMesh(`swan_wing_trim_${tag}`, leadTrimGeo, matFoil));
    leadTrimGeo.dispose();

    if (sx > 0) {
      const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
      const charm = makeMesh('swan_wing_hanko_charm', charmGeo, matSeal);
      charm.position.set(0.036 * S, 0.185 * S, 0.01 * S);
      charm.scale.set(0.55, 1.0, 1.0);
      wingOffset.add(charm);
      charmGeo.dispose();
    }
  }
  outerWingGeo.dispose(); midWingGeo.dispose(); innerWingGeo.dispose(); gussetGeo.dispose();

  const tailMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[0.04 * S, -0.05 * S], [-0.14 * S, -0.02 * S], [-0.27 * S, 0.24 * S], [-0.16 * S, 0.20 * S], [0.02 * S, 0.06 * S]],
    0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
  )));
  const tailMain = markNamedPart(makeMesh('swan_tail_main', tailMainGeo, matPaper));
  tailMain.position.set(0, L.swanBaseY + 0.175 * S, -0.255 * S);
  animGroup.add(tailMain);
  tailMainGeo.dispose();

  const tailPleatGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[0.04 * S, -0.04 * S], [-0.12 * S, -0.01 * S], [-0.23 * S, 0.17 * S], [-0.08 * S, 0.13 * S], [0.02 * S, 0.04 * S]],
    0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
  )));
  for (const sx of [-1, 1]) {
    const pleat = makeMesh(`swan_tail_pleat_${sx > 0 ? 'l' : 'r'}`, tailPleatGeo, matInner);
    pleat.position.set(sx * 0.042 * S, L.swanBaseY + 0.165 * S, -0.245 * S);
    pleat.rotation.set(0, sx * 0.28, sx * -0.18);
    animGroup.add(pleat);
  }
  tailPleatGeo.dispose();

  const tailSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const tailSeal = makeMesh('swan_tail_seal_gem', tailSealGeo, matSeal);
  tailSeal.position.set(0, L.swanBaseY + 0.295 * S, -0.43 * S);
  tailSeal.scale.set(0.65, 1.0, 0.85);
  animGroup.add(tailSeal);
  tailSealGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.swanBaseY + 0.305 * S, -0.025 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreGem = makeMesh('swan_lantern_core', coreGemGeo, matGlow, false);
  coreGem.scale.set(0.92, 1.15, 0.92);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const coreFrameGeo = new THREE.TorusGeometry(L.rCore * 1.16, 0.008 * S, 6, 18);
  const coreFrame = makeMesh('swan_core_cage', coreFrameGeo, matFoil);
  coreFrame.rotation.set(Math.PI * 0.32, 0, Math.PI * 0.18);
  corePivot.add(coreFrame);
  coreFrameGeo.dispose();

  if (hasHaloRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.swanBaseY + 0.36 * S, -0.01 * S], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloTilt = makeOffsetGroup(ringPivot, 'halo_tilt_offset', { rot: [0.36, 0, -0.22] });
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.011 * S, 8, 36);
    haloTilt.add(markNamedPart(makeMesh('swan_orbit_halo', haloGeo, matFoil)));
    haloGeo.dispose();

    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + 0.4;
      const star = makeMesh(`swan_halo_star_${i + 1}`, starGeo, i === 0 ? matSeal : matGlow, false);
      star.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo, 0);
      haloTilt.add(star);
    }
    starGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.swanBaseY + 0.90 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_origami_swan',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}