// Asset: welding_gas_tank_cart | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only

export const meta = {
  id: 'welding_gas_tank_cart',
  name: 'Welding Gas Tank Cart',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'workshop_prop', 'customizable_colorway'],
  sceneTags: ['welding', 'gas_tank', 'cart', 'oxy_acetylene', 'factory', 'workshop', 'industrial', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Oxygen regulator outlet fitting for pressurized gas hose attachment',
    port_b: 'Acetylene regulator outlet fitting for pressurized gas hose attachment',
    torch_holster: 'Side frame holster clip for welding torch or workshop hand tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_oxy',
      options: ['industrial_oxy', 'hazard_yellow', 'navy_shipyard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.32,
      step: 0.06
    },
    hasTorchReel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasToolTray: {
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
      label: 'Industrial Oxy-Acetylene Rig',
      values: { colorway: 'industrial_oxy', accentColor: '', tankHeight: 1.12, hasTorchReel: true, hasToolTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Tank Cart',
      values: { colorway: 'hazard_yellow', accentColor: '', tankHeight: 0.90, hasTorchReel: false, hasToolTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Shipyard Welding Rig',
      values: { colorway: 'navy_shipyard', accentColor: '', tankHeight: 1.32, hasTorchReel: true, hasToolTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Lit Gauges Rig',
      values: { colorway: 'industrial_oxy', accentColor: '#00E5FF', tankHeight: 1.14, hasTorchReel: true, hasToolTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Reel-Only Cart',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', tankHeight: 1.02, hasTorchReel: true, hasToolTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_arc_welder_unit',
    'heavy_workshop_tool_cabinet',
    'factory_compressed_air_tank',
    'steel_welding_workbench'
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

  const colorway = pick(options.colorway, ['industrial_oxy', 'hazard_yellow', 'navy_shipyard'], 'industrial_oxy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.90, 1.32, 1.12);
  const hasTorchReel = options.hasTorchReel !== undefined ? Boolean(options.hasTorchReel) : true;
  const hasToolTray = options.hasToolTray !== undefined ? Boolean(options.hasToolTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasTorchReel, hasToolTray, nightMode, scale: S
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
    industrial_oxy: {
      frame: '#3A414A', oxy: '#2E7D4F', acet: '#B5353B', brass: '#D4A24C',
      steel: '#B8C4D0', rubber: '#262B32', hoseOxy: '#2E8B57', hoseAcet: '#C93B4B', glow: '#FF9E2C'
    },
    hazard_yellow: {
      frame: '#D99B26', oxy: '#2B6E7D', acet: '#48505C', brass: '#C4CFD8',
      steel: '#DCE4EC', rubber: '#22262C', hoseOxy: '#2F6FD6', hoseAcet: '#D9534F', glow: '#00E5FF'
    },
    navy_shipyard: {
      frame: '#334E68', oxy: '#3B8C5A', acet: '#C95B2B', brass: '#D4A24C',
      steel: '#B8C4D0', rubber: '#242930', hoseOxy: '#3B8C5A', hoseAcet: '#D45B38', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_oxy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheel = 0.165 * S;
  const tireW = 0.064 * S;
  const axleY = rWheel;
  const axleZ = -0.175 * S;
  const wheelX = 0.345 * S;
  const plateW = 0.58 * S;
  const plateH = 0.028 * S;
  const plateD = 0.36 * S;
  const plateY = 0.036 * S;
  const plateTopY = plateY + plateH * 0.5;
  const railX = 0.255 * S;
  const railZ = -0.135 * S;
  const tankX = 0.146 * S;
  const tankZ = 0.048 * S;
  const rOxy = 0.110 * S;
  const rAcet = 0.120 * S;
  const hOxy = tankHeight * S;
  const hAcet = tankHeight * 0.86 * S;
  const frameTopY = Math.max(hOxy * 0.94, 0.96 * S);
  const rGauge = 0.046 * S;
  const rValve = 0.056 * S;
  const rReel = 0.145 * S;

  const L = strictLayout({
    S, rWheel, tireW, axleY, axleZ, wheelX,
    plateW, plateH, plateD, plateY, plateTopY,
    railX, railZ, tankX, tankZ, rOxy, rAcet, hOxy, hAcet,
    frameTopY, rGauge, rValve, rReel,
    hasTorchReel: hasTorchReel ? 1 : 0,
    hasToolTray: hasToolTray ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_cart_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matOxy = makeMat('mat_tank_oxy', 'primary_surface', {
    color: pal.oxy, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.46
  });
  const matAcet = makeMat('mat_tank_acet', 'secondary_trim', {
    color: pal.acet, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.44
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrassSpinY = makeMat('mat_valve_brass_y', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSteelSpinX = makeMat('mat_wheel_hub_x', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matFrameSpinX = makeMat('mat_reel_frame_x', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTireX = makeMat('mat_wheel_tire_x', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matGrip = makeMat('mat_handle_grip', 'secondary_trim', {
    color: '#20242A', roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matHoseOxy = makeMat('mat_hose_oxy', 'cloth_accent', {
    color: pal.hoseOxy, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matHoseAcet = makeMat('mat_hose_acet', 'cloth_accent', {
    color: pal.hoseAcet, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cart_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeOxy = makeCanvasDecal('mat_gauge_oxy_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#2E7D4F';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.75); ctx2d.stroke();
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.75, Math.PI * 2.25); ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2 PSI', w * 0.5, h * 0.78, w * 0.56);
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matGaugeAcet = makeCanvasDecal('mat_gauge_acet_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F4EE';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#D99B26';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.55); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.55, Math.PI * 2.25); ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.56);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.32, h * 0.26); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matOxyLabel = makeCanvasDecal('mat_oxy_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B4D33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OXYGEN', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FFCE45';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('O2 · 200 BAR', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 160, roughness: 0.42, metalness: 0.06 });

  const matAcetLabel = makeCanvasDecal('mat_acet_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#7A1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFCE45';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACETYLENE', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FFCE45';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('FLAMMABLE', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 160, roughness: 0.42, metalness: 0.06 });

  const matCautionLabel = makeCanvasDecal('mat_caution_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B220';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
      ctx2d.lineTo(i + 20 - h * 0.35, h); ctx2d.lineTo(i - h * 0.35, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFCE45';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION · GAS', w * 0.5, h * 0.64, w - 64);
  }, { width: 320, height: 112, roughness: 0.46, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_oxy;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_reel_frame_x) matByName.mat_reel_frame_x.color.set(p.frame);
    if (matByName.mat_tank_oxy) matByName.mat_tank_oxy.color.set(p.oxy);
    if (matByName.mat_tank_acet) matByName.mat_tank_acet.color.set(p.acet);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_valve_brass_y) matByName.mat_valve_brass_y.color.set(p.brass);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_wheel_hub_x) matByName.mat_wheel_hub_x.color.set(p.steel);
    if (matByName.mat_hose_oxy) matByName.mat_hose_oxy.color.set(p.hoseOxy);
    if (matByName.mat_hose_acet) matByName.mat_hose_acet.color.set(p.hoseAcet);
    if (matByName.mat_cart_beacon) {
      matByName.mat_cart_beacon.color.set(g);
      setDayEmissive(matByName.mat_cart_beacon, g, 0.24);
      setNightEmissive(matByName.mat_cart_beacon, g, 1.45);
    }
    if (matByName.mat_gauge_oxy_dial) {
      setDayEmissive(matByName.mat_gauge_oxy_dial, g, 0.14);
      setNightEmissive(matByName.mat_gauge_oxy_dial, g, 1.15);
    }
    if (matByName.mat_gauge_acet_dial) {
      setDayEmissive(matByName.mat_gauge_acet_dial, g, 0.14);
      setNightEmissive(matByName.mat_gauge_acet_dial, g, 1.15);
    }
  });

  // --- Primary Base Plate, Front Skids & Axle Housing ---
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010 * S, 2, smooth));
  const basePlate = markNamedPart(makeMesh('cart_base_plate', basePlateGeo, matFrame));
  basePlate.position.set(0, L.plateY, 0.035 * S);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW - 0.02 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, smooth));
  const frontLip = makeMesh('cart_front_lip', frontLipGeo, matFrame);
  frontLip.position.set(0, L.plateTopY + 0.010 * S, 0.205 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const skidGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.16 * S, 0.009 * S, 1, smooth);
  for (const sgn of [-1, 1]) {
    const skid = makeMesh(`cart_front_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sgn * 0.215 * S, 0.014 * S, 0.115 * S);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const sideCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, L.plateD - 0.03 * S, 0.007 * S, 1, smooth));
  for (const sgn of [-1, 1]) {
    const curb = makeMesh(`cart_side_curb_${sgn > 0 ? 'l' : 'r'}`, sideCurbGeo, matFrame);
    curb.position.set(sgn * (L.plateW * 0.5 - 0.014 * S), L.plateTopY + 0.020 * S, 0.035 * S);
    animGroup.add(curb);
  }
  sideCurbGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.075 * S, 0.26 * S, 0.007 * S, 1, smooth));
  const divider = makeMesh('cart_center_divider', dividerGeo, matFrame);
  divider.position.set(0, L.plateTopY + 0.032 * S, 0.04 * S);
  animGroup.add(divider);
  dividerGeo.dispose();

  const axleShaft = markNamedPart(makeStrutBetween(
    'cart_rear_axle', [-L.wheelX, L.axleY, L.axleZ], [L.wheelX, L.axleY, L.axleZ],
    [0.020 * S, 0.020 * S], matSteel, { embed: 0.022 * S, radialSeg: 12, parent: animGroup }
  ));

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cart_axle_gusset_low_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.railX, L.plateY + 0.004 * S, -0.08 * S],
      [sgn * L.railX, L.axleY, L.axleZ],
      [0.017 * S, 0.017 * S], matFrame, { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      `cart_axle_gusset_hi_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.railX, L.axleY + 0.16 * S, L.railZ],
      [sgn * L.railX, L.axleY, L.axleZ],
      [0.016 * S, 0.016 * S], matFrame, { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // --- Articulated Rear Spoked Wheels (X-axis rotary, aoAxis: radial_x) ---
  const tireGeo = makeLatheProfile([
    [0, -L.tireW * 0.44],
    [L.rWheel * 0.62, -L.tireW * 0.44],
    [L.rWheel * 0.66, -L.tireW * 0.50],
    [L.rWheel * 0.94, -L.tireW * 0.50],
    [L.rWheel, -L.tireW * 0.34],
    [L.rWheel, L.tireW * 0.34],
    [L.rWheel * 0.94, L.tireW * 0.50],
    [L.rWheel * 0.66, L.tireW * 0.50],
    [L.rWheel * 0.62, L.tireW * 0.44],
    [0, L.tireW * 0.44]
  ], 22);
  tireGeo.rotateZ(Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -L.tireW * 0.56],
    [L.rWheel * 0.24, -L.tireW * 0.56],
    [L.rWheel * 0.28, -L.tireW * 0.34],
    [L.rWheel * 0.64, -L.tireW * 0.30],
    [L.rWheel * 0.64, L.tireW * 0.30],
    [L.rWheel * 0.28, L.tireW * 0.34],
    [L.rWheel * 0.24, L.tireW * 0.56],
    [0, L.tireW * 0.56]
  ], 16);
  hubGeo.rotateZ(Math.PI * 0.5);

  const spokeGeo = makeRoundedBox(L.tireW * 0.52, L.rWheel * 1.18, 0.022 * S, 0.005 * S, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.axleY, L.axleZ], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    wPivot.add(makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matTireX));
    wPivot.add(makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matSteelSpinX));
    for (let si = 0; si < 3; si++) {
      const sp = makeMesh(`cart_wheel_spoke_${tag}_${si + 1}`, spokeGeo, matFrameSpinX);
      sp.rotation.x = (si * Math.PI) / 3;
      wPivot.add(sp);
    }
  }
  tireGeo.dispose();
  hubGeo.dispose();
  spokeGeo.dispose();

  // --- Tubular Steel Frame Rails, Push Handle & Tank Cradle ---
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railPts = [
      [sgn * L.railX, L.plateY, L.railZ],
      [sgn * L.railX, L.frameTopY * 0.45, L.railZ],
      [sgn * L.railX, L.frameTopY * 0.88, L.railZ],
      [sgn * L.railX, L.frameTopY + 0.04 * S, L.railZ - 0.07 * S],
      [sgn * L.railX, L.frameTopY + 0.08 * S, L.railZ - 0.19 * S]
    ];
    const railGeo = makeTaperedTube(railPts, 0.019 * S, 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`cart_frame_rail_${tag}`, railGeo, matFrame)));
    railGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -0.075 * S], [0.025 * S, -0.075 * S], [0.028 * S, -0.060 * S],
      [0.026 * S, 0.060 * S], [0.029 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    gripGeo.rotateZ(Math.PI * 0.5);
    const grip = makeMesh(`cart_handle_grip_${tag}`, gripGeo, matGrip);
    grip.position.set(sgn * (L.railX * 0.58), L.frameTopY + 0.08 * S, L.railZ - 0.19 * S);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  const handleCrossBar = markNamedPart(makeStrutBetween(
    'cart_push_handle_bar',
    [-L.railX, L.frameTopY + 0.08 * S, L.railZ - 0.19 * S],
    [L.railX, L.frameTopY + 0.08 * S, L.railZ - 0.19 * S],
    [0.018 * S, 0.018 * S], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  ));

  const cradleYs = [L.hAcet * 0.36, L.hAcet * 0.68];
  for (let ci = 0; ci < cradleYs.length; ci++) {
    const cy = L.plateTopY + cradleYs[ci];
    makeStrutBetween(
      `cart_cross_brace_${ci + 1}`,
      [-L.railX, cy, L.railZ], [L.railX, cy, L.railZ],
      [0.016 * S, 0.016 * S], matFrame, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    const strapPts = [
      [-L.railX, cy, L.railZ],
      [-L.railX - 0.02 * S, cy, L.tankZ],
      [-L.tankX, cy, L.tankZ - L.rAcet - 0.012 * S],
      [0, cy, L.tankZ - L.rAcet * 0.68],
      [L.tankX, cy, L.tankZ - L.rOxy - 0.012 * S],
      [L.railX + 0.02 * S, cy, L.tankZ],
      [L.railX, cy, L.railZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 20, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true });
    animGroup.add(makeMesh(`cart_cradle_band_${ci + 1}`, strapGeo, matFrame));
    strapGeo.dispose();
  }

  // Front safety retainer chain & brass hook clasp across both tanks
  const chainY = L.plateTopY + L.hAcet * 0.68;
  const chainPts = [
    [-L.railX - 0.015 * S, chainY, L.tankZ],
    [-L.tankX - L.rAcet * 0.68, chainY - 0.010 * S, L.tankZ + L.rAcet + 0.016 * S],
    [0, chainY - 0.024 * S, L.tankZ + L.rAcet + 0.026 * S],
    [L.tankX + L.rOxy * 0.68, chainY - 0.010 * S, L.tankZ + L.rOxy + 0.016 * S],
    [L.railX + 0.015 * S, chainY, L.tankZ]
  ];
  const chainGeo = makeTaperedTube(chainPts, 0.010 * S, 18, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('cart_safety_chain', chainGeo, matSteel)));
  chainGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, smooth));
  const clasp = makeMesh('cart_chain_clasp', claspGeo, matBrass);
  clasp.position.set(0, chainY - 0.024 * S, L.tankZ + L.rAcet + 0.028 * S);
  animGroup.add(clasp);
  claspGeo.dispose();

  // --- Twin Pressurized Gas Cylinders (Oxygen +X, Acetylene -X) ---
  const oxyBaseY = L.plateTopY - 0.004 * S;
  const oxyGeo = makeLatheProfile([
    [0, 0],
    [L.rOxy * 0.96, 0],
    [L.rOxy * 1.02, 0.025 * S],
    [L.rOxy, 0.045 * S],
    [L.rOxy, L.hOxy * 0.78],
    [L.rOxy * 0.93, L.hOxy * 0.85],
    [L.rOxy * 0.72, L.hOxy * 0.92],
    [L.rOxy * 0.36, L.hOxy * 0.97],
    [L.rOxy * 0.30, L.hOxy],
    [0, L.hOxy]
  ], 22);
  const oxyTank = markNamedPart(makeMesh('tank_oxygen_body', oxyGeo, matOxy));
  oxyTank.position.set(L.tankX, oxyBaseY, L.tankZ);
  animGroup.add(oxyTank);
  oxyGeo.dispose();

  const acetGeo = makeLatheProfile([
    [0, 0],
    [L.rAcet * 0.98, 0],
    [L.rAcet * 1.03, 0.028 * S],
    [L.rAcet, 0.050 * S],
    [L.rAcet, L.hAcet * 0.44],
    [L.rAcet * 1.025, L.hAcet * 0.46],
    [L.rAcet, L.hAcet * 0.48],
    [L.rAcet, L.hAcet * 0.80],
    [L.rAcet * 0.90, L.hAcet * 0.88],
    [L.rAcet * 0.62, L.hAcet * 0.94],
    [L.rAcet * 0.34, L.hAcet * 0.97],
    [L.rAcet * 0.28, L.hAcet],
    [0, L.hAcet]
  ], 22);
  const acetTank = markNamedPart(makeMesh('tank_acetylene_body', acetGeo, matAcet));
  acetTank.position.set(-L.tankX, oxyBaseY, L.tankZ);
  animGroup.add(acetTank);
  acetGeo.dispose();

  mountSurfaceDecal('oxy_tank_stencil', oxyTank, matOxyLabel, [0.145 * S, 0.090 * S], {
    face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('acet_tank_stencil', acetTank, matAcetLabel, [0.155 * S, 0.095 * S], {
    face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // --- Brass Neck Collars, Pressure Regulators, Gauges & Rotary Valve Handwheels ---
  const neckGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.038 * S, 0.030 * S], [0.028 * S, 0.035 * S],
    [0.028 * S, 0.088 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const regBodyGeo = makeLatheProfile([
    [0, -0.028 * S], [0.038 * S, -0.028 * S], [0.044 * S, -0.012 * S],
    [0.044 * S, 0.012 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  regBodyGeo.rotateX(Math.PI * 0.5);

  const gaugeCaseGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rGauge, -0.018 * S], [L.rGauge * 1.04, 0],
    [L.rGauge, 0.018 * S], [0, 0.018 * S]
  ], 18);
  gaugeCaseGeo.rotateX(Math.PI * 0.5);

  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 16);
  valveRimGeo.rotateX(Math.PI * 0.5);
  const valveSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const valveNutGeo = makeLatheProfile([[0, -0.014 * S], [0.016 * S, -0.014 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]], 8);

  const tankConfigs = [
    {
      tag: 'oxy', x: L.tankX, topY: oxyBaseY + L.hOxy, pivotName: 'rotor_pivot',
      gaugeMat: matGaugeOxy, spinRpm: 8, regSide: 1
    },
    {
      tag: 'acet', x: -L.tankX, topY: oxyBaseY + L.hAcet, pivotName: 'gear_pivot',
      gaugeMat: matGaugeAcet, spinRpm: -6, regSide: -1
    }
  ];

  const regOutletPos = {};
  for (const cfg of tankConfigs) {
    const neck = makeMesh(`tank_neck_${cfg.tag}`, neckGeo, matBrass);
    neck.position.set(cfg.x, cfg.topY - 0.008 * S, L.tankZ);
    animGroup.add(neck);

    const valvePivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.x, cfg.topY + 0.095 * S, L.tankZ], {
      role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: cfg.spinRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    valvePivot.add(makeMesh(`valve_rim_${cfg.tag}`, valveRimGeo, matBrassSpinY));
    valvePivot.add(makeMesh(`valve_nut_${cfg.tag}`, valveNutGeo, matSteel));
    const vSp1 = makeMesh(`valve_spoke_a_${cfg.tag}`, valveSpokeGeo, matBrassSpinY);
    const vSp2 = makeMesh(`valve_spoke_b_${cfg.tag}`, valveSpokeGeo, matBrassSpinY);
    vSp2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);

    const regPos = [cfg.x + cfg.regSide * 0.068 * S, cfg.topY + 0.048 * S, L.tankZ + 0.042 * S];
    makeStrutBetween(
      `reg_stem_${cfg.tag}`, [cfg.x, cfg.topY + 0.048 * S, L.tankZ], regPos,
      [0.015 * S, 0.015 * S], matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    const regBody = markNamedPart(makeMesh(`regulator_body_${cfg.tag}`, regBodyGeo, matBrass));
    regBody.position.set(regPos[0], regPos[1], regPos[2]);
    animGroup.add(regBody);

    // T-bar regulator adjuster screw facing +Z
    const tStem = makeStrutBetween(
      `reg_tbar_stem_${cfg.tag}`, regPos, [regPos[0], regPos[1], regPos[2] + 0.056 * S],
      [0.010 * S, 0.009 * S], matSteel, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const tHandle = makeStrutBetween(
      `reg_tbar_handle_${cfg.tag}`,
      [regPos[0] - 0.036 * S, regPos[1], regPos[2] + 0.056 * S],
      [regPos[0] + 0.036 * S, regPos[1], regPos[2] + 0.056 * S],
      [0.009 * S, 0.009 * S], matBrass, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
    );

    // Pressure Gauge Case & Circular Backlit Dial Decal
    const gaugePos = [regPos[0] + cfg.regSide * 0.022 * S, regPos[1] + 0.078 * S, regPos[2]];
    makeStrutBetween(
      `gauge_stem_${cfg.tag}`, regPos, gaugePos,
      [0.010 * S, 0.010 * S], matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const gaugeCase = markNamedPart(makeMesh(`pressure_gauge_${cfg.tag}`, gaugeCaseGeo, matBrass));
    gaugeCase.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
    animGroup.add(gaugeCase);

    const dialSize = L.rGauge * 1.78;
    mountSurfaceDecal(`gauge_dial_${cfg.tag}`, gaugeCase, cfg.gaugeMat, [dialSize, dialSize], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    regOutletPos[cfg.tag] = [regPos[0], regPos[1] - 0.044 * S, regPos[2]];
  }
  neckGeo.dispose();
  regBodyGeo.dispose();
  gaugeCaseGeo.dispose();
  valveRimGeo.dispose();
  valveSpokeGeo.dispose();
  valveNutGeo.dispose();

  // Compact Status Indicator Beacon mounted on upper frame crossbar (nightMode focal accent)
  const beaconMount = makeMesh('cart_beacon_mount', makeRoundedBox(0.068 * S, 0.042 * S, 0.052 * S, 0.010 * S, 1, smooth), matFrame);
  beaconMount.position.set(0, L.frameTopY * 0.88, L.railZ + 0.020 * S);
  animGroup.add(beaconMount);
  const beaconLed = makeMesh('cart_status_beacon', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
  beaconLed.position.set(0, L.frameTopY * 0.88 + 0.028 * S, L.railZ + 0.020 * S);
  animGroup.add(beaconLed);

  // --- Optional Side Hose Reel, Twin Braided Hoses & Holstered Brass Welding Torch ---
  const holsterPos = [L.railX + 0.045 * S, L.hAcet * 0.74, L.railZ + 0.08 * S];
  if (hasTorchReel) {
    const reelY = L.hAcet * 0.50;
    const reelCenter = [L.railX + 0.095 * S, reelY, L.railZ + 0.01 * S];
    makeStrutBetween(
      'hose_reel_bracket', [L.railX, reelY, L.railZ], reelCenter,
      [0.018 * S, 0.016 * S], matFrame, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );

    const reelPivot = markNamedPart(mountPivotAtLocal('reel_pivot', animGroup, reelCenter, {
      role: 'hose_reel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const reelPlateGeo = makeLatheProfile([
      [0, -0.010 * S], [L.rReel, -0.010 * S], [L.rReel, 0.010 * S], [0, 0.010 * S]
    ], 18);
    reelPlateGeo.rotateZ(Math.PI * 0.5);
    for (const dx of [-0.048 * S, 0.048 * S]) {
      const fl = makeMesh(`hose_reel_flange_${dx > 0 ? 'out' : 'in'}`, reelPlateGeo, matFrameSpinX);
      fl.position.set(dx, 0, 0);
      reelPivot.add(fl);
    }
    reelPlateGeo.dispose();

    const coilOxyGeo = new THREE.TorusGeometry(L.rReel * 0.72, 0.020 * S, 8, 18);
    coilOxyGeo.rotateY(Math.PI * 0.5);
    const coilOxy = makeMesh('hose_reel_coil_oxy', coilOxyGeo, matHoseOxy);
    coilOxy.position.set(-0.020 * S, 0, 0);
    const coilAcet = makeMesh('hose_reel_coil_acet', coilOxyGeo, matHoseAcet);
    coilAcet.position.set(0.020 * S, 0, 0);
    reelPivot.add(coilOxy, coilAcet);
    coilOxyGeo.dispose();

    const crankArm = makeStrutBetween(
      'hose_reel_crank_arm', [0.048 * S, 0, 0], [0.068 * S, L.rReel * 0.66, 0],
      [0.011 * S, 0.010 * S], matSteelSpinX, { embed: 0.010 * S, radialSeg: 8, parent: reelPivot }
    );
    makeStrutBetween(
      'hose_reel_crank_knob', [0.068 * S, L.rReel * 0.66, 0], [0.118 * S, L.rReel * 0.66, 0],
      [0.013 * S, 0.013 * S], matGrip, { embed: 0.008 * S, radialSeg: 8, parent: reelPivot }
    );

    // Twin hoses routing from regulators to reel
    const oxyHosePts = [
      regOutletPos.oxy,
      [L.tankX + 0.095 * S, L.plateTopY + L.hOxy * 0.76, L.tankZ + 0.02 * S],
      [L.railX + 0.055 * S, reelY + 0.14 * S, L.railZ + 0.04 * S],
      [reelCenter[0] - 0.020 * S, reelY + 0.04 * S, reelCenter[2]]
    ];
    const oxyHoseGeo = makeTaperedTube(oxyHosePts, 0.011 * S, 18, 8, { capEnds: true });
    animGroup.add(makeMesh('welding_hose_oxy', oxyHoseGeo, matHoseOxy));
    oxyHoseGeo.dispose();

    const acetHosePts = [
      regOutletPos.acet,
      [-L.tankX * 0.35, L.plateTopY + L.hAcet * 0.78, L.tankZ - 0.06 * S],
      [L.railX + 0.045 * S, reelY + 0.19 * S, L.railZ - 0.02 * S],
      [reelCenter[0] + 0.020 * S, reelY + 0.04 * S, reelCenter[2]]
    ];
    const acetHoseGeo = makeTaperedTube(acetHosePts, 0.011 * S, 20, 8, { capEnds: true });
    animGroup.add(makeMesh('welding_hose_acet', acetHoseGeo, matHoseAcet));
    acetHoseGeo.dispose();

    // Torch Holster Clip & Sculpted Brass Welding Torch
    const holsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, -0.028 * S], [0.032 * S, -0.028 * S], [0.038 * S, 0.028 * S], [-0.038 * S, 0.028 * S]],
      0.046 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const holster = makeMesh('torch_holster_clip', holsterGeo, matFrame);
    holster.position.set(holsterPos[0], holsterPos[1], holsterPos[2]);
    animGroup.add(holster);
    holsterGeo.dispose();
    makeStrutBetween(
      'torch_holster_arm', [L.railX, holsterPos[1], L.railZ], holsterPos,
      [0.012 * S, 0.012 * S], matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const torchHandleGeo = makeLatheProfile([
      [0, -0.095 * S], [0.020 * S, -0.095 * S], [0.024 * S, -0.065 * S],
      [0.024 * S, 0.065 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const torchHandle = markNamedPart(makeMesh('welding_torch_handle', torchHandleGeo, matBrass));
    torchHandle.position.set(holsterPos[0], holsterPos[1] + 0.03 * S, holsterPos[2]);
    animGroup.add(torchHandle);
    torchHandleGeo.dispose();

    const torchNeckPts = [
      [holsterPos[0], holsterPos[1] + 0.115 * S, holsterPos[2]],
      [holsterPos[0], holsterPos[1] + 0.225 * S, holsterPos[2] + 0.015 * S],
      [holsterPos[0] + 0.012 * S, holsterPos[1] + 0.275 * S, holsterPos[2] + 0.068 * S]
    ];
    const torchNeckGeo = makeTaperedTube(torchNeckPts, [0.010 * S, 0.008 * S, 0.009 * S], 12, 8, { capEnds: true });
    animGroup.add(makeMesh('welding_torch_neck', torchNeckGeo, matBrass));
    torchNeckGeo.dispose();

    const nozzleTip = makeMesh('welding_torch_nozzle', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    nozzleTip.position.set(holsterPos[0] + 0.012 * S, holsterPos[1] + 0.278 * S, holsterPos[2] + 0.074 * S);
    animGroup.add(nozzleTip);
  }

  // --- Optional Rear Steel Tool Tray with Workshop Props (Back-3/4 Polish) ---
  if (hasToolTray) {
    const trayW = 0.48 * S;
    const trayH = 0.11 * S;
    const trayD = 0.17 * S;
    const trayY = L.hAcet * 0.62;
    const trayZ = L.railZ - 0.105 * S;

    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.74, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cart_rear_tool_tray', trayGeo, matFrame));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `tray_brace_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (trayW * 0.42), trayY - 0.12 * S, L.railZ],
        [sgn * (trayW * 0.42), trayY - trayH * 0.42, trayZ - trayD * 0.25],
        [0.012 * S, 0.012 * S], matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Flux Canister seated on tray inner floor
    const trayFloorY = trayY - trayH * 0.5 + trayH * 0.26;
    const fluxGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.044 * S, 0.012 * S], [0.042 * S, 0.115 * S],
      [0.046 * S, 0.120 * S], [0.046 * S, 0.138 * S], [0, 0.138 * S]
    ], 14);
    const fluxCan = makeMesh('tray_flux_canister', fluxGeo, matBrass);
    fluxCan.position.set(-0.14 * S, trayFloorY - 0.004 * S, trayZ);
    animGroup.add(fluxCan);
    fluxGeo.dispose();

    // Welding filler rods resting inside the tray
    for (let ri = 0; ri < 3; ri++) {
      const rod = makeStrutBetween(
        `tray_welding_rod_${ri + 1}`,
        [-0.02 * S + ri * 0.016 * S, trayFloorY + 0.006 * S, trayZ + 0.03 * S],
        [0.14 * S + ri * 0.014 * S, trayFloorY + 0.14 * S, trayZ - 0.04 * S],
        [0.006 * S, 0.006 * S], matSteel, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Heavy workshop wrench resting in tray
    const wrenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.038 * S, 0.005 * S, 1, smooth));
    const wrench = makeMesh('tray_wrench_tool', wrenchGeo, matSteel);
    wrench.position.set(0.06 * S, trayFloorY + 0.009 * S, trayZ + 0.015 * S);
    wrench.rotation.y = 0.22;
    animGroup.add(wrench);
    wrenchGeo.dispose();

    mountSurfaceDecal('tray_caution_stencil', trayMesh, matCautionLabel, [0.30 * S, 0.072 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('port_a', animGroup, regOutletPos.oxy, [0, 0, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, regOutletPos.acet, [0, 0, 0], { accepts: ['pipe_port'] });
  addSocket('torch_holster', animGroup, holsterPos, [0, Math.PI * 0.5, 0], { accepts: ['tool', 'prop_small'] });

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