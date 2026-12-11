// Asset: oxy_acetylene_torch_cart | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'oxy_acetylene_torch_cart',
  name: 'Oxy-Acetylene Torch Cart',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'welding_station', 'customizable_colorway'],
  sceneTags: ['welding', 'torch', 'oxy_acetylene', 'gas_cylinder', 'cart', 'factory', 'workshop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Oxygen regulator outlet manifold port for gas hose coupling',
    port_b: 'Acetylene regulator outlet manifold port for gas hose coupling',
    top_stack: 'Side welding-rod caddy tray surface for small tools or flux tins',
    custom_torch_tip: 'Brass cutting torch nozzle tip for flame or spark VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_classic',
      options: ['industrial_classic', 'hazard_workshop', 'marine_offshore']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.84,
      max: 1.18,
      step: 0.04
    },
    hasToolCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCage: {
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
      label: 'Classic Shop Torch Cart',
      values: { colorway: 'industrial_classic', accentColor: '', tankHeight: 1.02, hasToolCaddy: true, hasSafetyCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Rig',
      values: { colorway: 'hazard_workshop', accentColor: '', tankHeight: 0.84, hasToolCaddy: false, hasSafetyCage: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Heavy Offshore Welding Cart',
      values: { colorway: 'marine_offshore', accentColor: '', tankHeight: 1.18, hasToolCaddy: true, hasSafetyCage: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Lit Torch',
      values: { colorway: 'industrial_classic', accentColor: '#00E5FF', tankHeight: 1.06, hasToolCaddy: true, hasSafetyCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Frame Workshop Cart',
      values: { colorway: 'hazard_workshop', accentColor: '#FF9E2C', tankHeight: 0.94, hasToolCaddy: true, hasSafetyCage: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_arc_welder_unit',
    'heavy_steel_workbench',
    'workshop_tool_cabinet',
    'factory_air_compressor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_classic', 'hazard_workshop', 'marine_offshore'], 'industrial_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.84, 1.18, 1.02);
  const hasToolCaddy = options.hasToolCaddy !== undefined ? Boolean(options.hasToolCaddy) : true;
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasToolCaddy, hasSafetyCage, nightMode, scale: S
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
    industrial_classic: {
      frame: '#3A414A',
      o2Tank: '#2F7D4C',
      acTank: '#9E2A38',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      rubber: '#282C34',
      hoseO2: '#2E8B57',
      hoseAc: '#C93B4B',
      caddy: '#4E5866',
      glow: '#00E5FF'
    },
    hazard_workshop: {
      frame: '#D99B26',
      o2Tank: '#2A6F97',
      acTank: '#B83232',
      brass: '#E0B152',
      steel: '#C4CED8',
      rubber: '#24272E',
      hoseO2: '#2F855A',
      hoseAc: '#D64545',
      caddy: '#383F4A',
      glow: '#FF9E2C'
    },
    marine_offshore: {
      frame: '#2C4A63',
      o2Tank: '#3B8C5A',
      acTank: '#A83244',
      brass: '#D8A84E',
      steel: '#CBD6E2',
      rubber: '#232830',
      hoseO2: '#287D52',
      hoseAc: '#C43848',
      caddy: '#3F5C75',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheel = 0.165 * S;
  const tireW = 0.068 * S;
  const deckY = 0.056 * S;
  const deckThick = 0.028 * S;
  const deckW = 0.62 * S;
  const deckD = 0.36 * S;
  const deckZ = 0.06 * S;
  const axleZ = -0.155 * S;
  const wheelTrackHalf = 0.365 * S;

  const rO2 = 0.114 * S;
  const hO2 = tankHeight * S;
  const rAc = 0.130 * S;
  const hAc = tankHeight * 0.80 * S;
  const tankGap = 0.042 * S;
  const o2X = (rAc + tankGap * 0.5) * 0.5 + 0.068 * S;
  const acX = -(rO2 + tankGap * 0.5) * 0.5 - 0.068 * S;
  const tankZ = 0.055 * S;
  const tankBaseY = deckY + deckThick * 0.5 - 0.004 * S;

  const railHalfW = 0.275 * S;
  const railZ = -0.105 * S;
  const rFrame = 0.019 * S;
  const handleTopY = Math.max(hO2 + 0.24 * S, 1.18 * S);
  const rGauge = 0.036 * S;
  const rValve = 0.044 * S;
  const rHose = 0.011 * S;

  const L = strictLayout({
    S,
    rWheel, tireW, deckY, deckThick, deckW, deckD, deckZ, axleZ, wheelTrackHalf,
    rO2, hO2, rAc, hAc, tankGap, o2X, acX, tankZ, tankBaseY,
    railHalfW, railZ, rFrame, handleTopY, rGauge, rValve, rHose,
    hasToolCaddy, hasSafetyCage
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matFrame = makeMat('mat_cart_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matO2 = makeMat('mat_tank_oxygen', 'primary_surface', {
    color: pal.o2Tank, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.58
  });
  const matAc = makeMat('mat_tank_acetylene', 'primary_surface', {
    color: pal.acTank, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.54
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_steel_bright', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_valve_wheel', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matWheelTire = makeMat('mat_wheel_tire', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matWheelRim = makeMat('mat_wheel_rim', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matHoseO2 = makeMat('mat_hose_o2', 'cloth_accent', {
    color: pal.hoseO2, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
  });
  const matHoseAc = makeMat('mat_hose_ac', 'cloth_accent', {
    color: pal.hoseAc, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
  });
  const matCaddy = makeMat('mat_tool_caddy', 'secondary_trim', {
    color: pal.caddy, roughness: 0.48, metalness: 0.32, hdrMetalness: 0.62, microKind: 'panel_lines'
  });
  const matGlow = makeMat('mat_torch_flame', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_tank_oxygen) matByName.mat_tank_oxygen.color.set(p.o2Tank);
    if (matByName.mat_tank_acetylene) matByName.mat_tank_acetylene.color.set(p.acTank);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.brass);
    if (matByName.mat_steel_bright) matByName.mat_steel_bright.color.set(p.steel);
    if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.steel);
    if (matByName.mat_hose_o2) matByName.mat_hose_o2.color.set(p.hoseO2);
    if (matByName.mat_hose_ac) matByName.mat_hose_ac.color.set(p.hoseAc);
    if (matByName.mat_tool_caddy) matByName.mat_tool_caddy.color.set(p.caddy);
    if (matByName.mat_torch_flame) {
      matByName.mat_torch_flame.color.set(gHex);
      setDayEmissive(matByName.mat_torch_flame, gHex, 0.24);
      setNightEmissive(matByName.mat_torch_flame, gHex, 1.55);
    }
  });

  // --- 1. Base Toe-Plate, Front Rest Feet & Rear Axle Assembly ---
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.008 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('cart_toe_plate', deckGeo, matFrame));
  deckMesh.position.set(0, L.deckY, L.deckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.012 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, smooth));
  const frontLip = makeMesh('cart_front_lip', lipGeo, matFrame);
  frontLip.position.set(0, L.deckY + L.deckThick * 0.5 + 0.006 * S, L.deckZ + L.deckD * 0.5 - 0.012 * S);
  animGroup.add(frontLip);
  lipGeo.dispose();

  const sideLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, L.deckD - 0.02 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const sLip = makeMesh(`cart_side_lip_${sx > 0 ? 'l' : 'r'}`, sideLipGeo, matFrame);
    sLip.position.set(sx * (L.deckW * 0.5 - 0.011 * S), L.deckY + 0.022 * S, L.deckZ);
    animGroup.add(sLip);
  }
  sideLipGeo.dispose();

  const footLegH = L.deckY - L.deckThick * 0.5 + 0.008 * S;
  const footLegGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.018 * S], [0.018 * S, footLegH], [0, footLegH]
  ], 10);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const fx = sx * (L.deckW * 0.36);
    const fz = L.deckZ + L.deckD * 0.32;
    const fLeg = makeMesh(`cart_front_leg_${sx > 0 ? 'l' : 'r'}`, footLegGeo, matFrame);
    fLeg.position.set(fx, 0.012 * S, fz);
    const fPad = makeMesh(`cart_front_foot_${sx > 0 ? 'l' : 'r'}`, footPadGeo, matRubber);
    fPad.position.set(fx, 0, fz);
    animGroup.add(fLeg, fPad);
  }
  footLegGeo.dispose();
  footPadGeo.dispose();

  // Rear axle shaft and mounting gussets
  const axleShaft = markNamedPart(makeStrutBetween(
    'cart_rear_axle',
    [-L.wheelTrackHalf, L.rWheel, L.axleZ],
    [L.wheelTrackHalf, L.rWheel, L.axleZ],
    0.017 * S,
    matSteel,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  ));

  const bracketShape = [
    [-0.045 * S, -0.02 * S],
    [0.095 * S, -0.02 * S],
    [0.095 * S, 0.035 * S],
    [0.015 * S, L.rWheel - L.deckY + 0.025 * S],
    [-0.045 * S, L.rWheel - L.deckY + 0.025 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketShape, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`cart_axle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matFrame);
    brk.position.set(sx * (L.railHalfW - 0.012 * S), L.deckY + 0.004 * S, L.axleZ);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  // --- 2. Articulated Heavy-Duty Spoked Rubber Wheels ---
  const tireGeo = makeLatheProfile([
    [L.rWheel * 0.64, -L.tireW * 0.44],
    [L.rWheel * 0.88, -L.tireW * 0.50],
    [L.rWheel, -L.tireW * 0.34],
    [L.rWheel, L.tireW * 0.34],
    [L.rWheel * 0.88, L.tireW * 0.50],
    [L.rWheel * 0.64, L.tireW * 0.44],
    [L.rWheel * 0.64, -L.tireW * 0.44]
  ], 24);
  tireGeo.rotateZ(-Math.PI * 0.5);

  const rimGeo = makeLatheProfile([
    [0, -L.tireW * 0.36],
    [L.rWheel * 0.66, -L.tireW * 0.36],
    [L.rWheel * 0.66, -L.tireW * 0.20],
    [L.rWheel * 0.24, -L.tireW * 0.20],
    [L.rWheel * 0.24, L.tireW * 0.20],
    [L.rWheel * 0.66, L.tireW * 0.20],
    [L.rWheel * 0.66, L.tireW * 0.36],
    [0, L.tireW * 0.36]
  ], 18);
  rimGeo.rotateZ(-Math.PI * 0.5);

  const spokeGeo = makeRoundedBox(L.tireW * 0.44, L.rWheel * 1.18, 0.024 * S, 0.005 * S, 1, 2.5);
  const hubCapGeo = makeLatheProfile([
    [0, -L.tireW * 0.54], [0.036 * S, -L.tireW * 0.54], [0.040 * S, -L.tireW * 0.32],
    [0.040 * S, L.tireW * 0.32], [0.036 * S, L.tireW * 0.54], [0, L.tireW * 0.54]
  ], 12);
  hubCapGeo.rotateZ(-Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelTrackHalf, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    wheelPivot.add(makeMesh(`cart_tire_${tag}`, tireGeo, matWheelTire));
    wheelPivot.add(makeMesh(`cart_rim_${tag}`, rimGeo, matWheelRim));
    wheelPivot.add(makeMesh(`cart_hub_${tag}`, hubCapGeo, matBrass));
    for (let k = 0; k < 3; k++) {
      const sp = makeMesh(`cart_wheel_spoke_${tag}_${k + 1}`, spokeGeo, matWheelRim);
      sp.rotation.x = (k * Math.PI) / 3;
      wheelPivot.add(sp);
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  spokeGeo.dispose();
  hubCapGeo.dispose();

  // --- 3. Tubular Steel Cart Frame, Backrest & Ergonomic Push Handle ---
  const handleBackZ = L.railZ - 0.145 * S;
  const framePts = [
    [-L.railHalfW, L.deckY, L.railZ],
    [-L.railHalfW, L.handleTopY - 0.14 * S, L.railZ],
    [-L.railHalfW, L.handleTopY - 0.04 * S, L.railZ - 0.065 * S],
    [-L.railHalfW * 0.86, L.handleTopY, handleBackZ],
    [0, L.handleTopY, handleBackZ - 0.012 * S],
    [L.railHalfW * 0.86, L.handleTopY, handleBackZ],
    [L.railHalfW, L.handleTopY - 0.04 * S, L.railZ - 0.065 * S],
    [L.railHalfW, L.handleTopY - 0.14 * S, L.railZ],
    [L.railHalfW, L.deckY, L.railZ]
  ];
  const frameTubeGeo = makeTaperedTube(framePts, L.rFrame, 36, 10, { capEnds: true });
  const frameMesh = markNamedPart(makeMesh('cart_tubular_frame', frameTubeGeo, matFrame));
  animGroup.add(frameMesh);
  frameTubeGeo.dispose();

  // Ribbed rubber push-handle grips
  const gripGeo = makeLatheProfile([
    [0, -0.085 * S], [L.rFrame * 1.38, -0.085 * S], [L.rFrame * 1.46, -0.06 * S],
    [L.rFrame * 1.46, 0.06 * S], [L.rFrame * 1.38, 0.085 * S], [0, 0.085 * S]
  ], 12);
  gripGeo.rotateZ(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`cart_handle_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
    grip.position.set(sx * 0.135 * S, L.handleTopY, handleBackZ - 0.008 * S);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  // Horizontal backrest cross-bars & rear diagonal bracing struts (back_34 detail)
  const crossYs = [L.deckY + 0.24 * S, L.deckY + 0.56 * S, L.deckY + 0.84 * S];
  for (const [ci, cy] of crossYs.entries()) {
    makeStrutBetween(
      `cart_crossbar_${ci + 1}`,
      [-L.railHalfW, cy, L.railZ],
      [L.railHalfW, cy, L.railZ],
      0.014 * S,
      matFrame,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cart_rear_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.railHalfW, L.rWheel + 0.01 * S, L.axleZ + 0.01 * S],
      [sx * L.railHalfW, crossYs[1], L.railZ],
      0.013 * S,
      matFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Rear hazard & serial placard (back_34 polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, smooth));
  const rearPlate = markNamedPart(makeMesh('cart_rear_placard_plate', rearPlateGeo, matFrame));
  rearPlate.position.set(0, crossYs[1], L.railZ - 0.018 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_cart_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B325';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 18, h);
      ctx2d.lineTo(x - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(36, 18, w - 72, h - 36);
    ctx2d.strokeStyle = '#E6B325';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(40, 22, w - 80, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMMABLE GAS', w * 0.5, h * 0.5, w - 96);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('cart_rear_hazard_decal', rearPlate, matHazardDecal, [0.34 * S, 0.115 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Curved steel backrest cradles hugging each tank
  const cradleY = L.tankBaseY + L.hAc * 0.58;
  const cradlePts = [
    [-L.railHalfW, cradleY, L.railZ],
    [L.acX - L.rAc * 0.72, cradleY, L.tankZ - L.rAc * 0.78],
    [L.acX, cradleY, L.tankZ - L.rAc - 0.012 * S],
    [0, cradleY, L.tankZ - L.rO2 * 0.65],
    [L.o2X, cradleY, L.tankZ - L.rO2 - 0.012 * S],
    [L.o2X + L.rO2 * 0.72, cradleY, L.tankZ - L.rO2 * 0.78],
    [L.railHalfW, cradleY, L.railZ]
  ];
  const cradleGeo = makeTaperedTube(cradlePts, 0.014 * S, 24, 8, { profile: 'strap', aspect: 0.55, capEnds: true });
  animGroup.add(makeMesh('cart_tank_cradle_strap', cradleGeo, matFrame));
  cradleGeo.dispose();

  // --- 4. Twin High-Pressure Gas Cylinders (Oxygen +X, Acetylene -X) ---
  const o2BodyH = L.hO2 * 0.78;
  const o2Geo = makeLatheProfile([
    [0, 0],
    [L.rO2 * 0.96, 0],
    [L.rO2, 0.025 * S],
    [L.rO2, o2BodyH],
    [L.rO2 * 0.92, o2BodyH + L.hO2 * 0.08],
    [L.rO2 * 0.62, o2BodyH + L.hO2 * 0.15],
    [L.rO2 * 0.30, L.hO2 - 0.025 * S],
    [L.rO2 * 0.30, L.hO2],
    [0, L.hO2]
  ], 24);
  const o2Tank = markNamedPart(makeMesh('cylinder_oxygen', o2Geo, matO2));
  o2Tank.position.set(L.o2X, L.tankBaseY, L.tankZ);
  animGroup.add(o2Tank);
  o2Geo.dispose();

  const acBodyH = L.hAc * 0.78;
  const acGeo = makeLatheProfile([
    [0, 0],
    [L.rAc * 0.97, 0],
    [L.rAc, 0.028 * S],
    [L.rAc, acBodyH],
    [L.rAc * 0.94, acBodyH + L.hAc * 0.09],
    [L.rAc * 0.68, acBodyH + L.hAc * 0.16],
    [L.rAc * 0.32, L.hAc - 0.022 * S],
    [L.rAc * 0.32, L.hAc],
    [0, L.hAc]
  ], 24);
  const acTank = markNamedPart(makeMesh('cylinder_acetylene', acGeo, matAc));
  acTank.position.set(L.acX, L.tankBaseY, L.tankZ);
  animGroup.add(acTank);
  acGeo.dispose();

  // Rolled neck collars & base foot rings on both cylinders
  const collarGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.044 * S, 0.012 * S], [0.044 * S, 0.036 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const o2Collar = makeMesh('cylinder_o2_neck_collar', collarGeo, matSteel);
  o2Collar.position.set(L.o2X, L.tankBaseY + L.hO2 - 0.016 * S, L.tankZ);
  const acCollar = makeMesh('cylinder_ac_neck_collar', collarGeo, matSteel);
  acCollar.position.set(L.acX, L.tankBaseY + L.hAc - 0.016 * S, L.tankZ);
  animGroup.add(o2Collar, acCollar);
  collarGeo.dispose();

  // Cylinder front identification stencil decals
  const matO2Label = makeCanvasDecal('mat_o2_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E5634';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OXYGEN', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#8FE3B0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('O2 · 2200 PSI', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.06 });
  mountSurfaceDecal('o2_front_label', o2Tank, matO2Label, [0.135 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matAcLabel = makeCanvasDecal('mat_ac_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#731C26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACETYLENE', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('C2H2 · FLAMMABLE', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.06 });
  mountSurfaceDecal('ac_front_label', acTank, matAcLabel, [0.150 * S, 0.076 * S], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // --- 5. Optional Safety Roll-Bar Cage & Front Brass-Latched Retention Bar ---
  if (L.hasSafetyCage) {
    const strapY = L.tankBaseY + L.hAc * 0.58;
    const frontStrapPts = [
      [-L.railHalfW, strapY, L.railZ + 0.02 * S],
      [L.acX - L.rAc - 0.016 * S, strapY, L.tankZ + 0.04 * S],
      [L.acX, strapY, L.tankZ + L.rAc + 0.018 * S],
      [0, strapY, L.tankZ + L.rAc + 0.012 * S],
      [L.o2X, strapY, L.tankZ + L.rO2 + 0.018 * S],
      [L.o2X + L.rO2 + 0.016 * S, strapY, L.tankZ + 0.04 * S],
      [L.railHalfW, strapY, L.railZ + 0.02 * S]
    ];
    const retainBarGeo = makeTaperedTube(frontStrapPts, 0.014 * S, 28, 8, { profile: 'strap', aspect: 0.52, capEnds: true });
    animGroup.add(markNamedPart(makeMesh('cart_retention_bar', retainBarGeo, matFrame)));
    retainBarGeo.dispose();

    const latchBody = makeMesh('cart_retention_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.034 * S, 0.008 * S, 1, smooth)), matBrass);
    latchBody.position.set(0, strapY, L.tankZ + L.rAc + 0.020 * S);
    animGroup.add(latchBody);

    // Upper protective tubular cylinder roll-bar hoop
    const hoopY = L.tankBaseY + L.hO2 + 0.145 * S;
    const hoopPts = [
      [-L.railHalfW, hoopY - 0.12 * S, L.railZ],
      [-L.railHalfW, hoopY, L.railZ + 0.05 * S],
      [-L.railHalfW * 0.88, hoopY, L.tankZ + 0.08 * S],
      [L.railHalfW * 0.88, hoopY, L.tankZ + 0.08 * S],
      [L.railHalfW, hoopY, L.railZ + 0.05 * S],
      [L.railHalfW, hoopY - 0.12 * S, L.railZ]
    ];
    const hoopGeo = makeTaperedTube(hoopPts, 0.014 * S, 24, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('cart_upper_safety_hoop', hoopGeo, matFrame)));
    hoopGeo.dispose();
  }

  // --- 6. Dual Brass Regulators, Valve Handwheels (rotor_pivot) & 4 Circular Pressure Gauges ---
  const o2ValveY = L.tankBaseY + L.hO2 + 0.072 * S;
  const acValveY = L.tankBaseY + L.hAc + 0.072 * S;

  const valveStemGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.025 * S], [0.020 * S, 0.028 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]
  ], 10);
  const o2Stem = makeMesh('o2_valve_stem', valveStemGeo, matBrass);
  o2Stem.position.set(L.o2X, L.tankBaseY + L.hO2 + 0.010 * S, L.tankZ);
  const acStem = makeMesh('ac_valve_stem', valveStemGeo, matBrass);
  acStem.position.set(L.acX, L.tankBaseY + L.hAc + 0.010 * S, L.tankZ);
  animGroup.add(o2Stem, acStem);
  valveStemGeo.dispose();

  // Mandatory rotary_mechanism pivot: rotor_pivot (Oxygen top handwheel)
  const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.009 * S, 8, 16);
  wheelRimGeo.rotateX(Math.PI * 0.5);
  const wheelSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const wheelNutGeo = makeLatheProfile([[0, -0.010 * S], [0.015 * S, -0.010 * S], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 6);

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.o2X, o2ValveY + 0.016 * S, L.tankZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  rotorPivot.add(makeMesh('o2_valve_wheel_rim', wheelRimGeo, matValve));
  const o2Sp1 = makeMesh('o2_valve_spoke_1', wheelSpokeGeo, matValve);
  const o2Sp2 = makeMesh('o2_valve_spoke_2', wheelSpokeGeo, matValve);
  o2Sp2.rotation.y = Math.PI * 0.5;
  rotorPivot.add(o2Sp1, o2Sp2, makeMesh('o2_valve_nut', wheelNutGeo, matSteel));

  // Secondary Acetylene valve handwheel pivot
  const acValvePivot = markNamedPart(mountPivotAtLocal('valve_acetylene_pivot', animGroup, [L.acX, acValveY + 0.016 * S, L.tankZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  acValvePivot.add(makeMesh('ac_valve_wheel_rim', wheelRimGeo, matValve));
  const acSp1 = makeMesh('ac_valve_spoke_1', wheelSpokeGeo, matValve);
  const acSp2 = makeMesh('ac_valve_spoke_2', wheelSpokeGeo, matValve);
  acSp2.rotation.y = Math.PI * 0.5;
  acValvePivot.add(acSp1, acSp2, makeMesh('ac_valve_nut', wheelNutGeo, matSteel));

  wheelRimGeo.dispose();
  wheelSpokeGeo.dispose();
  wheelNutGeo.dispose();

  // Circular Pressure Gauge Decal Material (clipCircle: true, subtle night backlight)
  const makeGaugeMat = (name, dialAccent, needleAngleRad) => makeCanvasDecal(name, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#242933';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    // Red danger arc
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, -0.35, 0.55);
    ctx2d.stroke();
    // Safe arc
    ctx2d.strokeStyle = dialAccent;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, Math.PI * 0.78, -0.42);
    ctx2d.stroke();
    // Tick marks
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.27, cy + Math.sin(a) * w * 0.27);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * w * 0.37);
      ctx2d.stroke();
    }
    // Needle
    ctx2d.strokeStyle = '#181C24';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAngleRad) * w * 0.31, cy + Math.sin(needleAngleRad) * w * 0.31);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matGaugeO2 = makeGaugeMat('mat_gauge_dial_o2', '#2F7D4C', -1.85);
  const matGaugeAc = makeGaugeMat('mat_gauge_dial_ac', '#C93B4B', -0.95);

  const regBodyGeo = makeLatheProfile([
    [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.040 * S, -0.012 * S],
    [0.040 * S, 0.018 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  regBodyGeo.rotateX(Math.PI * 0.5);

  const gaugeCaseGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rGauge * 0.92, -0.018 * S], [L.rGauge, -0.010 * S],
    [L.rGauge, 0.014 * S], [L.rGauge * 0.96, 0.018 * S], [0, 0.018 * S]
  ], 16);
  gaugeCaseGeo.rotateX(Math.PI * 0.5);

  const tScrewGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.042 * S], [0.016 * S, 0.044 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  tScrewGeo.rotateX(Math.PI * 0.5);

  const regConfigs = [
    { tag: 'o2', x: L.o2X, y: L.tankBaseY + L.hO2 + 0.046 * S, matDial: matGaugeO2, outSign: 1 },
    { tag: 'ac', x: L.acX, y: L.tankBaseY + L.hAc + 0.046 * S, matDial: matGaugeAc, outSign: -1 }
  ];

  const portPos = {};
  for (const rc of regConfigs) {
    const regZ = L.tankZ + 0.068 * S;
    makeStrutBetween(
      `reg_${rc.tag}_union_pipe`,
      [rc.x, rc.y, L.tankZ],
      [rc.x, rc.y, regZ],
      0.014 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const body = markNamedPart(makeMesh(`regulator_${rc.tag}_body`, regBodyGeo, matBrass));
    body.position.set(rc.x, rc.y, regZ);
    animGroup.add(body);

    const tScrew = makeMesh(`regulator_${rc.tag}_tscrew`, tScrewGeo, matSteel);
    tScrew.position.set(rc.x, rc.y, regZ + 0.022 * S);
    animGroup.add(tScrew);

    const tBar = makeMesh(`regulator_${rc.tag}_tbar`, makeRoundedBox(0.062 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matSteel);
    tBar.position.set(rc.x, rc.y, regZ + 0.072 * S);
    animGroup.add(tBar);

    // Two gauges per regulator (angled slightly apart above regulator body)
    for (const [gi, gxOff] of [[-1, -0.044 * S], [1, 0.044 * S]]) {
      const gx = rc.x + gxOff;
      const gy = rc.y + 0.064 * S;
      makeStrutBetween(
        `gauge_${rc.tag}_stem_${gi > 0 ? 'l' : 'r'}`,
        [rc.x + gxOff * 0.35, rc.y + 0.015 * S, regZ],
        [gx, gy - L.rGauge * 0.72, regZ],
        0.009 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
      const gMesh = markNamedPart(makeMesh(`gauge_${rc.tag}_${gi > 0 ? 'l' : 'r'}`, gaugeCaseGeo, matBrass));
      gMesh.position.set(gx, gy, regZ);
      animGroup.add(gMesh);

      mountSurfaceDecal(`gauge_${rc.tag}_dial_${gi > 0 ? 'l' : 'r'}`, gMesh, rc.matDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0038 * S,
        parent: animGroup
      });
    }

    // Side outlet barb for hoses & pipe_port socket
    const pOut = [rc.x + rc.outSign * 0.056 * S, rc.y - 0.018 * S, regZ];
    makeStrutBetween(
      `reg_${rc.tag}_outlet`,
      [rc.x + rc.outSign * 0.025 * S, rc.y - 0.008 * S, regZ],
      pOut,
      0.011 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    portPos[rc.tag] = pOut;
  }
  regBodyGeo.dispose();
  gaugeCaseGeo.dispose();
  tScrewGeo.dispose();

  // --- 7. Holstered Brass Cutting Torch (+X Frame Side) & Twin Color-Coded Hoses ---
  const torchX = L.railHalfW + 0.062 * S;
  const torchY = L.deckY + 0.68 * S;
  const torchZ = L.railZ + 0.055 * S;

  // Torch holster bracket mounted to +X frame rail
  makeStrutBetween(
    'torch_holster_arm',
    [L.railHalfW, torchY, L.railZ],
    [torchX, torchY, torchZ],
    0.012 * S,
    matFrame,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  const holsterRingGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
  holsterRingGeo.rotateX(Math.PI * 0.5);
  const holsterRing = makeMesh('torch_holster_ring', holsterRingGeo, matFrame);
  holsterRing.position.set(torchX, torchY, torchZ);
  animGroup.add(holsterRing);
  holsterRingGeo.dispose();

  // Sculpted Brass Cutting Torch Handle, Mixing Valves, Lever & Angled Copper Tip
  const torchHandleGeo = makeLatheProfile([
    [0, -0.14 * S], [0.016 * S, -0.14 * S], [0.020 * S, -0.11 * S],
    [0.020 * S, 0.09 * S], [0.016 * S, 0.12 * S], [0, 0.12 * S]
  ], 14);
  const torchHandle = markNamedPart(makeMesh('cutting_torch_handle', torchHandleGeo, matBrass));
  torchHandle.position.set(torchX, torchY, torchZ);
  animGroup.add(torchHandle);
  torchHandleGeo.dispose();

  // Twin brass gas tubes extending upward from torch handle to angled cutting head
  for (const [ti, tzOff] of [[1, -0.009 * S], [2, 0.009 * S]]) {
    makeStrutBetween(
      `torch_gas_tube_${ti}`,
      [torchX, torchY + 0.10 * S, torchZ + tzOff],
      [torchX, torchY + 0.29 * S, torchZ + tzOff * 0.8],
      0.0065 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const torchHeadGeo = makeLatheProfile([
    [0, -0.022 * S], [0.018 * S, -0.022 * S], [0.020 * S, 0.016 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const torchHead = makeMesh('cutting_torch_head', torchHeadGeo, matBrass);
  torchHead.rotation.x = Math.PI * 0.36;
  torchHead.position.set(torchX, torchY + 0.295 * S, torchZ + 0.018 * S);
  animGroup.add(torchHead);
  torchHeadGeo.dispose();

  const torchTipPos = [torchX, torchY + 0.315 * S, torchZ + 0.068 * S];
  const torchNozzleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.009 * S, 0.036 * S], [0.006 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);
  const torchNozzle = markNamedPart(makeMesh('cutting_torch_nozzle', torchNozzleGeo, matBrass));
  torchNozzle.rotation.x = Math.PI * 0.38;
  torchNozzle.position.set(torchX, torchY + 0.300 * S, torchZ + 0.028 * S);
  animGroup.add(torchNozzle);
  torchNozzleGeo.dispose();

  // Cutting oxygen squeeze lever & twin knurled mixing knobs
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.13 * S, 0.020 * S, 0.003 * S, 1, 2.5));
  const lever = makeMesh('cutting_torch_lever', leverGeo, matSteel);
  lever.position.set(torchX, torchY + 0.06 * S, torchZ + 0.028 * S);
  lever.rotation.x = 0.18;
  animGroup.add(lever);
  leverGeo.dispose();

  const knobGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S], [0, 0.018 * S]], 10);
  knobGeo.rotateZ(-Math.PI * 0.5);
  const knobO2 = makeMesh('torch_knob_o2', knobGeo, matO2);
  knobO2.position.set(torchX + 0.014 * S, torchY - 0.11 * S, torchZ + 0.012 * S);
  const knobAc = makeMesh('torch_knob_ac', knobGeo, matAc);
  knobAc.position.set(torchX + 0.014 * S, torchY - 0.11 * S, torchZ - 0.012 * S);
  animGroup.add(knobO2, knobAc);
  knobGeo.dispose();

  // Localized pilot flame / ignition indicator at torch tip (<= 10% emissive rule)
  const flameGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.010 * S], [0.011 * S, 0.024 * S], [0.005 * S, 0.046 * S], [0, 0.056 * S]
  ], 10);
  const flameMesh = makeMesh('torch_pilot_flame', flameGeo, matGlow, false);
  flameMesh.rotation.x = Math.PI * 0.38;
  flameMesh.position.set(torchTipPos[0], torchTipPos[1], torchTipPos[2]);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // Twin Color-Coded Flexible Gas Hoses (O2 Green + Acetylene Red)
  const o2HosePts = [
    portPos.o2,
    [L.railHalfW + 0.04 * S, portPos.o2[1] - 0.08 * S, L.tankZ + 0.04 * S],
    [L.railHalfW + 0.075 * S, torchY - 0.04 * S, L.railZ - 0.03 * S],
    [torchX + 0.025 * S, torchY - 0.32 * S, torchZ - 0.02 * S],
    [torchX, torchY - 0.24 * S, torchZ + 0.008 * S],
    [torchX, torchY - 0.13 * S, torchZ + 0.008 * S]
  ];
  const o2HoseGeo = makeTaperedTube(o2HosePts, L.rHose, 28, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('hose_oxygen_green', o2HoseGeo, matHoseO2)));
  o2HoseGeo.dispose();

  const acHosePts = [
    portPos.ac,
    [-L.railHalfW - 0.02 * S, portPos.ac[1] - 0.12 * S, L.railZ - 0.04 * S],
    [0, crossYs[1] - 0.06 * S, L.railZ - 0.055 * S],
    [L.railHalfW + 0.055 * S, torchY - 0.12 * S, L.railZ - 0.045 * S],
    [torchX - 0.015 * S, torchY - 0.34 * S, torchZ - 0.025 * S],
    [torchX, torchY - 0.24 * S, torchZ - 0.008 * S],
    [torchX, torchY - 0.13 * S, torchZ - 0.008 * S]
  ];
  const acHoseGeo = makeTaperedTube(acHosePts, L.rHose, 32, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('hose_acetylene_red', acHoseGeo, matHoseAc)));
  acHoseGeo.dispose();

  // --- 8. Optional Side Welding-Rod Caddy, Filler Rods & Coiled Hose Hook (-X Frame Side) ---
  let caddyTopY = L.deckY + 0.56 * S;
  const caddyX = -L.railHalfW - 0.078 * S;
  const caddyZ = L.railZ + 0.035 * S;

  if (L.hasToolCaddy) {
    const caddyW = 0.13 * S;
    const caddyH = 0.18 * S;
    const caddyD = 0.15 * S;
    const caddyY = L.deckY + 0.46 * S;
    caddyTopY = caddyY + caddyH * 0.5;

    makeStrutBetween(
      'caddy_mount_arm_top',
      [-L.railHalfW, caddyY + 0.05 * S, L.railZ],
      [caddyX + caddyW * 0.4, caddyY + 0.05 * S, caddyZ],
      0.011 * S,
      matFrame,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'caddy_mount_arm_bot',
      [-L.railHalfW, caddyY - 0.05 * S, L.railZ],
      [caddyX + caddyW * 0.4, caddyY - 0.05 * S, caddyZ],
      0.011 * S,
      matFrame,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.016 * S, caddyH * 0.72, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('cart_tool_caddy_box', caddyGeo, matCaddy));
    caddyMesh.position.set(caddyX, caddyY, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    // Brass welding filler rods standing in the recessed caddy
    const rodOffsets = [
      [-0.022, -0.020, 0.08],
      [0.018, -0.015, -0.06],
      [-0.006, 0.024, 0.05],
      [0.026, 0.018, -0.09]
    ];
    for (const [ri, ro] of rodOffsets.entries()) {
      makeStrutBetween(
        `welding_filler_rod_${ri + 1}`,
        [caddyX + ro[0] * S, caddyY - 0.04 * S, caddyZ + ro[1] * S],
        [caddyX + (ro[0] + ro[2] * 0.15) * S, caddyY + 0.24 * S, caddyZ + (ro[1] - ro[2] * 0.12) * S],
        0.0045 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Side hose hanger hook + neat coiled spare hose loop
    const hookY = L.deckY + 0.80 * S;
    makeStrutBetween(
      'hose_hanger_hook',
      [-L.railHalfW, hookY, L.railZ],
      [-L.railHalfW - 0.075 * S, hookY + 0.015 * S, L.railZ + 0.01 * S],
      0.010 * S,
      matFrame,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const coilGeo = new THREE.TorusGeometry(0.085 * S, L.rHose * 0.92, 8, 20);
    coilGeo.rotateY(Math.PI * 0.5);
    const coilO2 = makeMesh('spare_hose_coil_o2', coilGeo, matHoseO2);
    coilO2.position.set(-L.railHalfW - 0.048 * S, hookY - 0.072 * S, L.railZ + 0.01 * S);
    const coilAc = makeMesh('spare_hose_coil_ac', coilGeo, matHoseAc);
    coilAc.position.set(-L.railHalfW - 0.068 * S, hookY - 0.072 * S, L.railZ + 0.01 * S);
    animGroup.add(coilO2, coilAc);
    coilGeo.dispose();
  }

  // --- 9. Standard Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, portPos.o2, [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, portPos.ac, [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('custom_torch_tip', animGroup, torchTipPos, [Math.PI * 0.38, 0, 0], { accepts: ['vfx_muzzle'] });
  if (L.hasToolCaddy) {
    addSocket('top_stack', animGroup, [caddyX, caddyTopY, caddyZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
  }

  addAutoCollider([deckMesh, frameMesh, o2Tank, acTank], {
    name: 'col_torch_cart_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([axleShaft], {
    name: 'col_torch_cart_axle',
    type: 'box',
    parentNode: animGroup,
    pad: L.rWheel * 0.65,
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