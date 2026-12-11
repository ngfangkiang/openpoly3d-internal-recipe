// Asset: electric_kettle | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + lever_pivot)
// Features: Hollow double-walled lathe carafe, 360° power dock, optional digital console & analog thermometer

export const meta = {
  id: 'electric_kettle',
  name: 'Retro Electric Kettle',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'toggleable_state'],
  sceneTags: ['kitchen', 'appliance', 'kettle', 'retro', 'electric', 'countertop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow kettle carafe for tea infusers, water VFX, or steam status',
    top_stack: 'Top apex of closed kettle lid for steam status or small prop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_chrome',
      options: ['mint_chrome', 'matte_obsidian', 'cream_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kettleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.19,
      max: 0.30,
      step: 0.01
    },
    hasTempConsole: {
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
      label: 'Mint Chrome Retro Kettle',
      values: { colorway: 'mint_chrome', accentColor: '', kettleHeight: 0.24, hasTempConsole: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Minimal',
      values: { colorway: 'matte_obsidian', accentColor: '', kettleHeight: 0.19, hasTempConsole: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cream Brass Barista',
      values: { colorway: 'cream_brass', accentColor: '', kettleHeight: 0.30, hasTempConsole: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Boil Night Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', kettleHeight: 0.25, hasTempConsole: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Brass Open Carafe',
      values: { colorway: 'cream_brass', accentColor: '#FF9E2C', kettleHeight: 0.28, hasTempConsole: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_pop_up_toaster',
    'espresso_coffee_machine',
    'ceramic_mug_set',
    'vintage_kitchen_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_chrome', 'matte_obsidian', 'cream_brass'], 'mint_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kettleHeight = clamp(options.kettleHeight, 0.19, 0.30, 0.24);
  const hasTempConsole = options.hasTempConsole !== undefined ? Boolean(options.hasTempConsole) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, kettleHeight, hasTempConsole, openAmount, nightMode, scale: scaleVal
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
    mint_chrome:    { body: '#89C9B8', metal: '#C6D1DC', grip: '#343A42', interior: '#A8B3BE', led: '#00E5FF', water: '#5AC8FA' },
    matte_obsidian: { body: '#2F343D', metal: '#B8C4D0', grip: '#1E2228', interior: '#9AA5B1', led: '#00E5FF', water: '#4DA8DA' },
    cream_brass:    { body: '#F0E6D2', metal: '#D4A24C', grip: '#4A3628', interior: '#B5BCC4', led: '#FF9E2C', water: '#6CC4E8' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_chrome;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.010 * S;
  const dockH = 0.036 * S;
  const rDock = 0.098 * S;
  const dockTopY = footH * 0.5 + dockH;
  const dockSeatY = dockTopY - 0.008 * S;
  const bodyH = kettleHeight * S;
  const rBodyBot = 0.088 * S;
  const rBodyBelly = 0.094 * S;
  const rBodyTop = 0.068 * S;
  const wallThick = 0.009 * S;
  const kettleTopY = dockSeatY + bodyH;
  const lidHingeY = kettleTopY + 0.006 * S;
  const lidHingeZ = -rBodyTop - 0.006 * S;
  const rLid = rBodyTop + 0.005 * S;
  const lidDomeH = 0.028 * S;
  const rThermo = 0.025 * S;
  const wallSlopeRad = Math.atan2(rBodyBelly - rBodyTop, bodyH * 0.72);
  const segLathe = lodSeg(32, 18);

  const L = strictLayout({
    S, footH, dockH, rDock, dockTopY, dockSeatY,
    bodyH, rBodyBot, rBodyBelly, rBodyTop, wallThick,
    kettleTopY, lidHingeY, lidHingeZ, rLid, lidDomeH, rThermo, wallSlopeRad
  });

  const matBody = makeMat('mat_kettle_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
    clearcoat: 0.32, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_kettle_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matInterior = makeMat('mat_kettle_interior', 'metal_hardware', {
    color: pal.interior, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
  });
  const matGrip = makeMat('mat_kettle_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matDark = makeMat('mat_kettle_dark', 'secondary_trim', {
    color: '#1C2026', roughness: 0.84, metalness: 0.04
  });
  const matGlass = makeMat('mat_kettle_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLed = makeMat('mat_kettle_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_kettle_water', 'emissive_core', {
    color: pal.water, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.75 : 0.08,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_kettle_gauge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 26, 34, 0.72)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 4;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'right';
    const marks = [
      { y: h * 0.16, label: 'MAX' },
      { y: h * 0.38, label: '1.5L' },
      { y: h * 0.60, label: '1.0L' },
      { y: h * 0.82, label: '0.5L' }
    ];
    for (const m of marks) {
      ctx2d.beginPath();
      ctx2d.moveTo(12, m.y);
      ctx2d.lineTo(w * 0.42, m.y);
      ctx2d.stroke();
      ctx2d.fillText(m.label, w - 10, m.y + 9, w * 0.50);
    }
  }, { width: 128, height: 256, roughness: 0.28, metalness: 0.12 });

  const matThermoDecal = makeCanvasDecal('mat_kettle_thermo_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 18, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 7 ? '#D93B3B' : '#2B313A';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * (rad - 34), cy + Math.sin(ang) * (rad - 34));
      ctx2d.lineTo(cx + Math.cos(ang) * (rad - 12), cy + Math.sin(ang) * (rad - 12));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B313A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('°C', cx, cy + rad * 0.56, rad * 0.7);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.45) * (rad - 30), cy + Math.sin(-0.45) * (rad - 30));
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  const matOledDecal = makeCanvasDecal('mat_kettle_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3A4A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('100°C', w * 0.5, h * 0.58, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BOIL · KEEP WARM', w * 0.5, h * 0.86, w - 24);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#8CEEFF', dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecPlate = makeCanvasDecal('mat_kettle_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1.7L · 2200W', w * 0.5, h * 0.46, w - 20);
    ctx2d.fillStyle = '#9AA5B1';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('MODEL EK-90', w * 0.5, h * 0.78, w - 20);
  }, { width: 192, height: 80, transparent: false, roughness: 0.36, metalness: 0.42 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_chrome;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kettle_body) matByName.mat_kettle_body.color.set(p.body);
    if (matByName.mat_kettle_metal) matByName.mat_kettle_metal.color.set(p.metal);
    if (matByName.mat_kettle_interior) matByName.mat_kettle_interior.color.set(p.interior);
    if (matByName.mat_kettle_grip) matByName.mat_kettle_grip.color.set(p.grip);
    if (matByName.mat_kettle_led) {
      matByName.mat_kettle_led.color.set(lHex);
      setDayEmissive(matByName.mat_kettle_led, lHex, 0.22);
      setNightEmissive(matByName.mat_kettle_led, lHex, 1.45);
    }
    if (matByName.mat_kettle_water) {
      matByName.mat_kettle_water.color.set(p.water);
      setDayEmissive(matByName.mat_kettle_water, p.water, 0.08);
      setNightEmissive(matByName.mat_kettle_water, lHex, 0.75);
    }
    if (matByName.mat_kettle_oled_decal) {
      setDayEmissive(matByName.mat_kettle_oled_decal, '#8CEEFF', 0.24);
      setNightEmissive(matByName.mat_kettle_oled_decal, lHex, 1.15);
    }
  });

  // 1. 360-Degree Power Dock Base & Non-Slip Feet
  const dockGeo = makeLatheProfile([
    [0, L.footH * 0.5],
    [L.rDock * 0.94, L.footH * 0.5],
    [L.rDock, L.footH * 0.5 + 0.008 * S],
    [L.rDock * 0.98, L.dockTopY - 0.005 * S],
    [L.rDock * 0.93, L.dockTopY],
    [L.rBodyBot + 0.004 * S, L.dockTopY],
    [L.rBodyBot + 0.002 * S, L.dockSeatY],
    [0, L.dockSeatY]
  ], segLathe);
  const dockMesh = markNamedPart(makeMesh('kettle_power_dock', dockGeo, matGrip));
  animGroup.add(dockMesh);
  dockGeo.dispose();

  const dockTrimGeo = makeLatheProfile([
    [L.rDock * 0.95, L.dockTopY - 0.011 * S],
    [L.rDock + 0.003 * S, L.dockTopY - 0.011 * S],
    [L.rDock + 0.003 * S, L.dockTopY - 0.003 * S],
    [L.rDock * 0.94, L.dockTopY - 0.003 * S]
  ], segLathe);
  const dockTrim = makeMesh('kettle_dock_trim_ring', dockTrimGeo, matMetal);
  animGroup.add(dockTrim);
  dockTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.016 * S, L.footH * 0.5],
    [0.014 * S, L.footH],
    [0, L.footH]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`kettle_dock_foot_${i + 1}`, footGeo, matDark);
    foot.position.set(Math.cos(ang) * L.rDock * 0.74, 0, Math.sin(ang) * L.rDock * 0.74);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Rear cord strain-relief grommet & coiled power cable stub
  const grommetGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  const grommet = makeMesh('kettle_cord_grommet', grommetGeo, matDark);
  grommet.position.set(0, L.footH * 0.5 + 0.014 * S, -L.rDock - 0.006 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH * 0.5 + 0.014 * S, -L.rDock - 0.012 * S],
    [0.018 * S, L.footH * 0.5 + 0.011 * S, -L.rDock - 0.036 * S],
    [0.044 * S, L.footH * 0.5 + 0.008 * S, -L.rDock - 0.028 * S],
    [0.056 * S, L.footH * 0.5 + 0.007 * S, -L.rDock - 0.006 * S]
  ], 0.005 * S, 14, 8, { capEnds: true });
  const cordMesh = makeMesh('kettle_power_cord_stub', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Rear spec plate on lower carafe skirt
  const specHolderGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const specHolder = makeMesh('kettle_rear_spec_plate', specHolderGeo, matMetal);
  specHolder.position.set(0, L.dockSeatY + 0.026 * S, -L.rBodyBot - 0.002 * S);
  animGroup.add(specHolder);
  specHolderGeo.dispose();
  mountSurfaceDecal('kettle_spec_decal', specHolder, matSpecPlate, [0.048 * S, 0.020 * S], {
    face: '-z', surfaceOffset: 0.002 * S, parent: animGroup
  });

  // 2. Hollow Double-Walled Retro Kettle Carafe (Watertight Lathe)
  const y0 = L.dockSeatY;
  const yFloor = y0 + 0.016 * S;
  const carafeGeo = makeLatheProfile([
    [0, y0],
    [L.rBodyBot * 0.96, y0],
    [L.rBodyBot, y0 + 0.014 * S],
    [L.rBodyBelly, y0 + L.bodyH * 0.24],
    [L.rBodyBelly * 0.96, y0 + L.bodyH * 0.48],
    [L.rBodyTop + (L.rBodyBelly - L.rBodyTop) * 0.36, y0 + L.bodyH * 0.74],
    [L.rBodyTop, L.kettleTopY - 0.010 * S],
    [L.rBodyTop + 0.002 * S, L.kettleTopY],
    [L.rBodyTop - L.wallThick * 0.5, L.kettleTopY + 0.002 * S],
    [L.rBodyTop - L.wallThick, L.kettleTopY - 0.006 * S],
    [L.rBodyBelly - L.wallThick, y0 + L.bodyH * 0.24],
    [L.rBodyBot - L.wallThick, yFloor + 0.008 * S],
    [L.rBodyBot - L.wallThick - 0.008 * S, yFloor],
    [0, yFloor]
  ], segLathe);
  const carafeMesh = markNamedPart(makeMesh('kettle_carafe_body', carafeGeo, matBody));
  animGroup.add(carafeMesh);
  carafeGeo.dispose();

  // Brushed chrome lower skirt band & upper neck collar
  const skirtGeo = makeLatheProfile([
    [L.rBodyBot - 0.002 * S, y0 + 0.006 * S],
    [L.rBodyBot + 0.003 * S, y0 + 0.008 * S],
    [L.rBodyBelly * 0.985 + 0.002 * S, y0 + 0.032 * S],
    [L.rBodyBelly * 0.975, y0 + 0.035 * S]
  ], segLathe);
  const skirtMesh = makeMesh('kettle_lower_chrome_skirt', skirtGeo, matMetal);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rBodyTop - L.wallThick + 0.001 * S, L.kettleTopY - 0.015 * S],
    [L.rBodyTop + 0.004 * S, L.kettleTopY - 0.014 * S],
    [L.rBodyTop + 0.005 * S, L.kettleTopY + 0.002 * S],
    [L.rBodyTop - L.wallThick + 0.001 * S, L.kettleTopY + 0.002 * S]
  ], segLathe);
  const collarMesh = markNamedPart(makeMesh('kettle_top_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Interior concealed heating disc & inner water surface
  const heatDiscGeo = makeLatheProfile([
    [0, yFloor + 0.001 * S],
    [L.rBodyBot - L.wallThick - 0.010 * S, yFloor + 0.001 * S],
    [L.rBodyBot - L.wallThick - 0.012 * S, yFloor + 0.008 * S],
    [0, yFloor + 0.008 * S]
  ], 18);
  const heatDisc = makeMesh('kettle_heating_disc', heatDiscGeo, matInterior);
  animGroup.add(heatDisc);
  heatDiscGeo.dispose();

  const waterSurfaceY = y0 + L.bodyH * 0.62;
  const rWaterSurf = L.rBodyTop + (L.rBodyBelly - L.rBodyTop) * 0.44 - L.wallThick - 0.002 * S;
  const waterDiscGeo = makeLatheProfile([
    [0, waterSurfaceY - 0.004 * S],
    [rWaterSurf, waterSurfaceY - 0.004 * S],
    [rWaterSurf, waterSurfaceY],
    [0, waterSurfaceY]
  ], 20);
  const waterDisc = makeMesh('kettle_inner_water', waterDiscGeo, matWater, false);
  animGroup.add(waterDisc);
  waterDiscGeo.dispose();

  // 3. Sculpted Pouring Spout (+Z Front)
  const spoutProfile = [
    [0, 0.024 * S],
    [0.015 * S, 0.014 * S],
    [0.019 * S, -0.006 * S],
    [0.011 * S, -0.022 * S],
    [0, -0.026 * S],
    [-0.011 * S, -0.022 * S],
    [-0.019 * S, -0.006 * S],
    [-0.015 * S, 0.014 * S]
  ];
  const spoutGeo = makeLoftSurface([
    [0, L.kettleTopY - 0.044 * S, L.rBodyTop * 0.72],
    [0, L.kettleTopY - 0.026 * S, L.rBodyTop + 0.018 * S],
    [0, L.kettleTopY - 0.006 * S, L.rBodyTop + 0.042 * S],
    [0, L.kettleTopY + 0.006 * S, L.rBodyTop + 0.054 * S]
  ], [
    { t: 0.0, profile: spoutProfile, scaleX: 1.25, scaleY: 1.15 },
    { t: 0.45, profile: spoutProfile, scaleX: 0.96, scaleY: 0.92 },
    { t: 0.82, profile: spoutProfile, scaleX: 0.72, scaleY: 0.74 },
    { t: 1.0, profile: spoutProfile, scaleX: 0.56, scaleY: 0.62 }
  ], { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
  const spoutMesh = markNamedPart(makeMesh('kettle_pouring_spout', spoutGeo, matMetal));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutThroatGeo = makeRoundedBox(0.015 * S, 0.020 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const spoutThroat = makeMesh('kettle_spout_throat', spoutThroatGeo, matDark, false);
  spoutThroat.position.set(0, L.kettleTopY + 0.002 * S, L.rBodyTop + 0.051 * S);
  spoutThroat.rotation.x = -0.45;
  animGroup.add(spoutThroat);
  spoutThroatGeo.dispose();

  // 4. Ergonomic D-Loop Insulated Handle & Lid Release Button (-Z Rear)
  const handleGeo = makeTaperedTube([
    [0, L.kettleTopY - 0.022 * S, -L.rBodyTop + 0.010 * S],
    [0, L.kettleTopY - 0.018 * S, -L.rBodyBelly - 0.046 * S],
    [0, L.kettleTopY - 0.048 * S, -L.rBodyBelly - 0.064 * S],
    [0, y0 + L.bodyH * 0.42, -L.rBodyBelly - 0.062 * S],
    [0, y0 + 0.056 * S, -L.rBodyBelly - 0.052 * S],
    [0, y0 + 0.046 * S, -L.rBodyBelly + 0.010 * S]
  ], [0.014 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], 20, 10, {
    profile: 'd_trim', aspect: 0.82, normalHint: [0, 0, -1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('kettle_handle', handleGeo, matGrip));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const mountCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const upperMount = makeMesh('kettle_handle_mount_top', mountCapGeo, matMetal);
  upperMount.position.set(0, L.kettleTopY - 0.020 * S, -L.rBodyTop - 0.006 * S);
  animGroup.add(upperMount);

  const lowerMount = makeMesh('kettle_handle_mount_bot', mountCapGeo, matMetal);
  lowerMount.position.set(0, y0 + 0.046 * S, -L.rBodyBelly - 0.006 * S);
  animGroup.add(lowerMount);
  mountCapGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const hingeKnuckle = makeMesh('kettle_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const releaseBtn = makeMesh('kettle_lid_release_btn', releaseBtnGeo, matMetal);
  releaseBtn.position.set(0, L.kettleTopY - 0.004 * S, -L.rBodyBelly - 0.026 * S);
  releaseBtn.rotation.x = 0.22;
  animGroup.add(releaseBtn);
  releaseBtnGeo.dispose();

  // 5. Articulated Boil Power Switch Lever (lever_pivot at lower rear handle)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, y0 + 0.030 * S, -L.rBodyBelly - 0.018 * S], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [nightMode ? 0.34 : -0.16, 0, 0]
  });
  const switchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.4));
  const switchBody = makeMesh('kettle_power_lever', switchBodyGeo, matMetal);
  switchBody.position.set(0, 0, -0.014 * S);
  leverOffset.add(switchBody);
  switchBodyGeo.dispose();

  const switchLedGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.2);
  const switchLed = makeMesh('kettle_power_lever_led', switchLedGeo, matLed, false);
  switchLed.position.set(0, 0.005 * S, -0.022 * S);
  leverOffset.add(switchLed);
  switchLedGeo.dispose();

  // 6. Side Water-Level Sight Glass Window (+X Flank)
  const winGroup = makeGroup('kettle_sight_glass_group');
  const winMidY = y0 + L.bodyH * 0.54;
  const winMidR = L.rBodyTop + (L.rBodyBelly - L.rBodyTop) * 0.50;
  winGroup.position.set(winMidR - 0.002 * S, winMidY, 0);
  winGroup.rotation.z = L.wallSlopeRad;
  animGroup.add(winGroup);

  const winH = L.bodyH * 0.54;
  const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, winH, 0.036 * S, 0.005 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' }));
  const winFrame = markNamedPart(makeMesh('kettle_window_frame', winFrameGeo, matMetal));
  winGroup.add(winFrame);
  winFrameGeo.dispose();

  const waterBarGeo = makeRoundedBox(0.006 * S, winH * 0.72, 0.020 * S, 0.002 * S, 1, 2.2);
  const waterBar = makeMesh('kettle_water_level_bar', waterBarGeo, matWater, false);
  waterBar.position.set(0.002 * S, -winH * 0.08, 0);
  winGroup.add(waterBar);
  waterBarGeo.dispose();

  const gaugeBackingGeo = makeRoundedBox(0.003 * S, winH * 0.84, 0.024 * S, 0.001 * S, 1, 2.0);
  const gaugeBacking = makeMesh('kettle_gauge_backing', gaugeBackingGeo, matDark, false);
  gaugeBacking.position.set(0.005 * S, 0, 0);
  winGroup.add(gaugeBacking);
  gaugeBackingGeo.dispose();

  mountSurfaceDecal('kettle_water_scale_decal', gaugeBacking, matGaugeDecal, [0.022 * S, winH * 0.80], {
    face: '+x', surfaceOffset: 0.002 * S, parent: winGroup
  });

  const winGlassGeo = makeRoundedBox(0.004 * S, winH * 0.86, 0.026 * S, 0.0015 * S, 1, 2.2);
  const winGlass = makeMesh('kettle_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(0.008 * S, 0, 0);
  winGroup.add(winGlass);
  winGlassGeo.dispose();

  // 7. Optional Temperature Console & Analog Thermometer Dial (Structure Knob)
  if (hasTempConsole) {
    // Analog Thermometer Dial on front-left shoulder (+38° azimuth, facing hero 3/4 camera)
    const thermoAz = 0.66;
    const thermoY = y0 + L.bodyH * 0.56;
    const thermoR = L.rBodyTop + (L.rBodyBelly - L.rBodyTop) * 0.48;
    const thermoGroup = makeGroup('kettle_thermometer_group');
    thermoGroup.position.set(Math.sin(thermoAz) * (thermoR - 0.002 * S), thermoY, Math.cos(thermoAz) * (thermoR - 0.002 * S));
    thermoGroup.rotation.y = thermoAz;
    thermoGroup.rotation.x = -L.wallSlopeRad;
    animGroup.add(thermoGroup);

    const bezelGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rThermo, -0.008 * S],
      [L.rThermo + 0.003 * S, 0.004 * S],
      [L.rThermo, 0.012 * S],
      [L.rThermo * 0.84, 0.012 * S],
      [L.rThermo * 0.82, 0.006 * S],
      [0, 0.006 * S]
    ], 24);
    bezelGeo.rotateX(Math.PI * 0.5);
    const thermoBezel = markNamedPart(makeMesh('kettle_thermo_bezel', bezelGeo, matMetal));
    thermoGroup.add(thermoBezel);
    bezelGeo.dispose();

    const dialDiscGeo = makeLatheProfile([
      [0, 0.005 * S],
      [L.rThermo * 0.80, 0.005 * S],
      [L.rThermo * 0.80, 0.008 * S],
      [0, 0.008 * S]
    ], 20);
    dialDiscGeo.rotateX(Math.PI * 0.5);
    const dialDisc = makeMesh('kettle_thermo_dial_disc', dialDiscGeo, matDark, false);
    thermoGroup.add(dialDisc);
    dialDiscGeo.dispose();

    const dialDiam = L.rThermo * 0.80 * 2 * 0.90;
    mountSurfaceDecal('kettle_thermo_face', dialDisc, matThermoDecal, [dialDiam, dialDiam], {
      face: '+z', shape: 'circle', surfaceOffset: 0.002 * S, parent: thermoGroup
    });

    const thermoCrystalGeo = makeLatheProfile([
      [0, 0.011 * S],
      [L.rThermo * 0.82, 0.011 * S],
      [L.rThermo * 0.82, 0.0135 * S],
      [0, 0.0155 * S]
    ], 20);
    thermoCrystalGeo.rotateX(Math.PI * 0.5);
    const thermoCrystal = makeMesh('kettle_thermo_crystal', thermoCrystalGeo, matGlass, false);
    thermoGroup.add(thermoCrystal);
    thermoCrystalGeo.dispose();

    // Front Digital Temperature Control Console on 360° Power Dock (+Z)
    const consoleGroup = makeGroup('kettle_dock_console_group');
    consoleGroup.position.set(0, L.footH * 0.5 + L.dockH * 0.52, L.rDock + 0.014 * S);
    animGroup.add(consoleGroup);

    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.dockH * 0.88, 0.052 * S, 0.008 * S, 1, 2.4));
    const consoleMesh = markNamedPart(makeMesh('kettle_dock_console', consoleGeo, matGrip));
    consoleGroup.add(consoleMesh);
    consoleGeo.dispose();

    const screenBezelGeo = makeRoundedBox(0.064 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const screenBezel = makeMesh('kettle_dock_oled_screen', screenBezelGeo, matDark, false);
    screenBezel.position.set(0, 0.014 * S, 0.004 * S);
    screenBezel.rotation.x = -1.22;
    consoleGroup.add(screenBezel);
    screenBezelGeo.dispose();

    mountSurfaceDecal('kettle_dock_oled_decal', screenBezel, matOledDecal, [0.056 * S, 0.018 * S], {
      face: '+z', surfaceOffset: 0.002 * S, parent: consoleGroup
    });

    const btnGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.006 * S, 0.005 * S], [0, 0.006 * S]
    ], 12);
    for (const [idx, bx] of [[-1, -0.022 * S], [0, 0], [1, 0.022 * S]]) {
      const btn = makeMesh(`kettle_dock_btn_${idx + 2}`, btnGeo, matMetal);
      btn.position.set(bx, L.dockH * 0.42, 0.016 * S);
      consoleGroup.add(btn);
    }
    btnGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.054 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.0);
    const ledStrip = makeMesh('kettle_dock_led_strip', ledStripGeo, matLed, false);
    ledStrip.position.set(0, -0.002 * S, 0.025 * S);
    consoleGroup.add(ledStrip);
    ledStripGeo.dispose();
  } else {
    // Minimalist front LED indicator jewel on dock rim
    const minLedGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.0);
    const minLed = makeMesh('kettle_dock_led_minimal', minLedGeo, matLed, false);
    minLed.position.set(0, L.footH * 0.5 + L.dockH * 0.50, L.rDock - 0.001 * S);
    animGroup.add(minLed);
    minLedGeo.dispose();
  }

  // 8. Hinged Domed Retro Lid (lid_pivot at upper rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.42, 0, 0]
  });

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rLid - 0.008 * S, -0.006 * S],
    [L.rLid, -0.002 * S],
    [L.rLid, 0.006 * S],
    [L.rLid * 0.88, 0.016 * S],
    [L.rLid * 0.58, L.lidDomeH * 0.88],
    [L.rLid * 0.24, L.lidDomeH],
    [0, L.lidDomeH]
  ], segLathe);
  const lidDome = markNamedPart(makeMesh('kettle_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = makeLatheProfile([
    [L.rLid - 0.002 * S, -0.003 * S],
    [L.rLid + 0.003 * S, -0.002 * S],
    [L.rLid + 0.003 * S, 0.007 * S],
    [L.rLid - 0.002 * S, 0.008 * S]
  ], segLathe);
  const lidRim = makeMesh('kettle_lid_chrome_rim', lidRimGeo, matMetal);
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4));
  const hingeArm = makeMesh('kettle_lid_hinge_arm', hingeArmGeo, matMetal);
  hingeArm.position.set(0, 0.002 * S, 0.012 * S);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.004 * S],
    [0.010 * S, L.lidDomeH - 0.004 * S],
    [0.009 * S, L.lidDomeH + 0.010 * S],
    [0.019 * S, L.lidDomeH + 0.015 * S],
    [0.020 * S, L.lidDomeH + 0.024 * S],
    [0.014 * S, L.lidDomeH + 0.028 * S],
    [0, L.lidDomeH + 0.028 * S]
  ], 20);
  const lidKnob = markNamedPart(makeMesh('kettle_lid_knob', knobGeo, matGrip));
  lidKnob.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, L.lidDomeH + 0.026 * S],
    [0.013 * S, L.lidDomeH + 0.026 * S],
    [0.011 * S, L.lidDomeH + 0.030 * S],
    [0, L.lidDomeH + 0.030 * S]
  ], 18);
  const knobCap = makeMesh('kettle_lid_knob_cap', knobCapGeo, matMetal);
  knobCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  const ventGeo = makeRoundedBox(0.005 * S, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.0);
  for (const [vi, vx] of [[1, -0.014 * S], [2, 0], [3, 0.014 * S]]) {
    const vent = makeMesh(`kettle_lid_vent_${vi}`, ventGeo, matDark, false);
    vent.position.set(vx, L.lidDomeH * 0.72, lidCenterZ + L.rLid * 0.56);
    vent.rotation.x = 0.42;
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  // 9. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, y0 + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.030 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_kettle_body',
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