// Asset: waffle_maker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Clamshell Retro Belgian Waffle Maker

export const meta = {
  id: 'waffle_maker',
  name: 'Retro Waffle Maker',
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
  sceneTags: ['retro', 'kitchen', 'waffle', 'appliance', 'diner', 'prop', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower waffle iron plate for cooked waffles, toppings, or steam VFX',
    top_stack: 'Top crown of clamshell lid for stacking plates, mugs, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_mint',
      options: ['retro_mint', 'cherry_diner', 'brushed_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasWaffle: {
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
      label: 'Retro Mint Hero',
      values: { colorway: 'retro_mint', accentColor: '', bodyWidth: 0.34, hasWaffle: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Closed',
      values: { colorway: 'brushed_chrome', accentColor: '', bodyWidth: 0.28, hasWaffle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Diner Waffle',
      values: { colorway: 'cherry_diner', accentColor: '', bodyWidth: 0.44, hasWaffle: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Heating',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', bodyWidth: 0.36, hasWaffle: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Diner Closed',
      values: { colorway: 'cherry_diner', accentColor: '#00E5FF', bodyWidth: 0.40, hasWaffle: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_pop_up_toaster',
    'diner_syrup_dispenser',
    'ceramic_coffee_mug_set',
    'countertop_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_mint', 'cherry_diner', 'brushed_chrome'], 'retro_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.44, 0.34);
  const hasWaffle = options.hasWaffle !== undefined ? Boolean(options.hasWaffle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasWaffle, openAmount, nightMode, scale: scaleVal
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
    retro_mint:     { body: '#7AC7B8', chrome: '#D4DEE8', iron: '#2D323A', rubber: '#242830', ledPower: '#FF9E2C', ledReady: '#3FB950', badgeBg: '#233633' },
    cherry_diner:   { body: '#C93B4B', chrome: '#DCE4EC', iron: '#2B2F36', rubber: '#22242A', ledPower: '#FF9E2C', ledReady: '#3FB950', badgeBg: '#3D151B' },
    brushed_chrome: { body: '#B8C4D0', chrome: '#E2E9F0', iron: '#2A2F38', rubber: '#1F2329', ledPower: '#FF6B4A', ledReady: '#00E5FF', badgeBg: '#26303B' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_mint;
  const powerHex = resolveHex(accentColor, pal.ledPower);
  const readyHex = pal.ledReady;

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseD = baseW * 0.92;
  const footH = 0.022 * S;
  const baseH = 0.072 * S;
  const wellBorder = 0.028 * S;
  const wellDepth = 0.032 * S;
  const lidH = 0.056 * S;
  const hingeY = footH + baseH;
  const hingeZ = -baseD * 0.5 + 0.012 * S;
  const lidCenterZ = baseD * 0.5 - 0.012 * S;
  const plateW = baseW - wellBorder * 2.15;
  const plateD = baseD - wellBorder * 2.15;
  const lowerPlateY = hingeY - wellDepth + 0.006 * S;
  const rFoot = 0.022 * S;
  const rHinge = 0.014 * S;
  const rDial = 0.019 * S;
  const rLed = 0.0075 * S;
  const rCord = 0.0055 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, wellBorder, wellDepth, lidH,
    hingeY, hingeZ, lidCenterZ, plateW, plateD, lowerPlateY,
    rFoot, rHinge, rDial, rLed, rCord
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_waffle_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'brushed_chrome' ? 0.28 : 0.36,
    metalness: colorway === 'brushed_chrome' ? 0.52 : 0.14,
    hdrMetalness: colorway === 'brushed_chrome' ? 0.86 : 0.32,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matChrome = makeMat('mat_waffle_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_waffle_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.72,
    metalness: 0.26,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_waffle_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWaffle = makeMat('mat_waffle_pastry', 'organic_skin', {
    color: '#D99442',
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matWaffleCrust = makeMat('mat_waffle_crust', 'organic_skin', {
    color: '#B8722B',
    roughness: 0.85,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matButter = makeMat('mat_waffle_butter', 'cloth_accent', {
    color: '#FFE37A',
    roughness: 0.20,
    metalness: 0.02
  });
  const matSyrup = makeMat('mat_waffle_syrup', 'glass_clear', {
    color: '#9A4B14',
    roughness: 0.12,
    metalness: 0.08
  });
  const matLedPower = makeMat('mat_waffle_led_power', 'emissive_core', {
    color: powerHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: powerHex,
    emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: powerHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: powerHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedReady = makeMat('mat_waffle_led_ready', 'emissive_core', {
    color: readyHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: readyHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: readyHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: readyHex,
    nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
    const pHex = rHex(applied.accentColor, p.ledPower);
    if (matByName.mat_waffle_body) {
      matByName.mat_waffle_body.color.set(p.body);
      const isChrome = applied.colorway === 'brushed_chrome';
      setBasePbr(matByName.mat_waffle_body, {
        roughness: isChrome ? 0.28 : 0.36,
        metalness: isChrome ? 0.52 : 0.14,
        hdrMetalness: isChrome ? 0.86 : 0.32
      });
    }
    if (matByName.mat_waffle_chrome) matByName.mat_waffle_chrome.color.set(p.chrome);
    if (matByName.mat_waffle_iron) matByName.mat_waffle_iron.color.set(p.iron);
    if (matByName.mat_waffle_rubber) matByName.mat_waffle_rubber.color.set(p.rubber);
    if (matByName.mat_waffle_led_power) {
      matByName.mat_waffle_led_power.color.set(pHex);
      setDayEmissive(matByName.mat_waffle_led_power, pHex, 0.30);
      setNightEmissive(matByName.mat_waffle_led_power, pHex, 1.55);
    }
    if (matByName.mat_waffle_led_ready) {
      matByName.mat_waffle_led_ready.color.set(p.ledReady);
      setDayEmissive(matByName.mat_waffle_led_ready, p.ledReady, 0.22);
      setNightEmissive(matByName.mat_waffle_led_ready, p.ledReady, 1.35);
    }
  });

  // --- Base Housing & Recessed Iron Well ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wellBorder, L.wellDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('waffle_base_housing', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.016 * S, L.baseD + 0.012 * S, 0.007 * S, 1, smoothVal));
  const trimBand = markNamedPart(makeMesh('waffle_base_trim', trimBandGeo, matChrome));
  trimBand.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`waffle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- Front Control Console, Dial Gauge & Status LEDs ---
  const consoleW = L.baseW * 0.64;
  const consoleH = L.baseH * 0.72;
  const consoleD = 0.030 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.008 * S, 1, smoothVal));
  const consoleMesh = markNamedPart(makeMesh('waffle_control_console', consoleGeo, matChrome));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const dialBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.18, 0],
    [L.rDial * 1.18, 0.006 * S],
    [L.rDial * 0.86, 0.010 * S],
    [L.rDial * 0.82, 0.022 * S],
    [L.rDial * 0.68, 0.025 * S],
    [0, 0.025 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('waffle_browning_dial', dialBaseGeo, matRubber));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + consoleD * 0.5 + 0.002 * S);
  animGroup.add(dialMesh);
  dialBaseGeo.dispose();

  const dialPointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, L.rDial * 0.85, 0.006 * S, 0.002 * S, 1, 2.4));
  const dialPointer = makeMesh('waffle_dial_pointer', dialPointerGeo, matChrome);
  dialPointer.position.set(0, L.footH + L.baseH * 0.50 + 0.005 * S, L.baseD * 0.5 + consoleD * 0.5 + 0.026 * S);
  dialPointer.rotation.z = -0.35;
  animGroup.add(dialPointer);
  dialPointerGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_waffle_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 0.78 + (i / 6) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX', cx, h * 0.86, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

  const dialBackingGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.32, 0],
    [L.rDial * 1.32, 0.005 * S],
    [0, 0.005 * S]
  ], 18);
  const dialBacking = makeMesh('waffle_dial_bezel', dialBackingGeo, matIron);
  dialBacking.rotation.x = Math.PI * 0.5;
  dialBacking.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + consoleD * 0.5 + 0.003 * S);
  animGroup.add(dialBacking);
  dialBackingGeo.dispose();

  mountSurfaceDecal('waffle_dial_scale', dialBacking, matDialDecal, [L.rDial * 2.38, L.rDial * 2.38], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.45, 0],
    [L.rLed * 1.45, 0.006 * S],
    [L.rLed * 1.05, 0.009 * S],
    [0, 0.009 * S]
  ], 12);
  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  for (const [tag, sx, ledMat] of [['power', -1, matLedPower], ['ready', 1, matLedReady]]) {
    const lx = sx * (consoleW * 0.33);
    const ly = L.footH + L.baseH * 0.50;
    const lz = L.baseD * 0.5 + consoleD * 0.5 + 0.002 * S;
    const bezel = makeMesh(`waffle_led_bezel_${tag}`, ledBezelGeo, matIron);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(lx, ly, lz);
    animGroup.add(bezel);

    const dome = markNamedPart(makeMesh(`waffle_led_${tag}`, ledDomeGeo, ledMat, false));
    dome.position.set(lx, ly, lz + 0.007 * S);
    animGroup.add(dome);
  }
  ledBezelGeo.dispose();
  ledDomeGeo.dispose();

  // --- Side Ventilation Louvers ---
  const ventGeo = makeRoundedBox(0.010 * S, 0.007 * S, L.baseD * 0.44, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let vi = 0; vi < 3; vi++) {
      const vent = makeMesh(`waffle_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, ventGeo, matIron);
      vent.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + 0.032 * S + vi * 0.013 * S, -0.010 * S);
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  // --- Rear Hinge Knuckles, Rating Plate & Power Cord (Back-3/4 Polish) ---
  const knuckleGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rHinge, -0.022 * S],
    [L.rHinge, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`waffle_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matChrome);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.28), L.hingeY, L.hingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.baseW * 0.34],
    [L.rHinge * 0.58, -L.baseW * 0.34],
    [L.rHinge * 0.58, L.baseW * 0.34],
    [0, L.baseW * 0.34]
  ], 12);
  const hingePin = markNamedPart(makeMesh('waffle_hinge_pin', hingePinGeo, matIron));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ - 0.006 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.008 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const grommet = makeMesh('waffle_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(-L.baseW * 0.22, L.footH + 0.026 * S, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.baseW * 0.22, L.footH + 0.026 * S, -L.baseD * 0.5 - 0.012 * S],
    [-L.baseW * 0.22, L.footH + 0.010 * S, -L.baseD * 0.5 - 0.048 * S],
    [-L.baseW * 0.14, L.rCord + 0.002 * S, -L.baseD * 0.5 - 0.072 * S],
    [-L.baseW * 0.02, L.rCord + 0.002 * S, -L.baseD * 0.5 - 0.068 * S]
  ], L.rCord, 12, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('waffle_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_waffle_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RETRO WAFFLE 1200W', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillStyle = '#9AA7B5';
    ctx2d.fillText('240V ~ 50Hz · HOT SURFACE', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('waffle_rear_spec_plate', baseMesh, matRearPlate, [L.baseW * 0.46, L.baseH * 0.44], {
    face: '-z',
    offsetUV: [L.baseW * 0.10, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Lower Cast-Iron Waffle Plate & 3x3 Belgian Grid Nubs ---
  const lowerPlateGeo = makeRoundedBox(L.plateW, 0.012 * S, L.plateD, 0.006 * S, 1, 2.5);
  const lowerPlate = markNamedPart(makeMesh('waffle_plate_lower', lowerPlateGeo, matIron));
  lowerPlate.position.set(0, L.lowerPlateY, 0);
  animGroup.add(lowerPlate);
  lowerPlateGeo.dispose();

  const nubSizeX = (L.plateW * 0.76) / 3.4;
  const nubSizeZ = (L.plateD * 0.76) / 3.4;
  const nubH = 0.008 * S;
  const lowerNubGeo = makeRoundedBox(nubSizeX, nubH, nubSizeZ, 0.003 * S, 1, 2.4, 0.78);
  const upperNubGeo = makeRoundedBox(nubSizeX, nubH, nubSizeZ, 0.003 * S, 1, 2.4, { taper: 0.78, taperAnchor: 'top' });

  for (let gx = -1; gx <= 1; gx++) {
    for (let gz = -1; gz <= 1; gz++) {
      const nub = makeMesh(`waffle_lower_nub_${gx + 1}_${gz + 1}`, lowerNubGeo, matIron);
      nub.position.set(gx * (L.plateW * 0.27), L.lowerPlateY + 0.006 * S + nubH * 0.40, gz * (L.plateD * 0.27));
      animGroup.add(nub);
    }
  }
  lowerNubGeo.dispose();

  // --- Optional Baked Belgian Waffle + Butter Pat + Syrup Glaze ---
  if (hasWaffle) {
    const waffleW = L.plateW * 0.90;
    const waffleD = L.plateD * 0.90;
    const waffleH = 0.018 * S;
    const waffleY = L.lowerPlateY + 0.008 * S + waffleH * 0.5;

    const waffleRimGeo = makeRecessedPanel(waffleW, waffleH, waffleD, 0.016 * S, 0.008 * S, 0.006 * S, { upAxis: '+y' });
    const waffleRim = markNamedPart(makeMesh('waffle_pastry_body', waffleRimGeo, matWaffle));
    waffleRim.position.set(0, waffleY, 0);
    animGroup.add(waffleRim);
    waffleRimGeo.dispose();

    const qW = waffleW * 0.36;
    const qD = waffleD * 0.36;
    const qGeo = makeRoundedBox(qW, 0.007 * S, qD, 0.003 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const quad = makeMesh(`waffle_quarter_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, qGeo, matWaffleCrust);
        quad.position.set(sx * (waffleW * 0.21), waffleY + waffleH * 0.32, sz * (waffleD * 0.21));
        animGroup.add(quad);
      }
    }
    qGeo.dispose();

    const syrupGeo = makeSmoothBlob(waffleW * 0.22, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.12, scaleZ: 0.95, seed: 19
    });
    const syrupMesh = makeMesh('waffle_syrup_glaze', syrupGeo, matSyrup);
    syrupMesh.position.set(0.010 * S, waffleY + waffleH * 0.50, 0.006 * S);
    animGroup.add(syrupMesh);
    syrupGeo.dispose();

    const butterGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.044 * S, 0.005 * S, 1, 2.2, 0.92);
    const butterMesh = markNamedPart(makeMesh('waffle_butter_pat', butterGeo, matButter));
    butterMesh.position.set(0.014 * S, waffleY + waffleH * 0.54 + 0.004 * S, 0.008 * S);
    butterMesh.rotation.y = 0.28;
    animGroup.add(butterMesh);
    butterGeo.dispose();
  }

  // --- Hinged Upper Clamshell Lid (Zeroed Rest Pose + Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidDomeGeo = makeRoundedBox(L.baseW, L.lidH, L.baseD, 0.018 * S, 2, smoothVal, 0.86);
  const lidDome = markNamedPart(makeMesh('waffle_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, L.lidH * 0.5, L.lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.010 * S, 0.014 * S, L.baseD + 0.010 * S, 0.006 * S, 1, smoothVal));
  const lidRim = markNamedPart(makeMesh('waffle_lid_chrome_rim', lidRimGeo, matChrome));
  lidRim.position.set(0, 0.009 * S, L.lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, L.baseD * 0.68, 0.006 * S, 1, smoothVal, 0.84));
  const crestMesh = markNamedPart(makeMesh('waffle_lid_crown_crest', crestGeo, matChrome));
  crestMesh.position.set(0, L.lidH + 0.003 * S, L.lidCenterZ);
  lidOffset.add(crestMesh);
  crestGeo.dispose();

  const matLidBadge = makeCanvasDecal('mat_waffle_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2E9F0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFE37A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BELGIAN WAFFLE', w * 0.5, h * 0.62, w - 40);
  }, { width: 320, height: 96, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('waffle_lid_badge_decal', lidDome, matLidBadge, [L.baseW * 0.54, L.baseD * 0.16], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Upper cast-iron cooking plate + 3x3 downward nubs
  const upperPlateGeo = makeRoundedBox(L.plateW, 0.010 * S, L.plateD, 0.005 * S, 1, 2.5);
  const upperPlate = markNamedPart(makeMesh('waffle_plate_upper', upperPlateGeo, matIron));
  upperPlate.position.set(0, 0.005 * S, L.lidCenterZ);
  lidOffset.add(upperPlate);
  upperPlateGeo.dispose();

  for (let gx = -1; gx <= 1; gx++) {
    for (let gz = -1; gz <= 1; gz++) {
      const uNub = makeMesh(`waffle_upper_nub_${gx + 1}_${gz + 1}`, upperNubGeo, matIron);
      uNub.position.set(gx * (L.plateW * 0.27), -0.001 * S, L.lidCenterZ + gz * (L.plateD * 0.27));
      lidOffset.add(uNub);
    }
  }
  upperNubGeo.dispose();

  // Rear lid hinge arms bridging lid to knuckles
  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hArm = makeMesh(`waffle_lid_hinge_arm_${sx > 0 ? 'l' : 'r'}`, hingeArmGeo, matChrome);
    hArm.position.set(sx * (L.baseW * 0.28), 0.012 * S, 0.012 * S);
    lidOffset.add(hArm);
  }
  hingeArmGeo.dispose();

  // Cool-touch front ergonomic handle
  const handleSpan = L.baseW * 0.44;
  const handleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`waffle_handle_arm_${sx > 0 ? 'l' : 'r'}`, handleArmGeo, matChrome);
    arm.position.set(sx * (handleSpan * 0.42), L.lidH * 0.36, L.baseD + 0.010 * S);
    lidOffset.add(arm);
  }
  handleArmGeo.dispose();

  const gripGeo = makeRoundedBox(handleSpan, 0.022 * S, 0.028 * S, 0.009 * S, 2, 2.2);
  const gripMesh = markNamedPart(makeMesh('waffle_handle_grip', gripGeo, matRubber));
  gripMesh.position.set(0, L.lidH * 0.36, L.baseD + 0.044 * S);
  lidOffset.add(gripMesh);
  gripGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.lowerPlateY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_waffle_maker_body',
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