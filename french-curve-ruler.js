// Asset: french_curve_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Precision Burmester French curve drafting ruler on studio easel plinth with knurled grip, vernier magnifier, and calibration orbit.
export const meta = {
  id: 'french_curve_ruler',
  name: 'French Curve Drafting Ruler',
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
  affordances: ['web3d_showcase', 'orbital_icon', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'education', 'drafting', 'ruler', 'french_curve', 'geometry', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above ruler crest for floating UI callouts or measurement spec tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'drafting_cobalt',
      options: ['drafting_cobalt', 'studio_brass', 'mint_acrylic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    extrudeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.085,
      min: 0.06,
      max: 0.12,
      step: 0.015
    },
    hasVernierClip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProtractorOrbit: {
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Drafting Curve',
      values: { colorway: 'drafting_cobalt', accentColor: '', extrudeDepth: 0.085, hasVernierClip: true, hasProtractorOrbit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Mint Curve',
      values: { colorway: 'mint_acrylic', accentColor: '', extrudeDepth: 0.06, hasVernierClip: false, hasProtractorOrbit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Architect Curve',
      values: { colorway: 'studio_brass', accentColor: '', extrudeDepth: 0.12, hasVernierClip: true, hasProtractorOrbit: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Laser Reticle Curve',
      values: { colorway: 'drafting_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.09, hasVernierClip: true, hasProtractorOrbit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Brass Orbital Curve',
      values: { colorway: 'studio_brass', accentColor: '#FF9E2C', extrudeDepth: 0.105, hasVernierClip: false, hasProtractorOrbit: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'drafting_compass_divider',
    'architect_triangular_scale',
    'brass_protractor_dial',
    'isometric_set_square_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['drafting_cobalt', 'studio_brass', 'mint_acrylic'], 'drafting_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const extrudeDepth = clamp(options.extrudeDepth, 0.06, 0.12, 0.085);
  const hasVernierClip = options.hasVernierClip !== undefined ? Boolean(options.hasVernierClip) : true;
  const hasProtractorOrbit = options.hasProtractorOrbit !== undefined ? Boolean(options.hasProtractorOrbit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, extrudeDepth, hasVernierClip, hasProtractorOrbit, nightMode, scale: S
  });

  const PALETTES = {
    drafting_cobalt: { body: '#2F6FD6', metal: '#C6D2DF', trim: '#D4A24C', plinth: '#252B36', wood: '#8B6240', glow: '#00E5FF' },
    studio_brass:    { body: '#E8DFD0', metal: '#D4A24C', trim: '#4A5260', plinth: '#2A2522', wood: '#6E4726', glow: '#FF9E2C' },
    mint_acrylic:    { body: '#3B9C7A', metal: '#DCE4EC', trim: '#D4A24C', plinth: '#233036', wood: '#9C6B3F', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.drafting_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthW = 0.88 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.56 * S;
  const footH = 0.026 * S;
  const rulerD = extrudeDepth * S;
  const rulerCenterY = footH + plinthH + 0.365 * S;
  const rKnob = 0.046 * S;
  const rOrbit = 0.50 * S;
  const rLens = 0.056 * S;
  const rRivet = 0.012 * S;
  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, rulerD, rulerCenterY, rKnob, rOrbit, rLens, rRivet
  });

  const matBody = makeMat('mat_ruler_body', 'primary_surface', {
    color: pal.body, roughness: 0.24, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
  });
  const matMetal = makeMat('mat_ruler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_ruler_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matPlinth = makeMat('mat_ruler_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matWood = makeMat('mat_ruler_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.drafting_cobalt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_body) matByName.mat_ruler_body.color.set(p.body);
    if (matByName.mat_ruler_metal) matByName.mat_ruler_metal.color.set(p.metal);
    if (matByName.mat_ruler_trim) matByName.mat_ruler_trim.color.set(p.trim);
    if (matByName.mat_ruler_plinth) matByName.mat_ruler_plinth.color.set(p.plinth);
    if (matByName.mat_ruler_wood) matByName.mat_ruler_wood.color.set(p.wood);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(g);
      setDayEmissive(matByName.mat_ruler_glow, g, 0.30);
      setNightEmissive(matByName.mat_ruler_glow, g, 1.45);
    }
  });

  // 1. Studio Drafting Plinth, Rubber Feet, Wood Mat Inlay & Rear Bay
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
  const plinth = markNamedPart(makeMesh('ruler_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ruler_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matInlayGeo = makeRoundedBox(L.plinthW * 0.86, 0.014 * S, L.plinthD * 0.78, 0.006 * S, 2, 2.4);
  const matInlay = makeMesh('ruler_plinth_wood_inlay', matInlayGeo, matWood);
  matInlay.position.set(0, L.footH + L.plinthH + 0.005 * S, 0);
  animGroup.add(matInlay);
  matInlayGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.58, 0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S);
  const rearBay = makeMesh('ruler_plinth_rear_bay', rearBayGeo, matMetal);
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 + 0.010 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Front Spec Plaque (mountOnBounds + mountSurfaceDecal)
  const plaqueHousingGeo = makeRoundedBox(0.38 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.5);
  const plaqueHousing = markNamedPart(makeMesh('ruler_plaque_bezel', plaqueHousingGeo, matMetal));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueHousingGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_ruler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRENCH CURVE · R12–R85', w * 0.5, h * 0.42, w - 52);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('METRIC DRAFTING STANDARD', w * 0.5, h * 0.74, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('ruler_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Iconic Multi-Hole Burmester French Curve Body
  const outerPts = [
    [-0.20, -0.32], [-0.04, -0.34], [0.14, -0.30], [0.29, -0.20], [0.38, -0.07],
    [0.40, 0.04], [0.35, 0.11], [0.27, 0.10],
    [0.18, 0.02], [0.10, -0.04], [0.04, 0.01], [0.05, 0.11],
    [0.09, 0.22], [0.04, 0.32], [-0.08, 0.36], [-0.22, 0.33], [-0.33, 0.23], [-0.38, 0.08],
    [-0.36, -0.08], [-0.30, -0.22]
  ].map(([x, y]) => [x * S, y * S]);

  const holeUpper = [
    [-0.14, 0.25], [-0.05, 0.22], [-0.03, 0.13], [-0.08, 0.05], [-0.18, 0.04], [-0.25, 0.11], [-0.24, 0.20]
  ].map(([x, y]) => [x * S, y * S]);

  const holeLower = [
    [-0.12, -0.11], [-0.01, -0.12], [0.09, -0.17], [0.05, -0.23], [-0.07, -0.24], [-0.16, -0.19]
  ].map(([x, y]) => [x * S, y * S]);

  const curveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rulerD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    cornerSegments: 2,
    bevelSegments: 3,
    smoothBevel: true,
    bevelHighlight: 0.18,
    holes: [holeUpper, holeLower]
  }));
  const curveMesh = markNamedPart(makeMesh('french_curve_body', curveGeo, matBody));
  curveMesh.position.set(0, L.rulerCenterY, 0);
  animGroup.add(curveMesh);
  curveGeo.dispose();

  // Outer Metallic Inking Spine Rail along lower-right sweep
  const spinePts = [
    [-0.22, -0.32, 0], [-0.04, -0.34, 0], [0.14, -0.30, 0], [0.29, -0.20, 0], [0.38, -0.07, 0], [0.40, 0.04, 0]
  ].map(([x, y, z]) => [x * S, L.rulerCenterY + y * S, z * S]);
  const spineGeo = makeTaperedTube(spinePts, 0.014 * S, 24, 8, {
    profile: 'd_trim', widthHint: [0, 0, 1], aspect: 1.35
  });
  const spineMesh = markNamedPart(makeMesh('curve_inking_edge_rail', spineGeo, matMetal));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Graduated Scale Decals (Front & Back)
  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5F8FC';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.72);
    ctx2d.lineTo(w - 28, h * 0.72);
    ctx2d.stroke();
    for (let i = 0; i <= 20; i++) {
      const tx = 28 + ((w - 56) * i) / 20;
      const major = i % 5 === 0;
      ctx2d.lineWidth = major ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.72);
      ctx2d.lineTo(tx, h * (major ? 0.34 : 0.52));
      ctx2d.stroke();
      if (major) {
        ctx2d.fillStyle = '#F5F8FC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`${i}`, tx, h * 0.24, 44);
      }
    }
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CM · BURMESTER #6', 30, h * 0.90, w - 60);
  }, { width: 512, height: 160, roughness: 0.28, metalness: 0.10 });

  mountSurfaceDecal('curve_scale_decal_front', curveMesh, matScaleDecal, [0.34 * S, 0.082 * S], {
    face: '+z', offsetUV: [-0.02 * S, -0.275 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('curve_scale_decal_rear', curveMesh, matScaleDecal, [0.34 * S, 0.082 * S], {
    face: '-z', offsetUV: [0.02 * S, -0.275 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Machined Easel Cradle Brackets & Rear Bracing Struts (Zero-Float Grounded Support)
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, L.rulerD + 0.068 * S, 0.012 * S, 2, 2.5));
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.085 * S, 0.022 * S, 0.007 * S, 2, 2.5));
  for (const [tag, cx] of [['l', -0.17 * S], ['r', 0.11 * S]]) {
    const cradle = markNamedPart(makeMesh(`easel_cradle_${tag}`, cradleBaseGeo, matMetal));
    cradle.position.set(cx, L.footH + L.plinthH + 0.032 * S, 0);
    animGroup.add(cradle);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const cheek = makeMesh(`easel_cheek_${tag}_${zTag}`, cheekGeo, matTrim);
      cheek.position.set(cx, L.footH + L.plinthH + 0.074 * S, sz * (L.rulerD * 0.5 + 0.014 * S));
      animGroup.add(cheek);
    }

    makeStrutBetween(
      `easel_rear_strut_${tag}`,
      [cx, L.footH + L.plinthH + 0.012 * S, -L.plinthD * 0.34],
      [cx, L.rulerCenterY - 0.14 * S, -L.rulerD * 0.5 + 0.008 * S],
      [0.015 * S, 0.012 * S],
      matMetal,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  cradleBaseGeo.dispose();
  cheekGeo.dispose();

  // 4. Knurled Finger Grip Knob on Solid Boss (Articulated Dial Pivot)
  const knobPivot = markNamedPart(mountPivotAtLocal('knob_pivot', animGroup, [-0.22 * S, L.rulerCenterY - 0.04 * S, L.rulerD * 0.5], {
    role: 'dial_knob', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
  }));

  const knobLatheGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.15, 0], [L.rKnob * 1.15, 0.016 * S],
    [L.rKnob * 0.78, 0.022 * S], [L.rKnob * 0.96, 0.042 * S],
    [L.rKnob * 0.96, 0.068 * S], [L.rKnob * 0.76, 0.078 * S], [0, 0.078 * S]
  ], 18);
  const knobMesh = markNamedPart(makeMesh('grip_knob_body', knobLatheGeo, matTrim));
  knobMesh.rotation.x = Math.PI * 0.5;
  knobMesh.position.set(0, 0, -0.010 * S);
  knobPivot.add(knobMesh);
  knobLatheGeo.dispose();

  const rearBossGeo = new THREE.CylinderGeometry(L.rKnob * 0.88, L.rKnob * 0.98, 0.022 * S, 16);
  const rearBoss = makeMesh('grip_knob_rear_cap', rearBossGeo, matMetal);
  rearBoss.rotation.x = Math.PI * 0.5;
  rearBoss.position.set(-0.22 * S, L.rulerCenterY - 0.04 * S, -L.rulerD * 0.5 - 0.006 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  const matKnobCap = makeCanvasDecal('mat_knob_cap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.22 });
  mountSurfaceDecal('grip_knob_cap_face', knobMesh, matKnobCap, [L.rKnob * 1.32, L.rKnob * 1.32], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: knobPivot
  });

  // 5. Precision Brass Index Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-0.27, 0.22], [-0.06, 0.31], [-0.31, -0.05], [0.18, -0.25]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const rivet = makeMesh(`curve_index_rivet_${idx + 1}`, rivetGeo, matTrim);
    rivet.position.set(rx * S, L.rulerCenterY + ry * S, L.rulerD * 0.5 + 0.004 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 6. Floating Calibration Reticle Core inside Upper Scroll Aperture
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.14 * S, L.rulerCenterY + 0.14 * S, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.8 }
  }));
  const coreGem = makeMesh('core_reticle_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
  coreGem.userData.allowFloat = true;
  const coreRingGeo = new THREE.TorusGeometry(0.062 * S, 0.007 * S, 8, 20);
  const coreRing = makeMesh('core_reticle_ring', coreRingGeo, matTrim, false);
  coreRing.userData.allowFloat = true;
  corePivot.add(coreGem, coreRing);
  coreRingGeo.dispose();

  // 7. Optional Sliding Vernier Magnifier Clip (Structure Knob 1)
  if (hasVernierClip) {
    const clipX = 0.27 * S;
    const clipY = L.rulerCenterY - 0.05 * S;
    const clipGroup = markNamedPart(mountPivotAtLocal('vernier_clip_pivot', animGroup, [clipX, clipY, 0], {
      role: 'vernier_slide', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-0.08 * S, 0.08 * S] }
    }));

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, L.rulerD + 0.042 * S, 0.012 * S, 2, 2.5));
    const saddle = makeMesh('vernier_clip_saddle', saddleGeo, matTrim);
    clipGroup.add(saddle);
    saddleGeo.dispose();

    const screwGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, 0.030 * S], [0.028 * S, 0.036 * S], [0.028 * S, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const thumbScrew = makeMesh('vernier_thumbscrew', screwGeo, matMetal);
    thumbScrew.position.set(0, 0.060 * S, 0);
    clipGroup.add(thumbScrew);
    screwGeo.dispose();

    const lensBezelGeo = new THREE.TorusGeometry(L.rLens, 0.010 * S, 8, 20);
    const lensBezel = makeMesh('vernier_lens_bezel', lensBezelGeo, matMetal);
    lensBezel.position.set(0, 0, L.rulerD * 0.5 + 0.030 * S);
    clipGroup.add(lensBezel);
    lensBezelGeo.dispose();

    const lensGlassGeo = new THREE.CylinderGeometry(L.rLens * 0.92, L.rLens * 0.92, 0.010 * S, 18);
    const lensGlass = makeMesh('vernier_lens_glass', lensGlassGeo, matGlass, false);
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, 0, L.rulerD * 0.5 + 0.030 * S);
    clipGroup.add(lensGlass);
    lensGlassGeo.dispose();

    const laserBarGeo = makeRoundedBox(0.085 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const laserBar = makeMesh('vernier_laser_index', laserBarGeo, matGlow, false);
    laserBar.position.set(0, -0.052 * S, L.rulerD * 0.5 + 0.024 * S);
    clipGroup.add(laserBar);
    laserBarGeo.dispose();
  }

  // 8. Optional Floating Protractor Calibration Orbit (Structure Knob 2)
  if (hasProtractorOrbit) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.rulerCenterY + 0.02 * S, 0], {
      role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 32);
    const orbitRing = makeMesh('protractor_orbit_ring', orbitRingGeo, matMetal, false);
    orbitRing.rotation.set(0.42, 0, -0.22);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    orbitRingGeo.dispose();

    const tickGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5;
      const tick = makeMesh(`protractor_orbit_tick_${i + 1}`, tickGeo, i % 2 === 0 ? matTrim : matGlow, false);
      tick.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
      tick.userData.allowFloat = true;
      orbitRing.add(tick);
    }
    tickGeo.dispose();
  }

  // 9. Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.rulerCenterY + 0.48 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_french_curve_ruler',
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