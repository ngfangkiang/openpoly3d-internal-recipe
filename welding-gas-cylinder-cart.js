// Asset: welding_gas_cylinder_cart | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Dual O2/C2H2 cylinders, tubular cart frame, spoked wheels, brass regulators, gauges, hoses & torch.

export const meta = {
  id: 'welding_gas_cylinder_cart',
  name: 'Welding Gas Cylinder Cart',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['welding', 'gas', 'cylinder', 'cart', 'oxyacetylene', 'factory', 'workshop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Oxygen regulator brass gas outlet port for hose or manifold attachment',
    port_b: 'Acetylene regulator brass gas outlet port for hose or manifold attachment',
    top_stack: 'Rear tool tray or upper frame mount for welding accessories and small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_workshop',
      options: ['classic_workshop', 'hazard_yellow', 'navy_shipyard']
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
      min: 0.96,
      max: 1.38,
      step: 0.06
    },
    hasWeldingTorch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasToolBox: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Workshop Oxy-Acetylene',
      values: { colorway: 'classic_workshop', accentColor: '', tankHeight: 1.18, hasWeldingTorch: true, hasToolBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shipyard Cylinders',
      values: { colorway: 'navy_shipyard', accentColor: '', tankHeight: 0.96, hasWeldingTorch: false, hasToolBox: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Hazard Rig',
      values: { colorway: 'hazard_yellow', accentColor: '', tankHeight: 1.38, hasWeldingTorch: true, hasToolBox: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Lit Cart',
      values: { colorway: 'classic_workshop', accentColor: '#00E5FF', tankHeight: 1.24, hasWeldingTorch: true, hasToolBox: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Service Storage Cart',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', tankHeight: 1.08, hasWeldingTorch: false, hasToolBox: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_arc_welder_unit',
    'steel_workshop_workbench',
    'factory_air_compressor',
    'rolling_mechanic_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_workshop', 'hazard_yellow', 'navy_shipyard'], 'classic_workshop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.96, 1.38, 1.18);
  const hasWeldingTorch = options.hasWeldingTorch !== undefined ? Boolean(options.hasWeldingTorch) : true;
  const hasToolBox = options.hasToolBox !== undefined ? Boolean(options.hasToolBox) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasWeldingTorch, hasToolBox, nightMode, scale: S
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
    classic_workshop: { frame: '#2E5C8A', plate: '#3A414A', o2: '#2E7D4F', c2h2: '#A83238', brass: '#D4A24C', chrome: '#C2CDD8', glow: '#FF9E2C' },
    hazard_yellow:    { frame: '#D99B26', plate: '#2E343D', o2: '#2E6F40', c2h2: '#B83333', brass: '#CFA049', chrome: '#B8C4D0', glow: '#FF9E2C' },
    navy_shipyard:    { frame: '#3B4D63', plate: '#2B313B', o2: '#2A7A68', c2h2: '#B24334', brass: '#D4A24C', chrome: '#CBD5E0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_workshop;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plateW = 0.74 * S;
  const plateH = 0.032 * S;
  const plateD = 0.42 * S;
  const plateZ = 0.04 * S;
  const rWheel = 0.155 * S;
  const wheelW = 0.068 * S;
  const axleY = rWheel;
  const axleZ = -0.23 * S;
  const wheelX = plateW * 0.5 + 0.068 * S;
  const railX = 0.345 * S;
  const railZ = -0.135 * S;
  const rTube = 0.019 * S;
  const tankBaseY = plateH - 0.004 * S;
  const tankZ = 0.045 * S;
  const rTankO2 = 0.128 * S;
  const hTankO2 = tankHeight * S;
  const o2X = 0.165 * S;
  const o2TopY = tankBaseY + hTankO2;
  const rTankC2H2 = 0.142 * S;
  const hTankC2H2 = tankHeight * 0.82 * S;
  const c2h2X = -0.155 * S;
  const c2h2TopY = tankBaseY + hTankC2H2;
  const frameTopY = Math.max(hTankO2, 1.05 * S) + 0.08 * S;
  const cradleMidY = tankBaseY + hTankC2H2 * 0.56;
  const cradleLowY = tankBaseY + hTankC2H2 * 0.24;
  const rGauge = 0.042 * S;
  const rValve = 0.056 * S;

  const L = strictLayout({
    S, plateW, plateH, plateD, plateZ, rWheel, wheelW, axleY, axleZ, wheelX,
    railX, railZ, rTube, tankBaseY, tankZ, rTankO2, hTankO2, o2X, o2TopY,
    rTankC2H2, hTankC2H2, c2h2X, c2h2TopY, frameTopY, cradleMidY, cradleLowY,
    rGauge, rValve
  });

  const smooth = roleProfile.smoothness || 2.45;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const matFrame = makeMat('mat_cart_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, weathering: wPreset
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.plate, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines', weathering: wPreset
  });
  const matTankO2 = makeMat('mat_tank_o2', 'primary_surface', {
    color: pal.o2, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68, weathering: wPreset
  });
  const matTankC2H2 = makeMat('mat_tank_c2h2', 'secondary_trim', {
    color: pal.c2h2, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68, weathering: wPreset
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matChrome = makeMat('mat_cart_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_cart_copper', 'metal_hardware', {
    color: '#C87242', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_cart_grip', 'secondary_trim', {
    color: '#2A2F38', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matTire = makeMat('mat_cart_tire', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matRim = makeMat('mat_cart_rim', 'metal_hardware', {
    color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matValveWheel = makeMat('mat_valve_wheel', 'metal_hardware', {
    color: '#343A44', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matHoseO2 = makeMat('mat_hose_o2', 'cloth_accent', {
    color: '#2F8F54', roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matHoseC2H2 = makeMat('mat_hose_c2h2', 'cloth_accent', {
    color: '#C23B3B', roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cart_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGaugeDial = makeCanvasDecal('mat_cart_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252A33';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93838';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.20);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#252A33';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR / PSI', w * 0.5, h * 0.74, w * 0.58);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#252A33';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });

  const matO2Decal = makeCanvasDecal('mat_o2_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E5B3A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.72, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.66);
    ctx2d.lineTo(w * 0.28, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2', w * 0.5, h * 0.50, w * 0.36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OXYGEN', w * 0.5, h * 0.86, w * 0.80);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.12 });

  const matC2H2Decal = makeCanvasDecal('mat_c2h2_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#7D2024';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E03C31';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.72, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.66);
    ctx2d.lineTo(w * 0.28, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLAM', w * 0.5, h * 0.48, w * 0.36);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ACETYLENE', w * 0.5, h * 0.86, w * 0.82);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.12 });

  const matHazardDecal = makeCanvasDecal('mat_cart_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E222A';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 32, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.60, w * 0.62);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_workshop;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.frame);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.plate);
    if (matByName.mat_tank_o2) matByName.mat_tank_o2.color.set(p.o2);
    if (matByName.mat_tank_c2h2) matByName.mat_tank_c2h2.color.set(p.c2h2);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_chrome) matByName.mat_cart_chrome.color.set(p.chrome);
    if (matByName.mat_cart_lamp_glow) {
      matByName.mat_cart_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_lamp_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_cart_lamp_glow, gHex, 1.55);
    }
    if (matByName.mat_cart_gauge_dial) {
      setDayEmissive(matByName.mat_cart_gauge_dial, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_cart_gauge_dial, gHex, 0.95);
    }
  });

  // --- 1. Base Toe-Plate, Front Lip & Rear Axle Brackets ---
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010 * S, 2, smooth));
  const basePlate = markNamedPart(makeMesh('cart_base_plate', basePlateGeo, matSteel));
  basePlate.position.set(0, L.plateH * 0.5, L.plateZ);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW - 0.04 * S, 0.014 * S, 0.065 * S, 0.005 * S, 1, 2.5));
  const frontLip = makeMesh('cart_front_bevel_lip', frontLipGeo, matSteel);
  frontLip.position.set(0, 0.009 * S, L.plateZ + L.plateD * 0.5 + 0.022 * S);
  frontLip.rotation.x = 0.14;
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, L.plateD - 0.06 * S, 0.006 * S, 1, 2.5));
  const tankDivider = makeMesh('cart_tank_divider', dividerGeo, matFrame);
  tankDivider.position.set(0.006 * S, L.plateH + 0.020 * S, L.plateZ);
  animGroup.add(tankDivider);
  dividerGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.145 * S, 0.155 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gusset = makeMesh(`cart_axle_gusset_${tag}`, gussetGeo, matSteel);
    gusset.position.set(sx * (L.railX - 0.012 * S), L.plateH + 0.072 * S, L.railZ - 0.055 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  makeStrutBetween('cart_rear_axle_shaft', [-L.wheelX, L.axleY, L.axleZ], [L.wheelX, L.axleY, L.axleZ], 0.018 * S, matChrome, {
    embed: 0.02 * S, radialSeg: 10, parent: animGroup
  });

  // --- 2. Tubular Steel Cart Frame, Push Handle, Cradle Bands & Safety Bar ---
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railPts = [
      [sx * L.railX, L.plateH - 0.006 * S, L.railZ],
      [sx * L.railX, L.frameTopY * 0.52, L.railZ],
      [sx * L.railX, L.frameTopY * 0.88, L.railZ - 0.012 * S],
      [sx * L.railX, L.frameTopY, L.railZ - 0.065 * S],
      [sx * L.railX, L.frameTopY + 0.045 * S, L.railZ - 0.165 * S]
    ];
    const railGeo = makeTaperedTube(railPts, L.rTube, 20, 10, { capEnds: true });
    const railMesh = markNamedPart(makeMesh(`cart_frame_rail_${tag}`, railGeo, matFrame));
    animGroup.add(railMesh);
    railGeo.dispose();

    const gripPts = [
      [sx * L.railX, L.frameTopY + 0.036 * S, L.railZ - 0.135 * S],
      [sx * L.railX, L.frameTopY + 0.049 * S, L.railZ - 0.245 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, L.rTube * 1.38, 8, 10, { capEnds: true });
    animGroup.add(makeMesh(`cart_handle_grip_${tag}`, gripGeo, matGrip));
    gripGeo.dispose();

    makeStrutBetween(
      `cart_axle_brace_${tag}`,
      [sx * L.railX, L.cradleLowY + 0.14 * S, L.railZ],
      [sx * (L.railX - 0.006 * S), L.axleY, L.axleZ],
      0.015 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  makeStrutBetween(
    'cart_handle_crossbar',
    [-L.railX, L.frameTopY + 0.042 * S, L.railZ - 0.155 * S],
    [L.railX, L.frameTopY + 0.042 * S, L.railZ - 0.155 * S],
    L.rTube * 0.92, matFrame, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
  );

  const upperBackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 + 0.016 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const upperBackBar = markNamedPart(makeMesh('cart_upper_crossplate', upperBackBarGeo, matSteel));
  upperBackBar.position.set(0, L.frameTopY - 0.12 * S, L.railZ - 0.018 * S);
  animGroup.add(upperBackBar);
  upperBackBarGeo.dispose();

  mountSurfaceDecal('cart_hazard_stencil', upperBackBar, matHazardDecal, [0.46 * S, 0.056 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  for (const [bIdx, by] of [[1, L.cradleLowY], [2, L.cradleMidY]]) {
    const cradlePts = [
      [-L.railX, by, L.railZ],
      [-L.railX * 0.72, by, L.railZ + 0.048 * S],
      [-0.06 * S, by, L.railZ + 0.032 * S],
      [0.06 * S, by, L.railZ + 0.032 * S],
      [L.railX * 0.72, by, L.railZ + 0.048 * S],
      [L.railX, by, L.railZ]
    ];
    const cGeo = makeTaperedTube(cradlePts, 0.015 * S, 18, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true });
    animGroup.add(makeMesh(`cart_rear_cradle_${bIdx}`, cGeo, matSteel));
    cGeo.dispose();
  }

  const safetyZ = L.tankZ + L.rTankC2H2 + 0.028 * S;
  const safetyPts = [
    [-L.railX, L.cradleMidY, L.railZ],
    [-L.railX, L.cradleMidY, safetyZ - 0.02 * S],
    [-L.railX * 0.80, L.cradleMidY, safetyZ],
    [L.railX * 0.80, L.cradleMidY, safetyZ],
    [L.railX, L.cradleMidY, safetyZ - 0.02 * S],
    [L.railX, L.cradleMidY, L.railZ]
  ];
  const safetyGeo = makeTaperedTube(safetyPts, 0.014 * S, 24, 8, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0], capEnds: true });
  animGroup.add(markNamedPart(makeMesh('cart_safety_retainer', safetyGeo, matSteel)));
  safetyGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  const latchMesh = makeMesh('cart_safety_latch', latchGeo, matBrass);
  latchMesh.position.set(L.railX + 0.010 * S, L.cradleMidY, safetyZ - 0.045 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // --- 3. Two Heavy-Duty Spoked Wheels (wheel_l_pivot / wheel_r_pivot) ---
  const tireProfile = [
    [L.rWheel * 0.62, -L.wheelW * 0.44],
    [L.rWheel * 0.94, -L.wheelW * 0.48],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.94, L.wheelW * 0.48],
    [L.rWheel * 0.62, L.wheelW * 0.44],
    [L.rWheel * 0.62, -L.wheelW * 0.44]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 22);
  tireGeo.rotateZ(Math.PI * 0.5);

  const rimGeo = makeLatheProfile([
    [0, -L.wheelW * 0.36],
    [L.rWheel * 0.65, -L.wheelW * 0.36],
    [L.rWheel * 0.65, L.wheelW * 0.36],
    [0, L.wheelW * 0.36]
  ], 18);
  rimGeo.rotateZ(Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, -L.wheelW * 0.52],
    [0.032 * S, -L.wheelW * 0.52],
    [0.036 * S, -L.wheelW * 0.36],
    [0.036 * S, L.wheelW * 0.36],
    [0.032 * S, L.wheelW * 0.52],
    [0, L.wheelW * 0.52]
  ], 10);
  hubCapGeo.rotateZ(Math.PI * 0.5);

  const spokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 1.20, 0.022 * S, 0.005 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    wheelPivot.add(makeMesh(`cart_tire_${tag}`, tireGeo, matTire));
    wheelPivot.add(makeMesh(`cart_rim_${tag}`, rimGeo, matRim));
    wheelPivot.add(makeMesh(`cart_hub_${tag}`, hubCapGeo, matChrome));
    for (let sp = 0; sp < 3; sp++) {
      const spoke = makeMesh(`cart_spoke_${tag}_${sp + 1}`, spokeGeo, matSteel);
      spoke.rotation.x = (sp * Math.PI) / 3;
      wheelPivot.add(spoke);
    }
  }
  tireGeo.dispose(); rimGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose();

  // --- 4. Dual Gas Cylinders (Tall Oxygen + Stocky Acetylene) ---
  const o2BodyH = L.hTankO2 * 0.78;
  const o2Geo = makeLatheProfile([
    [0, 0],
    [L.rTankO2 * 0.95, 0],
    [L.rTankO2, 0.025 * S],
    [L.rTankO2, o2BodyH],
    [L.rTankO2 * 0.94, o2BodyH + L.hTankO2 * 0.07],
    [L.rTankO2 * 0.72, o2BodyH + L.hTankO2 * 0.14],
    [L.rTankO2 * 0.34, L.hTankO2 - 0.026 * S],
    [L.rTankO2 * 0.28, L.hTankO2],
    [0, L.hTankO2]
  ], 22);
  const o2Mesh = markNamedPart(makeMesh('cylinder_oxygen', o2Geo, matTankO2));
  o2Mesh.position.set(L.o2X, L.tankBaseY, L.tankZ);
  animGroup.add(o2Mesh);
  o2Geo.dispose();

  const c2BodyH = L.hTankC2H2 * 0.76;
  const c2Geo = makeLatheProfile([
    [0, 0],
    [L.rTankC2H2 * 0.94, 0],
    [L.rTankC2H2, 0.028 * S],
    [L.rTankC2H2, c2BodyH],
    [L.rTankC2H2 * 0.93, c2BodyH + L.hTankC2H2 * 0.08],
    [L.rTankC2H2 * 0.70, c2BodyH + L.hTankC2H2 * 0.16],
    [L.rTankC2H2 * 0.34, L.hTankC2H2 - 0.024 * S],
    [L.rTankC2H2 * 0.28, L.hTankC2H2],
    [0, L.hTankC2H2]
  ], 22);
  const c2Mesh = markNamedPart(makeMesh('cylinder_acetylene', c2Geo, matTankC2H2));
  c2Mesh.position.set(L.c2h2X, L.tankBaseY, L.tankZ);
  animGroup.add(c2Mesh);
  c2Geo.dispose();

  mountSurfaceDecal('o2_front_placard', o2Mesh, matO2Decal, [0.145 * S, 0.165 * S], {
    face: '+z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('c2h2_front_placard', c2Mesh, matC2H2Decal, [0.155 * S, 0.160 * S], {
    face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // --- 5. Brass Valves, Top Rotary Handwheels, Regulators & Dual Pressure Gauges ---
  const neckCollarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.028 * S], [0.034 * S, 0.036 * S],
    [0.032 * S, 0.095 * S], [0.022 * S, 0.108 * S], [0, 0.108 * S]
  ], 14);
  const regBodyGeo = makeLatheProfile([
    [0, -0.028 * S], [0.038 * S, -0.028 * S], [0.042 * S, 0],
    [0.038 * S, 0.028 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  regBodyGeo.rotateX(Math.PI * 0.5);

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rGauge, -0.018 * S], [L.rGauge, 0.018 * S], [0, 0.018 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);

  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 16);
  valveRimGeo.rotateX(Math.PI * 0.5);
  const valveSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const valveNutGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 8);
  const tHandleGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);

  const tankConfigs = [
    { key: 'o2', pivotName: 'rotor_pivot', x: L.o2X, topY: L.o2TopY, dir: 1 },
    { key: 'c2h2', pivotName: 'valve_c2h2_pivot', x: L.c2h2X, topY: L.c2h2TopY, dir: -1 }
  ];

  for (const cfg of tankConfigs) {
    const collar = markNamedPart(makeMesh(`valve_collar_${cfg.key}`, neckCollarGeo, matBrass));
    collar.position.set(cfg.x, cfg.topY - 0.010 * S, L.tankZ);
    animGroup.add(collar);

    const vPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.x, cfg.topY + 0.112 * S, L.tankZ], {
      role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    vPivot.add(makeMesh(`valve_rim_${cfg.key}`, valveRimGeo, matValveWheel));
    const vs1 = makeMesh(`valve_spoke1_${cfg.key}`, valveSpokeGeo, matValveWheel);
    const vs2 = makeMesh(`valve_spoke2_${cfg.key}`, valveSpokeGeo, matValveWheel);
    vs2.rotation.y = Math.PI * 0.5;
    vPivot.add(vs1, vs2, makeMesh(`valve_nut_${cfg.key}`, valveNutGeo, matBrass));

    const regX = cfg.x + cfg.dir * 0.062 * S;
    const regY = cfg.topY + 0.058 * S;
    const regZ = L.tankZ + 0.036 * S;
    makeStrutBetween(`reg_stem_${cfg.key}`, [cfg.x, regY, L.tankZ], [regX, regY, regZ], 0.012 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const regBody = markNamedPart(makeMesh(`regulator_body_${cfg.key}`, regBodyGeo, matBrass));
    regBody.position.set(regX, regY, regZ);
    animGroup.add(regBody);

    const tScrew = makeMesh(`reg_t_handle_${cfg.key}`, tHandleGeo, matChrome);
    tScrew.position.set(regX, regY, regZ + 0.048 * S);
    animGroup.add(tScrew);

    for (const [gIdx, gOffX, gOffY] of [[1, -0.044 * S, 0.072 * S], [2, 0.044 * S, 0.072 * S]]) {
      const gx = regX + gOffX;
      const gy = regY + gOffY;
      makeStrutBetween(`gauge_stem_${cfg.key}_${gIdx}`, [regX, regY + 0.015 * S, regZ], [gx, gy - 0.025 * S, regZ], 0.008 * S, matBrass, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });
      const gHousing = makeMesh(`gauge_housing_${cfg.key}_${gIdx}`, gaugeBodyGeo, matBrass);
      gHousing.position.set(gx, gy, regZ);
      animGroup.add(gHousing);
      mountSurfaceDecal(`gauge_dial_${cfg.key}_${gIdx}`, gHousing, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
      });
    }
  }
  neckCollarGeo.dispose(); regBodyGeo.dispose(); gaugeBodyGeo.dispose();
  valveRimGeo.dispose(); valveSpokeGeo.dispose(); valveNutGeo.dispose(); tHandleGeo.dispose();

  // --- 6. Clip-On Magnetic Workshop Inspection Lamp (nightMode focal accent) ---
  const lampX = -L.railX - 0.014 * S;
  const lampY = L.frameTopY - 0.05 * S;
  const lampZ = L.railZ - 0.018 * S;
  const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.068 * S, 0.064 * S, 0.010 * S, 1, 2.5));
  const lampBody = markNamedPart(makeMesh('cart_work_lamp_body', lampBodyGeo, matSteel));
  lampBody.position.set(lampX, lampY, lampZ);
  animGroup.add(lampBody);
  lampBodyGeo.dispose();

  const lampLensGeo = makeLatheProfile([[0, -0.008 * S], [0.022 * S, -0.008 * S], [0.020 * S, 0.010 * S], [0, 0.010 * S]], 12);
  lampLensGeo.rotateX(Math.PI * 0.5);
  const lampLens = makeMesh('cart_work_lamp_lens', lampLensGeo, matGlow, false);
  lampLens.position.set(lampX, lampY, lampZ + 0.034 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // --- 7. Structure Knob 1: Welding Torch Holster, Oxy-Acetylene Torch & Twin Coiled Hoses ---
  if (hasWeldingTorch) {
    const hookX = L.railX + 0.055 * S;
    const hookY = L.frameTopY - 0.24 * S;
    const hookPts = [
      [L.railX, hookY, L.railZ],
      [hookX, hookY, L.railZ + 0.02 * S],
      [hookX + 0.025 * S, hookY + 0.032 * S, L.railZ + 0.045 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 10, 8, { capEnds: true });
    animGroup.add(makeMesh('cart_hose_hook', hookGeo, matSteel));
    hookGeo.dispose();

    const holsterX = L.railX + 0.048 * S;
    const holsterY = L.cradleMidY + 0.06 * S;
    const holsterZ = L.railZ + 0.08 * S;
    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.145 * S, 0.062 * S, 0.010 * S, 1, 2.5));
    const holster = markNamedPart(makeMesh('cart_torch_holster', holsterGeo, matSteel));
    holster.position.set(holsterX, holsterY, holsterZ);
    animGroup.add(holster);
    holsterGeo.dispose();

    makeStrutBetween('cart_holster_bracket', [L.railX, holsterY, L.railZ], [holsterX, holsterY, holsterZ], 0.012 * S, matSteel, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const torchGripGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.021 * S, 0.02 * S], [0.021 * S, 0.16 * S], [0.016 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const torchGrip = markNamedPart(makeMesh('welding_torch_handle', torchGripGeo, matBrass));
    torchGrip.position.set(holsterX, holsterY + 0.04 * S, holsterZ);
    animGroup.add(torchGrip);
    torchGripGeo.dispose();

    const torchNeckPts = [
      [holsterX, holsterY + 0.21 * S, holsterZ],
      [holsterX + 0.010 * S, holsterY + 0.34 * S, holsterZ + 0.025 * S],
      [holsterX + 0.032 * S, holsterY + 0.37 * S, holsterZ + 0.075 * S]
    ];
    const torchNeckGeo = makeTaperedTube(torchNeckPts, [0.011 * S, 0.009 * S, 0.008 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh('welding_torch_neck', torchNeckGeo, matChrome));
    torchNeckGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.010 * S, 0.032 * S], [0.006 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const nozzle = makeMesh('welding_torch_nozzle', nozzleGeo, matCopper);
    nozzle.position.set(holsterX + 0.032 * S, holsterY + 0.365 * S, holsterZ + 0.078 * S);
    nozzle.rotation.x = Math.PI * 0.42;
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const o2HosePts = [
      [L.o2X + 0.062 * S, L.o2TopY + 0.040 * S, L.tankZ + 0.036 * S],
      [hookX + 0.010 * S, hookY + 0.018 * S, L.railZ + 0.035 * S],
      [hookX + 0.022 * S, L.cradleLowY + 0.16 * S, L.railZ + 0.045 * S],
      [hookX + 0.016 * S, L.cradleLowY + 0.04 * S, L.railZ + 0.095 * S],
      [holsterX, holsterY - 0.055 * S, holsterZ]
    ];
    const o2HoseGeo = makeTaperedTube(o2HosePts, 0.011 * S, 24, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('hose_oxygen_line', o2HoseGeo, matHoseO2)));
    o2HoseGeo.dispose();

    const c2HosePts = [
      [L.c2h2X - 0.062 * S, L.c2h2TopY + 0.040 * S, L.tankZ + 0.036 * S],
      [0, L.cradleMidY + 0.24 * S, L.railZ - 0.032 * S],
      [hookX - 0.012 * S, hookY + 0.010 * S, L.railZ + 0.022 * S],
      [hookX + 0.002 * S, L.cradleLowY + 0.12 * S, L.railZ + 0.060 * S],
      [holsterX - 0.012 * S, holsterY - 0.055 * S, holsterZ - 0.010 * S]
    ];
    const c2HoseGeo = makeTaperedTube(c2HosePts, 0.011 * S, 26, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('hose_acetylene_line', c2HoseGeo, matHoseC2H2)));
    c2HoseGeo.dispose();
  }

  // --- 8. Structure Knob 2: Rear Steel Welding Tool Box & Filler Rod Canister ---
  if (hasToolBox) {
    const boxW = 0.56 * S;
    const boxH = 0.15 * S;
    const boxD = 0.14 * S;
    const boxY = L.cradleMidY + 0.04 * S;
    const boxZ = L.railZ - boxD * 0.5 - 0.014 * S;
    const boxGeo = makeRecessedPanel(boxW, boxH, boxD, 0.022 * S, boxH * 0.72, 0.008 * S, { upAxis: '+y' });
    const toolBox = markNamedPart(makeMesh('cart_rear_toolbox', boxGeo, matFrame));
    toolBox.position.set(0, boxY, boxZ);
    animGroup.add(toolBox);
    boxGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW + 0.012 * S, 0.024 * S, boxD + 0.012 * S, 0.006 * S, 1, 2.5));
    const toolLid = makeMesh('cart_toolbox_lid', lidGeo, matSteel);
    toolLid.position.set(0, boxY + boxH * 0.5 + 0.012 * S, boxZ);
    animGroup.add(toolLid);
    lidGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    const clasp = makeMesh('cart_toolbox_clasp', claspGeo, matBrass);
    clasp.position.set(0, boxY + boxH * 0.34, boxZ - boxD * 0.5 - 0.008 * S);
    animGroup.add(clasp);
    claspGeo.dispose();

    const canisterGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.034 * S, 0.22 * S], [0.028 * S, 0.23 * S], [0, 0.23 * S]
    ], 12);
    const canister = makeMesh('cart_rod_canister', canisterGeo, matSteel);
    canister.position.set(-0.22 * S, boxY - 0.22 * S, boxZ + 0.01 * S);
    animGroup.add(canister);
    canisterGeo.dispose();

    const rodGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.14 * S], [0, 0.14 * S]], 6);
    for (const [ri, rx, rz] of [[1, -0.010, 0.006], [2, 0.008, -0.006], [3, 0.002, 0.010]]) {
      const rod = makeMesh(`cart_filler_rod_${ri}`, rodGeo, matCopper);
      rod.position.set(-0.22 * S + rx * S, boxY - 0.04 * S, boxZ + 0.01 * S + rz * S);
      rod.rotation.z = (ri - 2) * 0.09;
      animGroup.add(rod);
    }
    rodGeo.dispose();
  }

  // --- 9. Hardware Interface Sockets & Analytical Collider ---
  addSocket('port_a', animGroup, [L.o2X + 0.062 * S, L.o2TopY + 0.032 * S, L.tankZ + 0.036 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.c2h2X - 0.062 * S, L.c2h2TopY + 0.032 * S, L.tankZ + 0.036 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, hasToolBox ? L.cradleMidY + 0.14 * S : L.frameTopY - 0.08 * S, L.railZ - 0.08 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_welding_cart_main',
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