// Asset: french_curve_template | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'french_curve_template',
  name: 'French Curve Drafting Template',
  pack: 'science_edu',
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
  affordances: ['web3d_showcase', 'precision_drafting_tool', 'customizable_colorway'],
  sceneTags: ['drafting', 'geometry', 'french_curve', 'template', 'science', 'edu', 'studio', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor above the French curve template for educational callout labels or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_acrylic',
      options: ['amber_acrylic', 'cobalt_draft', 'studio_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    templateThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.042,
      min: 0.028,
      max: 0.062,
      step: 0.006
    },
    hasCompanionSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBacklightBar: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Studio Set',
      values: {
        colorway: 'amber_acrylic',
        accentColor: '',
        templateThickness: 0.042,
        hasCompanionSet: true,
        hasBacklightBar: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimal Single Curve',
      values: {
        colorway: 'cobalt_draft',
        accentColor: '',
        templateThickness: 0.028,
        hasCompanionSet: false,
        hasBacklightBar: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Brass Master Set',
      values: {
        colorway: 'studio_brass',
        accentColor: '',
        templateThickness: 0.062,
        hasCompanionSet: true,
        hasBacklightBar: true,
        nightMode: false,
        scale: 1.18
      }
    },
    night_or_state: {
      label: 'Backlit Drafting Night',
      values: {
        colorway: 'cobalt_draft',
        accentColor: '#00E5FF',
        templateThickness: 0.048,
        hasCompanionSet: true,
        hasBacklightBar: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Solo Backlit Brass Curve',
      values: {
        colorway: 'studio_brass',
        accentColor: '#FF9E2C',
        templateThickness: 0.054,
        hasCompanionSet: false,
        hasBacklightBar: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'brass_drafting_compass',
    'architect_scale_ruler',
    'acrylic_protractor_set',
    'mechanical_drafting_pencil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_acrylic', 'cobalt_draft', 'studio_brass'], 'amber_acrylic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const templateThickness = clamp(options.templateThickness, 0.028, 0.062, 0.042);
  const hasCompanionSet = options.hasCompanionSet !== undefined ? Boolean(options.hasCompanionSet) : true;
  const hasBacklightBar = options.hasBacklightBar !== undefined ? Boolean(options.hasBacklightBar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    templateThickness,
    hasCompanionSet,
    hasBacklightBar,
    nightMode,
    scale: S
  });

  const PALETTES = {
    amber_acrylic: {
      curve: '#E89B3C',
      companion: '#4A90B8',
      metal: '#D4A24C',
      darkMetal: '#353C46',
      plinth: '#262B33',
      matDeck: '#2E5B52',
      glass: '#AEE4FF',
      glow: '#FF9E2C'
    },
    cobalt_draft: {
      curve: '#2F6FD6',
      companion: '#DCE4EC',
      metal: '#B8C4D0',
      darkMetal: '#2E3540',
      plinth: '#222730',
      matDeck: '#2A3F54',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    studio_brass: {
      curve: '#C99B49',
      companion: '#3B6E5C',
      metal: '#E2B85A',
      darkMetal: '#3A3530',
      plinth: '#2B2520',
      matDeck: '#3A4A42',
      glass: '#C4ECFF',
      glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_acrylic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const plinthW = 0.90 * S;
  const plinthH = 0.145 * S;
  const plinthD = 0.50 * S;
  const footH = 0.024 * S;
  const deckY = footH + plinthH;
  const curveThick = templateThickness * S;
  const curveCenterY = deckY + 0.44 * S;
  const curveCenterZ = 0.04 * S;
  const curveHalfH = 0.37 * S;
  const companionZ = -0.105 * S;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    footH,
    deckY,
    curveThick,
    curveCenterY,
    curveCenterZ,
    curveHalfH,
    companionZ,
    hasCompanionSet: hasCompanionSet ? 1 : 0,
    hasBacklightBar: hasBacklightBar ? 1 : 0
  });

  const matCurve = makeMat('mat_curve_body', 'primary_surface', {
    color: pal.curve,
    roughness: 0.16,
    metalness: 0.08,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.10
  });
  const matCompanion = makeMat('mat_curve_companion', 'secondary_trim', {
    color: pal.companion,
    roughness: 0.34,
    metalness: 0.08,
    hdrClearcoat: 0.48
  });
  const matMetal = makeMat('mat_draft_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_draft_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_draft_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matDeck = makeMat('mat_draft_cutting_deck', 'wood_natural', {
    color: pal.matDeck,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_draft_loupe_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_draft_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_acrylic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curve_body) matByName.mat_curve_body.color.set(p.curve);
    if (matByName.mat_curve_companion) matByName.mat_curve_companion.color.set(p.companion);
    if (matByName.mat_draft_metal) matByName.mat_draft_metal.color.set(p.metal);
    if (matByName.mat_draft_dark_metal) matByName.mat_draft_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_draft_plinth) matByName.mat_draft_plinth.color.set(p.plinth);
    if (matByName.mat_draft_cutting_deck) matByName.mat_draft_cutting_deck.color.set(p.matDeck);
    if (matByName.mat_draft_loupe_glass) matByName.mat_draft_loupe_glass.color.set(p.glass);
    if (matByName.mat_draft_glow) {
      matByName.mat_draft_glow.color.set(gHex);
      setDayEmissive(matByName.mat_draft_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_draft_glow, gHex, 1.45);
    }
    if (matByName.mat_plaque_decal) {
      setDayEmissive(matByName.mat_plaque_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_plaque_decal, gHex, 1.20);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('drafting_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRecessedPanel(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.82, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('drafting_cutting_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY + 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.6));
  const plaqueHousing = markNamedPart(makeMesh('drafting_plaque_bezel', plaqueHousingGeo, matDarkMetal));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueHousingGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BURMESTER NO.17', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('FRENCH CURVE  ·  SCALE 1:1', w * 0.5, h * 0.72, w - 56);
  }, {
    width: 512,
    height: 160,
    roughness: 0.28,
    metalness: 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  mountSurfaceDecal('drafting_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = makeRecessedPanel(0.42 * S, 0.085 * S, 0.034 * S, 0.018 * S, 0.016 * S, 0.005 * S);
  const rearPlate = makeMesh('plinth_rear_spec_bay', rearPlateGeo, matDarkMetal);
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const outerControl = [
    [-0.35, 0.14],
    [-0.31, -0.02],
    [-0.17, -0.08],
    [-0.04, -0.18],
    [0.05, -0.33],
    [0.24, -0.34],
    [0.34, -0.20],
    [0.28, -0.04],
    [0.14, 0.05],
    [0.22, 0.22],
    [0.12, 0.34],
    [-0.08, 0.37],
    [-0.27, 0.31]
  ].map(([x, y]) => new THREE.Vector3(x * S, y * S, 0));

  const outerSpline = new THREE.CatmullRomCurve3(outerControl, true, 'centripetal');
  const outerPts = outerSpline.getPoints(48).map((p) => [p.x, p.y]);

  const holeUpperPts = [];
  for (let i = 0; i < 20; i++) {
    const a = -(i / 20) * Math.PI * 2;
    const rx = 0.095 * S * (1 + 0.08 * Math.cos(a - 0.6));
    const ry = 0.084 * S;
    holeUpperPts.push([-0.14 * S + Math.cos(a) * rx, 0.16 * S + Math.sin(a) * ry]);
  }

  const holeLowerPts = [];
  const rotLo = -0.24;
  for (let i = 0; i < 16; i++) {
    const a = -(i / 16) * Math.PI * 2;
    const lx = Math.cos(a) * 0.068 * S;
    const ly = Math.sin(a) * 0.050 * S;
    holeLowerPts.push([
      0.16 * S + lx * Math.cos(rotLo) - ly * Math.sin(rotLo),
      -0.19 * S + lx * Math.sin(rotLo) + ly * Math.cos(rotLo)
    ]);
  }

  const curveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.curveThick, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 3,
    smoothBevel: true,
    holes: [holeUpperPts, holeLowerPts]
  }));
  const heroCurveMesh = markNamedPart(makeMesh('french_curve_hero', curveGeo, matCurve));
  heroCurveMesh.position.set(0, L.curveCenterY, L.curveCenterZ);
  animGroup.add(heroCurveMesh);
  curveGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_curve_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const rIn = i % 3 === 0 ? w * 0.28 : w * 0.32;
      const rOut = w * 0.36;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(ang) * rIn, h * 0.5 + Math.sin(ang) * rIn);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * rOut, h * 0.5 + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R24 · MM', w * 0.5, h * 0.5, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.10, clipCircle: true });
  mountSurfaceDecal('french_curve_scale_marking', heroCurveMesh, matScaleDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0.005 * S, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.034 * S, 0.012 * S],
    [0.018 * S, 0.022 * S],
    [0.028 * S, 0.044 * S],
    [0.024 * S, 0.056 * S],
    [0, 0.058 * S]
  ], 16);
  const liftKnob = markNamedPart(makeMesh('curve_lift_knob', knobGeo, matMetal));
  liftKnob.rotation.x = Math.PI * 0.5;
  liftKnob.position.set(-0.005 * S, L.curveCenterY + 0.012 * S, L.curveCenterZ + L.curveThick * 0.5 - 0.006 * S);
  animGroup.add(liftKnob);
  knobGeo.dispose();

  const rLoupe = 0.052 * S;
  const loupePosX = 0.115 * S;
  const loupePosY = L.curveCenterY + 0.23 * S;
  const loupeRingGeo = new THREE.TorusGeometry(rLoupe, 0.011 * S, 10, 20);
  const loupeRing = markNamedPart(makeMesh('curve_loupe_bezel', loupeRingGeo, matMetal));
  loupeRing.position.set(loupePosX, loupePosY, L.curveCenterZ + L.curveThick * 0.5 + 0.006 * S);
  animGroup.add(loupeRing);
  loupeRingGeo.dispose();

  const loupeGlassGeo = new THREE.CylinderGeometry(rLoupe * 0.90, rLoupe * 0.90, 0.012 * S, 18);
  const loupeGlass = makeMesh('curve_loupe_lens', loupeGlassGeo, matGlass, false);
  loupeGlass.rotation.x = Math.PI * 0.5;
  loupeGlass.position.set(loupePosX, loupePosY, L.curveCenterZ + L.curveThick * 0.5 + 0.006 * S);
  animGroup.add(loupeGlass);
  loupeGlassGeo.dispose();

  const clampLeftH = (L.curveCenterY - 0.035 * S) - L.deckY + 0.024 * S;
  const clampRightH = (L.curveCenterY - 0.305 * S) - L.deckY + 0.024 * S;
  const clampLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, clampLeftH, L.curveThick + 0.048 * S, 0.010 * S, 2, 2.5));
  const clampL = markNamedPart(makeMesh('curve_cradle_l', clampLGeo, matDarkMetal));
  clampL.position.set(-0.22 * S, L.deckY + clampLeftH * 0.5 - 0.010 * S, L.curveCenterZ);
  animGroup.add(clampL);
  clampLGeo.dispose();

  const clampRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, clampRightH, L.curveThick + 0.048 * S, 0.010 * S, 2, 2.5));
  const clampR = markNamedPart(makeMesh('curve_cradle_r', clampRGeo, matDarkMetal));
  clampR.position.set(0.15 * S, L.deckY + clampRightH * 0.5 - 0.010 * S, L.curveCenterZ);
  animGroup.add(clampR);
  clampRGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.022 * S, 0.018 * S],
    [0.022 * S, 0.030 * S],
    [0, 0.032 * S]
  ], 14);
  for (const [tag, tx, ty] of [['l', -0.22 * S, L.deckY + clampLeftH - 0.038 * S], ['r', 0.15 * S, L.deckY + clampRightH - 0.036 * S]]) {
    const thumb = makeMesh(`cradle_thumbscrew_${tag}`, thumbGeo, matMetal);
    thumb.rotation.x = Math.PI * 0.5;
    thumb.position.set(tx, ty, L.curveCenterZ + L.curveThick * 0.5 + 0.016 * S);
    animGroup.add(thumb);
  }
  thumbGeo.dispose();

  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const rearFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.064 * S, 0.008 * S, 2, 2.4));
  const rearAnchorSpecs = [
    ['l', -0.20 * S, L.curveCenterY + 0.25 * S, -0.22 * S, -0.175 * S],
    ['r', 0.14 * S, L.curveCenterY - 0.06 * S, 0.18 * S, -0.175 * S]
  ];
  for (const [tag, bx, by, fx, fz] of rearAnchorSpecs) {
    const boss = makeMesh(`curve_rear_boss_${tag}`, rearBossGeo, matMetal);
    boss.position.set(bx, by, L.curveCenterZ - L.curveThick * 0.5 - 0.008 * S);
    animGroup.add(boss);

    const anchorFoot = makeMesh(`plinth_rear_anchor_${tag}`, rearFootGeo, matDarkMetal);
    anchorFoot.position.set(fx, L.deckY + 0.010 * S, fz);
    animGroup.add(anchorFoot);

    makeStrutBetween(
      `curve_easel_strut_${tag}`,
      [bx, by, L.curveCenterZ - L.curveThick * 0.5 - 0.012 * S],
      [fx, L.deckY + 0.014 * S, fz],
      [0.013 * S, 0.016 * S],
      matMetal,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
  }
  rearBossGeo.dispose();
  rearFootGeo.dispose();

  if (hasBacklightBar) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.030 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const railMesh = markNamedPart(makeMesh('backlight_rail_housing', railGeo, matDarkMetal));
    railMesh.position.set(0, L.deckY + 0.014 * S, L.curveCenterZ + 0.088 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const stripGeo = makeRoundedBox(0.61 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const stripMesh = makeMesh('backlight_led_strip', stripGeo, matGlow, false);
    stripMesh.position.set(0, L.deckY + 0.028 * S, L.curveCenterZ + 0.088 * S);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.064 * S, 0.008 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`backlight_endcap_${sx > 0 ? 'l' : 'r'}`, capGeo, matMetal);
      cap.position.set(sx * 0.345 * S, L.deckY + 0.016 * S, L.curveCenterZ + 0.088 * S);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.14 * S, L.curveCenterY + 0.16 * S, L.curveCenterZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const reticleGem = makeMesh(
      'calibration_reticle_gem',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
      matGlow,
      false
    );
    reticleGem.userData.allowFloat = true;
    const reticleRing = makeMesh(
      'calibration_reticle_ring',
      new THREE.TorusGeometry(0.056 * S, 0.007 * S, 8, 20),
      matMetal,
      false
    );
    reticleRing.rotation.set(0.35, 0, 0.2);
    reticleRing.userData.allowFloat = true;
    corePivot.add(reticleGem, reticleRing);
  }

  if (hasCompanionSet) {
    const miniOuterPts = outerPts.map(([x, y]) => [-x * 0.62, y * 0.62]);
    const miniHolePts = holeUpperPts.map(([x, y]) => [-x * 0.58, y * 0.58]);
    const miniCurveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(miniOuterPts, L.curveThick * 0.78, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 2,
      smoothBevel: true,
      holes: [miniHolePts]
    }));
    const miniCurve = markNamedPart(makeMesh('french_curve_companion', miniCurveGeo, matCompanion));
    miniCurve.position.set(0.06 * S, L.deckY + 0.25 * S, L.companionZ);
    animGroup.add(miniCurve);
    miniCurveGeo.dispose();

    const miniCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.056 * S, 0.068 * S, 0.009 * S, 2, 2.4));
    const miniCradle = makeMesh('companion_cradle_block', miniCradleGeo, matDarkMetal);
    miniCradle.position.set(0.06 * S, L.deckY + 0.022 * S, L.companionZ);
    animGroup.add(miniCradle);
    miniCradleGeo.dispose();

    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.022 * S, 0.060 * S, 0.006 * S, 2, 2.4));
    const penTray = markNamedPart(makeMesh('drafting_pen_tray', trayGeo, matMetal));
    penTray.position.set(-0.20 * S, L.deckY + 0.009 * S, 0.18 * S);
    animGroup.add(penTray);
    trayGeo.dispose();

    const rPencil = 0.013 * S;
    const pencilBodyGeo = new THREE.CylinderGeometry(rPencil, rPencil, 0.24 * S, 8);
    const pencilBody = markNamedPart(makeMesh('drafting_pencil_body', pencilBodyGeo, matDarkMetal));
    pencilBody.rotation.z = Math.PI * 0.5;
    pencilBody.position.set(-0.20 * S, L.deckY + 0.028 * S, 0.18 * S);
    animGroup.add(pencilBody);
    pencilBodyGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0],
      [rPencil, 0],
      [rPencil * 0.65, 0.026 * S],
      [0.003 * S, 0.048 * S],
      [0, 0.052 * S]
    ], 12);
    const pencilTip = makeMesh('drafting_pencil_tip', tipGeo, matMetal);
    pencilTip.rotation.z = -Math.PI * 0.5;
    pencilTip.position.set(-0.08 * S, L.deckY + 0.028 * S, 0.18 * S);
    animGroup.add(pencilTip);
    tipGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [rPencil * 0.92, 0],
      [rPencil * 0.92, 0.032 * S],
      [0, 0.036 * S]
    ], 12);
    const pencilCap = makeMesh('drafting_pencil_cap', capGeo, matMetal);
    pencilCap.rotation.z = Math.PI * 0.5;
    pencilCap.position.set(-0.32 * S, L.deckY + 0.028 * S, 0.18 * S);
    animGroup.add(pencilCap);
    capGeo.dispose();

    const clipGeo = makeRoundedBox(0.068 * S, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.2);
    const pencilClip = makeMesh('drafting_pencil_clip', clipGeo, matMetal);
    pencilClip.position.set(-0.275 * S, L.deckY + 0.043 * S, 0.18 * S);
    animGroup.add(pencilClip);
    clipGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.curveCenterY + L.curveHalfH + 0.14 * S, L.curveCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_french_curve_showcase',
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