// Asset: diving_bell_brass | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Brass bathysphere diving bell with riveted portholes, valve wheel, ballast gear, and optional thruster pod.

export const meta = {
  id: 'diving_bell_brass',
  name: 'Brass Diving Bell',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'submersible_chamber', 'customizable_colorway'],
  sceneTags: ['diving_bell', 'brass', 'steampunk', 'submersible', 'bathysphere', 'underwater', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left umbilical flange port for air-supply or steam pipes',
    port_b: 'Right umbilical flange port for pressure-exhaust pipes',
    top_hoist: 'Top forged crane shackle eyelet for gantry winch cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautilus_brass',
      options: ['nautilus_brass', 'verdigris_copper', 'abyssal_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.95,
      max: 2.85,
      step: 0.05
    },
    portholeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasThrusterPod: {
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
      label: 'Nautilus Brass Bell',
      values: { colorway: 'nautilus_brass', accentColor: '', bellHeight: 2.35, portholeCount: 4, hasThrusterPod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Abyssal Bell',
      values: { colorway: 'abyssal_iron', accentColor: '', bellHeight: 1.95, portholeCount: 3, hasThrusterPod: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Verdigris Bathysphere',
      values: { colorway: 'verdigris_copper', accentColor: '', bellHeight: 2.80, portholeCount: 6, hasThrusterPod: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Deep-Sea Night Dive',
      values: { colorway: 'nautilus_brass', accentColor: '#00E5FF', bellHeight: 2.40, portholeCount: 4, hasThrusterPod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Five-Port Exploration Bell',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', bellHeight: 2.55, portholeCount: 5, hasThrusterPod: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'steampunk_gantry_winch',
    'brass_pressure_manifold',
    'deep_sea_diving_helmet',
    'clockwork_sonar_buoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautilus_brass', 'verdigris_copper', 'abyssal_iron'], 'nautilus_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellHeight = clamp(options.bellHeight, 1.95, 2.85, 2.35);
  const portholeCount = clampInt(options.portholeCount, 3, 6, 4);
  const hasThrusterPod = options.hasThrusterPod !== undefined ? Boolean(options.hasThrusterPod) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, bellHeight, portholeCount, hasThrusterPod, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    nautilus_brass:   { brass: '#D4A24C', copper: '#B86B3B', iron: '#383E48', rubber: '#262A30', glass: '#8FD3F4', glow: '#FF9E2C' },
    verdigris_copper: { brass: '#4F9E8F', copper: '#C77A4A', iron: '#333C42', rubber: '#252B2E', glass: '#9CE4F2', glow: '#00E5FF' },
    abyssal_iron:     { brass: '#8D99A6', copper: '#C89B4B', iron: '#2A3038', rubber: '#1F2329', glass: '#7FC4E8', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.nautilus_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = bellHeight * S;
  const footH = 0.14 * S;
  const rSkirt = 0.84 * S;
  const rHull = 0.72 * S;
  const rNeck = 0.34 * S;
  const hullBotY = footH;
  const hullMidY = footH + H * 0.36;
  const hullShoulderY = footH + H * 0.56;
  const domeTopY = footH + H * 0.78;
  const crownTopY = H;
  const rPorthole = 0.19 * S;
  const rGear = 0.23 * S;
  const rRotor = 0.25 * S;
  const rValve = 0.24 * S;
  const rGauge = 0.115 * S;

  const L = strictLayout({
    S, H, footH, rSkirt, rHull, rNeck,
    hullBotY, hullMidY, hullShoulderY, domeTopY, crownTopY,
    rPorthole, rGear, rRotor, rValve, rGauge,
    portholeCount, hasThrusterPod: hasThrusterPod ? 1 : 0
  });

  const matBrass = makeMat('mat_bell_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matCopper = makeMat('mat_bell_copper', 'secondary_trim', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matGear = makeMat('mat_bell_gear', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matRotor = makeMat('mat_bell_rotor', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_z'
  });
  const matValve = makeMat('mat_bell_valve', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_bell_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCabinDark = makeMat('mat_bell_cabin_dark', 'secondary_trim', {
    color: '#1A2028', roughness: 0.58, metalness: 0.22
  });
  const matGlass = makeMat('mat_bell_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_bell_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2218';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = -Math.PI * 0.75 + (i / 11) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 9 ? '#C93B4B' : '#2A2218';
      ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A2218';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.55);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#383E48';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_bell_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2115';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NAUTILUS IV', w * 0.5, h * 0.50, w - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MAX DEPTH 400M', w * 0.5, h * 0.79, w - 64);
  }, { width: 512, height: 192, roughness: 0.32, metalness: 0.42 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautilus_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_copper) matByName.mat_bell_copper.color.set(p.copper);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_gear) matByName.mat_bell_gear.color.set(p.brass);
    if (matByName.mat_bell_rotor) matByName.mat_bell_rotor.color.set(p.copper);
    if (matByName.mat_bell_valve) matByName.mat_bell_valve.color.set(p.copper);
    if (matByName.mat_bell_rubber) matByName.mat_bell_rubber.color.set(p.rubber);
    if (matByName.mat_bell_glass) matByName.mat_bell_glass.color.set(p.glass);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bell_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_bell_glow, gHex, 1.55);
    }
    if (matByName.mat_bell_gauge) {
      setDayEmissive(matByName.mat_bell_gauge, gHex, 0.14);
      setNightEmissive(matByName.mat_bell_gauge, gHex, 1.05);
    }
  });

  // 1. Primary Ballast Skirt & Heavy Rubberized Landing Pads
  const ballastGeo = makeLatheProfile([
    [0, 0.04 * S],
    [L.rSkirt * 0.86, 0.04 * S],
    [L.rSkirt, 0.08 * S],
    [L.rSkirt, L.footH + 0.05 * S],
    [L.rSkirt * 0.94, L.footH + 0.11 * S],
    [L.rHull * 0.96, L.footH + 0.14 * S],
    [0, L.footH + 0.14 * S]
  ], 24);
  const ballastMesh = markNamedPart(makeMesh('bell_ballast_skirt', ballastGeo, matIron));
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rSkirt + 0.015 * S, 0.042 * S, 10, 24);
  bumperGeo.rotateX(Math.PI * 0.5);
  const bumperMesh = markNamedPart(makeMesh('bell_rubber_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.footH * 0.72, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const padGeo = makeRoundedBox(0.28 * S, 0.075 * S, 0.22 * S, 0.018 * S, 2, 2.5);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.25 + i * Math.PI * 0.5;
    const pad = makeMesh(`bell_landing_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(Math.sin(a) * (L.rSkirt * 0.76), 0.0375 * S, Math.cos(a) * (L.rSkirt * 0.76));
    pad.rotation.y = a;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Primary Riveted Brass Diving Bell Pressure Hull
  const hullGeo = makeLatheProfile([
    [0, L.hullBotY + 0.06 * S],
    [L.rHull * 1.03, L.hullBotY + 0.06 * S],
    [L.rHull * 1.02, L.hullBotY + 0.16 * S],
    [L.rHull, L.hullMidY - 0.14 * S],
    [L.rHull * 1.01, L.hullMidY + 0.14 * S],
    [L.rHull * 0.97, L.hullShoulderY],
    [L.rHull * 0.84, L.hullShoulderY + (L.domeTopY - L.hullShoulderY) * 0.42],
    [L.rHull * 0.62, L.hullShoulderY + (L.domeTopY - L.hullShoulderY) * 0.76],
    [L.rNeck * 1.08, L.domeTopY - 0.02 * S],
    [L.rNeck * 0.96, L.domeTopY + 0.04 * S],
    [0, L.domeTopY + 0.04 * S]
  ], 24);
  const hullMesh = markNamedPart(makeMesh('bell_brass_hull', hullGeo, matBrass));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Copper Reinforcement Belts (stepped radially >= 0.018 * S)
  const lowerBeltGeo = makeLatheProfile([
    [L.rHull * 0.98, L.hullBotY + 0.14 * S],
    [L.rHull + 0.042 * S, L.hullBotY + 0.155 * S],
    [L.rHull + 0.042 * S, L.hullBotY + 0.245 * S],
    [L.rHull * 0.98, L.hullBotY + 0.26 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bell_lower_belt', lowerBeltGeo, matCopper)));
  lowerBeltGeo.dispose();

  const upperBeltGeo = makeLatheProfile([
    [L.rHull * 0.95, L.hullShoulderY - 0.04 * S],
    [L.rHull + 0.036 * S, L.hullShoulderY - 0.02 * S],
    [L.rHull + 0.036 * S, L.hullShoulderY + 0.06 * S],
    [L.rHull * 0.92, L.hullShoulderY + 0.08 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('bell_upper_belt', upperBeltGeo, matCopper)));
  upperBeltGeo.dispose();

  // Chunky 1.5x Rivet Rings along Belts
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 6, 5);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rLow = makeMesh(`bell_rivet_low_${i + 1}`, rivetGeo, matBrass);
    rLow.position.set(Math.sin(a) * (L.rHull + 0.042 * S), L.hullBotY + 0.20 * S, Math.cos(a) * (L.rHull + 0.042 * S));
    animGroup.add(rLow);
    const rHigh = makeMesh(`bell_rivet_high_${i + 1}`, rivetGeo, matBrass);
    rHigh.position.set(Math.sin(a) * (L.rHull + 0.036 * S), L.hullShoulderY + 0.02 * S, Math.cos(a) * (L.rHull + 0.036 * S));
    animGroup.add(rHigh);
  }

  // 4 Forged-Iron Vertical Exo-Cage Ribs (at 45, 135, 225, 315 deg)
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.25 + i * Math.PI * 0.5;
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const ribPts = [
      [sx * (L.rSkirt * 0.94), L.footH + 0.06 * S, sz * (L.rSkirt * 0.94)],
      [sx * (L.rHull + 0.055 * S), L.hullMidY, sz * (L.rHull + 0.055 * S)],
      [sx * (L.rHull + 0.048 * S), L.hullShoulderY + 0.04 * S, sz * (L.rHull + 0.048 * S)],
      [sx * (L.rHull * 0.72), L.hullShoulderY + (L.domeTopY - L.hullShoulderY) * 0.65, sz * (L.rHull * 0.72)],
      [sx * (L.rNeck * 0.98), L.domeTopY + 0.01 * S, sz * (L.rNeck * 0.98)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.036 * S, 0.032 * S, 0.030 * S, 0.028 * S, 0.026 * S], 12, 8, { profile: 'rect', capEnds: true });
    animGroup.add(makeMesh(`bell_exo_rib_${i + 1}`, ribGeo, matIron));
    ribGeo.dispose();
  }

  // 3. Radial Riveted Portholes (portholeCount: 3..6, index 0 is +Z Hero Viewport)
  const portBezelGeo = makeLatheProfile([
    [0, -0.05 * S],
    [L.rPorthole * 1.18, -0.05 * S],
    [L.rPorthole * 1.18, 0.035 * S],
    [L.rPorthole * 1.02, 0.055 * S],
    [L.rPorthole * 0.98, 0.095 * S],
    [L.rPorthole * 0.80, 0.095 * S],
    [L.rPorthole * 0.78, 0.035 * S],
    [0, 0.035 * S]
  ], 18);
  portBezelGeo.rotateX(Math.PI * 0.5);

  const portBackGeo = new THREE.CylinderGeometry(L.rPorthole * 0.76, L.rPorthole * 0.76, 0.02 * S, 14);
  portBackGeo.rotateX(Math.PI * 0.5);

  const portCoreGeo = new THREE.SphereGeometry(L.rPorthole * 0.44, 10, 8);
  portCoreGeo.scale(1, 1, 0.35);

  const portLensGeo = new THREE.SphereGeometry(L.rPorthole * 0.78, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  portLensGeo.rotateX(Math.PI * 0.5);

  const barHGeo = makeTaperedTube(
    [[-L.rPorthole * 0.88, 0, 0.085 * S], [0, 0, 0.145 * S], [L.rPorthole * 0.88, 0, 0.085 * S]],
    0.011 * S, 8, 6, { capEnds: true }
  );
  const barVGeo = makeTaperedTube(
    [[0, -L.rPorthole * 0.88, 0.095 * S], [0, 0, 0.158 * S], [0, L.rPorthole * 0.88, 0.095 * S]],
    0.011 * S, 8, 6, { capEnds: true }
  );

  for (let p = 0; p < portholeCount; p++) {
    const ang = (p / portholeCount) * Math.PI * 2;
    const isHero = p === 0;
    const portScale = isHero ? 1.14 : 0.94;
    const portGrp = K.makeGroup(`bell_porthole_${p + 1}`);
    portGrp.position.set(Math.sin(ang) * (L.rHull - 0.01 * S), L.hullMidY, Math.cos(ang) * (L.rHull - 0.01 * S));
    portGrp.rotation.y = ang;
    portGrp.scale.setScalar(portScale);

    portGrp.add(makeMesh(`bell_port_bezel_${p + 1}`, portBezelGeo, matCopper));
    const backDisc = makeMesh(`bell_port_back_${p + 1}`, portBackGeo, matCabinDark);
    backDisc.position.set(0, 0, 0.036 * S);
    portGrp.add(backDisc);

    const glowCore = makeMesh(`bell_port_glow_${p + 1}`, portCoreGeo, matGlow, false);
    glowCore.position.set(0, 0, 0.048 * S);
    portGrp.add(glowCore);

    const lens = makeMesh(`bell_port_lens_${p + 1}`, portLensGeo, matGlass, false);
    lens.position.set(0, 0, 0.052 * S);
    portGrp.add(lens);

    portGrp.add(makeMesh(`bell_port_bar_h_${p + 1}`, barHGeo, matIron));
    portGrp.add(makeMesh(`bell_port_bar_v_${p + 1}`, barVGeo, matIron));

    for (let b = 0; b < 6; b++) {
      const ba = (b / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = makeMesh(`bell_port_bolt_${p + 1}_${b + 1}`, rivetGeo, matBrass);
      bolt.position.set(Math.cos(ba) * L.rPorthole * 1.07, Math.sin(ba) * L.rPorthole * 1.07, 0.042 * S);
      portGrp.add(bolt);
    }

    animGroup.add(portGrp);
  }
  portBezelGeo.dispose(); portBackGeo.dispose(); portCoreGeo.dispose(); portLensGeo.dispose();
  barHGeo.dispose(); barVGeo.dispose();

  // 4. Front Brass Nameplate Frame & Engraved Plaque Decal
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.048 * S, 0.010 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('bell_nameplate_frame', plaqueFrameGeo, matCopper));
  plaqueFrame.position.set(0, L.hullShoulderY + 0.08 * S, L.rHull * 0.96);
  plaqueFrame.rotation.x = -0.22;
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('bell_nameplate_decal', plaqueFrame, matPlaque, [0.40 * S, 0.135 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Top Hatch Crown Turret, Forged Lifting Lugs, Hoist Shackle & Rotating Valve Wheel
  const crownGeo = makeLatheProfile([
    [0, L.domeTopY - 0.04 * S],
    [L.rNeck * 1.12, L.domeTopY - 0.04 * S],
    [L.rNeck * 1.12, L.domeTopY + 0.06 * S],
    [L.rNeck * 0.92, L.domeTopY + 0.09 * S],
    [L.rNeck * 0.92, L.domeTopY + 0.16 * S],
    [L.rNeck * 0.72, L.domeTopY + 0.18 * S],
    [0, L.domeTopY + 0.18 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('bell_hatch_crown', crownGeo, matIron)));
  crownGeo.dispose();

  const lugPts = [
    [-0.08 * S, -0.02 * S], [0.08 * S, -0.02 * S],
    [0.06 * S, 0.16 * S], [0.0, 0.21 * S], [-0.06 * S, 0.16 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.045 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`bell_hoist_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sgn * (L.rNeck * 0.74), L.domeTopY + 0.10 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.115 * S, 0.024 * S, 8, 16);
  const shackle = markNamedPart(makeMesh('bell_hoist_shackle', shackleGeo, matBrass));
  shackle.position.set(0, L.crownTopY - 0.10 * S, 0);
  animGroup.add(shackle);
  shackleGeo.dispose();

  // Connecting crossbar between lugs and shackle
  makeStrutBetween('bell_hoist_pin', [-L.rNeck * 0.80, L.domeTopY + 0.24 * S, 0], [L.rNeck * 0.80, L.domeTopY + 0.24 * S, 0], 0.024 * S, matCopper, { parent: animGroup });

  // Rotating Top Hatch Valve Wheel (rotor_pivot, centered at [0,0,0], radial_y AO)
  const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.domeTopY + 0.20 * S, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, 18);
  valveRimGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(makeMesh('bell_valve_rim', valveRimGeo, matValve));
  valveRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  const sp1 = makeMesh('bell_valve_spoke_1', spokeGeo, matValve);
  const sp2 = makeMesh('bell_valve_spoke_2', spokeGeo, matValve);
  sp2.rotation.y = Math.PI * 0.5;
  valvePivot.add(sp1, sp2);
  spokeGeo.dispose();

  const valveHubGeo = makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.04 * S], [0, 0.04 * S]], 12);
  valvePivot.add(makeMesh('bell_valve_hub', valveHubGeo, matIron));
  valveHubGeo.dispose();

  // 6. Left (+X) & Right (-X) Umbilical Pipe Flange Ports (port_a, port_b)
  const flangeGeo = makeLatheProfile([
    [0, -0.04 * S],
    [0.10 * S, -0.04 * S],
    [0.10 * S, 0.09 * S],
    [0.145 * S, 0.09 * S],
    [0.145 * S, 0.135 * S],
    [0.08 * S, 0.135 * S],
    [0.08 * S, 0.11 * S],
    [0, 0.11 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`bell_umbilical_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rHull * 0.94), L.hullShoulderY - 0.06 * S, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 7. Hero Asymmetry: Left (+X) High-Pressure Oxygen Tank + Curved Copper Hose + Circular Pressure Gauge
  const oxyTankX = L.rHull + 0.11 * S;
  const oxyTankZ = 0.24 * S;
  const oxyTankGeo = makeLatheProfile([
    [0, 0],
    [0.09 * S, 0.02 * S],
    [0.105 * S, 0.08 * S],
    [0.105 * S, 0.52 * S],
    [0.085 * S, 0.59 * S],
    [0.042 * S, 0.62 * S],
    [0.042 * S, 0.68 * S],
    [0, 0.68 * S]
  ], 14);
  const oxyTank = markNamedPart(makeMesh('bell_oxygen_tank', oxyTankGeo, matCopper));
  oxyTank.position.set(oxyTankX, L.hullBotY + 0.28 * S, oxyTankZ);
  animGroup.add(oxyTank);
  oxyTankGeo.dispose();

  makeStrutBetween('bell_tank_strap_bot', [L.rHull * 0.88, L.hullBotY + 0.44 * S, oxyTankZ * 0.85], [oxyTankX, L.hullBotY + 0.44 * S, oxyTankZ], 0.024 * S, matIron, { parent: animGroup });
  makeStrutBetween('bell_tank_strap_top', [L.rHull * 0.88, L.hullBotY + 0.72 * S, oxyTankZ * 0.85], [oxyTankX, L.hullBotY + 0.72 * S, oxyTankZ], 0.024 * S, matIron, { parent: animGroup });

  const hoseGeo = makeTaperedTube([
    [oxyTankX, L.hullBotY + 0.95 * S, oxyTankZ],
    [oxyTankX + 0.03 * S, L.hullShoulderY + 0.22 * S, oxyTankZ * 0.8],
    [L.rHull * 0.72, L.domeTopY - 0.08 * S, 0.16 * S],
    [L.rNeck * 0.85, L.domeTopY - 0.06 * S, 0.08 * S]
  ], 0.022 * S, 12, 8, { capEnds: true });
  animGroup.add(makeMesh('bell_oxygen_hose', hoseGeo, matBrass));
  hoseGeo.dispose();

  // Circular Pressure Gauge Housing (+Z facing) with clipCircle Decal
  const gaugeGeo = makeLatheProfile([
    [0, -0.04 * S],
    [L.rGauge, -0.04 * S],
    [L.rGauge, 0.04 * S],
    [0, 0.04 * S]
  ], 18);
  gaugeGeo.rotateX(Math.PI * 0.5);
  const gaugeHousing = markNamedPart(makeMesh('bell_pressure_gauge', gaugeGeo, matBrass));
  gaugeHousing.position.set(L.rHull * 0.56, L.hullShoulderY + 0.14 * S, L.rHull * 0.76);
  animGroup.add(gaugeHousing);
  gaugeGeo.dispose();

  makeStrutBetween('bell_gauge_stem', [L.rHull * 0.44, L.hullShoulderY + 0.06 * S, L.rHull * 0.62], [L.rHull * 0.56, L.hullShoulderY + 0.14 * S, L.rHull * 0.75], 0.022 * S, matIron, { parent: animGroup });

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.98, 0.015 * S, 8, 18);
  const gaugeRim = makeMesh('bell_gauge_rim', gaugeRimGeo, matCopper);
  gaugeRim.position.set(L.rHull * 0.56, L.hullShoulderY + 0.14 * S, L.rHull * 0.76 + 0.042 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  mountSurfaceDecal('bell_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Hero Asymmetry: Right-Front (-X, +Z) Marine Floodlamp
  const lampPos = [-L.rHull * 0.56, L.hullShoulderY + 0.16 * S, L.rHull * 0.74];
  makeStrutBetween('bell_lamp_arm', [-L.rHull * 0.44, L.hullShoulderY + 0.06 * S, L.rHull * 0.60], lampPos, 0.022 * S, matIron, { parent: animGroup });

  const lampHoodGeo = makeLatheProfile([
    [0, -0.09 * S],
    [0.065 * S, -0.09 * S],
    [0.105 * S, 0.02 * S],
    [0.115 * S, 0.09 * S],
    [0.092 * S, 0.09 * S],
    [0.082 * S, 0.03 * S],
    [0, 0.03 * S]
  ], 14);
  lampHoodGeo.rotateX(Math.PI * 0.5);
  const lampHood = markNamedPart(makeMesh('bell_floodlamp_hood', lampHoodGeo, matIron));
  lampHood.position.set(lampPos[0], lampPos[1], lampPos[2]);
  lampHood.rotation.x = 0.16;
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampBulb = makeMesh('bell_floodlamp_bulb', new THREE.SphereGeometry(0.072 * S, 10, 8), matGlow, false);
  lampBulb.position.set(lampPos[0], lampPos[1] - 0.008 * S, lampPos[2] + 0.045 * S);
  animGroup.add(lampBulb);

  const lampGlass = makeMesh('bell_floodlamp_lens', new THREE.SphereGeometry(0.088 * S, 10, 8), matGlass, false);
  lampGlass.scale.set(1, 1, 0.45);
  lampGlass.position.set(lampPos[0], lampPos[1] - 0.012 * S, lampPos[2] + 0.078 * S);
  animGroup.add(lampGlass);

  // 9. Rear (-Z) Exposed Brass Ballast Pump Gear (gear_pivot, always active for rich back_34 view)
  const gearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.36 * S, 0.16 * S, 0.024 * S, 2, 2.5));
  const gearHousing = markNamedPart(makeMesh('bell_rear_gearbox', gearHousingGeo, matIron));
  gearHousing.position.set(0, L.hullBotY + 0.42 * S, -(L.rHull + 0.02 * S));
  animGroup.add(gearHousing);
  gearHousingGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.hullBotY + 0.42 * S, -(L.rHull + 0.13 * S)], {
    role: 'ballast_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
  gearPivot.add(markNamedPart(makeMesh('bell_ballast_gear', cogGeo, matGear)));
  cogGeo.dispose();

  const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.08 * S, -0.055 * S], [0.08 * S, 0.055 * S], [0, 0.055 * S]], 12);
  gearHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('bell_gear_hub', gearHubGeo, matCopper));
  gearHubGeo.dispose();

  // 10. Optional Rear (-Z) Steampunk Auxiliary Thruster Pod & Spinning Propeller (hasThrusterPod)
  if (hasThrusterPod) {
    const podY = L.hullShoulderY + 0.04 * S;
    const podZ = -(L.rHull + 0.24 * S);

    makeStrutBetween('bell_thruster_strut_l', [0.22 * S, podY + 0.04 * S, -L.rHull * 0.86], [0.20 * S, podY, podZ + 0.04 * S], 0.028 * S, matIron, { parent: animGroup });
    makeStrutBetween('bell_thruster_strut_r', [-0.22 * S, podY + 0.04 * S, -L.rHull * 0.86], [-0.20 * S, podY, podZ + 0.04 * S], 0.028 * S, matIron, { parent: animGroup });

    const shroudGeo = makeLatheProfile([
      [L.rRotor * 1.10, -0.14 * S],
      [L.rRotor * 1.24, -0.12 * S],
      [L.rRotor * 1.24, 0.12 * S],
      [L.rRotor * 1.10, 0.14 * S],
      [L.rRotor * 1.04, 0.10 * S],
      [L.rRotor * 1.04, -0.10 * S],
      [L.rRotor * 1.10, -0.14 * S]
    ], 18);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroud = markNamedPart(makeMesh('bell_thruster_shroud', shroudGeo, matBrass));
    shroud.position.set(0, podY, podZ);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const finPts = [[0, -0.12 * S], [0.22 * S, -0.06 * S], [0.18 * S, 0.12 * S], [0, 0.14 * S]];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const fin = makeMesh(`bell_stabilizer_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matCopper);
      fin.position.set(sgn * (L.rRotor * 1.16), podY, podZ);
      if (sgn < 0) fin.rotation.y = Math.PI;
      animGroup.add(fin);
    }
    finGeo.dispose();

    const thrusterPivot = markNamedPart(mountPivotAtLocal('thruster_rotor_pivot', animGroup, [0, podY, podZ], {
      role: 'thruster_propeller',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([[0, -0.12 * S], [0.065 * S, -0.08 * S], [0.065 * S, 0.08 * S], [0, 0.13 * S]], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);
    thrusterPivot.add(makeMesh('bell_propeller_hub', spinnerGeo, matIron));
    spinnerGeo.dispose();

    const bladePts = [[0.03 * S, -0.035 * S], [L.rRotor * 0.94, -0.068 * S], [L.rRotor * 0.98, 0.02 * S], [0.03 * S, 0.042 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });
    for (let b = 0; b < 4; b++) {
      const bladeWrap = K.makeGroup(`bell_prop_blade_wrap_${b + 1}`);
      bladeWrap.rotation.z = b * Math.PI * 0.5;
      const blade = makeMesh(`bell_prop_blade_${b + 1}`, bladeGeo, matRotor);
      blade.rotation.x = 0.38;
      bladeWrap.add(blade);
      thrusterPivot.add(bladeWrap);
    }
    bladeGeo.dispose();
  }

  rivetGeo.dispose();

  // 11. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [L.rHull * 0.94 + 0.14 * S, L.hullShoulderY - 0.06 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-(L.rHull * 0.94 + 0.14 * S), L.hullShoulderY - 0.06 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_hoist', animGroup, [0, L.crownTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(hullMesh, { name: 'col_bell_hull', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(ballastMesh, { name: 'col_ballast_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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