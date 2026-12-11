// Asset: french_curve | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted Burmester #17 French curve drafting showcase with dual cutouts, brass easel stand, vernier turntable & companion drafting tools.

export const meta = {
  id: 'french_curve',
  name: 'Precision French Curve Drafting Set',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'precision_drafting_tool', 'customizable_colorway'],
  sceneTags: ['drafting', 'french_curve', 'geometry', 'architecture', 'science', 'education', 'tool', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top callout anchor above the French curve showcase for UI labels or status badges',
    tool_slot: 'Front drafting tray groove for resting a stylus, pencil, or small drafting accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'drafting_amber',
      options: ['drafting_amber', 'architect_cyan', 'brass_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curveThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.036,
      min: 0.024,
      max: 0.056,
      step: 0.004
    },
    hasDraftingSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMeasurementRail: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Amber Drafting Set',
      values: { colorway: 'drafting_amber', accentColor: '', curveThickness: 0.036, hasDraftingSet: true, hasMeasurementRail: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Studio Curve',
      values: { colorway: 'architect_cyan', accentColor: '', curveThickness: 0.024, hasDraftingSet: false, hasMeasurementRail: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Atelier Suite',
      values: { colorway: 'brass_atelier', accentColor: '', curveThickness: 0.052, hasDraftingSet: true, hasMeasurementRail: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Lightbox Mode',
      values: { colorway: 'architect_cyan', accentColor: '#00E5FF', curveThickness: 0.040, hasDraftingSet: true, hasMeasurementRail: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heavy Brass Solo Curve',
      values: { colorway: 'brass_atelier', accentColor: '#FF9E2C', curveThickness: 0.048, hasDraftingSet: false, hasMeasurementRail: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'architect_t_square_set',
    'brass_drafting_compass',
    'precision_vernier_caliper',
    'studio_cutting_mat_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['drafting_amber', 'architect_cyan', 'brass_atelier'], 'drafting_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curveThickness = clamp(options.curveThickness, 0.024, 0.056, 0.036);
  const hasDraftingSet = options.hasDraftingSet !== undefined ? Boolean(options.hasDraftingSet) : true;
  const hasMeasurementRail = options.hasMeasurementRail !== undefined ? Boolean(options.hasMeasurementRail) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, curveThickness, hasDraftingSet, hasMeasurementRail, nightMode, scale: S
  });

  const PALETTES = {
    drafting_amber: {
      curve: '#E5A13B',
      curveSub: '#C97B2B',
      plinth: '#233B34',
      matDeck: '#2B5B4E',
      metal: '#D4A24C',
      iron: '#363D47',
      rubber: '#252930',
      pencil: '#C93B4B',
      glow: '#FF9E2C'
    },
    architect_cyan: {
      curve: '#4EB6F2',
      curveSub: '#2F6FD6',
      plinth: '#232934',
      matDeck: '#2A3A4E',
      metal: '#B8C4D0',
      iron: '#343B46',
      rubber: '#1E232B',
      pencil: '#2F6FD6',
      glow: '#00E5FF'
    },
    brass_atelier: {
      curve: '#D4A24C',
      curveSub: '#A97834',
      plinth: '#3E2B1E',
      matDeck: '#543A28',
      metal: '#E2B65A',
      iron: '#3A3532',
      rubber: '#262220',
      pencil: '#3B8C5A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.drafting_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const plinthW = 0.96 * S;
  const plinthH = 0.12 * S;
  const plinthD = 0.62 * S;
  const footH = 0.026 * S;
  const deckTopY = footH + plinthH;
  const curveD = curveThickness * S;
  const cradleY = deckTopY + 0.048 * S;
  const cradleZ = -0.02 * S;
  const tiltRad = -0.24;
  const rKnob = 0.026 * S;
  const rTurntable = 0.24 * S;
  const rPencil = 0.013 * S;
  const rLoupe = 0.046 * S;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    footH,
    deckTopY,
    curveD,
    cradleY,
    cradleZ,
    tiltRad,
    rKnob,
    rTurntable,
    rPencil,
    rLoupe
  });

  const isBrassBody = colorway === 'brass_atelier';
  const matCurve = makeMat('mat_fc_curve', isBrassBody ? 'metal_hardware' : 'primary_surface', {
    color: pal.curve,
    roughness: isBrassBody ? 0.24 : 0.14,
    metalness: isBrassBody ? 0.56 : 0.08,
    hdrMetalness: isBrassBody ? 0.90 : 0.12,
    hdrClearcoat: isBrassBody ? 0.25 : 0.82,
    hdrClearcoatRoughness: 0.08
  });
  const matCurveSub = makeMat('mat_fc_curve_sub', isBrassBody ? 'metal_hardware' : 'primary_surface', {
    color: pal.curveSub,
    roughness: isBrassBody ? 0.28 : 0.16,
    metalness: isBrassBody ? 0.54 : 0.08,
    hdrMetalness: isBrassBody ? 0.86 : 0.12,
    hdrClearcoat: isBrassBody ? 0.20 : 0.78
  });
  const matPlinth = makeMat('mat_fc_plinth', isBrassBody ? 'wood_natural' : 'secondary_trim', {
    color: pal.plinth,
    roughness: isBrassBody ? 0.74 : 0.84,
    metalness: 0.03,
    microKind: isBrassBody ? 'wood' : 'rubber'
  });
  const matDeck = makeMat('mat_fc_deck', 'secondary_trim', {
    color: pal.matDeck,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_fc_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_fc_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_fc_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPencil = makeMat('mat_fc_pencil', 'cloth_accent', {
    color: pal.pencil,
    roughness: 0.42,
    metalness: 0.08
  });
  const matLens = makeMat('mat_fc_lens', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
  });
  const matGlow = makeMat('mat_fc_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_fc_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BURMESTER NO.17', 28, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '24px monospace';
    ctx2d.fillText('SPLINE RATIO 1:1  ·  MM', 28, h * 0.72, w - 56);
  }, {
    width: 512,
    height: 160,
    transparent: false,
    roughness: 0.24,
    metalness: 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGridDecal = makeCanvasDecal('mat_fc_grid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(235, 246, 240, 0.36)';
    ctx2d.lineWidth = 2;
    const step = 32;
    for (let x = 24; x <= w - 24; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 20);
      ctx2d.lineTo(x, h - 20);
      ctx2d.stroke();
    }
    for (let y = 20; y <= h - 20; y += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(24, y);
      ctx2d.lineTo(w - 24, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 16, w - 40, h - 32);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ISO 5457  A3', w - 34, h - 28, 180);
  }, { width: 512, height: 320, roughness: 0.76, metalness: 0.04 });

  const matScaleDecal = makeCanvasDecal('mat_fc_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#141921';
    ctx2d.fillStyle = '#141921';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(16, h - 18);
    ctx2d.lineTo(w - 16, h - 18);
    ctx2d.stroke();
    for (let i = 0; i <= 20; i++) {
      const x = 20 + ((w - 40) * i) / 20;
      const tickH = i % 5 === 0 ? 34 : 18;
      ctx2d.lineWidth = i % 5 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x, h - 18 - tickH);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0     50     100 mm', w * 0.5, 34, w - 32);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.drafting_amber;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fc_curve) matByName.mat_fc_curve.color.set(p.curve);
    if (matByName.mat_fc_curve_sub) matByName.mat_fc_curve_sub.color.set(p.curveSub);
    if (matByName.mat_fc_plinth) matByName.mat_fc_plinth.color.set(p.plinth);
    if (matByName.mat_fc_deck) matByName.mat_fc_deck.color.set(p.matDeck);
    if (matByName.mat_fc_metal) matByName.mat_fc_metal.color.set(p.metal);
    if (matByName.mat_fc_iron) matByName.mat_fc_iron.color.set(p.iron);
    if (matByName.mat_fc_pencil) matByName.mat_fc_pencil.color.set(p.pencil);
    if (matByName.mat_fc_glow) {
      matByName.mat_fc_glow.color.set(g);
      setDayEmissive(matByName.mat_fc_glow, g, 0.22);
      setNightEmissive(matByName.mat_fc_glow, g, 1.45);
    }
    if (matByName.mat_fc_plaque_decal) {
      setDayEmissive(matByName.mat_fc_plaque_decal, g, 0.18);
      setNightEmissive(matByName.mat_fc_plaque_decal, g, 1.15);
    }
  });

  // 1. Primary Drafting Plinth, Feet, Recessed Cutting Mat & Rear Utility Bay
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('drafting_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.39));
      animGroup.add(foot);

      const rivet = makeMesh(`plinth_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.plinthW * 0.45), L.deckTopY + 0.003 * S, sz * (L.plinthD * 0.43));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  const matDeckGeo = makeRecessedPanel(L.plinthW * 0.86, 0.026 * S, L.plinthD * 0.80, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const matDeckMesh = markNamedPart(makeMesh('cutting_mat_deck', matDeckGeo, matDeck));
  matDeckMesh.position.set(0, L.deckTopY + 0.006 * S, 0);
  animGroup.add(matDeckMesh);
  matDeckGeo.dispose();

  mountSurfaceDecal('cutting_mat_grid', matDeckMesh, matGridDecal, [L.plinthW * 0.78, L.plinthD * 0.70], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBayGeo = makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.54, 0.030 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearBayMesh = makeMesh('plinth_rear_bay', rearBayGeo, matIron);
  rearBayMesh.position.set(0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.plinthW * 0.62, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('lightbox_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.deckTopY + 0.014 * S, 0.075 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const plaqueHousing = markNamedPart(makeMesh(
    'spec_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.076 * S, 0.032 * S, 0.009 * S, 2, 2.6)),
    matMetal
  ));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.009 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Motorized Vernier Turntable Ring (Zeroed Pivot + Idle Motion) & Brass Easel Cradle
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.deckTopY + 0.016 * S, L.cradleZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ringGeo = new THREE.TorusGeometry(L.rTurntable, 0.012 * S, 8, 28);
  const ringMesh = makeMesh('vernier_turntable_ring', ringGeo, matMetal);
  ringMesh.rotation.x = Math.PI * 0.5;
  ringPivot.add(ringMesh);
  ringGeo.dispose();

  const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.044 * S, 0.14 * S, 0.010 * S, 2, 2.5));
  const cradleBar = markNamedPart(makeMesh('easel_cradle_base', cradleBarGeo, matIron));
  cradleBar.position.set(0, L.deckTopY + 0.026 * S, L.cradleZ);
  animGroup.add(cradleBar);
  cradleBarGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.052 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const jaw = makeMesh(`easel_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matMetal);
    jaw.position.set(sx * 0.15 * S, L.deckTopY + 0.052 * S, L.cradleZ + 0.018 * S);
    animGroup.add(jaw);
  }
  jawGeo.dispose();

  // 3. Sculpted Hero Burmester #17 French Curve (2 Clean Internal Cutouts)
  const curveTiltOffset = makeOffsetGroup(animGroup, 'curve_tilt_offset', {
    rot: [L.tiltRad, 0, 0],
    pos: [0, L.cradleY, L.cradleZ]
  });

  const heroOuter2D = [
    [0.00, 0.40], [-0.12, 0.39], [-0.24, 0.34], [-0.33, 0.25], [-0.38, 0.13],
    [-0.38, 0.00], [-0.35, -0.12], [-0.29, -0.22], [-0.20, -0.29], [-0.08, -0.34],
    [0.06, -0.37], [0.20, -0.37], [0.32, -0.34], [0.40, -0.28], [0.43, -0.22],
    [0.41, -0.16], [0.34, -0.14], [0.25, -0.15], [0.17, -0.13], [0.11, -0.07],
    [0.09, 0.01], [0.12, 0.09], [0.18, 0.16], [0.22, 0.24], [0.20, 0.32], [0.12, 0.38]
  ].map(([x, y]) => [x * S, y * S]);

  const heroHoleUpper = [
    [-0.10, 0.26], [-0.02, 0.24], [0.02, 0.18], [0.01, 0.10], [-0.04, 0.04],
    [-0.12, 0.02], [-0.20, 0.05], [-0.25, 0.12], [-0.25, 0.19], [-0.19, 0.24]
  ].map(([x, y]) => [x * S, y * S]);

  const heroHoleLower = [
    [-0.12, -0.09], [-0.04, -0.11], [0.04, -0.16], [0.13, -0.21], [0.14, -0.26],
    [0.05, -0.28], [-0.06, -0.26], [-0.16, -0.21], [-0.21, -0.14], [-0.18, -0.10]
  ].map(([x, y]) => [x * S, y * S]);

  const heroCurveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    heroOuter2D,
    L.curveD,
    0.006 * S,
    {
      axis: 'z',
      cornerRadius: 0,
      bevelSegments: 3,
      smoothBevel: true,
      bevelHighlight: 0.14,
      holes: [heroHoleUpper, heroHoleLower]
    }
  ));
  const heroCurve = markNamedPart(makeMesh('french_curve_hero', heroCurveGeo, matCurve));
  heroCurve.position.set(0, 0.37 * S, 0);
  curveTiltOffset.add(heroCurve);
  heroCurveGeo.dispose();

  mountSurfaceDecal('french_curve_scale_decal', heroCurve, matScaleDecal, [0.18 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0.055 * S, -0.340 * S],
    surfaceOffset: 0.0045 * S,
    parent: curveTiltOffset
  });

  // Knurled brass pickup knob mounted cleanly on the wide left cheek
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.92, 0],
    [L.rKnob * 0.95, 0.008 * S],
    [L.rKnob * 0.56, 0.014 * S],
    [L.rKnob * 0.56, 0.028 * S],
    [L.rKnob * 1.05, 0.034 * S],
    [L.rKnob * 1.05, 0.048 * S],
    [L.rKnob * 0.78, 0.054 * S],
    [0, 0.056 * S]
  ], 18));
  const knobMesh = markNamedPart(makeMesh('french_curve_pickup_knob', knobGeo, matMetal));
  knobMesh.rotation.x = Math.PI * 0.5;
  knobMesh.position.set(-0.29 * S, 0.37 * S + 0.02 * S, L.curveD * 0.5 - 0.004 * S);
  curveTiltOffset.add(knobMesh);
  knobGeo.dispose();

  // Rear anti-smudge rubber bumper pads for back_34 authenticity
  const bumperGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.012 * S, 10);
  for (const [idx, bx, by] of [[1, -0.29, 0.20], [2, 0.13, 0.26], [3, 0.31, -0.23]]) {
    const bumper = makeMesh(`french_curve_bumper_${idx}`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(bx * S, 0.37 * S + by * S, -L.curveD * 0.5 - 0.003 * S);
    curveTiltOffset.add(bumper);
  }
  bumperGeo.dispose();

  // Rear easel kickstand struts physically bridging plinth to tilted curve back
  const strutTargetY = L.cradleY + 0.38 * S * Math.cos(Math.abs(L.tiltRad));
  const strutTargetZ = L.cradleZ - 0.38 * S * Math.sin(Math.abs(L.tiltRad)) - L.curveD * 0.45;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `easel_kickstand_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.15 * S, L.deckTopY, -0.22 * S],
      [sx * 0.13 * S, strutTargetY, strutTargetZ],
      [0.014 * S, 0.012 * S],
      matMetal,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 4. Optional Companion Drafting Set (Nested #13 Mini Curve + Mechanical Clutch Pencil)
  if (hasDraftingSet) {
    const miniOuter2D = [
      [0.00, 0.24], [-0.10, 0.22], [-0.18, 0.15], [-0.21, 0.04], [-0.18, -0.08],
      [-0.10, -0.18], [0.02, -0.22], [0.15, -0.21], [0.22, -0.15], [0.21, -0.08],
      [0.13, -0.06], [0.06, -0.02], [0.07, 0.08], [0.13, 0.16], [0.10, 0.22]
    ].map(([x, y]) => [x * S, y * S]);
    const miniHole = [
      [-0.06, 0.12], [0.00, 0.09], [-0.01, -0.02], [-0.07, -0.08], [-0.13, -0.02], [-0.12, 0.08]
    ].map(([x, y]) => [x * S, y * S]);

    const miniCurveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      miniOuter2D,
      L.curveD * 0.82,
      0.005 * S,
      { axis: 'z', cornerRadius: 0, bevelSegments: 2, smoothBevel: true, holes: [miniHole] }
    ));
    const miniCurve = markNamedPart(makeMesh('french_curve_secondary', miniCurveGeo, matCurveSub));
    miniCurve.position.set(0.18 * S, 0.26 * S, -L.curveD - 0.032 * S);
    miniCurve.rotation.z = -0.14;
    curveTiltOffset.add(miniCurve);
    miniCurveGeo.dispose();

    const rearJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.042 * S, 0.007 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const rJaw = makeMesh(`easel_rear_jaw_${sx > 0 ? 'l' : 'r'}`, rearJawGeo, matIron);
      rJaw.position.set(0.16 * S + sx * 0.09 * S, L.deckTopY + 0.044 * S, L.cradleZ - 0.065 * S);
      animGroup.add(rJaw);
    }
    rearJawGeo.dispose();

    // Mechanical drafting clutch pencil resting on front tray
    const pencilGroup = makeOffsetGroup(animGroup, 'drafting_pencil_group', {
      rot: [0, 0.04, -Math.PI * 0.5],
      pos: [0.02 * S, L.deckTopY + L.rPencil + 0.010 * S, L.plinthD * 0.30]
    });
    const pencilBodyGeo = makeLatheProfile([
      [0, -0.22 * S],
      [L.rPencil * 0.88, -0.22 * S],
      [L.rPencil * 0.92, -0.20 * S],
      [L.rPencil * 0.96, 0.09 * S],
      [L.rPencil * 0.82, 0.11 * S],
      [0, 0.11 * S]
    ], 12);
    const pencilBody = markNamedPart(makeMesh('drafting_pencil_body', pencilBodyGeo, matPencil));
    const pencilGripGeo = makeLatheProfile([
      [0, 0.08 * S],
      [L.rPencil * 1.04, 0.08 * S],
      [L.rPencil * 1.04, 0.16 * S],
      [L.rPencil * 0.55, 0.19 * S],
      [0.002 * S, 0.22 * S],
      [0, 0.22 * S]
    ], 12);
    const pencilGrip = makeMesh('drafting_pencil_grip', pencilGripGeo, matMetal);
    const pencilCapGeo = makeLatheProfile([
      [0, -0.25 * S],
      [L.rPencil * 0.70, -0.25 * S],
      [L.rPencil * 0.70, -0.21 * S],
      [0, -0.21 * S]
    ], 10);
    const pencilCap = makeMesh('drafting_pencil_cap', pencilCapGeo, matMetal);
    const pencilClip = makeMesh('drafting_pencil_clip', makeRoundedBox(0.008 * S, 0.085 * S, 0.006 * S, 0.002 * S, 1, 2.5), matMetal);
    pencilClip.position.set(L.rPencil * 1.15, -0.14 * S, 0);
    pencilGroup.add(pencilBody, pencilGrip, pencilCap, pencilClip);
    pencilBodyGeo.dispose();
    pencilGripGeo.dispose();
    pencilCapGeo.dispose();
  }

  // 5. Optional Vernier Measurement Rail & Optical Inspection Loupe
  if (hasMeasurementRail) {
    const railY = L.deckTopY + 0.044 * S;
    const railZ = L.plinthD * 0.19;
    const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.74, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.5));
    const railBar = markNamedPart(makeMesh('vernier_rail_bar', railBarGeo, matMetal));
    railBar.position.set(0, railY, railZ);
    animGroup.add(railBar);
    railBarGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.036 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const post = makeMesh(`vernier_rail_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron);
      post.position.set(sx * (L.plinthW * 0.35), L.deckTopY + 0.024 * S, railZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    const slider = markNamedPart(makeMesh(
      'vernier_slider_carriage',
      bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.048 * S, 0.007 * S, 2, 2.5)),
      matIron
    ));
    slider.position.set(-0.22 * S, railY + 0.004 * S, railZ);
    animGroup.add(slider);

    const loupeStem = makeMesh('vernier_loupe_stem', makeRoundedBox(0.014 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
    loupeStem.position.set(-0.22 * S, railY + 0.042 * S, railZ);
    const loupeRingGeo = new THREE.TorusGeometry(L.rLoupe, 0.009 * S, 8, 22);
    const loupeRing = markNamedPart(makeMesh('vernier_loupe_ring', loupeRingGeo, matMetal));
    loupeRing.position.set(-0.22 * S, railY + 0.070 * S + L.rLoupe * 0.72, railZ);
    const loupeLensGeo = new THREE.CylinderGeometry(L.rLoupe * 0.90, L.rLoupe * 0.90, 0.008 * S, 20);
    const loupeLens = makeMesh('vernier_loupe_lens', loupeLensGeo, matLens, false);
    loupeLens.rotation.x = Math.PI * 0.5;
    loupeLens.position.set(-0.22 * S, railY + 0.070 * S + L.rLoupe * 0.72, railZ);
    animGroup.add(loupeStem, loupeRing, loupeLens);
    loupeRingGeo.dispose();
    loupeLensGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.cradleY + 0.84 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('tool_slot', animGroup, [0, L.deckTopY + 0.024 * S, L.plinthD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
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