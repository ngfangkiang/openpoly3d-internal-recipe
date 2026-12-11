// Asset: wall_clock_pendulum | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted heirloom pendulum regulator clock with hollow chamber, hinged glass door, swinging pendulum, and articulated hands.

export const meta = {
  id: 'wall_clock_pendulum',
  name: 'Wall Clock Pendulum',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'openable_container', 'animated_pendulum', 'customizable_colorway'],
  sceneTags: ['clock', 'pendulum', 'wall', 'antique', 'retro', 'interior', 'horology'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor flush with the backboard',
    interior_socket: 'Inside lower pendulum chamber for stashing small keys or trinkets',
    top_stack: 'Top cornice ledge for small decorative props when crown is omitted'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ebony_silver', 'mahogany_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasCrownAndWeights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    doorOpen: {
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
      label: 'Walnut Regulator Clock',
      values: { colorway: 'walnut_brass', accentColor: '', caseHeight: 0.96, hasCrownAndWeights: true, doorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ebony Regulator',
      values: { colorway: 'ebony_silver', accentColor: '', caseHeight: 0.76, hasCrownAndWeights: false, doorOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mahogany Chime Clock',
      values: { colorway: 'mahogany_gold', accentColor: '', caseHeight: 1.24, hasCrownAndWeights: true, doorOpen: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Illuminated Clock',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', caseHeight: 1.00, hasCrownAndWeights: true, doorOpen: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Modernist Open-Door Clock',
      values: { colorway: 'ebony_silver', accentColor: '#00E5FF', caseHeight: 1.08, hasCrownAndWeights: false, doorOpen: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_mantel_clock',
    'brass_wall_sconce',
    'antique_key_cabinet',
    'grandfather_floor_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ebony_silver', 'mahogany_gold'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.76, 1.24, 0.96);
  const hasCrownAndWeights = options.hasCrownAndWeights !== undefined ? Boolean(options.hasCrownAndWeights) : true;
  const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasCrownAndWeights, doorOpen, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:  { wood: '#6E4726', woodDark: '#4D2F18', metal: '#D4A24C', iron: '#343A42', velvet: '#5A1F28', enamel: '#FAF3E3', glow: '#FF9E2C' },
    ebony_silver:  { wood: '#353840', woodDark: '#23262C', metal: '#C2CCD6', iron: '#1E2228', velvet: '#22314A', enamel: '#F2F5F8', glow: '#00E5FF' },
    mahogany_gold: { wood: '#7D3326', woodDark: '#552018', metal: '#E6B84C', iron: '#2E2624', velvet: '#244A34', enamel: '#FFF6E5', glow: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = caseHeight * S;
  const caseD = 0.165 * S;
  const backThick = 0.022 * S;
  const trunkW = 0.34 * S;
  const hoodW = 0.40 * S;
  const plinthH = 0.056 * S;
  const midCorniceH = 0.036 * S;
  const topCorniceH = 0.044 * S;
  const hoodH = 0.36 * S;
  const trunkH = Math.max(0.30 * S, totalH - plinthH - midCorniceH - hoodH - topCorniceH);
  const wallBorder = 0.036 * S;
  const recessDepth = caseD * 0.72;
  const caseCenterZ = backThick + caseD * 0.5;
  const caseFrontZ = backThick + caseD;
  const trunkBotY = plinthH;
  const trunkCenterY = trunkBotY + trunkH * 0.5;
  const midCorniceY = trunkBotY + trunkH + midCorniceH * 0.5;
  const hoodBotY = trunkBotY + trunkH + midCorniceH;
  const dialCenterY = hoodBotY + hoodH * 0.5;
  const topCorniceY = hoodBotY + hoodH + topCorniceH * 0.5;
  const topCorniceTopY = hoodBotY + hoodH + topCorniceH;
  const rDial = Math.min(hoodW, hoodH) * 0.36;
  const rBezel = rDial + 0.018 * S;
  const dialFrontZ = caseFrontZ + 0.008 * S;
  const pendulumPivotY = trunkBotY + trunkH - 0.028 * S;
  const pendulumZ = backThick + caseD * 0.52;
  const pendulumLen = trunkH * 0.68;
  const rBob = Math.min(0.058 * S, trunkW * 0.19);
  const doorHingeX = -trunkW * 0.5 + 0.014 * S;
  const doorHingeZ = caseFrontZ + 0.004 * S;
  const doorW = trunkW - 0.028 * S;
  const doorH = trunkH - 0.016 * S;
  const rPilaster = 0.019 * S;
  const rWeight = 0.017 * S;
  const rFinial = 0.022 * S;

  const L = strictLayout({
    S, totalH, caseD, backThick, trunkW, hoodW, plinthH, midCorniceH, topCorniceH,
    hoodH, trunkH, wallBorder, recessDepth, caseCenterZ, caseFrontZ,
    trunkBotY, trunkCenterY, midCorniceY, hoodBotY, dialCenterY, topCorniceY, topCorniceTopY,
    rDial, rBezel, dialFrontZ, pendulumPivotY, pendulumZ, pendulumLen, rBob,
    doorHingeX, doorHingeZ, doorW, doorH, rPilaster, rWeight, rFinial, hasCrownAndWeights
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_clock_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matEnamel = makeMat('mat_clock_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.40, metalness: 0.04
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#FFFBF0');
    grad.addColorStop(0.84, '#F5E9CE');
    grad.addColorStop(1, '#DFCBA2');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3B2C1A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHr = i % 5 === 0;
      const r0 = rad * (isHr ? 0.84 : 0.875);
      const r1 = rad * 0.935;
      ctx2d.strokeStyle = isHr ? '#241B12' : '#5A4A36';
      ctx2d.lineWidth = isHr ? 4.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#231A12';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nr = rad * 0.70;
      ctx2d.fillText(numerals[i], cx + Math.cos(a) * nr, cy + Math.sin(a) * nr, 56);
    }

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.48, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#6B4E24';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('REGULATOR', cx, cy - rad * 0.28, rad * 0.72);
    ctx2d.font = '14px Georgia, serif';
    ctx2d.fillText('EST. 1884', cx, cy + rad * 0.30, rad * 0.64);

    for (const wx of [-0.22, 0.22]) {
      ctx2d.fillStyle = '#B8893A';
      ctx2d.beginPath();
      ctx2d.arc(cx + wx * rad, cy + rad * 0.11, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E1A16';
      ctx2d.beginPath();
      ctx2d.arc(cx + wx * rad, cy + rad * 0.11, 5.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.06,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.metal);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_velvet) matByName.mat_clock_velvet.color.set(p.velvet);
    if (matByName.mat_clock_enamel) matByName.mat_clock_enamel.color.set(p.enamel);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.45);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.42);
    }
  });

  // 1. Rear Backboard & Back-3/4 Mounting Hardware
  const backGeo = makeRoundedBox(L.trunkW * 0.94, L.totalH - 0.03 * S, L.backThick, 0.008 * S, 2, smooth);
  const backMesh = markNamedPart(makeMesh('clock_backboard', backGeo, matWoodDark));
  backMesh.position.set(0, L.totalH * 0.5, L.backThick * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trunkW * 0.50, L.hoodH * 0.52, 0.009 * S, 0.003 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('clock_rear_chime_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.dialCenterY, 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.042 * S], [0.032 * S, 0.042 * S], [0.026 * S, -0.022 * S], [0, -0.038 * S], [-0.026 * S, -0.022 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rearHanger = makeMesh('clock_rear_hanger', hangerGeo, matIron);
  rearHanger.position.set(0, L.topCorniceY - 0.02 * S, 0.003 * S);
  animGroup.add(rearHanger);
  hangerGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.007 * S], [0.012 * S, 0.010 * S], [0, 0.010 * S]
  ], 10);
  for (const [bi, bx] of [[1, -L.trunkW * 0.34], [2, L.trunkW * 0.34]]) {
    const bumper = makeMesh(`clock_rear_bumper_${bi}`, bumperGeo, matIron);
    bumper.rotation.x = -Math.PI * 0.5;
    bumper.position.set(bx, L.plinthH + 0.045 * S, 0.009 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Lower Pendulum Trunk (True Hollow Recessed Cavity)
  const trunkGeo = makeRecessedPanel(L.trunkW, L.trunkH, L.caseD, L.wallBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const trunkMesh = markNamedPart(makeMesh('clock_trunk_case', trunkGeo, matWood));
  trunkMesh.position.set(0, L.trunkCenterY, L.caseCenterZ);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const velvetW = L.trunkW - L.wallBorder * 2.18;
  const velvetH = L.trunkH - L.wallBorder * 2.18;
  const velvetGeo = makeRoundedBox(velvetW, velvetH, 0.010 * S, 0.003 * S, 1, 2.4);
  const velvetMesh = makeMesh('clock_interior_velvet', velvetGeo, matVelvet);
  velvetMesh.position.set(0, L.trunkCenterY, L.caseFrontZ - L.recessDepth + 0.008 * S);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const beatScaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-velvetW * 0.36, 0], [velvetW * 0.36, 0], [velvetW * 0.28, 0.026 * S], [0, 0.034 * S], [-velvetW * 0.28, 0.026 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const beatScale = makeMesh('clock_beat_scale', beatScaleGeo, matBrass);
  beatScale.position.set(0, L.trunkBotY + L.wallBorder + 0.008 * S, L.caseFrontZ - L.recessDepth + 0.016 * S);
  animGroup.add(beatScale);
  beatScaleGeo.dispose();

  const glowBarGeo = makeRoundedBox(velvetW * 0.56, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const glowBar = markNamedPart(makeMesh('clock_chamber_glow', glowBarGeo, matGlow, false));
  glowBar.position.set(0, L.trunkBotY + L.trunkH - L.wallBorder - 0.010 * S, L.caseCenterZ + 0.018 * S);
  animGroup.add(glowBar);
  glowBarGeo.dispose();

  // Base Plinth & Turned Bottom Drop Finial
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trunkW + 0.044 * S, L.plinthH, L.caseD + 0.026 * S, 0.012 * S, 2, smooth, 1.06));
  const plinthMesh = markNamedPart(makeMesh('clock_base_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.caseCenterZ + 0.008 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const dropGeo = makeLatheProfile([
    [0, -0.068 * S], [0.008 * S, -0.056 * S], [0.019 * S, -0.034 * S],
    [0.012 * S, -0.014 * S], [0.024 * S, -0.004 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const bottomDrop = makeMesh('clock_bottom_finial', dropGeo, matBrass);
  bottomDrop.position.set(0, 0.006 * S, L.caseCenterZ + 0.010 * S);
  animGroup.add(bottomDrop);
  dropGeo.dispose();

  // Turned Flanking Half-Column Pilasters
  const pilH = L.trunkH - 0.012 * S;
  const pilGeo = makeLatheProfile([
    [0, 0], [L.rPilaster * 1.24, 0], [L.rPilaster * 1.24, 0.024 * S],
    [L.rPilaster * 0.92, 0.038 * S], [L.rPilaster, pilH * 0.45],
    [L.rPilaster * 0.86, pilH - 0.038 * S], [L.rPilaster * 1.24, pilH - 0.024 * S],
    [L.rPilaster * 1.24, pilH], [0, pilH]
  ], 12);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const pil = makeMesh(`clock_pilaster_${side}`, pilGeo, matWoodDark);
    pil.position.set(sx * (L.trunkW * 0.5 + 0.004 * S), L.trunkBotY + 0.006 * S, L.caseFrontZ - 0.012 * S);
    animGroup.add(pil);
  }
  pilGeo.dispose();

  // 3. Stepped Mid Cornice, Upper Dial Hood & Top Cornice
  const midCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.024 * S, L.midCorniceH, L.caseD + 0.030 * S, 0.010 * S, 2, smooth, 1.05));
  const midCornice = markNamedPart(makeMesh('clock_mid_cornice', midCorniceGeo, matWoodDark));
  midCornice.position.set(0, L.midCorniceY, L.caseCenterZ + 0.010 * S);
  animGroup.add(midCornice);
  midCorniceGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.caseD + 0.008 * S, 0.016 * S, 2, smooth, 0.97));
  const hoodMesh = markNamedPart(makeMesh('clock_dial_housing', hoodGeo, matWood));
  hoodMesh.position.set(0, L.dialCenterY, L.caseCenterZ + 0.002 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const topCorniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.056 * S, L.topCorniceH, L.caseD + 0.044 * S, 0.012 * S, 2, smooth, 1.08));
  const topCornice = markNamedPart(makeMesh('clock_top_cornice', topCorniceGeo, matWoodDark));
  topCornice.position.set(0, L.topCorniceY, L.caseCenterZ + 0.014 * S);
  animGroup.add(topCornice);
  topCorniceGeo.dispose();

  // Turned Brass Dial Bezel & Enamel Face Disk
  const bezelGeo = makeLatheProfile([
    [L.rDial * 0.94, 0], [L.rBezel, 0], [L.rBezel + 0.005 * S, 0.010 * S],
    [L.rBezel - 0.003 * S, 0.026 * S], [L.rDial * 0.96, 0.028 * S],
    [L.rDial * 0.94, 0.018 * S], [L.rDial * 0.94, 0]
  ], 28);
  const bezelMesh = markNamedPart(makeMesh('clock_dial_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialCenterY, L.caseFrontZ - 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dialDiskGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [0, 0.012 * S]
  ], 28);
  const dialDisk = markNamedPart(makeMesh('clock_dial_face', dialDiskGeo, matEnamel));
  dialDisk.rotation.x = Math.PI * 0.5;
  dialDisk.position.set(0, L.dialCenterY, L.caseFrontZ - 0.004 * S);
  animGroup.add(dialDisk);
  dialDiskGeo.dispose();

  mountSurfaceDecal('clock_dial_decal', dialDisk, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Articulated Clock Hands (10:10 Classic Horology Display Pose via Offset Groups)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.dialCenterY, L.dialFrontZ + 0.007 * S], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.88] });
  const hrLen = L.rDial * 0.56;
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, -0.016 * S], [0.006 * S, -0.016 * S], [0.005 * S, hrLen * 0.62],
    [0.012 * S, hrLen * 0.74], [0, hrLen], [-0.012 * S, hrLen * 0.74], [-0.005 * S, hrLen * 0.62]
  ], 0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }));
  hourOffset.add(makeMesh('clock_hour_hand', hourGeo, matIron));
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.dialCenterY, L.dialFrontZ + 0.013 * S], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.5, spinAxis: 'z' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.05] });
  const minLen = L.rDial * 0.80;
  const minuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0045 * S, -0.020 * S], [0.0045 * S, -0.020 * S], [0.004 * S, minLen * 0.76],
    [0.0085 * S, minLen * 0.84], [0, minLen], [-0.0085 * S, minLen * 0.84], [-0.004 * S, minLen * 0.76]
  ], 0.0035 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }));
  minuteOffset.add(makeMesh('clock_minute_hand', minuteGeo, matIron));
  minuteGeo.dispose();

  const centerCapGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.006 * S], [0.006 * S, 0.011 * S], [0, 0.013 * S]
  ], 12);
  const centerCap = makeMesh('clock_hand_cap', centerCapGeo, matBrass);
  centerCap.rotation.x = Math.PI * 0.5;
  centerCap.position.set(0, L.dialCenterY, L.dialFrontZ + 0.010 * S);
  animGroup.add(centerCap);
  centerCapGeo.dispose();

  const dialGlassGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.96, 0], [L.rDial * 0.96, 0.004 * S], [0, 0.004 * S]
  ], 24);
  const dialGlass = makeMesh('clock_dial_glass', dialGlassGeo, matGlass, false);
  dialGlass.rotation.x = Math.PI * 0.5;
  dialGlass.position.set(0, L.dialCenterY, L.caseFrontZ + 0.021 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // 4. Articulated Swinging Pendulum (Zeroed Rest Pose + Preview Swing Offset)
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendulumPivotY, L.pendulumZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] },
    idleMotion: { swayAmpDeg: 14, swayHz: 0.5 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_offset', { rot: [0, 0, 0.11] });

  const hangerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  pendulumOffset.add(makeMesh('pendulum_hanger', hangerBlockGeo, matBrass));
  hangerBlockGeo.dispose();

  makeStrutBetween('pendulum_rod_center', [0, 0, 0], [0, -L.pendulumLen, 0], [0.0055 * S, 0.0055 * S], matBrass, {
    embed: 0.008 * S, radialSeg: 10, parent: pendulumOffset
  });
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    makeStrutBetween(`pendulum_lyre_${side}`, [sx * 0.011 * S, -0.024 * S, 0], [sx * 0.018 * S, -L.pendulumLen + L.rBob * 0.65, 0], [0.0032 * S, 0.0032 * S], matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: pendulumOffset
    });
  }

  const bobGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rBob * 0.52, -0.012 * S], [L.rBob * 0.90, -0.006 * S],
    [L.rBob, 0], [L.rBob * 0.90, 0.006 * S], [L.rBob * 0.52, 0.012 * S], [0, 0.014 * S]
  ], 24);
  const bobMesh = markNamedPart(makeMesh('pendulum_bob', bobGeo, matBrass));
  bobMesh.rotation.x = Math.PI * 0.5;
  bobMesh.position.set(0, -L.pendulumLen, 0);
  pendulumOffset.add(bobMesh);
  bobGeo.dispose();

  const bobRingGeo = new THREE.TorusGeometry(L.rBob * 0.70, 0.0038 * S, 8, 22);
  const bobRing = makeMesh('pendulum_bob_ring', bobRingGeo, matWoodDark);
  bobRing.position.set(0, -L.pendulumLen, 0.009 * S);
  pendulumOffset.add(bobRing);
  bobRingGeo.dispose();

  const nutGeo = makeLatheProfile([
    [0, -0.024 * S], [0.008 * S, -0.020 * S], [0.011 * S, -0.010 * S], [0.006 * S, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const ratingNut = makeMesh('pendulum_rating_nut', nutGeo, matBrass);
  ratingNut.position.set(0, -L.pendulumLen - L.rBob + 0.004 * S, 0);
  pendulumOffset.add(ratingNut);
  nutGeo.dispose();

  // 5. Hinged Front Glass Chamber Door (Swings Outward Around -Y on Viewer-Left Hinge)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.trunkCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: doorOpen
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -doorOpen * 1.65, 0] });

  const stileW = 0.026 * S;
  const doorThick = 0.018 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, doorThick, 0.004 * S, 1, 2.8));
  const doorStileL = makeMesh('door_stile_l', stileGeo, matWood);
  doorStileL.position.set(stileW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorStileL);
  const doorStileR = makeMesh('door_stile_r', stileGeo, matWood);
  doorStileR.position.set(L.doorW - stileW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorStileR);
  stileGeo.dispose();

  const railLen = L.doorW - stileW * 1.85;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, stileW, doorThick - 0.002 * S, 0.004 * S, 1, 2.8));
  const doorRailTop = makeMesh('door_rail_top', railGeo, matWood);
  doorRailTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - stileW * 0.5, doorThick * 0.5);
  doorOffset.add(doorRailTop);
  const doorRailBot = makeMesh('door_rail_bot', railGeo, matWood);
  doorRailBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + stileW * 0.5, doorThick * 0.5);
  doorOffset.add(doorRailBot);
  railGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - stileW * 1.8, L.doorH - stileW * 1.8, 0.004 * S, 0.001 * S, 1, 2.0);
  const doorGlass = markNamedPart(makeMesh('door_glass_pane', doorGlassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, doorThick * 0.45);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.018 * S], [0.0065 * S, -0.018 * S], [0.0065 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const [hi, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const hingePin = makeMesh(`door_hinge_${hi}`, hingePinGeo, matBrass);
    hingePin.position.set(0.002 * S, hy, 0.004 * S);
    doorOffset.add(hingePin);
  }
  hingePinGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.005 * S, 0.008 * S], [0.011 * S, 0.014 * S], [0.009 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);
  const doorKnob = markNamedPart(makeMesh('door_brass_knob', knobGeo, matBrass));
  doorKnob.rotation.x = Math.PI * 0.5;
  doorKnob.position.set(L.doorW - stileW * 0.5, 0.015 * S, doorThick - 0.002 * S);
  doorOffset.add(doorKnob);
  knobGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, 0.018 * S], [0.008 * S, 0.018 * S], [0.006 * S, -0.018 * S], [-0.006 * S, -0.018 * S]
  ], 0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const doorEsc = makeMesh('door_key_escutcheon', escGeo, matBrass);
  doorEsc.position.set(L.doorW - stileW * 0.5, -0.032 * S, doorThick + 0.001 * S);
  doorOffset.add(doorEsc);
  escGeo.dispose();

  // 6. Optional Baroque Pediment Crown, Brass Finials, Counterweights & Rosettes (Structure Toggle)
  if (L.hasCrownAndWeights) {
    const crownH = 0.135 * S;
    const crownW = L.hoodW * 0.86;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-crownW * 0.5, 0], [crownW * 0.5, 0], [crownW * 0.42, crownH * 0.36],
      [crownW * 0.24, crownH * 0.78], [0, crownH],
      [-crownW * 0.24, crownH * 0.78], [-crownW * 0.42, crownH * 0.36]
    ], L.caseD * 0.56, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const crownMesh = markNamedPart(makeMesh('clock_crown_pediment', crownGeo, matWood));
    crownMesh.position.set(0, L.topCorniceTopY - 0.008 * S, L.caseCenterZ + 0.012 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [L.rFinial * 0.92, 0], [L.rFinial * 0.72, 0.014 * S],
      [L.rFinial * 0.44, 0.024 * S], [L.rFinial, 0.048 * S],
      [L.rFinial * 0.55, 0.072 * S], [L.rFinial * 0.18, 0.094 * S], [0, 0.106 * S]
    ], 14);
    const centerFinial = markNamedPart(makeMesh('clock_finial_center', finialGeo, matBrass));
    centerFinial.position.set(0, L.topCorniceTopY + crownH - 0.012 * S, L.caseCenterZ + 0.012 * S);
    animGroup.add(centerFinial);

    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const sideFinial = makeMesh(`clock_finial_${side}`, finialGeo, matBrass);
      sideFinial.scale.setScalar(0.76);
      sideFinial.position.set(sx * (L.hoodW * 0.44), L.topCorniceTopY - 0.004 * S, L.caseCenterZ + 0.014 * S);
      animGroup.add(sideFinial);
    }
    finialGeo.dispose();

    const weightH = 0.095 * S;
    const weightGeo = makeLatheProfile([
      [0, 0], [L.rWeight * 0.85, 0], [L.rWeight, 0.008 * S],
      [L.rWeight, weightH - 0.008 * S], [L.rWeight * 0.82, weightH],
      [L.rWeight * 0.35, weightH + 0.010 * S], [0, weightH + 0.012 * S]
    ], 14);
    const weightZ = L.caseFrontZ - L.recessDepth + 0.032 * S;
    const weightX = velvetW * 0.36;
    for (const [side, sx, dropFrac] of [['l', -1, 0.34], ['r', 1, 0.52]]) {
      const wTopY = L.trunkBotY + L.trunkH - L.wallBorder - L.trunkH * dropFrac;
      const wMesh = makeMesh(`clock_weight_${side}`, weightGeo, matBrass);
      wMesh.position.set(sx * weightX, wTopY - weightH, weightZ);
      animGroup.add(wMesh);
      makeStrutBetween(`clock_chain_${side}`, [sx * weightX, L.trunkBotY + L.trunkH - L.wallBorder + 0.008 * S, weightZ], [sx * weightX, wTopY + 0.006 * S, weightZ], [0.0028 * S, 0.0028 * S], matIron, {
        embed: 0.004 * S, radialSeg: 6, parent: animGroup
      });
    }
    weightGeo.dispose();

    const rosetteGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const ros = makeMesh(`clock_rosette_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, rosetteGeo, matBrass);
        ros.scale.set(1, 1, 0.45);
        ros.position.set(sx * (L.hoodW * 0.39), L.dialCenterY + sy * (L.hoodH * 0.37), L.caseFrontZ + 0.006 * S);
        animGroup.add(ros);
      }
    }
    rosetteGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [0, L.trunkBotY + L.wallBorder + 0.05 * S, L.caseCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topCorniceTopY, L.caseCenterZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wall_clock_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}