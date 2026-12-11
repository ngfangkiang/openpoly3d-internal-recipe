// Asset: cordless_vacuum_cleaner | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cordless_vacuum_cleaner',
  name: 'Cordless Cyclone Vacuum Cleaner',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['vacuum', 'appliance', 'home', 'ecommerce', 'product', 'cyclone', 'cordless'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top HEPA display cap for floating product spec callouts or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_cobalt',
      options: ['titanium_cobalt', 'copper_obsidian', 'crimson_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wandHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccessoryKit: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Titanium Cobalt Pro Dock',
      values: { colorway: 'titanium_cobalt', accentColor: '', wandHeight: 0.62, hasChargingDock: true, hasAccessoryKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Stick',
      values: { colorway: 'crimson_silver', accentColor: '', wandHeight: 0.46, hasChargingDock: false, hasAccessoryKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Complete Kit',
      values: { colorway: 'copper_obsidian', accentColor: '', wandHeight: 0.78, hasChargingDock: true, hasAccessoryKit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Laser Detect Dock',
      values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', wandHeight: 0.66, hasChargingDock: true, hasAccessoryKit: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Copper Handheld Tool Kit',
      values: { colorway: 'copper_obsidian', accentColor: '#FF9E2C', wandHeight: 0.54, hasChargingDock: false, hasAccessoryKit: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'robot_vacuum_dock',
    'smart_air_purifier',
    'handheld_steam_iron',
    'cordless_espresso_maker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_cobalt', 'copper_obsidian', 'crimson_silver'], 'titanium_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wandHeight = clamp(options.wandHeight, 0.46, 0.78, 0.62);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wandHeight, hasChargingDock, hasAccessoryKit, nightMode, scale: S
  });

  const PALETTES = {
    titanium_cobalt: { body: '#DCE4EC', wand: '#2F6FD6', trim: '#252A34', filter: '#525964', glow: '#00E5FF' },
    copper_obsidian: { body: '#3A414A', wand: '#C97A4A', trim: '#1F232A', filter: '#6E4726', glow: '#FF9E2C' },
    crimson_silver:  { body: '#C93B4B', wand: '#B8C4D0', trim: '#2B303A', filter: '#49505C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const dockH = hasChargingDock ? 0.052 * S : 0;
  const dockW = 0.44 * S;
  const dockD = 0.46 * S;
  const baseFloorY = hasChargingDock ? dockH - 0.004 * S : 0;
  const headW = 0.30 * S;
  const headH = 0.072 * S;
  const headD = 0.16 * S;
  const headZ = 0.025 * S;
  const rWheel = 0.028 * S;
  const rWand = 0.021 * S;
  const wandZ = -0.015 * S;
  const wandBotY = baseFloorY + headH * 0.68;
  const wandLen = wandHeight * S;
  const wandTopY = wandBotY + wandLen;
  const binBotY = wandTopY - 0.014 * S;
  const binH = 0.20 * S;
  const rBin = 0.068 * S;
  const binCenterY = binBotY + binH * 0.5;
  const cycloneBaseY = binBotY + binH;
  const cycloneH = 0.092 * S;
  const filterBaseY = cycloneBaseY + cycloneH;
  const filterH = 0.078 * S;
  const topCapY = filterBaseY + filterH;
  const mastZ = -0.195 * S;

  const L = strictLayout({
    S, dockH, dockW, dockD, baseFloorY, headW, headH, headD, headZ,
    rWheel, rWand, wandZ, wandBotY, wandLen, wandTopY,
    binBotY, binH, rBin, binCenterY, cycloneBaseY, cycloneH, filterBaseY, filterH, topCapY, mastZ
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.26, metalness: 0.42, hdrMetalness: 0.78, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matWand = makeMat('mat_vac_wand', 'metal_hardware', {
    color: pal.wand, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matFilter = makeMat('mat_vac_filter', 'cloth_accent', {
    color: pal.filter, roughness: 0.74, metalness: 0.05, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_wand) matByName.mat_vac_wand.color.set(p.wand);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_filter) matByName.mat_vac_filter.color.set(p.filter);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vac_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_vac_glow, gHex, 1.45);
    }
    if (matByName.mat_vac_oled) {
      setDayEmissive(matByName.mat_vac_oled, gHex, 0.28);
      setNightEmissive(matByName.mat_vac_oled, gHex, 1.20);
    }
    if (matByName.mat_vac_dock_plaque) {
      setDayEmissive(matByName.mat_vac_dock_plaque, gHex, 0.24);
      setNightEmissive(matByName.mat_vac_dock_plaque, gHex, 1.15);
    }
  });

  // 1. Motorized Floor Cleaner Head
  const headMainGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.020 * S, 3, roleProfile.smoothness);
  const headMesh = markNamedPart(makeMesh('vac_floor_head', headMainGeo, matBody));
  headMesh.position.set(0, L.baseFloorY + L.headH * 0.5 + 0.004 * S, L.headZ);
  animGroup.add(headMesh);
  headMainGeo.dispose();

  const headBumperGeo = makeRoundedBox(L.headW + 0.012 * S, 0.022 * S, 0.028 * S, 0.008 * S, 2, 2.5);
  const headBumper = makeMesh('vac_head_bumper', headBumperGeo, matTrim);
  headBumper.position.set(0, L.baseFloorY + 0.022 * S, L.headZ + L.headD * 0.5 - 0.002 * S);
  animGroup.add(headBumper);
  headBumperGeo.dispose();

  const laserBarGeo = makeRoundedBox(L.headW * 0.62, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const laserBar = markNamedPart(makeMesh('vac_laser_bar', laserBarGeo, matGlow, false));
  laserBar.position.set(0, L.baseFloorY + 0.044 * S, L.headZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(laserBar);
  laserBarGeo.dispose();

  const rollerWindowGeo = makeRoundedBox(L.headW * 0.80, 0.026 * S, L.headD * 0.44, 0.010 * S, 2, 2.5);
  const rollerWindow = makeMesh('vac_roller_window', rollerWindowGeo, matGlass, false);
  rollerWindow.position.set(0, L.baseFloorY + L.headH - 0.004 * S, L.headZ + 0.024 * S);
  animGroup.add(rollerWindow);
  rollerWindowGeo.dispose();

  const brushPivot = markNamedPart(mountPivotAtLocal('brush_pivot', animGroup, [0, L.baseFloorY + 0.026 * S, L.headZ + 0.024 * S], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['x'], idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rollerCoreGeo = makeLatheProfile([
    [0, -L.headW * 0.37], [0.018 * S, -L.headW * 0.37], [0.020 * S, -L.headW * 0.34],
    [0.020 * S, L.headW * 0.34], [0.018 * S, L.headW * 0.37], [0, L.headW * 0.37]
  ], lodSeg(14, 10));
  const rollerCore = makeMesh('vac_roller_core', rollerCoreGeo, matTrim);
  rollerCore.rotation.z = Math.PI * 0.5;
  brushPivot.add(rollerCore);
  rollerCoreGeo.dispose();

  const bristleRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0045 * S, 6, lodSeg(14, 10));
  for (const [bIdx, bx] of [-0.072, 0, 0.072].entries()) {
    const bRing = makeMesh(`vac_roller_bristle_${bIdx + 1}`, bristleRingGeo, matWand);
    bRing.rotation.y = Math.PI * 0.5;
    bRing.position.set(bx * S, 0, 0);
    brushPivot.add(bRing);
  }
  bristleRingGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rWheel * 0.86, -0.012 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.86, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(16, 10));
  const hubGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.45, -0.015 * S], [L.rWheel * 0.45, 0.015 * S], [0, 0.015 * S]
  ], lodSeg(12, 8));
  const wheelY = L.baseFloorY + L.rWheel + 0.002 * S;
  const wheelZ = L.headZ - L.headD * 0.5 - 0.006 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wheel = makeMesh(`vac_head_wheel_${sideTag}`, wheelGeo, matTrim);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(sx * (L.headW * 0.38), wheelY, wheelZ);
    const hub = makeMesh(`vac_head_hub_${sideTag}`, hubGeo, matWand);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sx * (L.headW * 0.38), wheelY, wheelZ);
    animGroup.add(wheel, hub);
  }
  wheelGeo.dispose(); hubGeo.dispose();
  makeStrutBetween('vac_head_axle', [-L.headW * 0.38, wheelY, wheelZ], [L.headW * 0.38, wheelY, wheelZ], 0.011 * S, matTrim, {
    embed: 0.008 * S, radialSeg: 8, parent: animGroup
  });

  const swivelBallGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.022 * S], [0.034 * S, 0.052 * S], [0.026 * S, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(16, 10));
  const swivelNeck = markNamedPart(makeMesh('vac_swivel_neck', swivelBallGeo, matTrim));
  swivelNeck.position.set(0, L.baseFloorY + L.headH * 0.45, L.wandZ);
  animGroup.add(swivelNeck);
  swivelBallGeo.dispose();

  // 2. Anodized Extension Wand
  const wandGeo = makeLatheProfile([
    [0, 0], [L.rWand * 1.24, 0], [L.rWand * 1.24, 0.036 * S], [L.rWand, 0.044 * S],
    [L.rWand, L.wandLen - 0.044 * S], [L.rWand * 1.28, L.wandLen - 0.036 * S],
    [L.rWand * 1.28, L.wandLen], [0, L.wandLen]
  ], lodSeg(18, 12));
  const wandMesh = markNamedPart(makeMesh('vac_extension_wand', wandGeo, matWand));
  wandMesh.position.set(0, L.wandBotY, L.wandZ);
  animGroup.add(wandMesh);
  wandGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const botLatch = makeMesh('vac_wand_latch_bot', latchGeo, matGlow, false);
  botLatch.position.set(0, L.wandBotY + 0.022 * S, L.wandZ + L.rWand * 1.22);
  const topLatch = makeMesh('vac_wand_latch_top', latchGeo, matGlow, false);
  topLatch.position.set(0, L.wandTopY - 0.022 * S, L.wandZ + L.rWand * 1.24);
  animGroup.add(botLatch, topLatch);
  latchGeo.dispose();

  const spineRibGeo = makeRoundedBox(0.014 * S, L.wandLen * 0.86, 0.016 * S, 0.004 * S, 1, 2.4);
  const spineRib = makeMesh('vac_wand_power_rib', spineRibGeo, matTrim);
  spineRib.position.set(0, L.wandBotY + L.wandLen * 0.5, L.wandZ - L.rWand - 0.002 * S);
  animGroup.add(spineRib);
  spineRibGeo.dispose();

  // 3. Cyclone Dustbin & Motor Powerhead
  const binCapBotGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rBin * 0.96, -0.016 * S], [L.rBin * 1.04, -0.004 * S],
    [L.rBin * 1.04, 0.016 * S], [L.rBin * 0.94, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(22, 14));
  const binCapBot = markNamedPart(makeMesh('vac_dustbin_base_cap', binCapBotGeo, matTrim));
  binCapBot.position.set(0, L.binBotY, L.wandZ);
  animGroup.add(binCapBot);
  binCapBotGeo.dispose();

  const emptySliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4));
  const emptySlider = makeMesh('vac_bin_release_slider', emptySliderGeo, matGlow, false);
  emptySlider.position.set(0, L.binBotY + 0.022 * S, L.wandZ + L.rBin + 0.004 * S);
  animGroup.add(emptySlider);
  emptySliderGeo.dispose();

  const binGlassGeo = makeLatheProfile([
    [0, 0], [L.rBin, 0], [L.rBin, L.binH], [0, L.binH]
  ], lodSeg(24, 16));
  const binGlass = markNamedPart(makeMesh('vac_dustbin_glass', binGlassGeo, matGlass, false));
  binGlass.position.set(0, L.binBotY + 0.006 * S, L.wandZ);
  animGroup.add(binGlass);
  binGlassGeo.dispose();

  const shroudGeo = makeLatheProfile([
    [0, 0], [L.rBin * 0.56, 0], [L.rBin * 0.62, L.binH * 0.25],
    [L.rBin * 0.58, L.binH * 0.78], [L.rBin * 0.66, L.binH * 0.92], [0, L.binH * 0.92]
  ], lodSeg(18, 12));
  const shroudMesh = makeMesh('vac_inner_shroud', shroudGeo, matFilter);
  shroudMesh.position.set(0, L.binBotY + 0.014 * S, L.wandZ);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.binCenterY, L.wandZ], {
    role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreRingGeo = new THREE.TorusGeometry(L.rBin * 0.68, 0.0055 * S, 8, lodSeg(20, 12));
  const coreRing = makeMesh('vac_cyclone_glow_ring', coreRingGeo, matGlow, false);
  coreRing.rotation.x = Math.PI * 0.5;
  coreRing.position.set(0, 0.025 * S, 0);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const vaneGeo = makeRoundedBox(0.008 * S, L.binH * 0.56, 0.022 * S, 0.003 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const ang = (vi / 3) * Math.PI * 2;
    const vane = makeMesh(`vac_cyclone_vane_${vi + 1}`, vaneGeo, matWand);
    vane.position.set(Math.sin(ang) * L.rBin * 0.66, -0.010 * S, Math.cos(ang) * L.rBin * 0.66);
    vane.rotation.set(0, ang, 0.26);
    corePivot.add(vane);
  }
  vaneGeo.dispose();

  // Multi-Cyclone Upper Crown (8 Radial Cones + Central Motor Hub)
  const motorCoreGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rBin * 1.06, -0.010 * S], [L.rBin * 1.06, 0.016 * S],
    [L.rBin * 0.86, 0.026 * S], [L.rBin * 0.82, L.cycloneH], [0, L.cycloneH]
  ], lodSeg(22, 14));
  const motorCore = markNamedPart(makeMesh('vac_motor_housing', motorCoreGeo, matBody));
  motorCore.position.set(0, L.cycloneBaseY, L.wandZ);
  animGroup.add(motorCore);
  motorCoreGeo.dispose();

  const rCyclone = 0.017 * S;
  const coneGeo = makeLatheProfile([
    [0, 0], [rCyclone * 0.58, 0], [rCyclone, L.cycloneH * 0.78], [rCyclone * 0.88, L.cycloneH * 0.94], [0, L.cycloneH * 0.94]
  ], lodSeg(10, 8));
  for (let ci = 0; ci < 8; ci++) {
    const ang = (ci / 8) * Math.PI * 2;
    const cone = makeMesh(`vac_mini_cyclone_${ci + 1}`, coneGeo, matWand);
    const orbitR = L.rBin * 0.78;
    cone.position.set(Math.sin(ang) * orbitR, L.cycloneBaseY + 0.012 * S, L.wandZ + Math.cos(ang) * orbitR);
    cone.rotation.set(Math.cos(ang) * 0.14, 0, -Math.sin(ang) * 0.14);
    animGroup.add(cone);
  }
  coneGeo.dispose();

  // Top HEPA Filter Dome & OLED Telemetry Cap
  const rFilter = L.rBin * 0.88;
  const filterDomeGeo = makeLatheProfile([
    [0, -0.008 * S], [rFilter * 1.04, -0.008 * S], [rFilter * 1.04, 0.014 * S],
    [rFilter * 0.96, 0.020 * S], [rFilter * 0.92, L.filterH * 0.78],
    [rFilter * 0.82, L.filterH], [0, L.filterH]
  ], lodSeg(22, 14));
  const filterDome = markNamedPart(makeMesh('vac_hepa_dome', filterDomeGeo, matBody));
  filterDome.position.set(0, L.filterBaseY, L.wandZ);
  animGroup.add(filterDome);
  filterDomeGeo.dispose();

  const ventBandGeo = makeLatheProfile([
    [0, 0], [rFilter * 1.01, 0], [rFilter * 1.01, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(20, 12));
  const ventBand = makeMesh('vac_exhaust_vent_band', ventBandGeo, matTrim);
  ventBand.position.set(0, L.filterBaseY + 0.022 * S, L.wandZ);
  animGroup.add(ventBand);
  ventBandGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(rFilter * 0.86, 0.0045 * S, 8, lodSeg(22, 14));
  const statusRing = makeMesh('vac_status_led_ring', statusRingGeo, matGlow, false);
  statusRing.rotation.x = Math.PI * 0.5;
  statusRing.position.set(0, L.topCapY - 0.006 * S, L.wandZ);
  animGroup.add(statusRing);
  statusRingGeo.dispose();

  const matOled = makeCanvasDecal('mat_vac_oled', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, -Math.PI * 0.75, Math.PI * 0.45);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('94%', cx, cy - 12, w * 0.68);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('AUTO', cx, cy + 44, w * 0.58);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  const oledDiam = rFilter * 1.44;
  mountSurfaceDecal('vac_top_oled_screen', filterDome, matOled, [oledDiam, oledDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Ergonomic Rear Pistol-Grip Handle, Trigger & Battery Pack
  const handlePts = [
    [0, L.cycloneBaseY + 0.048 * S, L.wandZ - L.rBin * 0.65],
    [0, L.cycloneBaseY + 0.036 * S, L.wandZ - 0.132 * S],
    [0, L.binCenterY + 0.010 * S, L.wandZ - 0.148 * S],
    [0, L.binBotY + 0.018 * S, L.wandZ - 0.132 * S],
    [0, L.binBotY + 0.008 * S, L.wandZ - L.rBin * 0.70]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.019 * S, 0.020 * S, 0.019 * S, 0.018 * S], lodSeg(18, 12), lodSeg(10, 8), {
    profile: 'strap', aspect: 0.78, widthHint: [1, 0, 0]
  });
  const handleMesh = markNamedPart(makeMesh('vac_pistol_handle', handleGeo, matTrim));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.4));
  const triggerMesh = makeMesh('vac_power_trigger', triggerGeo, matGlow, false);
  triggerMesh.position.set(0, L.cycloneBaseY - 0.006 * S, L.wandZ - 0.108 * S);
  triggerMesh.rotation.x = 0.28;
  animGroup.add(triggerMesh);
  triggerGeo.dispose();

  const batteryGeo = makeRoundedBox(0.072 * S, 0.076 * S, 0.092 * S, 0.014 * S, 2, roleProfile.smoothness);
  const batteryMesh = markNamedPart(makeMesh('vac_battery_pack', batteryGeo, matTrim));
  batteryMesh.position.set(0, L.binBotY - 0.018 * S, L.wandZ - 0.108 * S);
  animGroup.add(batteryMesh);
  batteryGeo.dispose();

  const battLedGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [li, ly] of [-0.014, 0, 0.014].entries()) {
    const led = makeMesh(`vac_battery_led_${li + 1}`, battLedGeo, matGlow, false);
    led.position.set(0, L.binBotY - 0.018 * S + ly * S, L.wandZ - 0.155 * S);
    animGroup.add(led);
  }
  battLedGeo.dispose();

  // 4. Optional Wand-Mounted Accessory Kit (Crevice Nozzle + Dusting Brush)
  if (hasAccessoryKit) {
    const caddyY = L.wandBotY + L.wandLen * 0.50;
    const caddyGeo = makeRoundedBox(0.118 * S, 0.042 * S, 0.056 * S, 0.012 * S, 2, 2.5);
    const caddyMesh = markNamedPart(makeMesh('vac_tool_caddy', caddyGeo, matTrim));
    caddyMesh.position.set(0, caddyY, L.wandZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const creviceGeo = makeRoundedBox(0.024 * S, 0.18 * S, 0.022 * S, 0.006 * S, 2, 2.4, 0.58);
    const creviceTool = markNamedPart(makeMesh('vac_crevice_nozzle', creviceGeo, matBody));
    creviceTool.position.set(0.052 * S, caddyY - 0.036 * S, L.wandZ);
    const creviceCuffGeo = makeRoundedBox(0.030 * S, 0.028 * S, 0.030 * S, 0.006 * S, 2, 2.4);
    const creviceCuff = makeMesh('vac_crevice_cuff', creviceCuffGeo, matWand);
    creviceCuff.position.set(0.052 * S, caddyY + 0.042 * S, L.wandZ);
    animGroup.add(creviceTool, creviceCuff);
    creviceGeo.dispose(); creviceCuffGeo.dispose();

    const brushCuffGeo = makeLatheProfile([
      [0, -0.055 * S], [0.020 * S, -0.055 * S], [0.024 * S, 0.025 * S], [0.017 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    const brushTool = markNamedPart(makeMesh('vac_dusting_brush', brushCuffGeo, matBody));
    brushTool.position.set(-0.052 * S, caddyY - 0.012 * S, L.wandZ);
    const bristleSkirtGeo = makeLatheProfile([
      [0, -0.042 * S], [0.025 * S, -0.042 * S], [0.021 * S, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(14, 10));
    const bristleSkirt = makeMesh('vac_brush_bristles', bristleSkirtGeo, matFilter);
    bristleSkirt.position.set(-0.052 * S, caddyY - 0.064 * S, L.wandZ);
    animGroup.add(brushTool, bristleSkirt);
    brushCuffGeo.dispose(); bristleSkirtGeo.dispose();
  }

  // 5. Optional Weighted Charging Dock & Spec Plaque
  if (hasChargingDock) {
    const dockGeo = makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.018 * S, 3, 2.6);
    const dockMesh = markNamedPart(makeMesh('vac_charging_dock', dockGeo, matTrim));
    dockMesh.position.set(0, L.dockH * 0.5, -0.025 * S);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const dockPadGeo = makeRecessedPanel(L.headW + 0.04 * S, 0.014 * S, L.headD + 0.04 * S, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
    const dockPad = makeMesh('vac_dock_cradle_pad', dockPadGeo, matBody);
    dockPad.position.set(0, L.dockH + 0.002 * S, L.headZ);
    animGroup.add(dockPad);
    dockPadGeo.dispose();

    const footGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.068 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`vac_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFilter);
        foot.position.set(sx * (L.dockW * 0.39), 0.007 * S, -0.025 * S + sz * (L.dockD * 0.39));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.22 * S, 0.042 * S, 0.026 * S, 0.008 * S, 2, 2.6);
    const plaqueBezel = markNamedPart(makeMesh('vac_dock_plaque_bezel', plaqueBezelGeo, matBody));
    mountOnBounds(plaqueBezel, dockMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matDockPlaque = makeCanvasDecal('mat_vac_dock_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CYCLONE V10 PRO', w * 0.5, h * 0.42, w - 48);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('240 AW · HEPA SEALED', w * 0.5, h * 0.76, w - 64);
    }, {
      width: 512, height: 128, roughness: 0.18, metalness: 0.14,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('vac_dock_plaque_face', plaqueBezel, matDockPlaque, [0.188 * S, 0.032 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const mastTopY = L.cycloneBaseY + 0.068 * S;
    const mastH = mastTopY - L.dockH * 0.5;
    const mastGeo = makeRoundedBox(0.044 * S, mastH, 0.028 * S, 0.010 * S, 2, 2.5);
    const mastMesh = markNamedPart(makeMesh('vac_dock_mast', mastGeo, matBody));
    mastMesh.position.set(0, L.dockH * 0.5 + mastH * 0.5, L.mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const mastBaseCollarGeo = makeRoundedBox(0.082 * S, 0.034 * S, 0.068 * S, 0.010 * S, 2, 2.5);
    const mastBaseCollar = makeMesh('vac_dock_mast_collar', mastBaseCollarGeo, matWand);
    mastBaseCollar.position.set(0, L.dockH + 0.012 * S, L.mastZ);
    animGroup.add(mastBaseCollar);
    mastBaseCollarGeo.dispose();

    const cradleArmGeo = makeRoundedBox(0.064 * S, 0.038 * S, Math.abs(L.mastZ - L.wandZ) + 0.02 * S, 0.010 * S, 2, 2.5);
    const cradleArm = makeMesh('vac_dock_cradle_arm', cradleArmGeo, matTrim);
    cradleArm.position.set(0, mastTopY - 0.012 * S, (L.mastZ + L.wandZ) * 0.5);
    animGroup.add(cradleArm);
    cradleArmGeo.dispose();

    const dockLedGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const dockLed = makeMesh('vac_dock_charge_led', dockLedGeo, matGlow, false);
    dockLed.position.set(0, mastTopY - 0.012 * S, L.mastZ - 0.016 * S);
    animGroup.add(dockLed);
    dockLedGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.topCapY + 0.14 * S, L.wandZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_vacuum_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}