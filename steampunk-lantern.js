// Asset: steampunk_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'steampunk_lantern',
  name: 'Steampunk Brass Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_cage', 'customizable_colorway'],
  sceneTags: ['steampunk', 'lantern', 'lamp', 'brass', 'lighting', 'victorian', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass burner chamber for glowing aether cores or flame VFX',
    top_stack: 'Upper carry bail apex for hanging hooks or status VFX',
    slot_1: 'Side brass manifold port for steam tubes or small attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'copper_verdigris', 'obsidian_aether']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.76,
      step: 0.02
    },
    hasCogShield: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Brass Lantern',
      values: { colorway: 'aged_brass', accentColor: '', lanternHeight: 0.56, hasCogShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Lamp',
      values: { colorway: 'copper_verdigris', accentColor: '', lanternHeight: 0.44, hasCogShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Clockwork Beacon',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', lanternHeight: 0.72, hasCogShield: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Aether Night Beacon',
      values: { colorway: 'obsidian_aether', accentColor: '#00E5FF', lanternHeight: 0.58, hasCogShield: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Verdigris Lantern',
      values: { colorway: 'copper_verdigris', accentColor: '#FF3B6B', lanternHeight: 0.66, hasCogShield: false, openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'steampunk_pressure_boiler',
    'brass_wall_sconce',
    'clockwork_compass_relic',
    'victorian_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'copper_verdigris', 'obsidian_aether'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.42, 0.76, 0.56);
  const hasCogShield = options.hasCogShield !== undefined ? Boolean(options.hasCogShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasCogShield, openAmount, nightMode, scale: scaleVal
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
    aged_brass:       { brass: '#D4A24C', copper: '#B86B3B', iron: '#3A414A', leather: '#5A3A22', glass: '#D8EEF8', flame: '#FF9E2C', fuel: '#F2A93B' },
    copper_verdigris: { brass: '#C47A4B', copper: '#4D9085', iron: '#353F45', leather: '#4D3320', glass: '#C7EFEA', flame: '#FFB347', fuel: '#48C9B0' },
    obsidian_aether:  { brass: '#9E8558', copper: '#6E7A88', iron: '#282E38', leather: '#3B2822', glass: '#A8DCFF', flame: '#00E5FF', fuel: '#00C8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.024 * S;
  const baseH = totalH * 0.27;
  const chamberBotY = footH + baseH;
  const chamberH = totalH * 0.41;
  const chamberTopY = chamberBotY + chamberH;
  const domeH = totalH * 0.24;
  const domeTopY = chamberTopY + domeH;
  const finialH = totalH * 0.08;
  const rBase = 0.145 * S;
  const rTank = 0.132 * S;
  const rGlass = 0.098 * S;
  const rCage = 0.122 * S;
  const rDome = 0.128 * S;
  const rGauge = 0.044 * S;
  const rLug = rDome * 0.96;
  const bailApexY = domeTopY + finialH + 0.115 * S;
  const pillarAng = Math.PI * 0.25;
  const pillarX = rCage * Math.cos(pillarAng);
  const pillarZ = rCage * Math.sin(pillarAng);

  const L = strictLayout({
    S, totalH, footH, baseH, chamberBotY, chamberH, chamberTopY,
    domeH, domeTopY, finialH, rBase, rTank, rGlass, rCage, rDome,
    rGauge, rLug, bailApexY, pillarX, pillarZ, hasCogShield
  });

  const matBrass = makeMat('mat_lantern_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matCopper = makeMat('mat_lantern_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFuel = makeMat('mat_lantern_fuel', 'emissive_core', {
    color: pal.fuel, roughness: 0.16, metalness: 0.12,
    emissive: pal.fuel, emissiveIntensity: nightMode ? 0.95 : 0.15,
    dayEmissive: pal.fuel, dayEmissiveIntensity: 0.15,
    nightEmissive: pal.fuel, nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_copper) matByName.mat_lantern_copper.color.set(p.copper);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
    if (matByName.mat_lantern_fuel) {
      matByName.mat_lantern_fuel.color.set(p.fuel);
      setDayEmissive(matByName.mat_lantern_fuel, p.fuel, 0.15);
      setNightEmissive(matByName.mat_lantern_fuel, p.fuel, 0.95);
    }
  });

  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.016 * S],
    [L.rBase * 0.92, 0.030 * S],
    [L.rTank * 1.03, L.baseH * 0.45],
    [L.rTank, L.baseH * 0.78],
    [L.rTank * 0.90, L.baseH * 0.92],
    [L.rCage * 0.98, L.baseH],
    [0, L.baseH]
  ], 22, null, 35);
  const tankMesh = markNamedPart(makeMesh('lantern_fuel_tank', tankGeo, matBrass));
  tankMesh.position.set(0, L.footH, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const collarRingGeo = makeLatheProfile([
    [0, 0],
    [L.rCage * 1.04, 0],
    [L.rCage * 1.06, 0.014 * S],
    [L.rCage * 1.02, 0.026 * S],
    [0, 0.026 * S]
  ], 20, null, 30);
  const lowerBezel = markNamedPart(makeMesh('lantern_lower_bezel', collarRingGeo, matIron));
  lowerBezel.position.set(0, L.chamberBotY - 0.006 * S, 0);
  animGroup.add(lowerBezel);
  const upperBezel = markNamedPart(makeMesh('lantern_upper_bezel', collarRingGeo, matIron));
  upperBezel.position.set(0, L.chamberTopY - 0.018 * S, 0);
  animGroup.add(upperBezel);
  collarRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH + 0.014 * S, 0.056 * S, 0.008 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const a = pillarAng + i * Math.PI * 0.5;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(a) * (L.rBase * 0.88), (L.footH + 0.014 * S) * 0.5, Math.sin(a) * (L.rBase * 0.88));
    foot.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const burnerGeo = makeLatheProfile([
    [0, 0],
    [0.054 * S, 0],
    [0.048 * S, 0.026 * S],
    [0.036 * S, 0.042 * S],
    [0.042 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 16, null, 30);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_pedestal', burnerGeo, matCopper));
  burnerMesh.position.set(0, L.chamberBotY + 0.012 * S, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberBotY + L.chamberH * 0.48, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
  }));
  const mantleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 1)));
  mantleGeo.scale(0.86, 1.48, 0.86);
  const mantleMesh = markNamedPart(makeMesh('lantern_aether_mantle', mantleGeo, matFlame, false));
  corePivot.add(mantleMesh);
  mantleGeo.dispose();

  const coilPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = t * Math.PI * 4;
    const rCoil = (0.044 + Math.sin(t * Math.PI) * 0.010) * S;
    coilPts.push([Math.cos(ang) * rCoil, (t - 0.5) * 0.088 * S, Math.sin(ang) * rCoil]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0042 * S, 24, 6);
  const coilMesh = makeMesh('lantern_filament_coil', coilGeo, matCopper, false);
  corePivot.add(coilMesh);
  coilGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 0.84, 0],
    [L.rGlass * 0.92, L.chamberH * 0.14],
    [L.rGlass * 1.05, L.chamberH * 0.48],
    [L.rGlass * 0.96, L.chamberH * 0.84],
    [L.rGlass * 0.84, L.chamberH],
    [0, L.chamberH]
  ], 24, null, 45);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.chamberBotY + 0.004 * S, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const fixedPillarCoords = [
    ['rl', -L.pillarX, -L.pillarZ],
    ['rr',  L.pillarX, -L.pillarZ],
    ['fr',  L.pillarX,  L.pillarZ]
  ];
  for (const [tag, px, pz] of fixedPillarCoords) {
    makeStrutBetween(
      `lantern_pillar_${tag}`,
      [px, L.chamberBotY + 0.006 * S, pz],
      [px, L.chamberTopY - 0.004 * S, pz],
      0.0105 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const guardArcPts = [];
  for (let i = 0; i <= 18; i++) {
    const a = pillarAng - (i / 18) * (Math.PI * 1.5);
    guardArcPts.push([Math.cos(a) * (L.rCage + 0.006 * S), L.chamberBotY + L.chamberH * 0.50, Math.sin(a) * (L.rCage + 0.006 * S)]);
  }
  const guardArcGeo = makeTaperedTube(guardArcPts, 0.0075 * S, 24, 8);
  const guardArc = makeMesh('lantern_mid_guard_arc', guardArcGeo, matIron);
  animGroup.add(guardArc);
  guardArcGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.pillarX, L.chamberBotY, L.pillarZ], {
    role: 'cage_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  makeStrutBetween(
    'lantern_door_hinge_post',
    [0, 0.006 * S, 0],
    [0, L.chamberH - 0.004 * S, 0],
    0.011 * S,
    matBrass,
    { embed: 0.010 * S, radialSeg: 10, parent: doorOffset }
  );

  const doorArcFracs = [0.22, 0.50, 0.78];
  for (const [bIdx, frac] of doorArcFracs.entries()) {
    const pts = [];
    for (let s = 0; s <= 10; s++) {
      const a = Math.PI * 0.75 - (s / 10) * (Math.PI * 0.5);
      pts.push([
        Math.cos(a) * (L.rCage + 0.007 * S) + L.pillarX,
        L.chamberH * frac,
        Math.sin(a) * (L.rCage + 0.007 * S) - L.pillarZ
      ]);
    }
    const barGeo = makeTaperedTube(pts, 0.0072 * S, 14, 8);
    const barMesh = makeMesh(`lantern_door_bar_${bIdx + 1}`, barGeo, matBrass);
    doorOffset.add(barMesh);
    barGeo.dispose();
  }

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const latchMesh = markNamedPart(makeMesh('lantern_door_latch', latchGeo, matCopper));
  latchMesh.position.set(L.pillarX * 2 - 0.004 * S, L.chamberH * 0.50, 0.008 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 1.04, 0],
    [L.rDome * 1.06, L.domeH * 0.14],
    [L.rDome * 0.96, L.domeH * 0.34],
    [L.rDome * 0.72, L.domeH * 0.58],
    [L.rDome * 0.54, L.domeH * 0.72],
    [L.rDome * 0.66, L.domeH * 0.82],
    [L.rDome * 0.44, L.domeH * 0.95],
    [L.rDome * 0.34, L.domeH],
    [0, L.domeH]
  ], 22, null, 35);
  const domeMesh = markNamedPart(makeMesh('lantern_chimney_dome', domeGeo, matBrass));
  domeMesh.position.set(0, L.chamberTopY - 0.004 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.046 * S, L.finialH * 0.35],
    [0.022 * S, L.finialH * 0.65],
    [0.016 * S, L.finialH * 0.86],
    [0, L.finialH]
  ], 16, null, 32);
  const finialMesh = markNamedPart(makeMesh('lantern_top_finial', finialGeo, matCopper));
  finialMesh.position.set(0, L.domeTopY - 0.006 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
    const rLow = makeMesh(`lantern_tank_rivet_${i + 1}`, rivetGeo, matCopper);
    rLow.position.set(Math.cos(a) * (L.rTank * 1.01), L.footH + L.baseH * 0.72, Math.sin(a) * (L.rTank * 1.01));
    animGroup.add(rLow);

    const rTop = makeMesh(`lantern_dome_rivet_${i + 1}`, rivetGeo, matCopper);
    rTop.position.set(Math.cos(a) * (L.rDome * 1.03), L.chamberTopY + L.domeH * 0.14, Math.sin(a) * (L.rDome * 1.03));
    animGroup.add(rTop);
  }
  rivetGeo.dispose();

  const gaugeX = L.rCage + 0.042 * S;
  const gaugeY = L.chamberBotY + L.chamberH * 0.38;
  const gaugeZ = 0.020 * S;
  const gaugePipeGeo = makeTaperedTube([
    [L.rTank * 0.85, L.footH + L.baseH * 0.62, 0.015 * S],
    [gaugeX, L.footH + L.baseH * 0.65, 0.018 * S],
    [gaugeX, gaugeY - L.rGauge * 0.65, gaugeZ]
  ], 0.0095 * S, 16, 8);
  const gaugePipe = makeMesh('lantern_gauge_pipe', gaugePipeGeo, matCopper);
  animGroup.add(gaugePipe);
  gaugePipeGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rGauge * 0.92, -0.018 * S],
    [L.rGauge, -0.012 * S],
    [L.rGauge, 0.014 * S],
    [L.rGauge * 0.90, 0.018 * S],
    [0, 0.018 * S]
  ], 20, null, 35);
  const gaugeBezel = markNamedPart(makeMesh('lantern_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_lantern_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2E20';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.28);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B241D';
    ctx2d.lineWidth = 6;
    for (let t = 0; t <= 8; t++) {
      const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A2E20';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.48, rad * 0.9);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A2E20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.10, clipCircle: true });
  mountSurfaceDecal('lantern_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const manifoldX = -L.rTank - 0.012 * S;
  const manifoldY = L.footH + L.baseH * 0.54;
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.046 * S, 0.008 * S, 2, 2.4));
  const manifoldMesh = markNamedPart(makeMesh('lantern_valve_manifold', manifoldGeo, matIron));
  manifoldMesh.position.set(manifoldX, manifoldY, -0.010 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [manifoldX - 0.018 * S, manifoldY, -0.010 * S], {
    role: 'regulator_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.22, 0, 0] });
  makeStrutBetween('lantern_lever_arm', [0, 0, 0], [-0.014 * S, 0.058 * S, 0], 0.0065 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: leverOffset });
  const leverKnobGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const leverKnob = makeMesh('lantern_lever_knob', leverKnobGeo, matLeather);
  leverKnob.position.set(-0.014 * S, 0.062 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const sightZ = -L.rTank - 0.014 * S;
  const sightBotY = L.footH + L.baseH * 0.24;
  const sightTopY = L.footH + L.baseH * 0.80;
  const fittingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  for (const [fTag, fy] of [['bot', sightBotY], ['top', sightTopY]]) {
    const fit = makeMesh(`lantern_sight_fitting_${fTag}`, fittingGeo, matCopper);
    fit.position.set(0, fy, sightZ + 0.010 * S);
    animGroup.add(fit);
  }
  fittingGeo.dispose();

  makeStrutBetween('lantern_sight_fuel', [0, sightBotY, sightZ], [0, sightTopY - 0.016 * S, sightZ], 0.0075 * S, matFuel, { embed: 0.006 * S, radialSeg: 8, shadow: false, parent: animGroup });
  makeStrutBetween('lantern_sight_glass', [0, sightBotY, sightZ], [0, sightTopY, sightZ], 0.0105 * S, matGlass, { embed: 0.004 * S, radialSeg: 10, shadow: false, parent: animGroup });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.038 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('lantern_front_plaque', plaqueGeo, matCopper));
  plaqueMesh.position.set(0, L.footH + L.baseH * 0.46, L.rTank + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MK-IV AETHER', w * 0.5, h * 0.64, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('lantern_plaque_text', plaqueMesh, matPlaqueDecal, [0.076 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lantern_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sx * L.rLug, L.chamberTopY + L.domeH * 0.24, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const bailPivotY = L.chamberTopY + L.domeH * 0.24;
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, bailPivotY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] }
  }));

  const bailSpanH = L.bailApexY - bailPivotY;
  const bailPts = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const ang = Math.PI * (1 - t);
    bailPts.push([
      Math.cos(ang) * (L.rLug + 0.010 * S),
      Math.sin(ang) * bailSpanH,
      0
    ]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 24, 8);
  const bailMesh = markNamedPart(makeMesh('lantern_carry_bail', bailGeo, matIron));
  bailPivot.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.015 * S, -0.044 * S],
    [0.019 * S, -0.024 * S],
    [0.020 * S, 0],
    [0.019 * S, 0.024 * S],
    [0.015 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14, null, 35);
  const gripMesh = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matLeather));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, bailSpanH, 0);
  bailPivot.add(gripMesh);
  gripGeo.dispose();

  if (L.hasCogShield) {
    const rCogA = 0.052 * S;
    const rCogB = 0.036 * S;
    const cogAGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rCogA, rCogA * 0.74, 0.48), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const cogA = markNamedPart(makeMesh('lantern_cog_primary', cogAGeo, matBrass));
    cogA.position.set(L.rTank * 0.74, L.footH + L.baseH * 0.56, -L.rTank * 0.68);
    cogA.rotation.y = Math.PI * 0.25;
    animGroup.add(cogA);
    cogAGeo.dispose();

    const cogBGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, rCogB, rCogB * 0.72, 0.48), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const cogB = markNamedPart(makeMesh('lantern_cog_secondary', cogBGeo, matCopper));
    cogB.position.set(L.rTank * 0.40, L.footH + L.baseH * 0.76, -L.rTank * 0.88);
    cogB.rotation.y = Math.PI * 0.25;
    cogB.rotation.z = 0.35;
    animGroup.add(cogB);
    cogBGeo.dispose();

    const coilTubePts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const a = Math.PI * 0.92 + t * Math.PI * 0.42;
      coilTubePts.push([
        Math.cos(a) * (L.rCage + 0.020 * S),
        L.chamberBotY + L.chamberH * (0.14 + t * 0.72),
        Math.sin(a) * (L.rCage + 0.020 * S)
      ]);
    }
    const condenserGeo = makeTaperedTube(coilTubePts, 0.0075 * S, 20, 8);
    const condenserMesh = makeMesh('lantern_condenser_pipe', condenserGeo, matCopper);
    animGroup.add(condenserMesh);
    condenserGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.chamberBotY + L.chamberH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', bailPivot, [0, bailSpanH + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [manifoldX - 0.024 * S, manifoldY, -0.010 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
    type: 'capsule',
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