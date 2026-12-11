// Asset: transparent_french_curve | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'transparent_french_curve',
  name: 'Transparent French Curve',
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
  affordances: ['web3d_showcase', 'drafting_instrument', 'customizable_colorway'],
  sceneTags: ['drafting', 'french_curve', 'geometry', 'acrylic', 'transparent', 'architecture', 'science_edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating annotation anchor above the drafting curve showcase'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'optical_cyan',
      options: ['optical_cyan', 'emerald_architect', 'amber_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curveThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.042,
      min: 0.030,
      max: 0.060,
      step: 0.005
    },
    hasCompanionCurve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDraftingPen: {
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
      label: 'Optical Cyan Drafting Set',
      values: { colorway: 'optical_cyan', accentColor: '', curveThickness: 0.042, hasCompanionCurve: true, hasDraftingPen: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Minimal Curve',
      values: { colorway: 'emerald_architect', accentColor: '', curveThickness: 0.030, hasCompanionCurve: false, hasDraftingPen: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Architect Studio Set',
      values: { colorway: 'amber_studio', accentColor: '', curveThickness: 0.060, hasCompanionCurve: true, hasDraftingPen: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Light-Table Curve',
      values: { colorway: 'optical_cyan', accentColor: '#00E5FF', curveThickness: 0.045, hasCompanionCurve: true, hasDraftingPen: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Emerald Pen & Curve Rig',
      values: { colorway: 'emerald_architect', accentColor: '#3FB950', curveThickness: 0.050, hasCompanionCurve: false, hasDraftingPen: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'architect_drafting_compass',
    'transparent_protractor_set',
    'brass_vernier_caliper',
    'architectural_scale_ruler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['optical_cyan', 'emerald_architect', 'amber_studio'], 'optical_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curveThickness = clamp(options.curveThickness, 0.030, 0.060, 0.042);
  const hasCompanionCurve = options.hasCompanionCurve !== undefined ? Boolean(options.hasCompanionCurve) : true;
  const hasDraftingPen = options.hasDraftingPen !== undefined ? Boolean(options.hasDraftingPen) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, curveThickness, hasCompanionCurve, hasDraftingPen, nightMode, scale: S
  });

  const PALETTES = {
    optical_cyan: {
      acrylic: '#8FD3F4',
      companion: '#6BC2EC',
      plinth: '#262C36',
      deck: '#B8C4D0',
      metal: '#D4A24C',
      penBody: '#2F3640',
      glow: '#00E5FF'
    },
    emerald_architect: {
      acrylic: '#7CE0B0',
      companion: '#54C792',
      plinth: '#5C3D24',
      deck: '#C4CDD6',
      metal: '#B8C4D0',
      penBody: '#2E6F40',
      glow: '#3FB950'
    },
    amber_studio: {
      acrylic: '#F2C06B',
      companion: '#E5A84B',
      plinth: '#2B2420',
      deck: '#9CA6B2',
      metal: '#E2B45A',
      penBody: '#3A322D',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.optical_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.024 * S;
  const plinthW = 0.96 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = footH + plinthH;
  const plateD = curveThickness * S;
  const curveCenterY = plinthTopY + 0.415 * S;
  const curveZ = 0.025 * S;
  const compZ = -0.115 * S;
  const penY = plinthTopY + 0.032 * S;
  const penZ = 0.175 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY, plateD,
    curveCenterY, curveZ, compZ, penY, penZ,
    hasCompanionCurve, hasDraftingPen
  });

  const matAcrylic = makeMat('mat_curve_acrylic', 'glass_clear', {
    color: pal.acrylic,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.54,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.06
  });
  const matCompanionAcrylic = makeMat('mat_companion_acrylic', 'glass_clear', {
    color: pal.companion,
    roughness: 0.11,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 0.82,
    hdrClearcoatRoughness: 0.08
  });
  const matPlinth = makeMat('mat_drafting_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    microKind: colorway === 'emerald_architect' ? 'wood' : 'rubber'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#1D2129',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matDeck = makeMat('mat_deck_aluminum', 'primary_surface', {
    color: pal.deck,
    roughness: 0.34,
    metalness: 0.42,
    hdrMetalness: 0.78
  });
  const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matPenBody = makeMat('mat_pen_barrel', 'primary_surface', {
    color: pal.penBody,
    roughness: 0.46,
    metalness: 0.08,
    microKind: 'knurled_grip'
  });
  const matGlow = makeMat('mat_calibration_glow', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.optical_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curve_acrylic) matByName.mat_curve_acrylic.color.set(p.acrylic);
    if (matByName.mat_companion_acrylic) matByName.mat_companion_acrylic.color.set(p.companion);
    if (matByName.mat_drafting_plinth) matByName.mat_drafting_plinth.color.set(p.plinth);
    if (matByName.mat_deck_aluminum) matByName.mat_deck_aluminum.color.set(p.deck);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
    if (matByName.mat_pen_barrel) matByName.mat_pen_barrel.color.set(p.penBody);
    if (matByName.mat_calibration_glow) {
      matByName.mat_calibration_glow.color.set(gHex);
      setDayEmissive(matByName.mat_calibration_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_calibration_glow, gHex, 1.45);
    }
  });

  const smoothClosedLoop = (pts, passes = 2) => {
    let cur = pts;
    for (let p = 0; p < passes; p++) {
      const next = [];
      const n = cur.length;
      for (let i = 0; i < n; i++) {
        const a = cur[i];
        const b = cur[(i + 1) % n];
        next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
        next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      cur = next;
    }
    return cur;
  };

  // --- 1. Drafting Plinth, Feet, Deck Trim & Edge-Light Bar ---
  const plinth = markNamedPart(makeMesh(
    'drafting_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
    matPlinth
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.10 * S, 0.008 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckTrim = makeMesh(
    'plinth_deck_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.90, 0.014 * S, L.plinthD * 0.84, 0.006 * S, 2, 2.6)),
    matDeck
  );
  deckTrim.position.set(0, L.plinthTopY + 0.002 * S, 0);
  animGroup.add(deckTrim);

  const ledBar = markNamedPart(makeMesh(
    'plinth_led_bar',
    makeRoundedBox(0.56 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.4),
    matGlow,
    false
  ));
  ledBar.position.set(0, L.plinthTopY + 0.009 * S, L.curveZ);
  animGroup.add(ledBar);

  // Front Spec Plaque via mountOnBounds + mountSurfaceDecal
  const plaqueBezel = markNamedPart(makeMesh(
    'showcase_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6)),
    matMetal
  ));
  mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_curve_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F0F6FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRENCH CURVE · NO.17', w * 0.5, h * 0.46, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('OPTICAL ACRYLIC · 1:1', w * 0.5, h * 0.78, w - 48);
  }, {
    width: 512, height: 144, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 2. Primary Transparent Burmester French Curve (2 Cutout Holes) ---
  const rawOuter = [
    [-0.08, 0.42], [-0.22, 0.40], [-0.32, 0.32], [-0.36, 0.20], [-0.34, 0.08],
    [-0.26, -0.01], [-0.16, -0.06], [-0.12, -0.14], [-0.17, -0.23],
    [-0.26, -0.30], [-0.31, -0.36], [-0.26, -0.41], [-0.16, -0.41],
    [-0.04, -0.37], [0.08, -0.32], [0.21, -0.34], [0.31, -0.31], [0.35, -0.22],
    [0.34, -0.10], [0.28, 0.02], [0.20, 0.14], [0.14, 0.26], [0.08, 0.36], [0.00, 0.41]
  ].map(([x, y]) => [x * S, y * S]);

  const rawHoleUpper = [
    [-0.10, 0.30], [-0.01, 0.26], [0.01, 0.17], [-0.05, 0.09],
    [-0.16, 0.09], [-0.23, 0.16], [-0.22, 0.25]
  ].map(([x, y]) => [x * S, y * S]);

  const rawHoleLower = [
    [0.14, -0.08], [0.22, -0.13], [0.21, -0.22],
    [0.11, -0.25], [0.01, -0.21], [0.02, -0.12]
  ].map(([x, y]) => [x * S, y * S]);

  const outerLoop = smoothClosedLoop(rawOuter, 2);
  const holeUpperLoop = smoothClosedLoop(rawHoleUpper, 2);
  const holeLowerLoop = smoothClosedLoop(rawHoleLower, 2);

  const heroCurveGeo = makeBeveledExtrude(outerLoop, L.plateD, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.005 * S,
    cornerSegments: 2,
    bevelSegments: 3,
    smoothBevel: true,
    holes: [holeUpperLoop, holeLowerLoop]
  });
  const heroCurve = markNamedPart(makeMesh('hero_french_curve', heroCurveGeo, matAcrylic));
  heroCurve.position.set(0, L.curveCenterY, L.curveZ);
  animGroup.add(heroCurve);
  heroCurveGeo.dispose();

  // Printed Drafting Calibration Markings (Front & Back on solid central bridge)
  const matScaleDecal = makeCanvasDecal('mat_curve_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.26);
    ctx2d.lineTo(w - 28, h * 0.26);
    ctx2d.stroke();
    for (let i = 0; i <= 12; i++) {
      const tx = 34 + (i / 12) * (w - 68);
      const tickH = i % 4 === 0 ? 34 : (i % 2 === 0 ? 22 : 14);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.26);
      ctx2d.lineTo(tx, h * 0.26 + tickH);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.68, 52, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('R15 · R30 · R50', w * 0.5, h * 0.72, w - 48);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BURMESTER 17', w * 0.5, h * 0.90, w - 48);
  }, {
    width: 512, height: 256, transparent: true, alphaTest: 0.15, roughness: 0.25, metalness: 0.10
  });
  mountSurfaceDecal('curve_scale_decal_front', heroCurve, matScaleDecal, [0.13 * S, 0.085 * S], {
    face: '+z', offsetUV: [0.065 * S, 0.015 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('curve_scale_decal_back', heroCurve, matScaleDecal, [0.13 * S, 0.085 * S], {
    face: '-z', offsetUV: [-0.065 * S, 0.015 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Brass Finger-Lift Knob + Rear Nut + Calibration Grommets
  const liftKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S], [0.013 * S, 0.012 * S],
    [0.013 * S, 0.026 * S], [0.024 * S, 0.030 * S], [0.024 * S, 0.044 * S],
    [0.018 * S, 0.050 * S], [0, 0.050 * S]
  ], 16);
  const liftKnob = markNamedPart(makeMesh('curve_lift_knob', liftKnobGeo, matMetal));
  liftKnob.rotation.x = Math.PI * 0.5;
  liftKnob.position.set(-0.045 * S, L.curveCenterY + 0.005 * S, L.curveZ + L.plateD * 0.5 - 0.006 * S);
  animGroup.add(liftKnob);
  liftKnobGeo.dispose();

  const liftNutGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S], [0.014 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const liftNut = makeMesh('curve_lift_nut', liftNutGeo, matMetal);
  liftNut.rotation.x = -Math.PI * 0.5;
  liftNut.position.set(-0.045 * S, L.curveCenterY + 0.005 * S, L.curveZ - L.plateD * 0.5 + 0.006 * S);
  animGroup.add(liftNut);
  liftNutGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16);
  for (const [gName, gx, gy] of [
    ['curve_grommet_top', -0.275 * S, 0.255 * S],
    ['curve_grommet_bot', 0.275 * S, -0.225 * S]
  ]) {
    const gMesh = makeMesh(gName, grommetGeo, matMetal);
    gMesh.position.set(gx, L.curveCenterY + gy, L.curveZ);
    gMesh.scale.set(1, 1, Math.max(1.0, (L.plateD + 0.008 * S) / (0.011 * S)));
    animGroup.add(gMesh);
  }
  grommetGeo.dispose();

  // --- 3. Dual Brass Cradle Clamps & Rear Easel Support Strut ---
  const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, L.plateD + 0.056 * S, 0.007 * S, 2, 2.6));
  const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.018 * S, 0.005 * S, 2, 2.6));
  const thumbGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 10);

  for (const [tag, cx] of [['l', -0.21 * S], ['r', 0.21 * S]]) {
    const cBase = markNamedPart(makeMesh(`clamp_base_${tag}`, clampBaseGeo, matMetal));
    cBase.position.set(cx, L.plinthTopY + 0.014 * S, L.curveZ);
    animGroup.add(cBase);

    const jawF = makeMesh(`clamp_jaw_f_${tag}`, clampJawGeo, matMetal);
    jawF.position.set(cx, L.plinthTopY + 0.044 * S, L.curveZ + L.plateD * 0.5 + 0.006 * S);
    const jawB = makeMesh(`clamp_jaw_b_${tag}`, clampJawGeo, matMetal);
    jawB.position.set(cx, L.plinthTopY + 0.044 * S, L.curveZ - L.plateD * 0.5 - 0.006 * S);
    animGroup.add(jawF, jawB);

    const knob = makeMesh(`clamp_knob_${tag}`, thumbGeo, matDeck);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(cx, L.plinthTopY + 0.046 * S, L.curveZ + L.plateD * 0.5 + 0.022 * S);
    animGroup.add(knob);
  }
  clampBaseGeo.dispose();
  clampJawGeo.dispose();
  thumbGeo.dispose();

  const rearBoss = makeMesh(
    'rear_easel_boss',
    bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
    matMetal
  );
  rearBoss.position.set(0.06 * S, L.curveCenterY - 0.03 * S, L.curveZ - L.plateD * 0.5 - 0.006 * S);
  animGroup.add(rearBoss);

  makeStrutBetween(
    'rear_easel_strut',
    [0.06 * S, L.plinthTopY - 0.005 * S, -0.21 * S],
    [0.06 * S, L.curveCenterY - 0.03 * S, L.curveZ - L.plateD * 0.5 - 0.005 * S],
    [0.014 * S, 0.011 * S],
    matMetal,
    { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );

  // --- 4. Floating Calibration Core Prism & Degree Reticle Ring ---
  const coreY = L.curveCenterY + 0.195 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.11 * S, coreY, L.curveZ], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
  }));
  const coreMesh = makeMesh('calibration_core_prism', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);

  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [-0.11 * S, coreY, L.curveZ], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const reticleGeo = new THREE.TorusGeometry(0.064 * S, 0.0055 * S, 8, 24);
  const reticleMesh = makeMesh('calibration_orbit_ring', reticleGeo, matMetal, false);
  reticleMesh.rotation.set(0.38, 0, 0.22);
  reticleMesh.userData.allowFloat = true;
  ringPivot.add(reticleMesh);
  reticleGeo.dispose();

  // --- 5. Optional Structure: Companion Mini French Curve (Burmester No. 6) ---
  if (L.hasCompanionCurve) {
    const compScale = 0.64 * S;
    const rawCompOuter = [
      [-0.06, 0.34], [-0.20, 0.30], [-0.28, 0.18], [-0.24, 0.04],
      [-0.14, -0.06], [-0.18, -0.20], [-0.22, -0.31], [-0.12, -0.36],
      [0.04, -0.32], [0.20, -0.26], [0.26, -0.14], [0.22, 0.02],
      [0.14, 0.18], [0.06, 0.31]
    ].map(([x, y]) => [x * compScale, y * compScale]);

    const rawCompHole = [
      [-0.04, 0.18], [0.06, 0.12], [0.04, -0.02], [-0.08, -0.02], [-0.14, 0.09]
    ].map(([x, y]) => [x * compScale, y * compScale]);

    const compGeo = makeBeveledExtrude(smoothClosedLoop(rawCompOuter, 2), L.plateD * 0.78, 0.0045 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      cornerSegments: 2,
      bevelSegments: 2,
      smoothBevel: true,
      holes: [smoothClosedLoop(rawCompHole, 2)]
    });
    const compCurve = markNamedPart(makeMesh('companion_french_curve', compGeo, matCompanionAcrylic));
    compCurve.position.set(0.16 * S, L.plinthTopY + 0.245 * S, L.compZ);
    animGroup.add(compCurve);
    compGeo.dispose();

    const compClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, L.plateD * 0.78 + 0.028 * S, 0.005 * S, 2, 2.5));
    for (const [cTag, ccx] of [['l', 0.08 * S], ['r', 0.26 * S]]) {
      const cc = makeMesh(`companion_clamp_${cTag}`, compClampGeo, matMetal);
      cc.position.set(ccx, L.plinthTopY + 0.021 * S, L.compZ);
      animGroup.add(cc);
    }
    compClampGeo.dispose();

    const compGrommet = makeMesh('companion_grommet', new THREE.TorusGeometry(0.013 * S, 0.004 * S, 8, 14), matMetal);
    compGrommet.position.set(0.24 * S, L.plinthTopY + 0.17 * S, L.compZ);
    animGroup.add(compGrommet);
  }

  // --- 6. Optional Structure: Technical Drafting Pen & Cradle Clips ---
  if (L.hasDraftingPen) {
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.034 * S, 0.005 * S, 2, 2.5));
    for (const [pTag, px] of [['l', -0.26 * S], ['r', 0.02 * S]]) {
      const cradle = makeMesh(`pen_cradle_${pTag}`, cradleGeo, matMetal);
      cradle.position.set(px, L.plinthTopY + 0.016 * S, L.penZ);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const barrelGeo = makeLatheProfile([
      [0, -0.24 * S], [0.011 * S, -0.24 * S], [0.013 * S, -0.22 * S],
      [0.013 * S, 0.08 * S], [0.012 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    const penBarrel = markNamedPart(makeMesh('pen_barrel', barrelGeo, matPenBody));
    penBarrel.rotation.z = -Math.PI * 0.5;
    penBarrel.position.set(-0.10 * S, L.penY, L.penZ);
    animGroup.add(penBarrel);
    barrelGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0.08 * S], [0.014 * S, 0.08 * S], [0.014 * S, 0.155 * S], [0.010 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    const penGrip = makeMesh('pen_grip', gripGeo, matDeck);
    penGrip.rotation.z = -Math.PI * 0.5;
    penGrip.position.set(-0.10 * S, L.penY, L.penZ);
    animGroup.add(penGrip);
    gripGeo.dispose();

    const nibGeo = makeLatheProfile([
      [0, 0.170 * S], [0.007 * S, 0.170 * S], [0.004 * S, 0.210 * S], [0.0018 * S, 0.228 * S], [0, 0.228 * S]
    ], 10);
    const penNib = makeMesh('pen_nib_tip', nibGeo, matMetal);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.position.set(-0.10 * S, L.penY, L.penZ);
    animGroup.add(penNib);
    nibGeo.dispose();

    const isoBand = makeMesh('pen_iso_band', new THREE.CylinderGeometry(0.0138 * S, 0.0138 * S, 0.016 * S, 12), matGlow, false);
    isoBand.rotation.z = -Math.PI * 0.5;
    isoBand.position.set(-0.10 * S + 0.068 * S, L.penY, L.penZ);
    animGroup.add(isoBand);

    const penClip = makeMesh('pen_clip', makeRoundedBox(0.11 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matMetal);
    penClip.position.set(-0.24 * S, L.penY + 0.014 * S, L.penZ);
    animGroup.add(penClip);
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('label_anchor', animGroup, [0, L.curveCenterY + 0.52 * S, L.curveZ], [0, 0, 0], {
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