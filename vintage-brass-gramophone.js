// Asset: vintage_brass_gramophone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage Tabletop Brass Gramophone | Archetype: interactive_prop | Rig: hinge_mechanism
// Massing: Stepped hardwood cabinet + recessed needle drawer + spinning 78-RPM platter + gooseneck tonearm + hollow morning-glory horn
export const meta = {
  id: 'vintage_brass_gramophone',
  name: 'Vintage Brass Gramophone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'playable_audio', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['gramophone', 'phonograph', 'retro', 'vintage', 'music', 'brass', 'vinyl', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Turntable platter surface for vinyl discs or small collectible props',
    interior_socket: 'Front recessed brass needle drawer for spare stylus needles or small pickups',
    slot_1: 'Acoustic horn bell mouth for musical note or sound-wave VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'walnut_copper', 'ebony_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hornScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.20,
      step: 0.04
    },
    hornStyle: {
      type: 'select',
      group: 'structure',
      default: 'fluted_morning_glory',
      options: ['fluted_morning_glory', 'smooth_concert']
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
      label: 'Mahogany Morning-Glory',
      values: { colorway: 'mahogany_brass', accentColor: '', hornScale: 1.0, hornStyle: 'fluted_morning_glory', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parlor Phonograph',
      values: { colorway: 'walnut_copper', accentColor: '', hornScale: 0.80, hornStyle: 'smooth_concert', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ebony Concert Hall',
      values: { colorway: 'ebony_gold', accentColor: '', hornScale: 1.20, hornStyle: 'fluted_morning_glory', openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Lounge Glow',
      values: { colorway: 'ebony_gold', accentColor: '#FF9E2C', hornScale: 1.04, hornStyle: 'fluted_morning_glory', openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Copper Smooth Bell',
      values: { colorway: 'walnut_copper', accentColor: '#3FB950', hornScale: 1.12, hornStyle: 'smooth_concert', openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_record_stack',
    'antique_brass_table_lamp',
    'retro_tube_radio',
    'wooden_record_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_copper', 'ebony_gold'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hornScale = clamp(options.hornScale, 0.80, 1.20, 1.0);
  const hornStyle = pick(options.hornStyle, ['fluted_morning_glory', 'smooth_concert'], 'fluted_morning_glory');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hornScale, hornStyle, openAmount, nightMode, scale: scaleVal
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
    mahogany_brass: { wood: '#6E3524', woodDark: '#472015', brass: '#D8A444', brassInner: '#B07B28', iron: '#343A44', velvet: '#9E2634', label: '#D93B3B', glow: '#FF9E2C' },
    walnut_copper:  { wood: '#7D5333', woodDark: '#52341E', brass: '#C97B4B', brassInner: '#9A542C', iron: '#3A3E46', velvet: '#2E6B4E', label: '#3B8C5A', glow: '#FFB84D' },
    ebony_gold:     { wood: '#353136', woodDark: '#232024', brass: '#E6B94C', brassInner: '#BA8B2C', iron: '#2A2F38', velvet: '#7C223B', label: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const accentHex = resolveHex(accentColor, pal.velvet);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const isFluted = hornStyle === 'fluted_morning_glory';
  const footH = 0.034 * S;
  const plinthH = 0.040 * S;
  const baseW = 0.44 * S;
  const baseD = 0.44 * S;
  const cabW = 0.39 * S;
  const cabH = 0.21 * S;
  const cabD = 0.39 * S;
  const cabBotY = footH + plinthH;
  const cabTopY = cabBotY + cabH;
  const crownW = 0.43 * S;
  const crownH = 0.032 * S;
  const crownD = 0.43 * S;
  const deckY = cabTopY + crownH;
  const rPlatter = 0.148 * S;
  const platterH = 0.022 * S;
  const rRecord = 0.138 * S;
  const recordH = 0.008 * S;
  const platterZ = 0.016 * S;
  const rThroat = 0.022 * S;
  const rBell = 0.205 * S * hornScale;
  const hornLen = 0.385 * S * hornScale;
  const hornBaseY = deckY + 0.175 * S;
  const hornBaseZ = -0.155 * S;
  const hornTiltX = 1.24;
  const L = strictLayout({
    S, isFluted, footH, plinthH, baseW, baseD, cabW, cabH, cabD, cabBotY, cabTopY,
    crownW, crownH, crownD, deckY, rPlatter, platterH, rRecord, recordH, platterZ,
    rThroat, rBell, hornLen, hornBaseY, hornBaseZ, hornTiltX
  });

  const matWood = makeMat('mat_gramo_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
  const matWoodDark = makeMat('mat_gramo_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
  const matBrass = makeMat('mat_gramo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle' });
  const matBrassInner = makeMat('mat_gramo_brass_inner', 'metal_hardware', { color: pal.brassInner, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84 });
  const matIron = makeMat('mat_gramo_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
  const matVelvet = makeMat('mat_gramo_velvet', 'cloth_accent', { color: accentHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matVinyl = makeMat('mat_gramo_vinyl', 'primary_surface', { color: '#1F2228', roughness: 0.14, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.16 });
  const matIvory = makeMat('mat_gramo_ivory', 'secondary_trim', { color: '#F2E7D3', roughness: 0.36, metalness: 0.04 });
  const matGlow = makeMat('mat_gramo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const aHex = rHex(applied.accentColor, p.velvet);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gramo_wood) matByName.mat_gramo_wood.color.set(p.wood);
    if (matByName.mat_gramo_wood_dark) matByName.mat_gramo_wood_dark.color.set(p.woodDark);
    if (matByName.mat_gramo_brass) matByName.mat_gramo_brass.color.set(p.brass);
    if (matByName.mat_gramo_brass_inner) matByName.mat_gramo_brass_inner.color.set(p.brassInner);
    if (matByName.mat_gramo_iron) matByName.mat_gramo_iron.color.set(p.iron);
    if (matByName.mat_gramo_velvet) matByName.mat_gramo_velvet.color.set(aHex);
    if (matByName.mat_gramo_glow) {
      matByName.mat_gramo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gramo_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_gramo_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Cabinet Base, Turned Bun Feet, Corner Pilasters & Crown Deck
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.032 * S, L.footH * 0.42],
    [0.028 * S, L.footH * 0.78], [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`gramo_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.012 * S, 2, 2.5, 0.96));
  const plinthMesh = markNamedPart(makeMesh('gramo_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.014 * S, 2, 2.4, 0.97));
  const cabMesh = markNamedPart(makeMesh('gramo_cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.011 * S, 2, 2.5, 1.03));
  const crownMesh = markNamedPart(makeMesh('gramo_crown_deck', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const deckInsetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.028 * S, 0.012 * S, L.cabD - 0.028 * S, 0.004 * S, 1, 2.8));
  const deckInset = makeMesh('gramo_deck_inlay', deckInsetGeo, matWood);
  deckInset.position.set(0, L.deckY + 0.002 * S, 0);
  animGroup.add(deckInset);
  deckInsetGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cabH + 0.008 * S, 0.036 * S, 0.009 * S, 2, 2.4));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.cabW * 0.5 - 0.010 * S);
      const pz = sz * (L.cabD * 0.5 - 0.010 * S);
      const pilaster = makeMesh(`gramo_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matWoodDark);
      pilaster.position.set(px, L.cabBotY + L.cabH * 0.5, pz);
      animGroup.add(pilaster);

      const capTop = makeMesh(`gramo_cap_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
      capTop.position.set(px, L.cabTopY - 0.008 * S, pz);
      animGroup.add(capTop);

      const capBot = makeMesh(`gramo_cap_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
      capBot.position.set(px, L.cabBotY + 0.008 * S, pz);
      animGroup.add(capBot);

      const rivet = makeMesh(`gramo_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * 0.012 * S, L.cabBotY + L.cabH * 0.5, pz + sz * 0.016 * S);
      animGroup.add(rivet);
    }
  }
  pilasterGeo.dispose(); capGeo.dispose(); rivetGeo.dispose();

  // Front Brass Maker Nameplate & Indicator Jewel + Rear Serial Plaque & Acoustic Vent
  const matNameplate = makeCanvasDecal('mat_gramo_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2610';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B94C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D680';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MONARCH PHONOGRAPH', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = '600 18px Georgia, serif';
    ctx2d.fillStyle = '#D8A444';
    ctx2d.fillText('ROYAL ACOUSTIC · 1908', w * 0.5, h * 0.72, w - 40);
  }, { width: 384, height: 128, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('gramo_front_nameplate', cabMesh, matNameplate, [0.21 * S, 0.068 * S], {
    face: '+z', offsetUV: [0, 0.052 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const jewelBezel = makeMesh('gramo_front_jewel_bezel', new THREE.TorusGeometry(0.013 * S, 0.004 * S, 8, 14), matBrass);
  jewelBezel.position.set(0.128 * S, L.cabBotY + L.cabH * 0.76, L.cabD * 0.5 + 0.002 * S);
  animGroup.add(jewelBezel);
  const jewelLamp = markNamedPart(makeMesh('gramo_front_jewel_lamp', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false));
  jewelLamp.position.set(0.128 * S, L.cabBotY + L.cabH * 0.76, L.cabD * 0.5 + 0.003 * S);
  animGroup.add(jewelLamp);

  const matRearPlaque = makeCanvasDecal('mat_gramo_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9983E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B94C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SER. NO. 04-1908-A', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('SPRING DRIVE · 78 RPM', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.42 });
  mountSurfaceDecal('gramo_rear_plaque', cabMesh, matRearPlaque, [0.16 * S, 0.058 * S], {
    face: '-z', offsetUV: [0, -0.036 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Front Recessed Needle Drawer (prismatic_slide)
  const drawerFrameGeo = makeRecessedPanel(0.195 * S, 0.072 * S, 0.028 * S, 0.014 * S, 0.018 * S, 0.005 * S, { face: '+z' });
  const drawerFrame = makeMesh('gramo_drawer_frame', drawerFrameGeo, matBrass);
  drawerFrame.position.set(0, L.cabBotY + L.cabH * 0.28, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(drawerFrame);
  drawerFrameGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_needle_pivot', animGroup, [0, L.cabBotY + L.cabH * 0.28, L.cabD * 0.5 + 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.075 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.062 * S] });

  const drawerBoxGeo = makeRecessedPanel(0.158 * S, 0.044 * S, 0.092 * S, 0.010 * S, 0.032 * S, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('gramo_needle_drawer', drawerBoxGeo, matWoodDark));
  drawerBox.position.set(0, 0, -0.036 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.166 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const drawerFace = makeMesh('gramo_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.010 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerKnobGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.005 * S, 0.010 * S], [0.013 * S, 0.018 * S], [0.009 * S, 0.024 * S], [0, 0.025 * S]
  ], 12);
  const drawerKnob = makeMesh('gramo_drawer_knob', drawerKnobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, 0.014 * S);
  drawerOffset.add(drawerKnob);
  drawerKnobGeo.dispose();

  const needleGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0008 * S, 0.034 * S, 6);
  for (let ni = -1; ni <= 1; ni++) {
    const ndl = makeMesh(`gramo_spare_needle_${ni + 2}`, needleGeo, matIron);
    ndl.rotation.z = Math.PI * 0.5;
    ndl.position.set(ni * 0.014 * S, -0.006 * S, -0.022 * S + ni * 0.010 * S);
    drawerOffset.add(ndl);
  }
  needleGeo.dispose();

  // 3. Spinning 78-RPM Turntable Platter & Glossy Shellac Vinyl Record (platter_pivot)
  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [0, L.deckY + 0.008 * S, L.platterZ], {
    role: 'turntable_platter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 78, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.032 * S, 0.002 * S],
    [L.rPlatter * 0.96, 0.004 * S], [L.rPlatter, 0.008 * S],
    [L.rPlatter, L.platterH], [L.rPlatter - 0.008 * S, L.platterH + 0.003 * S],
    [0, L.platterH + 0.003 * S]
  ], lodSeg(28, 18));
  const platterMesh = markNamedPart(makeMesh('gramo_turntable_platter', platterGeo, matBrass));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const velvetGeo = makeLatheProfile([
    [0, L.platterH], [L.rPlatter - 0.010 * S, L.platterH],
    [L.rPlatter - 0.010 * S, L.platterH + 0.006 * S], [0, L.platterH + 0.006 * S]
  ], lodSeg(24, 16));
  const velvetMesh = makeMesh('gramo_velvet_mat', velvetGeo, matVelvet);
  platterPivot.add(velvetMesh);
  velvetGeo.dispose();

  const recordGeo = makeLatheProfile([
    [0, L.platterH + 0.005 * S], [L.rRecord, L.platterH + 0.005 * S],
    [L.rRecord, L.platterH + 0.005 * S + L.recordH],
    [L.rRecord - 0.004 * S, L.platterH + 0.006 * S + L.recordH],
    [0, L.platterH + 0.006 * S + L.recordH]
  ], lodSeg(28, 18));
  const recordMesh = markNamedPart(makeMesh('gramo_vinyl_record', recordGeo, matVinyl));
  platterPivot.add(recordMesh);
  recordGeo.dispose();

  const grooveRingGeo = new THREE.TorusGeometry(L.rRecord * 0.72, 0.0016 * S, 6, 24);
  const grooveRing = makeMesh('gramo_vinyl_groove_accent', grooveRingGeo, matIron, false);
  grooveRing.rotation.x = Math.PI * 0.5;
  grooveRing.position.set(0, L.platterH + 0.006 * S + L.recordH, 0);
  platterPivot.add(grooveRing);
  grooveRingGeo.dispose();

  const matRecordLabel = makeCanvasDecal('mat_gramo_record_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F5D680';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL DISC', cx, cy - 38, w * 0.68);
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('78 RPM · HI-FI', cx, cy + 44, w * 0.64);
    ctx2d.fillStyle = '#1F2228';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.05 });
  const labelDia = L.rRecord * 0.74;
  mountSurfaceDecal('gramo_record_label', recordMesh, matRecordLabel, [labelDia, labelDia], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: platterPivot
  });

  const spindleGeo = makeLatheProfile([
    [0, L.platterH], [0.011 * S, L.platterH], [0.011 * S, L.platterH + L.recordH + 0.010 * S],
    [0.005 * S, L.platterH + L.recordH + 0.014 * S], [0.004 * S, L.platterH + L.recordH + 0.030 * S],
    [0, L.platterH + L.recordH + 0.034 * S]
  ], 12);
  const spindleMesh = makeMesh('gramo_spindle_pin', spindleGeo, matBrass);
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  // 4. Speed & Brake Control Lever (lever_pivot — mandatory hinge_mechanism baseline)
  const leverBasePos = [0.152 * S, L.deckY + 0.006 * S, 0.148 * S];
  const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, -0.018 * S], [0.026 * S, -0.018 * S], [0.032 * S, 0.022 * S], [0, 0.032 * S], [-0.032 * S, 0.022 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const quadMesh = makeMesh('gramo_speed_quadrant', quadGeo, matBrass);
  quadMesh.position.set(leverBasePos[0], L.deckY + 0.008 * S, leverBasePos[2]);
  animGroup.add(quadMesh);
  quadGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverBasePos, {
    role: 'speed_brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [0, -0.45 + openAmount * 0.90, 0] });

  const leverArmGeo = makeTaperedTube([[0, 0.004 * S, 0], [0, 0.014 * S, 0.020 * S], [0, 0.020 * S, 0.044 * S]], [0.0045 * S, 0.0038 * S, 0.0032 * S], 10, 8);
  const leverArm = makeMesh('gramo_speed_lever_arm', leverArmGeo, matBrass);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = makeMesh('gramo_speed_lever_knob', new THREE.SphereGeometry(0.010 * S, 10, 8), matIvory);
  leverKnob.position.set(0, 0.022 * S, 0.046 * S);
  leverOffset.add(leverKnob);

  // 5. Right-Side Winding Hand Crank (crank_pivot on -X wall)
  const crankEscutcheonGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.008 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const crankEscutcheon = makeMesh('gramo_crank_escutcheon', crankEscutcheonGeo, matBrass);
  crankEscutcheon.rotation.z = Math.PI * 0.5;
  crankEscutcheon.position.set(-L.cabW * 0.5 + 0.004 * S, L.cabBotY + L.cabH * 0.52, 0.018 * S);
  animGroup.add(crankEscutcheon);
  crankEscutcheonGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [-L.cabW * 0.5, L.cabBotY + L.cabH * 0.52, 0.018 * S], {
    role: 'winding_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankShaftGeo = makeTaperedTube([
    [0.016 * S, 0, 0], [-0.042 * S, 0, 0], [-0.056 * S, -0.028 * S, 0],
    [-0.068 * S, -0.064 * S, 0], [-0.082 * S, -0.082 * S, 0]
  ], [0.007 * S, 0.0065 * S, 0.006 * S, 0.006 * S, 0.0055 * S], 14, 8);
  const crankShaft = markNamedPart(makeMesh('gramo_crank_arm', crankShaftGeo, matBrass));
  crankPivot.add(crankShaft);
  crankShaftGeo.dispose();

  const crankHandleGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.014 * S, 0.018 * S], [0.015 * S, 0.046 * S],
    [0.011 * S, 0.066 * S], [0.007 * S, 0.072 * S], [0, 0.074 * S]
  ], 12);
  const crankHandle = makeMesh('gramo_crank_handle', crankHandleGeo, matWoodDark);
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.076 * S, -0.082 * S, 0);
  crankPivot.add(crankHandle);
  crankHandleGeo.dispose();

  // 6. Articulated Gooseneck Tonearm & Reproducer Soundbox (tonearm_pivot)
  const tonearmBasePos = [0.138 * S, L.deckY + 0.008 * S, -0.128 * S];
  const tonePedestalGeo = makeLatheProfile([
    [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.025 * S, 0.010 * S],
    [0.018 * S, 0.028 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const tonePedestal = makeMesh('gramo_tonearm_pedestal', tonePedestalGeo, matBrass);
  tonePedestal.position.set(tonearmBasePos[0], tonearmBasePos[1], tonearmBasePos[2]);
  animGroup.add(tonePedestal);
  tonePedestalGeo.dispose();

  const restPost = makeStrutBetween('gramo_tonearm_rest_post',
    [0.168 * S, L.deckY, 0.022 * S], [0.168 * S, L.deckY + 0.064 * S, 0.022 * S],
    [0.006 * S, 0.0045 * S], matBrass, { embed: 0.008 * S, parent: animGroup }
  );
  const restCradle = makeMesh('gramo_tonearm_rest_cradle', new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 12, Math.PI), matBrass);
  restCradle.rotation.z = Math.PI;
  restCradle.position.set(0.168 * S, L.deckY + 0.068 * S, 0.022 * S);
  animGroup.add(restCradle);

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [tonearmBasePos[0], tonearmBasePos[1] + 0.042 * S, tonearmBasePos[2]], {
    role: 'tonearm_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 12] },
    defaultOpenRatio: openAmount
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', { rot: [0, -0.06 - openAmount * 0.44, 0] });

  const toneTubeGeo = makeTaperedTube([
    [0, -0.006 * S, 0], [0, 0.022 * S, 0.012 * S],
    [0.014 * S, 0.026 * S, 0.088 * S], [0.022 * S, 0.024 * S, 0.158 * S],
    [-0.012 * S, 0.022 * S, 0.212 * S], [-0.038 * S, 0.016 * S, 0.232 * S]
  ], [0.012 * S, 0.011 * S, 0.0095 * S, 0.0085 * S, 0.008 * S, 0.0075 * S], 18, 10);
  const toneTube = markNamedPart(makeMesh('gramo_tonearm_tube', toneTubeGeo, matBrass));
  tonearmOffset.add(toneTube);
  toneTubeGeo.dispose();

  const soundboxGeo = makeLatheProfile([
    [0, -0.009 * S], [0.026 * S, -0.009 * S], [0.028 * S, 0],
    [0.026 * S, 0.009 * S], [0, 0.009 * S]
  ], 16);
  const soundbox = markNamedPart(makeMesh('gramo_reproducer_soundbox', soundboxGeo, matBrass));
  soundbox.rotation.x = Math.PI * 0.44;
  soundbox.rotation.z = 0.35;
  soundbox.position.set(-0.046 * S, 0.014 * S, 0.236 * S);
  tonearmOffset.add(soundbox);
  soundboxGeo.dispose();

  const diaphragmGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const diaphragm = makeMesh('gramo_soundbox_diaphragm', diaphragmGeo, matIvory);
  diaphragm.rotation.x = Math.PI * 0.44;
  diaphragm.rotation.z = 0.35;
  diaphragm.position.set(-0.048 * S, 0.013 * S, 0.244 * S);
  tonearmOffset.add(diaphragm);
  diaphragmGeo.dispose();

  makeStrutBetween('gramo_stylus_needle',
    [-0.046 * S, 0.010 * S, 0.238 * S], [-0.056 * S, -0.012 * S, 0.242 * S],
    [0.0028 * S, 0.0010 * S], matIron, { embed: 0.004 * S, parent: tonearmOffset }
  );

  // 7. Rear Ornate Cast-Iron Horn Support Bracket & Curved Acoustic Elbow
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, -0.055 * S], [0.036 * S, -0.055 * S], [0.030 * S, 0.035 * S],
    [0.024 * S, 0.145 * S], [-0.024 * S, 0.145 * S], [-0.030 * S, 0.035 * S]
  ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const hornBracket = markNamedPart(makeMesh('gramo_horn_bracket', bracketGeo, matIron));
  hornBracket.position.set(0, L.deckY + 0.030 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(hornBracket);
  bracketGeo.dispose();

  const elbowGeo = makeTaperedTube([
    [0, L.deckY + 0.018 * S, -0.155 * S],
    [0, L.deckY + 0.085 * S, -0.195 * S],
    [0, L.deckY + 0.148 * S, -0.190 * S],
    [0, L.hornBaseY + 0.008 * S, L.hornBaseZ + 0.008 * S]
  ], [0.018 * S, 0.020 * S, 0.022 * S, L.rThroat * 1.08], 16, 12);
  const hornElbow = markNamedPart(makeMesh('gramo_horn_elbow', elbowGeo, matBrass));
  animGroup.add(hornElbow);
  elbowGeo.dispose();

  const bracketBridge = makeStrutBetween('gramo_bracket_deck_brace',
    [0, L.deckY - 0.006 * S, -0.145 * S], [0, L.deckY + 0.138 * S, -L.cabD * 0.5 - 0.006 * S],
    [0.014 * S, 0.012 * S], matIron, { embed: 0.012 * S, parent: animGroup }
  );
  void restPost;
  void bracketBridge;

  // 8. Hero Hollow Double-Walled Acoustic Brass Horn (Primary Silhouette)
  const hornGroup = markNamedPart(makeGroup('gramo_horn_assembly'));
  hornGroup.position.set(0, L.hornBaseY, L.hornBaseZ);
  hornGroup.rotation.x = L.hornTiltX;
  animGroup.add(hornGroup);

  const evalBellR = (t) => L.rThroat + (L.rBell - L.rThroat) * Math.pow(t, 2.35);
  const bellPairs = [[0, 0]];
  const bellSteps = 12;
  for (let i = 0; i <= bellSteps; i++) {
    const t = i / bellSteps;
    bellPairs.push([evalBellR(t), t * L.hornLen]);
  }
  bellPairs.push([L.rBell + 0.010 * S, L.hornLen + 0.006 * S]);
  bellPairs.push([L.rBell - 0.005 * S, L.hornLen + 0.012 * S]);
  for (let i = bellSteps; i >= 2; i--) {
    const t = i / bellSteps;
    bellPairs.push([Math.max(L.rThroat * 0.62, evalBellR(t) - 0.011 * S), t * L.hornLen * 0.985]);
  }
  bellPairs.push([0, L.hornLen * 0.14]);

  const hornBellGeo = makeLatheProfile(bellPairs, lodSeg(28, 18));
  const hornBellMesh = markNamedPart(makeMesh('gramo_horn_bell', hornBellGeo, matBrass));
  hornGroup.add(hornBellMesh);
  hornBellGeo.dispose();

  const throatCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rThroat * 1.38, -0.012 * S], [L.rThroat * 1.46, 0.008 * S],
    [L.rThroat * 1.24, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const throatCollar = makeMesh('gramo_horn_throat_collar', throatCollarGeo, matBrassInner);
  hornGroup.add(throatCollar);
  throatCollarGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry(L.rBell + 0.002 * S, 0.0085 * S, 8, lodSeg(28, 18));
  const rimBead = makeMesh('gramo_horn_rim_bead', rimBeadGeo, matBrassInner);
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(0, L.hornLen + 0.005 * S, 0);
  hornGroup.add(rimBead);
  rimBeadGeo.dispose();

  const innerGlowGeo = new THREE.SphereGeometry(L.rThroat * 1.05, 10, 8);
  const innerGlow = makeMesh('gramo_horn_acoustic_glow', innerGlowGeo, matGlow, false);
  innerGlow.position.set(0, L.hornLen * 0.18, 0);
  hornGroup.add(innerGlow);
  innerGlowGeo.dispose();

  // 9. Structure Knob: Fluted Morning-Glory Ribs, Rear Scrollwork & Side Record Sleeve Rack
  if (L.isFluted) {
    const fluteCount = 8;
    for (let fi = 0; fi < fluteCount; fi++) {
      const ang = (fi / fluteCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pts = [];
      const rads = [];
      for (let si = 0; si <= 6; si++) {
        const t = 0.06 + (si / 6) * 0.94;
        const rr = evalBellR(t) + 0.002 * S;
        pts.push([ca * rr, t * L.hornLen, sa * rr]);
        rads.push((0.0032 + 0.0042 * t) * S);
      }
      const ribGeo = makeTaperedTube(pts, rads, 10, 6);
      const rib = makeMesh(`gramo_horn_flute_${fi + 1}`, ribGeo, matBrassInner);
      hornGroup.add(rib);
      ribGeo.dispose();
    }

    for (const sx of [-1, 1]) {
      const scrollGeo = makeTaperedTube([
        [sx * 0.020 * S, L.deckY + 0.015 * S, -L.cabD * 0.5 - 0.002 * S],
        [sx * 0.052 * S, L.deckY + 0.068 * S, -L.cabD * 0.5 - 0.020 * S],
        [sx * 0.036 * S, L.deckY + 0.132 * S, -L.cabD * 0.5 - 0.016 * S],
        [sx * 0.016 * S, L.hornBaseY - 0.004 * S, L.hornBaseZ]
      ], [0.006 * S, 0.0055 * S, 0.005 * S, 0.0055 * S], 12, 6);
      const scroll = makeMesh(`gramo_rear_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matIron);
      animGroup.add(scroll);
      scrollGeo.dispose();
    }

    // Side-mounted brass record-sleeve rack on +X wall (hero asymmetry opposite the -X crank)
    const rackX = L.cabW * 0.5 + 0.022 * S;
    const rackBotY = L.cabBotY + 0.036 * S;
    const rackWireGeo = makeTaperedTube([
      [L.cabW * 0.5 - 0.008 * S, rackBotY + 0.11 * S, -0.095 * S],
      [rackX + 0.018 * S, rackBotY + 0.11 * S, -0.095 * S],
      [rackX + 0.018 * S, rackBotY, -0.095 * S],
      [rackX + 0.018 * S, rackBotY, 0.095 * S],
      [rackX + 0.018 * S, rackBotY + 0.11 * S, 0.095 * S],
      [L.cabW * 0.5 - 0.008 * S, rackBotY + 0.11 * S, 0.095 * S]
    ], 0.005 * S, 18, 6);
    const rackWire = markNamedPart(makeMesh('gramo_side_record_rack', rackWireGeo, matBrass));
    animGroup.add(rackWire);
    rackWireGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.175 * S, 0.175 * S, 0.003 * S, 1, 2.8));
    const sleeveMesh = markNamedPart(makeMesh('gramo_vinyl_sleeve', sleeveGeo, matIvory));
    sleeveMesh.position.set(L.cabW * 0.5 + 0.018 * S, rackBotY + 0.092 * S, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const matSleeveArt = makeCanvasDecal('mat_gramo_sleeve_art', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2E7D3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.velvet;
      ctx2d.fillRect(14, 14, w - 28, h * 0.54);
      ctx2d.strokeStyle = '#D8A444';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SYMPHONY', w * 0.5, h * 0.34, w - 44);
      ctx2d.fillStyle = '#3A2610';
      ctx2d.font = 'bold 22px Georgia, serif';
      ctx2d.fillText('NO. 9 · 78 RPM', w * 0.5, h * 0.80, w - 44);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('gramo_sleeve_cover_decal', sleeveMesh, matSleeveArt, [0.155 * S, 0.155 * S], {
      face: '+x', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', platterPivot, [0, L.platterH + L.recordH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.010 * S, -0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', hornGroup, [0, L.hornLen * 0.95, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, crownMesh], {
    name: 'col_gramophone_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hornGroup, {
    name: 'col_gramophone_horn',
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