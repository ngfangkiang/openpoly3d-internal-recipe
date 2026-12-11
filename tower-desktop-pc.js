// Asset: tower_desktop_pc | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Mid-tower desktop PC with hollow chamber, hinged tempered-glass side door, AIO/air cooler toggle, and 4-view I/O detailing.
// Rig: hinge_mechanism (door_l_pivot) | Alignment: bottom-only | PBR: vinyl_chibi apple_minimal_saas

export const meta = {
  id: 'tower_desktop_pc',
  name: 'Tower Desktop PC',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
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
  affordances: ['workstation_hardware', 'openable_side_panel', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['pc', 'computer', 'desktop', 'tower', 'workstation', 'office', 'tech', 'gaming'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top chassis deck for placing headphones, USB hubs, or desk figurines',
    interior_socket: 'Inside main hardware chamber for custom diagnostic modules or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_cyan',
      options: ['obsidian_cyan', 'arctic_silver', 'graphite_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.60,
      step: 0.03
    },
    hasLiquidCooler: {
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
      step: 0.2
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
      label: 'Obsidian Liquid-Cooled Tower',
      values: { colorway: 'obsidian_cyan', accentColor: '', towerHeight: 0.50, hasLiquidCooler: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Air-Cooled',
      values: { colorway: 'arctic_silver', accentColor: '', towerHeight: 0.42, hasLiquidCooler: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full-Tower Open Showcase',
      values: { colorway: 'graphite_amber', accentColor: '', towerHeight: 0.60, hasLiquidCooler: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Studio RGB Rig',
      values: { colorway: 'obsidian_cyan', accentColor: '#FF3B6B', towerHeight: 0.54, hasLiquidCooler: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arctic Open Air-Tower',
      values: { colorway: 'arctic_silver', accentColor: '#00E5FF', towerHeight: 0.51, hasLiquidCooler: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ultrawide_curved_monitor',
    'mechanical_studio_keyboard',
    'ergonomic_wireless_mouse',
    'sit_stand_workstation_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_cyan', 'arctic_silver', 'graphite_amber'], 'obsidian_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.42, 0.60, 0.50);
  const hasLiquidCooler = options.hasLiquidCooler !== undefined ? Boolean(options.hasLiquidCooler) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, towerHeight, hasLiquidCooler, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_cyan:  { chassis: '#2C323C', trim: '#7A8696', dark: '#1B1F26', steel: '#B8C4D0', glass: '#7FA8C4', glow: '#00E5FF' },
    arctic_silver:  { chassis: '#DFE5EC', trim: '#98A6B5', dark: '#2A303A', steel: '#C8D3DE', glass: '#9BC4DE', glow: '#2F6FD6' },
    graphite_amber: { chassis: '#3C414B', trim: '#C69A4B', dark: '#20232A', steel: '#AEB9C6', glass: '#8AA4B8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const towerW = 0.24 * S;
  const towerH = towerHeight * S;
  const towerD = 0.48 * S;
  const footH = 0.028 * S;
  const wallBorder = 0.024 * S;
  const cavityDepth = towerW - 0.036 * S;
  const bodyCenterY = footH + towerH * 0.5;
  const psuH = 0.105 * S;
  const chamberBotY = footH + psuH + 0.012 * S;
  const chamberTopY = footH + towerH - wallBorder - 0.010 * S;
  const chamberMidY = (chamberBotY + chamberTopY) * 0.5;
  const moboX = -towerW * 0.5 + 0.044 * S;
  const doorHingeX = towerW * 0.5 + 0.004 * S;
  const doorHingeZ = -towerD * 0.5 + 0.024 * S;
  const doorLen = towerD - 0.048 * S;
  const doorH = towerH - 0.036 * S;
  const doorThick = 0.012 * S;
  const rFan = 0.048 * S;
  const rPump = 0.034 * S;
  const rFoot = 0.024 * S;
  const rScrew = 0.0065 * S;
  const rButton = 0.010 * S;

  const L = strictLayout({
    S, towerW, towerH, towerD, footH, wallBorder, cavityDepth, bodyCenterY,
    psuH, chamberBotY, chamberTopY, chamberMidY, moboX,
    doorHingeX, doorHingeZ, doorLen, doorH, doorThick,
    rFan, rPump, rFoot, rScrew, rButton,
    smooth: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_pc_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.48, metalness: 0.26, hdrMetalness: 0.45,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matDark = makeMat('mat_pc_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.84, metalness: 0.04,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pc_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pc_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matRgb = makeMat('mat_pc_rgb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.chassis);
    if (matByName.mat_pc_trim) matByName.mat_pc_trim.color.set(p.trim);
    if (matByName.mat_pc_dark) matByName.mat_pc_dark.color.set(p.dark);
    if (matByName.mat_pc_steel) matByName.mat_pc_steel.color.set(p.steel);
    if (matByName.mat_pc_glass) matByName.mat_pc_glass.color.set(p.glass);
    if (matByName.mat_pc_rgb) {
      matByName.mat_pc_rgb.color.set(g);
      setDayEmissive(matByName.mat_pc_rgb, g, 0.32);
      setNightEmissive(matByName.mat_pc_rgb, g, 1.55);
    }
  });

  // 1. Primary Hollow Chassis Shell (+X Open Showcase Chamber)
  const chassisGeo = makeRecessedPanel(L.towerW, L.towerH, L.towerD, L.wallBorder, L.cavityDepth, 0.014 * S, { upAxis: '+x' });
  const chassisMesh = markNamedPart(makeMesh('pc_chassis_shell', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 2. Four Machined Aluminum & Rubber Isolation Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.008 * S],
    [L.rFoot * 0.96, L.footH * 0.72], [L.rFoot * 0.85, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const padGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.96, 0], [L.rFoot * 0.96, 0.006 * S], [0, 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.towerW * 0.5 - 0.036 * S);
      const fz = sz * (L.towerD * 0.5 - 0.056 * S);
      const foot = makeMesh(`pc_foot_${tag}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      const pad = makeMesh(`pc_foot_pad_${tag}`, padGeo, matDark);
      pad.position.set(fx, 0, fz);
      animGroup.add(foot, pad);
    }
  }
  footGeo.dispose();
  padGeo.dispose();

  // 3. Front Airflow Intake Bezel (+Z) with Louvers, RGB Fans & Front I/O
  const frontBezelW = L.towerW - 0.016 * S;
  const frontBezelH = L.towerH - 0.016 * S;
  const frontBezelD = 0.026 * S;
  const frontBezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(frontBezelW, frontBezelH, frontBezelD, 0.020 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' })
  );
  const frontBezel = markNamedPart(makeMesh('pc_front_bezel', frontBezelGeo, matChassis));
  frontBezel.position.set(0, L.bodyCenterY, L.towerD * 0.5 + frontBezelD * 0.5 - 0.006 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const frontZOuter = L.towerD * 0.5 + frontBezelD - 0.006 * S;
  const frontAccentBar = markNamedPart(makeMesh(
    'pc_front_rgb_strip',
    makeRoundedBox(0.010 * S, frontBezelH * 0.78, 0.008 * S, 0.003 * S, 1, 2.4),
    matRgb, false
  ));
  frontAccentBar.position.set(frontBezelW * 0.5 - 0.012 * S, L.bodyCenterY, frontZOuter - 0.002 * S);
  animGroup.add(frontAccentBar);

  // Front Intake RGB Fan Rings (3 vertical fans visible behind louvers)
  const fanRingGeo = new THREE.TorusGeometry(L.rFan * 0.82, 0.0055 * S, 8, 18);
  const fanHubGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 10);
  const fanSpacing = (frontBezelH - 0.14 * S) / 2;
  for (let i = 0; i < 3; i++) {
    const fy = L.bodyCenterY - fanSpacing + i * fanSpacing - 0.012 * S;
    const fRing = makeMesh(`pc_front_fan_ring_${i + 1}`, fanRingGeo, matRgb, false);
    fRing.position.set(0, fy, L.towerD * 0.5 + 0.005 * S);
    const fHub = makeMesh(`pc_front_fan_hub_${i + 1}`, fanHubGeo, matDark);
    fHub.rotation.x = Math.PI / 2;
    fHub.position.set(0, fy, L.towerD * 0.5 + 0.002 * S);
    animGroup.add(fRing, fHub);
  }
  fanRingGeo.dispose();
  fanHubGeo.dispose();

  // Horizontal Airflow Louver Slats across Front Bay
  const slatCount = 9;
  const slatGeo = makeRoundedBox(frontBezelW - 0.048 * S, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < slatCount; i++) {
    const t = i / (slatCount - 1);
    const sy = L.footH + 0.075 * S + t * (L.towerH - 0.165 * S);
    const slat = makeMesh(`pc_front_louver_${i + 1}`, slatGeo, matDark);
    slat.position.set(0, sy, frontZOuter - 0.007 * S);
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Front Brand Badge Decal at Bottom Chin
  const matFrontBadge = makeCanvasDecal('mat_pc_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-3D PRO', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('pc_front_brand_badge', frontBezel, matFrontBadge, [0.095 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, -frontBezelH * 0.5 + 0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Top Deck (+Y): Recessed Dust-Filter Mesh & Front-Top I/O Bar
  const topVentGeo = makeRecessedPanel(L.towerW - 0.068 * S, 0.012 * S, L.towerD - 0.135 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const topVent = markNamedPart(makeMesh('pc_top_exhaust_vent', topVentGeo, matDark));
  topVent.position.set(0, L.footH + L.towerH + 0.002 * S, -0.025 * S);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const ioBar = markNamedPart(makeMesh(
    'pc_top_io_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.056 * S, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.5)),
    matTrim
  ));
  ioBar.position.set(0, L.footH + L.towerH + 0.003 * S, L.towerD * 0.5 - 0.042 * S);
  animGroup.add(ioBar);

  const pwrBtn = makeMesh('pc_power_button', makeLatheProfile([[0, 0], [L.rButton, 0], [L.rButton, 0.007 * S], [0, 0.007 * S]], 12), matDark);
  pwrBtn.position.set(-L.towerW * 0.24, L.footH + L.towerH + 0.008 * S, L.towerD * 0.5 - 0.042 * S);
  const pwrLed = makeMesh('pc_power_led_ring', new THREE.TorusGeometry(L.rButton * 0.78, 0.0022 * S, 6, 14), matRgb, false);
  pwrLed.rotation.x = Math.PI / 2;
  pwrLed.position.set(-L.towerW * 0.24, L.footH + L.towerH + 0.0145 * S, L.towerD * 0.5 - 0.042 * S);
  animGroup.add(pwrBtn, pwrLed);

  const usbGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.009 * S, 0.0015 * S, 1, 2.4);
  for (const [idx, ux] of [[1, 0.005 * S], [2, 0.032 * S], [3, 0.058 * S]]) {
    const port = makeMesh(`pc_top_usb_${idx}`, usbGeo, matDark);
    port.position.set(ux, L.footH + L.towerH + 0.009 * S, L.towerD * 0.5 - 0.042 * S);
    animGroup.add(port);
  }
  usbGeo.dispose();

  // 5. Interior Chamber Hardware (PSU Shroud, Motherboard, GPU, RAM, Cooler)
  const psuShroud = markNamedPart(makeMesh(
    'pc_psu_shroud',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cavityDepth - 0.014 * S, L.psuH, L.towerD - 0.052 * S, 0.008 * S, 1, 2.5)),
    matDark
  ));
  psuShroud.position.set(0.010 * S, L.footH + L.psuH * 0.5 + 0.010 * S, 0);
  animGroup.add(psuShroud);

  const psuAccent = makeMesh('pc_psu_trim_bar', makeRoundedBox(0.008 * S, 0.018 * S, L.towerD * 0.56, 0.002 * S, 1, 2.4), matTrim);
  psuAccent.position.set(L.towerW * 0.5 - 0.022 * S, L.footH + L.psuH * 0.58, -0.02 * S);
  animGroup.add(psuAccent);

  // Motherboard PCB + Circuit Decal
  const moboH = L.chamberTopY - L.chamberBotY - 0.028 * S;
  const moboD = L.towerD * 0.62;
  const moboMesh = markNamedPart(makeMesh(
    'pc_motherboard',
    makeRoundedBox(0.014 * S, moboH, moboD, 0.003 * S, 1, 2.6),
    matDark
  ));
  moboMesh.position.set(L.moboX, L.chamberMidY, -0.035 * S);
  animGroup.add(moboMesh);

  const matMoboDecal = makeCanvasDecal('mat_pc_mobo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B485A';
    ctx2d.lineWidth = 3;
    for (let i = 1; i <= 7; i++) {
      const y = (h / 8) * i;
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w * 0.45, y);
      ctx2d.lineTo(w * 0.55, y + 12);
      ctx2d.lineTo(w - 16, y + 12);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3442';
    ctx2d.fillRect(w * 0.14, h * 0.12, w * 0.24, h * 0.22);
    ctx2d.strokeStyle = '#7D8E9F';
    ctx2d.strokeRect(w * 0.14, h * 0.12, w * 0.24, h * 0.22);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.28, transparent: false });
  mountSurfaceDecal('pc_mobo_circuit_decal', moboMesh, matMoboDecal, [moboD * 0.90, moboH * 0.90], {
    face: '+x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // VRM Heatsink Blocks on Motherboard
  const vrmTop = makeMesh('pc_vrm_heatsink_top', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.105 * S, 0.004 * S, 1, 2.5)), matTrim);
  vrmTop.position.set(L.moboX + 0.016 * S, L.chamberMidY + moboH * 0.36, -0.055 * S);
  const vrmRear = makeMesh('pc_vrm_heatsink_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.105 * S, 0.032 * S, 0.004 * S, 1, 2.5)), matTrim);
  vrmRear.position.set(L.moboX + 0.016 * S, L.chamberMidY + moboH * 0.12, -0.145 * S);
  animGroup.add(vrmTop, vrmRear);

  // 4 Vertical RGB RAM DIMM Modules
  const ramBodyGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.007 * S, 0.002 * S, 1, 2.5);
  const ramLedGeo = makeRoundedBox(0.006 * S, 0.088 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const rz = 0.022 * S + i * 0.013 * S;
    const ram = makeMesh(`pc_ram_stick_${i + 1}`, ramBodyGeo, matDark);
    ram.position.set(L.moboX + 0.018 * S, L.chamberMidY + 0.055 * S, rz);
    const ramLed = makeMesh(`pc_ram_led_${i + 1}`, ramLedGeo, matRgb, false);
    ramLed.position.set(L.moboX + 0.033 * S, L.chamberMidY + 0.055 * S, rz);
    animGroup.add(ram, ramLed);
  }
  ramBodyGeo.dispose();
  ramLedGeo.dispose();

  // Horizontal Dual-Slot Graphics Card (GPU)
  const gpuW = L.cavityDepth * 0.66;
  const gpuH = 0.044 * S;
  const gpuD = L.towerD * 0.56;
  const gpuY = L.chamberBotY + 0.072 * S;
  const gpuBody = markNamedPart(makeMesh(
    'pc_gpu_shroud',
    bakeConvexEdgeHighlight(makeRoundedBox(gpuW, gpuH, gpuD, 0.007 * S, 1, 2.5)),
    matTrim
  ));
  gpuBody.position.set(L.moboX + gpuW * 0.5 + 0.004 * S, gpuY, -0.025 * S);
  const gpuStrip = makeMesh('pc_gpu_rgb_bar', makeRoundedBox(0.006 * S, 0.010 * S, gpuD * 0.68, 0.002 * S, 1, 2.4), matRgb, false);
  gpuStrip.position.set(L.moboX + gpuW + 0.006 * S, gpuY + 0.006 * S, -0.025 * S);
  const gpuBracket = makeMesh('pc_gpu_support_post', makeRoundedBox(0.016 * S, gpuY - L.chamberBotY + 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matSteel);
  gpuBracket.position.set(L.moboX + gpuW * 0.82, (gpuY + L.chamberBotY) * 0.5 - 0.014 * S, gpuD * 0.36);
  animGroup.add(gpuBody, gpuStrip, gpuBracket);

  // CPU Cooling Assembly (Structure Knob: Liquid AIO vs Dual-Tower Air Cooler)
  const cpuY = L.chamberMidY + 0.062 * S;
  const cpuZ = -0.055 * S;
  if (hasLiquidCooler) {
    const pumpGeo = makeLatheProfile([
      [0, 0], [L.rPump, 0], [L.rPump, 0.036 * S], [L.rPump * 0.88, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const pumpBlock = markNamedPart(makeMesh('pc_aio_pump_block', pumpGeo, matDark));
    pumpBlock.rotation.z = -Math.PI / 2;
    pumpBlock.position.set(L.moboX + 0.006 * S, cpuY, cpuZ);
    const pumpRing = makeMesh('pc_aio_pump_led', new THREE.TorusGeometry(L.rPump * 0.66, 0.0038 * S, 8, 16), matRgb, false);
    pumpRing.rotation.y = Math.PI / 2;
    pumpRing.position.set(L.moboX + 0.050 * S, cpuY, cpuZ);
    animGroup.add(pumpBlock, pumpRing);
    pumpGeo.dispose();

    const radH = 0.032 * S;
    const radD = L.towerD * 0.54;
    const radiator = markNamedPart(makeMesh(
      'pc_aio_top_radiator',
      bakeConvexEdgeHighlight(makeRoundedBox(L.cavityDepth * 0.68, radH, radD, 0.005 * S, 1, 2.5)),
      matDark
    ));
    radiator.position.set(L.moboX + L.cavityDepth * 0.34 + 0.006 * S, L.chamberTopY - radH * 0.5, -0.015 * S);
    animGroup.add(radiator);

    for (const [hIdx, zOff] of [[1, -0.012 * S], [2, 0.012 * S]]) {
      const hosePts = [
        [L.moboX + 0.032 * S, cpuY + 0.014 * S, cpuZ + zOff],
        [L.moboX + 0.088 * S, cpuY + 0.048 * S, cpuZ + 0.075 * S + zOff],
        [L.moboX + 0.078 * S, L.chamberTopY - radH - 0.025 * S, 0.085 * S + zOff],
        [L.moboX + 0.052 * S, L.chamberTopY - radH * 0.5, 0.095 * S + zOff]
      ];
      const hoseGeo = makeTaperedTube(hosePts, 0.0075 * S, 14, 8);
      const hose = makeMesh(`pc_aio_hose_${hIdx}`, hoseGeo, matDark);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
  } else {
    const coolerW = L.cavityDepth * 0.62;
    const coolerH = 0.118 * S;
    const coolerD = 0.096 * S;
    const finStack = markNamedPart(makeMesh(
      'pc_air_cooler_tower',
      bakeConvexEdgeHighlight(makeRoundedBox(coolerW, coolerH, coolerD, 0.006 * S, 1, 2.5)),
      matSteel
    ));
    finStack.position.set(L.moboX + coolerW * 0.5 + 0.010 * S, cpuY, cpuZ);
    const coolerCap = makeMesh('pc_air_cooler_cap', makeRoundedBox(0.010 * S, coolerH + 0.004 * S, coolerD + 0.004 * S, 0.004 * S, 1, 2.5), matDark);
    coolerCap.position.set(L.moboX + coolerW + 0.012 * S, cpuY, cpuZ);
    const coolerFan = makeMesh('pc_air_cooler_fan', makeRoundedBox(coolerW * 0.88, coolerH * 0.90, 0.022 * S, 0.005 * S, 1, 2.5), matDark);
    coolerFan.position.set(L.moboX + coolerW * 0.5 + 0.010 * S, cpuY, cpuZ + coolerD * 0.5 + 0.010 * S);
    animGroup.add(finStack, coolerCap, coolerFan);

    const tipGeo = makeLatheProfile([[0, 0], [0.0048 * S, 0], [0.0048 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (const [tIdx, ty, tz] of [[1, -0.032, -0.026], [2, 0.032, -0.026], [3, -0.032, 0.026], [4, 0.032, 0.026]]) {
      const tip = makeMesh(`pc_heatpipe_cap_${tIdx}`, tipGeo, matTrim);
      tip.rotation.z = -Math.PI / 2;
      tip.position.set(L.moboX + coolerW + 0.016 * S, cpuY + ty * S, cpuZ + tz * S);
      animGroup.add(tip);
    }
    tipGeo.dispose();
  }

  // 6. Rear Panel (-Z) Full I/O Shield, Exhaust Fan, PCIe Slots & PSU Bay
  const rearZ = -L.towerD * 0.5;
  const ioShield = markNamedPart(makeMesh(
    'pc_rear_io_shield',
    makeRoundedBox(0.056 * S, 0.155 * S, 0.010 * S, 0.003 * S, 1, 2.5),
    matSteel
  ));
  ioShield.position.set(-L.towerW * 0.5 + 0.052 * S, L.chamberMidY + 0.045 * S, rearZ - 0.003 * S);
  animGroup.add(ioShield);

  const matRearIoDecal = makeCanvasDecal('mat_pc_rear_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#11151B';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(18, 18 + i * 32, 34, 18);
      ctx2d.fillStyle = i < 2 ? '#2F6FD6' : '#C93B4B';
      ctx2d.fillRect(22, 22 + i * 32, 26, 6);
      ctx2d.fillStyle = '#11151B';
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(70, 26, 36, 28);
    for (const [cy, col] of [[168, '#3FB950'], [196, '#FF6B9A'], [224, '#2F6FD6']]) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(64, cy, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 128, height: 256, roughness: 0.38, metalness: 0.35, transparent: false });
  mountSurfaceDecal('pc_rear_io_ports', ioShield, matRearIoDecal, [0.048 * S, 0.144 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rearExhaust = markNamedPart(makeMesh(
    'pc_rear_exhaust_grille',
    makeRecessedPanel(0.105 * S, 0.105 * S, 0.012 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
    matDark
  ));
  rearExhaust.position.set(L.towerW * 0.5 - 0.072 * S, L.chamberMidY + 0.065 * S, rearZ - 0.002 * S);
  animGroup.add(rearExhaust);

  const pcieGeo = makeRoundedBox(0.102 * S, 0.011 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const py = L.chamberBotY + 0.022 * S + i * 0.020 * S;
    const slot = makeMesh(`pc_rear_pcie_slot_${i + 1}`, pcieGeo, i === 2 || i === 3 ? matTrim : matSteel);
    slot.position.set(0.022 * S, py, rearZ - 0.003 * S);
    animGroup.add(slot);
  }
  pcieGeo.dispose();

  const psuRearPlate = markNamedPart(makeMesh(
    'pc_rear_psu_bay',
    makeRecessedPanel(L.towerW - 0.064 * S, L.psuH - 0.018 * S, 0.012 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
    matDark
  ));
  psuRearPlate.position.set(0, L.footH + L.psuH * 0.5 + 0.010 * S, rearZ - 0.002 * S);
  const acPlug = makeMesh('pc_rear_ac_socket', makeRoundedBox(0.032 * S, 0.022 * S, 0.010 * S, 0.002 * S, 1, 2.5), matSteel);
  acPlug.position.set(-0.034 * S, L.footH + L.psuH * 0.5 + 0.010 * S, rearZ - 0.006 * S);
  const psuSwitch = makeMesh('pc_rear_psu_switch', makeRoundedBox(0.016 * S, 0.020 * S, 0.010 * S, 0.002 * S, 1, 2.5), matTrim);
  psuSwitch.position.set(0.026 * S, L.footH + L.psuH * 0.5 + 0.010 * S, rearZ - 0.006 * S);
  animGroup.add(psuRearPlate, acPlug, psuSwitch);

  // Right Side (-X) Clean Stamped Panel Detail & Thumbscrews
  const rightAccent = makeMesh('pc_right_vent_strip', makeRecessedPanel(0.010 * S, L.towerH * 0.64, 0.048 * S, 0.008 * S, 0.006 * S, 0.002 * S, { upAxis: '-x' }), matDark);
  rightAccent.position.set(-L.towerW * 0.5 - 0.002 * S, L.bodyCenterY, L.towerD * 0.5 - 0.072 * S);
  animGroup.add(rightAccent);

  const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.012 * S], [0, 0.012 * S]], 8);
  for (const [sIdx, sy] of [[1, L.footH + L.towerH - 0.055 * S], [2, L.footH + 0.055 * S]]) {
    const screw = makeMesh(`pc_rear_thumbscrew_${sIdx}`, screwGeo, matSteel);
    screw.rotation.x = -Math.PI / 2;
    screw.position.set(-L.towerW * 0.5 + 0.012 * S, sy, rearZ - 0.004 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // 7. Articulated Hinged Tempered-Glass Left Side Door (door_l_pivot -> swings outward +Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'side_panel_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.65, 0] });

  // Twin Machined Hinge Knuckles on Rear Edge
  const hingeGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, 0.028 * S], [0, 0.028 * S]], 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`pc_door_hinge_${hIdx}`, hingeGeo, matSteel);
    knuckle.position.set(0, hy - 0.014 * S, 0);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Open Perimeter Frame (4 rails so tempered glass center is genuinely transparent)
  const railW = 0.018 * S;
  const railTop = markNamedPart(makeMesh('pc_door_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(L.doorThick, railW, L.doorLen, 0.003 * S, 1, 2.5)), matTrim));
  railTop.position.set(0.002 * S, L.doorH * 0.5 - railW * 0.5, L.doorLen * 0.5);
  const railBot = makeMesh('pc_door_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.doorThick, railW, L.doorLen, 0.003 * S, 1, 2.5)), matTrim);
  railBot.position.set(0.002 * S, -L.doorH * 0.5 + railW * 0.5, L.doorLen * 0.5);
  const innerRailH = L.doorH - railW * 2;
  const railRear = makeMesh('pc_door_rail_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.doorThick, innerRailH, railW, 0.003 * S, 1, 2.5)), matTrim);
  railRear.position.set(0.002 * S, 0, railW * 0.5);
  const railFront = makeMesh('pc_door_rail_front', bakeConvexEdgeHighlight(makeRoundedBox(L.doorThick, innerRailH, railW, 0.003 * S, 1, 2.5)), matTrim);
  railFront.position.set(0.002 * S, 0, L.doorLen - railW * 0.5);
  doorOffset.add(railTop, railBot, railRear, railFront);

  // Smoked Tempered Glass Pane seated inside perimeter rails
  const glassPane = markNamedPart(makeMesh(
    'pc_door_tempered_glass',
    makeRoundedBox(0.005 * S, innerRailH + 0.004 * S, L.doorLen - railW * 2 + 0.004 * S, 0.0015 * S, 1, 2.6),
    matGlass, false
  ));
  glassPane.position.set(0.002 * S, 0, L.doorLen * 0.5);
  doorOffset.add(glassPane);

  // Magnetic Front Pull Tab on Door
  const pullTab = makeMesh('pc_door_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matSteel);
  pullTab.position.set(0.010 * S, 0, L.doorLen - 0.010 * S);
  doorOffset.add(pullTab);

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.footH + L.towerH + 0.008 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0.02 * S, L.chamberMidY, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_tower_pc_body',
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