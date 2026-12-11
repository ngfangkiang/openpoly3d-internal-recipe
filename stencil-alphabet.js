// Asset: stencil_alphabet | Pack: typography_3d | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial 3D Stencil Alphabet Showcase (A-B-C bridged bevel typography, recessed steel frames, plinth plaque, orbital reticle)
// Rig: handheld_showcase (core_pivot + optional ring_1_pivot) | Socket: label_anchor

export const meta = {
  id: 'stencil_alphabet',
  name: 'Industrial Stencil Alphabet Showcase',
  pack: 'typography_3d',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'typography_display', 'orbital_icon', 'customizable_colorway'],
  sceneTags: ['typography', 'stencil', 'alphabet', 'industrial', 'showcase', 'letters'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the central stencil crest for floating title badges or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mil_olive',
      options: ['mil_olive', 'hazard_amber', 'blueprint_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    extrudeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.12,
      max: 0.24,
      step: 0.04
    },
    hasSideTiles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitRing: {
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
      label: 'Mil-Spec A-B-C Triptych',
      values: { colorway: 'mil_olive', accentColor: '', extrudeDepth: 0.16, hasSideTiles: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo-A Plate',
      values: { colorway: 'mil_olive', accentColor: '', extrudeDepth: 0.12, hasSideTiles: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Hazard Stencil Rig',
      values: { colorway: 'hazard_amber', accentColor: '', extrudeDepth: 0.24, hasSideTiles: true, hasOrbitRing: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Blueprint Stencil',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.18, hasSideTiles: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo-A Orbital Emblem',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', extrudeDepth: 0.20, hasSideTiles: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stencil_numeral_set',
    'industrial_spray_can_showcase',
    'brass_letterpress_block',
    'neon_marquee_glyph'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mil_olive', 'hazard_amber', 'blueprint_cobalt'], 'mil_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const extrudeDepth = clamp(options.extrudeDepth, 0.12, 0.24, 0.16);
  const hasSideTiles = options.hasSideTiles !== undefined ? Boolean(options.hasSideTiles) : true;
  const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, extrudeDepth, hasSideTiles, hasOrbitRing, nightMode, scale: S
  });

  const PALETTES = {
    mil_olive:        { frame: '#556352', letter: '#E6DEC8', metal: '#464F59', brass: '#D4A24C', plinth: '#2A2E34', glow: '#FF9E2C' },
    hazard_amber:     { frame: '#D99B26', letter: '#23272E', metal: '#3B424C', brass: '#E2B44F', plinth: '#26292E', glow: '#FF6B2C' },
    blueprint_cobalt: { frame: '#2B5EA8', letter: '#EDF4FC', metal: '#9EB0C4', brass: '#D4A24C', plinth: '#1E2736', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mil_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.032 * S;
  const plinthW = (hasSideTiles ? 1.26 : 0.72) * S;
  const plinthH = 0.145 * S;
  const plinthD = 0.48 * S;
  const stemH = 0.17 * S;
  const plateW = 0.56 * S;
  const plateH = 0.62 * S;
  const plateD = extrudeDepth * S;
  const sideW = 0.36 * S;
  const sideH = 0.46 * S;
  const sideD = plateD * 0.84;
  const sideOffsetX = plateW * 0.5 + sideW * 0.5 + 0.048 * S;
  const plateCenterY = footH + plinthH + stemH + plateH * 0.5 - 0.015 * S;
  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, stemH,
    plateW, plateH, plateD, sideW, sideH, sideD, sideOffsetX, plateCenterY
  });

  const matFrame = makeMat('mat_stencil_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.22, hdrClearcoat: 0.45, microKind: 'panel_lines'
  });
  const matLetter = makeMat('mat_stencil_letter', 'primary_surface', {
    color: pal.letter, roughness: 0.22, metalness: 0.46, hdrMetalness: 0.82, hdrClearcoat: 0.55
  });
  const matMetal = makeMat('mat_stencil_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_stencil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_stencil_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_stencil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_stencil_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STENCIL A-Z', 36, h * 0.42, w - 130);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('TYPE-01 · MIL-STD', 36, h * 0.74, w - 130);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#465260';
      ctx2d.fillRect(w - 86, 26 + i * 18, 52, 10);
    }
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearSpec = makeCanvasDecal('mat_stencil_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLATE NO. 01-26', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#AAB6C2';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('ISO 3098 STENCIL', w * 0.5, h * 0.70, w - 36);
  }, { width: 384, height: 160, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mil_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stencil_frame) matByName.mat_stencil_frame.color.set(p.frame);
    if (matByName.mat_stencil_letter) matByName.mat_stencil_letter.color.set(p.letter);
    if (matByName.mat_stencil_metal) matByName.mat_stencil_metal.color.set(p.metal);
    if (matByName.mat_stencil_brass) matByName.mat_stencil_brass.color.set(p.brass);
    if (matByName.mat_stencil_plinth) matByName.mat_stencil_plinth.color.set(p.plinth);
    if (matByName.mat_stencil_glow) {
      matByName.mat_stencil_glow.color.set(g);
      setDayEmissive(matByName.mat_stencil_glow, g, 0.30);
      setNightEmissive(matByName.mat_stencil_glow, g, 1.45);
    }
    if (matByName.mat_stencil_plaque_decal) {
      setDayEmissive(matByName.mat_stencil_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_stencil_plaque_decal, g, 1.15);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.55);
  const plinth = markNamedPart(makeMesh('stencil_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const plinthTopTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.055 * S, 0.024 * S, L.plinthD - 0.055 * S, 0.008 * S, 2, roleProfile.smoothness));
  const plinthTopTrim = makeMesh('stencil_plinth_deck', plinthTopTrimGeo, matMetal);
  plinthTopTrim.position.set(0, L.footH + L.plinthH + 0.002 * S, 0);
  animGroup.add(plinthTopTrim);
  plinthTopTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stencil_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.085 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.095 * S, 0.038 * S, 0.010 * S, 2, 2.55));
  const plaqueHousing = markNamedPart(makeMesh('stencil_plaque_bezel', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();
  mountSurfaceDecal('stencil_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.072 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.stemH + 0.032 * S, 0.095 * S, 0.016 * S, 2, roleProfile.smoothness));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.030 * S, 0.145 * S, 0.010 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const sxPos = sx * 0.155 * S;
    const stem = makeMesh(`stencil_stanchion_${sx > 0 ? 'l' : 'r'}`, stemGeo, matMetal);
    stem.position.set(sxPos, L.footH + L.plinthH + L.stemH * 0.5 - 0.006 * S, 0);
    animGroup.add(stem);

    const colBot = makeMesh(`stencil_collar_bot_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
    colBot.position.set(sxPos, L.footH + L.plinthH + 0.018 * S, 0);
    const colTop = makeMesh(`stencil_collar_top_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
    colTop.position.set(sxPos, L.plateCenterY - L.plateH * 0.5 - 0.006 * S, 0);
    animGroup.add(colBot, colTop);
  }
  stemGeo.dispose();
  collarGeo.dispose();

  const centerFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.038 * S, 3, 2.55));
  const centerFrame = markNamedPart(makeMesh('stencil_center_frame', centerFrameGeo, matFrame));
  centerFrame.position.set(0, L.plateCenterY, 0);
  animGroup.add(centerFrame);
  centerFrameGeo.dispose();

  const centerCavityGeo = makeRecessedPanel(L.plateW * 0.84, L.plateH * 0.84, 0.056 * S, 0.032 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
  const centerCavity = markNamedPart(makeMesh('stencil_center_cavity', centerCavityGeo, matPlinth));
  centerCavity.position.set(0, L.plateCenterY, L.plateD * 0.5 - 0.018 * S);
  animGroup.add(centerCavity);
  centerCavityGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.plateW * 0.72, L.plateH * 0.56, 0.044 * S, 0.030 * S, 0.026 * S, 0.007 * S, { upAxis: '+z' });
  const rearBay = makeMesh('stencil_rear_bay', rearBayGeo, matPlinth);
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.plateCenterY, -L.plateD * 0.5 + 0.014 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.plateH * 0.76, 0.034 * S, 0.010 * S, 2, 2.5));
  const rearSpine = makeMesh('stencil_rear_clamp_spine', rearSpineGeo, matMetal);
  rearSpine.position.set(0, L.plateCenterY, -L.plateD * 0.5 - 0.008 * S);
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.105 * S, 0.024 * S, 0.006 * S, 2, 2.5));
  const rearPlate = makeMesh('stencil_rear_spec_plate', rearPlateGeo, matMetal);
  rearPlate.position.set(0, L.plateCenterY - L.plateH * 0.34, -L.plateD * 0.5 - 0.010 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();
  mountSurfaceDecal('stencil_rear_spec_face', rearPlate, matRearSpec, [0.20 * S, 0.082 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const letterDepth = 0.058 * S;
  const letterFrontZ = L.plateD * 0.5 + 0.006 * S;
  const aLeftPts = [
    [-0.180 * S, -0.185 * S], [-0.112 * S, -0.185 * S],
    [-0.022 * S, 0.085 * S], [-0.022 * S, 0.185 * S], [-0.072 * S, 0.185 * S]
  ];
  const aRightPts = [
    [0.112 * S, -0.185 * S], [0.180 * S, -0.185 * S],
    [0.072 * S, 0.185 * S], [0.022 * S, 0.185 * S], [0.022 * S, 0.085 * S]
  ];
  const aBarPts = [
    [-0.056 * S, -0.086 * S], [0.056 * S, -0.086 * S],
    [0.038 * S, -0.024 * S], [-0.038 * S, -0.024 * S]
  ];
  const aOpts = { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2, smoothBevel: true };
  for (const [partName, pts] of [['stencil_letter_a_left', aLeftPts], ['stencil_letter_a_right', aRightPts], ['stencil_letter_a_bar', aBarPts]]) {
    const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, letterDepth, 0.008 * S, aOpts));
    const mesh = markNamedPart(makeMesh(partName, geo, matLetter));
    mesh.position.set(0, L.plateCenterY, letterFrontZ);
    animGroup.add(mesh);
    geo.dispose();
  }

  const rRivet = 0.017 * S;
  const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.12, 0.018 * S, 6);
  rivetGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const riv = makeMesh(`stencil_center_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plateW * 0.43), L.plateCenterY + sy * (L.plateH * 0.43), L.plateD * 0.5 + 0.005 * S);
      animGroup.add(riv);
    }
  }

  const pinProfile = [
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S],
    [0.014 * S, 0.024 * S], [0.016 * S, 0.052 * S], [0.010 * S, 0.062 * S], [0, 0.064 * S]
  ];
  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile(pinProfile, 12));
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`stencil_reg_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.position.set(sx * (L.plateW * 0.30), L.plateCenterY + L.plateH * 0.5 - 0.008 * S, 0);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.plateW * 0.46, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.4);
  const ledFront = makeMesh('stencil_led_strip_front', ledBarGeo, matGlow, false);
  ledFront.position.set(0, L.plateCenterY - L.plateH * 0.5 + 0.028 * S, L.plateD * 0.5 + 0.002 * S);
  const ledRear = makeMesh('stencil_led_strip_rear', ledBarGeo, matGlow, false);
  ledRear.position.set(0, L.plateCenterY + L.plateH * 0.5 - 0.028 * S, -L.plateD * 0.5 - 0.002 * S);
  animGroup.add(ledFront, ledRear);
  ledBarGeo.dispose();

  const crestY = L.plateCenterY + L.plateH * 0.5 + 0.062 * S;
  const crestArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 0.062 * S, 0.012 * S, 2, 2.5));
  const crestArch = makeMesh('stencil_crest_mount', crestArchGeo, matMetal);
  crestArch.position.set(0, L.plateCenterY + L.plateH * 0.5 + 0.012 * S, 0);
  animGroup.add(crestArch);
  crestArchGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crestY, 0], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
  }));
  const rGem = 0.048 * S;
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  corePivot.add(makeMesh('stencil_core_reticle', gemGeo, matGlow, false));
  gemGeo.dispose();

  if (hasSideTiles) {
    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideW, L.sideH, L.sideD, 0.030 * S, 3, 2.55));
    const sideCavityGeo = makeRecessedPanel(L.sideW * 0.82, L.sideH * 0.82, 0.048 * S, 0.026 * S, 0.030 * S, 0.007 * S, { upAxis: '+z' });
    const sideRearGeo = makeRecessedPanel(L.sideW * 0.68, L.sideH * 0.52, 0.036 * S, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
    const bridgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const sidePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.stemH + 0.08 * S, 0.072 * S, 0.014 * S, 2, 2.5));
    const sideOpts = { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2, smoothBevel: true };
    const sideLetterDepth = 0.046 * S;
    const sideLetterZ = L.sideD * 0.5 + 0.005 * S;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const tileX = sx * L.sideOffsetX;
      const sFrame = markNamedPart(makeMesh(`stencil_side_frame_${sideTag}`, sideFrameGeo, matFrame));
      sFrame.position.set(tileX, L.plateCenterY - 0.022 * S, -0.014 * S);
      animGroup.add(sFrame);

      const sCav = makeMesh(`stencil_side_cavity_${sideTag}`, sideCavityGeo, matPlinth);
      sCav.position.set(tileX, L.plateCenterY - 0.022 * S, -0.014 * S + L.sideD * 0.5 - 0.015 * S);
      animGroup.add(sCav);

      const sRear = makeMesh(`stencil_side_rear_${sideTag}`, sideRearGeo, matPlinth);
      sRear.rotation.y = Math.PI;
      sRear.position.set(tileX, L.plateCenterY - 0.022 * S, -0.014 * S - L.sideD * 0.5 + 0.012 * S);
      animGroup.add(sRear);

      const sPost = makeMesh(`stencil_side_post_${sideTag}`, sidePostGeo, matMetal);
      sPost.position.set(tileX, L.footH + L.plinthH + L.stemH * 0.5 + 0.018 * S, -0.014 * S);
      animGroup.add(sPost);

      for (const sy of [-1, 1]) {
        const rail = makeMesh(`stencil_bridge_rail_${sideTag}_${sy > 0 ? 't' : 'b'}`, bridgeRailGeo, matBrass);
        rail.position.set(sx * (L.plateW * 0.5 + 0.024 * S), L.plateCenterY + sy * 0.145 * S, -0.010 * S);
        animGroup.add(rail);

        const sRiv = makeMesh(`stencil_side_rivet_${sideTag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        sRiv.position.set(tileX + sx * (L.sideW * 0.38), L.plateCenterY - 0.022 * S + sy * (L.sideH * 0.40), -0.014 * S + L.sideD * 0.5 + 0.004 * S);
        animGroup.add(sRiv);
      }
    }

    const bSpinePts = [[-0.112 * S, -0.148 * S], [-0.052 * S, -0.148 * S], [-0.052 * S, 0.148 * S], [-0.112 * S, 0.148 * S]];
    const bTopPts = [
      [-0.030 * S, 0.148 * S], [0.072 * S, 0.148 * S], [0.105 * S, 0.116 * S],
      [0.105 * S, 0.044 * S], [0.072 * S, 0.012 * S], [-0.030 * S, 0.012 * S],
      [-0.030 * S, 0.056 * S], [0.046 * S, 0.056 * S], [0.056 * S, 0.066 * S],
      [0.056 * S, 0.094 * S], [0.046 * S, 0.104 * S], [-0.030 * S, 0.104 * S]
    ];
    const bBotPts = [
      [-0.030 * S, -0.012 * S], [0.080 * S, -0.012 * S], [0.115 * S, -0.044 * S],
      [0.115 * S, -0.116 * S], [0.080 * S, -0.148 * S], [-0.030 * S, -0.148 * S],
      [-0.030 * S, -0.102 * S], [0.054 * S, -0.102 * S], [0.064 * S, -0.092 * S],
      [0.064 * S, -0.068 * S], [0.054 * S, -0.058 * S], [-0.030 * S, -0.058 * S]
    ];
    for (const [pName, pts] of [['stencil_letter_b_spine', bSpinePts], ['stencil_letter_b_top', bTopPts], ['stencil_letter_b_bot', bBotPts]]) {
      const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, sideLetterDepth, 0.006 * S, sideOpts));
      const m = makeMesh(pName, geo, matLetter);
      m.position.set(L.sideOffsetX, L.plateCenterY - 0.022 * S, -0.014 * S + sideLetterZ);
      animGroup.add(m);
      geo.dispose();
    }

    const cTopPts = [
      [0.102 * S, 0.148 * S], [-0.070 * S, 0.148 * S], [-0.110 * S, 0.108 * S],
      [-0.110 * S, 0.014 * S], [-0.056 * S, 0.014 * S], [-0.056 * S, 0.094 * S], [0.102 * S, 0.094 * S]
    ];
    const cBotPts = [
      [-0.110 * S, -0.014 * S], [-0.110 * S, -0.108 * S], [-0.070 * S, -0.148 * S],
      [0.102 * S, -0.148 * S], [0.102 * S, -0.094 * S], [-0.056 * S, -0.094 * S], [-0.056 * S, -0.014 * S]
    ];
    for (const [pName, pts] of [['stencil_letter_c_top', cTopPts], ['stencil_letter_c_bot', cBotPts]]) {
      const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, sideLetterDepth, 0.006 * S, sideOpts));
      const m = makeMesh(pName, geo, matLetter);
      m.position.set(-L.sideOffsetX, L.plateCenterY - 0.022 * S, -0.014 * S + sideLetterZ);
      animGroup.add(m);
      geo.dispose();
    }

    sideFrameGeo.dispose();
    sideCavityGeo.dispose();
    sideRearGeo.dispose();
    bridgeRailGeo.dispose();
    sidePostGeo.dispose();
  }
  rivetGeo.dispose();

  if (hasOrbitRing) {
    const rOrbit = (hasSideTiles ? 0.78 : 0.44) * S;
    const rTube = 0.018 * S;
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.plateCenterY, 0], {
      role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringTilt = new THREE.Group();
    ringTilt.name = 'stencil_orbit_tilt';
    ringTilt.rotation.set(0.32, 0, -0.18);
    ringPivot.add(ringTilt);

    const ringGeo = new THREE.TorusGeometry(rOrbit, rTube, 8, 32);
    const ringMesh = makeMesh('stencil_orbit_ring', ringGeo, matBrass);
    ringTilt.add(ringMesh);
    ringGeo.dispose();

    const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const tick = makeMesh(`stencil_orbit_tick_${i + 1}`, tickGeo, i % 2 === 0 ? matGlow : matMetal, i % 2 !== 0);
      tick.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, 0);
      ringTilt.add(tick);
    }
    tickGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, crestY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_stencil_showcase',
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