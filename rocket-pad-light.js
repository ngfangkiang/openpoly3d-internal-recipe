// Asset: rocket_pad_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Launchpad Floodlight Tower (Concrete Blast Plinth -> Armored Cabinet -> Tapered Mast -> Articulated Floodlight Bank -> Optional Strobe Beacon)
// Rig: static_diorama (zeroed lamp_head_pivot + core_pivot, day/night decoupled emissives, 4-view industrial detail)

export const meta = {
  id: 'rocket_pad_light',
  name: 'Rocket Pad Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'aimable_fixture', 'customizable_colorway'],
  sceneTags: ['launchpad', 'rocket', 'floodlight', 'lamp', 'beacon', 'spaceport', 'industrial', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front center of the floodlight bank for volumetric light beams or lens flare VFX',
    slot_1: 'Side power junction port on the lower cabinet for conduits or auxiliary battery packs',
    top_stack: 'Top cap of the tower mast for mounting sensors, flags, or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nasa_hazard',
      options: ['nasa_hazard', 'orbital_slate', 'lunar_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 3.8,
      step: 0.2
    },
    lampCount: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['single', 'dual', 'quad']
    },
    hasSolarAndBeacon: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Launchpad Dual Floodlight',
      values: { colorway: 'nasa_hazard', accentColor: '', mastHeight: 3.1, lampCount: 'dual', hasSolarAndBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Perimeter Spot',
      values: { colorway: 'orbital_slate', accentColor: '', mastHeight: 2.4, lampCount: 'single', hasSolarAndBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Quad Launch Tower',
      values: { colorway: 'lunar_crimson', accentColor: '', mastHeight: 3.8, lampCount: 'quad', hasSolarAndBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Launch Ignition',
      values: { colorway: 'nasa_hazard', accentColor: '#FF9E2C', mastHeight: 3.2, lampCount: 'dual', hasSolarAndBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Orbital Quad Array',
      values: { colorway: 'orbital_slate', accentColor: '#00E5FF', mastHeight: 2.8, lampCount: 'quad', hasSolarAndBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'launchpad_fuel_hose',
    'rocket_blast_deflector',
    'spaceport_warning_pylon',
    'mission_control_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nasa_hazard', 'orbital_slate', 'lunar_crimson'], 'nasa_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.4, 3.8, 3.1);
  const lampCount = pick(options.lampCount, ['single', 'dual', 'quad'], 'dual');
  const hasSolarAndBeacon = options.hasSolarAndBeacon !== undefined ? Boolean(options.hasSolarAndBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, lampCount, hasSolarAndBeacon, nightMode, scale: scaleVal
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
    nasa_hazard: {
      primary: '#E6ECF2',
      trim: '#F2B438',
      mast: '#3A414A',
      hardware: '#B4C0CC',
      concrete: '#7A828E',
      lamp: '#FFF2CC',
      beacon: '#FF5A2C',
      decalBg: '#2A3038',
      decalAccent: '#F2B438'
    },
    orbital_slate: {
      primary: '#4B5A6E',
      trim: '#E86A2C',
      mast: '#2E343D',
      hardware: '#BAC6D2',
      concrete: '#6D7682',
      lamp: '#D6F6FF',
      beacon: '#00E5FF',
      decalBg: '#222831',
      decalAccent: '#E86A2C'
    },
    lunar_crimson: {
      primary: '#C93B4B',
      trim: '#F0E8D8',
      mast: '#363B44',
      hardware: '#D4A24C',
      concrete: '#777D86',
      lamp: '#FFE8B8',
      beacon: '#FF9E2C',
      decalBg: '#2C2326',
      decalAccent: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nasa_hazard;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const plinthW = 0.86 * S;
  const plinthH = 0.22 * S;
  const plinthD = 0.86 * S;
  const flangeW = 0.64 * S;
  const flangeH = 0.055 * S;
  const flangeD = 0.64 * S;
  const cabW = 0.44 * S;
  const cabH = 0.66 * S;
  const cabD = 0.42 * S;
  const cabBaseY = plinthH + flangeH;
  const mastBaseY = cabBaseY + cabH - 0.02 * S;
  const totalTowerH = mastHeight * S;
  const headPivotY = totalTowerH - 0.26 * S;
  const mastTopY = headPivotY - 0.06 * S;
  const mastLen = Math.max(0.95 * S, mastTopY - mastBaseY);
  const rMastBot = 0.115 * S;
  const rMastTop = 0.078 * S;
  const yokeFwdZ = 0.24 * S;
  const podW = (lampCount === 'single' ? 0.54 : 0.42) * S;
  const podH = (lampCount === 'single' ? 0.34 : 0.27) * S;
  const podD = (lampCount === 'single' ? 0.23 : 0.20) * S;
  const dualHalfX = 0.26 * S;
  const quadRowOffY = 0.175 * S;
  const beaconBaseY = mastTopY + 0.08 * S;
  const beaconMastH = (lampCount === 'quad' ? 0.62 : 0.44) * S;
  const beaconZ = -0.075 * S;
  const rBolt = 0.022 * S;
  const rBeacon = 0.058 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, plinthD, flangeW, flangeH, flangeD,
    cabW, cabH, cabD, cabBaseY, mastBaseY, totalTowerH, headPivotY,
    mastTopY, mastLen, rMastBot, rMastTop, yokeFwdZ,
    podW, podH, podD, dualHalfX, quadRowOffY,
    beaconBaseY, beaconMastH, beaconZ, rBolt, rBeacon
  });

  const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matPrimary = makeMat('mat_pad_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matSteel = makeMat('mat_pad_steel', 'metal_hardware', {
    color: pal.mast, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matChrome = makeMat('mat_pad_chrome', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_pad_cable', 'secondary_trim', {
    color: '#2B3038', roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_pad_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.15,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_pad_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nasa_hazard;
    const lHex = rHex(applied.accentColor, p.lamp);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
    if (matByName.mat_pad_primary) matByName.mat_pad_primary.color.set(p.primary);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.mast);
    if (matByName.mat_pad_chrome) matByName.mat_pad_chrome.color.set(p.hardware);
    if (matByName.mat_pad_lamp_core) {
      matByName.mat_pad_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_pad_lamp_core, lHex, 0.22);
      setNightEmissive(matByName.mat_pad_lamp_core, lHex, 1.85);
    }
    if (matByName.mat_pad_beacon) {
      matByName.mat_pad_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_pad_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_pad_beacon, bHex, 1.65);
    }
  });

  // --- 1. Concrete Blast Plinth & Steel Anchor Flange ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth, 0.88));
  const plinthMesh = markNamedPart(makeMesh('pad_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH + 0.016 * S, L.flangeD, 0.016 * S, 2, L.smooth));
  const flangeMesh = markNamedPart(makeMesh('pad_anchor_flange', flangeGeo, matSteel));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.044 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.012 * S, 8);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.105 * S, 0], [0.022 * S, 0.145 * S], [0, 0.145 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.flangeW * 0.5 - 0.068 * S);
      const bz = sz * (L.flangeD * 0.5 - 0.068 * S);
      const washer = makeMesh(`pad_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matChrome);
      washer.position.set(bx, L.cabBaseY + 0.004 * S, bz);
      animGroup.add(washer);

      const bolt = makeMesh(`pad_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(bx, L.cabBaseY + 0.022 * S, bz);
      animGroup.add(bolt);
    }
    const gusset = makeMesh(`pad_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    gusset.position.set(sx * (L.cabW * 0.5 - 0.012 * S), L.cabBaseY - 0.008 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  boltGeo.dispose();
  washerGeo.dispose();
  gussetGeo.dispose();

  // Front & rear protective safety crash-bars on plinth
  const barPts = [
    [-0.24 * S, L.plinthH - 0.015 * S, 0],
    [-0.24 * S, L.plinthH + 0.115 * S, 0],
    [0.24 * S, L.plinthH + 0.115 * S, 0],
    [0.24 * S, L.plinthH - 0.015 * S, 0]
  ];
  const guardBarGeo = makeTaperedTube(barPts, 0.018 * S, 18, 8);
  for (const [tag, gz] of [['front', L.plinthD * 0.5 - 0.065 * S], ['rear', -(L.plinthD * 0.5 - 0.065 * S)]]) {
    const bar = makeMesh(`pad_crash_guard_${tag}`, guardBarGeo, matTrim);
    bar.position.set(0, 0, gz);
    animGroup.add(bar);
  }
  guardBarGeo.dispose();

  // --- 2. Lower Control Cabinet & Asymmetric Telemetry Box ---
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH + 0.016 * S, L.cabD, 0.024 * S, 2, L.smooth, 0.94));
  const cabMesh = markNamedPart(makeMesh('pad_control_cabinet', cabGeo, matPrimary));
  cabMesh.position.set(0, L.cabBaseY + L.cabH * 0.5 - 0.008 * S, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Front recessed control panel (recess floor strictly proud of cabinet wall)
  const ctrlW = 0.28 * S;
  const ctrlH = 0.24 * S;
  const ctrlD = 0.046 * S;
  const ctrlPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.028 * S, 0.018 * S, 0.008 * S, { face: '+z' }));
  const ctrlPanel = markNamedPart(makeMesh('pad_control_panel', ctrlPanelGeo, matSteel));
  ctrlPanel.position.set(0, L.cabBaseY + L.cabH * 0.64, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  // Breaker switch + indicator LED inside recessed panel
  const switchGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  const switchMesh = makeMesh('pad_breaker_switch', switchGeo, matTrim);
  switchMesh.position.set(-0.055 * S, L.cabBaseY + L.cabH * 0.64, L.cabD * 0.5 + 0.024 * S);
  switchMesh.rotation.x = -0.22;
  animGroup.add(switchMesh);
  switchGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const statusLed = makeMesh('pad_status_led', statusLedGeo, matBeacon, false);
  statusLed.position.set(0.062 * S, L.cabBaseY + L.cabH * 0.67, L.cabD * 0.5 + 0.022 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Crisp 256px Launchpad Hazard Stencil Decal on lower front cabinet face
  const matHazardDecal = makeCanvasDecal('mat_pad_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalAccent;
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - 8, 26);
      ctx2d.lineTo(i - 22, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.decalAccent;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAD-04', w * 0.5, h * 0.58, w - 36);
    ctx2d.fillStyle = pal.decalAccent;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('pad_front_hazard_plate', cabMesh, matHazardDecal, [0.30 * S, 0.145 * S], {
    face: '+z',
    offsetUV: [0, -L.cabH * 0.25],
    surfaceOffset: 0.0055 * S,
    parent: animGroup
  });

  // Back-3/4 Cabinet Detail: Cooling Louvers & Armored Power Conduit
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`pad_rear_louver_${i + 1}`, louverGeo, matSteel);
    fin.position.set(0, L.cabBaseY + L.cabH * (0.36 + i * 0.13), -(L.cabD * 0.5 + 0.006 * S));
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const cablePts = [
    [-0.12 * S, L.plinthH - 0.01 * S, -(L.cabD * 0.5 + 0.08 * S)],
    [-0.14 * S, L.cabBaseY + 0.08 * S, -(L.cabD * 0.5 + 0.11 * S)],
    [-0.10 * S, L.cabBaseY + 0.18 * S, -(L.cabD * 0.5 + 0.04 * S)],
    [-0.08 * S, L.cabBaseY + 0.20 * S, -(L.cabD * 0.5 - 0.02 * S)]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.021 * S, 16, 8);
  animGroup.add(makeMesh('pad_rear_power_cable', cableGeo, matCable));
  cableGeo.dispose();

  // Asymmetric Side Telemetry Junction Box (when hasSolarAndBeacon is enabled)
  if (hasSolarAndBeacon) {
    const auxW = 0.15 * S;
    const auxH = 0.28 * S;
    const auxD = 0.20 * S;
    const auxGeo = bakeConvexEdgeHighlight(makeRoundedBox(auxW, auxH, auxD, 0.018 * S, 2, L.smooth));
    const auxBox = markNamedPart(makeMesh('pad_telemetry_box', auxGeo, matTrim));
    auxBox.position.set(L.cabW * 0.5 + auxW * 0.5 - 0.012 * S, L.cabBaseY + L.cabH * 0.52, -0.02 * S);
    animGroup.add(auxBox);
    auxGeo.dispose();

    const auxCapGeo = makeRoundedBox(auxW * 0.72, 0.028 * S, auxD * 0.76, 0.008 * S, 1, 2.6);
    const auxCap = makeMesh('pad_telemetry_cap', auxCapGeo, matSteel);
    auxCap.position.set(L.cabW * 0.5 + auxW * 0.5 - 0.012 * S, L.cabBaseY + L.cabH * 0.52 + auxH * 0.5 + 0.008 * S, -0.02 * S);
    animGroup.add(auxCap);
    auxCapGeo.dispose();

    const auxCablePts = [
      [L.cabW * 0.5 + auxW * 0.45, L.cabBaseY + L.cabH * 0.52 + auxH * 0.5, -0.02 * S],
      [L.cabW * 0.5 + auxW * 0.45, L.cabBaseY + L.cabH + 0.14 * S, -0.02 * S],
      [L.rMastBot * 0.85, L.cabBaseY + L.cabH + 0.24 * S, -0.01 * S]
    ];
    const auxCableGeo = makeTaperedTube(auxCablePts, 0.014 * S, 14, 7);
    animGroup.add(makeMesh('pad_telemetry_conduit', auxCableGeo, matCable));
    auxCableGeo.dispose();
  }

  // --- 3. Tapered Structural Mast, Collars, Braces & Rear Ladder Rungs ---
  const cabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, 0.052 * S, L.cabD * 0.86, 0.014 * S, 2, L.smooth));
  const cabCap = makeMesh('pad_cabinet_cap', cabCapGeo, matSteel);
  cabCap.position.set(0, L.cabBaseY + L.cabH + 0.016 * S, 0);
  animGroup.add(cabCap);
  cabCapGeo.dispose();

  const mastProfile = [
    [0, 0],
    [L.rMastBot * 1.18, 0],
    [L.rMastBot * 1.18, 0.06 * S],
    [L.rMastBot, 0.10 * S],
    [L.rMastTop * 1.06, L.mastLen * 0.55],
    [L.rMastTop, L.mastLen - 0.04 * S],
    [L.rMastTop * 1.15, L.mastLen],
    [0, L.mastLen]
  ];
  const mastGeo = bakeConvexEdgeHighlight(makeLatheProfile(mastProfile, 8));
  const mastMesh = markNamedPart(makeMesh('pad_tower_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Mid-mast reinforcement collar & diagonal struts
  const midCollarY = L.mastBaseY + L.mastLen * 0.42;
  const collarProfile = [
    [0, 0],
    [L.rMastBot * 1.24, 0],
    [L.rMastBot * 1.28, 0.025 * S],
    [L.rMastBot * 1.28, 0.075 * S],
    [L.rMastBot * 1.24, 0.10 * S],
    [0, 0.10 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 8));
  const collarMesh = makeMesh('pad_mast_mid_collar', collarGeo, matTrim);
  collarMesh.position.set(0, midCollarY - 0.05 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    animGroup.add(makeStrutBetween(
      `pad_mast_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.34), L.cabBaseY + L.cabH + 0.01 * S, 0],
      [sx * (L.rMastBot * 0.92), midCollarY, 0],
      0.018 * S, matChrome, { embed: 0.018 * S, radialSeg: 8 }
    ));
  }

  // Rear maintenance climbing rungs on -Z side of mast
  const rungCount = Math.max(3, Math.round(L.mastLen / (0.38 * S)));
  const rungPts = [
    [-0.085 * S, 0, 0.02 * S],
    [-0.085 * S, 0, -0.072 * S],
    [0.085 * S, 0, -0.072 * S],
    [0.085 * S, 0, 0.02 * S]
  ];
  const rungGeo = makeTaperedTube(rungPts, 0.011 * S, 12, 6);
  for (let i = 0; i < rungCount; i++) {
    const t = (i + 0.6) / (rungCount + 0.4);
    const ry = L.mastBaseY + 0.18 * S + t * (L.mastLen - 0.34 * S);
    const rAtY = L.rMastBot + (L.rMastTop - L.rMastBot) * t;
    const rung = makeMesh(`pad_ladder_rung_${i + 1}`, rungGeo, matChrome);
    rung.position.set(0, ry, -rAtY * 0.85);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // --- 4. Top Yoke Cantilever & Articulated Floodlight Head (`lamp_head_pivot`) ---
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.10 * S, 0.32 * S, 0.020 * S, 2, L.smooth));
  const topCap = markNamedPart(makeMesh('pad_mast_head_cap', topCapGeo, matPrimary));
  topCap.position.set(0, L.mastTopY + 0.035 * S, 0.04 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Cantilevered forward yoke bridge carrying lamp_head_pivot clear of beacon mast
  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.068 * S, L.yokeFwdZ + 0.08 * S, 0.014 * S, 2, L.smooth));
  const yokeBridge = makeMesh('pad_yoke_cantilever', yokeBridgeGeo, matSteel);
  yokeBridge.position.set(0, L.headPivotY - 0.025 * S, L.yokeFwdZ * 0.5);
  animGroup.add(yokeBridge);
  yokeBridgeGeo.dispose();

  // Trunnion cheek plates & locking hand-wheels
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const knobGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.026 * S, 10);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`pad_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sx * 0.092 * S, L.headPivotY, L.yokeFwdZ);
    animGroup.add(cheek);

    const knob = makeMesh(`pad_yoke_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matChrome);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(sx * 0.118 * S, L.headPivotY, L.yokeFwdZ);
    animGroup.add(knob);
  }
  cheekGeo.dispose();
  knobGeo.dispose();

  // Zeroed articulated tilt pivot for the floodlight assembly
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.headPivotY, L.yokeFwdZ], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 42] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.22, 0, 0] });

  // Horizontal mounting bar(s) & pod coordinates
  const podCoords = lampCount === 'single'
    ? [[0, 0]]
    : lampCount === 'dual'
      ? [[-L.dualHalfX, 0], [L.dualHalfX, 0]]
      : [
          [-L.dualHalfX, L.quadRowOffY], [L.dualHalfX, L.quadRowOffY],
          [-L.dualHalfX, -L.quadRowOffY], [L.dualHalfX, -L.quadRowOffY]
        ];

  const barSpanW = lampCount === 'single' ? 0.30 * S : (L.dualHalfX * 2 + 0.18 * S);
  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpanW, 0.056 * S, 0.064 * S, 0.012 * S, 2, L.smooth));
  const rowYs = lampCount === 'quad' ? [L.quadRowOffY, -L.quadRowOffY] : [0];
  for (const [rIdx, ry] of rowYs.entries()) {
    const bar = markNamedPart(makeMesh(`pad_lamp_crossbar_${rIdx + 1}`, crossBarGeo, matSteel));
    bar.position.set(0, ry, -0.02 * S);
    lampHeadOffset.add(bar);
  }
  crossBarGeo.dispose();

  if (lampCount === 'quad') {
    for (const sx of [-1, 1]) {
      lampHeadOffset.add(makeStrutBetween(
        `pad_quad_tie_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.dualHalfX * 0.55), -L.quadRowOffY, -0.02 * S],
        [sx * (L.dualHalfX * 0.55), L.quadRowOffY, -0.02 * S],
        0.020 * S, matChrome, { embed: 0.016 * S, radialSeg: 8 }
      ));
    }
    const hubTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.quadRowOffY * 2 + 0.05 * S, 0.072 * S, 0.014 * S, 2, L.smooth));
    const hubTie = makeMesh('pad_quad_center_spine', hubTieGeo, matSteel);
    hubTie.position.set(0, 0, -0.02 * S);
    lampHeadOffset.add(hubTie);
    hubTieGeo.dispose();
  }

  // Reusable Floodlight Pod Geometries
  const podHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.podW, L.podH, L.podD, 0.036 * S, 0.082 * S, 0.014 * S, { face: '+z' }));
  const podCoreGeo = makeRoundedBox(L.podW - 0.088 * S, L.podH - 0.088 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  const podGlassGeo = makeRoundedBox(L.podW - 0.076 * S, L.podH - 0.076 * S, 0.012 * S, 0.006 * S, 1, 2.4);
  const podHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.022 * S, 0.024 * S, 0.135 * S, 0.008 * S, 1, 2.8));
  const podFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.podH * 0.72, 0.044 * S, 0.006 * S, 1, 2.6));
  const podGuardBarGeo = makeRoundedBox(L.podW - 0.045 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);

  for (const [pIdx, [px, py]] of podCoords.entries()) {
    const podZ = 0.085 * S;
    const housing = markNamedPart(makeMesh(`pad_floodlight_housing_${pIdx + 1}`, podHousingGeo, matPrimary));
    housing.position.set(px, py, podZ);
    lampHeadOffset.add(housing);

    const core = makeMesh(`pad_floodlight_core_${pIdx + 1}`, podCoreGeo, matLampCore, false);
    core.position.set(px, py, podZ + L.podD * 0.5 - 0.068 * S);
    lampHeadOffset.add(core);

    const glass = makeMesh(`pad_floodlight_glass_${pIdx + 1}`, podGlassGeo, matGlass, false);
    glass.position.set(px, py, podZ + L.podD * 0.5 - 0.022 * S);
    lampHeadOffset.add(glass);

    // Protective front grille bars
    for (const [gIdx, gy] of [[1, -L.podH * 0.16], [2, L.podH * 0.16]]) {
      const gBar = makeMesh(`pad_floodlight_grille_${pIdx + 1}_${gIdx}`, podGuardBarGeo, matChrome);
      gBar.position.set(px, py + gy, podZ + L.podD * 0.5 + 0.006 * S);
      lampHeadOffset.add(gBar);
    }

    // Top glare/rain visor hood
    const hood = makeMesh(`pad_floodlight_hood_${pIdx + 1}`, podHoodGeo, matTrim);
    hood.position.set(px, py + L.podH * 0.5 + 0.006 * S, podZ + L.podD * 0.5 - 0.018 * S);
    hood.rotation.x = 0.14;
    lampHeadOffset.add(hood);

    // Rear heat-sink cooling fins (3 per pod for back_34 silhouette polish)
    for (const fx of [-0.10 * S, 0, 0.10 * S]) {
      const fin = makeMesh(`pad_floodlight_fin_${pIdx + 1}_${fx < 0 ? 'r' : fx > 0 ? 'l' : 'c'}`, podFinGeo, matSteel);
      fin.position.set(px + fx, py, podZ - L.podD * 0.5 - 0.012 * S);
      lampHeadOffset.add(fin);
    }
  }
  podHousingGeo.dispose();
  podCoreGeo.dispose();
  podGlassGeo.dispose();
  podHoodGeo.dispose();
  podFinGeo.dispose();
  podGuardBarGeo.dispose();

  // --- 5. Top Strobe Warning Beacon & Lightning Arrestor (Optional Structure Knob) ---
  let topSocketY = L.mastTopY + 0.088 * S;
  if (hasSolarAndBeacon) {
    const bMastGeo = new THREE.CylinderGeometry(0.022 * S, 0.030 * S, L.beaconMastH, 8);
    const bMast = markNamedPart(makeMesh('pad_beacon_mast', bMastGeo, matSteel));
    bMast.position.set(0, L.beaconBaseY + L.beaconMastH * 0.5 - 0.02 * S, L.beaconZ);
    animGroup.add(bMast);
    bMastGeo.dispose();

    const beaconY = L.beaconBaseY + L.beaconMastH;
    const bBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.32, 0], [L.rBeacon * 1.32, 0.032 * S],
      [L.rBeacon * 1.08, 0.052 * S], [0, 0.052 * S]
    ], 12));
    const bBase = makeMesh('pad_beacon_collar', bBaseGeo, matTrim);
    bBase.position.set(0, beaconY - 0.024 * S, L.beaconZ);
    animGroup.add(bBase);
    bBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beaconY + 0.062 * S, L.beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const beaconCoreGeo = makeLatheProfile([
      [0, -0.042 * S], [L.rBeacon * 0.64, -0.042 * S],
      [L.rBeacon * 0.72, 0.012 * S], [L.rBeacon * 0.42, 0.056 * S], [0, 0.064 * S]
    ], 10);
    corePivot.add(makeMesh('pad_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCoreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.06, 0], [L.rBeacon * 1.06, 0.075 * S],
      [L.rBeacon * 0.88, 0.125 * S], [L.rBeacon * 0.46, 0.152 * S], [0, 0.160 * S]
    ], 14);
    const dome = makeMesh('pad_beacon_dome', domeGeo, matGlass, false);
    dome.position.set(0, beaconY + 0.022 * S, L.beaconZ);
    animGroup.add(dome);
    domeGeo.dispose();

    // 4 protective cage rods around strobe dome + lightning arrestor spire
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rBeacon * 1.16;
      const cz = Math.sin(ang) * L.rBeacon * 1.16;
      animGroup.add(makeStrutBetween(
        `pad_beacon_cage_${i + 1}`,
        [cx, beaconY + 0.012 * S, L.beaconZ + cz],
        [cx * 0.35, beaconY + 0.195 * S, L.beaconZ + cz * 0.35],
        0.0065 * S, matChrome, { embed: 0.008 * S, radialSeg: 6 }
      ));
    }

    const spireGeo = new THREE.CylinderGeometry(0.004 * S, 0.012 * S, 0.22 * S, 6);
    const spire = makeMesh('pad_lightning_spire', spireGeo, matChrome);
    spire.position.set(0, beaconY + 0.29 * S, L.beaconZ);
    animGroup.add(spire);
    spireGeo.dispose();

    topSocketY = beaconY + 0.40 * S;
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('vfx_emitter', lampHeadOffset, [0, 0, 0.085 * S + L.podD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.5 - 0.015 * S, L.cabBaseY + L.cabH * 0.5, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, hasSolarAndBeacon ? L.beaconZ : 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, flangeMesh, cabMesh, mastMesh, topCap], {
    name: 'col_pad_light_tower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampHeadPivot, {
    name: 'col_pad_light_head',
    type: 'box',
    parentNode: lampHeadPivot,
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