// Asset: stylized_coat_hanger | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted artisan wooden coat hanger with contoured shoulders, swivel brass hook, optional trouser bar & garment clips.

export const meta = {
  id: 'stylized_coat_hanger',
  name: 'Stylized Coat Hanger',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['wardrobe_hanger', 'swivel_hook', 'garment_clips', 'customizable_colorway'],
  sceneTags: ['coat_hanger', 'hanger', 'wardrobe', 'closet', 'interior', 'wood', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    hook_hang_point: 'Inner top apex of the swivel brass hook for hanging on a closet rod or rack',
    garment_mount: 'Upper shoulder saddle center for hanging coats, jackets, shirts, or capes',
    trouser_bar_mount: 'Lower trouser bar center for hanging folded trousers, ties, or scarves'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_birch', 'boutique_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hangerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasTrouserBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGarmentClips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hookTurn: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Suit Hanger',
      values: { colorway: 'walnut_brass', accentColor: '', hangerWidth: 0.44, hasTrouserBar: true, hasGarmentClips: true, hookTurn: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Shirt Hanger',
      values: { colorway: 'nordic_birch', accentColor: '', hangerWidth: 0.36, hasTrouserBar: false, hasGarmentClips: false, hookTurn: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Overcoat Hanger',
      values: { colorway: 'boutique_ebony', accentColor: '#D4A24C', hangerWidth: 0.54, hasTrouserBar: true, hasGarmentClips: true, hookTurn: 0.4, scale: 1.25 }
    },
    night_or_state: {
      label: 'Swiveled Ebony Valet Hanger',
      values: { colorway: 'boutique_ebony', accentColor: '#FF9E2C', hangerWidth: 0.46, hasTrouserBar: true, hasGarmentClips: false, hookTurn: 0.8, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Drop-Clip Skirt Hanger',
      values: { colorway: 'nordic_birch', accentColor: '#C93B4B', hangerWidth: 0.48, hasTrouserBar: false, hasGarmentClips: true, hookTurn: -0.4, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_wardrobe_closet',
    'standing_coat_rack',
    'velvet_garment_steamer',
    'brass_valet_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_birch', 'boutique_ebony'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hangerWidth = clamp(options.hangerWidth, 0.36, 0.54, 0.44);
  const hasTrouserBar = options.hasTrouserBar !== undefined ? Boolean(options.hasTrouserBar) : true;
  const hasGarmentClips = options.hasGarmentClips !== undefined ? Boolean(options.hasGarmentClips) : true;
  const hookTurn = clamp(options.hookTurn, -1.0, 1.0, 0.0);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hangerWidth, hasTrouserBar, hasGarmentClips, hookTurn, scale: scaleVal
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
    walnut_brass:   { wood: '#8B5A32', darkWood: '#643E20', metal: '#D4A24C', pad: '#4A332A', rubber: '#2F3540' },
    nordic_birch:   { wood: '#D9BC91', darkWood: '#B59365', metal: '#B8C4D0', pad: '#3B6E8C', rubber: '#3E4652' },
    boutique_ebony: { wood: '#3A3432', darkWood: '#24201F', metal: '#E0B256', pad: '#8E2F3A', rubber: '#22262E' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const padHex = resolveHex(accentColor, pal.pad);

  const S = scaleVal;
  const halfW = hangerWidth * 0.5 * S;
  const tipY = 0.088 * S;
  const crownY = 0.190 * S;
  const shoulderFwdZ = 0.038 * S;
  const crownBackZ = -0.010 * S;
  const collarH = 0.032 * S;
  const collarTopY = crownY + 0.016 * S + collarH;
  const rHookWire = 0.0052 * S;
  const rHookLoop = 0.028 * S;
  const hookApexY = collarTopY + 0.092 * S;
  const barY = 0.062 * S;
  const barHalfW = halfW * 0.78;
  const rBar = 0.0072 * S;
  const clipSpanX = halfW * 0.56;
  const clipDropY = barY;
  const smoothN = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, halfW, tipY, crownY, shoulderFwdZ, crownBackZ,
    collarH, collarTopY, rHookWire, rHookLoop, hookApexY,
    barY, barHalfW, rBar, clipSpanX, clipDropY, smoothN,
    hasTrouserBar, hasGarmentClips
  });

  const matWood = makeMat('mat_hanger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_hanger_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_hanger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_hanger_pad', 'cloth_accent', {
    color: padHex, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_hanger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const pHex = rHex(applied.accentColor, p.pad);
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_dark_wood) matByName.mat_hanger_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hanger_metal) matByName.mat_hanger_metal.color.set(p.metal);
    if (matByName.mat_hanger_pad) matByName.mat_hanger_pad.color.set(pHex);
    if (matByName.mat_hanger_rubber) matByName.mat_hanger_rubber.color.set(p.rubber);
  });

  const evalWingCenter = (u) => {
    const a = Math.abs(u);
    const x = u * L.halfW;
    const y = L.crownY - (L.crownY - L.tipY) * Math.pow(a, 1.38);
    const z = L.crownBackZ + (L.shoulderFwdZ - L.crownBackZ) * Math.pow(a, 1.85);
    return [x, y, z];
  };

  const baseProfile = [
    [-0.50, -0.42], [0.50, -0.42], [0.62, -0.18], [0.58, 0.22],
    [0.34, 0.48], [0.00, 0.54], [-0.34, 0.48], [-0.58, 0.22], [-0.62, -0.18]
  ];
  const spineUs = [-1.0, -0.82, -0.58, -0.32, 0.0, 0.32, 0.58, 0.82, 1.0];
  const spinePath = spineUs.map((u) => evalWingCenter(u));
  const spineStations = spineUs.map((u, idx) => {
    const a = Math.abs(u);
    const t = idx / (spineUs.length - 1);
    const thickZ = (0.017 + 0.022 * Math.pow(a, 1.6)) * S;
    const tallY = (0.032 - 0.008 * Math.pow(a, 1.3)) * S;
    return { t, profile: baseProfile, scaleX: tallY, scaleY: thickZ };
  });

  const bodyGeo = makeLoftSurface(spinePath, spineStations, {
    tubularSeg: 28,
    radialSeg: 12,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('hanger_shoulder_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, L.smoothN));
  const yokeMesh = markNamedPart(makeMesh('hanger_center_yoke', yokeGeo, matDarkWood));
  yokeMesh.position.set(0, L.crownY - 0.004 * S, L.crownBackZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const splineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  for (const [sTag, sz] of [['front', 1], ['back', -1]]) {
    const spline = makeMesh(`hanger_spline_${sTag}`, splineGeo, matMetal);
    spline.position.set(0, L.crownY + 0.014 * S, L.crownBackZ + sz * 0.013 * S);
    animGroup.add(spline);
  }
  splineGeo.dispose();

  const plaquePts = [
    [-0.024 * S, 0.011 * S], [0.024 * S, 0.011 * S],
    [0.029 * S, 0.000], [0.024 * S, -0.011 * S],
    [-0.024 * S, -0.011 * S], [-0.029 * S, 0.000]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.007 * S, 0.0022 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const frontPlaque = markNamedPart(makeMesh('brand_plaque_front', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.crownY - 0.005 * S, L.crownBackZ + 0.0155 * S);
  const backPlaque = makeMesh('brand_plaque_back', plaqueGeo, matMetal);
  backPlaque.position.set(0, L.crownY - 0.005 * S, L.crownBackZ - 0.0155 * S);
  animGroup.add(frontPlaque, backPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_hanger_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B256';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5D68E';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('brand_plaque_decal', frontPlaque, matCrestDecal, [0.044 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rRivet = 0.0034 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`yoke_rivet_${sz > 0 ? 'f' : 'b'}${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
      rMesh.position.set(sx * 0.028 * S, L.crownY - 0.016 * S, L.crownBackZ + sz * 0.0145 * S);
      animGroup.add(rMesh);
    }
  }

  const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.5));
  const capGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, 0.004 * S], [0.013 * S, 0.010 * S], [0, 0.012 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const padPts = [0.64, 0.74, 0.84, 0.93].map((a) => {
      const p = evalWingCenter(sgn * a);
      return [p[0], p[1] + 0.013 * S, p[2]];
    });
    const padGeo = makeTaperedTube(padPts, [0.006 * S, 0.009 * S, 0.011 * S, 0.008 * S], {
      tubularSeg: 12, radialSeg: 8, profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0]
    });
    const padMesh = markNamedPart(makeMesh(`shoulder_pad_${tag}`, padGeo, matPad));
    animGroup.add(padMesh);
    padGeo.dispose();

    const pNotch = evalWingCenter(sgn * 0.50);
    const notchMesh = makeMesh(`strap_notch_${tag}`, notchGeo, matMetal);
    notchMesh.position.set(pNotch[0], pNotch[1] + 0.012 * S, pNotch[2]);
    notchMesh.rotation.z = -sgn * 0.40;
    notchMesh.rotation.y = -sgn * 0.14;
    animGroup.add(notchMesh);

    const pEnd = evalWingCenter(sgn * 1.0);
    const capMesh = makeMesh(`shoulder_cap_${tag}`, capGeo, matDarkWood);
    capMesh.position.set(pEnd[0] - sgn * 0.002 * S, pEnd[1], pEnd[2]);
    capMesh.rotation.z = -sgn * Math.PI * 0.5;
    animGroup.add(capMesh);

    const tipRivet = makeMesh(`shoulder_rivet_${tag}`, rivetGeo, matMetal);
    tipRivet.position.set(pEnd[0] + sgn * 0.008 * S, pEnd[1], pEnd[2]);
    animGroup.add(tipRivet);
  }
  notchGeo.dispose();
  capGeo.dispose();
  rivetGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.019 * S, 0.007 * S],
    [0.013 * S, 0.016 * S], [0.011 * S, L.collarH], [0, L.collarH]
  ], 14);
  const neckCollar = markNamedPart(makeMesh('neck_collar_base', neckCollarGeo, matMetal));
  neckCollar.position.set(0, L.crownY + 0.016 * S, L.crownBackZ);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const neckRingGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.004 * S], [0.015 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const neckRing = makeMesh('neck_collar_ring', neckRingGeo, matDarkWood);
  neckRing.position.set(0, L.crownY + 0.022 * S, L.crownBackZ);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', animGroup, [0, L.collarTopY, L.crownBackZ], {
    role: 'swivel_hook',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    defaultOpenRatio: hookTurn
  }));
  const hookOffset = makeOffsetGroup(hookPivot, 'hook_turn_offset', { rot: [0, hookTurn * Math.PI * 0.5, 0] });

  const swivelCapGeo = makeLatheProfile([
    [0, -0.004 * S], [0.012 * S, -0.004 * S], [0.013 * S, 0.004 * S],
    [0.008 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const swivelCap = makeMesh('hook_swivel_cap', swivelCapGeo, matMetal);
  hookOffset.add(swivelCap);
  swivelCapGeo.dispose();

  const rLoop = L.rHookLoop;
  const loopCenterY = 0.062 * S;
  const hookPts = [
    [0, -0.006 * S, 0],
    [0, 0.024 * S, 0],
    [-0.006 * S, 0.038 * S, 0],
    [-rLoop * 0.85, loopCenterY - rLoop * 0.52, 0],
    [-rLoop, loopCenterY + rLoop * 0.06, 0],
    [-rLoop * 0.65, loopCenterY + rLoop * 0.82, 0],
    [0, loopCenterY + rLoop, 0],
    [rLoop * 0.72, loopCenterY + rLoop * 0.78, 0],
    [rLoop, loopCenterY + rLoop * 0.12, 0],
    [rLoop * 0.76, loopCenterY - rLoop * 0.42, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, L.rHookWire, {
    tubularSeg: 24, radialSeg: 10, profile: 'round', capEnds: true
  });
  const hookMesh = markNamedPart(makeMesh('hook_stem_arch', hookGeo, matMetal));
  hookOffset.add(hookMesh);
  hookGeo.dispose();

  const ballTip = makeMesh('hook_ball_tip', new THREE.SphereGeometry(L.rHookWire * 1.55, 10, 8), matMetal);
  ballTip.position.set(rLoop * 0.76, loopCenterY - rLoop * 0.42, 0);
  hookOffset.add(ballTip);

  if (L.hasTrouserBar) {
    const barZ = 0.008 * S;
    const barCoreGeo = makeLatheProfile([
      [0, -L.barHalfW], [L.rBar, -L.barHalfW], [L.rBar, L.barHalfW], [0, L.barHalfW]
    ], 12);
    const barCore = markNamedPart(makeMesh('trouser_bar_core', barCoreGeo, matWood));
    barCore.rotation.z = -Math.PI * 0.5;
    barCore.position.set(0, L.barY, barZ);
    animGroup.add(barCore);
    barCoreGeo.dispose();

    const gripHalfW = L.barHalfW * 0.72;
    const gripGeo = makeLatheProfile([
      [0, -gripHalfW], [L.rBar * 1.24, -gripHalfW], [L.rBar * 1.28, -gripHalfW * 0.6],
      [L.rBar * 1.24, 0], [L.rBar * 1.28, gripHalfW * 0.6], [L.rBar * 1.24, gripHalfW],
      [0, gripHalfW]
    ], 12);
    const barGrip = markNamedPart(makeMesh('trouser_bar_grip', gripGeo, matRubber));
    barGrip.rotation.z = -Math.PI * 0.5;
    barGrip.position.set(0, L.barY, barZ);
    animGroup.add(barGrip);
    gripGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [L.rBar * 1.38, 0], [L.rBar * 1.42, 0.018 * S], [0, 0.020 * S]
    ], 12);
    const ringGeo = makeLatheProfile([
      [0, 0], [L.rBar * 1.38, 0], [L.rBar * 1.38, 0.007 * S], [0, 0.007 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pWing = evalWingCenter(sgn * 0.80);
      makeStrutBetween(
        `bar_bracket_${tag}`,
        [pWing[0], pWing[1] - 0.006 * S, pWing[2]],
        [sgn * L.barHalfW, L.barY, barZ],
        [0.0048 * S, 0.0056 * S],
        matMetal,
        { parent: animGroup, embed: 0.012 * S }
      );

      const fer = makeMesh(`bar_ferrule_${tag}`, ferruleGeo, matMetal);
      fer.rotation.z = sgn * Math.PI * 0.5;
      fer.position.set(sgn * (L.barHalfW + 0.004 * S), L.barY, barZ);
      animGroup.add(fer);

      const retRing = makeMesh(`bar_ring_${tag}`, ringGeo, matMetal);
      retRing.rotation.z = -Math.PI * 0.5;
      retRing.position.set(sgn * (gripHalfW + 0.003 * S), L.barY, barZ);
      animGroup.add(retRing);
    }
    ferruleGeo.dispose();
    ringGeo.dispose();
  }

  if (L.hasGarmentClips) {
    const clipZ = 0.008 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.007 * S, 0.0025 * S, 1, 2.5));
    const jawPadGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.005 * S, 0.002 * S, 1, 2.4);
    const springGeo = makeLatheProfile([
      [0, -0.012 * S], [0.0055 * S, -0.012 * S], [0.0055 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cx = sgn * L.clipSpanX;

      if (!L.hasTrouserBar) {
        const pAttach = evalWingCenter(sgn * 0.56);
        makeStrutBetween(
          `clip_drop_stem_${tag}`,
          [pAttach[0], pAttach[1] - 0.006 * S, pAttach[2]],
          [cx, L.clipDropY, clipZ],
          0.0045 * S,
          matMetal,
          { parent: animGroup, embed: 0.012 * S }
        );
      }

      const clipPivot = markNamedPart(mountPivotAtLocal(`clip_${tag}_pivot`, animGroup, [cx, L.clipDropY, clipZ], {
        role: L.hasTrouserBar ? 'clip_slide' : 'clip_hinge',
        kind: L.hasTrouserBar ? 'prismatic_slide' : 'rigid_pivot',
        axes: L.hasTrouserBar ? ['x'] : ['x'],
        ...(L.hasTrouserBar
          ? { limitsMeters: { x: [-0.045 * S, 0.045 * S] } }
          : { limitsDeg: { x: [-20, 20] } })
      }));

      const cCollar = makeMesh(`clip_collar_${tag}`, collarGeo, matMetal);
      clipPivot.add(cCollar);

      const springBarrel = makeMesh(`clip_spring_${tag}`, springGeo, matMetal);
      springBarrel.rotation.z = -Math.PI * 0.5;
      springBarrel.position.set(0, -0.022 * S, 0);
      clipPivot.add(springBarrel);

      for (const [jTag, jSgn] of [['f', 1], ['b', -1]]) {
        const jaw = makeMesh(`clip_jaw_${jTag}_${tag}`, jawGeo, matMetal);
        jaw.position.set(0, -0.028 * S, jSgn * 0.0075 * S);
        jaw.rotation.x = jSgn * 0.08;
        clipPivot.add(jaw);

        const pad = makeMesh(`clip_pad_${jTag}_${tag}`, jawPadGeo, matRubber);
        pad.position.set(0, -0.042 * S, jSgn * 0.0045 * S);
        clipPivot.add(pad);
      }
    }
    collarGeo.dispose();
    jawGeo.dispose();
    jawPadGeo.dispose();
    springGeo.dispose();
  }

  addSocket('hook_hang_point', hookOffset, [0, loopCenterY + L.rHookLoop - L.rHookWire, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('garment_mount', animGroup, [0, L.crownY + 0.014 * S, L.crownBackZ], [0, 0, 0], {
    accepts: ['cape_gear', 'prop_small']
  });
  addSocket('trouser_bar_mount', animGroup, [0, L.barY + L.rBar, 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hanger_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hookOffset, {
    name: 'col_hanger_hook',
    type: 'box',
    parentNode: hookOffset,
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