// Asset: bathroom_scale_digital | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade smart digital bathroom scale with tempered glass deck, backlit OLED readout,
// optional 4-quadrant BIA electrodes, and optional rear magnetic USB-C charging dock.

export const meta = {
  id: 'bathroom_scale_digital',
  name: 'Digital Smart Bathroom Scale',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'digital_display', 'customizable_colorway'],
  sceneTags: ['bathroom', 'scale', 'digital', 'smart', 'health', 'fitness', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI tooltip or product specification callout anchor above the scale',
    top_stack: 'Center of the tempered glass weighing platform for foot placement or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_white',
      options: ['alpine_white', 'obsidian_pro', 'bamboo_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasBioElectrodes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.50,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine White Smart Scale',
      values: { colorway: 'alpine_white', accentColor: '', platformWidth: 0.36, hasBioElectrodes: true, hasChargingDock: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Scale',
      values: { colorway: 'alpine_white', accentColor: '', platformWidth: 0.30, hasBioElectrodes: false, hasChargingDock: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Pro + Dock',
      values: { colorway: 'obsidian_pro', accentColor: '', platformWidth: 0.44, hasBioElectrodes: true, hasChargingDock: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Backlit Telemetry',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', platformWidth: 0.38, hasBioElectrodes: true, hasChargingDock: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bamboo Spa + Dock',
      values: { colorway: 'bamboo_spa', accentColor: '#FF9E2C', platformWidth: 0.34, hasBioElectrodes: false, hasChargingDock: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'smart_electric_toothbrush',
    'bathroom_vanity_mirror_led',
    'ceramic_soap_dispenser',
    'rolled_spa_towel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_white', 'obsidian_pro', 'bamboo_spa'], 'alpine_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformWidth = clamp(options.platformWidth, 0.30, 0.44, 0.36);
  const hasBioElectrodes = options.hasBioElectrodes !== undefined ? Boolean(options.hasBioElectrodes) : true;
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.50, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformWidth, hasBioElectrodes, hasChargingDock, nightMode, scale: S
  });

  const PALETTES = {
    alpine_white: { body: '#EEF2F6', trim: '#C6D0DC', metal: '#B8C4D0', rubber: '#323842', glass: '#DFF4FF', glow: '#00E5FF' },
    obsidian_pro: { body: '#232832', trim: '#485262', metal: '#98A4B4', rubber: '#181C22', glass: '#9AC6DE', glow: '#38BDF8' },
    bamboo_spa:   { body: '#C89B66', trim: '#8F6438', metal: '#D4A24C', rubber: '#3A322C', glass: '#E8F4E8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const w = platformWidth * S;
  const d = platformWidth * 0.96 * S;
  const footH = 0.014 * S;
  const lowerH = 0.018 * S;
  const midH = 0.010 * S;
  const subDeckH = 0.008 * S;
  const glassH = 0.007 * S;
  const lowerY = footH - 0.004 * S + lowerH * 0.5;
  const midY = lowerY + lowerH * 0.5 - 0.002 * S + midH * 0.5;
  const subDeckY = midY + midH * 0.5 - 0.001 * S + subDeckH * 0.5;
  const glassY = subDeckY + subDeckH * 0.5 + glassH * 0.5;
  const glassTopY = glassY + glassH * 0.5;
  const dispW = w * 0.44;
  const dispD = d * 0.20;
  const dispZ = -d * 0.27;
  const rFoot = 0.024 * S;
  const rSensor = 0.028 * S;

  const L = strictLayout({
    S, w, d, footH, lowerH, midH, subDeckH, glassH,
    lowerY, midY, subDeckY, glassY, glassTopY,
    dispW, dispD, dispZ, rFoot, rSensor
  });

  const matBody = makeMat('mat_scale_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matTrim = makeMat('mat_scale_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_scale_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08
  });
  const matDisplayFrame = makeMat('mat_scale_disp_frame', 'secondary_trim', {
    color: '#10151E', roughness: 0.18, metalness: 0.12, hdrClearcoat: 0.80
  });
  const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_scale_display_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#0A0F18';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#1E2A3C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 124px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('64.8', cw * 0.44, ch * 0.48, cw * 0.62);

    ctx2d.fillStyle = '#CFE8FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('kg', cw * 0.76, ch * 0.55, cw * 0.18);

    ctx2d.fillStyle = '#7FA6C9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BMI 21.4   FAT 18.2%', 32, ch * 0.84, cw * 0.68);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(cw - 86, 26, 46, 20);
    ctx2d.fillRect(cw - 36, 31, 8, 10);
    ctx2d.beginPath();
    ctx2d.arc(42, 36, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.06,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_body) matByName.mat_scale_body.color.set(p.body);
    if (matByName.mat_scale_trim) matByName.mat_scale_trim.color.set(p.trim);
    if (matByName.mat_scale_metal) matByName.mat_scale_metal.color.set(p.metal);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_glass) matByName.mat_scale_glass.color.set(p.glass);
    if (matByName.mat_scale_glow) {
      matByName.mat_scale_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scale_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_scale_glow, gHex, 1.45);
    }
    if (matByName.mat_scale_display_decal) {
      setDayEmissive(matByName.mat_scale_display_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_scale_display_decal, gHex, 1.25);
    }
  });

  const makeRectPts = (rw, rd) => [
    [-rw * 0.5, -rd * 0.5],
    [rw * 0.5, -rd * 0.5],
    [rw * 0.5, rd * 0.5],
    [-rw * 0.5, rd * 0.5]
  ];

  // 4 corner load-cell feet + metallic collars grounded at y = 0
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.004 * S],
    [L.rFoot * 0.96, L.footH], [0, L.footH]
  ], 14);
  const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH * 0.35], [L.rFoot * 1.12, L.footH * 0.35],
    [L.rFoot * 1.16, L.footH * 1.05], [0, L.footH * 1.05]
  ], 14));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.w * 0.34);
      const fz = sz * (L.d * 0.34);
      const foot = markNamedPart(makeMesh(`scale_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`scale_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // Layered G2 rounded-square chassis -> mid-band -> sub-deck -> tempered glass top
  const lowerGeo = makeBeveledExtrude(makeRectPts(L.w * 0.91, L.d * 0.91), L.lowerH - 0.006 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.036 * S, cornerSegments: 4, bevelSegments: 2
  });
  const lowerMesh = markNamedPart(makeMesh('scale_lower_chassis', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const midGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeRectPts(L.w * 0.96, L.d * 0.96), L.midH - 0.004 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.040 * S, cornerSegments: 4, bevelSegments: 2
  }));
  const midMesh = markNamedPart(makeMesh('scale_mid_band', midGeo, matTrim));
  midMesh.position.set(0, L.midY, 0);
  animGroup.add(midMesh);
  midGeo.dispose();

  const subDeckGeo = makeBeveledExtrude(makeRectPts(L.w * 0.93, L.d * 0.93), L.subDeckH - 0.002 * S, 0.001 * S, {
    axis: 'y', cornerRadius: 0.038 * S, cornerSegments: 4, bevelSegments: 1
  });
  const subDeckMesh = markNamedPart(makeMesh('scale_sub_deck', subDeckGeo, matBody));
  subDeckMesh.position.set(0, L.subDeckY, 0);
  animGroup.add(subDeckMesh);
  subDeckGeo.dispose();

  const glassGeo = makeBeveledExtrude(makeRectPts(L.w, L.d), L.glassH - 0.003 * S, 0.0015 * S, {
    axis: 'y', cornerRadius: 0.044 * S, cornerSegments: 5, bevelSegments: 2
  });
  const glassMesh = markNamedPart(makeMesh('scale_glass_platform', glassGeo, matGlass));
  glassMesh.position.set(0, L.glassY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4 chunky brushed-metal corner bumpers hugging the mid-band
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.midH + 0.005 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`scale_corner_trim_${tag}`, cornerCapGeo, matMetal);
      cap.position.set(sx * (L.w * 0.452), L.midY, sz * (L.d * 0.452));
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  // Raised OLED display bezel + glossy screen housing + 512px telemetry decal
  const dispBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.018 * S, 0.005 * S, L.dispD + 0.018 * S, 0.004 * S, 2, 2.5));
  const dispBezel = markNamedPart(makeMesh('scale_display_bezel', dispBezelGeo, matMetal));
  dispBezel.position.set(0, L.glassTopY + 0.0012 * S, L.dispZ);
  animGroup.add(dispBezel);
  dispBezelGeo.dispose();

  const dispFrameGeo = makeRoundedBox(L.dispW, 0.0055 * S, L.dispD, 0.003 * S, 2, 2.6);
  const dispFrame = markNamedPart(makeMesh('scale_display_frame', dispFrameGeo, matDisplayFrame));
  dispFrame.position.set(0, L.glassTopY + 0.0028 * S, L.dispZ);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  mountSurfaceDecal('scale_display_screen', dispFrame, matDisplayDecal, [L.dispW * 0.90, L.dispD * 0.84], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // Core status LED pill under core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.glassTopY + 0.003 * S, L.dispZ + L.dispD * 0.68], {
    role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 0] }
  }));
  const ledPillGeo = makeRoundedBox(0.056 * S, 0.0035 * S, 0.008 * S, 0.0015 * S, 1, 2.5);
  corePivot.add(makeMesh('scale_status_led', ledPillGeo, matGlow, false));
  ledPillGeo.dispose();

  // Subtle side ambient nightlight strips tucked under the mid-band
  const stripGeo = makeRoundedBox(0.008 * S, 0.0045 * S, L.d * 0.44, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`scale_nightlight_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
    strip.position.set(sx * (L.w * 0.468), L.lowerY + L.lowerH * 0.34, 0);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // Front (+Z) brushed-metal brand bar
  const brandBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.24, 0.0035 * S, 0.014 * S, 0.002 * S, 2, 2.6));
  const brandBar = markNamedPart(makeMesh('scale_front_brand_badge', brandBarGeo, matMetal));
  brandBar.position.set(0, L.glassTopY + 0.0012 * S, L.d * 0.40);
  animGroup.add(brandBar);
  brandBarGeo.dispose();

  // Structure knob 1: 4-quadrant BIA body-composition electrodes + center sensor medallion
  if (hasBioElectrodes) {
    const elecW = L.w * 0.34;
    const elecD = L.d * 0.22;
    const elecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeRectPts(elecW, elecD), 0.0022 * S, 0.0008 * S, {
      axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 4, bevelSegments: 1
    }));
    const elecRows = [
      ['f', L.d * 0.21],
      ['b', -L.d * 0.02]
    ];
    for (const sx of [-1, 1]) {
      for (const [rzTag, ez] of elecRows) {
        const elec = markNamedPart(makeMesh(`scale_electrode_${sx > 0 ? 'l' : 'r'}_${rzTag}`, elecGeo, matMetal));
        elec.position.set(sx * (L.w * 0.245), L.glassTopY + 0.0016 * S, ez);
        animGroup.add(elec);
      }
    }
    elecGeo.dispose();

    const sensorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rSensor, 0], [L.rSensor * 0.94, 0.0032 * S], [0, 0.0032 * S]
    ], 18));
    const sensorMesh = markNamedPart(makeMesh('scale_center_sensor', sensorGeo, matMetal));
    sensorMesh.position.set(0, L.glassTopY + 0.0004 * S, L.d * 0.095);
    animGroup.add(sensorMesh);
    sensorGeo.dispose();
  }

  // Rear (-Z) functional hardware for BACK 3/4 inspection: USB-C port, unit switch, speaker vent
  const rearZ = -L.d * 0.455;
  const usbcGeo = makeRecessedPanel(0.036 * S, 0.011 * S, 0.012 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
  const usbcPort = markNamedPart(makeMesh('scale_rear_usbc_port', usbcGeo, matMetal));
  usbcPort.position.set(0, L.lowerY + 0.001 * S, rearZ - 0.003 * S);
  animGroup.add(usbcPort);
  usbcGeo.dispose();

  const unitSwitchGeo = makeRoundedBox(0.028 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const unitSwitch = makeMesh('scale_rear_unit_switch', unitSwitchGeo, matRubber);
  unitSwitch.position.set(L.w * 0.18, L.lowerY + 0.001 * S, rearZ - 0.004 * S);
  animGroup.add(unitSwitch);
  unitSwitchGeo.dispose();

  const ventGeo = makeRecessedPanel(0.044 * S, 0.010 * S, 0.010 * S, 0.0035 * S, 0.006 * S, 0.0015 * S, { upAxis: '-z' });
  const rearVent = makeMesh('scale_rear_vent_grille', ventGeo, matRubber);
  rearVent.position.set(-L.w * 0.18, L.lowerY + 0.001 * S, rearZ - 0.003 * S);
  animGroup.add(rearVent);
  ventGeo.dispose();

  // Structure knob 2: Optional rear magnetic USB-C charging dock station
  if (hasChargingDock) {
    const dockW = L.w * 0.52;
    const dockD = 0.056 * S;
    const dockBaseH = 0.020 * S;
    const dockBackH = 0.056 * S;
    const dockZ = -L.d * 0.5 - dockD * 0.42;

    const dockBaseGeo = makeRoundedBox(dockW, dockBaseH, dockD, 0.008 * S, 2, 2.5);
    const dockBase = markNamedPart(makeMesh('scale_dock_base', dockBaseGeo, matRubber));
    dockBase.position.set(0, dockBaseH * 0.5, dockZ);
    animGroup.add(dockBase);
    dockBaseGeo.dispose();

    const dockBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(dockW * 0.92, dockBackH, 0.022 * S, 0.008 * S, 2, 2.6));
    const dockBack = markNamedPart(makeMesh('scale_dock_backrest', dockBackGeo, matBody));
    dockBack.position.set(0, dockBackH * 0.5 + 0.004 * S, dockZ - dockD * 0.24);
    animGroup.add(dockBack);
    dockBackGeo.dispose();

    const dockCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, dockBackH * 0.82, dockD * 0.84, 0.005 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`scale_dock_trim_${sx > 0 ? 'l' : 'r'}`, dockCheekGeo, matMetal);
      cheek.position.set(sx * (dockW * 0.46), dockBackH * 0.42, dockZ - 0.002 * S);
      animGroup.add(cheek);
    }
    dockCheekGeo.dispose();

    const dockLedGeo = makeRoundedBox(dockW * 0.36, 0.004 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
    const dockLed = makeMesh('scale_dock_led', dockLedGeo, matGlow, false);
    dockLed.position.set(0, dockBackH + 0.005 * S, dockZ - dockD * 0.24);
    animGroup.add(dockLed);
    dockLedGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.glassTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.glassTopY, L.d * 0.05], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_scale_main',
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