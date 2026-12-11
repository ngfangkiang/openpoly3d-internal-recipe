// Asset: card_turn_bell | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Tabletop brass turn bell on velvet-inlaid wood plinth with pressable plunger,
// side striker lever, localized turn-ready glow ring, and optional rear card-rest cradle.

export const meta = {
  id: 'card_turn_bell',
  name: 'Card Turn Bell',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'pressable_trigger', 'turn_indicator', 'customizable_colorway'],
  sceneTags: ['card_game', 'boardgame', 'bell', 'turn_trigger', 'tabletop', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of plunger cap for turn-ready VFX aura or small marker token',
    slot_1: 'Rear plinth cradle slot for holding active turn card or status token'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'velvet_casino', 'arcane_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    hasCardRestTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Turn Bell',
      values: { colorway: 'royal_brass', accentColor: '', bellDiameter: 0.34, hasCardRestTray: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Casino Bell',
      values: { colorway: 'velvet_casino', accentColor: '', bellDiameter: 0.26, hasCardRestTray: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tournament Bell',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', bellDiameter: 0.44, hasCardRestTray: true, pressAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Active Turn Bell',
      values: { colorway: 'arcane_tavern', accentColor: '#00E5FF', bellDiameter: 0.36, hasCardRestTray: true, pressAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pressed Standalone Bell',
      values: { colorway: 'velvet_casino', accentColor: '#FF3B6B', bellDiameter: 0.40, hasCardRestTray: false, pressAmount: 1.0, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'tabletop_card_deck_box',
    'brass_hourglass_timer',
    'velvet_dice_tray',
    'turn_order_token_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'velvet_casino', 'arcane_tavern'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellDiameter = clamp(options.bellDiameter, 0.26, 0.46, 0.34);
  const hasCardRestTray = options.hasCardRestTray !== undefined ? Boolean(options.hasCardRestTray) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellDiameter, hasCardRestTray, pressAmount, nightMode, scale: scaleVal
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
    royal_brass:   { wood: '#7A4B2A', felt: '#9E2A3B', brass: '#D9A74A', iron: '#3B424D', knob: '#C93B4B', card: '#FFF6E5', glow: '#FF9E2C' },
    velvet_casino: { wood: '#4E3122', felt: '#236B48', brass: '#E2BA5A', iron: '#2B3038', knob: '#2F6FD6', card: '#F7F1E1', glow: '#3FB950' },
    arcane_tavern: { wood: '#573F33', felt: '#3D2E6B', brass: '#B8C4D0', iron: '#2F3542', knob: '#7C4DFF', card: '#EEF5FB', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBell = (bellDiameter * 0.5) * S;
  const plinthW = rBell * 2.86;
  const plinthD = hasCardRestTray ? rBell * 3.05 : rBell * 2.55;
  const footH = 0.026 * S;
  const plinthH = 0.068 * S;
  const feltH = 0.012 * S;
  const deckY = footH + plinthH + feltH;
  const bellZ = hasCardRestTray ? rBell * 0.25 : 0;
  const skirtH = 0.036 * S;
  const skirtTopY = deckY + skirtH;
  const domeH = rBell * 0.86;
  const domeTopY = skirtTopY - 0.006 * S + domeH;
  const bushingH = 0.022 * S;
  const bushingTopY = domeTopY - 0.006 * S + bushingH;
  const rPlunger = rBell * 0.34;
  const plungerCapH = 0.032 * S;
  const plungerTravel = 0.020 * S;
  const leverX = -plinthW * 0.5 - 0.012 * S;
  const leverY = footH + plinthH * 0.56;
  const leverArmLen = rBell * 0.88;
  const rKnob = 0.028 * S;
  const trayZ = -plinthD * 0.5 + rBell * 0.42;

  const L = strictLayout({
    S, rBell, plinthW, plinthD, footH, plinthH, feltH, deckY, bellZ,
    skirtH, skirtTopY, domeH, domeTopY, bushingH, bushingTopY,
    rPlunger, plungerCapH, plungerTravel, leverX, leverY, leverArmLen, rKnob, trayZ
  });

  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_bell_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matKnob = makeMat('mat_bell_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.16, metalness: 0.08
  });
  const matCard = makeMat('mat_turn_card', 'secondary_trim', {
    color: pal.card, roughness: 0.48, metalness: 0.02
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_felt) matByName.mat_bell_felt.color.set(p.felt);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_knob) matByName.mat_bell_knob.color.set(p.knob);
    if (matByName.mat_turn_card) matByName.mat_turn_card.color.set(p.card);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.40);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('bell_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const feltGeo = makeRoundedBox(L.plinthW - 0.056 * S, L.feltH + 0.006 * S, L.plinthD - 0.056 * S, 0.008 * S, {
    segments: 2, smoothness: 2.3
  });
  const feltMesh = markNamedPart(makeMesh('bell_felt_pad', feltGeo, matFelt));
  feltMesh.position.set(0, L.footH + L.plinthH + L.feltH * 0.5 - 0.003 * S, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.036 * S, L.footH * 0.35],
    [0.032 * S, L.footH * 0.78],
    [0.024 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(16, 10));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH * 0.78, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bell_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), 0, sz * (L.plinthD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`bell_corner_bracket_${tag}`, cornerGeo, matBrass);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.footH + L.plinthH * 0.46, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`bell_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.016 * S), L.footH + L.plinthH * 0.86, sz * (L.plinthD * 0.5 - 0.016 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const plateW = Math.min(L.plinthW * 0.46, 0.22 * S);
  const plateH = L.plinthH * 0.62;
  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.016 * S, 0.004 * S, 1, 2.8));
  const nameplate = markNamedPart(makeMesh('bell_nameplate_frame', nameplateGeo, matBrass));
  nameplate.position.set(0, L.footH + L.plinthH * 0.48, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(nameplate);
  nameplateGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_bell_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2BA5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8E3A3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('END TURN', w * 0.5, h * 0.52, w - 64);
    ctx2d.fillStyle = '#E2BA5A';
    for (const dx of [26, w - 26]) {
      ctx2d.beginPath();
      ctx2d.moveTo(dx, h * 0.34);
      ctx2d.lineTo(dx + 10, h * 0.5);
      ctx2d.lineTo(dx, h * 0.66);
      ctx2d.lineTo(dx - 10, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('bell_nameplate_decal', nameplate, matNameDecal, [plateW * 0.88, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rearCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.022 * S], [0.028 * S, 0], [0, -0.022 * S], [-0.028 * S, 0]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rearCrest = makeMesh('bell_rear_crest', rearCrestGeo, matBrass);
  rearCrest.position.set(0, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearCrest);
  rearCrestGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBell * 1.07, -0.008 * S],
    [L.rBell * 1.09, L.skirtH * 0.22],
    [L.rBell * 1.02, L.skirtH * 0.45],
    [L.rBell * 0.94, L.skirtH * 0.65],
    [L.rBell * 0.98, L.skirtH],
    [0, L.skirtH]
  ], lodSeg(28, 16));
  const skirtMesh = markNamedPart(makeMesh('bell_skirt_collar', skirtGeo, matIron));
  skirtMesh.position.set(0, L.deckY, L.bellZ);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rBell * 0.96, 0.0075 * S, 8, lodSeg(28, 16));
  const glowRing = markNamedPart(makeMesh('bell_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.deckY + L.skirtH * 0.62, L.bellZ);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const stud = makeMesh(`bell_skirt_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * L.rBell * 1.04,
      L.deckY + L.skirtH * 0.26,
      L.bellZ + Math.sin(ang) * L.rBell * 1.04
    );
    stud.rotation.y = -ang;
    animGroup.add(stud);
  }
  studGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rBell * 1.03, 0],
    [L.rBell * 1.04, L.domeH * 0.08],
    [L.rBell * 0.99, L.domeH * 0.16],
    [L.rBell * 0.97, L.domeH * 0.34],
    [L.rBell * 0.91, L.domeH * 0.54],
    [L.rBell * 0.78, L.domeH * 0.74],
    [L.rBell * 0.58, L.domeH * 0.89],
    [L.rBell * 0.38, L.domeH * 0.97],
    [L.rBell * 0.24, L.domeH],
    [0, L.domeH]
  ], lodSeg(30, 18));
  const domeMesh = markNamedPart(makeMesh('bell_dome', domeGeo, matBrass));
  domeMesh.position.set(0, L.skirtTopY - 0.006 * S, L.bellZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const domeBandGeo = new THREE.TorusGeometry(L.rBell * 0.985, 0.007 * S, 8, lodSeg(28, 16));
  const domeBand = makeMesh('bell_dome_band', domeBandGeo, matIron);
  domeBand.rotation.x = Math.PI * 0.5;
  domeBand.position.set(0, L.skirtTopY + L.domeH * 0.18, L.bellZ);
  animGroup.add(domeBand);
  domeBandGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rPlunger * 0.82, -0.008 * S],
    [L.rPlunger * 0.76, L.bushingH * 0.55],
    [L.rPlunger * 0.62, L.bushingH],
    [0, L.bushingH]
  ], lodSeg(20, 12));
  const bushingMesh = markNamedPart(makeMesh('plunger_bushing', bushingGeo, matIron));
  bushingMesh.position.set(0, L.domeTopY - 0.006 * S, L.bellZ);
  animGroup.add(bushingMesh);
  bushingGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.bushingTopY, L.bellZ], {
    role: 'bell_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressAmount * L.plungerTravel, 0]
  });

  const stemGeo = new THREE.CylinderGeometry(L.rPlunger * 0.34, L.rPlunger * 0.34, 0.058 * S, lodSeg(14, 10));
  const stemMesh = makeMesh('plunger_stem', stemGeo, matIron);
  stemMesh.position.set(0, 0.002 * S, 0);
  plungerOffset.add(stemMesh);
  stemGeo.dispose();

  const capBaseY = 0.024 * S;
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPlunger * 0.86, 0],
    [L.rPlunger * 1.02, L.plungerCapH * 0.28],
    [L.rPlunger * 0.98, L.plungerCapH * 0.66],
    [L.rPlunger * 0.78, L.plungerCapH * 0.92],
    [L.rPlunger * 0.56, L.plungerCapH],
    [0, L.plungerCapH]
  ], lodSeg(24, 14));
  const capMesh = markNamedPart(makeMesh('plunger_cap', capGeo, matBrass));
  capMesh.position.set(0, capBaseY, 0);
  plungerOffset.add(capMesh);
  capGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rPlunger * 0.46, 0.006 * S, 8, lodSeg(20, 12));
  const bezelMesh = makeMesh('plunger_bezel', bezelGeo, matIron);
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, capBaseY + L.plungerCapH - 0.002 * S, 0);
  plungerOffset.add(bezelMesh);
  bezelGeo.dispose();

  const rGem = L.rPlunger * 0.38;
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  gemGeo.scale(1.0, 0.48, 1.0);
  const gemMesh = markNamedPart(makeMesh('plunger_gem', gemGeo, matGlow, false));
  gemMesh.position.set(0, capBaseY + L.plungerCapH + rGem * 0.24, 0);
  plungerOffset.add(gemMesh);
  gemGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const housingMesh = markNamedPart(makeMesh('lever_housing', housingGeo, matIron));
  housingMesh.position.set(-L.plinthW * 0.5 + 0.004 * S, L.leverY, L.bellZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.bellZ], {
    role: 'turn_striker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', {
    rot: [-pressAmount * 0.58, 0, 0]
  });

  const collarGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.028 * S, 10);
  const collarMesh = makeMesh('lever_collar', collarGeo, matBrass);
  collarMesh.rotation.z = Math.PI * 0.5;
  collarMesh.position.set(-0.008 * S, 0, 0);
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  const knobPos = [-0.024 * S, L.leverArmLen * 0.88, L.leverArmLen * 0.36];
  makeStrutBetween('lever_arm', [-0.016 * S, 0, 0], knobPos, [0.009 * S, 0.007 * S], matBrass, {
    embedA: 0.006 * S, embedB: 0.012 * S, radialSeg: 10, parent: leverOffset
  });

  const knobGeo = new THREE.SphereGeometry(L.rKnob, lodSeg(16, 10), lodSeg(12, 8));
  const knobMesh = markNamedPart(makeMesh('lever_knob', knobGeo, matKnob));
  knobMesh.position.set(knobPos[0], knobPos[1], knobPos[2]);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  if (hasCardRestTray) {
    const trayW = L.plinthW * 0.62;
    const trayD = rBell * 0.52;
    const trayH = 0.018 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, trayH, trayD, 0.005 * S, 1, 2.8));
    const trayMesh = markNamedPart(makeMesh('card_tray_base', trayGeo, matBrass));
    trayMesh.position.set(0, L.deckY + trayH * 0.5 - 0.004 * S, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const backstopGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW * 0.94, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const backstop = makeMesh('card_tray_backstop', backstopGeo, matIron);
    backstop.position.set(0, L.deckY + 0.036 * S, L.trayZ - trayD * 0.42);
    backstop.rotation.x = -0.22;
    animGroup.add(backstop);
    backstopGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, trayD * 0.86, 0.004 * S, 1, 2.8));
    for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
      const rail = makeMesh(`card_tray_rail_${sideIdx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
      rail.position.set(sx * (trayW * 0.46), L.deckY + 0.024 * S, L.trayZ);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const matCardBack = makeCanvasDecal('mat_turn_card_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#223354';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2BA5A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#D9A74A';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.24);
      ctx2d.lineTo(w * 0.74, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.76);
      ctx2d.lineTo(w * 0.26, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 128, height: 192, roughness: 0.42, metalness: 0.12 });

    const cardW = 0.088 * S;
    const cardH = 0.128 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, 0.005 * S, 0.002 * S, 1, 2.5);
    const cardConfigs = [
      { id: 1, x: -0.028 * S, z: L.trayZ + 0.008 * S, rotZ: 0.14, rotX: -0.22 },
      { id: 2, x: 0.028 * S, z: L.trayZ - 0.004 * S, rotZ: -0.11, rotX: -0.24 }
    ];
    for (const cfg of cardConfigs) {
      const cardMesh = markNamedPart(makeMesh(`turn_card_${cfg.id}`, cardGeo, matCard));
      cardMesh.position.set(cfg.x, L.deckY + cardH * 0.52, cfg.z);
      cardMesh.rotation.set(cfg.rotX, 0, cfg.rotZ);
      animGroup.add(cardMesh);

      mountSurfaceDecal(`turn_card_decal_${cfg.id}`, cardMesh, matCardBack, [cardW * 0.86, cardH * 0.88], {
        face: '-z',
        surfaceOffset: 0.0025 * S,
        parent: cardMesh
      });
    }
    cardGeo.dispose();
  }

  addSocket('top_stack', plungerOffset, [0, capBaseY + L.plungerCapH + rGem * 0.52, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + 0.02 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_turn_bell',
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