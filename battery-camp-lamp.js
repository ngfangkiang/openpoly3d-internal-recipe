// Asset: battery_camp_lamp | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Portable rechargeable LED camp lantern with hinged carry bail, knurled dimmer, battery meter, and protective cage.

export const meta = {
  id: 'battery_camp_lamp',
  name: 'Battery Camp Lamp',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'carryable_handle', 'customizable_colorway'],
  sceneTags: ['camping', 'lamp', 'lantern', 'battery', 'outdoor', 'light', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of LED emitter core for warm glow or firefly VFX attachments',
    top_stack: 'Top crown finial eyelet for hanging hooks or small camp charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'sunset_amber', 'cobalt_alpine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleFold: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Olive Lantern',
      values: { colorway: 'ranger_olive', accentColor: '', lampHeight: 0.34, hasProtectiveCage: true, handleFold: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alpine Mini',
      values: { colorway: 'cobalt_alpine', accentColor: '', lampHeight: 0.26, hasProtectiveCage: false, handleFold: 0.8, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Tall Beacon',
      values: { colorway: 'sunset_amber', accentColor: '', lampHeight: 0.44, hasProtectiveCage: true, handleFold: 0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Camp Glow',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', lampHeight: 0.36, hasProtectiveCage: true, handleFold: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Globe Sunset',
      values: { colorway: 'sunset_amber', accentColor: '#00E5FF', lampHeight: 0.38, hasProtectiveCage: false, handleFold: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'portable_gas_stove',
    'insulated_camp_thermos',
    'canvas_dome_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'sunset_amber', 'cobalt_alpine'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.26, 0.44, 0.34);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const handleFold = clamp(options.handleFold, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasProtectiveCage, handleFold, nightMode, scale: scaleVal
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
    ranger_olive:  { body: '#3B6E4C', rubber: '#2E333B', brass: '#D4A24C', steel: '#B8C4D0', iron: '#3A414A', led: '#FF9E2C', btn: '#C93B4B' },
    sunset_amber:  { body: '#D96B27', rubber: '#332C28', brass: '#E2B454', steel: '#C2CCD6', iron: '#3D3735', led: '#FFB84D', btn: '#2F6FD6' },
    cobalt_alpine: { body: '#2F6FD6', rubber: '#2A303A', brass: '#C8CFD8', steel: '#D0DAE4', iron: '#353C47', led: '#FFE39E', btn: '#FF8A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.016 * S;
  const baseH = totalH * 0.30;
  const globeH = totalH * 0.48;
  const crownH = totalH * 0.22;
  const rBase = 0.092 * S;
  const rGlobe = 0.074 * S;
  const rCage = rGlobe + 0.016 * S;
  const rCrown = 0.104 * S;
  const rBail = rCrown + 0.020 * S;
  const rCore = 0.022 * S;
  const rDial = 0.018 * S;
  const baseBotY = footH;
  const baseTopY = baseBotY + baseH;
  const globeMidY = baseTopY + globeH * 0.5;
  const crownBotY = baseTopY + globeH;
  const crownTopY = crownBotY + crownH;
  const finialH = 0.024 * S;
  const handlePivotY = crownBotY + crownH * 0.42;
  const bailArchH = 0.105 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, globeH, crownH,
    rBase, rGlobe, rCage, rCrown, rBail, rCore, rDial,
    baseBotY, baseTopY, globeMidY, crownBotY, crownTopY, finialH,
    handlePivotY, bailArchH, hasProtectiveCage
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const segLathe = lodSeg(24, 14);

  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matBtn = makeMat('mat_lamp_btn', 'cloth_accent', {
    color: pal.btn, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_lamp_led_core', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matBattDecal = makeCanvasDecal('mat_lamp_batt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#627080';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BATT 100%', w * 0.5, 32, w - 24);
    const barColors = ['#4ADE80', '#4ADE80', '#4ADE80', '#FACC15'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(26 + i * 52, 48, 42, 48);
    }
  }, {
    width: 256, height: 112, roughness: 0.22, metalness: 0.10, transparent: false,
    emissive: '#4ADE80', emissiveIntensity: nightMode ? 0.85 : 0.15,
    dayEmissive: '#4ADE80', dayEmissiveIntensity: 0.15,
    nightEmissive: '#4ADE80', nightEmissiveIntensity: 0.85
  });

  const matSpecDecal = makeCanvasDecal('mat_lamp_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP-LED 500LM', w * 0.5, 42, w - 24);
    ctx2d.fillStyle = '#A8B5C4';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('3.7V 5200mAh · IPX5', w * 0.5, 76, w - 24);
  }, { width: 256, height: 104, roughness: 0.36, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_btn) matByName.mat_lamp_btn.color.set(p.btn);
    if (matByName.mat_lamp_led_core) {
      setDayEmissive(matByName.mat_lamp_led_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_led_core, gHex, 1.65);
    }
    if (matByName.mat_lamp_batt_decal) {
      setDayEmissive(matByName.mat_lamp_batt_decal, '#4ADE80', 0.15);
      setNightEmissive(matByName.mat_lamp_batt_decal, '#4ADE80', 0.85);
    }
  });

  // 1. Base Rubber Bumper Feet (4 diagonal pads resting cleanly at y = 0)
  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.008 * S, 0.036 * S, 0.007 * S, 2, smoothVal);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`lamp_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.72), (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * (L.rBase * 0.72));
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Battery Base Housing & Shock-Absorber Bumper
  const baseBodyGeo = makeLatheProfile([
    [0, L.baseBotY],
    [L.rBase * 0.88, L.baseBotY],
    [L.rBase * 0.96, L.baseBotY + L.baseH * 0.12],
    [L.rBase * 0.92, L.baseBotY + L.baseH * 0.78],
    [L.rBase * 0.84, L.baseTopY],
    [0, L.baseTopY]
  ], segLathe);
  const baseBodyMesh = markNamedPart(makeMesh('lamp_battery_base', baseBodyGeo, matBody));
  animGroup.add(baseBodyMesh);
  baseBodyGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, L.baseBotY - 0.002 * S],
    [L.rBase * 0.96, L.baseBotY - 0.002 * S],
    [L.rBase * 1.05, L.baseBotY + 0.012 * S],
    [L.rBase * 1.05, L.baseBotY + 0.028 * S],
    [L.rBase * 0.94, L.baseBotY + 0.034 * S],
    [0, L.baseBotY + 0.034 * S]
  ], segLathe);
  const bumperMesh = markNamedPart(makeMesh('lamp_lower_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseTopY - 0.010 * S],
    [L.rBase * 0.92, L.baseTopY - 0.010 * S],
    [L.rBase * 0.95, L.baseTopY + 0.004 * S],
    [L.rGlobe + 0.008 * S, L.baseTopY + 0.012 * S],
    [L.rGlobe - 0.006 * S, L.baseTopY + 0.012 * S],
    [0, L.baseTopY + 0.004 * S]
  ], segLathe));
  const lowerCollarMesh = markNamedPart(makeMesh('lamp_lower_bezel', lowerCollarGeo, matBrass));
  animGroup.add(lowerCollarMesh);
  lowerCollarGeo.dispose();

  // 3. Front Control Panel (+Z) with Rotary Dimmer, Power Button & Battery Gauge Decal
  const panelW = 0.088 * S;
  const panelH = L.baseH * 0.58;
  const panelD = 0.024 * S;
  const panelY = L.baseBotY + L.baseH * 0.56;
  const panelZ = L.rBase * 0.87;
  const frontPanelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.009 * S, 0.006 * S, 0.004 * S, { face: '+z' });
  const frontPanelMesh = markNamedPart(makeMesh('lamp_control_console', frontPanelGeo, matRubber));
  frontPanelMesh.position.set(0, panelY, panelZ);
  animGroup.add(frontPanelMesh);
  frontPanelGeo.dispose();

  const dimmerPivot = markNamedPart(mountPivotAtLocal('dimmer_pivot', animGroup, [-0.018 * S, panelY - 0.004 * S, panelZ + panelD * 0.35], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.014 * S],
    [L.rDial * 0.82, 0.019 * S],
    [0, 0.019 * S]
  ], lodSeg(16, 10)));
  const dialMesh = makeMesh('lamp_dimmer_knob', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI * 0.5;
  dimmerPivot.add(dialMesh);
  dialGeo.dispose();

  const dialTickGeo = makeRoundedBox(0.004 * S, 0.012 * S, 0.005 * S, 0.001 * S, 1, 2.5);
  const dialTick = makeMesh('lamp_dimmer_indicator', dialTickGeo, matIron);
  dialTick.position.set(0, L.rDial * 0.42, 0.019 * S);
  dimmerPivot.add(dialTick);
  dialTickGeo.dispose();

  const powerBtnGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, smoothVal);
  const powerBtn = markNamedPart(makeMesh('lamp_power_button', powerBtnGeo, matBtn));
  powerBtn.position.set(0.022 * S, panelY - 0.004 * S, panelZ + panelD * 0.45);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  mountSurfaceDecal('lamp_battery_meter', frontPanelMesh, matBattDecal, [0.052 * S, 0.018 * S], {
    face: '+z',
    offsetUV: [0, panelH * 0.25],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Battery Hatch & USB-C Weather Flap (-Z back-3/4 detail)
  const rearHatchGeo = makeRecessedPanel(0.082 * S, L.baseH * 0.54, 0.022 * S, 0.008 * S, 0.005 * S, 0.004 * S, { face: '-z' });
  const rearHatchMesh = markNamedPart(makeMesh('lamp_battery_hatch', rearHatchGeo, matIron));
  rearHatchMesh.position.set(0, panelY, -panelZ);
  animGroup.add(rearHatchMesh);
  rearHatchGeo.dispose();

  const usbFlapGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, smoothVal);
  const usbFlap = makeMesh('lamp_usb_port_flap', usbFlapGeo, matRubber);
  usbFlap.position.set(0, panelY - panelH * 0.28, -panelZ - 0.012 * S);
  animGroup.add(usbFlap);
  usbFlapGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`lamp_hatch_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
    screw.position.set(sx * 0.032 * S, panelY + panelH * 0.20, -panelZ - 0.010 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  mountSurfaceDecal('lamp_spec_plate', rearHatchMesh, matSpecDecal, [0.056 * S, 0.022 * S], {
    face: '-z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Reflective Dishes, Glowing LED Core (`core_pivot`), and Glass Globe
  const botReflectorGeo = makeLatheProfile([
    [0, L.baseTopY + 0.004 * S],
    [L.rCore * 1.15, L.baseTopY + 0.006 * S],
    [L.rGlobe * 0.86, L.baseTopY + 0.024 * S],
    [L.rGlobe * 0.90, L.baseTopY + 0.020 * S],
    [0, L.baseTopY + 0.002 * S]
  ], segLathe);
  const botReflector = makeMesh('lamp_bottom_reflector', botReflectorGeo, matSteel);
  animGroup.add(botReflector);
  botReflectorGeo.dispose();

  const topReflectorGeo = makeLatheProfile([
    [0, L.crownBotY - 0.028 * S],
    [L.rCore * 0.95, L.crownBotY - 0.022 * S],
    [L.rGlobe * 0.88, L.crownBotY - 0.004 * S],
    [0, L.crownBotY - 0.002 * S]
  ], segLathe);
  const topReflector = makeMesh('lamp_top_reflector', topReflectorGeo, matSteel);
  animGroup.add(topReflector);
  topReflectorGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const heatsinkH = L.globeH * 0.72;
  const heatsinkGeo = makeLatheProfile([
    [0, -heatsinkH * 0.5],
    [L.rCore * 0.85, -heatsinkH * 0.5],
    [L.rCore * 0.92, -heatsinkH * 0.35],
    [L.rCore * 0.65, -heatsinkH * 0.25],
    [L.rCore * 0.92, -heatsinkH * 0.10],
    [L.rCore * 0.65, 0],
    [L.rCore * 0.92, heatsinkH * 0.12],
    [L.rCore * 0.65, heatsinkH * 0.24],
    [L.rCore * 0.82, heatsinkH * 0.48],
    [0, heatsinkH * 0.50]
  ], lodSeg(16, 10));
  const heatsinkMesh = markNamedPart(makeMesh('lamp_led_heatsink', heatsinkGeo, matIron));
  corePivot.add(heatsinkMesh);
  heatsinkGeo.dispose();

  const filHalfH = L.globeH * 0.32;
  for (let i = 0; i < 3; i++) {
    const ang = i * (Math.PI * 2 / 3);
    const rF = L.rCore * 1.18;
    const filGeo = makeTaperedTube(
      [
        [Math.cos(ang) * rF, -filHalfH, Math.sin(ang) * rF],
        [Math.cos(ang) * (rF + 0.004 * S), 0, Math.sin(ang) * (rF + 0.004 * S)],
        [Math.cos(ang) * rF, filHalfH, Math.sin(ang) * rF]
      ],
      [0.0055 * S, 0.0065 * S, 0.0055 * S],
      10,
      8
    );
    const filMesh = makeMesh(`lamp_led_filament_${i + 1}`, filGeo, matLedCore, false);
    corePivot.add(filMesh);
    filGeo.dispose();
  }

  const diffuserCapGeo = makeLatheProfile([
    [0, filHalfH - 0.004 * S],
    [L.rCore * 1.32, filHalfH - 0.002 * S],
    [L.rCore * 1.15, filHalfH + 0.012 * S],
    [0, filHalfH + 0.018 * S]
  ], lodSeg(16, 10));
  const diffuserCap = makeMesh('lamp_led_diffuser_cap', diffuserCapGeo, matLedCore, false);
  corePivot.add(diffuserCap);
  diffuserCapGeo.dispose();

  const globeGeo = makeLatheProfile([
    [L.rGlobe * 0.96, L.baseTopY + 0.006 * S],
    [L.rGlobe * 1.04, L.globeMidY - L.globeH * 0.20],
    [L.rGlobe * 1.06, L.globeMidY],
    [L.rGlobe * 1.04, L.globeMidY + L.globeH * 0.20],
    [L.rGlobe * 0.96, L.crownBotY + 0.006 * S]
  ], segLathe);
  const globeMesh = markNamedPart(makeMesh('lamp_glass_globe', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 6. Optional Protective Guard Cage (`hasProtectiveCage` structure knob)
  if (L.hasProtectiveCage) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rIn = L.rGlobe + 0.005 * S;
      const rOut = L.rCage;
      const strutGeo = makeTaperedTube(
        [
          [ca * rIn, L.baseTopY - 0.004 * S, sa * rIn],
          [ca * rOut, L.baseTopY + L.globeH * 0.18, sa * rOut],
          [ca * (rOut + 0.004 * S), L.globeMidY, sa * (rOut + 0.004 * S)],
          [ca * rOut, L.crownBotY - L.globeH * 0.18, sa * rOut],
          [ca * rIn, L.crownBotY + 0.012 * S, sa * rIn]
        ],
        0.0052 * S,
        14,
        8
      );
      const strut = makeMesh(`lamp_cage_bar_${i + 1}`, strutGeo, matBrass);
      animGroup.add(strut);
      strutGeo.dispose();

      const clampMesh = makeMesh(`lamp_cage_clamp_${i + 1}`, clampGeo, matIron);
      clampMesh.position.set(ca * (rOut + 0.004 * S), L.globeMidY, sa * (rOut + 0.004 * S));
      clampMesh.rotation.y = -ang;
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCage + 0.004 * S, 0.0048 * S, 8, segLathe);
    const cageRing = markNamedPart(makeMesh('lamp_cage_ring', cageRingGeo, matBrass));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, L.globeMidY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 7. Domed Vented Crown Hood & Top-Down Finial Details
  const crownGeo = makeLatheProfile([
    [0, L.crownBotY - 0.004 * S],
    [L.rCrown * 0.96, L.crownBotY - 0.004 * S],
    [L.rCrown * 1.02, L.crownBotY + L.crownH * 0.16],
    [L.rCrown * 0.90, L.crownBotY + L.crownH * 0.36],
    [L.rCrown * 0.72, L.crownBotY + L.crownH * 0.72],
    [L.rCrown * 0.44, L.crownTopY - 0.006 * S],
    [0, L.crownTopY]
  ], segLathe);
  const crownMesh = markNamedPart(makeMesh('lamp_crown_hood', crownGeo, matBody));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownRimGeo = new THREE.TorusGeometry(L.rCrown * 1.00, 0.0065 * S, 8, segLathe);
  const crownRim = makeMesh('lamp_crown_rim', crownRimGeo, matRubber);
  crownRim.rotation.x = Math.PI * 0.5;
  crownRim.position.set(0, L.crownBotY + L.crownH * 0.14, 0);
  animGroup.add(crownRim);
  crownRimGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.026 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const ang = i * (Math.PI / 3);
    const fin = makeMesh(`lamp_crown_vent_${i + 1}`, ventFinGeo, matIron);
    fin.position.set(Math.cos(ang) * (L.rCrown * 0.58), L.crownBotY + L.crownH * 0.74, Math.sin(ang) * (L.rCrown * 0.58));
    fin.rotation.y = -ang + Math.PI * 0.5;
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownTopY - 0.006 * S],
    [0.022 * S, L.crownTopY - 0.006 * S],
    [0.020 * S, L.crownTopY + 0.008 * S],
    [0.012 * S, L.crownTopY + L.finialH],
    [0, L.crownTopY + L.finialH]
  ], lodSeg(16, 10)));
  const finialMesh = markNamedPart(makeMesh('lamp_top_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const hookRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0034 * S, 8, 16);
  const hookRing = makeMesh('lamp_hanging_eyelet', hookRingGeo, matSteel);
  hookRing.position.set(0, L.crownTopY + L.finialH + 0.008 * S, 0);
  animGroup.add(hookRing);
  hookRingGeo.dispose();

  // Twin side trunnion lugs anchoring the carry bail handle
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.016 * S, 10);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lamp_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sx * (L.rCrown * 0.88), L.handlePivotY, 0);
    animGroup.add(lug);

    const pin = makeMesh(`lamp_bail_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.rCrown * 0.96), L.handlePivotY, 0);
    animGroup.add(pin);
  }
  lugGeo.dispose();
  pinGeo.dispose();

  // 8. Articulated Carry Bail Handle (`lever_pivot` -> Zeroed Rest Pose + `handle_fold_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'carry_bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] },
    defaultOpenRatio: handleFold
  }));
  const handleOffset = makeOffsetGroup(leverPivot, 'handle_fold_offset', { rot: [handleFold * 1.48, 0, 0] });

  const bailPts = [
    [-L.rCrown * 0.96, 0, 0],
    [-L.rBail, 0.006 * S, 0],
    [-L.rBail * 1.02, L.bailArchH * 0.55, 0],
    [-L.rBail * 0.78, L.bailArchH * 0.94, 0],
    [0, L.bailArchH, 0],
    [L.rBail * 0.78, L.bailArchH * 0.94, 0],
    [L.rBail * 1.02, L.bailArchH * 0.55, 0],
    [L.rBail, 0.006 * S, 0],
    [L.rCrown * 0.96, 0, 0]
  ];
  const bailWireGeo = makeTaperedTube(bailPts, 0.0052 * S, 24, 8);
  const bailWireMesh = markNamedPart(makeMesh('lamp_carry_bail', bailWireGeo, matSteel));
  handleOffset.add(bailWireMesh);
  bailWireGeo.dispose();

  const gripHalfL = 0.046 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripHalfL],
    [0.010 * S, -gripHalfL],
    [0.013 * S, -gripHalfL * 0.72],
    [0.011 * S, -gripHalfL * 0.40],
    [0.0135 * S, 0],
    [0.011 * S, gripHalfL * 0.40],
    [0.013 * S, gripHalfL * 0.72],
    [0.010 * S, gripHalfL],
    [0, gripHalfL]
  ], lodSeg(16, 10));
  const gripMesh = markNamedPart(makeMesh('lamp_bail_grip', gripGeo, matRubber));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.bailArchH, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + L.finialH + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_body',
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