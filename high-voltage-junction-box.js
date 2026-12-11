// Asset: high_voltage_junction_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'high_voltage_junction_box',
  name: 'High Voltage Junction Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'switch_trigger', 'customizable_colorway'],
  sceneTags: ['industrial', 'electrical', 'high_voltage', 'junction_box', 'breaker', 'hazard', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside breaker cavity for fuse cores, keycards, or electric arc VFX',
    top_stack: 'Top drip-hood center for warning beacons or small sensor props',
    pipe_port_top: 'Upper conduit exit port for modular pipe routing',
    pipe_port_bot: 'Lower cable gland entry port for floor or wall power conduits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_gray',
      options: ['industrial_gray', 'hazard_yellow', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasConduitRig: {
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
      label: 'Industrial Main Box',
      values: { colorway: 'industrial_gray', accentColor: '', boxHeight: 0.72, hasConduitRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Relay Box',
      values: { colorway: 'military_olive', accentColor: '', boxHeight: 0.56, hasConduitRig: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'High-Load Breaker Cabinet',
      values: { colorway: 'hazard_yellow', accentColor: '', boxHeight: 0.96, hasConduitRig: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Night Substation',
      values: { colorway: 'industrial_gray', accentColor: '#00E5FF', boxHeight: 0.76, hasConduitRig: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush Wall Panel',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', boxHeight: 0.84, hasConduitRig: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_breaker_lever',
    'heavy_power_cable_coil',
    'factory_warning_beacon',
    'wall_conduit_pipe_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_gray', 'hazard_yellow', 'military_olive'], 'industrial_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.56, 0.96, 0.72);
  const hasConduitRig = options.hasConduitRig !== undefined ? Boolean(options.hasConduitRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasConduitRig, openAmount, nightMode, scale: scaleVal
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
    industrial_gray: { body: '#6D7A87', trim: '#2E343C', steel: '#A8B5C2', copper: '#C87842', ceramic: '#8B4A36', grip: '#D43838', led: '#2AE87B', warn: '#FF9E2C' },
    hazard_yellow:   { body: '#D9A62E', trim: '#2A2E34', steel: '#9CA8B4', copper: '#C97A40', ceramic: '#7E4432', grip: '#C92C36', led: '#00E5FF', warn: '#FF5E2B' },
    military_olive:  { body: '#5C694D', trim: '#2C3028', steel: '#8E9690', copper: '#BC7440', ceramic: '#7D4A38', grip: '#C83B32', led: '#4CFF68', warn: '#FFB02E' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_gray;
  const ledHex = resolveHex(accentColor, pal.led);
  const warnHex = pal.warn;

  const S = scaleVal;
  const boxW = 0.52 * S;
  const boxH = boxHeight * S;
  const boxD = 0.24 * S;
  const wallT = 0.036 * S;
  const recessD = 0.178 * S;
  const boxCenterY = boxH * 0.5 + 0.18 * S;
  const boxTopY = boxCenterY + boxH * 0.5;
  const boxBotY = boxCenterY - boxH * 0.5;
  const boxFrontZ = boxD * 0.5;
  const boxBackZ = -boxD * 0.5;
  const cavityBackZ = boxFrontZ - recessD;
  const innerW = boxW - wallT * 2;
  const innerH = boxH - wallT * 2;
  const gasketThick = 0.009 * S;
  const doorW = boxW - 0.010 * S;
  const doorH = boxH - 0.010 * S;
  const doorThick = 0.028 * S;
  const rMeter = 0.064 * S;
  const rLed = 0.016 * S;
  const rConduit = 0.022 * S;
  const rBolt = 0.010 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, recessD, boxCenterY, boxTopY, boxBotY,
    boxFrontZ, boxBackZ, cavityBackZ, innerW, innerH, gasketThick,
    doorW, doorH, doorThick, rMeter, rLed, rConduit, rBolt,
    smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4)),
    hasConduitRig
  });

  const matBody = makeMat('mat_jbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.38,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_jbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_jbox_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matCopper = makeMat('mat_jbox_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_jbox_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.38, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matGrip = makeMat('mat_jbox_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_jbox_glass', 'glass_clear', {
    color: '#D2EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLedOn = makeMat('mat_jbox_led_on', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedWarn = makeMat('mat_jbox_led_warn', 'emissive_core', {
    color: warnHex, roughness: 0.14, metalness: 0.10,
    emissive: warnHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: warnHex, dayEmissiveIntensity: 0.22,
    nightEmissive: warnHex, nightEmissiveIntensity: 1.35
  });

  const matHazardDecal = makeCanvasDecal('mat_jbox_hazard_decal', (ctx, w, h) => {
    ctx.fillStyle = '#E8B828';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#181A1E';
    ctx.lineWidth = 14;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#181A1E';
    ctx.fillRect(22, 22, w - 44, 78);
    ctx.fillStyle = '#F5C42F';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DANGER', w * 0.5, 62, w - 72);

    ctx.beginPath();
    ctx.moveTo(w * 0.5, 118);
    ctx.lineTo(w * 0.80, 344);
    ctx.lineTo(w * 0.20, 344);
    ctx.closePath();
    ctx.fillStyle = '#F7C932';
    ctx.fill();
    ctx.lineWidth = 18;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#181A1E';
    ctx.stroke();

    ctx.fillStyle = '#181A1E';
    ctx.beginPath();
    ctx.moveTo(w * 0.53, 166);
    ctx.lineTo(w * 0.43, 250);
    ctx.lineTo(w * 0.51, 250);
    ctx.lineTo(w * 0.46, 322);
    ctx.lineTo(w * 0.59, 232);
    ctx.lineTo(w * 0.50, 232);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#181A1E';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('HIGH VOLTAGE', w * 0.5, 398, w - 64);
    ctx.font = 'bold 28px monospace';
    ctx.fillText('480V · 3-PHASE · ISOLATE', w * 0.5, 450, w - 64);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });

  const matMeterDecal = makeCanvasDecal('mat_jbox_meter_decal', (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx.fillStyle = '#F2EFE6';
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#262C33';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, rad * 0.82, Math.PI * 0.82, Math.PI * 2.18);
    ctx.stroke();
    ctx.strokeStyle = '#D9342B';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(cx, cy, rad * 0.78, Math.PI * 1.82, Math.PI * 2.16);
    ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.82 + (i / 8) * Math.PI * 1.36;
      const r0 = rad * 0.66;
      const r1 = rad * 0.82;
      ctx.strokeStyle = i >= 6 ? '#D9342B' : '#1E2329';
      ctx.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }
    ctx.fillStyle = '#1E2329';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('kV', cx, cy + rad * 0.46, rad * 0.8);
    ctx.strokeStyle = '#D9342B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(-0.62) * rad * 0.72, cy + Math.sin(-0.62) * rad * 0.72);
    ctx.stroke();
    ctx.fillStyle = '#262C33';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
  }, {
    width: 256, height: 256, roughness: 0.34, metalness: 0.05, clipCircle: true,
    dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.05,
    nightEmissive: '#D8F2FF', nightEmissiveIntensity: 0.65
  });

  const matWiringDecal = makeCanvasDecal('mat_jbox_wiring_decal', (ctx, w, h) => {
    ctx.fillStyle = '#E6E2D5';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2B3138';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#2B3138';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('BUS L1 / L2 / L3', w * 0.5, 42, w - 40);
    for (let i = 0; i < 3; i++) {
      const y = 78 + i * 52;
      ctx.strokeStyle = i === 0 ? '#C93B3B' : i === 1 ? '#2F6FD6' : '#2C8C52';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(32, y);
      ctx.lineTo(w - 32, y);
      ctx.stroke();
      ctx.fillStyle = '#2B3138';
      ctx.fillRect(w * 0.44, y - 12, 32, 24);
    }
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_gray;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_jbox_body) matByName.mat_jbox_body.color.set(p.body);
    if (matByName.mat_jbox_trim) matByName.mat_jbox_trim.color.set(p.trim);
    if (matByName.mat_jbox_steel) matByName.mat_jbox_steel.color.set(p.steel);
    if (matByName.mat_jbox_copper) matByName.mat_jbox_copper.color.set(p.copper);
    if (matByName.mat_jbox_ceramic) matByName.mat_jbox_ceramic.color.set(p.ceramic);
    if (matByName.mat_jbox_grip) matByName.mat_jbox_grip.color.set(p.grip);
    if (matByName.mat_jbox_led_on) {
      matByName.mat_jbox_led_on.color.set(lHex);
      setDayEmissive(matByName.mat_jbox_led_on, lHex, 0.28);
      setNightEmissive(matByName.mat_jbox_led_on, lHex, 1.55);
    }
    if (matByName.mat_jbox_led_warn) {
      matByName.mat_jbox_led_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_jbox_led_warn, p.warn, 0.22);
      setNightEmissive(matByName.mat_jbox_led_warn, p.warn, 1.35);
    }
    if (matByName.mat_jbox_meter_decal) {
      setDayEmissive(matByName.mat_jbox_meter_decal, '#FFF5DC', 0.05);
      setNightEmissive(matByName.mat_jbox_meter_decal, '#D8F2FF', 0.65);
    }
  });

  // 1. Primary Hollow Recessed Steel Enclosure
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessD, 0.012 * S, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('jbox_enclosure', boxGeo, matBody));
  boxMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  // Weatherproof Top Drip Hood Overhang
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.044 * S, 0.032 * S, L.boxD + 0.054 * S, 0.010 * S, 2, L.smoothness));
  const hoodMesh = markNamedPart(makeMesh('jbox_rain_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.boxTopY + 0.014 * S, 0.018 * S);
  hoodMesh.rotation.x = 0.06;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Stepped Rubber Weather Gasket Rim on Front Opening
  const gasketGeo = makeRecessedPanel(L.boxW - 0.016 * S, L.boxH - 0.016 * S, L.gasketThick, 0.018 * S, L.gasketThick * 0.92, 0.003 * S, { upAxis: '+z', omitBack: true });
  const gasketMesh = makeMesh('jbox_weather_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, L.boxCenterY, L.boxFrontZ + L.gasketThick * 0.42);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Back-3/4 Detail: 4 Corner Wall-Mounting Lugs + Rear Rib Plate + Bolts
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.064 * S, 0.018 * S, 0.008 * S, 1, 2.8));
  const hexBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const lug = makeMesh(`jbox_mount_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matSteel);
      lug.position.set(sx * (L.boxW * 0.5 + 0.022 * S), L.boxCenterY + sy * (L.boxH * 0.5 - 0.068 * S), L.boxBackZ + 0.010 * S);
      animGroup.add(lug);

      const bolt = makeMesh(`jbox_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, hexBoltGeo, matTrim);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(sx * (L.boxW * 0.5 + 0.032 * S), L.boxCenterY + sy * (L.boxH * 0.5 - 0.068 * S), L.boxBackZ + 0.020 * S);
      animGroup.add(bolt);
    }
  }
  lugGeo.dispose();
  hexBoltGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.boxW * 0.72, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  for (const [ri, ry] of [[1, -0.24], [2, 0], [3, 0.24]]) {
    const rib = makeMesh(`jbox_rear_rib_${ri}`, rearRibGeo, matTrim);
    rib.position.set(0, L.boxCenterY + ry * L.boxH, L.boxBackZ - 0.005 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // 2. Interior High-Voltage Cavity Components (Backplate, Copper Busbars, 3-Pole Breakers, Cables)
  const backplateGeo = makeRoundedBox(L.innerW - 0.024 * S, L.innerH - 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const backplateMesh = markNamedPart(makeMesh('jbox_inner_backplate', backplateGeo, matSteel));
  backplateMesh.position.set(0, L.boxCenterY, L.cavityBackZ + 0.008 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  // Copper Busbars (3 vertical phase rails at upper cavity)
  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.innerH * 0.34, 0.014 * S, 0.004 * S, 1, 2.6));
  const insulatorStandGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.018 * S],
    [0.014 * S, 0.024 * S], [0.012 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const phaseXs = [-0.11 * S, 0, 0.11 * S];
  for (const [pi, px] of phaseXs.entries()) {
    const stand = makeMesh(`jbox_bus_standoff_${pi + 1}`, insulatorStandGeo, matCeramic);
    stand.rotation.x = Math.PI / 2;
    stand.position.set(px, L.boxCenterY + L.innerH * 0.22, L.cavityBackZ + 0.012 * S);
    animGroup.add(stand);

    const bar = makeMesh(`jbox_copper_bus_${pi + 1}`, busbarGeo, matCopper);
    bar.position.set(px, L.boxCenterY + L.innerH * 0.22, L.cavityBackZ + 0.046 * S);
    animGroup.add(bar);
  }
  busbarGeo.dispose();
  insulatorStandGeo.dispose();

  // DIN Rail & 3 Modular Circuit Breakers with Toggle Switches
  const dinGeo = makeRoundedBox(L.innerW - 0.048 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const dinRail = makeMesh('jbox_din_rail', dinGeo, matSteel);
  dinRail.position.set(0, L.boxCenterY - L.innerH * 0.08, L.cavityBackZ + 0.020 * S);
  animGroup.add(dinRail);
  dinGeo.dispose();

  const breakerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.118 * S, 0.064 * S, 0.008 * S, 1, 2.6));
  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  for (const [bi, bx] of phaseXs.entries()) {
    const brk = makeMesh(`jbox_breaker_mod_${bi + 1}`, breakerBodyGeo, matTrim);
    brk.position.set(bx, L.boxCenterY - L.innerH * 0.08, L.cavityBackZ + 0.056 * S);
    animGroup.add(brk);

    const tog = makeMesh(`jbox_breaker_toggle_${bi + 1}`, toggleGeo, matGrip);
    tog.position.set(bx, L.boxCenterY - L.innerH * 0.06, L.cavityBackZ + 0.094 * S);
    tog.rotation.x = bi === 1 ? 0.35 : -0.35;
    animGroup.add(tog);

    const cablePts = [
      [bx, L.boxCenterY - L.innerH * 0.16, L.cavityBackZ + 0.064 * S],
      [bx * 0.85, L.boxCenterY - L.innerH * 0.30, L.cavityBackZ + 0.082 * S],
      [bx * 0.55, L.boxBotY + L.wallT * 0.65, L.cavityBackZ + 0.052 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.011 * S, 10, 8, { capEnds: true });
    animGroup.add(makeMesh(`jbox_inner_cable_${bi + 1}`, cableGeo, matTrim));
    cableGeo.dispose();
  }
  breakerBodyGeo.dispose();
  toggleGeo.dispose();

  // Internal Live Status Arc Indicator LED
  const innerLedGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const innerLed = makeMesh('jbox_inner_status_led', innerLedGeo, matLedOn, false);
  innerLed.position.set(L.innerW * 0.36, L.boxCenterY + L.innerH * 0.36, L.cavityBackZ + 0.024 * S);
  animGroup.add(innerLed);
  innerLedGeo.dispose();

  // 3. Hinged Front Access Door (`door_l_pivot` on -X viewer-left edge, opens outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.boxW * 0.5, L.boxCenterY, L.boxFrontZ + L.gasketThick], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.011 * S, 2, L.smoothness));
  const doorMesh = markNamedPart(makeMesh('jbox_front_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5 + 0.005 * S, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Heavy Cast Hinge Barrels Bridging Left Rim to Door
  const hingeGeo = makeLatheProfile([
    [0, -0.036 * S], [0.015 * S, -0.036 * S], [0.017 * S, -0.026 * S],
    [0.017 * S, 0.026 * S], [0.015 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const [hi, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const hinge = makeMesh(`jbox_hinge_barrel_${hi}`, hingeGeo, matSteel);
    hinge.position.set(-L.boxW * 0.5 - 0.004 * S, L.boxCenterY + hy, L.boxFrontZ + L.gasketThick * 0.8);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // Front Door Warning Sign Decal (Center-Lower)
  mountSurfaceDecal('jbox_hazard_decal', doorMesh, matHazardDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Inside-Door Wiring Diagram Decal (Visible when door is open!)
  mountSurfaceDecal('jbox_wiring_decal', doorMesh, matWiringDecal, [0.20 * S, 0.20 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Upper Door Analog Voltmeter Assembly (Bezel + Circular Dial + Glass Cover)
  const meterX = L.doorW * 0.36;
  const meterY = L.doorH * 0.27;
  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rMeter * 1.12, 0], [L.rMeter * 1.14, 0.014 * S],
    [L.rMeter * 1.02, 0.024 * S], [L.rMeter * 0.88, 0.024 * S],
    [L.rMeter * 0.88, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const meterBezel = markNamedPart(makeMesh('jbox_voltmeter_bezel', bezelGeo, matTrim));
  meterBezel.rotation.x = Math.PI / 2;
  meterBezel.position.set(meterX, meterY, L.doorThick - 0.003 * S);
  doorOffset.add(meterBezel);
  bezelGeo.dispose();

  const dialBackGeo = new THREE.CylinderGeometry(L.rMeter * 0.90, L.rMeter * 0.90, 0.010 * S, 18);
  const dialBackMesh = makeMesh('jbox_voltmeter_back', dialBackGeo, matSteel);
  dialBackMesh.rotation.x = Math.PI / 2;
  dialBackMesh.position.set(meterX, meterY, L.doorThick + 0.008 * S);
  doorOffset.add(dialBackMesh);
  dialBackGeo.dispose();

  mountSurfaceDecal('jbox_meter_dial', dialBackMesh, matMeterDecal, [L.rMeter * 1.62, L.rMeter * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: doorOffset
  });

  const lensGeo = new THREE.CylinderGeometry(L.rMeter * 0.92, L.rMeter * 0.92, 0.005 * S, 18);
  const lensMesh = makeMesh('jbox_voltmeter_glass', lensGeo, matGlass, false);
  lensMesh.rotation.x = Math.PI / 2;
  lensMesh.position.set(meterX, meterY, L.doorThick + 0.020 * S);
  doorOffset.add(lensMesh);
  lensGeo.dispose();

  // Twin Status Pilot Lamps (Active Green/Cyan + Amber Warning)
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.42, 0], [L.rLed * 1.42, 0.014 * S], [L.rLed * 1.10, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 12, 8);
  for (const [li, ly, lMat] of [[1, meterY + 0.036 * S, matLedOn], [2, meterY - 0.036 * S, matLedWarn]]) {
    const lx = L.doorW * 0.72;
    const collar = makeMesh(`jbox_pilot_collar_${li}`, collarGeo, matSteel);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(lx, ly, L.doorThick - 0.003 * S);
    doorOffset.add(collar);

    const dome = makeMesh(`jbox_pilot_lamp_${li}`, ledDomeGeo, lMat, false);
    dome.position.set(lx, ly, L.doorThick + 0.016 * S);
    doorOffset.add(dome);
  }
  collarGeo.dispose();
  ledDomeGeo.dispose();

  // Heavy T-Handle Cam Latch on Right Edge of Front Door
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.125 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const latchPlate = markNamedPart(makeMesh('jbox_door_latch_plate', latchPlateGeo, matTrim));
  latchPlate.position.set(L.doorW - 0.044 * S, 0, L.doorThick + 0.006 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchStemGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.032 * S, 8);
  const latchStem = makeMesh('jbox_latch_stem', latchStemGeo, matSteel);
  latchStem.rotation.x = Math.PI / 2;
  latchStem.position.set(L.doorW - 0.044 * S, 0, L.doorThick + 0.022 * S);
  doorOffset.add(latchStem);
  latchStemGeo.dispose();

  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.092 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const latchBar = makeMesh('jbox_latch_handle', latchBarGeo, matSteel);
  latchBar.position.set(L.doorW - 0.044 * S, 0, L.doorThick + 0.036 * S);
  doorOffset.add(latchBar);
  latchBarGeo.dispose();

  // Lower Cooling Louver Slats (Below Hazard Decal)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.56, 0.015 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const louv = makeMesh(`jbox_door_louver_${i + 1}`, louverGeo, matTrim);
    louv.position.set(L.doorW * 0.5 + 0.005 * S, -L.doorH * 0.34 - i * 0.028 * S, L.doorThick + 0.004 * S);
    louv.rotation.x = 0.28;
    doorOffset.add(louv);
  }
  louverGeo.dispose();

  // 4. Right-Side Master Disconnect Lever Mechanism (`lever_pivot`)
  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.135 * S, 0.096 * S, 0.010 * S, 1, 2.8));
  const switchBox = markNamedPart(makeMesh('jbox_disconnect_housing', switchBoxGeo, matTrim));
  switchBox.position.set(L.boxW * 0.5 + 0.014 * S, L.boxCenterY + 0.05 * S, 0.015 * S);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.5 + 0.036 * S, L.boxCenterY + 0.05 * S, 0.015 * S], {
    role: 'disconnect_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 120] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.22, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.024 * S, 10);
  const leverHub = makeMesh('jbox_lever_hub', leverHubGeo, matSteel);
  leverHub.rotation.z = Math.PI / 2;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0], [0.014 * S, 0], [0.011 * S, 0.165 * S], [-0.011 * S, 0.165 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const leverArm = makeMesh('jbox_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0.016 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S], [0.016 * S, -0.044 * S], [0.021 * S, -0.032 * S],
    [0.021 * S, 0.032 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('jbox_lever_grip', gripGeo, matGrip));
  leverGrip.rotation.z = Math.PI / 2;
  leverGrip.position.set(0.048 * S, 0.158 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 5. Structure Knob: Top Ceramic HV Bushings & Bent Conduit Rig vs Flush Blanking Plugs
  if (L.hasConduitRig) {
    const bushingGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S], [0.022 * S, 0.022 * S],
      [0.032 * S, 0.034 * S], [0.020 * S, 0.044 * S], [0.030 * S, 0.056 * S],
      [0.018 * S, 0.068 * S], [0.014 * S, 0.088 * S], [0, 0.088 * S]
    ], 14);
    for (const [ci, cx] of [[1, -0.145 * S], [2, 0.145 * S]]) {
      const bush = makeMesh(`jbox_hv_bushing_${ci}`, bushingGeo, matCeramic);
      bush.position.set(cx, L.boxTopY + 0.020 * S, 0.015 * S);
      animGroup.add(bush);

      const cap = makeMesh(`jbox_hv_cap_${ci}`, new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 10), matCopper);
      cap.position.set(cx, L.boxTopY + 0.114 * S, 0.015 * S);
      animGroup.add(cap);

      const topPipePts = [
        [cx, L.boxTopY + 0.018 * S, -0.052 * S],
        [cx, L.boxTopY + 0.145 * S, -0.052 * S],
        [cx, L.boxTopY + 0.195 * S, L.boxBackZ + 0.024 * S]
      ];
      const topPipeGeo = makeTaperedTube(topPipePts, L.rConduit, 14, 10, { capEnds: true });
      animGroup.add(makeMesh(`jbox_top_conduit_${ci}`, topPipeGeo, matSteel));
      topPipeGeo.dispose();

      const clampBracket = makeStrutBetween(
        `jbox_top_pipe_clamp_${ci}`,
        [cx, L.boxTopY + 0.150 * S, -0.052 * S],
        [cx, L.boxTopY + 0.150 * S, L.boxBackZ + 0.008 * S],
        [0.012 * S, 0.012 * S],
        matTrim,
        { embed: 0.010 * S, radialSeg: 8 }
      );
      animGroup.add(clampBracket);
    }
    bushingGeo.dispose();

    const glandGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, -0.018 * S],
      [0.022 * S, -0.028 * S], [0.022 * S, -0.044 * S], [0, -0.044 * S]
    ], 10);
    for (const [gi, gx] of [[1, -0.13 * S], [2, 0], [3, 0.13 * S]]) {
      const gland = makeMesh(`jbox_bot_gland_${gi}`, glandGeo, matSteel);
      gland.position.set(gx, L.boxBotY + 0.008 * S, -0.018 * S);
      animGroup.add(gland);

      if (gi !== 2) {
        const botPipePts = [
          [gx, L.boxBotY - 0.028 * S, -0.018 * S],
          [gx, L.boxBotY - 0.125 * S, -0.022 * S],
          [gx, L.boxBotY - 0.165 * S, L.boxBackZ + 0.024 * S]
        ];
        const botPipeGeo = makeTaperedTube(botPipePts, L.rConduit * 0.88, 12, 10, { capEnds: true });
        animGroup.add(makeMesh(`jbox_bot_conduit_${gi}`, botPipeGeo, matTrim));
        botPipeGeo.dispose();
      }
    }
    glandGeo.dispose();
  } else {
    const plugGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.010 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const [pi, px] of [[1, -0.12 * S], [2, 0.12 * S]]) {
      const topPlug = makeMesh(`jbox_top_plug_${pi}`, plugGeo, matTrim);
      topPlug.position.set(px, L.boxTopY + 0.026 * S, 0);
      animGroup.add(topPlug);

      const botPlug = makeMesh(`jbox_bot_plug_${pi}`, plugGeo, matTrim);
      botPlug.rotation.x = Math.PI;
      botPlug.position.set(px, L.boxBotY + 0.002 * S, 0);
      animGroup.add(botPlug);
    }
    plugGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boxCenterY - 0.03 * S, L.cavityBackZ + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boxTopY + 0.030 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pipe_port_top', animGroup, [0, L.boxTopY + (L.hasConduitRig ? 0.195 * S : 0.030 * S), -0.052 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('pipe_port_bot', animGroup, [0, L.boxBotY - (L.hasConduitRig ? 0.165 * S : 0.014 * S), -0.018 * S], [Math.PI, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([boxMesh, hoodMesh, switchBox], {
    name: 'col_jbox_enclosure',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_jbox_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}