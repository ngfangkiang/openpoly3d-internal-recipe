// Asset: vintage_cuckoo_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted Black Forest chalet cuckoo clock with hinged nest shutters,
// sliding cuckoo bird, articulated hands, swinging leaf pendulum, and pine-cone weights.

export const meta = {
  id: 'vintage_cuckoo_clock',
  name: 'Vintage Cuckoo Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_shutter', 'kinetic_pendulum', 'customizable_colorway'],
  sceneTags: ['vintage', 'clock', 'cuckoo', 'chalet', 'retro', 'wood', 'analog', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear keyhole hanger anchor flush against wall mounting plane',
    interior_socket: 'Inside the recessed cuckoo nest alcove behind the twin shutters',
    top_stack: 'Gable roof ridge perch for small decorative props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'black_forest_walnut',
      options: ['black_forest_walnut', 'alpine_honey_oak', 'midnight_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasAlpineCarvings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Black Forest Walnut',
      values: { colorway: 'black_forest_walnut', accentColor: '', caseWidth: 0.44, hasAlpineCarvings: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cabin Clock',
      values: { colorway: 'alpine_honey_oak', accentColor: '', caseWidth: 0.36, hasAlpineCarvings: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chime Chalet',
      values: { colorway: 'black_forest_walnut', accentColor: '', caseWidth: 0.54, hasAlpineCarvings: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Cuckoo Chime',
      values: { colorway: 'midnight_ebony', accentColor: '#FF9E2C', caseWidth: 0.46, hasAlpineCarvings: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Chalet',
      values: { colorway: 'alpine_honey_oak', accentColor: '#00E5FF', caseWidth: 0.50, hasAlpineCarvings: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_winding_key',
    'vintage_wall_barometer',
    'carved_alpine_shelf',
    'antique_mantel_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['black_forest_walnut', 'alpine_honey_oak', 'midnight_ebony'], 'black_forest_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.36, 0.54, 0.44);
  const hasAlpineCarvings = options.hasAlpineCarvings !== undefined ? Boolean(options.hasAlpineCarvings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasAlpineCarvings, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    black_forest_walnut: { wood: '#7D4E2B', darkWood: '#4B2C17', roof: '#5C3522', trim: '#D4A24C', iron: '#3A414A', bird: '#3E82B8', leaf: '#4D7C3E', glow: '#FF9E2C' },
    alpine_honey_oak:    { wood: '#B67B43', darkWood: '#6E4726', roof: '#8A4829', trim: '#E0B254', iron: '#434952', bird: '#C94A4A', leaf: '#5A8E46', glow: '#FFB84D' },
    midnight_ebony:      { wood: '#3A343B', darkWood: '#231F26', roof: '#2E3947', trim: '#D9A74A', iron: '#282E36', bird: '#E07A38', leaf: '#3D6E52', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.black_forest_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const backThick = 0.024 * S;
  const caseW = caseWidth * S;
  const caseH = 0.48 * S;
  const caseD = 0.22 * S;
  const plinthH = 0.052 * S;
  const caseBotY = 0.44 * S;
  const caseTopY = caseBotY + caseH;
  const frontZ = backThick + caseD;
  const roofOverhangX = 0.11 * S;
  const roofW = caseW + roofOverhangX * 2;
  const roofPitchH = 0.21 * S;
  const roofD = caseD + 0.13 * S;
  const roofThick = 0.032 * S;
  const roofSag = 0.022 * S;
  const roofCenterZ = backThick + caseD * 0.5 + 0.028 * S;
  const rDial = Math.min(caseW * 0.28, 0.128 * S);
  const dialCenterY = caseBotY + caseH * 0.47;
  const nestW = 0.115 * S;
  const nestH = 0.125 * S;
  const nestD = 0.068 * S;
  const nestCenterY = caseTopY + roofPitchH * 0.27;
  const nestFrontZ = frontZ + 0.024 * S;
  const cuckooSlideMax = 0.095 * S;
  const pendulumLen = 0.30 * S;
  const weightCount = hasAlpineCarvings ? 3 : 2;
  const L = strictLayout({
    S, backThick, caseW, caseH, caseD, plinthH, caseBotY, caseTopY, frontZ,
    roofOverhangX, roofW, roofPitchH, roofD, roofThick, roofSag, roofCenterZ,
    rDial, dialCenterY, nestW, nestH, nestD, nestCenterY, nestFrontZ,
    cuckooSlideMax, pendulumLen, weightCount, hasAlpineCarvings
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_clock_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_clock_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.80, metalness: 0.03, microTexture: true, microKind: 'roof_tiles'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matBird = makeMat('mat_cuckoo_bird', 'primary_surface', {
    color: pal.bird, roughness: 0.44, metalness: 0.04
  });
  const matLeaf = makeMat('mat_clock_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.66, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matEye = makeMat('mat_bird_eye', 'glass_clear', {
    color: '#1A1C22', roughness: 0.10, metalness: 0.18
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#FFF8E7');
    grad.addColorStop(0.76, '#F2E2BE');
    grad.addColorStop(1, '#D2B480');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#4B2C17';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.60, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.84 : 0.88);
      const r1 = rad * 0.92;
      ctx2d.strokeStyle = isHour ? '#2A190D' : '#6E4726';
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#2A190D';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const tx = cx + Math.cos(ang) * rad * 0.72;
      const ty = cy + Math.sin(ang) * rad * 0.72;
      ctx2d.fillText(numerals[i], tx, ty, 58);
    }

    ctx2d.fillStyle = '#7D4E2B';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('SCHWARZWALD', cx, cy + rad * 0.30, rad * 0.85);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.42, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.black_forest_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_dark_wood) matByName.mat_clock_dark_wood.color.set(p.darkWood);
    if (matByName.mat_clock_roof) matByName.mat_clock_roof.color.set(p.roof);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.trim);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_cuckoo_bird) matByName.mat_cuckoo_bird.color.set(p.bird);
    if (matByName.mat_clock_leaf) matByName.mat_clock_leaf.color.set(p.leaf);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.25);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.48);
    }
  });

  // --- Primary Structure: Rear Mounting Plaque, Chalet Case, Gable & Pitched Roof ---
  const backPlateGeo = makeRoundedBox(L.caseW + 0.044 * S, L.caseH + 0.056 * S, L.backThick, 0.010 * S, 2, smooth);
  const backPlate = markNamedPart(makeMesh('clock_back_plate', backPlateGeo, matDarkWood));
  backPlate.position.set(0, L.caseBotY + L.caseH * 0.5, L.backThick * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.036 * S], [0.026 * S, 0.036 * S], [0.032 * S, -0.024 * S], [0, -0.042 * S], [-0.032 * S, -0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }
  ));
  const rearHanger = makeMesh('clock_rear_hanger', hangerGeo, matBrass);
  rearHanger.position.set(0, L.caseTopY - 0.04 * S, 0.003 * S);
  animGroup.add(rearHanger);
  hangerGeo.dispose();

  const rearHatchGeo = makeRoundedBox(L.caseW * 0.56, L.caseH * 0.46, 0.014 * S, 0.006 * S, 1, 2.6);
  const rearHatch = makeMesh('clock_rear_hatch', rearHatchGeo, matWood);
  rearHatch.position.set(0, L.caseBotY + L.caseH * 0.45, 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const caseGeo = makeRoundedBox(L.caseW, L.caseH, L.caseD, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.96 });
  const caseMesh = markNamedPart(makeMesh('clock_chalet_case', caseGeo, matWood));
  caseMesh.position.set(0, L.caseBotY + L.caseH * 0.5, L.backThick + L.caseD * 0.5);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.056 * S, L.plinthH, L.caseD + 0.044 * S, 0.012 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('clock_base_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.caseBotY + L.plinthH * 0.35, L.backThick + L.caseD * 0.5 + 0.012 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const corbelGeo = makeBeveledExtrude(
    [[-0.034 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.022 * S, -0.028 * S], [0, -0.052 * S], [-0.022 * S, -0.028 * S]],
    0.042 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S }
  );
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`clock_base_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matDarkWood);
    corbel.position.set(sx * (L.caseW * 0.34), L.caseBotY - 0.012 * S, L.frontZ - 0.028 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const gableHalfW = L.caseW * 0.49;
  const gableGeo = makeBeveledExtrude(
    [[-gableHalfW, 0], [gableHalfW, 0], [0, L.roofPitchH - 0.012 * S]],
    L.caseD - 0.012 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S }
  );
  const gableMesh = markNamedPart(makeMesh('clock_gable_attic', gableGeo, matWood));
  gableMesh.position.set(0, L.caseTopY - 0.012 * S, L.backThick + L.caseD * 0.5);
  animGroup.add(gableMesh);
  gableGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('clock_chalet_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.caseTopY - 0.024 * S, L.roofCenterZ);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, L.roofD + 0.032 * S, 0.008 * S, 1, 2.6));
  const ridgeBeam = makeMesh('clock_roof_ridge', ridgeBeamGeo, matDarkWood);
  ridgeBeam.position.set(0, L.caseTopY - 0.024 * S + L.roofPitchH + L.roofThick * 0.45, L.roofCenterZ);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.016 * S, 0.024 * S], [0.026 * S, 0.048 * S],
    [0.014 * S, 0.072 * S], [0.006 * S, 0.098 * S], [0, 0.108 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('clock_roof_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.caseTopY - 0.024 * S + L.roofPitchH + L.roofThick * 0.80, L.roofCenterZ + L.roofD * 0.46);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const eaveZ = L.roofCenterZ + L.roofD * 0.47;
  const ridgePeakY = L.caseTopY - 0.024 * S + L.roofPitchH + 0.008 * S;
  const eaveTipY = L.caseTopY - 0.024 * S + evalFlaredRoofY(L.roofW * 0.48, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `clock_bargeboard_${sx > 0 ? 'l' : 'r'}`,
      [0, ridgePeakY, eaveZ],
      [sx * L.roofW * 0.48, eaveTipY, eaveZ],
      0.014 * S, matDarkWood, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Corner timber posts & brass rivets
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.caseH - 0.02 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const quoin = makeMesh(`clock_corner_post_${sx > 0 ? 'l' : 'r'}`, quoinGeo, matDarkWood);
    quoin.position.set(sx * (L.caseW * 0.5 - 0.008 * S), L.caseBotY + L.caseH * 0.5, L.frontZ - 0.010 * S);
    animGroup.add(quoin);

    for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
      const rv = makeMesh(`clock_brass_rivet_${sx > 0 ? 'l' : 'r'}_${ryIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.caseBotY + L.caseH * ryFrac, L.frontZ + 0.009 * S);
      animGroup.add(rv);
    }
  }
  quoinGeo.dispose();
  rivetGeo.dispose();

  // Asymmetric side brass chime gong on -X flank
  const gongBellGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.044 * S, 0.010 * S], [0.048 * S, 0.026 * S], [0.036 * S, 0.042 * S], [0, 0.046 * S]
  ], 16);
  const gongBell = makeMesh('clock_side_gong', gongBellGeo, matBrass);
  gongBell.rotation.z = Math.PI * 0.5;
  gongBell.position.set(-L.caseW * 0.5 - 0.006 * S, L.dialCenterY + 0.03 * S, L.backThick + L.caseD * 0.55);
  animGroup.add(gongBell);
  gongBellGeo.dispose();

  // --- Secondary: Clock Dial, Brass Bezel & Articulated Hands ---
  const dialPlateGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.018 * S, 28);
  dialPlateGeo.rotateX(Math.PI * 0.5);
  const dialPlate = markNamedPart(makeMesh('clock_dial_plate', dialPlateGeo, matDarkWood));
  dialPlate.position.set(0, L.dialCenterY, L.frontZ + 0.009 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('clock_dial_face', dialPlate, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bezelMesh = markNamedPart(makeMesh(
    'clock_dial_bezel',
    new THREE.TorusGeometry(L.rDial * 0.98, 0.015 * S, 10, 28),
    matBrass
  ));
  bezelMesh.position.set(0, L.dialCenterY, L.frontZ + 0.018 * S);
  animGroup.add(bezelMesh);

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.dialCenterY, L.frontZ + 0.030 * S], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, Math.PI * 0.28] });
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.008 * S, -0.016 * S], [0.008 * S, -0.016 * S], [0.006 * S, L.rDial * 0.42], [0.014 * S, L.rDial * 0.50], [0, L.rDial * 0.62], [-0.014 * S, L.rDial * 0.50], [-0.006 * S, L.rDial * 0.42]],
    0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S }
  ));
  hourOffset.add(makeMesh('clock_hour_hand', hourHandGeo, matBrass));
  hourHandGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.dialCenterY, L.frontZ + 0.038 * S], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -Math.PI * 0.16] });
  const minuteHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.006 * S, -0.020 * S], [0.006 * S, -0.020 * S], [0.0045 * S, L.rDial * 0.66], [0.010 * S, L.rDial * 0.74], [0, L.rDial * 0.84], [-0.010 * S, L.rDial * 0.74], [-0.0045 * S, L.rDial * 0.66]],
    0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.0018 * S }
  ));
  minuteOffset.add(makeMesh('clock_minute_hand', minuteHandGeo, matIron));
  minuteHandGeo.dispose();

  const capNutGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.013 * S, 0.006 * S], [0.009 * S, 0.012 * S], [0, 0.015 * S]
  ], 12);
  capNutGeo.rotateX(Math.PI * 0.5);
  const capNut = makeMesh('clock_center_cap', capNutGeo, matBrass);
  capNut.position.set(0, L.dialCenterY, L.frontZ + 0.041 * S);
  animGroup.add(capNut);
  capNutGeo.dispose();

  // --- Secondary: Recessed Cuckoo Nest, Hinged Twin Shutters & Pop-Out Cuckoo Bird ---
  const nestGeo = makeRecessedPanel(L.nestW, L.nestH, L.nestD, 0.016 * S, L.nestD * 0.72, 0.005 * S, { upAxis: '+z' });
  const nestMesh = markNamedPart(makeMesh('cuckoo_nest_frame', nestGeo, matDarkWood));
  nestMesh.position.set(0, L.nestCenterY, L.nestFrontZ - L.nestD * 0.5);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  const nestGlowGeo = makeRoundedBox(L.nestW * 0.54, L.nestH * 0.54, 0.008 * S, 0.003 * S, 1, 2.2);
  const nestGlow = makeMesh('cuckoo_nest_glow', nestGlowGeo, matGlow, false);
  nestGlow.position.set(0, L.nestCenterY, L.nestFrontZ - L.nestD * 0.64);
  animGroup.add(nestGlow);
  nestGlowGeo.dispose();

  const nestArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.nestW * 0.56, 0], [L.nestW * 0.56, 0], [0, 0.038 * S]],
    0.026 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }
  ));
  const nestArch = makeMesh('cuckoo_nest_pediment', nestArchGeo, matBrass);
  nestArch.position.set(0, L.nestCenterY + L.nestH * 0.5 - 0.004 * S, L.nestFrontZ - 0.006 * S);
  animGroup.add(nestArch);
  nestArchGeo.dispose();

  const shutterW = L.nestW * 0.44;
  const shutterH = L.nestH * 0.78;
  const shutterD = 0.012 * S;
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, shutterD, 0.004 * S, 1, 2.6));
  const shutterBossGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.nestW * 0.45, L.nestCenterY, L.nestFrontZ + 0.004 * S], {
    role: 'shutter_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.78, 0] });
  const doorLMesh = makeMesh('cuckoo_shutter_l', shutterGeo, matWood);
  doorLMesh.position.set(shutterW * 0.5, 0, shutterD * 0.5);
  doorLOffset.add(doorLMesh);
  const bossL = makeMesh('cuckoo_shutter_boss_l', shutterBossGeo, matBrass);
  bossL.position.set(shutterW * 0.72, 0, shutterD + 0.003 * S);
  doorLOffset.add(bossL);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.nestW * 0.45, L.nestCenterY, L.nestFrontZ + 0.004 * S], {
    role: 'shutter_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * 1.78, 0] });
  const doorRMesh = makeMesh('cuckoo_shutter_r', shutterGeo, matWood);
  doorRMesh.position.set(-shutterW * 0.5, 0, shutterD * 0.5);
  doorROffset.add(doorRMesh);
  const bossR = makeMesh('cuckoo_shutter_boss_r', shutterBossGeo, matBrass);
  bossR.position.set(-shutterW * 0.72, 0, shutterD + 0.003 * S);
  doorROffset.add(bossR);
  shutterGeo.dispose();
  shutterBossGeo.dispose();

  const cuckooPivot = markNamedPart(mountPivotAtLocal('cuckoo_bird_pivot', animGroup, [0, L.nestCenterY - L.nestH * 0.16, L.nestFrontZ - 0.044 * S], {
    role: 'cuckoo_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.cuckooSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const cuckooOffset = makeOffsetGroup(cuckooPivot, 'cuckoo_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.cuckooSlideMax]
  });

  const perchGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.088 * S, 0.003 * S, 1, 2.4);
  const perchMesh = makeMesh('cuckoo_perch_rail', perchGeo, matDarkWood);
  perchMesh.position.set(0, -0.010 * S, -0.012 * S);
  cuckooOffset.add(perchMesh);
  perchGeo.dispose();

  const birdBodyGeo = makeSmoothBlob(0.026 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 0.85, scaleY: 0.92, scaleZ: 1.30, seed: 11 });
  const birdBody = markNamedPart(makeMesh('cuckoo_bird_body', birdBodyGeo, matBird));
  birdBody.position.set(0, 0.014 * S, 0.006 * S);
  cuckooOffset.add(birdBody);
  birdBodyGeo.dispose();

  const birdHeadGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.95, scaleY: 0.98, scaleZ: 1.05, seed: 17 });
  const birdHead = makeMesh('cuckoo_bird_head', birdHeadGeo, matBird);
  birdHead.position.set(0, 0.036 * S, 0.024 * S);
  cuckooOffset.add(birdHead);
  birdHeadGeo.dispose();

  const beakGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0.002 * S], [0.004 * S, 0.014 * S], [0, 0.024 * S]], 8);
  beakGeo.rotateX(Math.PI * 0.5);
  const beakMesh = makeMesh('cuckoo_bird_beak', beakGeo, matBrass);
  beakMesh.position.set(0, 0.034 * S, 0.036 * S);
  cuckooOffset.add(beakMesh);
  beakGeo.dispose();

  const rEye = 0.0038 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 8, 6);
  const wingGeo = makeCurvedPatch(0.032 * S, 0.022 * S, 0.006 * S, 0.35, 0.15, { segX: 4, segY: 3, oval: 0.85 });
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`cuckoo_bird_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
    eye.position.set(sx * 0.012 * S, 0.039 * S, 0.034 * S);
    cuckooOffset.add(eye);

    const wing = makeMesh(`cuckoo_bird_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matDarkWood);
    wing.position.set(sx * 0.021 * S, 0.016 * S, 0.002 * S);
    wing.rotation.set(0.18, sx * Math.PI * 0.42, sx * -0.15);
    cuckooOffset.add(wing);
  }
  eyeGeo.dispose();
  wingGeo.dispose();

  const tailGeo = makeBeveledExtrude(
    [[-0.008 * S, 0], [0.008 * S, 0], [0.015 * S, 0.032 * S], [-0.015 * S, 0.032 * S]],
    0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S }
  );
  const birdTail = makeMesh('cuckoo_bird_tail', tailGeo, matDarkWood);
  birdTail.position.set(0, 0.018 * S, -0.022 * S);
  birdTail.rotation.x = -0.82;
  cuckooOffset.add(birdTail);
  tailGeo.dispose();

  // --- Structure Toggle: Alpine Carvings, Balcony, Oak Leaves & Asymmetric Roof Chimney ---
  if (L.hasAlpineCarvings) {
    const balconyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.72, 0.020 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    const balcony = markNamedPart(makeMesh('clock_alpine_balcony', balconyGeo, matDarkWood));
    balcony.position.set(0, L.caseBotY + L.plinthH + 0.018 * S, L.frontZ + 0.026 * S);
    animGroup.add(balcony);
    balconyGeo.dispose();

    const railGeo = makeRoundedBox(L.caseW * 0.68, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const rail = makeMesh('clock_balcony_rail', railGeo, matWood);
    rail.position.set(0, L.caseBotY + L.plinthH + 0.066 * S, L.frontZ + 0.048 * S);
    animGroup.add(rail);
    railGeo.dispose();

    for (let i = -2; i <= 2; i++) {
      const px = i * (L.caseW * 0.145);
      makeStrutBetween(
        `clock_baluster_${i + 3}`,
        [px, L.caseBotY + L.plinthH + 0.024 * S, L.frontZ + 0.048 * S],
        [px, L.caseBotY + L.plinthH + 0.064 * S, L.frontZ + 0.048 * S],
        0.0065 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.048 * S], [0.022 * S, -0.024 * S], [0.032 * S, 0.006 * S], [0.018 * S, 0.036 * S], [0, 0.056 * S], [-0.018 * S, 0.036 * S], [-0.032 * S, 0.006 * S], [-0.022 * S, -0.024 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S }
    ));
    for (const sx of [-1, 1]) {
      const leaf = makeMesh(`clock_oak_leaf_${sx > 0 ? 'l' : 'r'}`, leafGeo, matLeaf);
      leaf.position.set(sx * (L.caseW * 0.38), L.dialCenterY + 0.08 * S, L.frontZ + 0.008 * S);
      leaf.rotation.set(0, 0, sx * -0.42 + (rand() - 0.5) * 0.05);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const chimX = L.caseW * 0.28;
    const chimRoofY = L.caseTopY - 0.024 * S + evalFlaredRoofY(chimX, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
    const chimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.125 * S, 0.066 * S, 0.008 * S, 1, 2.5));
    const chimney = markNamedPart(makeMesh('clock_roof_chimney', chimGeo, matDarkWood));
    chimney.position.set(chimX, chimRoofY + 0.042 * S, L.roofCenterZ - 0.02 * S);
    animGroup.add(chimney);
    chimGeo.dispose();

    const chimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.020 * S, 0.084 * S, 0.006 * S, 1, 2.5));
    const chimCap = makeMesh('clock_chimney_cap', chimCapGeo, matBrass);
    chimCap.position.set(chimX, chimRoofY + 0.112 * S, L.roofCenterZ - 0.02 * S);
    animGroup.add(chimCap);
    chimCapGeo.dispose();
  }

  // --- Kinetic Pendulum & Pine-Cone Counterweights ---
  const pendPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.caseBotY + 0.016 * S, L.backThick + L.caseD * 0.45], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    idleMotion: { swayAmpDeg: 14, swayHz: 0.5 }
  }));
  const pendOffset = makeOffsetGroup(pendPivot, 'pendulum_rest_offset', { rot: [0, 0, 0.14] });
  makeStrutBetween('pendulum_rod', [0, 0, 0], [0, -L.pendulumLen, 0], 0.0055 * S, matBrass, {
    embed: 0.010 * S, radialSeg: 8, parent: pendOffset
  });

  const bobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.056 * S], [0.036 * S, -0.028 * S], [0.048 * S, 0.008 * S], [0.026 * S, 0.042 * S], [0, 0.062 * S], [-0.026 * S, 0.042 * S], [-0.048 * S, 0.008 * S], [-0.036 * S, -0.028 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S }
  ));
  const pendBob = markNamedPart(makeMesh('pendulum_leaf_bob', bobGeo, matLeaf));
  pendBob.position.set(0, -L.pendulumLen, 0.002 * S);
  pendOffset.add(pendBob);
  bobGeo.dispose();

  const bobNutGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const bobNut = makeMesh('pendulum_adjust_nut', bobNutGeo, matBrass);
  bobNut.position.set(0, -L.pendulumLen - 0.058 * S, 0.002 * S);
  pendOffset.add(bobNut);
  bobNutGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, -0.082 * S], [0.010 * S, -0.076 * S], [0.022 * S, -0.052 * S], [0.016 * S, -0.042 * S],
    [0.030 * S, -0.018 * S], [0.023 * S, -0.008 * S], [0.033 * S, 0.018 * S], [0.025 * S, 0.030 * S],
    [0.026 * S, 0.052 * S], [0.015 * S, 0.070 * S], [0.007 * S, 0.079 * S], [0, 0.082 * S]
  ], 14);
  const weightSpecs = L.weightCount === 3
    ? [[-L.caseW * 0.28, 0.28 * S, 0.035 * S], [L.caseW * 0.28, 0.34 * S, 0.035 * S], [L.caseW * 0.14, 0.22 * S, -0.025 * S]]
    : [[-L.caseW * 0.26, 0.28 * S, 0.030 * S], [L.caseW * 0.26, 0.34 * S, 0.030 * S]];

  for (let wi = 0; wi < weightSpecs.length; wi++) {
    const [wx, dropLen, wzOff] = weightSpecs[wi];
    const wz = L.backThick + L.caseD * 0.52 + wzOff;
    const wTopY = L.caseBotY - dropLen;
    makeStrutBetween(`weight_chain_${wi + 1}`, [wx, L.caseBotY + 0.016 * S, wz], [wx, wTopY + 0.068 * S, wz], 0.004 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });
    const cone = makeMesh(`pinecone_weight_${wi + 1}`, coneGeo, matIron);
    cone.position.set(wx, wTopY, wz);
    animGroup.add(cone);
  }
  coneGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('wall_mount', animGroup, [0, L.caseTopY - 0.04 * S, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.nestCenterY, L.nestFrontZ - 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.caseTopY - 0.024 * S + L.roofPitchH + L.roofThick, L.roofCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([caseMesh, roofMesh, backPlate], {
    name: 'col_clock_chalet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pendOffset, {
    name: 'col_clock_pendulum',
    type: 'capsule',
    axis: 'y',
    parentNode: pendPivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}