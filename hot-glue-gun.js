// Asset: hot_glue_gun | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hot_glue_gun',
  name: 'Hot Glue Gun',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'foldable_stand', 'customizable_colorway'],
  sceneTags: ['crafting', 'tool', 'glue_gun', 'diy', 'workshop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic pistol grip handle for handheld tool attachment',
    muzzle_fx: 'Heated brass nozzle tip for molten glue drip or heat shimmer VFX',
    interior_socket: 'Rear glue stick feed chamber entrance',
    top_stack: 'Top barrel spine anchor for status indicators or small workbench tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_teal',
      options: ['artisan_teal', 'workshop_amber', 'crimson_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.28,
      max: 0.38,
      step: 0.02
    },
    hasGlueStick: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWireStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerPull: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Teal Glue Gun',
      values: { colorway: 'artisan_teal', accentColor: '', barrelLength: 0.32, hasGlueStick: true, hasWireStand: true, triggerPull: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Mini Compact Gun',
      values: { colorway: 'crimson_pro', accentColor: '', barrelLength: 0.28, hasGlueStick: false, hasWireStand: false, triggerPull: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Workshop Long-Barrel',
      values: { colorway: 'workshop_amber', accentColor: '', barrelLength: 0.38, hasGlueStick: true, hasWireStand: true, triggerPull: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Heated Active Mode',
      values: { colorway: 'artisan_teal', accentColor: '#FF9E2C', barrelLength: 0.34, hasGlueStick: true, hasWireStand: true, triggerPull: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cordless Bench Unit',
      values: { colorway: 'crimson_pro', accentColor: '#00E5FF', barrelLength: 0.30, hasGlueStick: true, hasWireStand: false, triggerPull: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'glue_stick_pack',
    'craft_cutting_mat',
    'rotary_utility_knife',
    'desktop_tool_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_teal', 'workshop_amber', 'crimson_pro'], 'artisan_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.28, 0.38, 0.32);
  const hasGlueStick = options.hasGlueStick !== undefined ? Boolean(options.hasGlueStick) : true;
  const hasWireStand = options.hasWireStand !== undefined ? Boolean(options.hasWireStand) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, barrelLength, hasGlueStick, hasWireStand, triggerPull, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    artisan_teal:   { body: '#2B8A9C', trim: '#2E3440', grip: '#242933', nozzle: '#D4A24C', chrome: '#B8C4D0', boot: '#E06D3B', stick: '#EEF4F8', led: '#FF9E2C' },
    workshop_amber: { body: '#E0922F', trim: '#323842', grip: '#262B33', nozzle: '#C89844', chrome: '#C0CCD8', boot: '#3A414A', stick: '#F5F6F2', led: '#00E5FF' },
    crimson_pro:    { body: '#C93B4B', trim: '#2B303A', grip: '#22262E', nozzle: '#D4A24C', chrome: '#BAC6D2', boot: '#383F48', stick: '#F2F5FA', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_teal;
  const ledHex = resolveHex(accentColor, pal.led);

  const barrelH = 0.092;
  const barrelW = 0.072;
  const barrelY = 0.195;
  const barrelRearZ = -barrelLength * 0.44;
  const barrelFrontZ = barrelLength * 0.56;
  const gripBaseH = 0.024;
  const gripBaseW = 0.068;
  const gripBaseD = 0.088;
  const gripBaseZ = -0.056;
  const gripTopZ = -0.026;
  const gripW = 0.054;
  const triggerHingeY = barrelY - barrelH * 0.42;
  const triggerHingeZ = 0.036;
  const standHingeY = barrelY - barrelH * 0.44;
  const standHingeZ = barrelFrontZ - 0.054;
  const rWire = 0.0052;
  const rFootSleeve = 0.0078;
  const rNozzle = 0.017;
  const nozzleLen = 0.076;
  const nozzleTipZ = barrelFrontZ + nozzleLen;
  const rStick = 0.0135;
  const stickLen = 0.135;
  const rCord = 0.0082;
  const rRivet = 0.0052;

  const L = strictLayout({
    barrelLength, barrelH, barrelW, barrelY, barrelRearZ, barrelFrontZ,
    gripBaseH, gripBaseW, gripBaseD, gripBaseZ, gripTopZ, gripW,
    triggerHingeY, triggerHingeZ, standHingeY, standHingeZ,
    rWire, rFootSleeve, rNozzle, nozzleLen, nozzleTipZ,
    rStick, stickLen, rCord, rRivet,
    hasGlueStick, hasWireStand
  });

  const matBody = makeMat('mat_glue_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_glue_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_glue_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matBoot = makeMat('mat_glue_boot', 'cloth_accent', {
    color: pal.boot, roughness: 0.66, metalness: 0.02, microKind: 'rubber'
  });
  const matNozzle = makeMat('mat_glue_nozzle', 'metal_hardware', {
    color: pal.nozzle, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_glue_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matStick = makeMat('mat_glue_stick', 'glass_clear', {
    color: pal.stick, roughness: 0.14, metalness: 0.04
  });
  const matLed = makeMat('mat_glue_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_teal;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_glue_body) matByName.mat_glue_body.color.set(p.body);
    if (matByName.mat_glue_trim) matByName.mat_glue_trim.color.set(p.trim);
    if (matByName.mat_glue_grip) matByName.mat_glue_grip.color.set(p.grip);
    if (matByName.mat_glue_boot) matByName.mat_glue_boot.color.set(p.boot);
    if (matByName.mat_glue_nozzle) matByName.mat_glue_nozzle.color.set(p.nozzle);
    if (matByName.mat_glue_chrome) matByName.mat_glue_chrome.color.set(p.chrome);
    if (matByName.mat_glue_stick) matByName.mat_glue_stick.color.set(p.stick);
    if (matByName.mat_glue_led) {
      matByName.mat_glue_led.color.set(lHex);
      setDayEmissive(matByName.mat_glue_led, lHex, 0.30);
      setNightEmissive(matByName.mat_glue_led, lHex, 1.55);
    }
  });

  // 1. Main Clamshell Barrel Housing (side profile along +Z via axis: 'x')
  const barrelProfile = [
    [L.barrelRearZ, L.barrelY - 0.030],
    [L.barrelRearZ - 0.010, L.barrelY + 0.008],
    [L.barrelRearZ + 0.018, L.barrelY + L.barrelH * 0.50],
    [L.barrelFrontZ - 0.072, L.barrelY + L.barrelH * 0.52],
    [L.barrelFrontZ, L.barrelY + 0.028],
    [L.barrelFrontZ + 0.006, L.barrelY - 0.018],
    [L.barrelFrontZ - 0.026, L.barrelY - L.barrelH * 0.44],
    [L.gripTopZ + 0.042, L.barrelY - L.barrelH * 0.48],
    [L.barrelRearZ + 0.032, L.barrelY - L.barrelH * 0.44]
  ];
  const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    barrelProfile, L.barrelW, 0.012, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 }
  ), 0.12);
  const barrelMesh = markNamedPart(makeMesh('glue_gun_barrel', barrelGeo, matBody));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Top center spine trim seam
  const spineLen = L.barrelLength * 0.72;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.016, spineLen, 0.005, 2, 2.4));
  const spineMesh = markNamedPart(makeMesh('glue_gun_top_spine', spineGeo, matTrim));
  spineMesh.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.004, (L.barrelRearZ + L.barrelFrontZ) * 0.5 - 0.016);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Side recessed cooling louver vents (+X / -X)
  for (const [sideTag, sx, upAx] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const ventGeo = makeRecessedPanel(0.014, 0.034, 0.068, 0.006, 0.007, 0.003, { upAxis: upAx });
    const ventMesh = markNamedPart(makeMesh(`glue_gun_vent_${sideTag}`, ventGeo, matTrim));
    ventMesh.position.set(sx * (L.barrelW * 0.5 + 0.002), L.barrelY + 0.006, L.barrelFrontZ - 0.072);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (let vi = 0; vi < 3; vi++) {
      const slatGeo = makeRoundedBox(0.008, 0.022, 0.007, 0.002, 1, 2.5);
      const slat = makeMesh(`glue_gun_vent_slat_${sideTag}_${vi + 1}`, slatGeo, matChrome);
      slat.position.set(sx * (L.barrelW * 0.5 + 0.004), L.barrelY + 0.006, L.barrelFrontZ - 0.090 + vi * 0.018);
      animGroup.add(slat);
      slatGeo.dispose();
    }
  }

  // Side brand & temperature rating decals
  const matBadgeDecal = makeCanvasDecal('mat_glue_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 22, 26, h - 44);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT-PRO 60W', 56, h * 0.38, w - 72);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('185 C  DUAL', 56, h * 0.70, w - 72);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('glue_gun_label_l', barrelMesh, matBadgeDecal, [0.088, 0.040], {
    face: '+x', offsetUV: [0.052, 0.004], surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('glue_gun_label_r', barrelMesh, matBadgeDecal, [0.088, 0.040], {
    face: '-x', offsetUV: [-0.052, 0.004], surfaceOffset: 0.0045, parent: animGroup
  });

  // 2. Ergonomic Pistol Grip & Stable Grounded Base Foot
  const gripProfile = [
    [L.gripBaseZ - 0.028, L.gripBaseH - 0.006],
    [L.gripTopZ - 0.032, L.barrelY - 0.024],
    [L.gripTopZ + 0.028, L.barrelY - 0.022],
    [L.gripBaseZ + 0.030, L.gripBaseH - 0.006]
  ];
  const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    gripProfile, L.gripW, 0.009, { axis: 'x', cornerRadius: 0.012, bevelSegments: 2 }
  ), 0.10);
  const gripMesh = markNamedPart(makeMesh('glue_gun_grip', gripGeo, matBody));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Overmolded knurled rubber grip panels on ±X flanks
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const padGeo = makeRoundedBox(0.012, 0.102, 0.042, 0.005, 2, 2.4);
    const pad = markNamedPart(makeMesh(`glue_gun_grip_pad_${sideTag}`, padGeo, matGrip));
    pad.position.set(sx * (L.gripW * 0.5 + 0.002), 0.095, (L.gripBaseZ + L.gripTopZ) * 0.5);
    pad.rotation.x = -0.20;
    animGroup.add(pad);
    padGeo.dispose();
  }

  // Flared handle foot & flat rubber base pad sitting squarely on y = 0
  const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripBaseW, L.gripBaseH * 0.72, L.gripBaseD, 0.008, 2, 2.5, 0.88));
  const baseFoot = markNamedPart(makeMesh('glue_gun_base_foot', baseFootGeo, matTrim));
  baseFoot.position.set(0, L.gripBaseH * 0.64, L.gripBaseZ);
  animGroup.add(baseFoot);
  baseFootGeo.dispose();

  const rubberPadH = 0.009;
  const rubberPadGeo = makeRoundedBox(L.gripBaseW * 0.96, rubberPadH, L.gripBaseD * 0.96, 0.003, 1, 2.8);
  const rubberPad = markNamedPart(makeMesh('glue_gun_base_rubber', rubberPadGeo, matGrip));
  rubberPad.position.set(0, rubberPadH * 0.5, L.gripBaseZ);
  animGroup.add(rubberPad);
  rubberPadGeo.dispose();

  // 3. Heated Nozzle Assembly (silicone heat-shield boot + brass hex collar + tapered tip)
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 1.48, 0],
    [L.rNozzle * 1.48, 0.010],
    [L.rNozzle * 1.24, 0.014],
    [L.rNozzle * 1.38, 0.020],
    [L.rNozzle * 1.16, 0.026],
    [L.rNozzle * 1.28, 0.032],
    [L.rNozzle * 0.98, 0.038],
    [0, 0.038]
  ], 18);
  const bootMesh = markNamedPart(makeMesh('glue_gun_nozzle_boot', bootGeo, matBoot));
  bootMesh.rotation.x = Math.PI * 0.5;
  bootMesh.position.set(0, L.barrelY + 0.002, L.barrelFrontZ - 0.008);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const hexGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rNozzle * 0.96, L.rNozzle * 0.96, 0.016, 6));
  const hexMesh = markNamedPart(makeMesh('glue_gun_nozzle_hex', hexGeo, matNozzle));
  hexMesh.rotation.x = Math.PI * 0.5;
  hexMesh.position.set(0, L.barrelY + 0.002, L.barrelFrontZ + 0.034);
  animGroup.add(hexMesh);
  hexGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rNozzle * 0.78, 0],
    [L.rNozzle * 0.72, 0.012],
    [L.rNozzle * 0.42, 0.032],
    [L.rNozzle * 0.24, 0.044],
    [0, 0.044]
  ], 18), 0.14);
  const nozzleMesh = markNamedPart(makeMesh('glue_gun_nozzle_tip', nozzleGeo, matNozzle));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.barrelY + 0.002, L.barrelFrontZ + 0.034);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // Thermal glowing accent ring tucked between silicone boot and hex nut
  const heatRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.92, 0.0038, 8, 18);
  const heatRing = markNamedPart(makeMesh('glue_gun_heat_ring', heatRingGeo, matLed, false));
  heatRing.position.set(0, L.barrelY + 0.002, L.barrelFrontZ + 0.029);
  animGroup.add(heatRing);
  heatRingGeo.dispose();

  // 4. Top Power LED Indicator & Rear Tactile Rocker Switch
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.013, 0.008], [0.010, 0.011], [0, 0.011]
  ], 14);
  const ledBezel = markNamedPart(makeMesh('glue_gun_led_bezel', ledBezelGeo, matChrome));
  ledBezel.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.006, L.barrelRearZ + 0.072);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0088, 12, 8);
  const ledLens = markNamedPart(makeMesh('glue_gun_led_lens', ledLensGeo, matLed, false));
  ledLens.scale.set(1, 0.65, 1);
  ledLens.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.016, L.barrelRearZ + 0.072);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const switchFrameGeo = makeRoundedBox(0.024, 0.016, 0.036, 0.004, 1, 2.5);
  const switchFrame = markNamedPart(makeMesh('glue_gun_power_switch_frame', switchFrameGeo, matTrim));
  switchFrame.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.006, L.barrelRearZ + 0.034);
  animGroup.add(switchFrame);
  switchFrameGeo.dispose();

  const rockerGeo = makeRoundedBox(0.015, 0.013, 0.022, 0.003, 1, 2.5);
  const rocker = markNamedPart(makeMesh('glue_gun_power_switch_rocker', rockerGeo, matBoot));
  rocker.position.set(0, L.barrelY + L.barrelH * 0.50 + 0.014, L.barrelRearZ + 0.034);
  rocker.rotation.x = nightMode ? 0.22 : -0.18;
  animGroup.add(rocker);
  rockerGeo.dispose();

  // 5. Rear Glue Chamber Bushing & Optional Inserted Glue Stick + Molten Bead
  const bushingGeo = makeLatheProfile([
    [0, 0],
    [L.rStick * 1.52, 0],
    [L.rStick * 1.52, 0.014],
    [L.rStick * 1.32, 0.022],
    [0, 0.022]
  ], 16);
  const bushing = markNamedPart(makeMesh('glue_gun_rear_bushing', bushingGeo, matTrim));
  bushing.rotation.x = -Math.PI * 0.5;
  bushing.position.set(0, L.barrelY + 0.004, L.barrelRearZ + 0.006);
  animGroup.add(bushing);
  bushingGeo.dispose();

  if (L.hasGlueStick) {
    const stickGeo = makeLatheProfile([
      [0, 0],
      [L.rStick, 0],
      [L.rStick, L.stickLen - 0.006],
      [L.rStick * 0.76, L.stickLen],
      [0, L.stickLen]
    ], 16);
    const stickMesh = markNamedPart(makeMesh('glue_gun_stick', stickGeo, matStick));
    stickMesh.rotation.x = -Math.PI * 0.5;
    stickMesh.position.set(0, L.barrelY + 0.004, L.barrelRearZ - 0.006);
    animGroup.add(stickMesh);
    stickGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.0065, 10, 8);
    const dropMesh = markNamedPart(makeMesh('glue_gun_molten_drop', dropGeo, nightMode ? matLed : matStick, false));
    dropMesh.scale.set(0.85, 1.15, 1.15);
    dropMesh.position.set(0, L.barrelY + 0.001, L.nozzleTipZ + 0.002);
    animGroup.add(dropMesh);
    dropGeo.dispose();
  }

  // 6. Rear Strain-Relief Boot & Curled Workbench Power Cord Stub
  const cordBootGeo = makeLatheProfile([
    [0, 0],
    [0.015, 0],
    [0.014, 0.014],
    [0.011, 0.028],
    [L.rCord * 1.12, 0.038],
    [0, 0.038]
  ], 14);
  const cordBoot = markNamedPart(makeMesh('glue_gun_cord_boot', cordBootGeo, matGrip));
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(0, L.gripBaseH + 0.012, L.gripBaseZ - L.gripBaseD * 0.44);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordStartZ = L.gripBaseZ - L.gripBaseD * 0.44 - 0.030;
  const cordGeo = makeTaperedTube([
    [0, L.gripBaseH + 0.012, cordStartZ + 0.006],
    [0, 0.018, cordStartZ - 0.034],
    [0.022, L.rCord, cordStartZ - 0.072],
    [0.056, L.rCord, cordStartZ - 0.064],
    [0.068, L.rCord, cordStartZ - 0.028]
  ], L.rCord, 18, 10, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('glue_gun_power_cord', cordGeo, matTrim));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 7. Housing Clamshell Screws (3 per side for 360-degree polish)
  const screwGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const screwCoords = [
    [L.barrelY + 0.024, L.barrelRearZ + 0.032],
    [L.barrelY - 0.022, L.gripTopZ + 0.018],
    [0.052, L.gripBaseZ + 0.004]
  ];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [idx, [sy, sz]] of screwCoords.entries()) {
      const halfSpan = idx === 2 ? L.gripW * 0.5 : L.barrelW * 0.5;
      const screw = makeMesh(`glue_gun_screw_${sideTag}_${idx + 1}`, screwGeo, matChrome);
      screw.scale.set(0.55, 1, 1);
      screw.position.set(sx * (halfSpan + 0.001), sy, sz);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 8. Articulated Squeeze Trigger (hinge_mechanism primary pivot)
  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerHingeY, L.triggerHingeZ], {
    role: 'trigger_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 26] },
    defaultOpenRatio: triggerPull
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_pull_offset', { rot: [triggerPull * 0.36, 0, 0] });

  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012, 0.014],
    [0.012, 0.014],
    [0.024, -0.028],
    [0.018, -0.062],
    [0.024, -0.088],
    [0.008, -0.092],
    [-0.006, -0.054],
    [-0.010, -0.018]
  ], 0.024, 0.004, { axis: 'x', cornerRadius: 0.006, bevelSegments: 2 }), 0.12);
  const triggerMesh = markNamedPart(makeMesh('glue_gun_trigger', triggerGeo, matBoot));
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  for (let ri = 0; ri < 3; ri++) {
    const ribGeo = makeRoundedBox(0.026, 0.005, 0.005, 0.002, 1, 2.5);
    const rib = makeMesh(`glue_gun_trigger_rib_${ri + 1}`, ribGeo, matTrim);
    rib.position.set(0, -0.030 - ri * 0.020, 0.021);
    triggerOffset.add(rib);
    ribGeo.dispose();
  }

  // 9. Optional Articulated Wire Kickstand (grounded flush at y = 0)
  if (L.hasWireStand) {
    const lugHalfW = L.barrelW * 0.5 + 0.004;
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const lugGeo = makeRoundedBox(0.014, 0.024, 0.024, 0.004, 1, 2.4);
      const lug = markNamedPart(makeMesh(`glue_gun_stand_lug_${sideTag}`, lugGeo, matTrim));
      lug.position.set(sx * (lugHalfW - 0.003), L.standHingeY + 0.004, L.standHingeZ);
      animGroup.add(lug);
      lugGeo.dispose();
    }

    const standPivot = markNamedPart(mountPivotAtLocal('stand_pivot', animGroup, [0, L.standHingeY, L.standHingeZ], {
      role: 'stand_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-80, 0] },
      defaultOpenRatio: 0
    }));
    const standOffset = makeOffsetGroup(standPivot, 'stand_fold_offset', { rot: [0, 0, 0] });

    const footY = -(L.standHingeY - L.rFootSleeve);
    const footHalfW = lugHalfW + 0.024;
    const wireGeo = makeTaperedTube([
      [-lugHalfW + 0.006, 0, 0],
      [-lugHalfW - 0.006, 0, 0],
      [-footHalfW, footY * 0.58, 0.016],
      [-footHalfW, footY, 0.028],
      [-footHalfW * 0.52, footY, 0.032],
      [footHalfW * 0.52, footY, 0.032],
      [footHalfW, footY, 0.028],
      [footHalfW, footY * 0.58, 0.016],
      [lugHalfW + 0.006, 0, 0],
      [lugHalfW - 0.006, 0, 0]
    ], L.rWire, 26, 10, { capEnds: true });
    const wireMesh = markNamedPart(makeMesh('glue_gun_wire_stand', wireGeo, matChrome));
    standOffset.add(wireMesh);
    wireGeo.dispose();

    const sleeveGeo = makeRoundedBox(0.024, L.rFootSleeve * 2.0, L.rFootSleeve * 2.0, 0.004, 1, 2.5);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const sleeve = markNamedPart(makeMesh(`glue_gun_stand_foot_${sideTag}`, sleeveGeo, matGrip));
      sleeve.position.set(sx * (footHalfW * 0.72), footY, 0.030);
      standOffset.add(sleeve);
    }
    sleeveGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('grip', animGroup, [0, 0.095, (L.gripBaseZ + L.gripTopZ) * 0.5], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('muzzle_fx', animGroup, [0, L.barrelY + 0.002, L.nozzleTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelY + 0.004, L.barrelRearZ], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barrelY + L.barrelH * 0.50 + 0.012, (L.barrelRearZ + L.barrelFrontZ) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([barrelMesh, bootMesh, nozzleMesh], {
    name: 'col_glue_gun_barrel', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider([gripMesh, baseFoot, rubberPad], {
    name: 'col_glue_gun_grip', type: 'box', parentNode: animGroup, layer: 'prop'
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