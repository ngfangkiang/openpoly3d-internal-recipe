// Asset: windup_metronome | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tapered Maelzel-style mechanical metronome with swinging pendulum, sliding tempo weight, windup key, bell chime & plinth drawer.

export const meta = {
  id: 'windup_metronome',
  name: 'Windup Metronome',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'mechanical_pendulum', 'openable_drawer', 'windup_mechanism', 'customizable_colorway'],
  sceneTags: ['metronome', 'music', 'clockwork', 'retro_tech', 'windup', 'brass', 'wood', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the plinth storage drawer for a tuning fork, picks, or small props',
    top_stack: 'Top apex crown cap for stacking miniature badges or small tabletop accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_silver', 'walnut_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasChimeBell: {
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
      label: 'Classic Mahogany & Brass',
      values: { colorway: 'mahogany_brass', accentColor: '', bodyHeight: 0.76, hasChimeBell: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Metronome',
      values: { colorway: 'walnut_copper', accentColor: '', bodyHeight: 0.62, hasChimeBell: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Conservatory Ebony',
      values: { colorway: 'ebony_silver', accentColor: '', bodyHeight: 0.94, hasChimeBell: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturne Backlit Ebony',
      values: { colorway: 'ebony_silver', accentColor: '#FF9E2C', bodyHeight: 0.80, hasChimeBell: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bell-Free Mahogany',
      values: { colorway: 'mahogany_brass', accentColor: '#00E5FF', bodyHeight: 0.86, hasChimeBell: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_tuning_fork',
    'vintage_music_stand',
    'antique_pocket_watch',
    'vinyl_gramophone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_silver', 'walnut_copper'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.62, 0.94, 0.76);
  const hasChimeBell = options.hasChimeBell !== undefined ? Boolean(options.hasChimeBell) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasChimeBell, openAmount, nightMode, scale: scaleVal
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
    mahogany_brass: { wood: '#7C3F28', woodDark: '#4F2618', metal: '#D4A24C', iron: '#3A414A', ivory: '#F5EAD2', velvet: '#7A202D', glow: '#FF9E2C' },
    ebony_silver:   { wood: '#2B2E35', woodDark: '#1C1F25', metal: '#C4CDD8', iron: '#383F4B', ivory: '#EFECE6', velvet: '#1F4B6E', glow: '#00E5FF' },
    walnut_copper:  { wood: '#8B5E3C', woodDark: '#5A3A22', metal: '#C87D55', iron: '#3D3734', ivory: '#F7EFE0', velvet: '#2E5B43', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bodyHeight * S;
  const footH = 0.028 * S;
  const plinthH = 0.095 * S;
  const collarH = 0.024 * S;
  const plinthW = 0.40 * S;
  const plinthD = 0.36 * S;
  const plinthTopY = footH + plinthH + collarH;

  const crownH = 0.048 * S;
  const finialH = 0.044 * S;
  const bodyH = Math.max(0.36 * S, totalH - plinthTopY - crownH - finialH);
  const bodyBaseY = plinthTopY;
  const bodyTopY = bodyBaseY + bodyH;
  const bodyBotW = 0.34 * S;
  const bodyTopW = 0.165 * S;
  const bodyTaper = bodyTopW / bodyBotW;
  const bodyCoreD = 0.21 * S;
  const coreCenterZ = -0.042 * S;

  const bayBotW = 0.21 * S;
  const bayTopW = 0.105 * S;
  const apronH = 0.058 * S;
  const headerH = 0.042 * S;
  const bayBotY = bodyBaseY + apronH;
  const bayTopY = bodyTopY - headerH;
  const bayH = bayTopY - bayBotY;
  const bayFrontZ = 0.122 * S;
  const scaleZ = 0.072 * S;
  const scaleW = bayTopW * 0.96;
  const scaleH = bayH * 0.90;
  const scaleCenterY = bayBotY + bayH * 0.50;

  const pendulumPivotY = bayBotY + 0.022 * S;
  const pendulumZ = scaleZ + 0.028 * S;
  const pendulumLen = bayH * 0.88;
  const weightSlideSpan = pendulumLen * 0.58;
  const weightRestY = pendulumLen * 0.22;

  const drawerW = plinthW - 0.125 * S;
  const drawerH = plinthH - 0.030 * S;
  const drawerD = 0.16 * S;
  const drawerSlideMax = 0.125 * S;

  const keyY = bodyBaseY + bodyH * 0.26;
  const leverY = bodyBaseY + bodyH * 0.30;
  const bellY = bodyTopY - 0.045 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, collarH, plinthW, plinthD, plinthTopY,
    crownH, finialH, bodyH, bodyBaseY, bodyTopY, bodyBotW, bodyTopW, bodyTaper,
    bodyCoreD, coreCenterZ, bayBotW, bayTopW, apronH, headerH, bayBotY, bayTopY,
    bayH, bayFrontZ, scaleZ, scaleW, scaleH, scaleCenterY,
    pendulumPivotY, pendulumZ, pendulumLen, weightSlideSpan, weightRestY,
    drawerW, drawerH, drawerD, drawerSlideMax, keyY, leverY, bellY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matWood = makeMat('mat_metro_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_metro_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_metro_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_metro_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86
  });
  const matIvory = makeMat('mat_metro_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.44, metalness: 0.04
  });
  const matVelvet = makeMat('mat_metro_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_metro_rubber', 'secondary_trim', {
    color: '#2A2D33', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_metro_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_metro_wood) matByName.mat_metro_wood.color.set(p.wood);
    if (matByName.mat_metro_wood_dark) matByName.mat_metro_wood_dark.color.set(p.woodDark);
    if (matByName.mat_metro_brass) matByName.mat_metro_brass.color.set(p.metal);
    if (matByName.mat_metro_iron) matByName.mat_metro_iron.color.set(p.iron);
    if (matByName.mat_metro_ivory) matByName.mat_metro_ivory.color.set(p.ivory);
    if (matByName.mat_metro_velvet) matByName.mat_metro_velvet.color.set(p.velvet);
    if (matByName.mat_metro_glow) {
      matByName.mat_metro_glow.color.set(gHex);
      setDayEmissive(matByName.mat_metro_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_metro_glow, gHex, 1.4);
    }
  });

  // --- 1. Stepped Plinth Base & Turned Feet ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.008 * S],
    [0.032 * S, 0.017 * S], [0.024 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 14);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.023 * S, 0.005 * S], [0, 0.005 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.048 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.048 * S);
      const foot = makeMesh(`metro_foot_${tag}`, footGeo, matBrass);
      foot.position.set(fx, 0.003 * S, fz);
      animGroup.add(foot);
      const pad = makeMesh(`metro_foot_pad_${tag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
    }
  }
  footGeo.dispose();
  footPadGeo.dispose();

  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    0.052 * S, L.drawerD + 0.014 * S, 0.012 * S,
    { upAxis: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('metro_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(
    L.plinthW - 0.024 * S, L.collarH + 0.008 * S, L.plinthD - 0.024 * S,
    0.009 * S, { segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom' }
  );
  const collarMesh = makeMesh('metro_plinth_collar', collarGeo, matWood);
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.002 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.010 * S, 0.010 * S, L.plinthD - 0.010 * S, 0.003 * S, 1, 2.8
  ));
  const trimBand = makeMesh('metro_plinth_brass_trim', trimBandGeo, matBrass);
  trimBand.position.set(0, L.footH + L.plinthH + 0.002 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // --- 2. Articulated Plinth Storage Drawer (prismatic_slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_base_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerSlideMax] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW, L.drawerH, L.drawerD,
    0.012 * S, L.drawerH * 0.72, 0.004 * S,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('metro_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.8
  ));
  const drawerFront = makeMesh('metro_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.007 * S, 0.008 * S],
    [0.014 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.023 * S]
  ], 12);
  const drawerKnob = makeMesh('metro_drawer_knob', knobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, 0.014 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.028 * S, 0.008 * S, L.drawerD - 0.028 * S, 0.002 * S, 1, 2.4);
  const liner = makeMesh('metro_drawer_liner', linerGeo, matVelvet);
  liner.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
  drawerOffset.add(liner);
  linerGeo.dispose();

  const forkPts = [
    [-0.048 * S, 0, -0.016 * S],
    [0.010 * S, 0, -0.016 * S],
    [0.022 * S, 0, 0],
    [0.010 * S, 0, 0.016 * S],
    [-0.048 * S, 0, 0.016 * S]
  ];
  const forkTinesGeo = makeTaperedTube(forkPts, 0.0045 * S, 16, 8, { profile: 'round', capEnds: true });
  const forkTines = makeMesh('metro_tuning_fork_tines', forkTinesGeo, matBrass);
  forkTines.position.set(0.01 * S, -L.drawerH * 0.14, -L.drawerD * 0.5);
  drawerOffset.add(forkTines);
  forkTinesGeo.dispose();

  const forkStemGeo = makeTaperedTube([[0.020 * S, 0, 0], [0.068 * S, 0, 0]], [0.005 * S, 0.004 * S], 6, 8, { capEnds: true });
  const forkStem = makeMesh('metro_tuning_fork_stem', forkStemGeo, matBrass);
  forkStem.position.set(0.01 * S, -L.drawerH * 0.14, -L.drawerD * 0.5);
  drawerOffset.add(forkStem);
  forkStemGeo.dispose();

  // --- 3. Tapered Pyramid Cabinet & Recessed Front Bay ---
  const coreGeo = makeRoundedBox(
    L.bodyBotW, L.bodyH + 0.012 * S, L.bodyCoreD,
    0.018 * S, { segments: 2, smoothness: smoothVal, taper: L.bodyTaper, taperAnchor: 'bottom' }
  );
  const coreMesh = markNamedPart(makeMesh('metro_body_core', coreGeo, matWood));
  coreMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5 - 0.004 * S, L.coreCenterZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const bayBackGeo = makeBeveledExtrude([
    [-L.bayBotW * 0.52, 0],
    [L.bayBotW * 0.52, 0],
    [L.bayTopW * 0.52, L.bodyH - 0.008 * S],
    [-L.bayTopW * 0.52, L.bodyH - 0.008 * S]
  ], 0.115 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const bayBack = makeMesh('metro_bay_backing', bayBackGeo, matWoodDark);
  bayBack.position.set(0, L.bodyBaseY, L.scaleZ - 0.062 * S);
  animGroup.add(bayBack);
  bayBackGeo.dispose();

  for (const sx of [-1, 1]) {
    const cheekPts = [
      [sx * L.bayBotW * 0.48, 0],
      [sx * L.bodyBotW * 0.495, 0],
      [sx * L.bodyTopW * 0.495, L.bodyH],
      [sx * L.bayTopW * 0.48, L.bodyH]
    ];
    if (sx < 0) cheekPts.reverse();
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      cheekPts, 0.142 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }
    ));
    const cheek = markNamedPart(makeMesh(`metro_frame_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(0, L.bodyBaseY, L.bayFrontZ - 0.071 * S);
    animGroup.add(cheek);
    cheekGeo.dispose();
  }

  const headerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.bayTopW * 0.56, 0],
    [L.bayTopW * 0.56, 0],
    [L.bodyTopW * 0.46, L.headerH],
    [-L.bodyTopW * 0.46, L.headerH]
  ], 0.136 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const headerMesh = makeMesh('metro_bay_header', headerGeo, matWood);
  headerMesh.position.set(0, L.bayTopY, L.bayFrontZ - 0.070 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bayBotW + 0.024 * S, L.apronH + 0.006 * S, 0.138 * S, 0.008 * S, 1, 2.8
  ));
  const apronMesh = makeMesh('metro_bay_apron', apronGeo, matWoodDark);
  apronMesh.position.set(0, L.bodyBaseY + L.apronH * 0.5 - 0.002 * S, L.bayFrontZ - 0.070 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Corner brass guards & rivets on front lower corners
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cg = makeMesh(`metro_corner_guard_${sx > 0 ? 'l' : 'r'}`, cornerGuardGeo, matBrass);
    cg.position.set(sx * (L.bodyBotW * 0.5 - 0.008 * S), L.bodyBaseY + 0.024 * S, L.bayFrontZ - 0.012 * S);
    animGroup.add(cg);

    const rv = makeMesh(`metro_front_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * (L.bayBotW * 0.41), L.bodyBaseY + L.apronH * 0.52, L.bayFrontZ + 0.004 * S);
    animGroup.add(rv);
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // --- 4. Tempo Scale Faceplate & High-Res BPM Decal ---
  const scaleBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.scaleW + 0.016 * S, L.scaleH + 0.016 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.8, flatZ: true }
  ));
  const scaleBezel = makeMesh('metro_scale_bezel', scaleBezelGeo, matBrass);
  scaleBezel.position.set(0, L.scaleCenterY, L.scaleZ - 0.002 * S);
  animGroup.add(scaleBezel);
  scaleBezelGeo.dispose();

  const scalePlateGeo = makeRoundedBox(
    L.scaleW, L.scaleH, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.6, flatZ: true }
  );
  const scalePlate = markNamedPart(makeMesh('metro_scale_plate', scalePlateGeo, matIvory));
  scalePlate.position.set(0, L.scaleCenterY, L.scaleZ + 0.003 * S);
  animGroup.add(scalePlate);
  scalePlateGeo.dispose();

  const matTempoDecal = makeCanvasDecal('mat_metro_tempo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EAD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2B1C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C6239';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.stroke();

    const marks = [
      ['40', 'LARGO'], ['60', 'ADAGIO'], ['80', 'ANDANTE'],
      ['108', 'MODERATO'], ['138', 'ALLEGRO'], ['176', 'PRESTO'], ['208', 'VIVACE']
    ];
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textBaseline = 'middle';
    marks.forEach(([bpm, label], idx) => {
      const y = 52 + idx * ((h - 104) / (marks.length - 1));
      ctx2d.strokeStyle = '#2A2118';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - 32, y);
      ctx2d.lineTo(w * 0.5 + 32, y);
      ctx2d.stroke();

      ctx2d.fillStyle = '#2A2118';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(bpm, w * 0.5 - 38, y, w * 0.34);
      ctx2d.textAlign = 'left';
      ctx2d.font = 'bold 15px Georgia, serif';
      ctx2d.fillText(label, w * 0.5 + 38, y, w * 0.38);
      ctx2d.font = 'bold 20px Georgia, serif';
    });
  }, {
    width: 256, height: 512, transparent: false, roughness: 0.42, metalness: 0.05,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  mountSurfaceDecal('metro_tempo_scale_decal', scalePlate, matTempoDecal, [L.scaleW * 0.94, L.scaleH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Localized night-mode backlit side strips inside the bay
  const stripGeo = makeRoundedBox(0.007 * S, L.scaleH * 0.86, 0.007 * S, 0.002 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`metro_bay_glow_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
    strip.position.set(sx * (L.scaleW * 0.5 + 0.012 * S), L.scaleCenterY, L.scaleZ + 0.006 * S);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // --- 5. Top Crown Cap & Brass Apex Finial ---
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyTopW + 0.022 * S, L.crownH, L.bodyCoreD * L.bodyTaper + 0.058 * S,
    0.012 * S, { segments: 2, smoothness: smoothVal, taper: 0.78, taperAnchor: 'bottom' }
  ));
  const crownMesh = markNamedPart(makeMesh('metro_crown_cap', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.bodyTopY + L.crownH * 0.5 - 0.004 * S, 0.006 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.008 * S],
    [0.016 * S, 0.015 * S], [0.022 * S, 0.028 * S],
    [0.012 * S, 0.038 * S], [0, L.finialH]
  ], 14);
  const finialMesh = makeMesh('metro_crown_finial', finialGeo, matBrass);
  finialMesh.position.set(0, L.bodyTopY + L.crownH - 0.008 * S, 0.006 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // --- 6. Articulated Swinging Pendulum & Sliding Tempo Weight ---
  const fulcrumGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S],
    [0.018 * S, 0.020 * S], [0, 0.022 * S]
  ], 14);
  const fulcrumBoss = makeMesh('metro_pendulum_fulcrum', fulcrumGeo, matBrass);
  fulcrumBoss.rotation.x = Math.PI * 0.5;
  fulcrumBoss.position.set(0, L.pendulumPivotY, L.scaleZ + 0.006 * S);
  animGroup.add(fulcrumBoss);
  fulcrumGeo.dispose();

  const swingPreviewRad = (openAmount - 0.15) * 0.42;
  const pendulumPivot = markNamedPart(mountPivotAtLocal(
    'pendulum_pivot', animGroup, [0, L.pendulumPivotY, L.pendulumZ],
    {
      role: 'pendulum_arm',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-36, 36] },
      idleMotion: { swayAmpDeg: 26, swayHz: 1.5 }
    }
  ));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_offset', {
    rot: [0, 0, swingPreviewRad]
  });

  const rodGeo = makeRoundedBox(0.009 * S, L.pendulumLen + 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const rodMesh = markNamedPart(makeMesh('metro_pendulum_rod', rodGeo, matBrass));
  rodMesh.position.set(0, L.pendulumLen * 0.5 - 0.006 * S, 0);
  pendulumOffset.add(rodMesh);
  rodGeo.dispose();

  const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.026 * S], [0.011 * S, 0.006 * S], [0, -0.008 * S], [-0.011 * S, 0.006 * S]
  ], 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const tipMesh = makeMesh('metro_pendulum_tip', tipGeo, matBrass);
  tipMesh.position.set(0, L.pendulumLen + 0.002 * S, 0);
  pendulumOffset.add(tipMesh);
  tipGeo.dispose();

  const counterGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const counterBob = makeMesh('metro_pendulum_hub', counterGeo, matIron);
  counterBob.rotation.x = Math.PI * 0.5;
  counterBob.position.set(0, 0, -0.010 * S);
  pendulumOffset.add(counterBob);
  counterGeo.dispose();

  const tempoRatio = clamp(0.35 + openAmount * 0.45, 0.0, 1.0, 0.35);
  const weightSlidePivot = markNamedPart(mountPivotAtLocal(
    'weight_slide_pivot', pendulumOffset, [0, L.weightRestY, 0],
    {
      role: 'tempo_weight_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.weightSlideSpan] },
      defaultOpenRatio: tempoRatio
    }
  ));
  const weightOffset = makeOffsetGroup(weightSlidePivot, 'weight_offset', {
    rot: [0, 0, 0],
    pos: [0, tempoRatio * L.weightSlideSpan, 0]
  });

  const weightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.024 * S],
    [0.028 * S, 0.024 * S],
    [0.019 * S, -0.024 * S],
    [-0.019 * S, -0.024 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const weightMesh = markNamedPart(makeMesh('metro_sliding_weight', weightGeo, matBrass));
  weightOffset.add(weightMesh);
  weightGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const tempoGem = makeMesh('metro_weight_jewel', gemGeo, matGlow, false);
  tempoGem.position.set(0, 0.002 * S, 0.014 * S);
  weightOffset.add(tempoGem);
  gemGeo.dispose();

  // --- 7. Right-Side Windup Key (rotary X) ---
  const keyWallX = -(L.bodyBotW * 0.5 - (L.keyY - L.bodyBaseY) / L.bodyH * (L.bodyBotW - L.bodyTopW) * 0.5);
  const keyEscGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const keyEsc = makeMesh('metro_key_escutcheon', keyEscGeo, matBrass);
  keyEsc.rotation.z = Math.PI * 0.5;
  keyEsc.position.set(keyWallX + 0.008 * S, L.keyY, L.coreCenterZ + 0.02 * S);
  animGroup.add(keyEsc);
  keyEscGeo.dispose();

  const windupKeyPivot = markNamedPart(mountPivotAtLocal(
    'windup_key_pivot', animGroup, [keyWallX - 0.006 * S, L.keyY, L.coreCenterZ + 0.02 * S],
    {
      role: 'windup_key',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }
  ));
  const windupKeyOffset = makeOffsetGroup(windupKeyPivot, 'windup_key_offset', {
    rot: [openAmount * 1.1, 0, 0]
  });

  const keyShaftGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.009 * S, 0.048 * S], [0.013 * S, 0.056 * S], [0, 0.058 * S]
  ], 12);
  const keyShaft = makeMesh('metro_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.z = Math.PI * 0.5;
  keyShaft.position.set(0.016 * S, 0, 0);
  windupKeyOffset.add(keyShaft);
  keyShaftGeo.dispose();

  const keyWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.052 * S],
    [0.014 * S, -0.052 * S],
    [0.028 * S, -0.028 * S],
    [0.012 * S, 0],
    [0.028 * S, 0.028 * S],
    [0.014 * S, 0.052 * S],
    [-0.014 * S, 0.052 * S],
    [-0.028 * S, 0.028 * S],
    [-0.012 * S, 0],
    [-0.028 * S, -0.028 * S]
  ], 0.011 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const keyWing = markNamedPart(makeMesh('metro_windup_key_handle', keyWingGeo, matBrass));
  keyWing.position.set(-0.042 * S, 0, 0);
  windupKeyOffset.add(keyWing);
  keyWingGeo.dispose();

  // --- 8. Left-Side Chime / Beat Selector Lever (hinge_mechanism baseline lock) ---
  const leverWallX = (L.bodyBotW * 0.5 - (L.leverY - L.bodyBaseY) / L.bodyH * (L.bodyBotW - L.bodyTopW) * 0.5);
  const leverPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.046 * S, 0.005 * S, 1, 2.8));
  const leverPlate = makeMesh('metro_lever_plate', leverPlateGeo, matIron);
  leverPlate.position.set(leverWallX - 0.004 * S, L.leverY, L.coreCenterZ + 0.02 * S);
  animGroup.add(leverPlate);
  leverPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot', animGroup, [leverWallX + 0.004 * S, L.leverY, L.coreCenterZ + 0.02 * S],
    {
      role: 'chime_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-32, 32] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [openAmount * 0.48, 0, 0]
  });

  const leverArmGeo = makeTaperedTube(
    [[-0.012 * S, 0, 0], [0.026 * S, 0, 0], [0.036 * S, 0.034 * S, 0]],
    [0.006 * S, 0.0055 * S, 0.005 * S], 10, 8, { capEnds: true }
  );
  const leverArm = makeMesh('metro_lever_arm', leverArmGeo, matBrass);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
  const leverKnob = makeMesh('metro_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(0.036 * S, 0.038 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // --- 9. Optional Brass Chime Bell Assembly (structure knob) ---
  if (hasChimeBell) {
    const bellArmPts = [
      [0.04 * S, L.bodyTopY - 0.015 * S, L.coreCenterZ],
      [0.095 * S, L.bodyTopY + 0.020 * S, L.coreCenterZ - 0.012 * S],
      [0.125 * S, L.bellY + 0.015 * S, L.coreCenterZ - 0.012 * S]
    ];
    const bellArmGeo = makeTaperedTube(bellArmPts, [0.009 * S, 0.0075 * S, 0.007 * S], 12, 8, { capEnds: true });
    const bellArm = makeMesh('metro_bell_bracket', bellArmGeo, matIron);
    animGroup.add(bellArm);
    bellArmGeo.dispose();

    const bellDomeGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.058 * S, 0.008 * S],
      [0.052 * S, 0.026 * S], [0.034 * S, 0.042 * S],
      [0.014 * S, 0.048 * S], [0, 0.050 * S]
    ], 18);
    const bellDome = markNamedPart(makeMesh('metro_chime_bell', bellDomeGeo, matBrass));
    bellDome.position.set(0.125 * S, L.bellY + 0.012 * S, L.coreCenterZ - 0.012 * S);
    animGroup.add(bellDome);
    bellDomeGeo.dispose();

    const bellNutGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.009 * S, 0.012 * S], [0, 0.015 * S]
    ], 10);
    const bellNut = makeMesh('metro_bell_finial', bellNutGeo, matIron);
    bellNut.position.set(0.125 * S, L.bellY + 0.060 * S, L.coreCenterZ - 0.012 * S);
    animGroup.add(bellNut);
    bellNutGeo.dispose();

    const strikerArmGeo = makeTaperedTube([
      [0.05 * S, L.bellY - 0.032 * S, L.coreCenterZ - 0.012 * S],
      [0.088 * S, L.bellY - 0.006 * S, L.coreCenterZ + 0.032 * S]
    ], 0.004 * S, 8, 8, { capEnds: true });
    const strikerArm = makeMesh('metro_bell_striker_arm', strikerArmGeo, matIron);
    animGroup.add(strikerArm);
    strikerArmGeo.dispose();

    const malletGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const mallet = makeMesh('metro_bell_mallet', malletGeo, matBrass);
    mallet.position.set(0.088 * S, L.bellY - 0.006 * S, L.coreCenterZ + 0.034 * S);
    animGroup.add(mallet);
    malletGeo.dispose();
  }

  // --- 10. Back-3/4 Polish: Acoustic Grille, Louvers & Maker's Nameplate ---
  const backBoxW = L.bodyBotW * 0.62;
  const backBoxH = L.bodyH * 0.56;
  const backBoxZ = L.coreCenterZ - L.bodyCoreD * 0.44;
  const backHousingGeo = makeRecessedPanel(
    backBoxW, backBoxH, 0.044 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }
  );
  const backHousing = markNamedPart(makeMesh('metro_rear_acoustic_grille', backHousingGeo, matWoodDark));
  backHousing.position.set(0, L.bodyBaseY + backBoxH * 0.5 + 0.038 * S, backBoxZ + 0.012 * S);
  animGroup.add(backHousing);
  backHousingGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(backBoxW - 0.056 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`metro_rear_louver_${i + 1}`, louverGeo, matBrass);
    const ly = L.bodyBaseY + 0.085 * S + i * (backBoxH * 0.19);
    lv.position.set(0, ly, backBoxZ - 0.006 * S);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.48, L.plinthH * 0.54, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.6, flatZ: true }
  ));
  const backPlaque = makeMesh('metro_rear_maker_plaque', plaqueGeo, matBrass);
  backPlaque.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.003 * S);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_metro_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D07A';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('MAELZEL', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('NO. 1884 · TEMPO', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('metro_rear_plaque_decal', backPlaque, matPlaqueDecal, [L.plinthW * 0.44, L.plinthH * 0.46], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 11. Sockets & Analytical Colliders ---
  addSocket('interior_socket', drawerOffset, [0, 0, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.crownH + L.finialH - 0.006 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_metro_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(coreMesh, {
    name: 'col_metro_body',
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