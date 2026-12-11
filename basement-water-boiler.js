// Asset: basement_water_boiler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Riveted enamel basement water boiler with hinged firebox door, pressure gauge, copper piping & valve wheel

export const meta = {
  id: 'basement_water_boiler',
  name: 'Basement Water Boiler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_firebox', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['basement', 'boiler', 'water_heater', 'industrial', 'utility', 'retro', 'plumbing', 'furnace'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside firebox chamber for pilot flame VFX or hidden cellar items',
    top_stack: 'Upper boiler shoulder shelf for small tools or oil cans',
    pipe_port_out: 'Copper hot-water manifold outlet for modular basement pipe runs',
    vfx_exhaust: 'Flue stack exhaust mouth for steam or warm draft VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_enamel',
      options: ['vintage_enamel', 'cast_iron_soot', 'copper_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.92,
      max: 1.48,
      step: 0.04
    },
    hasExpansionTank: {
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
      label: 'Vintage Enamel Boiler',
      values: { colorway: 'vintage_enamel', accentColor: '', tankHeight: 1.18, hasExpansionTank: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cellar Heater',
      values: { colorway: 'cast_iron_soot', accentColor: '', tankHeight: 0.92, hasExpansionTank: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Copper Boiler',
      values: { colorway: 'copper_heritage', accentColor: '', tankHeight: 1.48, hasExpansionTank: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Furnace',
      values: { colorway: 'cast_iron_soot', accentColor: '#FF9E2C', tankHeight: 1.24, hasExpansionTank: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Slim Boiler',
      values: { colorway: 'vintage_enamel', accentColor: '#00E5FF', tankHeight: 1.36, hasExpansionTank: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'basement_fuse_box',
    'cast_iron_radiator',
    'copper_pipe_manifold',
    'industrial_pressure_tank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_enamel', 'cast_iron_soot', 'copper_heritage'], 'vintage_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.92, 1.48, 1.18);
  const hasExpansionTank = options.hasExpansionTank !== undefined ? Boolean(options.hasExpansionTank) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasExpansionTank, openAmount, nightMode, scale: scaleVal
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
    vintage_enamel:  { tank: '#4A6B6E', iron: '#353C44', copper: '#B86B43', brass: '#D4A24C', valve: '#C93B4B', flue: '#6B7480', plinth: '#727982', flame: '#FF9E2C' },
    cast_iron_soot:  { tank: '#3B424B', iron: '#282D34', copper: '#9E6240', brass: '#C49546', valve: '#B8343E', flue: '#4E5661', plinth: '#5C636D', flame: '#FF7B29' },
    copper_heritage: { tank: '#9A5B3C', iron: '#383432', copper: '#C97B4B', brass: '#E2B454', valve: '#2F6FD6', flue: '#5E6670', plinth: '#7B7770', flame: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_enamel;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rTank = 0.34 * S;
  const plinthH = 0.062 * S;
  const plinthW = rTank * 2.38;
  const plinthD = rTank * 2.38;
  const footH = 0.072 * S;
  const tankBotY = plinthH + footH - 0.014 * S;
  const tankH = tankHeight * S;
  const tankTopY = tankBotY + tankH;
  const fireboxW = 0.30 * S;
  const fireboxH = 0.27 * S;
  const fireboxD = 0.16 * S;
  const fireboxY = tankBotY + 0.215 * S;
  const fireboxCenterZ = rTank - 0.032 * S;
  const fireboxFrontZ = fireboxCenterZ + fireboxD * 0.5;
  const rGauge = 0.078 * S;
  const gaugeY = tankBotY + tankH * 0.72;
  const plateY = tankBotY + tankH * 0.49;
  const rPipe = 0.024 * S;
  const pipeSideX = rTank + 0.125 * S;
  const valveY = tankBotY + tankH * 0.57;
  const rValve = 0.088 * S;
  const rFlue = 0.074 * S;
  const hoodBaseY = tankTopY + 0.052 * S;
  const rExpTank = 0.122 * S;
  const expTankH = 0.44 * S;
  const expTankX = -(rTank + rExpTank + 0.072 * S);
  const expTankY = tankBotY + tankH * 0.38;

  const L = strictLayout({
    S, rTank, plinthH, plinthW, plinthD, footH, tankBotY, tankH, tankTopY,
    fireboxW, fireboxH, fireboxD, fireboxY, fireboxCenterZ, fireboxFrontZ,
    rGauge, gaugeY, plateY, rPipe, pipeSideX, valveY, rValve, rFlue, hoodBaseY,
    rExpTank, expTankH, expTankX, expTankY, hasExpansionTank
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matPlinth = makeMat('mat_boiler_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matTank = makeMat('mat_boiler_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46,
    weathering: 'subtle', microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_boiler_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.56, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matFlue = makeMat('mat_boiler_flue', 'metal_hardware', {
    color: pal.flue, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matCopper = makeMat('mat_boiler_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_boiler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matValve = makeMat('mat_boiler_valve', 'secondary_trim', {
    color: pal.valve, roughness: 0.40, metalness: 0.14
  });
  const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_boiler_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_enamel;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_boiler_plinth) matByName.mat_boiler_plinth.color.set(p.plinth);
    if (matByName.mat_boiler_tank) matByName.mat_boiler_tank.color.set(p.tank);
    if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
    if (matByName.mat_boiler_flue) matByName.mat_boiler_flue.color.set(p.flue);
    if (matByName.mat_boiler_copper) matByName.mat_boiler_copper.color.set(p.copper);
    if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
    if (matByName.mat_boiler_valve) matByName.mat_boiler_valve.color.set(p.valve);
    if (matByName.mat_boiler_flame) {
      matByName.mat_boiler_flame.color.set(fHex);
      setDayEmissive(matByName.mat_boiler_flame, fHex, 0.38);
      setNightEmissive(matByName.mat_boiler_flame, fHex, 1.65);
    }
  });

  // 1. Concrete Basement Plinth & 4 Cast-Iron Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('boiler_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, 2.5, 0.82));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`boiler_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * L.rTank * 0.74, L.plinthH + L.footH * 0.5 - 0.008 * S, Math.sin(ang) * L.rTank * 0.74);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Primary Vertical Riveted Boiler Tank & Circumferential Bands
  const tankProfile = [
    [0, 0],
    [L.rTank * 0.96, 0],
    [L.rTank * 1.02, 0.036 * S],
    [L.rTank * 1.00, 0.068 * S],
    [L.rTank * 1.00, L.tankH - 0.165 * S],
    [L.rTank * 0.96, L.tankH - 0.105 * S],
    [L.rTank * 0.80, L.tankH - 0.046 * S],
    [L.rTank * 0.52, L.tankH - 0.014 * S],
    [0, L.tankH]
  ];
  const tankGeo = makeLatheProfile(tankProfile, 28, null, 38);
  const tankMesh = markNamedPart(makeMesh('boiler_tank', tankGeo, matTank));
  tankMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTank - 0.008 * S, -0.018 * S],
    [L.rTank + 0.013 * S, -0.014 * S],
    [L.rTank + 0.014 * S, 0.014 * S],
    [L.rTank - 0.008 * S, 0.018 * S]
  ], 28, null, 35));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 7, 5);
  const bandFracs = [0.16, 0.59, 0.83];
  for (let b = 0; b < bandFracs.length; b++) {
    const by = L.tankBotY + L.tankH * bandFracs[b];
    const band = makeMesh(`boiler_band_${b + 1}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (let r = 0; r < 10; r++) {
      const a = (r / 10) * Math.PI * 2 + 0.18;
      if (b === 0 && Math.abs(Math.sin(a)) < 0.42 && Math.cos(a) > 0.5) continue;
      const riv = makeMesh(`boiler_rivet_${b + 1}_${r + 1}`, rivetGeo, matBrass, false);
      riv.position.set(Math.sin(a) * (L.rTank + 0.014 * S), by, Math.cos(a) * (L.rTank + 0.014 * S));
      animGroup.add(riv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // 3. Recessed Firebox Alcove, Burner Ring & Pilot Flame Core
  const fireboxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.fireboxW, L.fireboxH, L.fireboxD, 0.032 * S, 0.11 * S, 0.012 * S, { upAxis: '+z' }
  ));
  const fireboxMesh = markNamedPart(makeMesh('firebox_alcove', fireboxGeo, matIron));
  fireboxMesh.position.set(0, L.fireboxY, L.fireboxCenterZ);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const burnerRing = makeMesh('burner_ring', new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16), matCopper);
  burnerRing.rotation.x = Math.PI * 0.5;
  burnerRing.position.set(0, L.fireboxY - 0.058 * S, L.fireboxFrontZ - 0.056 * S);
  animGroup.add(burnerRing);

  const flameOuterGeo = makeSmoothBlob(0.042 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 1.45, scaleZ: 0.92, seed: 19
  });
  const flameMesh = markNamedPart(makeMesh('pilot_flame_core', flameOuterGeo, matFlame, false));
  flameMesh.position.set(0, L.fireboxY - 0.012 * S, L.fireboxFrontZ - 0.056 * S);
  animGroup.add(flameMesh);
  flameOuterGeo.dispose();

  const flameTip = makeMesh('pilot_flame_tip', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matFlame, false);
  flameTip.position.set(0, L.fireboxY + 0.038 * S, L.fireboxFrontZ - 0.056 * S);
  flameTip.scale.set(0.75, 1.4, 0.75);
  animGroup.add(flameTip);

  // 4. Hinged Cast-Iron Firebox Door (Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.fireboxW * 0.5 + 0.008 * S, L.fireboxY, L.fireboxFrontZ + 0.010 * S
  ], {
    role: 'firebox_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.72, 0] });

  const doorPanelW = L.fireboxW - 0.012 * S;
  const doorPanelH = L.fireboxH - 0.012 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, doorPanelH, 0.028 * S, 0.010 * S, 2, 2.4));
  const doorMesh = markNamedPart(makeMesh('firebox_door_panel', doorGeo, matIron));
  doorMesh.position.set(doorPanelW * 0.5, 0, 0.014 * S);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.042 * S, 8);
  for (const [hkIdx, hy] of [-doorPanelH * 0.30, doorPanelH * 0.30].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hkIdx + 1}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const sightBezel = makeMesh('door_sight_bezel', new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16), matBrass);
  sightBezel.position.set(doorPanelW * 0.5, 0.012 * S, 0.028 * S);
  doorOffset.add(sightBezel);

  const sightGlow = makeMesh('door_sight_glow', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.008 * S, 14), matFlame, false);
  sightGlow.rotation.x = Math.PI * 0.5;
  sightGlow.position.set(doorPanelW * 0.5, 0.012 * S, 0.024 * S);
  doorOffset.add(sightGlow);

  const sightGlass = makeMesh('door_sight_glass', new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.008 * S, 14), matGlass, false);
  sightGlass.rotation.x = Math.PI * 0.5;
  sightGlass.position.set(doorPanelW * 0.5, 0.012 * S, 0.032 * S);
  doorOffset.add(sightGlass);

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.038 * S], [0.016 * S, 0.038 * S], [0.024 * S, -0.022 * S], [-0.014 * S, -0.028 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchMesh = makeMesh('door_latch_handle', latchGeo, matBrass);
  latchMesh.position.set(doorPanelW - 0.028 * S, 0, 0.036 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  // 5. Pressure Gauge Assembly & Circular Dial Decal (Upper Front +Z)
  const gaugeStem = makeStrutBetween(
    'gauge_brass_stem',
    [0, L.gaugeY, L.rTank - 0.022 * S],
    [0, L.gaugeY, L.rTank + 0.068 * S],
    [0.016 * S, 0.014 * S],
    matBrass,
    { radialSeg: 10, parent: animGroup }
  );
  markNamedPart(gaugeStem);

  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rGauge * 0.88, -0.022 * S],
    [L.rGauge, -0.012 * S],
    [L.rGauge, 0.018 * S],
    [L.rGauge * 0.90, 0.024 * S],
    [0, 0.024 * S]
  ], 22, null, 35));
  const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_housing', gaugeGeo, matBrass));
  gaugeMesh.rotation.x = Math.PI * 0.5;
  gaugeMesh.position.set(0, L.gaugeY, L.rTank + 0.072 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_boiler_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#38322B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.48);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6A23C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.48, Math.PI * 1.88);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.88, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2B2622';
    ctx2d.lineWidth = 4;
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2B2622';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.56, rad * 1.1);

    const nAng = Math.PI * 1.62;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(nAng) * rad * 0.18, cy - Math.sin(nAng) * rad * 0.18);
    ctx2d.lineTo(cx + Math.cos(nAng) * rad * 0.68, cy + Math.sin(nAng) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#38322B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.64, L.rGauge * 1.64], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gaugeLens = makeMesh('pressure_gauge_lens', new THREE.SphereGeometry(L.rGauge * 0.86, 16, 10), matGlass, false);
  gaugeLens.scale.set(1, 1, 0.24);
  gaugeLens.position.set(0, L.gaugeY, L.rTank + 0.098 * S);
  animGroup.add(gaugeLens);

  // 6. Riveted Brass Manufacturer Nameplate (Mid Front +Z)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.082 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const plateMesh = markNamedPart(makeMesh('boiler_nameplate', plateGeo, matBrass));
  plateMesh.position.set(0, L.plateY, L.rTank + 0.004 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_boiler_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D184';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYDRO-THERM 4B', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#C9B38C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX 80 PSI • 1964', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('boiler_nameplate_decal', plateMesh, matPlateDecal, [0.165 * S, 0.066 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Copper Supply Manifold, Drain Cock & Articulated Shutoff Valve (+X)
  const supplyPts = [
    [L.rTank * 0.44, L.tankTopY - 0.045 * S, 0.04 * S],
    [L.rTank * 0.44, L.tankTopY + 0.115 * S, 0.04 * S],
    [L.pipeSideX, L.tankTopY + 0.115 * S, 0.04 * S],
    [L.pipeSideX, L.valveY, 0.04 * S],
    [L.pipeSideX, L.tankBotY + 0.08 * S, 0.04 * S],
    [L.pipeSideX, L.tankBotY + 0.08 * S, -L.rTank * 0.82]
  ];
  const supplyGeo = makeTaperedTube(supplyPts, L.rPipe, { tubularSeg: 26, radialSeg: 10, capEnds: true });
  const supplyMesh = markNamedPart(makeMesh('copper_supply_pipe', supplyGeo, matCopper));
  animGroup.add(supplyMesh);
  supplyGeo.dispose();

  const unionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rPipe * 1.52, -0.022 * S], [L.rPipe * 1.58, 0], [L.rPipe * 1.52, 0.022 * S], [0, 0.022 * S]
  ], 6, null, 25));
  const topUnion = makeMesh('supply_top_union', unionGeo, matBrass);
  topUnion.position.set(L.rTank * 0.44, L.tankTopY + 0.015 * S, 0.04 * S);
  animGroup.add(topUnion);

  const valveBody = makeMesh('valve_brass_body', unionGeo, matBrass);
  valveBody.position.set(L.pipeSideX, L.valveY, 0.04 * S);
  animGroup.add(valveBody);
  unionGeo.dispose();

  makeStrutBetween(
    'pipe_clamp_brace',
    [L.rTank - 0.015 * S, L.tankBotY + L.tankH * 0.34, 0.04 * S],
    [L.pipeSideX + 0.005 * S, L.tankBotY + L.tankH * 0.34, 0.04 * S],
    0.013 * S, matIron, { radialSeg: 8, parent: animGroup }
  );

  makeStrutBetween(
    'valve_stem_shaft',
    [L.pipeSideX, L.valveY, 0.04 * S],
    [L.pipeSideX, L.valveY, 0.04 * S + 0.068 * S],
    0.012 * S, matBrass, { radialSeg: 8, parent: animGroup }
  );

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [
    L.pipeSideX, L.valveY, 0.04 * S + 0.068 * S
  ], {
    role: 'shutoff_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_spin_offset', { rot: [0, 0, openAmount * Math.PI * 1.5] });

  const wheelRim = markNamedPart(makeMesh('valve_handwheel_rim', new THREE.TorusGeometry(L.rValve, 0.015 * S, 8, 18), matValve));
  valveOffset.add(wheelRim);

  const spokeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.rValve * 1.92, 7);
  for (let sp = 0; sp < 2; sp++) {
    const spoke = makeMesh(`valve_spoke_${sp + 1}`, spokeGeo, matValve);
    spoke.rotation.z = sp * (Math.PI * 0.5) + Math.PI * 0.25;
    valveOffset.add(spoke);
  }
  spokeGeo.dispose();

  const valveNut = makeMesh('valve_center_nut', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 6), matBrass);
  valveNut.rotation.x = Math.PI * 0.5;
  valveOffset.add(valveNut);

  // Brass Drain Bib Cock (Lower Front-Right)
  const drainPts = [
    [-L.rTank * 0.52, L.tankBotY + 0.11 * S, L.rTank * 0.68],
    [-L.rTank * 0.66, L.tankBotY + 0.11 * S, L.rTank * 0.90],
    [-L.rTank * 0.68, L.tankBotY + 0.06 * S, L.rTank * 0.94]
  ];
  const drainGeo = makeTaperedTube(drainPts, 0.015 * S, { tubularSeg: 12, radialSeg: 8, capEnds: true });
  const drainMesh = markNamedPart(makeMesh('boiler_drain_cock', drainGeo, matBrass));
  animGroup.add(drainMesh);
  drainGeo.dispose();

  // 8. Top Flue Draft Diverter Hood & Exhaust Chimney
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.012 * S],
    [L.rTank * 0.44, 0],
    [L.rTank * 0.47, 0.016 * S],
    [L.rFlue * 1.25, 0.105 * S],
    [L.rFlue * 1.08, 0.135 * S],
    [0, 0.135 * S]
  ], 22, null, 35));
  const hoodMesh = markNamedPart(makeMesh('flue_draft_hood', hoodGeo, matFlue));
  hoodMesh.position.set(0, L.hoodBaseY, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  for (let st = 0; st < 3; st++) {
    const a = (st / 3) * Math.PI * 2 + Math.PI / 6;
    makeStrutBetween(
      `flue_standoff_${st + 1}`,
      [Math.sin(a) * L.rTank * 0.36, L.tankTopY - 0.020 * S, Math.cos(a) * L.rTank * 0.36],
      [Math.sin(a) * L.rTank * 0.40, L.hoodBaseY + 0.018 * S, Math.cos(a) * L.rTank * 0.40],
      0.011 * S, matIron, { radialSeg: 6, parent: animGroup }
    );
  }

  const fluePts = [
    [0, L.hoodBaseY + 0.115 * S, 0],
    [0, L.hoodBaseY + 0.34 * S, 0],
    [0, L.hoodBaseY + 0.41 * S, -0.07 * S],
    [0, L.hoodBaseY + 0.41 * S, -L.rTank * 1.05]
  ];
  const flueGeo = makeTaperedTube(fluePts, L.rFlue, { tubularSeg: 20, radialSeg: 14, capEnds: true });
  const flueMesh = markNamedPart(makeMesh('flue_exhaust_pipe', flueGeo, matFlue));
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const flueCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFlue - 0.004 * S, -0.016 * S], [L.rFlue + 0.012 * S, -0.012 * S],
    [L.rFlue + 0.012 * S, 0.012 * S], [L.rFlue - 0.004 * S, 0.016 * S]
  ], 16, null, 35));
  const flueCollar1 = makeMesh('flue_collar_lower', flueCollarGeo, matIron);
  flueCollar1.position.set(0, L.hoodBaseY + 0.24 * S, 0);
  animGroup.add(flueCollar1);

  const flueCollar2 = makeMesh('flue_collar_end', flueCollarGeo, matIron);
  flueCollar2.rotation.x = Math.PI * 0.5;
  flueCollar2.position.set(0, L.hoodBaseY + 0.41 * S, -L.rTank * 1.00);
  animGroup.add(flueCollar2);
  flueCollarGeo.dispose();

  // 9. Rear Cold-Water Inlet & Cleanout Hatch (-Z Back-3/4 Polish)
  const coldPts = [
    [-L.rTank * 0.38, L.tankTopY - 0.04 * S, -L.rTank * 0.34],
    [-L.rTank * 0.38, L.tankTopY + 0.095 * S, -L.rTank * 0.34],
    [-L.rTank * 0.38, L.tankTopY + 0.095 * S, -L.rTank * 1.06],
    [-L.rTank * 0.38, L.tankBotY + 0.14 * S, -L.rTank * 1.06]
  ];
  const coldGeo = makeTaperedTube(coldPts, L.rPipe * 0.92, { tubularSeg: 18, radialSeg: 10, capEnds: true });
  const coldMesh = markNamedPart(makeMesh('copper_cold_inlet', coldGeo, matCopper));
  animGroup.add(coldMesh);
  coldGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.17 * S, 0.026 * S, 0.009 * S, 2, 2.5));
  const rearHatch = markNamedPart(makeMesh('rear_cleanout_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.tankBotY + L.tankH * 0.34, -L.rTank - 0.002 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`rear_hatch_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass, false);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * 0.082 * S, L.tankBotY + L.tankH * 0.34 + sy * 0.058 * S, -L.rTank - 0.016 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 10. Optional Side Auxiliary Expansion Tank (-X Hero Asymmetry Structure Knob)
  let expTankMesh = null;
  if (L.hasExpansionTank) {
    const expGeo = makeLatheProfile([
      [0, 0],
      [L.rExpTank * 0.72, 0.016 * S],
      [L.rExpTank, 0.058 * S],
      [L.rExpTank, L.expTankH - 0.058 * S],
      [L.rExpTank * 0.72, L.expTankH - 0.016 * S],
      [0, L.expTankH]
    ], 20, null, 38);
    expTankMesh = markNamedPart(makeMesh('expansion_tank', expGeo, matTank));
    expTankMesh.position.set(L.expTankX, L.expTankY, -0.02 * S);
    animGroup.add(expTankMesh);
    expGeo.dispose();

    const expBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rExpTank - 0.004 * S, -0.014 * S], [L.rExpTank + 0.010 * S, -0.011 * S],
      [L.rExpTank + 0.010 * S, 0.011 * S], [L.rExpTank - 0.004 * S, 0.014 * S]
    ], 20, null, 35));
    for (const [ebIdx, frac] of [0.24, 0.76].entries()) {
      const eby = L.expTankY + L.expTankH * frac;
      const eb = makeMesh(`expansion_band_${ebIdx + 1}`, expBandGeo, matIron);
      eb.position.set(L.expTankX, eby, -0.02 * S);
      animGroup.add(eb);

      makeStrutBetween(
        `expansion_bracket_${ebIdx + 1}`,
        [-L.rTank + 0.018 * S, eby, -0.02 * S],
        [L.expTankX + L.rExpTank - 0.012 * S, eby, -0.02 * S],
        0.016 * S, matIron, { radialSeg: 8, parent: animGroup }
      );
    }
    expBandGeo.dispose();

    const expPipePts = [
      [L.expTankX, L.expTankY + L.expTankH - 0.012 * S, -0.02 * S],
      [L.expTankX, L.expTankY + L.expTankH + 0.085 * S, -0.02 * S],
      [-L.rTank + 0.025 * S, L.expTankY + L.expTankH + 0.085 * S, -0.02 * S]
    ];
    const expPipeGeo = makeTaperedTube(expPipePts, L.rPipe * 0.78, { tubularSeg: 14, radialSeg: 8, capEnds: true });
    const expPipe = makeMesh('expansion_feeder_pipe', expPipeGeo, matCopper);
    animGroup.add(expPipe);
    expPipeGeo.dispose();

    const bleedCap = makeMesh('expansion_bleed_cap', new THREE.CylinderGeometry(0.016 * S, 0.020 * S, 0.032 * S, 6), matBrass);
    bleedCap.position.set(L.expTankX, L.expTankY + L.expTankH + 0.012 * S, -0.02 * S);
    animGroup.add(bleedCap);
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.fireboxY - 0.01 * S, L.fireboxFrontZ - 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.rTank * 0.42, L.tankTopY - 0.01 * S, L.rTank * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_out', animGroup, [L.pipeSideX, L.tankBotY + 0.08 * S, -L.rTank * 0.82], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_exhaust', animGroup, [0, L.hoodBaseY + 0.41 * S, -L.rTank * 1.06], [0, Math.PI, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, tankMesh, fireboxMesh], {
    name: 'col_boiler_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodMesh, flueMesh], {
    name: 'col_boiler_flue',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (expTankMesh) {
    addAutoCollider(expTankMesh, {
      name: 'col_expansion_tank',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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