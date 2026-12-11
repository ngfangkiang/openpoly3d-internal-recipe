// Asset: retro_waffle_press | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop retro diner clamshell waffle press with hinged lid, cast-iron nib grids, analog top gauge, and optional Belgian waffle.

export const meta = {
  id: 'retro_waffle_press',
  name: 'Retro Countertop Waffle Press',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['retro', 'kitchen', 'waffle', 'appliance', 'diner', 'prop', 'breakfast'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower cast-iron griddle plate for cooked waffles or batter props',
    top_stack: 'Top dome center of closed waffle press lid for small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'diner_mint',
      options: ['diner_mint', 'cherry_chrome', 'butter_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasWaffleInside: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Diner Mint Waffle Press',
      values: { colorway: 'diner_mint', accentColor: '', plateWidth: 0.36, hasWaffleInside: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Mini Press',
      values: { colorway: 'butter_cream', accentColor: '', plateWidth: 0.28, hasWaffleInside: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cherry Diner Press',
      values: { colorway: 'cherry_chrome', accentColor: '', plateWidth: 0.48, hasWaffleInside: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Heating Press',
      values: { colorway: 'cherry_chrome', accentColor: '#FF9E2C', plateWidth: 0.38, hasWaffleInside: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Iron',
      values: { colorway: 'butter_cream', accentColor: '#00E5FF', plateWidth: 0.42, hasWaffleInside: false, openAmount: 0.85, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_chrome_toaster',
    'diner_syrup_dispenser',
    'vintage_drip_coffee_maker',
    'retro_kitchen_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['diner_mint', 'cherry_chrome', 'butter_cream'], 'diner_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.28, 0.48, 0.36);
  const hasWaffleInside = options.hasWaffleInside !== undefined ? Boolean(options.hasWaffleInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateWidth, hasWaffleInside, openAmount, nightMode, scale: scaleVal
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
    diner_mint:    { enamel: '#74C6B4', chrome: '#D6DEE6', iron: '#2F353E', bakelite: '#282322', powerLed: '#FF5252', readyLed: '#3FB950', coil: '#FF7A29', waffle: '#D9933B', butter: '#FFE27A' },
    cherry_chrome: { enamel: '#C93B4B', chrome: '#DCE3EB', iron: '#2A2F38', bakelite: '#242020', powerLed: '#FF9E2C', readyLed: '#00E5FF', coil: '#FF6B24', waffle: '#D48A32', butter: '#FFE588' },
    butter_cream:  { enamel: '#EFE0BC', chrome: '#D4DCE4', iron: '#353B45', bakelite: '#4B3224', powerLed: '#FF4B4B', readyLed: '#46C96E', coil: '#FF8A2B', waffle: '#CE842E', butter: '#FFDF73' }
  };
  const pal = PALETTES[colorway] || PALETTES.diner_mint;
  const powerHex = resolveHex(accentColor, pal.powerLed);
  const readyHex = pal.readyLed;
  const coilHex = resolveHex(accentColor, pal.coil);

  const S = scaleVal;
  const bodyW = plateWidth * S;
  const bodyD = plateWidth * 0.94 * S;
  const footH = 0.022 * S;
  const baseH = 0.086 * S;
  const plateW = bodyW - 0.068 * S;
  const plateD = bodyD - 0.068 * S;
  const plateH = 0.018 * S;
  const baseTopY = footH + baseH;
  const plateTopY = baseTopY - 0.014 * S + plateH * 0.5;
  const lidH = 0.074 * S;
  const lidHingeY = baseTopY + 0.012 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.008 * S;
  const rFoot = 0.022 * S;
  const rDial = 0.022 * S;
  const rLed = 0.0095 * S;
  const rGauge = 0.044 * S;
  const rPin = 0.011 * S;
  const rCord = 0.0075 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, plateW, plateD, plateH,
    baseTopY, plateTopY, lidH, lidHingeY, lidHingeZ,
    rFoot, rDial, rLed, rGauge, rPin, rCord
  });

  const matEnamel = makeMat('mat_press_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.14,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_press_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_press_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.72,
    metalness: 0.38,
    hdrMetalness: 0.65,
    microKind: 'panel_lines'
  });
  const matBakelite = makeMat('mat_press_bakelite', 'secondary_trim', {
    color: pal.bakelite,
    roughness: 0.64,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matWaffle = makeMat('mat_waffle_crust', 'organic_skin', {
    color: pal.waffle,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cork'
  });
  const matButter = makeMat('mat_butter_pat', 'cloth_accent', {
    color: pal.butter,
    roughness: 0.16,
    metalness: 0.02
  });
  const matPowerLed = makeMat('mat_led_power', 'emissive_core', {
    color: powerHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: powerHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: powerHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: powerHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReadyLed = makeMat('mat_led_ready', 'emissive_core', {
    color: readyHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: readyHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: readyHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: readyHex,
    nightEmissiveIntensity: 1.35
  });
  const matCoil = makeMat('mat_heater_coil', 'emissive_core', {
    color: '#4A3832',
    roughness: 0.56,
    metalness: 0.35,
    emissive: coilHex,
    emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: coilHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: coilHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_waffle_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF7E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9534F';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.25, Math.PI * 0.12);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.78, -Math.PI * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('READY', cx, cy - 32, w * 0.58);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#B84238';
    ctx2d.fillText('WAFFLE', cx, cy + 56, w * 0.62);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.16,
    metalness: 0.08,
    dayEmissive: '#FFF4D6',
    dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFE4A8',
    nightEmissiveIntensity: 0.65
  });

  const matRearPlateDecal = makeCanvasDecal('mat_waffle_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DINER PRESS 850W', w * 0.5, h * 0.45, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#AAB5C2';
    ctx2d.fillText('240V · 50Hz · SERIES 54', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.32 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.diner_mint;
    const pHex = rHex(applied.accentColor, p.powerLed);
    const cHex = rHex(applied.accentColor, p.coil);
    if (matByName.mat_press_enamel) matByName.mat_press_enamel.color.set(p.enamel);
    if (matByName.mat_press_chrome) matByName.mat_press_chrome.color.set(p.chrome);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_bakelite) matByName.mat_press_bakelite.color.set(p.bakelite);
    if (matByName.mat_waffle_crust) matByName.mat_waffle_crust.color.set(p.waffle);
    if (matByName.mat_butter_pat) matByName.mat_butter_pat.color.set(p.butter);
    if (matByName.mat_led_power) {
      matByName.mat_led_power.color.set(pHex);
      setDayEmissive(matByName.mat_led_power, pHex, 0.24);
      setNightEmissive(matByName.mat_led_power, pHex, 1.45);
    }
    if (matByName.mat_led_ready) {
      matByName.mat_led_ready.color.set(p.readyLed);
      setDayEmissive(matByName.mat_led_ready, p.readyLed, 0.20);
      setNightEmissive(matByName.mat_led_ready, p.readyLed, 1.35);
    }
    if (matByName.mat_heater_coil) {
      setDayEmissive(matByName.mat_heater_coil, cHex, 0.06);
      setNightEmissive(matByName.mat_heater_coil, cHex, 1.15);
    }
  });

  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, 0.032 * S, L.baseH * 0.56, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('waffle_base_housing', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const dripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.014 * S, L.bodyD + 0.012 * S, 0.005 * S, { segments: 2, smoothness: 2.35 }));
  const dripMesh = markNamedPart(makeMesh('waffle_base_chrome_trim', dripGeo, matChrome));
  dripMesh.position.set(0, L.baseTopY - 0.008 * S, 0);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.82, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`waffle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBakelite);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.bodyD * 0.58, 0.005 * S, { segments: 2, smoothness: 2.3 }));
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`waffle_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matChrome);
    sideTrim.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(sideTrim);
  }
  sideTrimGeo.dispose();

  const consoleW = L.bodyW * 0.62;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, 0.046 * S, 0.022 * S, 0.008 * S, { segments: 2, smoothness: 2.3 }));
  const consoleMesh = markNamedPart(makeMesh('waffle_control_bezel', consoleGeo, matChrome));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.44, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.014 * S],
    [L.rDial * 0.78, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const dialMesh = markNamedPart(makeMesh('waffle_temp_dial', dialGeo, matBakelite));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0, L.footH + L.baseH * 0.44, L.bodyD * 0.5 + 0.013 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const dialPointerGeo = makeRoundedBox(0.006 * S, 0.018 * S, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
  const dialPointer = makeMesh('waffle_dial_pointer', dialPointerGeo, matChrome);
  dialPointer.position.set(0.004 * S, L.footH + L.baseH * 0.44 + 0.005 * S, L.bodyD * 0.5 + 0.035 * S);
  dialPointer.rotation.z = -0.55;
  animGroup.add(dialPointer);
  dialPointerGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.45, 0],
    [L.rLed * 1.35, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(12, 8));
  const ledJewelGeo = makeLatheProfile([
    [0, 0],
    [L.rLed, 0],
    [L.rLed * 0.92, 0.007 * S],
    [L.rLed * 0.45, 0.012 * S],
    [0, 0.013 * S]
  ], lodSeg(12, 8));
  for (const [sideTag, sx, matJewel] of [['power', -1, matPowerLed], ['ready', 1, matReadyLed]]) {
    const lx = sx * (consoleW * 0.33);
    const ly = L.footH + L.baseH * 0.44;
    const lz = L.bodyD * 0.5 + 0.014 * S;
    const bezel = makeMesh(`waffle_led_bezel_${sideTag}`, ledBezelGeo, matChrome);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(lx, ly, lz);
    animGroup.add(bezel);

    const jewel = markNamedPart(makeMesh(`waffle_led_${sideTag}`, ledJewelGeo, matJewel, false));
    jewel.rotation.x = Math.PI * 0.5;
    jewel.position.set(lx, ly, lz + 0.004 * S);
    animGroup.add(jewel);
  }
  ledBezelGeo.dispose();
  ledJewelGeo.dispose();

  const lowerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.006 * S, { segments: 2, smoothness: 2.3 }));
  const lowerPlate = markNamedPart(makeMesh('waffle_plate_lower', lowerPlateGeo, matIron));
  lowerPlate.position.set(0, L.plateTopY - L.plateH * 0.5, 0);
  animGroup.add(lowerPlate);
  lowerPlateGeo.dispose();

  const nibW = L.plateW * 0.21;
  const nibD = L.plateD * 0.21;
  const nibH = 0.011 * S;
  const nibGeo = makeRoundedBox(nibW, nibH, nibD, 0.0028 * S, { segments: 1, smoothness: 2.2, taper: 0.72 });
  let nibIdx = 0;
  for (const ix of [-1, 0, 1]) {
    for (const iz of [-1, 0, 1]) {
      const nib = makeMesh(`waffle_lower_nib_${nibIdx++}`, nibGeo, matIron);
      nib.position.set(ix * (L.plateW * 0.29), L.plateTopY + nibH * 0.42, iz * (L.plateD * 0.29));
      animGroup.add(nib);
    }
  }

  const coilHalfW = L.plateW * 0.5 + 0.006 * S;
  const coilHalfD = L.plateD * 0.5 + 0.006 * S;
  const coilY = L.plateTopY - 0.005 * S;
  const coilPts = [
    [-coilHalfW, coilY, -coilHalfD],
    [coilHalfW, coilY, -coilHalfD],
    [coilHalfW, coilY, coilHalfD],
    [-coilHalfW, coilY, coilHalfD]
  ];
  const coilGeo = makeTaperedTube(coilPts, 0.0045 * S, { tubularSeg: 28, radialSeg: 6, closed: true });
  const coilMesh = makeMesh('waffle_heater_coil', coilGeo, matCoil, false);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  if (hasWaffleInside) {
    const wafW = L.plateW * 0.88;
    const wafD = L.plateD * 0.88;
    const wafH = 0.016 * S;
    const wafY = L.plateTopY + nibH * 0.72 + wafH * 0.5;
    const waffleGeo = makeRoundedBox(wafW, wafH, wafD, 0.008 * S, { segments: 2, smoothness: 2.35 });
    const waffleBody = markNamedPart(makeMesh('waffle_food_body', waffleGeo, matWaffle));
    waffleBody.position.set(0, wafY, 0);
    animGroup.add(waffleBody);
    waffleGeo.dispose();

    const ribGeoX = makeRoundedBox(wafW * 0.90, 0.007 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
    const ribGeoZ = makeRoundedBox(0.012 * S, 0.0085 * S, wafD * 0.90, 0.003 * S, { segments: 1, smoothness: 2.2 });
    for (const [rIdx, offsetFrac] of [[-0.36], [-0.12], [0.12], [0.36]].map((v, i) => [i, v[0]])) {
      const rx = makeMesh(`waffle_crust_rib_x_${rIdx}`, ribGeoX, matWaffle);
      rx.position.set(0, wafY + wafH * 0.46, offsetFrac * wafD);
      animGroup.add(rx);

      const rz = makeMesh(`waffle_crust_rib_z_${rIdx}`, ribGeoZ, matWaffle);
      rz.position.set(offsetFrac * wafW, wafY + wafH * 0.48, 0);
      animGroup.add(rz);
    }
    ribGeoX.dispose();
    ribGeoZ.dispose();

    const puddleGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.15, scaleY: 0.16, scaleZ: 1.05, seed: 11 });
    const puddle = makeMesh('waffle_butter_melt', puddleGeo, matButter);
    puddle.position.set(0.008 * S, wafY + wafH * 0.62, -0.006 * S);
    animGroup.add(puddle);
    puddleGeo.dispose();

    const patGeo = makeRoundedBox(0.044 * S, 0.013 * S, 0.044 * S, 0.004 * S, { segments: 2, smoothness: 2.3 });
    const butterPat = markNamedPart(makeMesh('waffle_butter_pat', patGeo, matButter));
    butterPat.position.set(0.006 * S, wafY + wafH * 0.62 + 0.006 * S, -0.004 * S);
    butterPat.rotation.y = 0.34;
    animGroup.add(butterPat);
    patGeo.dispose();
  }

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.038 * S, 0.032 * S, 0.008 * S, { segments: 2, smoothness: 2.3 }));
  const knuckleSpanX = L.bodyW * 0.28;
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`waffle_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matChrome);
    knuckle.position.set(sx * knuckleSpanX, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  makeStrutBetween(
    'waffle_hinge_pin',
    [-knuckleSpanX - 0.016 * S, L.lidHingeY, L.lidHingeZ - 0.008 * S],
    [knuckleSpanX + 0.016 * S, L.lidHingeY, L.lidHingeZ - 0.008 * S],
    L.rPin,
    matChrome,
    { radialSeg: 12, parent: animGroup }
  );

  const ventGeo = makeRecessedPanel(L.bodyW * 0.44, 0.034 * S, 0.016 * S, 0.006 * S, 0.009 * S, 0.003 * S, { face: '-z' });
  const ventMesh = makeMesh('waffle_rear_vent', ventGeo, matIron);
  ventMesh.position.set(-L.bodyW * 0.14, L.footH + L.baseH * 0.48, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  mountSurfaceDecal('waffle_rear_badge', baseMesh, matRearPlateDecal, [0.105 * S, 0.038 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.22, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [L.rCord * 1.8, 0],
    [L.rCord * 1.5, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  const grommet = makeMesh('waffle_cord_grommet', grommetGeo, matBakelite);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.bodyW * 0.34, L.footH + 0.022 * S, -L.bodyD * 0.5);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [L.bodyW * 0.34, L.footH + 0.022 * S, -L.bodyD * 0.5 - 0.006 * S],
    [L.bodyW * 0.38, L.footH + 0.012 * S, -L.bodyD * 0.5 - 0.052 * S],
    [L.bodyW * 0.45, L.rCord + 0.003 * S, -L.bodyD * 0.5 - 0.036 * S],
    [L.bodyW * 0.47, L.rCord + 0.003 * S, -L.bodyD * 0.5 + 0.038 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, { tubularSeg: 18, radialSeg: 8 });
  const cordMesh = makeMesh('waffle_power_cord', cordGeo, matBakelite);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.034 * S, 0.005 * S, { segments: 1, smoothness: 2.2 });
  const plugMesh = makeMesh('waffle_cord_plug', plugGeo, matBakelite);
  plugMesh.position.set(L.bodyW * 0.47, 0.009 * S, -L.bodyD * 0.5 + 0.054 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 - 0.008 * S;
  const lidGeo = makeRoundedBox(L.bodyW, L.lidH, L.bodyD, 0.024 * S, { segments: 3, smoothness: 2.35, taper: 0.86 });
  const lidMesh = markNamedPart(makeMesh('waffle_lid_shell', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.014 * S, L.bodyD + 0.010 * S, 0.005 * S, { segments: 2, smoothness: 2.35 }));
  const lidRim = makeMesh('waffle_lid_chrome_rim', lidRimGeo, matChrome);
  lidRim.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const upperPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH * 0.85, L.plateD, 0.005 * S, { segments: 2, smoothness: 2.3 }));
  const upperPlate = markNamedPart(makeMesh('waffle_plate_upper', upperPlateGeo, matIron));
  upperPlate.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(upperPlate);
  upperPlateGeo.dispose();

  let uNibIdx = 0;
  for (const ix of [-1, 0, 1]) {
    for (const iz of [-1, 0, 1]) {
      const uNib = makeMesh(`waffle_upper_nib_${uNibIdx++}`, nibGeo, matIron);
      uNib.rotation.x = Math.PI;
      uNib.position.set(ix * (L.plateW * 0.29), -0.005 * S, lidCenterZ + iz * (L.plateD * 0.29));
      lidOffset.add(uNib);
    }
  }
  nibGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.036 * S, 0.006 * S, { segments: 1, smoothness: 2.2 }));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`waffle_lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matChrome);
    strap.position.set(sx * (knuckleSpanX - 0.026 * S), 0.008 * S, 0.006 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, L.bodyD * 0.72, 0.005 * S, { segments: 2, smoothness: 2.3 }));
  const lidRidge = makeMesh('waffle_lid_ridge', ridgeGeo, matChrome);
  lidRidge.position.set(0, L.lidH + 0.003 * S, lidCenterZ);
  lidOffset.add(lidRidge);
  ridgeGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.12, 0],
    [L.rGauge * 1.12, 0.012 * S],
    [L.rGauge * 0.98, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(20, 12));
  const gaugeBezel = markNamedPart(makeMesh('waffle_top_gauge_bezel', gaugeBezelGeo, matChrome));
  gaugeBezel.position.set(0, L.lidH - 0.002 * S, lidCenterZ + 0.012 * S);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('waffle_top_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const handleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.064 * S, 0.005 * S, { segments: 1, smoothness: 2.2 }));
  const handleSpanX = L.bodyW * 0.24;
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`waffle_handle_arm_${sx > 0 ? 'l' : 'r'}`, handleArmGeo, matChrome);
    arm.position.set(sx * handleSpanX, 0.024 * S, L.bodyD + 0.016 * S);
    lidOffset.add(arm);
  }
  handleArmGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpanX * 2 + 0.044 * S, 0.026 * S, 0.032 * S, 0.010 * S, { segments: 2, smoothness: 2.35 }));
  const handleGrip = markNamedPart(makeMesh('waffle_handle_grip', gripGeo, matBakelite));
  handleGrip.position.set(0, 0.024 * S, L.bodyD + 0.052 * S);
  lidOffset.add(handleGrip);
  gripGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.010 * S, 0.022 * S, 0.003 * S, { segments: 1, smoothness: 2.2 }));
  const handleLatch = makeMesh('waffle_handle_latch', latchGeo, matChrome);
  handleLatch.position.set(0, 0.038 * S, L.bodyD + 0.052 * S);
  lidOffset.add(handleLatch);
  latchGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.plateTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, dripMesh, consoleMesh], {
    name: 'col_waffle_press_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidMesh, handleGrip], {
    name: 'col_waffle_press_lid',
    type: 'box',
    parentNode: lidOffset,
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