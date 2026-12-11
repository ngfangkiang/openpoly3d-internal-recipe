// Asset: utility_transformer_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Pad-mounted electrical transformer cabinet with double hinged service doors,
// interior breaker lever & voltage gauge, cooling fin manifolds, and HV bushings.

export const meta = {
  id: 'utility_transformer_box',
  name: 'Utility Transformer Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_switch', 'customizable_colorway'],
  sceneTags: ['electrical', 'transformer', 'industrial', 'hazard', 'utility', 'power', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside electrical bay for fuse cartridges, tools, or spark VFX',
    top_stack: 'Top center of transformer roof hood for warning beacons or small props',
    slot_1: 'Right-side conduit flange port for external power cables or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'utility_green',
      options: ['utility_green', 'industrial_gray', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    coolingFinCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTopBushings: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Green Transformer',
      values: { colorway: 'utility_green', accentColor: '', boxWidth: 1.12, coolingFinCount: 4, hasTopBushings: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Service Box',
      values: { colorway: 'industrial_gray', accentColor: '', boxWidth: 0.85, coolingFinCount: 2, hasTopBushings: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Substation Cabinet',
      values: { colorway: 'hazard_yellow', accentColor: '', boxWidth: 1.45, coolingFinCount: 6, hasTopBushings: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Active Power Box',
      values: { colorway: 'utility_green', accentColor: '#00E5FF', boxWidth: 1.15, coolingFinCount: 5, hasTopBushings: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Sealed Junction Box',
      values: { colorway: 'industrial_gray', accentColor: '#FF9E2C', boxWidth: 1.30, coolingFinCount: 3, hasTopBushings: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'street_utility_pole',
    'industrial_cable_reel',
    'high_voltage_warning_sign',
    'portable_power_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['utility_green', 'industrial_gray', 'hazard_yellow'], 'utility_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.85, 1.45, 1.12);
  const coolingFinCount = clampInt(options.coolingFinCount, 2, 6, 4);
  const hasTopBushings = options.hasTopBushings !== undefined ? Boolean(options.hasTopBushings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, coolingFinCount, hasTopBushings, openAmount, nightMode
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
    utility_green:   { body: '#3B6E52', trim: '#2E353B', pad: '#7D848C', steel: '#A8B4C0', copper: '#D48A46', ceramic: '#6E4536', beacon: '#3FB950' },
    industrial_gray: { body: '#5B6570', trim: '#2B3038', pad: '#7A818A', steel: '#B8C4D0', copper: '#D4924C', ceramic: '#8B563E', beacon: '#00E5FF' },
    hazard_yellow:   { body: '#D99B26', trim: '#2C3036', pad: '#787E86', steel: '#9AA6B2', copper: '#CC7E3B', ceramic: '#664034', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.utility_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const boxW = boxWidth;
  const boxH = 1.18;
  const boxD = 0.78;
  const padH = 0.10;
  const padW = boxW + 0.24;
  const padD = boxD + 0.24;
  const wallThick = 0.055;
  const recessDepth = 0.32;
  const roofH = 0.10;
  const roofW = boxW + 0.09;
  const roofD = boxD + 0.09;
  const roofCenterY = padH + boxH + roofH * 0.5 - 0.012;
  const roofTopY = padH + boxH - 0.012 + roofH;
  const doorW = boxW * 0.5 - 0.022;
  const doorH = boxH - 0.11;
  const doorThick = 0.036;
  const doorY = padH + boxH * 0.5 + 0.008;
  const doorHingeX = boxW * 0.5 - 0.018;
  const doorHingeZ = boxD * 0.5 + 0.012;
  const cavityBackZ = boxD * 0.5 - recessDepth;
  const finProtrude = 0.092;
  const rConduit = 0.026;
  const rGauge = 0.072;
  const rBeacon = 0.028;

  const L = strictLayout({
    smooth, boxW, boxH, boxD, padH, padW, padD, wallThick, recessDepth,
    roofH, roofW, roofD, roofCenterY, roofTopY,
    doorW, doorH, doorThick, doorY, doorHingeX, doorHingeZ,
    cavityBackZ, finProtrude, rConduit, rGauge, rBeacon,
    coolingFinCount, hasTopBushings
  });

  const matPad = makeMat('mat_tx_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matBody = makeMat('mat_tx_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_tx_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.18, hdrMetalness: 0.38
  });
  const matSteel = makeMat('mat_tx_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_tx_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_tx_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.08
  });
  const matBreakerRed = makeMat('mat_tx_breaker_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.06
  });
  const matBeacon = makeMat('mat_tx_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.utility_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tx_body) matByName.mat_tx_body.color.set(p.body);
    if (matByName.mat_tx_trim) matByName.mat_tx_trim.color.set(p.trim);
    if (matByName.mat_tx_pad) matByName.mat_tx_pad.color.set(p.pad);
    if (matByName.mat_tx_steel) matByName.mat_tx_steel.color.set(p.steel);
    if (matByName.mat_tx_copper) matByName.mat_tx_copper.color.set(p.copper);
    if (matByName.mat_tx_ceramic) matByName.mat_tx_ceramic.color.set(p.ceramic);
    if (matByName.mat_tx_beacon) {
      matByName.mat_tx_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_tx_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_tx_beacon, bHex, 1.45);
    }
  });

  // 1. Concrete Foundation Pad & Anchor Bolts
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.018, 2, 2.8, 0.96));
  const padMesh = markNamedPart(makeMesh('transformer_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.044, 0.056, L.boxD + 0.044, 0.012, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('transformer_base_skirt', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.padH + 0.020, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.026, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pad_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.padW * 0.5 - 0.06), L.padH + 0.008, sz * (L.padD * 0.5 - 0.06));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Recessed Steel Cabinet & Sloped Roof Hood
  const cabinetGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.recessDepth, 0.016, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('transformer_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.padH + L.boxH * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.022, 2, L.smooth, 0.94));
  const roofMesh = markNamedPart(makeMesh('transformer_roof', roofGeo, matBody));
  roofMesh.position.set(0, L.roofCenterY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const dripLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.022, 0.026, L.roofD + 0.022, 0.008, 1, 2.6));
  const dripLip = makeMesh('transformer_roof_lip', dripLipGeo, matTrim);
  dripLip.position.set(0, L.padH + L.boxH - 0.006, 0);
  animGroup.add(dripLip);
  dripLipGeo.dispose();

  // Lifting eye lugs on roof top for crane hoisting (top-down silhouette detail)
  const lugGeo = new THREE.TorusGeometry(0.032, 0.009, 8, 14);
  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.024, 0.064, 0.006, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.boxW * 0.5 - 0.08);
    const lugBase = makeMesh(`roof_lug_base_${sx > 0 ? 'l' : 'r'}`, lugBaseGeo, matTrim);
    lugBase.position.set(lx, L.roofTopY + 0.004, 0);
    animGroup.add(lugBase);

    const lugRing = makeMesh(`roof_lug_ring_${sx > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
    lugRing.rotation.y = Math.PI * 0.5;
    lugRing.position.set(lx, L.roofTopY + 0.034, 0);
    animGroup.add(lugRing);
  }
  lugGeo.dispose();
  lugBaseGeo.dispose();

  // 3. Status Beacon Core Pivot (Front Roof Fascia)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.roofCenterY + 0.006, L.roofD * 0.5 + 0.004], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.062, 0.028, 0.010, 1, 2.6));
  const beaconBezel = makeMesh('status_beacon_bezel', beaconBezelGeo, matTrim);
  beaconBezel.position.set(0, 0, 0.004);
  corePivot.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
  const beaconLens = markNamedPart(makeMesh('status_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.scale.set(1.25, 0.85, 0.65);
  beaconLens.position.set(0, 0, 0.018);
  corePivot.add(beaconLens);
  beaconLensGeo.dispose();

  // 4. Interior Electrical Bay (Visible when Service Doors Open)
  const backplateW = L.boxW - 0.16;
  const backplateH = L.boxH - 0.20;
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backplateW, backplateH, 0.026, 0.008, 1, 2.6));
  const backplate = markNamedPart(makeMesh('interior_backplate', backplateGeo, matTrim));
  backplate.position.set(0, L.doorY, L.cavityBackZ + 0.010);
  animGroup.add(backplate);
  backplateGeo.dispose();

  // 3 Copper Busbars + Ceramic Standoffs
  const busbarH = backplateH * 0.72;
  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, busbarH, 0.014, 0.004, 1, 2.6));
  const standoffGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.044, 8);
  for (const [bIdx, bx] of [[-0.085], [0], [0.085]].map((v, i) => [i + 1, v[0]])) {
    const bar = makeMesh(`interior_busbar_${bIdx}`, busbarGeo, matCopper);
    bar.position.set(bx - L.boxW * 0.06, L.doorY - 0.02, L.cavityBackZ + 0.056);
    animGroup.add(bar);
    for (const sy of [-busbarH * 0.32, busbarH * 0.32]) {
      const standoff = makeMesh(`busbar_standoff_${bIdx}_${sy > 0 ? 't' : 'b'}`, standoffGeo, matCeramic);
      standoff.rotation.x = Math.PI * 0.5;
      standoff.position.set(bx - L.boxW * 0.06, L.doorY - 0.02 + sy, L.cavityBackZ + 0.036);
      animGroup.add(standoff);
    }
  }
  busbarGeo.dispose();
  standoffGeo.dispose();

  // Interior Analog Voltage Gauge (Circular Decal + Lathe Bezel)
  const gaugeX = -L.boxW * 0.26;
  const gaugeY = L.doorY + 0.24;
  const gaugeZ = L.cavityBackZ + 0.038;
  const gaugeGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.06, 0], [L.rGauge * 1.06, 0.032], [L.rGauge * 0.94, 0.042], [0, 0.042]
  ], 18);
  const gaugeMesh = markNamedPart(makeMesh('interior_voltage_gauge', gaugeGeo, matSteel));
  gaugeMesh.rotation.x = Math.PI * 0.5;
  gaugeMesh.position.set(gaugeX, gaugeY, gaugeZ - 0.012);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tx_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E353B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E353B';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E353B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + w * 0.25, w * 0.5);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - w * 0.16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E353B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('voltage_gauge_face', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Interior Articulated Main Breaker Switch (lever_pivot)
  const breakerBoxX = L.boxW * 0.25;
  const breakerBoxY = L.doorY - 0.04;
  const breakerHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.26, 0.056, 0.010, 1, 2.6));
  const breakerHousing = markNamedPart(makeMesh('interior_breaker_box', breakerHousingGeo, matSteel));
  breakerHousing.position.set(breakerBoxX, breakerBoxY, L.cavityBackZ + 0.046);
  animGroup.add(breakerHousing);
  breakerHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [breakerBoxX, breakerBoxY, L.cavityBackZ + 0.072], {
    role: 'breaker_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-50, 50] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.45, 0, 0] });
  const leverArm = makeStrutBetween('breaker_lever_arm', [0, 0, -0.01], [0, 0.11, 0.065], [0.011, 0.009], matSteel, { parent: leverOffset });
  leverArm.castShadow = true;
  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.030, 0.032, 0.010, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('breaker_lever_grip', leverGripGeo, matBreakerRed));
  leverGrip.position.set(0, 0.11, 0.068);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 5. Radiator Cooling Fin Manifolds (Sides + Rear for 4-View Polish)
  const finH = L.boxH * 0.72;
  const sideFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.finProtrude + 0.024, finH, 0.020, 0.006, 1, 2.5));
  const sideHeaderGeo = new THREE.CylinderGeometry(0.022, 0.022, L.boxD * 0.76, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const sy of [-finH * 0.40, finH * 0.40]) {
      const hdr = makeMesh(`side_header_${tag}_${sy > 0 ? 't' : 'b'}`, sideHeaderGeo, matBody);
      hdr.rotation.x = Math.PI * 0.5;
      hdr.position.set(sx * (L.boxW * 0.5 + L.finProtrude * 0.46), L.doorY + sy, 0);
      animGroup.add(hdr);
    }
    const zSpan = L.boxD * 0.64;
    for (let i = 0; i < L.coolingFinCount; i++) {
      const t = L.coolingFinCount > 1 ? i / (L.coolingFinCount - 1) - 0.5 : 0;
      const fin = makeMesh(`side_fin_${tag}_${i + 1}`, sideFinGeo, matBody);
      fin.position.set(sx * (L.boxW * 0.5 + L.finProtrude * 0.5 - 0.010), L.doorY, t * zSpan);
      animGroup.add(fin);
    }
  }
  sideFinGeo.dispose();
  sideHeaderGeo.dispose();

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, finH, L.finProtrude + 0.024, 0.006, 1, 2.5));
  const rearHeaderGeo = new THREE.CylinderGeometry(0.022, 0.022, L.boxW * 0.78, 8);
  for (const sy of [-finH * 0.40, finH * 0.40]) {
    const hdr = makeMesh(`rear_header_${sy > 0 ? 't' : 'b'}`, rearHeaderGeo, matBody);
    hdr.rotation.z = Math.PI * 0.5;
    hdr.position.set(0, L.doorY + sy, -(L.boxD * 0.5 + L.finProtrude * 0.46));
    animGroup.add(hdr);
  }
  const xSpan = L.boxW * 0.68;
  for (let i = 0; i < L.coolingFinCount; i++) {
    const t = L.coolingFinCount > 1 ? i / (L.coolingFinCount - 1) - 0.5 : 0;
    const fin = makeMesh(`rear_fin_${i + 1}`, rearFinGeo, matBody);
    fin.position.set(t * xSpan, L.doorY, -(L.boxD * 0.5 + L.finProtrude * 0.5 - 0.010));
    animGroup.add(fin);
  }
  rearFinGeo.dispose();
  rearHeaderGeo.dispose();

  // 6. Asymmetric Armored Power Conduit (-X Rear-Right Side -> Concrete Pad)
  const conduitX = -(L.boxW * 0.5 + 0.068);
  const conduitZ = L.boxD * 0.5 - 0.14;
  const conduitPts = [
    [-(L.boxW * 0.5 - 0.025), L.padH + 0.42, conduitZ],
    [conduitX, L.padH + 0.42, conduitZ],
    [conduitX, L.padH + 0.34, conduitZ],
    [conduitX, L.padH + 0.02, conduitZ],
    [conduitX, L.padH - 0.015, conduitZ]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 16, 10);
  const conduitMesh = markNamedPart(makeMesh('side_power_conduit', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const flangeGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.056, 0.024], [0.036, 0.032], [0, 0.032]], 12);
  const conduitFlange = makeMesh('conduit_pad_flange', flangeGeo, matTrim);
  conduitFlange.position.set(conduitX, L.padH - 0.004, conduitZ);
  animGroup.add(conduitFlange);
  flangeGeo.dispose();

  // 7. Optional Top Ceramic High-Voltage Bushings & Copper Jumpers
  if (L.hasTopBushings) {
    const riserW = L.boxW * 0.66;
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(riserW, 0.055, 0.22, 0.012, 2, L.smooth));
    const riserMesh = markNamedPart(makeMesh('top_bushing_riser', riserGeo, matTrim));
    riserMesh.position.set(0, L.roofTopY + 0.018, -0.06);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const bushingGeo = makeLatheProfile([
      [0, 0],
      [0.046, 0], [0.044, 0.024],
      [0.054, 0.048], [0.030, 0.062],
      [0.050, 0.092], [0.028, 0.106],
      [0.046, 0.136], [0.026, 0.150],
      [0.040, 0.178], [0.024, 0.194],
      [0.024, 0.214], [0, 0.214]
    ], 16);
    const capGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.022], [0.016, 0.036], [0, 0.036]], 12);

    const bSpan = riserW * 0.66;
    for (let i = 0; i < 3; i++) {
      const bx = (i - 1) * (bSpan * 0.5);
      const bush = markNamedPart(makeMesh(`hv_bushing_${i + 1}`, bushingGeo, matCeramic));
      bush.position.set(bx, L.roofTopY + 0.038, -0.06);
      animGroup.add(bush);

      const cap = makeMesh(`hv_bushing_cap_${i + 1}`, capGeo, matCopper);
      cap.position.set(bx, L.roofTopY + 0.248, -0.06);
      animGroup.add(cap);

      const cablePts = [
        [bx, L.roofTopY + 0.268, -0.06],
        [bx, L.roofTopY + 0.308, -0.14],
        [bx, L.roofTopY + 0.240, -0.22],
        [bx, L.roofTopY + 0.020, -0.15]
      ];
      const cableGeo = makeTaperedTube(cablePts, 0.0085, 12, 8);
      const cable = makeMesh(`hv_jumper_cable_${i + 1}`, cableGeo, matCopper);
      animGroup.add(cable);
      cableGeo.dispose();
    }
    bushingGeo.dispose();
    capGeo.dispose();
  }

  // 8. Double Hinged Front Service Doors (Zeroed Rest Pose + Offset Groups)
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012, 2, L.smooth));
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.72, 0.024, 0.018, 0.005, 1, 2.4));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.068, 8);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.14, 0.038, 0.007, 1, 2.6));

  // Left Door (+X hinge, opens outward via +Y rotation)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorY, L.doorHingeZ], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.65, 0] });
  const doorLPanel = markNamedPart(makeMesh('door_l_panel', doorGeo, matBody));
  doorLPanel.position.set(-L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorLOffset.add(doorLPanel);

  const handleL = makeMesh('door_l_handle', handleBarGeo, matSteel);
  handleL.position.set(-L.doorW + 0.048, -0.02, L.doorThick + 0.018);
  doorLOffset.add(handleL);

  // Right Door (-X hinge, opens outward via -Y rotation)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.doorY, L.doorHingeZ], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.65, 0] });
  const doorRPanel = markNamedPart(makeMesh('door_r_panel', doorGeo, matBody));
  doorRPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorROffset.add(doorRPanel);

  const handleR = makeMesh('door_r_handle', handleBarGeo, matSteel);
  handleR.position.set(L.doorW - 0.048, -0.02, L.doorThick + 0.018);
  doorROffset.add(handleR);

  // Louver vents & hinge knuckles for both doors
  for (const [sideTag, hostOffset, dirX] of [['l', doorLOffset, -1], ['r', doorROffset, 1]]) {
    for (let li = 0; li < 4; li++) {
      const slat = makeMesh(`door_${sideTag}_louver_${li + 1}`, louverGeo, matTrim);
      slat.rotation.x = 0.28;
      slat.position.set(dirX * L.doorW * 0.5, -L.doorH * 0.22 - li * 0.046, L.doorThick + 0.004);
      hostOffset.add(slat);
    }
    for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
      const knuckle = makeMesh(`door_${sideTag}_hinge_${hy > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matSteel);
      knuckle.position.set(0, hy, 0.004);
      hostOffset.add(knuckle);
    }
  }
  doorGeo.dispose();
  louverGeo.dispose();
  hingeKnuckleGeo.dispose();
  handleBarGeo.dispose();

  // 9. High-Voltage Hazard & Serial Nameplate Decals on Front Doors
  const matHazardDecal = makeCanvasDecal('mat_tx_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Hazard triangle
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.80, h * 0.66);
    ctx2d.lineTo(w * 0.20, h * 0.66);
    ctx2d.closePath();
    ctx2d.fillStyle = '#FFD43B';
    ctx2d.fill();
    ctx2d.lineWidth = 12;
    ctx2d.stroke();
    // Lightning bolt
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 74);
    ctx2d.lineTo(w * 0.42, 122);
    ctx2d.lineTo(w * 0.52, 122);
    ctx2d.lineTo(w * 0.46, 158);
    ctx2d.lineTo(w * 0.60, 112);
    ctx2d.lineTo(w * 0.50, 112);
    ctx2d.closePath();
    ctx2d.fill();
    // Label
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(22, h * 0.72, w - 44, h * 0.20);
    ctx2d.fillStyle = '#FFD43B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.86, w - 64);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.10 });

  mountSurfaceDecal('door_r_hazard_sign', doorRPanel, matHazardDecal, [L.doorW * 0.62, L.doorW * 0.62], {
    face: '+z',
    offsetUV: [0, 0.20],
    surfaceOffset: 0.0045,
    parent: doorROffset
  });

  const matSpecDecal = makeCanvasDecal('mat_tx_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT TX-400', w * 0.5, 48, w - 40);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('11kV / 400V 50Hz', w * 0.5, 92, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('door_l_spec_plate', doorLPanel, matSpecDecal, [L.doorW * 0.64, L.doorW * 0.32], {
    face: '+z',
    offsetUV: [0, 0.24],
    surfaceOffset: 0.0045,
    parent: doorLOffset
  });

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.doorY, L.cavityBackZ + 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + (L.hasTopBushings ? 0.055 : 0.002), 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [conduitX, L.padH + 0.025, conduitZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_transformer_body',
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