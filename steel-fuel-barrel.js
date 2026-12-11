// Asset: steel_fuel_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty 55-gal industrial steel fuel drum with rolled chimes, articulated safety hatch, brass valve lever, optional siphon pump & pressure gauge.

export const meta = {
  id: 'steel_fuel_barrel',
  name: 'Steel Fuel Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['industrial', 'fuel', 'barrel', 'drum', 'hazard', 'explosive', 'steel', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of barrel chime rim for stacking small crates, tools, or oil cans',
    interior_socket: 'Inside top filler hatch bore for fuel splash VFX or hose coupling',
    slot_1: 'Side valve or pump spout port for fuel line hookup or drip status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'military_olive', 'industrial_yellow']
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.75,
      max: 1.15,
      step: 0.04
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasPumpAndGauge: {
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
      label: 'Hazard Red Fuel Drum',
      values: { colorway: 'hazard_red', barrelHeight: 0.92, ribCount: 2, hasPumpAndGauge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Military Drum',
      values: { colorway: 'military_olive', barrelHeight: 0.75, ribCount: 2, hasPumpAndGauge: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Industrial Siphon Drum',
      values: { colorway: 'industrial_yellow', barrelHeight: 1.15, ribCount: 3, hasPumpAndGauge: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Hazard Drum',
      values: { colorway: 'hazard_red', barrelHeight: 0.96, ribCount: 3, hasPumpAndGauge: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Reinforced Fuel Drum',
      values: { colorway: 'industrial_yellow', barrelHeight: 0.84, ribCount: 3, hasPumpAndGauge: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_crate',
    'portable_fuel_jerrycan',
    'hazard_traffic_barricade',
    'industrial_pressure_tank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'military_olive', 'industrial_yellow'], 'hazard_red');
  const barrelHeight = clamp(options.barrelHeight, 0.75, 1.15, 0.92);
  const ribCount = clampInt(options.ribCount, 2, 3, 2);
  const hasPumpAndGauge = options.hasPumpAndGauge !== undefined ? Boolean(options.hasPumpAndGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, barrelHeight, ribCount, hasPumpAndGauge, openAmount, nightMode, scale: scaleVal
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
    hazard_red:        { paint: '#C4353B', stripe: '#E8B838', iron: '#3A414A', steel: '#B4C0CC', brass: '#D4A24C', rubber: '#2B3038', led: '#FF5A2C' },
    military_olive:    { paint: '#4B5E3C', stripe: '#D6C48A', iron: '#333A3E', steel: '#9AA6AE', brass: '#C49A48', rubber: '#262A2D', led: '#FFB830' },
    industrial_yellow: { paint: '#E0A422', stripe: '#2B313A', iron: '#383F48', steel: '#B8C4D0', brass: '#D8A64E', rubber: '#292E35', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;

  const S = scaleVal;
  const drumH = barrelHeight * S;
  const rDrum = 0.295 * S;
  const headY = drumH - 0.038 * S;
  const rHead = rDrum - 0.026 * S;
  const hatchX = -0.025 * S;
  const hatchZ = -0.045 * S;
  const rNeck = 0.064 * S;
  const neckH = 0.046 * S;
  const lidHingeY = headY + neckH;
  const lidHingeZ = hatchZ - rNeck * 0.90;
  const bungX = -0.145 * S;
  const bungZ = 0.098 * S;
  const rBung = 0.032 * S;
  const valveX = 0.132 * S;
  const valveZ = 0.105 * S;
  const valveTopY = headY + 0.068 * S;
  const pumpX = 0.125 * S;
  const pumpZ = -0.095 * S;
  const pumpH = 0.285 * S;
  const rPump = 0.028 * S;
  const rGauge = 0.044 * S;
  const L = strictLayout({
    S, drumH, rDrum, headY, rHead,
    hatchX, hatchZ, rNeck, neckH, lidHingeY, lidHingeZ,
    bungX, bungZ, rBung, valveX, valveZ, valveTopY,
    pumpX, pumpZ, pumpH, rPump, rGauge, ribCount, hasPumpAndGauge
  });

  const matPaint = makeMat('mat_barrel_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_barrel_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barrel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_barrel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDarkBore = makeMat('mat_barrel_bore', 'secondary_trim', {
    color: '#191D23', roughness: 0.84, metalness: 0.05
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    if (matByName.mat_barrel_paint) matByName.mat_barrel_paint.color.set(p.paint);
    if (matByName.mat_barrel_stripe) matByName.mat_barrel_stripe.color.set(p.stripe);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_steel) matByName.mat_barrel_steel.color.set(p.steel);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rubber) matByName.mat_barrel_rubber.color.set(p.rubber);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_status_led, p.led, 0.22);
      setNightEmissive(matByName.mat_status_led, p.led, 1.65);
    }
  });

  const drumProfile = [
    [0, 0.014 * S],
    [L.rDrum - 0.032 * S, 0.014 * S],
    [L.rDrum - 0.022 * S, 0],
    [L.rDrum + 0.008 * S, 0],
    [L.rDrum + 0.012 * S, 0.028 * S],
    [L.rDrum, 0.048 * S],
    [L.rDrum * 1.012, L.drumH * 0.50],
    [L.rDrum, L.drumH - 0.048 * S],
    [L.rDrum + 0.014 * S, L.drumH - 0.024 * S],
    [L.rDrum + 0.010 * S, L.drumH],
    [L.rDrum - 0.016 * S, L.drumH],
    [L.rHead, L.headY],
    [0, L.headY]
  ];
  const barrelGeo = makeLatheProfile(drumProfile, 28, null, 38);
  const barrelMesh = markNamedPart(makeMesh('barrel_shell', barrelGeo, matPaint));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const stripeBandProfile = [
    [0, L.drumH * 0.36],
    [L.rDrum * 1.018, L.drumH * 0.36],
    [L.rDrum * 1.020, L.drumH * 0.64],
    [0, L.drumH * 0.64]
  ];
  const stripeGeo = makeLatheProfile(stripeBandProfile, 28, null, 32);
  const stripeMesh = makeMesh('barrel_center_band', stripeGeo, matStripe);
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  const ribFractions = L.ribCount === 3 ? [0.17, 0.31, 0.71] : [0.30, 0.70];
  const ribH = 0.038 * S;
  const ribGeo = makeLatheProfile([
    [0, -ribH * 0.5],
    [L.rDrum + 0.004 * S, -ribH * 0.5],
    [L.rDrum + 0.026 * S, -ribH * 0.22],
    [L.rDrum + 0.028 * S, 0],
    [L.rDrum + 0.026 * S, ribH * 0.22],
    [L.rDrum + 0.004 * S, ribH * 0.5],
    [0, ribH * 0.5]
  ], 28, null, 45);
  for (const [idx, frac] of ribFractions.entries()) {
    const ribMesh = markNamedPart(makeMesh(`barrel_rib_${idx + 1}`, ribGeo, matIron));
    ribMesh.position.y = L.drumH * frac;
    animGroup.add(ribMesh);
  }
  ribGeo.dispose();

  const chimeGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rDrum - 0.018 * S, -0.022 * S],
    [L.rDrum + 0.019 * S, -0.016 * S],
    [L.rDrum + 0.022 * S, 0],
    [L.rDrum + 0.018 * S, 0.018 * S],
    [L.rDrum - 0.018 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 28, null, 40);
  const topChime = markNamedPart(makeMesh('chime_ring_top', chimeGeo, matSteel));
  topChime.position.y = L.drumH - 0.016 * S;
  animGroup.add(topChime);
  const botChime = markNamedPart(makeMesh('chime_ring_bot', chimeGeo, matIron));
  botChime.position.y = 0.024 * S;
  animGroup.add(botChime);
  chimeGeo.dispose();

  const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (const [ci, cx] of [[1, -0.028 * S], [2, 0.028 * S]]) {
    const lug = makeMesh(`chime_clamp_lug_${ci}`, clampLugGeo, matSteel);
    lug.position.set(cx, L.drumH - 0.016 * S, -(L.rDrum + 0.022 * S));
    animGroup.add(lug);
  }
  clampLugGeo.dispose();
  const clampBolt = makeStrutBetween('chime_clamp_bolt', [-0.046 * S, L.drumH - 0.016 * S, -(L.rDrum + 0.034 * S)], [0.046 * S, L.drumH - 0.016 * S, -(L.rDrum + 0.034 * S)], 0.008 * S, matBrass, { radialSeg: 8, parent: animGroup });
  clampBolt.castShadow = true;

  const bumperGeo = makeRoundedBox(0.078 * S, 0.034 * S, 0.032 * S, 0.008 * S, 1, 2.3);
  for (let bi = 0; bi < 4; bi++) {
    const ang = Math.PI * 0.25 + bi * Math.PI * 0.5;
    const bumper = makeMesh(`base_bumper_${bi + 1}`, bumperGeo, matRubber);
    bumper.position.set(Math.sin(ang) * (L.rDrum + 0.012 * S), 0.024 * S, Math.cos(ang) * (L.rDrum + 0.012 * S));
    bumper.rotation.y = ang;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.064 * S, 8);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`carry_lug_${sideTag}`, earGeo, matIron));
    ear.position.set(sx * (L.rDrum + 0.010 * S), L.drumH - 0.095 * S, 0);
    animGroup.add(ear);
    const pin = makeMesh(`carry_pin_${sideTag}`, pinGeo, matSteel);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(sx * (L.rDrum + 0.022 * S), L.drumH - 0.095 * S, 0);
    animGroup.add(pin);
  }
  earGeo.dispose();
  pinGeo.dispose();

  const weldSeamGeo = makeRoundedBox(0.018 * S, L.drumH - 0.08 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const weldSeam = makeMesh('rear_weld_seam', weldSeamGeo, matIron);
  weldSeam.position.set(0.095 * S, L.drumH * 0.5, -(L.rDrum - 0.008 * S));
  animGroup.add(weldSeam);
  weldSeamGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const specPlate = markNamedPart(makeMesh('rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(0, L.drumH * 0.51, -(L.rDrum + 0.008 * S));
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const rx of [-0.072 * S, 0.072 * S]) {
    for (const ry of [-0.038 * S, 0.038 * S]) {
      const rv = makeMesh(`spec_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(rx, L.drumH * 0.51 + ry, -(L.rDrum + 0.017 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8B838';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UN 1A1 / CLASS 3', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CAP 208L · MAX 250 KPA', w * 0.5, 84, w - 32);
    ctx2d.fillStyle = '#8FA0B2';
    for (let bx = 28; bx < w - 28; bx += 14) {
      ctx2d.fillRect(bx, 100, (bx % 28 === 0 ? 8 : 4), 16);
    }
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('barrel_rear_spec_decal', specPlate, matRearDecal, [0.155 * S, 0.088 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    const cx = w * 0.26;
    const cy = h * 0.50;
    const dr = h * 0.30;
    ctx2d.fillStyle = '#D93829';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - dr);
    ctx2d.lineTo(cx + dr, cy);
    ctx2d.lineTo(cx, cy + dr);
    ctx2d.lineTo(cx - dr, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - dr * 0.55);
    ctx2d.quadraticCurveTo(cx + dr * 0.42, cy - dr * 0.05, cx, cy + dr * 0.48);
    ctx2d.quadraticCurveTo(cx - dr * 0.42, cy - dr * 0.05, cx, cy - dr * 0.55);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLAMMABLE', w * 0.43, h * 0.46, w * 0.50);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('FUEL · 55 GAL', w * 0.43, h * 0.72, w * 0.50);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
  const decalH = Math.min(0.21 * S, L.drumH * 0.23);
  mountSurfaceDecal('barrel_front_stencil', stripeMesh, matHazardDecal, [decalH * 1.85, decalH], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const neckGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rNeck + 0.016 * S, -0.012 * S],
    [L.rNeck + 0.014 * S, 0.012 * S],
    [L.rNeck, 0.018 * S],
    [L.rNeck, L.neckH],
    [L.rNeck * 0.74, L.neckH],
    [L.rNeck * 0.72, 0.014 * S],
    [0, 0.014 * S]
  ], 20, null, 40);
  const fillerNeck = markNamedPart(makeMesh('filler_neck_collar', neckGeo, matSteel));
  fillerNeck.position.set(L.hatchX, L.headY, L.hatchZ);
  animGroup.add(fillerNeck);
  neckGeo.dispose();

  const boreGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rNeck * 0.71, 0.004 * S],
    [L.rNeck * 0.71, 0.022 * S],
    [0, 0.022 * S]
  ], 16, null, 35);
  const fillerBore = makeMesh('filler_bore_interior', boreGeo, matDarkBore);
  fillerBore.position.set(L.hatchX, L.headY, L.hatchZ);
  animGroup.add(fillerBore);
  boreGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rNeck * 0.85, 0.006 * S, 8, 18);
  const gasket = makeMesh('filler_rubber_gasket', gasketGeo, matRubber);
  gasket.rotation.x = Math.PI * 0.5;
  gasket.position.set(L.hatchX, L.lidHingeY + 0.002 * S, L.hatchZ);
  animGroup.add(gasket);
  gasketGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hatchX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.12, 0],
    [L.rNeck * 1.14, 0.016 * S],
    [L.rNeck * 0.92, 0.032 * S],
    [L.rNeck * 0.45, 0.038 * S],
    [0, 0.038 * S]
  ], 20, null, 40);
  const fillerCap = markNamedPart(makeMesh('filler_cap_lid', capGeo, matBrass));
  fillerCap.position.set(0, 0.002 * S, L.rNeck * 0.90);
  lidOffset.add(fillerCap);
  capGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const latchTab = makeMesh('lid_latch_tab', latchTabGeo, matIron);
  latchTab.position.set(0, 0.012 * S, L.rNeck * 1.98);
  lidOffset.add(latchTab);
  latchTabGeo.dispose();

  const hingeKnuckle = makeMesh('lid_hinge_knuckle', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.048 * S, 8), matIron);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, 0.008 * S, 0);
  lidOffset.add(hingeKnuckle);

  const hexPts = [];
  for (let hi = 0; hi < 6; hi++) {
    const a = (hi / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBung, Math.sin(a) * L.rBung]);
  }
  const bungGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.028 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  const bungPlug = markNamedPart(makeMesh('vent_bung_plug', bungGeo, matBrass));
  bungPlug.position.set(L.bungX, L.headY + 0.008 * S, L.bungZ);
  animGroup.add(bungPlug);
  bungGeo.dispose();

  const valveBodyGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.026 * S, -0.010 * S],
    [0.022 * S, 0.034 * S],
    [0.028 * S, 0.046 * S],
    [0.018 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 14, null, 38);
  const valveBody = markNamedPart(makeMesh('shutoff_valve_body', valveBodyGeo, matBrass));
  valveBody.position.set(L.valveX, L.headY, L.valveZ);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.valveX, L.valveTopY, L.valveZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 1.48] });
  const leverArm = makeStrutBetween('valve_lever_arm', [0, 0, 0], [0.095 * S, 0.016 * S, 0], 0.008 * S, matSteel, { radialSeg: 8, parent: leverOffset });
  leverArm.castShadow = true;
  const leverGripGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.020 * S, 0.007 * S, 1, 2.2);
  const leverGrip = makeMesh('valve_lever_grip', leverGripGeo, matRubber);
  leverGrip.position.set(0.088 * S, 0.015 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const ledHousingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.020 * S, -0.008 * S],
    [0.018 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12, null, 35);
  const ledDomeGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);

  if (L.hasPumpAndGauge) {
    const pumpStemGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rPump + 0.018 * S, -0.014 * S],
      [L.rPump + 0.014 * S, 0.022 * S],
      [L.rPump, 0.030 * S],
      [L.rPump, L.pumpH - 0.045 * S],
      [L.rPump * 1.48, L.pumpH - 0.036 * S],
      [L.rPump * 1.48, L.pumpH],
      [L.rPump * 1.15, L.pumpH + 0.016 * S],
      [0, L.pumpH + 0.016 * S]
    ], 18, null, 40);
    const pumpBody = markNamedPart(makeMesh('siphon_pump_body', pumpStemGeo, matIron));
    pumpBody.position.set(L.pumpX, L.headY, L.pumpZ);
    animGroup.add(pumpBody);
    pumpStemGeo.dispose();

    const spoutGeo = makeTaperedTube([
      [L.pumpX + L.rPump * 0.8, L.headY + L.pumpH - 0.018 * S, L.pumpZ],
      [L.pumpX + 0.105 * S, L.headY + L.pumpH + 0.018 * S, L.pumpZ + 0.012 * S],
      [L.pumpX + 0.165 * S, L.headY + L.pumpH - 0.028 * S, L.pumpZ + 0.028 * S],
      [L.pumpX + 0.180 * S, L.headY + L.pumpH - 0.082 * S, L.pumpZ + 0.032 * S]
    ], [0.016 * S, 0.014 * S, 0.013 * S, 0.011 * S], 14, 10, { capEnds: true });
    const spoutMesh = markNamedPart(makeMesh('siphon_pump_spout', spoutGeo, matSteel));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const crankArm = makeStrutBetween(
      'pump_crank_arm',
      [L.pumpX - L.rPump * 1.1, L.headY + L.pumpH - 0.018 * S, L.pumpZ],
      [L.pumpX - 0.115 * S, L.headY + L.pumpH + 0.048 * S, L.pumpZ - 0.022 * S],
      0.009 * S, matSteel, { radialSeg: 8, parent: animGroup }
    );
    crankArm.castShadow = true;
    const crankKnob = makeMesh('pump_crank_knob', makeRoundedBox(0.052 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.2), matRubber);
    crankKnob.position.set(L.pumpX - 0.135 * S, L.headY + L.pumpH + 0.048 * S, L.pumpZ - 0.022 * S);
    animGroup.add(crankKnob);

    const gaugeGeo = makeLatheProfile([
      [0, -0.020 * S],
      [L.rGauge * 0.88, -0.020 * S],
      [L.rGauge, -0.012 * S],
      [L.rGauge, 0.014 * S],
      [L.rGauge * 0.92, 0.020 * S],
      [0, 0.020 * S]
    ], 20, null, 38);
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge_housing', gaugeGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.pumpX, L.headY + L.pumpH - 0.024 * S, L.pumpZ + L.rPump * 1.55);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6F2E8';
      ctx2d.fillRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.42;
      ctx2d.strokeStyle = '#222831';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI * 0.75, Math.PI * 2.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D93829';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad - 10, Math.PI * 1.80, Math.PI * 2.25);
      ctx2d.stroke();
      ctx2d.fillStyle = '#222831';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + rad * 0.58, w * 0.5);
      ctx2d.strokeStyle = '#C4353B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.36);
      ctx2d.stroke();
      ctx2d.fillStyle = '#222831';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.84, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const lensMesh = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.scale.set(1, 0.35, 1);
    lensMesh.position.set(L.pumpX, L.headY + L.pumpH - 0.024 * S, L.pumpZ + L.rPump * 1.55 + 0.018 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const ledBase = makeMesh('status_led_housing', ledHousingGeo, matIron);
    ledBase.position.set(L.pumpX, L.headY + L.pumpH + 0.014 * S, L.pumpZ);
    animGroup.add(ledBase);
    const ledDome = markNamedPart(makeMesh('status_led_beacon', ledDomeGeo, matLed, false));
    ledDome.position.set(L.pumpX, L.headY + L.pumpH + 0.032 * S, L.pumpZ);
    animGroup.add(ledDome);
  } else {
    const ledBase = makeMesh('status_led_housing', ledHousingGeo, matIron);
    ledBase.position.set(L.pumpX, L.headY + 0.006 * S, L.pumpZ);
    animGroup.add(ledBase);
    const ledDome = markNamedPart(makeMesh('status_led_beacon', ledDomeGeo, matLed, false));
    ledDome.position.set(L.pumpX, L.headY + 0.024 * S, L.pumpZ);
    animGroup.add(ledDome);
  }
  ledHousingGeo.dispose();
  ledDomeGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.drumH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.hatchX, L.headY + L.neckH * 0.65, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasPumpAndGauge
      ? [L.pumpX + 0.180 * S, L.headY + L.pumpH - 0.086 * S, L.pumpZ + 0.032 * S]
      : [L.valveX, L.valveTopY + 0.015 * S, L.valveZ],
    [0, 0, 0],
    { accepts: ['pipe_port', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_steel_fuel_barrel',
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