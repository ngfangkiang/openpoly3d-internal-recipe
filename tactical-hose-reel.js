// Asset: tactical_hose_reel | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
export const meta = {
  id: 'tactical_hose_reel',
  name: 'Tactical Hose Reel',
  pack: 'military_tactics',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['tactical', 'hose_reel', 'military', 'rescue', 'firefighting', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Primary rear supply inlet coupling for pressurized tactical hose lines',
    port_b: 'Secondary rear manifold bypass port for auxiliary pressure lines',
    nozzle_mount: 'Front-right holster mount for tactical spray nozzle or handheld tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'rescue_crimson', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    hasValveWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNozzleDock: {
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
      label: 'Tactical Olive Field Reel',
      values: { colorway: 'tactical_olive', accentColor: '', drumWidth: 0.56, hasValveWheel: true, hasNozzleDock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stripped Reel',
      values: { colorway: 'hazard_steel', accentColor: '', drumWidth: 0.42, hasValveWheel: false, hasNozzleDock: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Heavy Rescue High-Flow Reel',
      values: { colorway: 'rescue_crimson', accentColor: '', drumWidth: 0.78, hasValveWheel: true, hasNozzleDock: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Ops Pressurized Reel',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', drumWidth: 0.60, hasValveWheel: true, hasNozzleDock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Rapid-Deploy Reel',
      values: { colorway: 'rescue_crimson', accentColor: '#FF9E2C', drumWidth: 0.68, hasValveWheel: false, hasNozzleDock: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_fire_hydrant',
    'portable_decon_pump',
    'armored_fuel_manifold',
    'high_pressure_foam_nozzle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'rescue_crimson', 'hazard_steel'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.42, 0.78, 0.56);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const hasNozzleDock = options.hasNozzleDock !== undefined ? Boolean(options.hasNozzleDock) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, hasValveWheel, hasNozzleDock, nightMode, scale: S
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
    tactical_olive: { frame: '#4B5642', flange: '#343C30', hose: '#2A2F35', iron: '#363C44', brass: '#D4A24C', steel: '#B8C4D0', accent: '#E69F28', glow: '#3FB950' },
    rescue_crimson: { frame: '#B8323A', flange: '#8C232A', hose: '#252930', iron: '#323842', brass: '#DFAD4C', steel: '#C2CDD8', accent: '#F2C14E', glow: '#FF9E2C' },
    hazard_steel:   { frame: '#4A5260', flange: '#D99B26', hose: '#242830', iron: '#2D333C', brass: '#D4A24C', steel: '#B8C4D0', accent: '#E0483E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const drumW = drumWidth * S;
  const drumHalfW = drumW * 0.5;
  const baseH = 0.088 * S;
  const footH = 0.028 * S;
  const skidTopY = footH + baseH;
  const rFlange = 0.33 * S;
  const rCore = 0.145 * S;
  const rHose = 0.030 * S;
  const rAxle = 0.034 * S;
  const axleY = skidTopY + rFlange + 0.085 * S;
  const axleZ = -0.02 * S;
  const frameX = drumHalfW + 0.072 * S;
  const frameThick = 0.052 * S;
  const skidW = (frameX + 0.085 * S) * 2;
  const skidD = 0.94 * S;
  const fairleadZ = axleZ + rFlange + 0.095 * S;
  const manifoldZ = axleZ - rFlange - 0.088 * S;
  const manifoldY = skidTopY + 0.16 * S;
  const rGauge = 0.072 * S;
  const rRoller = 0.024 * S;
  const rRatchet = 0.145 * S;
  const smoothVal = roleProfile.smoothness || 2.45;
  const coilCount = Math.max(5, Math.min(11, Math.floor((drumW - 0.075 * S) / (rHose * 1.92))));

  const L = strictLayout({
    S, drumW, drumHalfW, baseH, footH, skidTopY,
    rFlange, rCore, rHose, rAxle, axleY, axleZ,
    frameX, frameThick, skidW, skidD,
    fairleadZ, manifoldZ, manifoldY,
    rGauge, rRoller, rRatchet, smoothVal, coilCount
  });

  const matFrame = makeMat('mat_reel_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.80,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFlange = makeMat('mat_reel_flange', 'secondary_trim', {
    color: pal.flange, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84,
    aoAxis: 'radial_x', weathering: 'subtle'
  });
  const matHose = makeMat('mat_reel_hose', 'primary_surface', {
    color: pal.hose, roughness: 0.74, metalness: 0.04,
    microKind: 'knurled_grip', aoAxis: 'radial_x'
  });
  const matHoseLeader = makeMat('mat_reel_hose_leader', 'secondary_trim', {
    color: pal.hose, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_reel_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matIron = makeMat('mat_reel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_reel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_reel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matAccent = makeMat('mat_reel_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.18
  });
  const matGlow = makeMat('mat_reel_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reel_frame) matByName.mat_reel_frame.color.set(p.frame);
    if (matByName.mat_reel_flange) matByName.mat_reel_flange.color.set(p.flange);
    if (matByName.mat_reel_hose) matByName.mat_reel_hose.color.set(p.hose);
    if (matByName.mat_reel_hose_leader) matByName.mat_reel_hose_leader.color.set(p.hose);
    if (matByName.mat_reel_iron) matByName.mat_reel_iron.color.set(p.iron);
    if (matByName.mat_reel_brass) matByName.mat_reel_brass.color.set(p.brass);
    if (matByName.mat_reel_steel) matByName.mat_reel_steel.color.set(p.steel);
    if (matByName.mat_reel_accent) matByName.mat_reel_accent.color.set(p.accent);
    if (matByName.mat_reel_beacon) {
      matByName.mat_reel_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_reel_beacon, gHex, 0.24);
      setNightEmissive(matByName.mat_reel_beacon, gHex, 1.50);
    }
    if (matByName.mat_reel_gauge_decal) {
      setDayEmissive(matByName.mat_reel_gauge_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_reel_gauge_decal, gHex, 1.15);
    }
  });

  // 1. Heavy Skid Base, Rubber Foot Pads & Anchor Bolts
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.baseH, L.skidD, 0.016 * S, 2, L.smoothVal));
  for (const sgn of [-1, 1]) {
    const runner = markNamedPart(makeMesh(`reel_skid_runner_${sgn > 0 ? 'l' : 'r'}`, runnerGeo, matIron));
    runner.position.set(sgn * L.frameX, L.footH + L.baseH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const crossW = L.frameX * 2 - 0.05 * S;
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossW, L.baseH * 0.86, 0.105 * S, 0.014 * S, 2, L.smoothVal));
  const frontCross = markNamedPart(makeMesh('reel_skid_cross_front', crossGeo, matFrame));
  frontCross.position.set(0, L.footH + L.baseH * 0.45, L.skidD * 0.5 - 0.075 * S);
  const rearCross = markNamedPart(makeMesh('reel_skid_cross_rear', crossGeo, matFrame));
  rearCross.position.set(0, L.footH + L.baseH * 0.45, -L.skidD * 0.5 + 0.075 * S);
  animGroup.add(frontCross, rearCross);
  crossGeo.dispose();

  const footGeo = makeRoundedBox(0.145 * S, L.footH, 0.165 * S, 0.008 * S, 1, 2.6);
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.015 * S, 0.022 * S], [0, 0.022 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`reel_foot_pad_${tag}`, footGeo, matRubber);
      pad.position.set(sx * L.frameX, L.footH * 0.5, sz * (L.skidD * 0.5 - 0.10 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`reel_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * L.frameX, L.skidTopY - 0.004 * S, sz * (L.skidD * 0.5 - 0.10 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // Front Hazard Stencil Decal on Front Crossbar
  const matStencil = makeCanvasDecal('mat_reel_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 34, h);
      ctx2d.lineTo(i * 34 + 16, h);
      ctx2d.lineTo(i * 34 + 32, 0);
      ctx2d.lineTo(i * 34 + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAC-250 PSI', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('reel_front_stencil', frontCross, matStencil, [Math.min(L.drumW * 0.78, 0.44 * S), 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin A-Frame Uprights, Axle Bearing Pillows & Rear Tie-Bar
  const legH = L.axleY - L.skidTopY + 0.075 * S;
  const aFramePts = [
    [-0.28 * S, 0],
    [0.28 * S, 0],
    [0.105 * S, legH],
    [-0.105 * S, legH]
  ];
  const aFrameHole = [
    [-0.135 * S, 0.065 * S],
    [0.135 * S, 0.065 * S],
    [0.055 * S, legH - 0.145 * S],
    [-0.055 * S, legH - 0.145 * S]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aFramePts, L.frameThick, 0.011 * S, {
    axis: 'x',
    cornerRadius: 0.022 * S,
    bevelSegments: 2,
    holes: [aFrameHole]
  }));
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S], [0.068 * S, -0.044 * S], [0.078 * S, -0.028 * S],
    [0.078 * S, 0.028 * S], [0.068 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 10)));
  bearingGeo.rotateZ(-Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const upright = markNamedPart(makeMesh(`reel_aframe_${sideTag}`, uprightGeo, matFrame));
    upright.position.set(sgn * L.frameX, L.skidTopY - 0.010 * S, L.axleZ);
    animGroup.add(upright);

    const bearing = makeMesh(`reel_bearing_boss_${sideTag}`, bearingGeo, matIron);
    bearing.position.set(sgn * L.frameX, L.axleY, L.axleZ);
    animGroup.add(bearing);
  }
  uprightGeo.dispose();
  bearingGeo.dispose();

  makeStrutBetween(
    'reel_rear_brace',
    [-L.frameX, L.skidTopY + 0.24 * S, L.axleZ - 0.19 * S],
    [L.frameX, L.skidTopY + 0.24 * S, L.axleZ - 0.19 * S],
    0.022 * S,
    matIron,
    { embed: 0.025 * S, parent: animGroup }
  );

  // 3. Front Roller-Fairlead Hose Guide Assembly (+Z)
  const fairleadH = 0.22 * S;
  const fairleadY = L.skidTopY + fairleadH * 0.5 + 0.055 * S;
  const fairleadHalfW = Math.min(L.drumHalfW * 0.72, 0.24 * S);
  const fPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, fairleadH + 0.09 * S, 0.048 * S, 0.009 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const fPost = makeMesh(`reel_fairlead_post_${sgn > 0 ? 'l' : 'r'}`, fPostGeo, matIron);
    fPost.position.set(sgn * (fairleadHalfW + 0.028 * S), L.skidTopY + (fairleadH + 0.07 * S) * 0.5 - 0.01 * S, L.fairleadZ);
    animGroup.add(fPost);
  }
  fPostGeo.dispose();

  const hRollerGeo = makeLatheProfile([
    [0, -fairleadHalfW], [L.rRoller, -fairleadHalfW], [L.rRoller * 0.85, -fairleadHalfW + 0.018 * S],
    [L.rRoller * 0.85, fairleadHalfW - 0.018 * S], [L.rRoller, fairleadHalfW], [0, fairleadHalfW]
  ], lodSeg(12, 8));
  hRollerGeo.rotateZ(-Math.PI * 0.5);
  for (const [idx, ry] of [[1, fairleadY - 0.068 * S], [2, fairleadY + 0.068 * S]]) {
    const roller = makeMesh(`reel_guide_roller_h_${idx}`, hRollerGeo, matBrass);
    roller.position.set(0, ry, L.fairleadZ + 0.006 * S);
    animGroup.add(roller);
  }
  hRollerGeo.dispose();

  const vRollerGeo = makeLatheProfile([
    [0, -0.068 * S], [L.rRoller * 0.88, -0.068 * S], [L.rRoller * 0.74, -0.054 * S],
    [L.rRoller * 0.74, 0.054 * S], [L.rRoller * 0.88, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(12, 8));
  for (const sgn of [-1, 1]) {
    const vRoller = makeMesh(`reel_guide_roller_v_${sgn > 0 ? 'l' : 'r'}`, vRollerGeo, matBrass);
    vRoller.position.set(sgn * (fairleadHalfW - 0.012 * S), fairleadY, L.fairleadZ - 0.018 * S);
    animGroup.add(vRoller);
  }
  vRollerGeo.dispose();

  // 4. Rear Pressurized Manifold, Swivel Inlet, Pressure Gauge & Beacon (-Z)
  const manifoldW = Math.min(L.drumW * 0.82, 0.48 * S);
  const manifoldBody = markNamedPart(makeMesh(
    'reel_rear_manifold',
    bakeConvexEdgeHighlight(makeRoundedBox(manifoldW, 0.21 * S, 0.16 * S, 0.020 * S, 2, L.smoothVal)),
    matIron
  ));
  manifoldBody.position.set(0, L.manifoldY, L.manifoldZ);
  animGroup.add(manifoldBody);

  const portFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.022 * S], [0.052 * S, 0.022 * S],
    [0.052 * S, 0.075 * S], [0.036 * S, 0.075 * S], [0.036 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(14, 10)));
  portFlangeGeo.rotateX(-Math.PI * 0.5);
  const portSpanX = manifoldW * 0.30;
  for (const [pName, px] of [['port_a_flange', -portSpanX], ['port_b_flange', portSpanX]]) {
    const pf = makeMesh(`reel_${pName}`, portFlangeGeo, matBrass);
    pf.position.set(px, L.manifoldY, L.manifoldZ - 0.074 * S);
    animGroup.add(pf);
  }
  portFlangeGeo.dispose();

  // Rotary Swivel Union & Curved Supply Pipe on -X (Right) Side
  const swivelX = -L.frameX - 0.068 * S;
  const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S], [0.044 * S, -0.045 * S], [0.056 * S, -0.028 * S],
    [0.056 * S, 0.028 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]
  ], lodSeg(12, 8)));
  swivelGeo.rotateZ(Math.PI * 0.5);
  const swivelUnion = markNamedPart(makeMesh('reel_swivel_union', swivelGeo, matBrass));
  swivelUnion.position.set(swivelX, L.axleY, L.axleZ);
  animGroup.add(swivelUnion);
  swivelGeo.dispose();

  const supplyPipeGeo = makeTaperedTube([
    [swivelX - 0.015 * S, L.axleY, L.axleZ],
    [swivelX - 0.030 * S, L.axleY - 0.14 * S, L.axleZ - 0.12 * S],
    [swivelX - 0.015 * S, L.manifoldY + 0.03 * S, L.manifoldZ + 0.03 * S],
    [-manifoldW * 0.42, L.manifoldY, L.manifoldZ]
  ], 0.026 * S, { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(10, 8), capEnds: true });
  animGroup.add(makeMesh('reel_supply_pipe', supplyPipeGeo, matIron));
  supplyPipeGeo.dispose();

  // Circular Analog Pressure Gauge on Right-Rear Manifold Riser
  const gaugeX = -manifoldW * 0.34;
  const gaugeY = L.manifoldY + 0.22 * S;
  const gaugeZ = L.manifoldZ + 0.01 * S;
  makeStrutBetween('reel_gauge_stem', [gaugeX, L.manifoldY + 0.08 * S, gaugeZ], [gaugeX, gaugeY - L.rGauge * 0.85, gaugeZ], 0.018 * S, matBrass, { embed: 0.015 * S, parent: animGroup });

  const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [L.rGauge, -0.032 * S], [L.rGauge * 1.06, -0.012 * S],
    [L.rGauge * 1.06, 0.024 * S], [L.rGauge * 0.94, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(18, 12)));
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('reel_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_reel_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#151A20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 0.78, Math.PI * 1.55); ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 1.55, Math.PI * 1.92); ctx2d.stroke();
    ctx2d.strokeStyle = '#E0483E';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 1.92, Math.PI * 2.22); ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + rad * 0.44, w * 0.48);
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.34); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('reel_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Pressurized Status Beacon on Left-Rear Manifold
  const beaconX = manifoldW * 0.34;
  const beaconBase = makeMesh('reel_beacon_base', makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.028 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]
  ], 10), matIron);
  beaconBase.position.set(beaconX, L.manifoldY + 0.095 * S, L.manifoldZ);
  const beaconDome = markNamedPart(makeMesh('reel_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false));
  beaconDome.position.set(beaconX, L.manifoldY + 0.148 * S, L.manifoldZ);
  animGroup.add(beaconBase, beaconDome);

  // 5. Optional Shutoff Valve Handwheel (Structure Knob: hasValveWheel)
  if (hasValveWheel) {
    const valveY = L.manifoldY + 0.21 * S;
    makeStrutBetween('reel_valve_stem', [0, L.manifoldY + 0.08 * S, L.manifoldZ], [0, valveY, L.manifoldZ], 0.018 * S, matBrass, { embed: 0.015 * S, parent: animGroup });

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, valveY, L.manifoldZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(0.095 * S, 0.015 * S, 8, lodSeg(16, 12));
    vRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('reel_valve_rim', vRimGeo, matAccent));
    vRimGeo.dispose();

    const vSpokeGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
    const sp1 = makeMesh('reel_valve_spoke_1', vSpokeGeo, matIron);
    const sp2 = makeMesh('reel_valve_spoke_2', vSpokeGeo, matIron);
    sp2.rotation.y = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    vSpokeGeo.dispose();

    const vCapGeo = makeLatheProfile([[0, -0.014 * S], [0.026 * S, -0.014 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 8);
    valvePivot.add(makeMesh('reel_valve_cap', vCapGeo, matBrass));
    vCapGeo.dispose();
  }

  // 6. Rotating Hose Drum Assembly (rotor_pivot centered strictly on X axle)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Central Steel Axle Shaft (penetrates both A-frame bearings + crank/swivel)
  const axleHalfLen = L.frameX + 0.082 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen], [L.rAxle, -axleHalfLen], [L.rAxle, axleHalfLen], [0, axleHalfLen]
  ], lodSeg(12, 8));
  axleGeo.rotateZ(-Math.PI * 0.5);
  rotorPivot.add(makeMesh('reel_axle_shaft', axleGeo, matSteel));
  axleGeo.dispose();

  // Inner Steel Drum Core
  const coreHalfW = L.drumHalfW - 0.016 * S;
  const coreGeo = makeLatheProfile([
    [0, -coreHalfW], [L.rCore, -coreHalfW], [L.rCore, coreHalfW], [0, coreHalfW]
  ], lodSeg(18, 12));
  coreGeo.rotateZ(-Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('reel_drum_core', coreGeo, matFlange)));
  coreGeo.dispose();

  // Twin Sculpted Rolled-Rim Drum Flanges + Radial Ribs
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [L.rFlange * 0.88, -0.014 * S], [L.rFlange, -0.020 * S],
    [L.rFlange, 0.020 * S], [L.rFlange * 0.88, 0.014 * S], [0.088 * S, 0.018 * S],
    [0.088 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(24, 16)));
  flangeGeo.rotateZ(-Math.PI * 0.5);

  const ribGeo = makeRoundedBox(0.018 * S, L.rFlange * 0.68, 0.026 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const fTag = sgn > 0 ? 'l' : 'r';
    const flange = markNamedPart(makeMesh(`reel_drum_flange_${fTag}`, flangeGeo, matFlange));
    flange.position.set(sgn * (L.drumHalfW - 0.012 * S), 0, 0);
    if (sgn < 0) flange.rotation.y = Math.PI;
    rotorPivot.add(flange);

    for (let r = 0; r < 3; r++) {
      const ang = (r * Math.PI) / 3;
      const rib = makeMesh(`reel_flange_rib_${fTag}_${r + 1}`, ribGeo, matSteel);
      rib.position.set(sgn * (L.drumHalfW + 0.005 * S), 0, 0);
      rib.rotation.x = ang;
      rotorPivot.add(rib);
    }
  }
  flangeGeo.dispose();
  ribGeo.dispose();

  // Layered Coiled Heavy-Duty Tactical Hose (Inner + Outer Layer)
  const hoseSpan = L.drumW - 0.068 * S;
  const innerCoilR = L.rCore + L.rHose * 0.92;
  const outerCoilR = innerCoilR + L.rHose * 1.72;
  const innerTorusGeo = new THREE.TorusGeometry(innerCoilR, L.rHose, 8, lodSeg(22, 14));
  innerTorusGeo.rotateY(Math.PI * 0.5);
  const outerTorusGeo = new THREE.TorusGeometry(outerCoilR, L.rHose * 0.96, 8, lodSeg(24, 16));
  outerTorusGeo.rotateY(Math.PI * 0.5);

  for (let i = 0; i < L.coilCount; i++) {
    const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
    const cx = -hoseSpan * 0.5 + t * hoseSpan;
    const innerRing = makeMesh(`reel_hose_inner_${i + 1}`, innerTorusGeo, matHose);
    innerRing.position.set(cx, 0, 0);
    rotorPivot.add(innerRing);

    if (i < L.coilCount - 1) {
      const ox = cx + (hoseSpan / Math.max(1, L.coilCount - 1)) * 0.5;
      const outerRing = makeMesh(`reel_hose_outer_${i + 1}`, outerTorusGeo, matHose);
      outerRing.position.set(ox, 0, 0);
      rotorPivot.add(outerRing);
    }
  }
  innerTorusGeo.dispose();
  outerTorusGeo.dispose();

  // Ratchet Lock Gear + Side Hand-Crank on +X (Left) Hub
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rRatchet, L.rRatchet * 0.80, 0.45),
    0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const ratchet = markNamedPart(makeMesh('reel_ratchet_gear', ratchetGeo, matSteel));
  ratchet.position.set(L.drumHalfW + 0.022 * S, 0, 0);
  rotorPivot.add(ratchet);
  ratchetGeo.dispose();

  const crankX = L.frameX + 0.068 * S;
  const crankLen = 0.21 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, crankLen, 0.044 * S, 0.008 * S, 1, 2.6));
  const crankArm = markNamedPart(makeMesh('reel_crank_arm', crankArmGeo, matSteel));
  crankArm.position.set(crankX, crankLen * 0.42, 0);
  rotorPivot.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.024 * S, 0.015 * S], [0.024 * S, 0.095 * S], [0.018 * S, 0.112 * S], [0, 0.112 * S]
  ], 10));
  crankGripGeo.rotateZ(-Math.PI * 0.5);
  const crankGrip = makeMesh('reel_crank_grip', crankGripGeo, matAccent);
  crankGrip.position.set(crankX + 0.008 * S, crankLen * 0.82, 0);
  rotorPivot.add(crankGrip);
  crankGripGeo.dispose();

  // 7. Optional Docked Tactical Spray Nozzle & Holster (Structure Knob: hasNozzleDock)
  const dockX = -L.frameX - 0.048 * S;
  const dockY = L.skidTopY + 0.24 * S;
  const dockZ = L.fairleadZ - 0.04 * S;

  if (hasNozzleDock) {
    const holsterBracket = makeMesh(
      'reel_nozzle_holster',
      bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.095 * S, 0.012 * S, 1, 2.5)),
      matIron
    );
    holsterBracket.position.set(dockX + 0.015 * S, dockY, dockZ);
    animGroup.add(holsterBracket);

    // Tactical Brass & Rubber Spray Nozzle Seated Vertically-Forward in Holster
    const nozzleBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.095 * S], [0.024 * S, -0.095 * S], [0.032 * S, -0.055 * S],
      [0.030 * S, 0.035 * S], [0.042 * S, 0.055 * S], [0.048 * S, 0.095 * S],
      [0.034 * S, 0.105 * S], [0, 0.105 * S]
    ], lodSeg(14, 10)));
    nozzleBodyGeo.rotateX(Math.PI * 0.5);
    const nozzleBody = markNamedPart(makeMesh('reel_tactical_nozzle', nozzleBodyGeo, matBrass));
    nozzleBody.position.set(dockX - 0.012 * S, dockY + 0.035 * S, dockZ + 0.015 * S);
    animGroup.add(nozzleBody);
    nozzleBodyGeo.dispose();

    const nozzleBumperGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 14);
    const nozzleBumper = makeMesh('reel_nozzle_bumper', nozzleBumperGeo, matRubber);
    nozzleBumper.position.set(dockX - 0.012 * S, dockY + 0.035 * S, dockZ + 0.105 * S);
    animGroup.add(nozzleBumper);
    nozzleBumperGeo.dispose();

    const pistolGrip = makeMesh('reel_nozzle_grip', makeRoundedBox(0.030 * S, 0.11 * S, 0.042 * S, 0.009 * S, 1, 2.5), matRubber);
    pistolGrip.position.set(dockX - 0.012 * S, dockY - 0.040 * S, dockZ - 0.018 * S);
    pistolGrip.rotation.x = 0.24;
    animGroup.add(pistolGrip);

    const bailLever = makeMesh('reel_nozzle_bail', makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.6), matAccent);
    bailLever.position.set(dockX - 0.012 * S, dockY + 0.075 * S, dockZ + 0.025 * S);
    bailLever.rotation.x = -0.35;
    animGroup.add(bailLever);

    // Leader Hose Arc Connecting Front Fairlead to Docked Nozzle Tail
    const leaderHoseGeo = makeTaperedTube([
      [-fairleadHalfW * 0.55, fairleadY, L.fairleadZ - 0.03 * S],
      [-fairleadHalfW * 0.92, fairleadY - 0.02 * S, L.fairleadZ + 0.055 * S],
      [dockX - 0.012 * S, dockY + 0.01 * S, dockZ - 0.14 * S],
      [dockX - 0.012 * S, dockY + 0.035 * S, dockZ - 0.075 * S]
    ], L.rHose * 0.88, { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(10, 8), capEnds: true });
    animGroup.add(makeMesh('reel_leader_hose', leaderHoseGeo, matHoseLeader));
    leaderHoseGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [-portSpanX, L.manifoldY, L.manifoldZ - 0.148 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [portSpanX, L.manifoldY, L.manifoldZ - 0.148 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('nozzle_mount', animGroup, [dockX - 0.012 * S, dockY + 0.035 * S, dockZ + 0.015 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_hose_reel_main',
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