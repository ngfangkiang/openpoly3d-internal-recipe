// Asset: portable_power_backup | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized rugged LiFePO4 portable power backup station with hollow top cable bay, hinged lid & telemetry display

export const meta = {
  id: 'portable_power_backup',
  name: 'Portable Power Backup Station',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'light_emitter', 'customizable_colorway'],
  sceneTags: ['power', 'backup', 'battery', 'ups', 'generator', 'camping', 'emergency', 'outdoor', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top weatherproof storage bay for charging cables, adapters, or small gear',
    top_stack: 'Top ribbed surface of closed lid for stacking portable devices or small props',
    slot_1: 'Right-side solar DC input port for external solar panel cable or power accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_amber',
      options: ['expedition_amber', 'tactical_slate', 'rescue_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasFloodlight: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition Amber 1200W',
      values: { colorway: 'expedition_amber', accentColor: '', unitWidth: 0.56, hasFloodlight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field UPS',
      values: { colorway: 'tactical_slate', accentColor: '', unitWidth: 0.44, hasFloodlight: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Rescue Power Bank',
      values: { colorway: 'rescue_crimson', accentColor: '', unitWidth: 0.72, hasFloodlight: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emergency Night Beacon',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', unitWidth: 0.60, hasFloodlight: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Basecamp Battery',
      values: { colorway: 'rescue_crimson', accentColor: '#FF9E2C', unitWidth: 0.64, hasFloodlight: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_solar_panel',
    'heavy_extension_reel',
    'camp_led_lantern',
    'waterproof_gear_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_amber', 'tactical_slate', 'rescue_crimson'], 'expedition_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.44, 0.72, 0.56);
  const hasFloodlight = options.hasFloodlight !== undefined ? Boolean(options.hasFloodlight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasFloodlight, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    expedition_amber: { body: '#E07A22', rubber: '#2B3038', panel: '#39404A', metal: '#B4C0CC', brass: '#D4A24C', cable: '#D95B26', led: '#00E5FF', flood: '#FFF2CC' },
    tactical_slate:   { body: '#4B5766', rubber: '#252A31', panel: '#323942', metal: '#A7B4C2', brass: '#C99A44', cable: '#3B8C5A', led: '#38F29A', flood: '#E8F4FF' },
    rescue_crimson:   { body: '#C63B43', rubber: '#282C34', panel: '#363C46', metal: '#BCC6D1', brass: '#E0B24C', cable: '#F09A29', led: '#FF9E2C', flood: '#FFF5DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_amber;
  const ledHex = resolveHex(accentColor, pal.led);
  const floodHex = resolveHex(accentColor, pal.flood);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyD = 0.34 * S;
  const footH = 0.032 * S;
  const coreH = 0.30 * S;
  const bayW = bodyW - 0.024 * S;
  const bayD = bodyD - 0.024 * S;
  const bayH = 0.095 * S;
  const bayBaseY = footH + coreH - 0.012 * S;
  const lidH = 0.036 * S;
  const lidHingeY = bayBaseY + bayH;
  const lidHingeZ = -bayD * 0.5;
  const frontBayW = bodyW * 0.78;
  const frontBayH = coreH * 0.74;
  const frontBayD = 0.032 * S;
  const frontBayRecess = 0.014 * S;
  const frontBayZ = bodyD * 0.5 + 0.006 * S;
  const frontBayFloorZ = frontBayZ + frontBayD * 0.5 - frontBayRecess;
  const rHandle = 0.016 * S;
  const rButton = 0.018 * S;
  const rCable = 0.010 * S;
  const rBolt = 0.007 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, coreH, bayW, bayD, bayH, bayBaseY, lidH,
    lidHingeY, lidHingeZ, frontBayW, frontBayH, frontBayD, frontBayRecess,
    frontBayZ, frontBayFloorZ, rHandle, rButton, rCable, rBolt
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const matBody = makeMat('mat_backup_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_backup_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45, weathering: 'subtle'
  });
  const matPanel = makeMat('mat_backup_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25
  });
  const matMetal = makeMat('mat_backup_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_backup_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_backup_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matGlass = makeMat('mat_backup_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_backup_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlood = makeMat('mat_backup_flood', 'emissive_core', {
    color: floodHex, roughness: 0.14, metalness: 0.08,
    emissive: floodHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: floodHex, dayEmissiveIntensity: 0.12,
    nightEmissive: floodHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_backup_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A54';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BACKUP UPS · PURE SINE', 26, 46, w - 52);

    ctx2d.fillStyle = '#38F29A';
    ctx2d.font = 'bold 84px monospace';
    ctx2d.fillText('98%', 26, 138, 200);

    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#38F29A' : '#1B384A';
      ctx2d.fillRect(28 + i * 32, 162, 24, 34);
    }

    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('OUT 420W', w - 26, 108, 220);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('IN  180W SOL', w - 26, 152, 220);
    ctx2d.fillStyle = '#7FB6D9';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('12.4 HRS LEFT', w - 26, 198, 220);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.22, metalness: 0.06,
    emissive: '#38D6FF', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#38D6FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#38D6FF', nightEmissiveIntensity: 1.15
  });

  const matSpecDecal = makeCanvasDecal('mat_backup_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('POWER BACKUP 1200', 18, 36, w - 36);
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('CELL: LiFePO4 1024Wh', 18, 64, w - 36);
    ctx2d.fillText('AC: 230V~ 50Hz  IP65', 18, 88, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('DO NOT BLOCK VENTS', 18, 112, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.22 });

  const matHazardDecal = makeCanvasDecal('mat_backup_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C2026';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.56, 20);
    ctx2d.lineTo(w * 0.34, 68);
    ctx2d.lineTo(w * 0.52, 68);
    ctx2d.lineTo(w * 0.44, 108);
    ctx2d.lineTo(w * 0.68, 56);
    ctx2d.lineTo(w * 0.50, 56);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, transparent: false, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_amber;
    const lHex = rHex(applied.accentColor, p.led);
    const fHex = rHex(applied.accentColor, p.flood);
    if (matByName.mat_backup_body) matByName.mat_backup_body.color.set(p.body);
    if (matByName.mat_backup_rubber) matByName.mat_backup_rubber.color.set(p.rubber);
    if (matByName.mat_backup_panel) matByName.mat_backup_panel.color.set(p.panel);
    if (matByName.mat_backup_metal) matByName.mat_backup_metal.color.set(p.metal);
    if (matByName.mat_backup_brass) matByName.mat_backup_brass.color.set(p.brass);
    if (matByName.mat_backup_cable) matByName.mat_backup_cable.color.set(p.cable);
    if (matByName.mat_backup_led) {
      matByName.mat_backup_led.color.set(lHex);
      setDayEmissive(matByName.mat_backup_led, lHex, 0.24);
      setNightEmissive(matByName.mat_backup_led, lHex, 1.45);
    }
    if (matByName.mat_backup_flood) {
      matByName.mat_backup_flood.color.set(fHex);
      setDayEmissive(matByName.mat_backup_flood, fHex, 0.12);
      setNightEmissive(matByName.mat_backup_flood, fHex, 1.55);
    }
    if (matByName.mat_backup_screen_decal) {
      setDayEmissive(matByName.mat_backup_screen_decal, '#38D6FF', 0.28);
      setNightEmissive(matByName.mat_backup_screen_decal, '#38D6FF', 1.15);
    }
  });

  // 1. Primary Chassis Core & Hollow Top Accessory Bay
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.coreH, L.bodyD, 0.026 * S, 2, smoothVal, 0.97));
  const coreMesh = markNamedPart(makeMesh('power_chassis_core', coreGeo, matBody));
  coreMesh.position.set(0, L.footH + L.coreH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const topBayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.042 * S, L.bayH * 0.78, 0.012 * S, { upAxis: '+y' });
  const topBayMesh = markNamedPart(makeMesh('power_top_cable_bay', topBayGeo, matPanel));
  topBayMesh.position.set(0, L.bayBaseY + L.bayH * 0.5, 0);
  animGroup.add(topBayMesh);
  topBayGeo.dispose();

  // Heavy rubber base feet & corner shock bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.082 * S, 0.012 * S, 1, 2.8));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.coreH * 0.94, 0.056 * S, 0.014 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.054 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.050 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.footH + L.coreH * 0.5, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.footH + L.coreH * 0.86, sz * (L.bodyD * 0.5 + 0.012 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  boltGeo.dispose();

  // 2. Front Recessed Control Panel, Telemetry Screen, Outlets & Master Breaker
  const frontBayGeo = makeRecessedPanel(L.frontBayW, L.frontBayH, L.frontBayD, 0.022 * S, L.frontBayRecess, 0.008 * S, { upAxis: '+z' });
  const frontBayMesh = markNamedPart(makeMesh('front_control_panel', frontBayGeo, matPanel));
  frontBayMesh.position.set(0, L.footH + L.coreH * 0.52, L.frontBayZ);
  animGroup.add(frontBayMesh);
  frontBayGeo.dispose();

  const screenW = L.frontBayW * 0.44;
  const screenH = L.frontBayH * 0.48;
  const screenX = -L.frontBayW * 0.20;
  const screenY = L.footH + L.coreH * 0.60;

  const screenPlateGeo = makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.8);
  const screenPlate = markNamedPart(makeMesh('telemetry_lcd_plate', screenPlateGeo, matRubber));
  screenPlate.position.set(screenX, screenY, L.frontBayFloorZ + 0.004 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('telemetry_lcd_decal', screenPlate, matScreenDecal, [screenW * 0.92, screenH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.96, screenH * 0.92, 0.005 * S, 0.003 * S, 1, 2.6);
  const screenGlass = makeMesh('telemetry_lcd_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(screenX, screenY, L.frontBayFloorZ + 0.017 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Tactile Power Button + Glowing Status Halo below LCD
  const btnBezelGeo = makeLatheProfile([[0, 0], [L.rButton * 1.18, 0], [L.rButton * 1.18, 0.012 * S], [L.rButton * 0.94, 0.016 * S], [0, 0.016 * S]], 16);
  const btnBezel = markNamedPart(makeMesh('power_button_bezel', btnBezelGeo, matMetal));
  btnBezel.rotation.x = Math.PI * 0.5;
  btnBezel.position.set(screenX - screenW * 0.28, L.footH + L.coreH * 0.30, L.frontBayFloorZ);
  animGroup.add(btnBezel);
  btnBezelGeo.dispose();

  const btnRing = makeMesh('power_button_led_ring', new THREE.TorusGeometry(L.rButton * 0.72, 0.0038 * S, 8, 16), matLed, false);
  btnRing.position.set(screenX - screenW * 0.28, L.footH + L.coreH * 0.30, L.frontBayFloorZ + 0.016 * S);
  animGroup.add(btnRing);

  // USB-C & USB-A Fast-Charge Cluster
  const usbBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(screenW * 0.58, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const usbBlock = makeMesh('usb_port_cluster', usbBlockGeo, matRubber);
  usbBlock.position.set(screenX + screenW * 0.16, L.footH + L.coreH * 0.30, L.frontBayFloorZ + 0.006 * S);
  animGroup.add(usbBlock);
  usbBlockGeo.dispose();

  const portSlotGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (const [pIdx, px] of [[-0.032, 'usb_c_1'], [0.0, 'usb_c_2'], [0.032, 'usb_a_1']].entries()) {
    const slot = makeMesh(`port_${px[1]}`, portSlotGeo, pIdx < 2 ? matBrass : matLed, false);
    slot.position.set(screenX + screenW * 0.16 + px[0] * S, L.footH + L.coreH * 0.30, L.frontBayFloorZ + 0.014 * S);
    animGroup.add(slot);
  }
  portSlotGeo.dispose();

  // Twin Grounded AC Outlets on Right Side of Control Bay
  const acBoxGeo = makeRecessedPanel(0.072 * S, 0.072 * S, 0.020 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const prongGeo = makeRoundedBox(0.006 * S, 0.016 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (const [aIdx, ay] of [[1, L.footH + L.coreH * 0.64], [2, L.footH + L.coreH * 0.36]]) {
    const acX = L.frontBayW * 0.24;
    const acBox = markNamedPart(makeMesh(`ac_outlet_socket_${aIdx}`, acBoxGeo, matRubber));
    acBox.position.set(acX, ay, L.frontBayFloorZ + 0.006 * S);
    animGroup.add(acBox);

    for (const psx of [-1, 1]) {
      const prong = makeMesh(`ac_outlet_${aIdx}_slot_${psx > 0 ? 'l' : 'r'}`, prongGeo, matBrass, false);
      prong.position.set(acX + psx * 0.014 * S, ay + 0.005 * S, L.frontBayFloorZ + 0.010 * S);
      animGroup.add(prong);
    }
  }
  acBoxGeo.dispose();
  prongGeo.dispose();

  // Master Breaker Toggle Switch (Articulated Pivot)
  const breakerPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.frontBayW * 0.40, L.footH + L.coreH * 0.50, L.frontBayFloorZ + 0.008 * S], {
    role: 'breaker_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const breakerOffset = makeOffsetGroup(breakerPivot, 'breaker_toggle_offset', { rot: [nightMode ? -0.42 : 0.42, 0, 0] });
  const breakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const breakerMesh = makeMesh('master_breaker_switch', breakerGeo, matCable);
  breakerMesh.position.set(0, 0.010 * S, 0.012 * S);
  breakerOffset.add(breakerMesh);
  breakerGeo.dispose();

  // 3. Optional Emergency LED Floodlight Bar & Protective Guard (Structure Knob)
  if (hasFloodlight) {
    const floodW = L.frontBayW * 0.72;
    const floodY = L.bayBaseY + L.bayH * 0.48;
    const floodZ = L.bayD * 0.5 + 0.012 * S;

    const floodHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(floodW, 0.044 * S, 0.032 * S, 0.009 * S, 1, 2.6));
    const floodHousing = markNamedPart(makeMesh('emergency_floodlight_housing', floodHousingGeo, matRubber));
    floodHousing.position.set(0, floodY, floodZ);
    animGroup.add(floodHousing);
    floodHousingGeo.dispose();

    const floodEmitterGeo = makeRoundedBox(floodW * 0.84, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const floodEmitter = makeMesh('emergency_floodlight_emitter', floodEmitterGeo, matFlood, false);
    floodEmitter.position.set(0, floodY, floodZ + 0.014 * S);
    animGroup.add(floodEmitter);
    floodEmitterGeo.dispose();

    const floodLensGeo = makeRoundedBox(floodW * 0.88, 0.028 * S, 0.006 * S, 0.004 * S, 1, 2.4);
    const floodLens = makeMesh('emergency_floodlight_lens', floodLensGeo, matGlass, false);
    floodLens.position.set(0, floodY, floodZ + 0.021 * S);
    animGroup.add(floodLens);
    floodLensGeo.dispose();

    const guardPts = [
      [-floodW * 0.52, floodY, floodZ - 0.014 * S],
      [-floodW * 0.52, floodY, floodZ + 0.030 * S],
      [floodW * 0.52, floodY, floodZ + 0.030 * S],
      [floodW * 0.52, floodY, floodZ - 0.014 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.0055 * S, 16, 8, { profile: 'round' });
    const guardMesh = makeMesh('floodlight_guard_bar', guardGeo, matMetal);
    animGroup.add(guardMesh);
    guardGeo.dispose();
  }

  // 4. Side Cooling Louver Bays, Carry Handles & Asymmetric Solar Input Port
  const sideVentD = 0.028 * S;
  const sideVentH = L.coreH * 0.58;
  const sideVentZ = L.bodyD * 0.62;
  const slatGeo = makeRoundedBox(0.014 * S, 0.010 * S, sideVentZ * 0.82, 0.0025 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(sideVentD, sideVentH, sideVentZ, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const ventMesh = markNamedPart(makeMesh(`side_vent_bay_${tag}`, ventGeo, matPanel));
    ventMesh.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.footH + L.coreH * 0.46, 0);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const slat = makeMesh(`side_vent_slat_${tag}_${si + 1}`, slatGeo, matRubber);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.009 * S), L.footH + L.coreH * (0.31 + si * 0.10), 0);
      slat.rotation.z = sx * 0.35;
      animGroup.add(slat);
    }

    // Sculpted tubular shoulder carry handle (strictly outside top lid sweep envelope)
    const hxBase = sx * (L.bodyW * 0.5 - 0.008 * S);
    const hxOut = sx * (L.bodyW * 0.5 + 0.068 * S);
    const hyTop = L.lidHingeY - 0.012 * S;
    const hzSpan = L.bodyD * 0.30;
    const handlePts = [
      [hxBase, hyTop - 0.032 * S, -hzSpan],
      [hxOut, hyTop, -hzSpan * 0.86],
      [hxOut, hyTop, hzSpan * 0.86],
      [hxBase, hyTop - 0.032 * S, hzSpan]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 18, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`carry_handle_${tag}`, handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripGeo = makeTaperedTube([[hxOut, hyTop, -hzSpan * 0.58], [hxOut, hyTop, hzSpan * 0.58]], L.rHandle * 1.28, 10, 10, { profile: 'round' });
    const gripMesh = makeMesh(`carry_handle_grip_${tag}`, gripGeo, matRubber);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }
  slatGeo.dispose();

  // Asymmetric Right-Side (-X) Solar DC Input Port & High-Voltage Badge
  const solarPortX = -(L.bodyW * 0.5 + 0.012 * S);
  const solarCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const solarCollar = markNamedPart(makeMesh('solar_dc_input_port', solarCollarGeo, matRubber));
  solarCollar.position.set(solarPortX, L.footH + L.coreH * 0.84, L.bodyD * 0.24);
  animGroup.add(solarCollar);
  solarCollarGeo.dispose();

  const solarPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 10);
  const solarPin = makeMesh('solar_dc_contact', solarPinGeo, matBrass);
  solarPin.rotation.z = Math.PI * 0.5;
  solarPin.position.set(solarPortX - 0.014 * S, L.footH + L.coreH * 0.84, L.bodyD * 0.24);
  animGroup.add(solarPin);
  solarPinGeo.dispose();

  mountSurfaceDecal('side_solar_hazard_badge', coreMesh, matHazardDecal, [0.064 * S, 0.064 * S], {
    face: '-x',
    offsetUV: [-0.082 * S, 0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear (-Z) Heat-Sink Cooling Array, Spec Plate & Hinge Knuckles
  const rearBayW = L.bodyW * 0.72;
  const rearBayH = L.coreH * 0.52;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.028 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('rear_heatsink_bay', rearBayGeo, matPanel));
  rearBayMesh.position.set(0, L.footH + L.coreH * 0.38, -(L.bodyD * 0.5 + 0.005 * S));
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const finCount = 7;
  const finGeo = makeRoundedBox(0.012 * S, rearBayH * 0.76, 0.016 * S, 0.0025 * S, 1, 2.4);
  for (let fi = 0; fi < finCount; fi++) {
    const frac = (fi / (finCount - 1)) - 0.5;
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(frac * (rearBayW * 0.78), L.footH + L.coreH * 0.38, -(L.bodyD * 0.5 + 0.010 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('rear_spec_plate_decal', coreMesh, matSpecDecal, [L.bodyW * 0.44, 0.082 * S], {
    face: '-z',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior Hollow Bay: Coiled Charging Cable & Plug Adapter
  const coilPts = [];
  const coilR = Math.min(L.bayW, L.bayD) * 0.24;
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    coilPts.push([
      -L.bayW * 0.16 + Math.cos(a) * coilR,
      L.bayBaseY + L.bayH * 0.36 + Math.sin(a * 2) * 0.006 * S,
      Math.sin(a) * coilR * 0.85
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rCable, 24, 8, { profile: 'round', closed: true });
  const coilMesh = markNamedPart(makeMesh('interior_charging_cable', coilGeo, matCable));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const adapterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const adapterMesh = markNamedPart(makeMesh('interior_ac_adapter', adapterGeo, matRubber));
  adapterMesh.position.set(L.bayW * 0.20, L.bayBaseY + L.bayH * 0.42, 0.012 * S);
  adapterMesh.rotation.y = -0.18;
  animGroup.add(adapterMesh);
  adapterGeo.dispose();

  // 7. Hinged Weatherproof Top Lid (`lid_pivot` at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.064 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bayW * 0.30, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.012 * S, L.lidH, L.bayD + 0.012 * S, 0.012 * S, 2, smoothVal, 0.96));
  const lidMesh = markNamedPart(makeMesh('top_compartment_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded anti-slip rubber tread ribs on top lid
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.72, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.5));
  for (const [rIdx, rz] of [[1, 0.24], [2, 0.50], [3, 0.76]]) {
    const rib = makeMesh(`lid_tread_rib_${rIdx}`, ribGeo, matRubber);
    rib.position.set(0, L.lidH + 0.004 * S, L.bayD * rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Front lid latch clasp
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.028 * S, -0.028 * S], [-0.028 * S, -0.028 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('lid_front_latch', latchGeo, matMetal));
  latchMesh.position.set(0, 0.004 * S, L.bayD + 0.010 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bayBaseY + L.bayH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.010 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [solarPortX - 0.016 * S, L.footH + L.coreH * 0.84, L.bodyD * 0.24], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_power_backup_body',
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