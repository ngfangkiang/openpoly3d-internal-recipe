// Asset: steampunk_pressure_valve | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Cast-iron globe chamber, flanged steam ports, Y-axis spoked handwheel, Z-axis indicator cog, brass dial gauge & rear bypass relief loop

export const meta = {
  id: 'steampunk_pressure_valve',
  name: 'Steampunk Pressure Valve',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['steampunk', 'valve', 'steam', 'brass', 'copper', 'pipe', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged steam pipe inlet/outlet port (-X outward)',
    port_b: 'Right flanged steam pipe inlet/outlet port (+X outward)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_brass',
      options: ['victorian_brass', 'copper_boiler', 'iron_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spokeCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasPressureGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReliefBypass: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Brass Valve',
      values: { colorway: 'victorian_brass', accentColor: '', spokeCount: 4, hasPressureGauge: true, hasReliefBypass: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Foundry Shutoff',
      values: { colorway: 'iron_foundry', accentColor: '', spokeCount: 3, hasPressureGauge: false, hasReliefBypass: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Boiler Regulator',
      values: { colorway: 'copper_boiler', accentColor: '', spokeCount: 6, hasPressureGauge: true, hasReliefBypass: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Aether Furnace Overdrive',
      values: { colorway: 'victorian_brass', accentColor: '#00E5FF', spokeCount: 5, hasPressureGauge: true, hasReliefBypass: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Copper Valve',
      values: { colorway: 'copper_boiler', accentColor: '#FF9E2C', spokeCount: 4, hasPressureGauge: true, hasReliefBypass: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steampunk_brass_boiler',
    'steampunk_pressure_pipe_elbow',
    'steampunk_gear_pump',
    'steampunk_steam_whistle_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_brass', 'copper_boiler', 'iron_foundry'], 'victorian_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spokeCount = clampInt(options.spokeCount, 3, 6, 4);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const hasReliefBypass = options.hasReliefBypass !== undefined ? Boolean(options.hasReliefBypass) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, spokeCount, hasPressureGauge, hasReliefBypass, nightMode, scale: S
  });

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
    victorian_brass: {
      plinth: '#2A2F38',
      iron: '#3A414A',
      copper: '#B86B43',
      brass: '#D4A24C',
      wheel: '#A83232',
      glow: '#FF9E2C'
    },
    copper_boiler: {
      plinth: '#2E2A28',
      iron: '#4A3B34',
      copper: '#C96F42',
      brass: '#E2B45A',
      wheel: '#2E6B5E',
      glow: '#FF6B2C'
    },
    iron_foundry: {
      plinth: '#23272F',
      iron: '#333A44',
      copper: '#7A6352',
      brass: '#B8C4D0',
      wheel: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    baseW: 1.12 * S,
    baseH: 0.14 * S,
    baseD: 0.72 * S,
    pipeY: 0.46 * S,
    rPipe: 0.125 * S,
    rFlange: 0.195 * S,
    portX: 0.56 * S,
    rChamber: 0.235 * S,
    bonnetBaseY: 0.64 * S,
    bonnetTopY: 0.88 * S,
    wheelY: 0.99 * S,
    rWheel: 0.275 * S,
    rWheelTube: 0.030 * S,
    rCog: 0.125 * S,
    gearX: 0.215 * S,
    gearY: 0.68 * S,
    gearZ: 0.145 * S,
    rGauge: 0.125 * S,
    gaugeX: -0.32 * S,
    gaugeY: 0.80 * S,
    gaugeZ: 0.155 * S
  });

  const matPlinth = makeMat('mat_valve_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_valve_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matCopper = makeMat('mat_valve_copper', 'secondary_trim', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWheelRim = makeMat('mat_valve_wheel_rim', 'metal_hardware', {
    color: pal.wheel, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.78, aoAxis: 'radial_y'
  });
  const matWheelBrass = makeMat('mat_valve_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matCog = makeMat('mat_valve_cog', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide, renderOrder: 2
  });
  const matGlow = makeMat('mat_valve_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matNameplateDecal = makeCanvasDecal('mat_valve_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1E12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV VALVE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#C96F42';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAX 240 PSI', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  const matGaugeDecal = makeCanvasDecal('mat_valve_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F5ECD7';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2C1E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.22, Math.PI * 0.25);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#26201A';
      ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#26201A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + r * 0.46, r * 0.85);
    ctx2d.strokeStyle = '#1E1A16';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.12, cy + r * 0.08);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_valve_plinth) matByName.mat_valve_plinth.color.set(p.plinth);
    if (matByName.mat_valve_iron) matByName.mat_valve_iron.color.set(p.iron);
    if (matByName.mat_valve_copper) matByName.mat_valve_copper.color.set(p.copper);
    if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
    if (matByName.mat_valve_wheel_rim) matByName.mat_valve_wheel_rim.color.set(p.wheel);
    if (matByName.mat_valve_wheel_brass) matByName.mat_valve_wheel_brass.color.set(p.brass);
    if (matByName.mat_valve_cog) matByName.mat_valve_cog.color.set(p.brass);
    if (matByName.mat_valve_core_glow) {
      matByName.mat_valve_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_valve_core_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_valve_core_glow, gHex, 1.55);
    }
    if (matByName.mat_valve_gauge_dial) {
      setDayEmissive(matByName.mat_valve_gauge_dial, gHex, 0.06);
      setNightEmissive(matByName.mat_valve_gauge_dial, gHex, 0.75);
    }
  });

  // 1. Foundry Plinth, Anchor Bolts & Pipe Saddles
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('valve_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('valve_front_nameplate', plinthMesh, matNameplateDecal, [0.34 * S, 0.095 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const anchorBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`valve_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  const saddlePts = [
    [-0.19 * S, 0],
    [0.19 * S, 0],
    [0.145 * S, 0.24 * S],
    [0.095 * S, 0.21 * S],
    [0, 0.195 * S],
    [-0.095 * S, 0.21 * S],
    [-0.145 * S, 0.24 * S]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.095 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const saddle = markNamedPart(makeMesh(`valve_pipe_saddle_${sgn > 0 ? 'l' : 'r'}`, saddleGeo, matIron));
    saddle.position.set(sgn * 0.36 * S, L.baseH - 0.012 * S, 0);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  // 2. Central Globe-Valve Chamber & Horizontal Main Steam Pipe
  const chamberGeo = makeLatheProfile([
    [0, -0.22 * S],
    [0.12 * S, -0.22 * S],
    [0.19 * S, -0.15 * S],
    [L.rChamber, -0.04 * S],
    [L.rChamber + 0.018 * S, -0.02 * S],
    [L.rChamber + 0.018 * S, 0.02 * S],
    [L.rChamber, 0.04 * S],
    [0.195 * S, 0.16 * S],
    [0.145 * S, 0.21 * S],
    [0, 0.21 * S]
  ], lodSeg(18, 12));
  const chamberMesh = markNamedPart(makeMesh('valve_chamber_body', chamberGeo, matIron));
  chamberMesh.position.set(0, L.pipeY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const mainPipeGeo = makeLatheProfile([
    [0, -L.portX + 0.02 * S],
    [L.rPipe, -L.portX + 0.02 * S],
    [L.rPipe, -0.30 * S],
    [L.rPipe + 0.020 * S, -0.29 * S],
    [L.rPipe + 0.020 * S, -0.25 * S],
    [L.rPipe, -0.24 * S],
    [L.rPipe, 0.24 * S],
    [L.rPipe + 0.020 * S, 0.25 * S],
    [L.rPipe + 0.020 * S, 0.29 * S],
    [L.rPipe, 0.30 * S],
    [L.rPipe, L.portX - 0.02 * S],
    [0, L.portX - 0.02 * S]
  ], lodSeg(16, 12));
  mainPipeGeo.rotateZ(-Math.PI * 0.5);
  const mainPipe = markNamedPart(makeMesh('valve_main_pipe', mainPipeGeo, matCopper));
  mainPipe.position.set(0, L.pipeY, 0);
  animGroup.add(mainPipe);
  mainPipeGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rFlange, -0.032 * S],
    [L.rFlange, 0.024 * S],
    [L.rPipe + 0.018 * S, 0.032 * S],
    [L.rPipe + 0.018 * S, 0.058 * S],
    [0, 0.058 * S]
  ], lodSeg(16, 12));
  const fBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 6);
  fBoltGeo.rotateZ(Math.PI * 0.5);
  const rBoltRing = L.rFlange - 0.028 * S;

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const flange = markNamedPart(makeMesh(`valve_flange_${side}`, flangeGeo, matBrass));
    flange.rotation.z = sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.portX - 0.032 * S), L.pipeY, 0);
    animGroup.add(flange);

    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
      const fb = makeMesh(`valve_flange_bolt_${side}_${b + 1}`, fBoltGeo, matIron);
      fb.position.set(
        sgn * (L.portX - 0.032 * S),
        L.pipeY + Math.sin(ang) * rBoltRing,
        Math.cos(ang) * rBoltRing
      );
      animGroup.add(fb);
    }
  }
  flangeGeo.dispose();
  fBoltGeo.dispose();

  // 3. Front Sight-Glass Furnace Core (Hero Focal Affordance)
  const sightCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.028 * S], [0.058 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const sightBot = makeMesh('valve_sight_cap_bot', sightCapGeo, matBrass);
  sightBot.position.set(0, L.pipeY - 0.135 * S, L.rChamber + 0.015 * S);
  const sightTop = makeMesh('valve_sight_cap_top', sightCapGeo, matBrass);
  sightTop.rotation.z = Math.PI;
  sightTop.position.set(0, L.pipeY + 0.135 * S, L.rChamber + 0.015 * S);
  animGroup.add(sightBot, sightTop);
  sightCapGeo.dispose();

  const sightCoreGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.21 * S, 12);
  const sightCore = markNamedPart(makeMesh('valve_sight_core', sightCoreGeo, matGlow, false));
  sightCore.position.set(0, L.pipeY, L.rChamber + 0.015 * S);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.21 * S, 14);
  const sightGlass = markNamedPart(makeMesh('valve_sight_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(0, L.pipeY, L.rChamber + 0.015 * S);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `valve_sight_guard_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.058 * S, L.pipeY - 0.125 * S, L.rChamber + 0.045 * S],
      [sgn * 0.058 * S, L.pipeY + 0.125 * S, L.rChamber + 0.045 * S],
      0.009 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
    );
  }
  const sightBridgeGeo = makeRoundedBox(0.09 * S, 0.05 * S, 0.10 * S, 0.010 * S, 1, 2.6);
  for (const sy of [-1, 1]) {
    const bridge = makeMesh(`valve_sight_bridge_${sy > 0 ? 'top' : 'bot'}`, sightBridgeGeo, matCopper);
    bridge.position.set(0, L.pipeY + sy * 0.115 * S, L.rChamber - 0.025 * S);
    animGroup.add(bridge);
  }
  sightBridgeGeo.dispose();

  // 4. Rear Inspection Hatch (Always Detailed for Back-3/4 View)
  const hatchGeo = makeLatheProfile([
    [0, 0], [0.13 * S, 0], [0.13 * S, 0.028 * S], [0.105 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  hatchGeo.rotateX(-Math.PI * 0.5);
  const rearHatch = markNamedPart(makeMesh('valve_rear_hatch', hatchGeo, matBrass));
  rearHatch.position.set(0, L.pipeY, -L.rChamber + 0.012 * S);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const hatchBoltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const hb = makeMesh(`valve_hatch_bolt_${i + 1}`, hatchBoltGeo, matIron);
    hb.position.set(Math.cos(ang) * 0.095 * S, L.pipeY + Math.sin(ang) * 0.095 * S, -L.rChamber - 0.018 * S);
    animGroup.add(hb);
  }
  hatchBoltGeo.dispose();

  // 5. Upper Valve Bonnet, Hex Packing Nut & Threaded Stem
  const bonnetGeo = makeLatheProfile([
    [0, 0],
    [0.155 * S, 0],
    [0.155 * S, 0.036 * S],
    [0.115 * S, 0.055 * S],
    [0.092 * S, 0.165 * S],
    [0.108 * S, 0.185 * S],
    [0.108 * S, 0.215 * S],
    [0.078 * S, 0.24 * S],
    [0, 0.24 * S]
  ], lodSeg(16, 12));
  const bonnetMesh = markNamedPart(makeMesh('valve_upper_bonnet', bonnetGeo, matIron));
  bonnetMesh.position.set(0, L.bonnetBaseY, 0);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * 0.088 * S, Math.sin(a) * 0.088 * S]);
  }
  const packingNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.052 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const packingNut = markNamedPart(makeMesh('valve_packing_nut', packingNutGeo, matBrass));
  packingNut.position.set(0, L.bonnetTopY + 0.014 * S, 0);
  animGroup.add(packingNut);
  packingNutGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.13 * S], [0, 0.13 * S]
  ], 12);
  const stemMesh = makeMesh('valve_spindle_stem', stemGeo, matCopper);
  stemMesh.position.set(0, L.bonnetTopY + 0.02 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // 6. Primary Rotary Handwheel (rotor_pivot, Y-Axis Spin, Radial-Y AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, L.rWheelTube, 10, lodSeg(24, 16));
  wheelRimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('valve_handwheel_rim', wheelRimGeo, matWheelRim)));
  wheelRimGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, -0.038 * S],
    [0.068 * S, -0.038 * S],
    [0.072 * S, 0.012 * S],
    [0.052 * S, 0.042 * S],
    [0.024 * S, 0.058 * S],
    [0, 0.062 * S]
  ], 14);
  rotorPivot.add(markNamedPart(makeMesh('valve_handwheel_hub', hubCapGeo, matWheelBrass)));
  hubCapGeo.dispose();

  const spokeLen = L.rWheel - 0.032 * S;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const gripNubGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2;
    const sp = makeMesh(`valve_wheel_spoke_${i + 1}`, spokeGeo, matWheelBrass);
    sp.position.set(Math.cos(ang) * (spokeLen * 0.5 + 0.024 * S), 0, Math.sin(ang) * (spokeLen * 0.5 + 0.024 * S));
    sp.rotation.y = -ang;
    rotorPivot.add(sp);

    const nub = makeMesh(`valve_wheel_grip_${i + 1}`, gripNubGeo, matWheelBrass);
    nub.position.set(Math.cos(ang) * (L.rWheel + L.rWheelTube * 0.72), 0, Math.sin(ang) * (L.rWheel + L.rWheelTube * 0.72));
    rotorPivot.add(nub);
  }
  spokeGeo.dispose();
  gripNubGeo.dispose();

  // 7. Secondary Rotary Indicator Cog (gear_pivot, Z-Axis Spin, Radial-Z AO)
  const cogAxleGeo = makeLatheProfile([
    [0, -0.095 * S], [0.038 * S, -0.095 * S], [0.038 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  cogAxleGeo.rotateX(Math.PI * 0.5);
  const cogAxle = makeMesh('valve_cog_axle_boss', cogAxleGeo, matCopper);
  cogAxle.position.set(L.gearX, L.gearY, L.gearZ - 0.02 * S);
  animGroup.add(cogAxle);
  cogAxleGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
    role: 'indicator_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rCog, L.rCog * 0.74, 0.45),
    0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('valve_indicator_cog', cogGeo, matCog)));
  cogGeo.dispose();

  const cogCapGeo = makeLatheProfile([[0, -0.03 * S], [0.042 * S, -0.03 * S], [0.042 * S, 0.034 * S], [0, 0.034 * S]], 10);
  cogCapGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('valve_cog_cap', cogCapGeo, matIron));
  cogCapGeo.dispose();

  // 8. Optional Hero Asymmetric Pressure Gauge Assembly (hasPressureGauge)
  if (hasPressureGauge) {
    const siphonPts = [
      [-0.14 * S, L.pipeY + 0.14 * S, 0.04 * S],
      [-0.26 * S, L.pipeY + 0.18 * S, 0.11 * S],
      [L.gaugeX, L.pipeY + 0.24 * S, L.gaugeZ],
      [L.gaugeX, L.gaugeY - L.rGauge * 0.82, L.gaugeZ]
    ];
    const siphonGeo = makeTaperedTube(siphonPts, 0.022 * S, 14, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('valve_gauge_siphon', siphonGeo, matCopper)));
    siphonGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.042 * S],
      [L.rGauge * 0.92, -0.042 * S],
      [L.rGauge, -0.024 * S],
      [L.rGauge, 0.034 * S],
      [L.rGauge * 0.90, 0.042 * S],
      [0, 0.042 * S]
    ], lodSeg(18, 12));
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('valve_gauge_casing', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.91, 0.015 * S, 8, 18);
    const bezelMesh = makeMesh('valve_gauge_bezel', bezelGeo, matCopper);
    bezelMesh.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.042 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const dialDiam = L.rGauge * 1.60;
    mountSurfaceDecal('valve_gauge_dial_face', gaugeCase, matGaugeDecal, [dialDiam, dialDiam], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 9. Optional Rear Copper Bypass Conduit & Steam Relief Whistle (hasReliefBypass)
  if (hasReliefBypass) {
    const bypassPts = [
      [-0.36 * S, L.pipeY + 0.04 * S, -0.08 * S],
      [-0.34 * S, L.pipeY + 0.10 * S, -0.28 * S],
      [0, L.pipeY + 0.14 * S, -0.32 * S],
      [0.34 * S, L.pipeY + 0.10 * S, -0.28 * S],
      [0.36 * S, L.pipeY + 0.04 * S, -0.08 * S]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, 0.028 * S, 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('valve_rear_bypass_pipe', bypassGeo, matCopper)));
    bypassGeo.dispose();

    const unionGeo = makeLatheProfile([
      [0, -0.024 * S], [0.044 * S, -0.024 * S], [0.044 * S, 0.024 * S], [0, 0.024 * S]
    ], 8);
    unionGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
      const union = makeMesh(`valve_bypass_union_${sgn > 0 ? 'l' : 'r'}`, unionGeo, matBrass);
      union.position.set(sgn * 0.35 * S, L.pipeY + 0.07 * S, -0.18 * S);
      animGroup.add(union);
    }
    unionGeo.dispose();

    const reliefStackGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.046 * S, 0.045 * S],
      [0.032 * S, 0.055 * S],
      [0.032 * S, 0.175 * S],
      [0.054 * S, 0.205 * S],
      [0.042 * S, 0.255 * S],
      [0, 0.265 * S]
    ], 12);
    const reliefStack = markNamedPart(makeMesh('valve_relief_whistle', reliefStackGeo, matBrass));
    reliefStack.position.set(0.18 * S, L.pipeY + 0.11 * S, -0.31 * S);
    animGroup.add(reliefStack);
    reliefStackGeo.dispose();
  }

  // 10. Pipe Ports & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portX, L.pipeY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.pipeY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_valve_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_valve_handwheel',
    type: 'box',
    parentNode: rotorPivot,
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