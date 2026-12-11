// Asset: portable_ceramic_heater | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center
// Articulated oscillating ceramic heater with recessed PTC core, top LED deck, rear intake & handle.

export const meta = {
  id: 'portable_ceramic_heater',
  name: 'Portable Ceramic Heater',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'oscillating_appliance', 'customizable_colorway'],
  sceneTags: ['heater', 'appliance', 'ceramic', 'portable', 'home', 'ecommerce', 'modern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top deck or carry handle for floating product callout tags or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_cream',
      options: ['nordic_cream', 'matte_obsidian', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    louverCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 1
    },
    hasCarryHandle: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Cream Hero',
      values: { colorway: 'nordic_cream', accentColor: '', bodyHeight: 0.58, louverCount: 7, hasCarryHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Warmer',
      values: { colorway: 'sage_ceramic', accentColor: '', bodyHeight: 0.42, louverCount: 5, hasCarryHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Obsidian Tower',
      values: { colorway: 'matte_obsidian', accentColor: '', bodyHeight: 0.78, louverCount: 11, hasCarryHandle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Heat Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF6A1A', bodyHeight: 0.62, louverCount: 8, hasCarryHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Handleless Sage Column',
      values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', bodyHeight: 0.66, louverCount: 9, hasCarryHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_air_purifier',
    'ultrasonic_mist_humidifier',
    'minimalist_desk_fan',
    'retro_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_cream', 'matte_obsidian', 'sage_ceramic'], 'nordic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.42, 0.78, 0.58);
  const louverCount = clampInt(options.louverCount, 5, 11, 7);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, louverCount, hasCarryHandle, nightMode, scale: S
  });

  const PALETTES = {
    nordic_cream:   { shell: '#F2ECE1', trim: '#C8A46B', grille: '#2F343C', rubber: '#262A30', leather: '#7C4F2B', glow: '#FF6A1A', led: '#00E5FF' },
    matte_obsidian: { shell: '#2B3038', trim: '#B8C4D0', grille: '#1C2026', rubber: '#181B20', leather: '#4B3626', glow: '#FF5A1F', led: '#00E5FF' },
    sage_ceramic:   { shell: '#9BB0A2', trim: '#D6B87A', grille: '#2D3633', rubber: '#252B29', leather: '#6E4A2E', glow: '#FF7B24', led: '#A8F5C2' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.014 * S;
  const plinthH = 0.040 * S;
  const swivelRingH = 0.016 * S;
  const swivelY = footH + plinthH + swivelRingH;
  const bodyW = 0.28 * S;
  const bodyH = bodyHeight * S;
  const bodyD = 0.21 * S;
  const grilleW = bodyW * 0.74;
  const grilleH = bodyH * 0.62;
  const grilleCenterY = bodyH * 0.46;
  const frontBayD = 0.050 * S;
  const frontRecessD = 0.024 * S;
  const rearBayD = 0.044 * S;
  const rearRecessD = 0.020 * S;
  const topDeckY = bodyH - 0.006 * S;
  const rPlinthBot = 0.165 * S;
  const rPlinthTop = 0.148 * S;
  const rSwivel = 0.128 * S;
  const rFoot = 0.022 * S;
  const rDial = 0.026 * S;
  const rCord = 0.0075 * S;

  const L = strictLayout({
    S, footH, plinthH, swivelRingH, swivelY,
    bodyW, bodyH, bodyD, grilleW, grilleH, grilleCenterY,
    frontBayD, frontRecessD, rearBayD, rearRecessD, topDeckY,
    rPlinthBot, rPlinthTop, rSwivel, rFoot, rDial, rCord,
    louverCount, hasCarryHandle
  });

  const matShell = makeMat('mat_heater_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.48
  });
  const matTrim = makeMat('mat_heater_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrille = makeMat('mat_heater_grille', 'metal_hardware', {
    color: pal.grille, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_heater_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_heater_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matDial = makeMat('mat_heater_dial', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matGlow = makeMat('mat_heater_ptc_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_heater_status_led', 'emissive_core', {
    color: pal.led, roughness: 0.12, metalness: 0.05,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.40 : 0.40,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.40,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_heater_shell) matByName.mat_heater_shell.color.set(p.shell);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_grille) matByName.mat_heater_grille.color.set(p.grille);
    if (matByName.mat_heater_rubber) matByName.mat_heater_rubber.color.set(p.rubber);
    if (matByName.mat_heater_leather) matByName.mat_heater_leather.color.set(p.leather);
    if (matByName.mat_heater_dial) matByName.mat_heater_dial.color.set(p.trim);
    if (matByName.mat_heater_ptc_glow) {
      matByName.mat_heater_ptc_glow.color.set(gHex);
      setDayEmissive(matByName.mat_heater_ptc_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_heater_ptc_glow, gHex, 1.55);
    }
    if (matByName.mat_heater_status_led) {
      matByName.mat_heater_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_heater_status_led, p.led, 0.40);
      setNightEmissive(matByName.mat_heater_status_led, p.led, 1.40);
    }
  });

  // 1. Stationary weighted swivel plinth + anti-slip rubber feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35], [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`heater_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * 0.092 * S, 0, sz * 0.092 * S);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.footH * 0.55],
    [L.rPlinthBot * 0.95, L.footH * 0.55],
    [L.rPlinthBot, L.footH + L.plinthH * 0.25],
    [L.rPlinthTop, L.footH + L.plinthH * 0.88],
    [L.rPlinthTop * 0.92, L.footH + L.plinthH],
    [0, L.footH + L.plinthH]
  ], lodSeg(24, 14));
  const plinthMesh = markNamedPart(makeMesh('heater_base_plinth', plinthGeo, matRubber));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const swivelGeo = makeLatheProfile([
    [0, L.footH + L.plinthH - 0.004 * S],
    [L.rSwivel, L.footH + L.plinthH - 0.004 * S],
    [L.rSwivel * 1.03, L.footH + L.plinthH + L.swivelRingH * 0.5],
    [L.rSwivel * 0.96, L.swivelY + 0.006 * S],
    [0, L.swivelY + 0.006 * S]
  ], lodSeg(22, 12));
  const swivelRing = markNamedPart(makeMesh('heater_swivel_ring', swivelGeo, matTrim));
  animGroup.add(swivelRing);
  swivelGeo.dispose();

  // 2. Oscillating Main Housing Pivot (Zeroed Rest Pose)
  const bodyPivot = markNamedPart(mountPivotAtLocal('heater_body_pivot', animGroup, [0, L.swivelY, 0], {
    role: 'oscillate_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));
  const bodyOffset = makeOffsetGroup(bodyPivot, 'heater_oscillate_offset', { rot: [0, 0, 0] });

  const housingGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, 3, roleProfile.smoothness, 0.94);
  const housingMesh = markNamedPart(makeMesh('heater_housing', housingGeo, matShell));
  housingMesh.position.set(0, L.bodyH * 0.5 - 0.006 * S, 0);
  bodyOffset.add(housingMesh);
  housingGeo.dispose();

  // Side accent trim ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.56, 0.036 * S, 0.005 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`heater_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 * 0.96 + 0.002 * S), L.grilleCenterY, 0);
    bodyOffset.add(rib);
  }
  sideRibGeo.dispose();

  // 3. Front Recessed PTC Heating Bay (proud of tapered wall by >= 8mm)
  const frontWallOuterZ = L.bodyD * 0.5 * 0.99;
  const frontBayZ = frontWallOuterZ + 0.008 * S + L.frontRecessD - L.frontBayD * 0.5;
  const frontBayBackZ = frontBayZ + L.frontBayD * 0.5 - L.frontRecessD;
  const frontBayRimZ = frontBayZ + L.frontBayD * 0.5;

  const frontBayGeo = makeRecessedPanel(L.grilleW, L.grilleH, L.frontBayD, 0.018 * S, L.frontRecessD, 0.009 * S);
  const frontBay = markNamedPart(makeMesh('heater_front_bay', frontBayGeo, matGrille));
  frontBay.position.set(0, L.grilleCenterY, frontBayZ);
  bodyOffset.add(frontBay);
  frontBayGeo.dispose();

  const innerW = L.grilleW - 0.038 * S;
  const innerH = L.grilleH - 0.038 * S;

  // PTC ceramic heating bars inside recessed bay
  const coilBarGeo = makeRoundedBox(0.022 * S, innerH * 0.86, 0.009 * S, 0.003 * S, 1, 2.4);
  for (const [idx, cx] of [-0.30, 0, 0.30].entries()) {
    const coil = makeMesh(`heater_ptc_element_${idx + 1}`, coilBarGeo, matGlow, false);
    coil.position.set(cx * innerW, L.grilleCenterY, frontBayBackZ + 0.005 * S);
    bodyOffset.add(coil);
  }
  coilBarGeo.dispose();

  // Internal turbine fan rotor (`core_pivot` for runtime spin showcase)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyOffset, [0, L.grilleCenterY, frontBayBackZ + 0.011 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 120, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const fanHubGeo = makeLatheProfile([[0, -0.004 * S], [0.020 * S, -0.004 * S], [0.018 * S, 0.004 * S], [0, 0.004 * S]], 10);
  const fanHub = makeMesh('heater_fan_hub', fanHubGeo, matGrille);
  fanHub.rotation.x = Math.PI * 0.5;
  corePivot.add(fanHub);
  fanHubGeo.dispose();

  const bladeLen = Math.min(innerW, innerH) * 0.34;
  const bladeGeo = makeRoundedBox(0.018 * S, bladeLen, 0.004 * S, 0.0015 * S, 1, 2.4);
  for (let b = 0; b < 5; b++) {
    const ang = (b / 5) * Math.PI * 2;
    const blade = makeMesh(`heater_fan_blade_${b + 1}`, bladeGeo, matGrille, false);
    blade.position.set(Math.cos(ang) * bladeLen * 0.52, Math.sin(ang) * bladeLen * 0.52, 0);
    blade.rotation.set(0.22, 0, ang - Math.PI * 0.5);
    corePivot.add(blade);
  }
  bladeGeo.dispose();

  // Front safety grille louvers + center vertical spine
  const spineGeo = makeRoundedBox(0.008 * S, innerH + 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.5);
  const grilleSpine = makeMesh('heater_grille_spine', spineGeo, matGrille);
  grilleSpine.position.set(0, L.grilleCenterY, frontBayRimZ - 0.008 * S);
  bodyOffset.add(grilleSpine);
  spineGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.008 * S, 0.0075 * S, 0.011 * S, 0.0025 * S, 1, 2.6));
  const louverSpan = innerH * 0.84;
  for (let i = 0; i < L.louverCount; i++) {
    const t = L.louverCount > 1 ? i / (L.louverCount - 1) : 0.5;
    const ly = L.grilleCenterY - louverSpan * 0.5 + t * louverSpan;
    const louver = makeMesh(`heater_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, ly, frontBayRimZ - 0.005 * S);
    louver.rotation.x = -0.18;
    bodyOffset.add(louver);
  }
  louverGeo.dispose();

  // Front anodized brand nameplate above grille
  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.018 * S, 0.005 * S, 2, 2.6));
  const brandPlate = markNamedPart(makeMesh('heater_brand_plate', brandPlateGeo, matTrim));
  brandPlate.position.set(0, L.grilleCenterY + L.grilleH * 0.5 + 0.036 * S, frontWallOuterZ - 0.002 * S);
  bodyOffset.add(brandPlate);
  brandPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_heater_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6B87A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F2EB';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERMO·Q', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('heater_brand_decal', brandPlate, matBrandDecal, [0.098 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: bodyOffset
  });

  // 4. Top Control Deck (512px LED Temperature Screen + Knurled Thermostat Dial + Tactile Buttons)
  const deckW = L.bodyW * 0.72;
  const deckD = L.bodyD * 0.56;
  const deckBezelGeo = makeRoundedBox(deckW, 0.018 * S, deckD, 0.008 * S, 2, 2.6);
  const deckBezel = markNamedPart(makeMesh('heater_control_deck', deckBezelGeo, matGrille));
  deckBezel.position.set(0, L.topDeckY + 0.006 * S, 0.012 * S);
  bodyOffset.add(deckBezel);
  deckBezelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_heater_led_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B0E14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3648';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 116px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24°C', 28, h * 0.48, w * 0.58);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('PTC HI', w - 28, h * 0.34, w * 0.32);
    ctx2d.fillStyle = '#9BB0A2';
    ctx2d.fillText('OSC ON', w - 28, h * 0.68, w * 0.32);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('heater_led_screen', deckBezel, matDisplayDecal, [0.094 * S, 0.048 * S], {
    face: '+y', offsetUV: [-0.036 * S, 0.014 * S], surfaceOffset: 0.0045 * S, parent: bodyOffset
  });

  // Rotary Thermostat Dial Pivot
  const dialPivot = markNamedPart(mountPivotAtLocal('thermostat_dial_pivot', bodyOffset, [0.056 * S, L.topDeckY + 0.014 * S, 0.008 * S], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-150, 150] }
  }));
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.018 * S], [L.rDial * 0.88, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(18, 12));
  dialPivot.add(makeMesh('heater_thermostat_knob', dialGeo, matDial));
  dialGeo.dispose();

  const dialNotch = makeMesh('heater_dial_notch', makeRoundedBox(0.005 * S, 0.005 * S, 0.012 * S, 0.0015 * S, 1, 2.5), matGlow, false);
  dialNotch.position.set(0, 0.024 * S, 0.010 * S);
  dialPivot.add(dialNotch);

  const dialHalo = makeMesh('heater_dial_ring', new THREE.TorusGeometry(L.rDial * 1.12, 0.003 * S, 8, 20), matGlow, false);
  dialHalo.rotation.x = Math.PI * 0.5;
  dialHalo.position.set(0.056 * S, L.topDeckY + 0.016 * S, 0.008 * S);
  bodyOffset.add(dialHalo);

  // 3 Tactile Control Buttons + Power LED dot
  const btnGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const [bIdx, bx] of [-0.064, -0.036, -0.008].entries()) {
    const btn = makeMesh(`heater_ctrl_btn_${bIdx + 1}`, btnGeo, bIdx === 0 ? matTrim : matRubber);
    btn.position.set(bx * S, L.topDeckY + 0.016 * S, 0.044 * S);
    bodyOffset.add(btn);
  }
  btnGeo.dispose();

  const powerLed = makeMesh('heater_power_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matLed, false);
  powerLed.position.set(-0.064 * S, L.topDeckY + 0.020 * S, 0.044 * S);
  bodyOffset.add(powerLed);

  // 5. Rear Detail (Back 3/4 Polish: Air Intake Filter Bay, Slats, Spec Plate & Power Cord)
  const rearBayZ = -(frontWallOuterZ + 0.008 * S + L.rearRecessD - L.rearBayD * 0.5);
  const rearBayRimZ = rearBayZ - L.rearBayD * 0.5;
  const rearBayW = L.bodyW * 0.68;
  const rearBayH = L.bodyH * 0.44;
  const rearBayY = L.bodyH * 0.54;

  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, L.rearBayD, 0.016 * S, L.rearRecessD, 0.008 * S);
  const rearIntake = markNamedPart(makeMesh('heater_rear_intake', rearBayGeo, matRubber));
  rearIntake.rotation.y = Math.PI;
  rearIntake.position.set(0, rearBayY, rearBayZ);
  bodyOffset.add(rearIntake);
  rearBayGeo.dispose();

  const rearSlatGeo = makeRoundedBox(rearBayW - 0.034 * S, 0.0065 * S, 0.009 * S, 0.002 * S, 1, 2.5);
  const rearSpan = rearBayH * 0.72;
  for (let r = 0; r < 5; r++) {
    const ry = rearBayY - rearSpan * 0.5 + (r / 4) * rearSpan;
    const rSlat = makeMesh(`heater_rear_slat_${r + 1}`, rearSlatGeo, matGrille);
    rSlat.position.set(0, ry, rearBayRimZ + 0.007 * S);
    bodyOffset.add(rSlat);
  }
  rearSlatGeo.dispose();

  const filterTab = makeMesh('heater_filter_tab', makeRoundedBox(0.046 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matTrim);
  filterTab.position.set(0, rearBayY + rearBayH * 0.5 + 0.006 * S, rearBayRimZ + 0.010 * S);
  bodyOffset.add(filterTab);

  // Rear spec rating plate
  const specPlateGeo = makeRoundedBox(0.118 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const specPlate = markNamedPart(makeMesh('heater_spec_plate', specPlateGeo, matTrim));
  specPlate.position.set(0, L.bodyH * 0.20, -(frontWallOuterZ - 0.001 * S));
  bodyOffset.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_heater_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#181B20';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL PTC-1500W', w * 0.5, 68, w - 48);
    ctx2d.font = '26px monospace';
    ctx2d.fillText('220-240V ~ 50/60Hz · IP21', w * 0.5, 130, w - 48);
    ctx2d.fillText('DO NOT COVER · CERAMIC CORE', w * 0.5, 192, w - 48);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('heater_spec_decal', specPlate, matSpecDecal, [0.106 * S, 0.046 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: bodyOffset
  });

  // Lower-rear power cord strain-relief boot + neatly coiled stub cable
  const cordBootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.013 * S, 0.016 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const cordBoot = makeMesh('heater_cord_boot', cordBootGeo, matRubber);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(0, 0.046 * S, -(L.bodyD * 0.5 - 0.008 * S));
  bodyOffset.add(cordBoot);
  cordBootGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, 0.046 * S, -(L.bodyD * 0.5 + 0.018 * S)],
    [0.012 * S, 0.022 * S, -(L.bodyD * 0.5 + 0.048 * S)],
    [0.052 * S, -0.006 * S, -(L.bodyD * 0.5 + 0.042 * S)],
    [0.072 * S, -0.012 * S, -(L.bodyD * 0.5 + 0.008 * S)]
  ], L.rCord, lodSeg(16, 10), 8, { profile: 'round' });
  const cordMesh = makeMesh('heater_power_cord', cordGeo, matRubber);
  bodyOffset.add(cordMesh);
  cordGeo.dispose();

  // 6. Optional Top Arched Carry Handle (Structure Knob)
  if (L.hasCarryHandle) {
    const bossX = L.bodyW * 0.5 * 0.94;
    const bossY = L.bodyH - 0.048 * S;
    const bossZ = -0.018 * S;
    const bossGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const boltGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const boss = makeMesh(`heater_handle_boss_${tag}`, bossGeo, matTrim);
      boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      boss.position.set(sx * (bossX - 0.008 * S), bossY, bossZ);
      bodyOffset.add(boss);

      const bolt = makeMesh(`heater_handle_bolt_${tag}`, boltGeo, matGrille);
      bolt.position.set(sx * (bossX + 0.016 * S), bossY, bossZ);
      bodyOffset.add(bolt);
    }
    bossGeo.dispose();
    boltGeo.dispose();

    const archTopY = L.bodyH + 0.088 * S;
    const archSpanX = bossX + 0.008 * S;
    const strapGeo = makeTaperedTube([
      [-archSpanX, bossY, bossZ],
      [-archSpanX * 1.04, L.bodyH + 0.036 * S, bossZ],
      [-archSpanX * 0.58, archTopY, bossZ],
      [0, archTopY + 0.008 * S, bossZ],
      [archSpanX * 0.58, archTopY, bossZ],
      [archSpanX * 1.04, L.bodyH + 0.036 * S, bossZ],
      [archSpanX, bossY, bossZ]
    ], 0.009 * S, lodSeg(24, 14), 8, { profile: 'strap', aspect: 2.4, widthHint: [0, 0, 1] });
    const handleArch = markNamedPart(makeMesh('heater_carry_handle', strapGeo, matTrim));
    bodyOffset.add(handleArch);
    strapGeo.dispose();

    const gripGeo = makeTaperedTube([
      [-archSpanX * 0.44, archTopY + 0.003 * S, bossZ],
      [0, archTopY + 0.008 * S, bossZ],
      [archSpanX * 0.44, archTopY + 0.003 * S, bossZ]
    ], 0.013 * S, 10, 8, { profile: 'strap', aspect: 2.1, widthHint: [0, 0, 1] });
    const handleGrip = makeMesh('heater_handle_grip', gripGeo, matLeather);
    bodyOffset.add(handleGrip);
    gripGeo.dispose();
  }

  // 7. Standard Web3D Showcase Socket & Auto Collider
  const anchorY = L.swivelY + L.bodyH + (L.hasCarryHandle ? 0.16 * S : 0.09 * S);
  addSocket('label_anchor', animGroup, [0, anchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_heater_body',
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