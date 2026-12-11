// Asset: welcome_doormat | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'welcome_doormat',
  name: 'Welcome Doormat',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['doormat', 'entryway', 'interior', 'home', 'rug', 'welcome', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of doormat for placing parcels, shoes, or small entryway props',
    front_entry: 'Front entryway threshold anchor facing outward along +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_coir',
      options: ['natural_coir', 'charcoal_modern', 'terracotta_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    matShape: {
      type: 'select',
      group: 'structure',
      default: 'rectangular',
      options: ['rectangular', 'half_moon']
    },
    hasBorderHardware: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Coir Welcome Mat',
      values: { colorway: 'natural_coir', accentColor: '', matWidth: 0.84, matShape: 'rectangular', hasBorderHardware: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Modern Mat',
      values: { colorway: 'charcoal_modern', accentColor: '', matWidth: 0.68, matShape: 'rectangular', hasBorderHardware: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cottage Entry Mat',
      values: { colorway: 'terracotta_cottage', accentColor: '', matWidth: 1.08, matShape: 'rectangular', hasBorderHardware: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Threshold Mat',
      values: { colorway: 'charcoal_modern', accentColor: '#FF9E2C', matWidth: 0.88, matShape: 'rectangular', hasBorderHardware: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Moon Arch Mat',
      values: { colorway: 'natural_coir', accentColor: '#3B8C5A', matWidth: 0.92, matShape: 'half_moon', hasBorderHardware: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'entryway_shoe_bench',
    'porch_umbrella_stand',
    'wall_key_hook_rack',
    'potted_fiddle_leaf_fig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_coir', 'charcoal_modern', 'terracotta_cottage'], 'natural_coir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.68, 1.08, 0.84);
  const matShape = pick(options.matShape, ['rectangular', 'half_moon'], 'rectangular');
  const hasBorderHardware = options.hasBorderHardware !== undefined ? Boolean(options.hasBorderHardware) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, matShape, hasBorderHardware, nightMode, scale: S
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
    natural_coir:       { coir: '#C89B63', rubber: '#333840', piping: '#6E4726', iron: '#3A414A', brass: '#D4A24C', ink: '#3B2514', glow: '#FF9E2C' },
    charcoal_modern:    { coir: '#5B626E', rubber: '#262B33', piping: '#8D97A6', iron: '#343A44', brass: '#B8C4D0', ink: '#F2ECE1', glow: '#00E5FF' },
    terracotta_cottage: { coir: '#B86A4B', rubber: '#3D322C', piping: '#E2C285', iron: '#433A36', brass: '#D9A74A', ink: '#FFF6E5', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_coir;
  const glowHex = resolveHex(accentColor, pal.glow);

  const isHalfMoon = matShape === 'half_moon';
  const matW = matWidth * S;
  const matD = (isHalfMoon ? matWidth * 0.64 : matWidth * 0.62) * S;
  const baseH = 0.018 * S;
  const rimH = 0.024 * S;
  const borderW = 0.056 * S;
  const coirW = matW - borderW * 2;
  const coirD = matD - borderW * 2;
  const coirH = 0.024 * S;
  const coirTopY = baseH * 0.5 + coirH;
  const rPiping = 0.0085 * S;
  const rRivet = 0.0075 * S;
  const rScraperPost = 0.009 * S;
  const rKeyBow = 0.015 * S;

  const L = strictLayout({
    S, matW, matD, baseH, rimH, borderW, coirW, coirD, coirH, coirTopY,
    rPiping, rRivet, rScraperPost, rKeyBow,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCoir = makeMat('mat_doormat_coir', 'cloth_accent', {
    color: pal.coir, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_doormat_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
  });
  const matPiping = makeMat('mat_doormat_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_doormat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_doormat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matGlow = makeMat('mat_doormat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_coir;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_doormat_coir) matByName.mat_doormat_coir.color.set(p.coir);
    if (matByName.mat_doormat_rubber) matByName.mat_doormat_rubber.color.set(p.rubber);
    if (matByName.mat_doormat_piping) matByName.mat_doormat_piping.color.set(p.piping);
    if (matByName.mat_doormat_iron) matByName.mat_doormat_iron.color.set(p.iron);
    if (matByName.mat_doormat_brass) matByName.mat_doormat_brass.color.set(p.brass);
    if (matByName.mat_doormat_glow) {
      matByName.mat_doormat_glow.color.set(g);
      setDayEmissive(matByName.mat_doormat_glow, g, 0.16);
      setNightEmissive(matByName.mat_doormat_glow, g, 1.40);
    }
  });

  const makeHalfMoonPts = (halfW, fullD, segs = 22) => {
    const pts = [];
    const backV = fullD * 0.5;
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI * (i / segs);
      const u = Math.cos(a) * halfW;
      const v = backV - Math.sin(a) * fullD;
      pts.push([u, v]);
    }
    return pts;
  };

  let coirPadMesh;
  if (!isHalfMoon) {
    const baseMesh = markNamedPart(makeMesh(
      'doormat_rubber_base',
      makeRoundedBox(L.matW, L.baseH, L.matD, 0.008 * S, 2, L.smoothness),
      matRubber
    ));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);

    const frameMesh = markNamedPart(makeMesh(
      'doormat_rubber_frame',
      makeRecessedPanel(L.matW - 0.012 * S, L.rimH, L.matD - 0.012 * S, L.borderW * 0.82, L.rimH * 0.68, 0.006 * S, { upAxis: '+y' }),
      matRubber
    ));
    frameMesh.position.set(0, L.baseH * 0.45 + L.rimH * 0.5, 0);
    animGroup.add(frameMesh);

    coirPadMesh = markNamedPart(makeMesh(
      'doormat_coir_pad',
      makeRoundedBox(L.coirW, L.coirH, L.coirD, 0.009 * S, 2, 2.25),
      matCoir
    ));
    coirPadMesh.position.set(0, L.baseH * 0.5 + L.coirH * 0.5, 0);
    animGroup.add(coirPadMesh);

    const pipeY = L.coirTopY - 0.004 * S;
    const pipeHalfX = L.coirW * 0.5 + 0.004 * S;
    const pipeHalfZ = L.coirD * 0.5 + 0.004 * S;
    const pipeDefs = [
      ['doormat_piping_f', [[-pipeHalfX, pipeY, pipeHalfZ], [pipeHalfX, pipeY, pipeHalfZ]]],
      ['doormat_piping_b', [[-pipeHalfX, pipeY, -pipeHalfZ], [pipeHalfX, pipeY, -pipeHalfZ]]],
      ['doormat_piping_l', [[pipeHalfX, pipeY, -pipeHalfZ], [pipeHalfX, pipeY, pipeHalfZ]]],
      ['doormat_piping_r', [[-pipeHalfX, pipeY, -pipeHalfZ], [-pipeHalfX, pipeY, pipeHalfZ]]]
    ];
    for (const [pName, pts] of pipeDefs) {
      const pGeo = makeTaperedTube(pts, L.rPiping, 8, 8, { profile: 'round' });
      animGroup.add(makeMesh(pName, pGeo, matPiping));
      pGeo.dispose();
    }
  } else {
    const outerPts = makeHalfMoonPts(L.matW * 0.5, L.matD, 24);
    const baseGeo = makeBeveledExtrude(outerPts, L.baseH, 0.005 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.012 * S });
    const baseMesh = markNamedPart(makeMesh('doormat_rubber_base', baseGeo, matRubber));
    baseMesh.position.set(0, 0, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const framePts = makeHalfMoonPts(L.matW * 0.5 - 0.008 * S, L.matD - 0.014 * S, 24);
    const frameGeo = makeBeveledExtrude(framePts, L.rimH * 0.65, 0.004 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.010 * S });
    const frameMesh = markNamedPart(makeMesh('doormat_rubber_frame', frameGeo, matRubber));
    frameMesh.position.set(0, L.baseH * 0.45, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const coirPts = makeHalfMoonPts(L.coirW * 0.5, L.coirD, 24);
    const coirGeo = makeBeveledExtrude(coirPts, L.coirH, 0.006 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.008 * S });
    coirPadMesh = markNamedPart(makeMesh('doormat_coir_pad', coirGeo, matCoir));
    coirPadMesh.position.set(0, L.baseH * 0.5, -0.006 * S);
    animGroup.add(coirPadMesh);
    coirGeo.dispose();

    const pipeY = L.coirTopY - 0.003 * S;
    const archPtsL = [];
    const archPtsR = [];
    for (let i = 0; i <= 10; i++) {
      const aL = (Math.PI * 0.5) * (i / 10);
      archPtsL.push([Math.cos(aL) * (L.coirW * 0.5 + 0.005 * S), pipeY, -L.coirD * 0.5 - 0.006 * S + Math.sin(aL) * (L.coirD + 0.005 * S)]);
      const aR = Math.PI * 0.5 + (Math.PI * 0.5) * (i / 10);
      archPtsR.push([Math.cos(aR) * (L.coirW * 0.5 + 0.005 * S), pipeY, -L.coirD * 0.5 - 0.006 * S + Math.sin(aR) * (L.coirD + 0.005 * S)]);
    }
    const pipeLGeo = makeTaperedTube(archPtsL, L.rPiping, 14, 8, { profile: 'round' });
    const pipeRGeo = makeTaperedTube(archPtsR, L.rPiping, 14, 8, { profile: 'round' });
    const pipeBGeo = makeTaperedTube(
      [[-L.coirW * 0.5 - 0.004 * S, pipeY, -L.coirD * 0.5 - 0.006 * S], [L.coirW * 0.5 + 0.004 * S, pipeY, -L.coirD * 0.5 - 0.006 * S]],
      L.rPiping, 8, 8, { profile: 'round' }
    );
    const pipeMGeo = makeTaperedTube(
      [[-L.coirW * 0.36, pipeY + 0.002 * S, -L.coirD * 0.5 + 0.018 * S], [L.coirW * 0.36, pipeY + 0.002 * S, -L.coirD * 0.5 + 0.018 * S]],
      L.rPiping * 0.72, 8, 8, { profile: 'round' }
    );
    animGroup.add(
      makeMesh('doormat_piping_l', pipeLGeo, matPiping),
      makeMesh('doormat_piping_r', pipeRGeo, matPiping),
      makeMesh('doormat_piping_b', pipeBGeo, matPiping),
      makeMesh('doormat_piping_f', pipeMGeo, matPiping)
    );
    pipeLGeo.dispose(); pipeRGeo.dispose(); pipeBGeo.dispose(); pipeMGeo.dispose();
  }

  const rampW = isHalfMoon ? L.matW * 0.42 : L.matW * 0.88;
  const rampFront = makeMesh('doormat_ramp_front', makeRoundedBox(rampW, 0.011 * S, 0.028 * S, 0.004 * S, 1, 2.4, 0.78), matRubber);
  rampFront.position.set(0, 0.0055 * S, L.matD * 0.5 + 0.004 * S);
  const rampBack = makeMesh('doormat_ramp_back', makeRoundedBox(L.matW * 0.90, 0.011 * S, 0.028 * S, 0.004 * S, 1, 2.4, 0.78), matRubber);
  rampBack.position.set(0, 0.0055 * S, -L.matD * 0.5 - 0.004 * S);
  animGroup.add(rampFront, rampBack);

  const bumperLen = isHalfMoon ? L.matD * 0.28 : L.matD * 0.74;
  const bumperZ = isHalfMoon ? -L.matD * 0.32 : 0;
  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(
      `doormat_side_bumper_${sgn > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.022 * S, 0.012 * S, bumperLen, 0.004 * S, 1, 2.5, 0.84),
      matRubber
    );
    bumper.position.set(sgn * (L.matW * 0.5 + 0.002 * S), 0.006 * S, bumperZ);
    animGroup.add(bumper);
  }

  const treadGeo = makeRoundedBox(0.11 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const treadXs = [-L.matW * 0.26, 0, L.matW * 0.26];
  for (const [ti, tx] of treadXs.entries()) {
    const frontZ = isHalfMoon ? L.matD * 0.46 * Math.sqrt(Math.max(0.25, 1 - (tx / (L.matW * 0.5)) ** 2)) : L.matD * 0.5 - L.borderW * 0.45;
    const tF = makeMesh(`doormat_tread_f_${ti + 1}`, treadGeo, matIron);
    tF.position.set(tx, L.baseH + 0.004 * S, isHalfMoon ? -L.matD * 0.5 + frontZ * 1.92 : frontZ);
    const tB = makeMesh(`doormat_tread_b_${ti + 1}`, treadGeo, matIron);
    tB.position.set(tx, L.baseH + 0.004 * S, -L.matD * 0.5 + L.borderW * 0.45);
    animGroup.add(tF, tB);
  }
  treadGeo.dispose();

  const ledW = isHalfMoon ? L.matW * 0.34 : L.matW * 0.52;
  const ledGeo = makeRoundedBox(ledW, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  const ledF = makeMesh('doormat_led_strip_f', ledGeo, matGlow, false);
  ledF.position.set(0, L.baseH * 0.72, L.matD * 0.5 + 0.002 * S);
  const ledB = makeMesh('doormat_led_strip_b', ledGeo, matGlow, false);
  ledB.position.set(0, L.baseH * 0.72, -L.matD * 0.5 - 0.002 * S);
  animGroup.add(ledF, ledB);
  ledGeo.dispose();

  const rearTag = markNamedPart(makeMesh(
    'doormat_rear_tag',
    bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.6)),
    matBrass
  ));
  rearTag.position.set(-L.matW * 0.18, L.baseH + 0.006 * S, -L.matD * 0.5 + L.borderW * 0.42);
  animGroup.add(rearTag);

  const keyX = -L.matW * 0.36;
  const keyZ = -L.matD * 0.5 + L.borderW * 0.38;
  const keyBowGeo = new THREE.TorusGeometry(L.rKeyBow, 0.0038 * S, 6, 12);
  const keyBow = makeMesh('doormat_spare_key_bow', keyBowGeo, matBrass);
  keyBow.rotation.x = Math.PI * 0.5;
  keyBow.position.set(keyX, L.baseH + 0.008 * S, keyZ);
  const keyBlade = makeMesh(
    'doormat_spare_key_blade',
    bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.6)),
    matBrass
  );
  keyBlade.position.set(keyX + 0.028 * S, L.baseH + 0.008 * S, keyZ);
  animGroup.add(keyBow, keyBlade);
  keyBowGeo.dispose();

  const matWelcomeDecal = makeCanvasDecal('mat_doormat_welcome_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 18, w - 40, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 32, w - 68, h - 64);

    ctx2d.fillStyle = pal.ink;
    for (const [cx, cy] of [[48, 46], [w - 48, 46], [48, h - 46], [w - 48, h - 46]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 10);
      ctx2d.lineTo(cx + 10, cy);
      ctx2d.lineTo(cx, cy + 10);
      ctx2d.lineTo(cx - 10, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.font = '900 76px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELCOME', w * 0.5, h * 0.45, w - 96);

    ctx2d.font = '700 24px sans-serif';
    ctx2d.fillText('HOME SWEET HOME', w * 0.5, h * 0.72, w - 140);
  }, { width: 512, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.35 });

  const decalW = isHalfMoon ? L.coirW * 0.66 : L.coirW * 0.84;
  const decalH = isHalfMoon ? L.coirD * 0.52 : L.coirD * 0.74;
  const decalOffV = isHalfMoon ? 0.055 * S : 0;
  mountSurfaceDecal('doormat_welcome_stencil', coirPadMesh, matWelcomeDecal, [decalW, decalH], {
    face: '+y',
    offsetUV: [0, decalOffV],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasBorderHardware) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.068 * S, 0.005 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const cornerCoords = isHalfMoon
      ? [
          [L.matW * 0.5 - 0.042 * S, -L.matD * 0.5 + 0.042 * S],
          [-L.matW * 0.5 + 0.042 * S, -L.matD * 0.5 + 0.042 * S],
          [L.matW * 0.34, L.matD * 0.20],
          [-L.matW * 0.34, L.matD * 0.20]
        ]
      : [
          [L.matW * 0.5 - 0.034 * S, L.matD * 0.5 - 0.034 * S],
          [-L.matW * 0.5 + 0.034 * S, L.matD * 0.5 - 0.034 * S],
          [L.matW * 0.5 - 0.034 * S, -L.matD * 0.5 + 0.034 * S],
          [-L.matW * 0.5 + 0.034 * S, -L.matD * 0.5 + 0.034 * S]
        ];

    for (const [ci, [cx, cz]] of cornerCoords.entries()) {
      const br = makeMesh(`doormat_corner_bracket_${ci + 1}`, bracketGeo, matIron);
      br.position.set(cx, L.baseH + 0.007 * S, cz);
      animGroup.add(br);

      const rv1 = makeMesh(`doormat_rivet_${ci * 2 + 1}`, rivetGeo, matBrass);
      rv1.position.set(cx - 0.016 * S, L.baseH + 0.014 * S, cz - 0.016 * S);
      const rv2 = makeMesh(`doormat_rivet_${ci * 2 + 2}`, rivetGeo, matBrass);
      rv2.position.set(cx + 0.016 * S, L.baseH + 0.014 * S, cz + 0.016 * S);
      animGroup.add(rv1, rv2);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    const scraperX = L.matW * 0.5 - 0.024 * S;
    const scraperZ1 = isHalfMoon ? -L.matD * 0.44 : -L.matD * 0.26;
    const scraperZ2 = isHalfMoon ? -L.matD * 0.14 : L.matD * 0.26;
    const scraperTopY = L.baseH + 0.056 * S;
    makeStrutBetween('doormat_scraper_post_b', [scraperX, L.baseH * 0.4, scraperZ1], [scraperX, scraperTopY, scraperZ1], L.rScraperPost, matIron, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('doormat_scraper_post_f', [scraperX, L.baseH * 0.4, scraperZ2], [scraperX, scraperTopY, scraperZ2], L.rScraperPost, matIron, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('doormat_scraper_bar', [scraperX, scraperTopY - 0.004 * S, scraperZ1], [scraperX, scraperTopY - 0.004 * S, scraperZ2], [0.008 * S, 0.008 * S], matBrass, { parent: animGroup, embed: 0.006 * S });

    const brushLen = Math.abs(scraperZ2 - scraperZ1) * 0.84;
    const scraperBrush = markNamedPart(makeMesh(
      'doormat_scraper_brush',
      makeRoundedBox(0.022 * S, 0.020 * S, brushLen, 0.005 * S, 1, 2.4),
      matPiping
    ));
    scraperBrush.position.set(scraperX - 0.010 * S, L.baseH + 0.028 * S, (scraperZ1 + scraperZ2) * 0.5);
    animGroup.add(scraperBrush);
  }

  addSocket('top_stack', animGroup, [0, L.coirTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.matD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_doormat_main',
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