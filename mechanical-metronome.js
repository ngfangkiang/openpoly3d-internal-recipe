// Asset: mechanical_metronome | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Pyramid mechanical metronome with oscillating pendulum, sliding brass weight, side winding key, and rear inspection hatch.

export const meta = {
  id: 'mechanical_metronome',
  name: 'Mechanical Pyramid Metronome',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'tempo_oscillator', 'customizable_colorway'],
  sceneTags: ['metronome', 'music', 'retro', 'mechanical', 'clockwork', 'prop', 'tabletop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed tempo bay behind the pendulum for a tuning charm or status VFX',
    top_stack: 'Crown cap anchor on top of the pyramid for a small prop or indicator',
    slot_1: 'Right-flank winding shaft for alternate clockwork keys or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_chrome', 'walnut_antique']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasBellSelector: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pendulumAngle: {
      type: 'number',
      group: 'state',
      default: 0.26,
      min: -0.52,
      max: 0.52,
      step: 0.04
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Concert Metronome',
      values: { colorway: 'mahogany_brass', accentColor: '', bodyHeight: 0.34, hasBellSelector: true, pendulumAngle: 0.26, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ebony Practice',
      values: { colorway: 'ebony_chrome', accentColor: '', bodyHeight: 0.26, hasBellSelector: false, pendulumAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Walnut Maestro',
      values: { colorway: 'walnut_antique', accentColor: '', bodyHeight: 0.44, hasBellSelector: true, pendulumAngle: -0.36, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Studio Glow',
      values: { colorway: 'ebony_chrome', accentColor: '#FF9E2C', bodyHeight: 0.36, hasBellSelector: true, pendulumAngle: 0.38, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Silent Metronome',
      values: { colorway: 'walnut_antique', accentColor: '#00E5FF', bodyHeight: 0.30, hasBellSelector: false, pendulumAngle: -0.22, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'vintage_tuning_fork',
    'brass_music_stand',
    'antique_gramophone',
    'clockwork_pocket_watch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_chrome', 'walnut_antique'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.26, 0.44, 0.34);
  const hasBellSelector = options.hasBellSelector !== undefined ? Boolean(options.hasBellSelector) : true;
  const pendulumAngle = clamp(options.pendulumAngle, -0.52, 0.52, 0.26);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasBellSelector, pendulumAngle, nightMode, scale: scaleVal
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
    mahogany_brass: { wood: '#7C3824', woodDark: '#4D2114', metal: '#D4A24C', steel: '#C2CCD6', scaleBg: '#F6ECD8', rubber: '#262930', gem: '#FF9E2C' },
    ebony_chrome:   { wood: '#2B2F38', woodDark: '#1A1D24', metal: '#B8C4D0', steel: '#DCE4EC', scaleBg: '#EEF3F8', rubber: '#181A1F', gem: '#00E5FF' },
    walnut_antique: { wood: '#8B5E38', woodDark: '#5A3A20', metal: '#C99642', steel: '#B4BCC4', scaleBg: '#EFE2C6', rubber: '#2B2622', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = bodyHeight * S;
  const footH = 0.015 * S;
  const plinthH = 0.032 * S;
  const plinthW = totalH * 0.56;
  const plinthD = totalH * 0.52;
  const collarH = 0.014 * S;
  const lowerH = totalH * 0.25;
  const lowerW = plinthW * 0.88;
  const lowerD = plinthD * 0.86;
  const crownH = 0.026 * S;
  const lowerBotY = footH + plinthH + collarH * 0.65;
  const lowerTopY = lowerBotY + lowerH;
  const upperH = Math.max(0.10 * S, totalH - lowerTopY - crownH);
  const upperTopY = lowerTopY + upperH;
  const upperBotW = lowerW * 0.90;
  const upperTopW = lowerW * 0.44;
  const upperBackD = lowerD * 0.46;
  const upperBackZ = -lowerD * 0.22;
  const scaleFaceZ = upperBackZ + upperBackD * 0.5 + 0.012 * S;
  const pendulumPivotY = lowerTopY - 0.018 * S;
  const pendulumPivotZ = scaleFaceZ + 0.014 * S;
  const pendulumLen = upperH * 0.92;
  const weightSlideHalf = pendulumLen * 0.28;
  const hatchH = lowerH * 0.72;
  const hatchW = lowerW * 0.62;
  const hatchHingeY = lowerBotY + lowerH * 0.86;
  const hatchHingeZ = -lowerD * 0.48;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, totalH, footH, plinthH, plinthW, plinthD, collarH,
    lowerH, lowerW, lowerD, crownH, lowerBotY, lowerTopY,
    upperH, upperTopY, upperBotW, upperTopW, upperBackD, upperBackZ,
    scaleFaceZ, pendulumPivotY, pendulumPivotZ, pendulumLen, weightSlideHalf,
    hatchH, hatchW, hatchHingeY, hatchHingeZ, smooth
  });

  const matWood = makeMat('mat_metro_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_metro_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_metro_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_metro_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_metro_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matScalePlate = makeMat('mat_metro_scale_plate', 'primary_surface', {
    color: pal.scaleBg, roughness: 0.44, metalness: 0.08
  });
  const matGem = makeMat('mat_metro_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_metro_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2D1F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9A7840';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = '#2A221B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.5, h - 30);
    ctx2d.stroke();

    const markings = [
      [40, 'LARGO'], [56, 'LARGHETTO'], [72, 'ADAGIO'], [92, 'ANDANTE'],
      [112, 'MODERATO'], [132, 'ALLEGRO'], [160, 'VIVACE'], [184, 'PRESTO'], [208, 'PRESTISSIMO']
    ];
    ctx2d.font = 'bold 17px serif';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < markings.length; i++) {
      const yPos = 54 + (i / (markings.length - 1)) * (h - 108);
      const isLeft = i % 2 === 0;
      ctx2d.strokeStyle = '#2A221B';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - (isLeft ? 28 : 14), yPos);
      ctx2d.lineTo(w * 0.5 + (isLeft ? 14 : 28), yPos);
      ctx2d.stroke();

      ctx2d.fillStyle = '#2A221B';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(String(markings[i][0]), w * 0.44, yPos, w * 0.32);
      ctx2d.textAlign = 'left';
      ctx2d.font = 'bold 13px serif';
      ctx2d.fillText(markings[i][1], w * 0.56, yPos, w * 0.34);
      ctx2d.font = 'bold 17px serif';
    }
  }, {
    width: 256, height: 512, roughness: 0.42, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_metro_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAELZEL', w * 0.5, h * 0.40, w - 44);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('TEMPO · 40 - 208', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_metro_wood) matByName.mat_metro_wood.color.set(p.wood);
    if (matByName.mat_metro_wood_dark) matByName.mat_metro_wood_dark.color.set(p.woodDark);
    if (matByName.mat_metro_brass) matByName.mat_metro_brass.color.set(p.metal);
    if (matByName.mat_metro_steel) matByName.mat_metro_steel.color.set(p.steel);
    if (matByName.mat_metro_scale_plate) matByName.mat_metro_scale_plate.color.set(p.scaleBg);
    if (matByName.mat_metro_rubber) matByName.mat_metro_rubber.color.set(p.rubber);
    if (matByName.mat_metro_gem) {
      matByName.mat_metro_gem.color.set(gHex);
      setDayEmissive(matByName.mat_metro_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_metro_gem, gHex, 1.4);
    }
    if (matByName.mat_metro_scale_decal) {
      setDayEmissive(matByName.mat_metro_scale_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_metro_scale_decal, gHex, 0.32);
    }
  });

  // 1. Feet & Stepped Base Plinth
  const rFoot = 0.015 * S;
  const footPadGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.45], [rFoot * 0.85, L.footH * 0.65], [0, L.footH * 0.65]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.55], [rFoot * 0.95, L.footH * 0.55], [rFoot * 1.12, L.footH * 1.15], [0, L.footH * 1.15]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.026 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.026 * S);
      const pad = makeMesh(`metro_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
      const collar = makeMesh(`metro_foot_ferrule_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matBrass);
      collar.position.set(fx, 0, fz);
      animGroup.add(collar);
    }
  }
  footPadGeo.dispose();
  footCollarGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.93, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('metro_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(L.plinthW * 0.90, L.collarH, L.plinthD * 0.88, 0.005 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
  });
  const collarMesh = makeMesh('metro_plinth_collar', collarGeo, matWood);
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.35, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Lower Acoustic Chamber & Front Nameplate
  const lowerGeo = makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.010 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.90, taperAnchor: 'bottom'
  });
  const lowerMesh = markNamedPart(makeMesh('metro_lower_body', lowerGeo, matWood));
  lowerMesh.position.set(0, L.lowerBotY + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.52, L.lowerH * 0.38, 0.012 * S, 0.004 * S, 1, 2.8));
  const plaqueBezel = makeMesh('metro_front_plaque', plaqueBezelGeo, matBrass);
  plaqueBezel.position.set(0, L.lowerBotY + L.lowerH * 0.44, L.lowerD * 0.475);
  animGroup.add(plaqueBezel);
  plaqueBezelGeo.dispose();

  mountSurfaceDecal('metro_front_plaque_decal', plaqueBezel, matPlaqueDecal, [L.lowerW * 0.46, L.lowerH * 0.31], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3. Upper Pyramidal Housing, Recessed Vertical Scale Plate & Side Cheeks
  const upperBackGeo = makeRoundedBox(L.upperBotW, L.upperH + 0.012 * S, L.upperBackD, 0.009 * S, {
    segments: 2, smoothness: L.smooth, taper: L.upperTopW / L.upperBotW, taperAnchor: 'bottom'
  });
  const upperBackMesh = markNamedPart(makeMesh('metro_upper_pyramid', upperBackGeo, matWood));
  upperBackMesh.position.set(0, L.lowerTopY + L.upperH * 0.5 - 0.004 * S, L.upperBackZ);
  animGroup.add(upperBackMesh);
  upperBackGeo.dispose();

  const scaleH = L.upperH * 0.92;
  const scaleBotHalfW = L.upperBotW * 0.34;
  const scaleTopHalfW = L.upperTopW * 0.36;
  const scaleThick = 0.012 * S;
  const scalePlateGeo = makeBeveledExtrude([
    [-scaleBotHalfW, 0],
    [scaleBotHalfW, 0],
    [scaleTopHalfW, scaleH],
    [-scaleTopHalfW, scaleH]
  ], scaleThick, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const scalePlate = markNamedPart(makeMesh('metro_scale_plate', scalePlateGeo, matScalePlate));
  scalePlate.position.set(0, L.lowerTopY + 0.006 * S, L.scaleFaceZ - scaleThick * 0.5);
  animGroup.add(scalePlate);
  scalePlateGeo.dispose();

  mountSurfaceDecal('metro_tempo_scale_decal', scalePlate, matScaleDecal, [scaleTopHalfW * 1.92, scaleH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const cheekThick = 0.016 * S;
  const cheekBotD = L.lowerD * 0.44;
  const cheekTopD = L.lowerD * 0.20;
  const cheekGeo = makeBeveledExtrude([
    [0, 0],
    [cheekBotD, 0],
    [cheekTopD, L.upperH + 0.008 * S],
    [0, L.upperH + 0.008 * S]
  ], cheekThick, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const cheekSlopeX = Math.atan2((L.upperBotW - L.upperTopW) * 0.45, L.upperH);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`metro_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sx * (L.upperBotW * 0.44), L.lowerTopY - 0.004 * S, L.scaleFaceZ - 0.018 * S);
    cheek.rotation.z = sx * cheekSlopeX;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Horizontal brass step rail separating lower chamber from upper bay
  const stepRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 0.94, 0.012 * S, L.lowerD * 0.92, 0.004 * S, 1, 2.8));
  const stepRail = makeMesh('metro_waist_trim', stepRailGeo, matBrass);
  stepRail.position.set(0, L.lowerTopY, 0);
  animGroup.add(stepRail);
  stepRailGeo.dispose();

  // Escapement throat bezel + glowing beat jewel
  const throatBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.032 * S, -0.016 * S],
    [0.032 * S, -0.016 * S],
    [0.024 * S, 0.022 * S],
    [0, 0.030 * S],
    [-0.024 * S, 0.022 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const throatBezel = makeMesh('metro_throat_bezel', throatBezelGeo, matBrass);
  throatBezel.position.set(0, L.pendulumPivotY + 0.004 * S, L.scaleFaceZ + 0.004 * S);
  animGroup.add(throatBezel);
  throatBezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const beatGem = markNamedPart(makeMesh('metro_beat_jewel', gemGeo, matGem, false));
  beatGem.position.set(0, L.pendulumPivotY - 0.004 * S, L.pendulumPivotZ + 0.010 * S);
  animGroup.add(beatGem);
  gemGeo.dispose();

  // 4. Stepped Pyramid Crown Cap & Optional Bell Selector Assembly
  const crownGeo = makeRoundedBox(L.upperTopW * 1.18, L.crownH, L.lowerD * 0.56, 0.007 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.78, taperAnchor: 'bottom'
  });
  const crownMesh = markNamedPart(makeMesh('metro_crown_cap', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.upperTopY + L.crownH * 0.46, L.upperBackZ + 0.014 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperTopW * 1.24, 0.008 * S, L.lowerD * 0.60, 0.003 * S, 1, 2.8));
  const crownTrim = makeMesh('metro_crown_trim', crownTrimGeo, matBrass);
  crownTrim.position.set(0, L.upperTopY + 0.002 * S, L.upperBackZ + 0.014 * S);
  animGroup.add(crownTrim);
  crownTrimGeo.dispose();

  if (hasBellSelector) {
    const rFinial = 0.016 * S;
    const finialGeo = makeLatheProfile([
      [0, 0], [rFinial * 1.15, 0], [rFinial * 1.05, 0.008 * S],
      [rFinial * 0.55, 0.015 * S], [rFinial * 0.92, 0.028 * S],
      [rFinial * 0.45, 0.042 * S], [0, 0.048 * S]
    ], 14);
    const finialMesh = markNamedPart(makeMesh('metro_crown_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.upperTopY + L.crownH * 0.90, L.upperBackZ + 0.014 * S);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // Left-flank bell beat selector pull-rod (prismatic slide)
    const bellRodPivot = markNamedPart(mountPivotAtLocal('bell_rod_pivot', animGroup, [-L.lowerW * 0.45, L.lowerBotY + L.lowerH * 0.52, 0.01 * S], {
      role: 'selector_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-0.024 * S, 0] },
      defaultOpenRatio: 0.35
    }));
    const bellOffset = makeOffsetGroup(bellRodPivot, 'bell_rod_offset', { pos: [-0.008 * S, 0, 0] });
    const rBellShaft = 0.0045 * S;
    const bellShaftGeo = new THREE.CylinderGeometry(rBellShaft, rBellShaft, 0.036 * S, 8);
    const bellShaft = makeMesh('metro_bell_shaft', bellShaftGeo, matSteel);
    bellShaft.rotation.z = Math.PI * 0.5;
    bellShaft.position.set(-0.008 * S, 0, 0);
    bellOffset.add(bellShaft);
    bellShaftGeo.dispose();

    const rBellKnob = 0.011 * S;
    const bellKnobGeo = makeLatheProfile([
      [0, 0], [rBellKnob * 0.65, 0], [rBellKnob, 0.006 * S],
      [rBellKnob, 0.014 * S], [rBellKnob * 0.55, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const bellKnob = makeMesh('metro_bell_knob', bellKnobGeo, matBrass);
    bellKnob.rotation.z = Math.PI * 0.5;
    bellKnob.position.set(-0.024 * S, 0, 0);
    bellOffset.add(bellKnob);
    bellKnobGeo.dispose();

    const bellEscGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.013 * S, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const bellEsc = makeMesh('metro_bell_escutcheon', bellEscGeo, matBrass);
    bellEsc.rotation.z = Math.PI * 0.5;
    bellEsc.position.set(-L.lowerW * 0.455, L.lowerBotY + L.lowerH * 0.52, 0.01 * S);
    animGroup.add(bellEsc);
    bellEscGeo.dispose();

    // Corner brass clasps on plinth for grander bell edition
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.plinthH * 0.92, 0.022 * S, 0.004 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const clasp = makeMesh(`metro_plinth_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        clasp.position.set(sx * (L.plinthW * 0.48), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.48));
        animGroup.add(clasp);
      }
    }
    claspGeo.dispose();
  }

  // 5. Oscillating Pendulum & Sliding Brass Weight
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendulumPivotY, L.pendulumPivotZ], {
    role: 'pendulum_oscillator',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-38, 38] },
    idleMotion: { swayAmpDeg: 28, swayHz: 1.0 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_offset', { rot: [0, 0, pendulumAngle] });

  const rodGeo = makeRoundedBox(0.0075 * S, L.pendulumLen, 0.0038 * S, 0.0014 * S, {
    segments: 1, smoothness: 2.4, taper: 0.72, taperAnchor: 'bottom'
  });
  const rodMesh = markNamedPart(makeMesh('metro_pendulum_rod', rodGeo, matSteel));
  rodMesh.position.set(0, L.pendulumLen * 0.5, 0);
  pendulumOffset.add(rodMesh);
  rodGeo.dispose();

  const rTip = 0.0065 * S;
  const tipGeo = new THREE.SphereGeometry(rTip, 10, 8);
  const tipMesh = makeMesh('metro_pendulum_tip', tipGeo, matBrass);
  tipMesh.position.set(0, L.pendulumLen + rTip * 0.45, 0);
  pendulumOffset.add(tipMesh);
  tipGeo.dispose();

  const weightPivot = markNamedPart(mountPivotAtLocal('weight_slide_pivot', pendulumOffset, [0, L.pendulumLen * 0.52, 0], {
    role: 'tempo_weight_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.weightSlideHalf, L.weightSlideHalf] },
    defaultOpenRatio: 0.5
  }));
  const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.016 * S, 0.004 * S, {
    segments: 2, smoothness: 2.35, taper: 1.30, taperAnchor: 'bottom'
  }));
  const weightMesh = markNamedPart(makeMesh('metro_tempo_weight', weightGeo, matBrass));
  weightMesh.position.set(0, 0, 0.001 * S);
  weightPivot.add(weightMesh);
  weightGeo.dispose();

  const weightNotchGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.005 * S, 0.001 * S, 1, 2.5);
  const weightNotch = makeMesh('metro_weight_pointer', weightNotchGeo, matWoodDark);
  weightNotch.position.set(0, 0.011 * S, 0.0085 * S);
  weightPivot.add(weightNotch);
  weightNotchGeo.dispose();

  // 6. Right-Flank Clockwork Winding Key (Rotary Joint)
  const keyMountX = L.lowerW * 0.455;
  const keyMountY = L.lowerBotY + L.lowerH * 0.50;
  const keyEscGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.009 * S], [0, 0.009 * S]
  ], 14);
  const keyEsc = makeMesh('metro_key_escutcheon', keyEscGeo, matBrass);
  keyEsc.rotation.z = -Math.PI * 0.5;
  keyEsc.position.set(keyMountX, keyMountY, 0);
  animGroup.add(keyEsc);
  keyEscGeo.dispose();

  const keyPivot = markNamedPart(mountPivotAtLocal('key_pivot', animGroup, [keyMountX + 0.008 * S, keyMountY, 0], {
    role: 'winding_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rKeyShaft = 0.0055 * S;
  const keyShaftGeo = new THREE.CylinderGeometry(rKeyShaft, rKeyShaft, 0.028 * S, 10);
  const keyShaft = makeMesh('metro_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.z = -Math.PI * 0.5;
  keyShaft.position.set(0.010 * S, 0, 0);
  keyPivot.add(keyShaft);
  keyShaftGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.007 * S], [0.018 * S, -0.007 * S],
    [0.026 * S, -0.022 * S], [0.026 * S, 0.022 * S],
    [0.018 * S, 0.007 * S], [-0.018 * S, 0.007 * S],
    [-0.026 * S, 0.022 * S], [-0.026 * S, -0.022 * S]
  ], 0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const keyBow = markNamedPart(makeMesh('metro_winding_key', keyBowGeo, matBrass));
  keyBow.position.set(0.024 * S, 0, 0);
  keyPivot.add(keyBow);
  keyBowGeo.dispose();

  // 7. Back-3/4 Detail: Acoustic Louver Panel & Hinged Rear Inspection Hatch (lid_pivot)
  const louverGeo = makeRecessedPanel(L.upperBotW * 0.52, L.upperH * 0.42, 0.016 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const louverPanel = makeMesh('metro_rear_louver', louverGeo, matWoodDark);
  louverPanel.position.set(0, L.lowerTopY + L.upperH * 0.44, L.upperBackZ - L.upperBackD * 0.34);
  louverPanel.rotation.x = 0.14;
  animGroup.add(louverPanel);
  louverGeo.dispose();

  const slatGeo = makeRoundedBox(L.upperBotW * 0.40, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (let si = -1; si <= 1; si++) {
    const slat = makeMesh(`metro_rear_slat_${si + 2}`, slatGeo, matBrass);
    slat.position.set(0, L.lowerTopY + L.upperH * 0.44 + si * 0.018 * S, L.upperBackZ - L.upperBackD * 0.37 - si * 0.0025 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: 0.0
  }));
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.012 * S, 0.004 * S, 1, 2.6));
  const hatchMesh = markNamedPart(makeMesh('metro_rear_hatch', hatchGeo, matWoodDark));
  hatchMesh.position.set(0, -L.hatchH * 0.5, -0.003 * S);
  lidPivot.add(hatchMesh);
  hatchGeo.dispose();

  const rHinge = 0.0045 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.020 * S, 8);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`metro_hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * L.hatchW * 0.30, 0, -0.004 * S);
    lidPivot.add(hinge);
  }
  hingeGeo.dispose();

  const latchGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.009 * S, 0.002 * S, 1, 2.5);
  const latchMesh = makeMesh('metro_hatch_latch', latchGeo, matBrass);
  latchMesh.position.set(0, -L.hatchH + 0.012 * S, -0.010 * S);
  lidPivot.add(latchMesh);
  latchGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lowerTopY + L.upperH * 0.36, L.scaleFaceZ + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.upperTopY + L.crownH + (hasBellSelector ? 0.048 * S : 0.0), L.upperBackZ + 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', keyPivot, [0.028 * S, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_metronome_body',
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