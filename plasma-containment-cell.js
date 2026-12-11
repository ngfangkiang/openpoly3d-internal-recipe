// Asset: plasma_containment_cell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'plasma_containment_cell',
  name: 'Plasma Containment Cell',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'energy_core', 'customizable_colorway'],
  sceneTags: ['plasma', 'containment', 'cell', 'reactor', 'scifi', 'space', 'machinery', 'energy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged plasma coolant conduit port (-X)',
    port_b: 'Right flanged plasma coolant conduit port (+X)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_titanium',
      options: ['orbital_titanium', 'hazard_amber', 'void_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cellHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 2.00,
      step: 0.05
    },
    coilRings: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCoolantManifold: {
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
      label: 'Orbital Titanium Cell',
      values: { colorway: 'orbital_titanium', accentColor: '', cellHeight: 1.55, coilRings: 2, hasCoolantManifold: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Coil Cell',
      values: { colorway: 'hazard_amber', accentColor: '', cellHeight: 1.20, coilRings: 1, hasCoolantManifold: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Tri-Coil Reactor Cell',
      values: { colorway: 'void_obsidian', accentColor: '', cellHeight: 2.00, coilRings: 3, hasCoolantManifold: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Overcharged Night Core',
      values: { colorway: 'void_obsidian', accentColor: '#00E5FF', cellHeight: 1.65, coilRings: 2, hasCoolantManifold: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Exposed Hazard Tri-Coil',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', cellHeight: 1.45, coilRings: 3, hasCoolantManifold: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'plasma_conduit_pipe',
    'orbital_coolant_tank',
    'reactor_control_console',
    'fusion_battery_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_amber', 'void_obsidian'], 'orbital_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cellHeight = clamp(options.cellHeight, 1.20, 2.00, 1.55);
  const coilRings = clampInt(options.coilRings, 1, 3, 2);
  const hasCoolantManifold = options.hasCoolantManifold !== undefined ? Boolean(options.hasCoolantManifold) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cellHeight, coilRings, hasCoolantManifold, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_titanium: { armor: '#C2CCD6', frame: '#3C4450', rotor: '#D4A24C', plinth: '#252A33', plasma: '#00E5FF' },
    hazard_amber:     { armor: '#D69238', frame: '#333A45', rotor: '#B8C4D0', plinth: '#22262E', plasma: '#FF9E2C' },
    void_obsidian:    { armor: '#38404E', frame: '#232832', rotor: '#9BA8B8', plinth: '#1A1E26', plasma: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
  const plasmaHex = resolveHex(accentColor, pal.plasma);

  const S = scaleVal;
  const totalH = cellHeight * S;
  const plinthH = 0.14 * S;
  const lowerDeckH = 0.22 * S;
  const upperCapH = 0.20 * S;
  const domeH = 0.10 * S;
  const chamberBotY = plinthH + lowerDeckH;
  const chamberTopY = totalH - upperCapH - domeH;
  const chamberH = chamberTopY - chamberBotY;
  const chamberMidY = (chamberBotY + chamberTopY) * 0.5;

  const L = strictLayout({
    S,
    totalH,
    plinthH,
    lowerDeckH,
    upperCapH,
    domeH,
    chamberBotY,
    chamberTopY,
    chamberH,
    chamberMidY,
    rPlinth: 0.56 * S,
    rLowerDeck: 0.45 * S,
    rUpperCap: 0.44 * S,
    rGlass: 0.275 * S,
    rCore: 0.112 * S,
    rInnerRing: 0.192 * S,
    rOuterRing: 0.342 * S,
    rCagePillar: 0.435 * S,
    portY: plinthH + lowerDeckH * 0.52,
    portSpanX: 0.62 * S,
    coilRings,
    hasCoolantManifold
  });

  const matPlinth = makeMat('mat_cell_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_cell_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRotor = makeMat('mat_cell_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matHardware = makeMat('mat_cell_hardware', 'metal_hardware', {
    color: pal.rotor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
    color: '#9EE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 3
  });
  const matPlasma = makeMat('mat_cell_plasma', 'emissive_core', {
    color: plasmaHex, roughness: 0.12, metalness: 0.08,
    emissive: plasmaHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.45,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
    const gHex = rHex(applied.accentColor, p.plasma);
    if (matByName.mat_cell_plinth) matByName.mat_cell_plinth.color.set(p.plinth);
    if (matByName.mat_cell_armor) matByName.mat_cell_armor.color.set(p.armor);
    if (matByName.mat_cell_frame) matByName.mat_cell_frame.color.set(p.frame);
    if (matByName.mat_cell_rotor) matByName.mat_cell_rotor.color.set(p.rotor);
    if (matByName.mat_cell_hardware) matByName.mat_cell_hardware.color.set(p.rotor);
    if (matByName.mat_cell_plasma) {
      matByName.mat_cell_plasma.color.set(gHex);
      setDayEmissive(matByName.mat_cell_plasma, gHex, 0.45);
      setNightEmissive(matByName.mat_cell_plasma, gHex, 1.65);
    }
    if (matByName.mat_cell_display_decal) {
      setDayEmissive(matByName.mat_cell_display_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_cell_display_decal, gHex, 1.25);
    }
    if (matByName.mat_cell_gauge_decal) {
      setDayEmissive(matByName.mat_cell_gauge_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_cell_gauge_decal, gHex, 1.10);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.65],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('cell_plinth_base', plinthGeo, matPlinth));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.14 * S, 0.012 * S, 2, 2.5));
  const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pad = makeMesh(`cell_anchor_pad_${i + 1}`, padGeo, matFrame);
    pad.position.set(ca * (L.rPlinth * 0.86), 0.0275 * S, sa * (L.rPlinth * 0.86));
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const bolt = makeMesh(`cell_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(ca * (L.rPlinth * 0.86), 0.050 * S, sa * (L.rPlinth * 0.86));
    animGroup.add(bolt);
  }
  padGeo.dispose();
  boltGeo.dispose();

  const lowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rLowerDeck * 1.04, L.plinthH - 0.015 * S],
    [L.rLowerDeck * 1.04, L.plinthH + L.lowerDeckH * 0.25],
    [L.rLowerDeck, L.plinthH + L.lowerDeckH * 0.35],
    [L.rLowerDeck, L.plinthH + L.lowerDeckH * 0.86],
    [L.rLowerDeck * 0.90, L.chamberBotY],
    [0, L.chamberBotY]
  ], 16));
  const lowerDeck = markNamedPart(makeMesh('cell_lower_manifold', lowerGeo, matArmor));
  animGroup.add(lowerDeck);
  lowerGeo.dispose();

  const consoleD = 0.075 * S;
  const consoleRecess = 0.022 * S;
  const consoleGeo = makeRecessedPanel(0.32 * S, 0.165 * S, consoleD, 0.028 * S, consoleRecess, 0.010 * S, { upAxis: '+z' });
  const frontConsole = markNamedPart(makeMesh('cell_front_console', consoleGeo, matFrame));
  frontConsole.position.set(0, L.plinthH + L.lowerDeckH * 0.52, L.rLowerDeck + 0.012 * S);
  animGroup.add(frontConsole);
  consoleGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_cell_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = plasmaHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = plasmaHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PLASMA CELL 04', 24, 48, w - 48);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FLUX 98.4% NOMINAL', 24, 82, w - 48);
    for (let b = 0; b < 8; b++) {
      ctx2d.fillStyle = b < 6 ? plasmaHex : '#334155';
      ctx2d.fillRect(24 + b * 26, 96, 18, 22);
    }
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.28,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('cell_front_display', frontConsole, matDisplayDecal, [0.25 * S, 0.105 * S], {
    face: '+z', insideRecess: true, recessDepth: consoleRecess, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.lowerDeckH * 0.82, 0.12 * S, 0.016 * S, 2, 2.5));
  const rearBox = markNamedPart(makeMesh('cell_rear_junction_box', rearBoxGeo, matFrame));
  rearBox.position.set(0, L.plinthH + L.lowerDeckH * 0.48, -(L.rLowerDeck + 0.035 * S));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const emitterBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberBotY - 0.015 * S],
    [L.rGlass * 0.84, L.chamberBotY - 0.015 * S],
    [L.rGlass * 0.72, L.chamberBotY + 0.055 * S],
    [L.rGlass * 0.34, L.chamberBotY + 0.115 * S],
    [0, L.chamberBotY + 0.125 * S]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('cell_emitter_bot', emitterBotGeo, matFrame)));
  emitterBotGeo.dispose();

  const emitterTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberTopY - 0.125 * S],
    [L.rGlass * 0.34, L.chamberTopY - 0.115 * S],
    [L.rGlass * 0.72, L.chamberTopY - 0.055 * S],
    [L.rGlass * 0.84, L.chamberTopY + 0.015 * S],
    [0, L.chamberTopY + 0.015 * S]
  ], 14));
  animGroup.add(markNamedPart(makeMesh('cell_emitter_top', emitterTopGeo, matFrame)));
  emitterTopGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.chamberBotY - 0.012 * S],
    [L.rGlass, L.chamberBotY - 0.012 * S],
    [L.rGlass, L.chamberTopY + 0.012 * S],
    [0, L.chamberTopY + 0.012 * S]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('cell_containment_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const upperCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberTopY - 0.015 * S],
    [L.rUpperCap * 0.90, L.chamberTopY - 0.015 * S],
    [L.rUpperCap, L.chamberTopY + L.upperCapH * 0.25],
    [L.rUpperCap, L.chamberTopY + L.upperCapH * 0.85],
    [L.rUpperCap * 0.78, L.chamberTopY + L.upperCapH],
    [L.rUpperCap * 0.56, L.chamberTopY + L.upperCapH + L.domeH * 0.72],
    [L.rUpperCap * 0.30, L.totalH],
    [0, L.totalH]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('cell_upper_cap', upperCapGeo, matArmor)));
  upperCapGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.055 * S, 0.24 * S, 0.008 * S, 1, 2.6));
  for (let v = 0; v < 4; v++) {
    const ang = v * Math.PI * 0.5;
    const vent = makeMesh(`cell_crown_vent_${v + 1}`, ventFinGeo, matFrame);
    vent.position.set(Math.sin(ang) * (L.rUpperCap * 0.44), L.chamberTopY + L.upperCapH + L.domeH * 0.36, Math.cos(ang) * (L.rUpperCap * 0.44));
    vent.rotation.y = ang;
    animGroup.add(vent);
  }
  ventFinGeo.dispose();

  const crownCollar = makeMesh('cell_crown_collar', makeLatheProfile([
    [0, L.totalH - 0.015 * S], [0.105 * S, L.totalH - 0.015 * S], [0.105 * S, L.totalH + 0.032 * S], [0.075 * S, L.totalH + 0.045 * S], [0, L.totalH + 0.045 * S]
  ], 12), matHardware);
  const crownBeacon = makeMesh('cell_crown_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matPlasma, false);
  crownBeacon.position.set(0, L.totalH + 0.052 * S, 0);
  animGroup.add(crownCollar, crownBeacon);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.075 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  for (let p = 0; p < 4; p++) {
    const ang = (p * Math.PI * 0.5) + Math.PI * 0.25;
    const px = Math.cos(ang) * L.rCagePillar;
    const pz = Math.sin(ang) * L.rCagePillar;
    const strut = makeStrutBetween(
      `cell_cage_pillar_${p + 1}`,
      [px, L.chamberBotY - 0.02 * S, pz],
      [px, L.chamberTopY + 0.02 * S, pz],
      0.028 * S,
      matFrame,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(strut);

    const clampBot = makeMesh(`cell_pillar_clamp_bot_${p + 1}`, clampGeo, matHardware);
    clampBot.position.set(px * 0.97, L.chamberBotY + 0.02 * S, pz * 0.97);
    clampBot.rotation.y = -ang;
    const clampTop = makeMesh(`cell_pillar_clamp_top_${p + 1}`, clampGeo, matHardware);
    clampTop.position.set(px * 0.97, L.chamberTopY - 0.02 * S, pz * 0.97);
    clampTop.rotation.y = -ang;
    animGroup.add(clampBot, clampTop);
  }
  clampGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('cell_plasma_core', coreGeo, matPlasma, false));
  coreMesh.scale.set(1.0, 1.38, 1.0);
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.014 * S, 8, 18);
  coreBandGeo.rotateX(Math.PI * 0.5);
  const coreBand = makeMesh('cell_core_equator_band', coreBandGeo, matRotor);
  coreBand.userData.allowFloat = true;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.018 * S, 8, 24);
  innerRingGeo.rotateX(Math.PI * 0.5);
  const innerRing = markNamedPart(makeMesh('cell_inner_coil_ring', innerRingGeo, matRotor));
  innerRing.userData.allowFloat = true;
  ringInnerPivot.add(innerRing);
  innerRingGeo.dispose();

  const innerNodeGeo = makeRoundedBox(0.032 * S, 0.052 * S, 0.032 * S, 0.008 * S, 1, 2.6);
  for (let n = 0; n < 3; n++) {
    const ang = (n * Math.PI * 2) / 3;
    const node = makeMesh(`cell_inner_emitter_${n + 1}`, innerNodeGeo, matHardware);
    node.position.set(Math.cos(ang) * L.rInnerRing, 0, Math.sin(ang) * L.rInnerRing);
    node.rotation.y = -ang;
    node.userData.allowFloat = true;
    ringInnerPivot.add(node);
  }
  innerNodeGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.024 * S, 8, 28);
  outerRingGeo.rotateX(Math.PI * 0.5);
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const ringSpan = Math.min(L.chamberH * 0.58, 0.44 * S);
  for (let r = 0; r < L.coilRings; r++) {
    const yOff = L.coilRings === 1 ? 0 : ((r / (L.coilRings - 1)) - 0.5) * ringSpan;
    const ringMesh = markNamedPart(makeMesh(`cell_outer_coil_${r + 1}`, outerRingGeo, matRotor));
    ringMesh.position.set(0, yOff, 0);
    ringMesh.userData.allowFloat = true;
    ringOuterPivot.add(ringMesh);

    for (let f = 0; f < 4; f++) {
      const ang = f * Math.PI * 0.5;
      const fin = makeMesh(`cell_outer_fin_${r + 1}_${f + 1}`, finGeo, matRotor);
      fin.position.set(Math.cos(ang) * (L.rOuterRing + 0.020 * S), yOff, Math.sin(ang) * (L.rOuterRing + 0.020 * S));
      fin.rotation.y = -ang;
      fin.userData.allowFloat = true;
      ringOuterPivot.add(fin);
    }
  }
  outerRingGeo.dispose();
  finGeo.dispose();

  const podMountX = L.rLowerDeck + 0.055 * S;
  const podMountY = L.plinthH + L.lowerDeckH * 0.65;
  const podMountZ = 0.24 * S;
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.12 * S, 0.016 * S, 2, 2.5));
  const telemetryPod = markNamedPart(makeMesh('cell_telemetry_pod', podGeo, matArmor));
  telemetryPod.position.set(podMountX, podMountY, podMountZ);
  animGroup.add(telemetryPod);
  podGeo.dispose();

  makeStrutBetween(
    'cell_telemetry_bracket',
    [L.rLowerDeck * 0.85, podMountY - 0.03 * S, podMountZ * 0.72],
    [podMountX, podMountY - 0.03 * S, podMountZ],
    0.026 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const gaugeRimGeo = new THREE.TorusGeometry(0.052 * S, 0.008 * S, 8, 16);
  const gaugeRim = makeMesh('cell_pressure_gauge_rim', gaugeRimGeo, matHardware);
  gaugeRim.position.set(podMountX, podMountY, podMountZ + 0.062 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_cell_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = plasmaHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.76, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.80, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.12,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.22,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });
  mountSurfaceDecal('cell_pressure_gauge_face', telemetryPod, matGaugeDecal, [0.096 * S, 0.096 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const podBeacon = makeMesh('cell_pod_status_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matPlasma, false);
  podBeacon.position.set(podMountX + 0.035 * S, podMountY + 0.098 * S, podMountZ);
  animGroup.add(podBeacon);

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.105 * S, 0.032 * S],
    [0.072 * S, 0.032 * S],
    [0.072 * S, 0.165 * S],
    [0.096 * S, 0.165 * S],
    [0.096 * S, 0.195 * S],
    [0, 0.195 * S]
  ], 14));
  for (const sgn of [-1, 1]) {
    const portMesh = markNamedPart(makeMesh(`cell_pipe_flange_${sgn < 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rLowerDeck - 0.025 * S), L.portY, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  if (L.hasCoolantManifold) {
    const manifoldZ = -(L.rLowerDeck + 0.085 * S);
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `cell_coolant_riser_${sx < 0 ? 'r' : 'l'}`,
        [sx * 0.105 * S, L.plinthH + L.lowerDeckH * 0.72, manifoldZ],
        [sx * 0.105 * S, L.chamberTopY + L.upperCapH * 0.45, manifoldZ],
        0.024 * S,
        matHardware,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const radFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.6));
    const finSpan = L.chamberH * 0.56;
    for (let rf = 0; rf < 4; rf++) {
      const fy = L.chamberMidY + ((rf / 3) - 0.5) * finSpan;
      const rFin = makeMesh(`cell_radiator_fin_${rf + 1}`, radFinGeo, matFrame);
      rFin.position.set(0, fy, manifoldZ);
      animGroup.add(rFin);
    }
    radFinGeo.dispose();

    const canisterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.074 * S, 0.03 * S],
      [0.074 * S, 0.24 * S],
      [0.056 * S, 0.28 * S],
      [0, 0.28 * S]
    ], 12));
    const canister = markNamedPart(makeMesh('cell_coolant_canister', canisterGeo, matArmor));
    canister.position.set(0, L.plinthH + L.lowerDeckH * 0.72, manifoldZ - 0.045 * S);
    animGroup.add(canister);
    canisterGeo.dispose();
  }

  addSocket('port_a', animGroup, [-L.portSpanX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portSpanX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_plasma_cell_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}