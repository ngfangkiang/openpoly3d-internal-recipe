// Asset: upright_vacuum_unit | Pack: interior | OpenPoly3D V1.0 Recipe
// Upright cyclonic vacuum unit with reclining spine, hinged clear dustbin, spinning brushroll, and optional tool caddy.

export const meta = {
  id: 'upright_vacuum_unit',
  name: 'Upright Vacuum Unit',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reclining_handle', 'openable_dustbin', 'customizable_colorway'],
  sceneTags: ['interior', 'appliance', 'vacuum', 'cleaning', 'modern', 'home', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the clear cyclonic dustbin canister for filter cores or debris props',
    slot_1: 'Side accessory caddy clip on the upright wand for crevice or brush attachments',
    top_stack: 'Top of the hinged dustbin lid for status signifiers or small attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_coral',
      options: ['titanium_coral', 'arctic_mint', 'obsidian_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.94,
      max: 1.26,
      step: 0.04
    },
    hasAccessoryCaddy: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Titanium Coral Upright',
      values: { colorway: 'titanium_coral', accentColor: '', unitHeight: 1.10, hasAccessoryCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Slim',
      values: { colorway: 'arctic_mint', accentColor: '', unitHeight: 0.94, hasAccessoryCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Obsidian Open',
      values: { colorway: 'obsidian_cobalt', accentColor: '', unitHeight: 1.26, hasAccessoryCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night LED Sweep',
      values: { colorway: 'obsidian_cobalt', accentColor: '#00E5FF', unitHeight: 1.14, hasAccessoryCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Coral Unit',
      values: { colorway: 'titanium_coral', accentColor: '#FF9E2C', unitHeight: 1.06, hasAccessoryCaddy: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cordless_handheld_vac',
    'robot_floor_cleaner',
    'modern_laundry_hamper',
    'rolling_utility_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_coral', 'arctic_mint', 'obsidian_cobalt'], 'titanium_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitHeight = clamp(options.unitHeight, 0.94, 1.26, 1.10);
  const hasAccessoryCaddy = options.hasAccessoryCaddy !== undefined ? Boolean(options.hasAccessoryCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitHeight, hasAccessoryCaddy, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    titanium_coral:  { body: '#D4DAE2', trim: '#3B424D', rubber: '#262A30', metal: '#B8C4D0', accent: '#E85A4F', glow: '#00E5FF' },
    arctic_mint:     { body: '#EEF3F7', trim: '#46525E', rubber: '#2C333B', metal: '#C6D1DC', accent: '#3BB89B', glow: '#5CE1E6' },
    obsidian_cobalt: { body: '#363D48', trim: '#252A32', rubber: '#1C2026', metal: '#9AA8B8', accent: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_coral;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const unitH = unitHeight * S;
  const headW = 0.34 * S;
  const headH = 0.088 * S;
  const headD = 0.25 * S;
  const headCenterZ = 0.04 * S;
  const rWheel = 0.068 * S;
  const wheelW = 0.036 * S;
  const wheelX = headW * 0.48;
  const wheelZ = headCenterZ - headD * 0.44;
  const reclineY = headH * 0.72;
  const reclineZ = headCenterZ - headD * 0.22;
  const spineH = unitH - reclineY;
  const motorW = 0.165 * S;
  const motorH = 0.175 * S;
  const motorD = 0.155 * S;
  const motorY = 0.115 * S;
  const rBin = 0.082 * S;
  const binH = 0.275 * S;
  const binBotY = motorY + motorH * 0.52;
  const binCenterY = binBotY + binH * 0.5;
  const binZ = 0.042 * S;
  const lidHingeY = binBotY + binH;
  const lidHingeZ = binZ - rBin * 0.88;
  const rBrush = 0.024 * S;
  const rWand = 0.017 * S;
  const rGrip = 0.018 * S;
  const rHose = 0.020 * S;
  const smoothG2 = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, unitH, headW, headH, headD, headCenterZ, rWheel, wheelW, wheelX, wheelZ,
    reclineY, reclineZ, spineH, motorW, motorH, motorD, motorY,
    rBin, binH, binBotY, binCenterY, binZ, lidHingeY, lidHingeZ,
    rBrush, rWand, rGrip, rHose, smoothG2, hasAccessoryCaddy
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_vac_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.32, metalness: 0.14, clearcoat: 0.28, clearcoatRoughness: 0.26
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.09, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_vac_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  const matUiScreen = makeCanvasDecal('mat_vac_ui_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 46, -Math.PI * 0.78, Math.PI * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2F4FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTO', w * 0.5, h * 0.47, w - 44);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('94% CYCLONE', w * 0.5, h * 0.76, w - 36);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#38BDF8' : '#334155';
      ctx2d.fillRect(38 + i * 48, h - 40, 36, 14);
    }
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });

  const matHeadBadge = makeCanvasDecal('mat_vac_head_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AERO-V10', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 96, transparent: false, roughness: 0.28, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_coral;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_accent) matByName.mat_vac_accent.color.set(aHex);
    if (matByName.mat_vac_led) {
      matByName.mat_vac_led.color.set(gHex);
      setDayEmissive(matByName.mat_vac_led, gHex, 0.22);
      setNightEmissive(matByName.mat_vac_led, gHex, 1.48);
    }
    if (matByName.mat_vac_ui_screen) {
      setDayEmissive(matByName.mat_vac_ui_screen, gHex, 0.18);
      setNightEmissive(matByName.mat_vac_ui_screen, gHex, 0.95);
    }
  });

  // ---- 1. Floor Nozzle Head Assembly (Base resting on y = 0) ----
  const headMainGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, L.smoothG2, 0.92);
  const headMain = markNamedPart(makeMesh('vacuum_floor_head', headMainGeo, matBody));
  headMain.position.set(0, L.headH * 0.5 + 0.008 * S, L.headCenterZ);
  animGroup.add(headMain);
  headMainGeo.dispose();

  const solePlateGeo = makeRoundedBox(L.headW * 0.92, 0.016 * S, L.headD * 0.88, 0.006 * S, 1, 2.6);
  const solePlate = makeMesh('vacuum_sole_plate', solePlateGeo, matTrim);
  solePlate.position.set(0, 0.008 * S, L.headCenterZ);
  animGroup.add(solePlate);
  solePlateGeo.dispose();

  const bumperGeo = makeRoundedBox(L.headW + 0.016 * S, 0.026 * S, 0.048 * S, 0.012 * S, 2, 2.4);
  const frontBumper = markNamedPart(makeMesh('vacuum_front_bumper', bumperGeo, matRubber));
  frontBumper.position.set(0, 0.028 * S, L.headCenterZ + L.headD * 0.5 - 0.012 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  const brushBayGeo = makeRecessedPanel(L.headW * 0.78, 0.032 * S, 0.088 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
  const brushBay = makeMesh('vacuum_brush_bay', brushBayGeo, matTrim);
  brushBay.position.set(0, L.headH - 0.004 * S, L.headCenterZ + L.headD * 0.16);
  animGroup.add(brushBay);
  brushBayGeo.dispose();

  const brushPivot = markNamedPart(mountPivotAtLocal('brushroll_pivot', animGroup, [0, L.headH * 0.62, L.headCenterZ + L.headD * 0.16], {
    role: 'brushroll_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'x' }
  }));
  const rollerLen = L.headW * 0.68;
  const rollerCoreGeo = makeLatheProfile([[0, -rollerLen * 0.5], [L.rBrush * 0.68, -rollerLen * 0.5], [L.rBrush * 0.68, rollerLen * 0.5], [0, rollerLen * 0.5]], 10);
  const rollerCore = makeMesh('vacuum_brush_core', rollerCoreGeo, matMetal);
  rollerCore.rotation.z = Math.PI * 0.5;
  brushPivot.add(rollerCore);
  rollerCoreGeo.dispose();

  const bristleGeo = makeRoundedBox(rollerLen * 0.88, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (let bi = 0; bi < 4; bi++) {
    const ang = bi * Math.PI * 0.5;
    const bristle = makeMesh(`vacuum_bristle_bar_${bi + 1}`, bristleGeo, bi % 2 === 0 ? matAccent : matRubber);
    bristle.position.set(0, Math.cos(ang) * L.rBrush * 0.78, Math.sin(ang) * L.rBrush * 0.78);
    bristle.rotation.x = ang;
    brushPivot.add(bristle);
  }
  bristleGeo.dispose();

  const brushWinGeo = makeRoundedBox(L.headW * 0.74, 0.014 * S, 0.078 * S, 0.006 * S, 2, 2.4);
  const brushWin = markNamedPart(makeMesh('vacuum_brush_window', brushWinGeo, matGlass, false));
  brushWin.position.set(0, L.headH + 0.008 * S, L.headCenterZ + L.headD * 0.16);
  animGroup.add(brushWin);
  brushWinGeo.dispose();

  const headlightGeo = makeRoundedBox(L.headW * 0.58, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const headlight = markNamedPart(makeMesh('vacuum_led_headlight', headlightGeo, matLed, false));
  headlight.position.set(0, 0.056 * S, L.headCenterZ + L.headD * 0.5 + 0.004 * S);
  animGroup.add(headlight);
  headlightGeo.dispose();

  mountSurfaceDecal('vacuum_head_brand_decal', headMain, matHeadBadge, [0.11 * S, 0.036 * S], {
    face: '+y', offsetUV: [0, 0.055 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric foot-release pedal on rear-left (+X) of nozzle head
  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const releasePedal = markNamedPart(makeMesh('vacuum_release_pedal', pedalGeo, matAccent));
  releasePedal.position.set(L.headW * 0.28, L.headH * 0.76, L.headCenterZ - L.headD * 0.44);
  releasePedal.rotation.x = 0.24;
  animGroup.add(releasePedal);
  pedalGeo.dispose();

  // Rear axle bridge & twin articulated wheels touching y = 0
  makeStrutBetween('vacuum_rear_axle', [-L.wheelX, L.rWheel, L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], 0.014 * S, matMetal, {
    parent: animGroup, embed: 0.012 * S
  });
  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.88, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.88, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 16);
  const rimGeo = makeLatheProfile([
    [0, -L.wheelW * 0.54], [L.rWheel * 0.62, -L.wheelW * 0.54], [L.rWheel * 0.62, L.wheelW * 0.54], [0, L.wheelW * 0.54]
  ], 12);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.58], [L.rWheel * 0.28, -L.wheelW * 0.58], [L.rWheel * 0.28, L.wheelW * 0.58], [0, L.wheelW * 0.58]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const tire = makeMesh(`vacuum_tire_${tag}`, tireGeo, matRubber);
    tire.rotation.z = Math.PI * 0.5;
    const rim = makeMesh(`vacuum_rim_${tag}`, rimGeo, matMetal);
    rim.rotation.z = Math.PI * 0.5;
    const hub = makeMesh(`vacuum_hub_${tag}`, hubGeo, matAccent);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(tire, rim, hub);
  }
  tireGeo.dispose(); rimGeo.dispose(); hubGeo.dispose();

  // Swivel yoke collar connecting nozzle head to reclining body
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.088 * S, 0.016 * S, 2, 2.4));
  const yokeMesh = makeMesh('vacuum_swivel_yoke', yokeGeo, matTrim);
  yokeMesh.position.set(0, L.reclineY, L.reclineZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // ---- 2. Reclining Upright Body & Spine (`lever_pivot` at yoke axis) ----
  const reclinePivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.reclineY, L.reclineZ], {
    role: 'handle_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-58, 0] }, defaultOpenRatio: openAmount * 0.35
  }));
  const reclineOff = makeOffsetGroup(reclinePivot, 'recline_offset', { rot: [-openAmount * 0.24, 0, 0] });

  // Lower motor pod housing + side exhaust louver recesses
  const motorGeo = makeRoundedBox(L.motorW, L.motorH, L.motorD, 0.028 * S, 2, L.smoothG2, 0.94);
  const motorMesh = markNamedPart(makeMesh('vacuum_motor_pod', motorGeo, matBody));
  motorMesh.position.set(0, L.motorY, 0.008 * S);
  reclineOff.add(motorMesh);
  motorGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(0.022 * S, L.motorH * 0.54, L.motorD * 0.52, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const vent = makeMesh(`vacuum_motor_vent_${tag}`, ventGeo, matTrim);
    vent.position.set(sgn * (L.motorW * 0.5 + 0.002 * S), L.motorY, 0.008 * S);
    reclineOff.add(vent);
    ventGeo.dispose();
  }

  // Rear HEPA exhaust grille for back_34 richness
  const rearGrilleGeo = makeRecessedPanel(L.motorW * 0.62, L.motorH * 0.52, 0.022 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const rearGrille = makeMesh('vacuum_rear_hepa_grille', rearGrilleGeo, matTrim);
  rearGrille.position.set(0, L.motorY, -L.motorD * 0.5 + 0.006 * S);
  reclineOff.add(rearGrille);
  rearGrilleGeo.dispose();

  // Twin brushed aluminum structural spine rails + central rear backbone
  const wandTopY = L.spineH - 0.145 * S;
  const spineCoreGeo = makeRoundedBox(0.068 * S, wandTopY - L.motorY, 0.056 * S, 0.014 * S, 2, 2.4);
  const spineCore = markNamedPart(makeMesh('vacuum_spine_column', spineCoreGeo, matTrim));
  spineCore.position.set(0, (wandTopY + L.motorY) * 0.5, -0.042 * S);
  reclineOff.add(spineCore);
  spineCoreGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`vacuum_rail_${tag}`, [sgn * 0.048 * S, L.motorY + 0.04 * S, -0.022 * S], [sgn * 0.042 * S, wandTopY, -0.022 * S], L.rWand, matMetal, {
      parent: reclineOff, embed: 0.015 * S
    });
  }

  // Rear cord-wrap hooks + wrapped power cord detail (BACK 3/4 view)
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.020 * S, 0.036 * S], [-0.020 * S, 0.036 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const upperHookY = wandTopY - 0.12 * S;
  const lowerHookY = L.motorY + L.motorH * 0.55;
  const upperHook = makeMesh('vacuum_cord_hook_top', hookGeo, matAccent);
  upperHook.position.set(0, upperHookY, -0.078 * S);
  const lowerHook = makeMesh('vacuum_cord_hook_bot', hookGeo, matAccent);
  lowerHook.position.set(0, lowerHookY, -0.078 * S);
  lowerHook.rotation.z = Math.PI;
  reclineOff.add(upperHook, lowerHook);
  hookGeo.dispose();

  const cordLoopGeo = makeTaperedTube([
    [0.014 * S, lowerHookY, -0.084 * S], [0.026 * S, (lowerHookY + upperHookY) * 0.5, -0.088 * S],
    [0.014 * S, upperHookY + 0.022 * S, -0.084 * S], [-0.014 * S, upperHookY + 0.022 * S, -0.084 * S],
    [-0.026 * S, (lowerHookY + upperHookY) * 0.5, -0.088 * S], [-0.014 * S, lowerHookY, -0.084 * S]
  ], 0.007 * S, 20, 8, { closed: true });
  const cordLoop = makeMesh('vacuum_wrapped_cord', cordLoopGeo, matRubber);
  reclineOff.add(cordLoop);
  cordLoopGeo.dispose();

  // ---- 3. Clear Cyclonic Dustbin Canister & Hinged Top Lid (`lid_pivot`) ----
  const binCradleGeo = makeLatheProfile([
    [0, 0], [L.rBin * 1.06, 0], [L.rBin * 1.08, 0.026 * S], [L.rBin * 0.96, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const binCradle = makeMesh('vacuum_bin_cradle', binCradleGeo, matTrim);
  binCradle.position.set(0, L.binBotY - 0.014 * S, L.binZ);
  reclineOff.add(binCradle);
  binCradleGeo.dispose();

  // Opaque internal multi-cone cyclonic core + metallic mesh shroud
  const cycloneGeo = makeLatheProfile([
    [0, 0], [L.rBin * 0.42, 0], [L.rBin * 0.42, L.binH * 0.14],
    [L.rBin * 0.30, L.binH * 0.36], [L.rBin * 0.64, L.binH * 0.68],
    [L.rBin * 0.68, L.binH * 0.92], [0, L.binH * 0.92]
  ], 16);
  const cycloneCore = markNamedPart(makeMesh('vacuum_cyclone_core', cycloneGeo, matAccent));
  cycloneCore.position.set(0, L.binBotY + 0.014 * S, L.binZ);
  reclineOff.add(cycloneCore);
  cycloneGeo.dispose();

  const filterMeshGeo = makeLatheProfile([
    [0, 0], [L.rBin * 0.52, 0], [L.rBin * 0.52, L.binH * 0.42], [0, L.binH * 0.42]
  ], 14);
  const filterShroud = makeMesh('vacuum_filter_shroud', filterMeshGeo, matMetal);
  filterShroud.position.set(0, L.binBotY + L.binH * 0.24, L.binZ);
  reclineOff.add(filterShroud);
  filterMeshGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(L.rBin * 0.72, 0.007 * S, 8, 20);
  const statusRing = makeMesh('vacuum_cyclone_led_ring', statusRingGeo, matLed, false);
  statusRing.rotation.x = Math.PI * 0.5;
  statusRing.position.set(0, L.binBotY + L.binH * 0.86, L.binZ);
  reclineOff.add(statusRing);
  statusRingGeo.dispose();

  // Clear outer dustbin cylinder (FrontSide, depthWrite: false)
  const binGlassGeo = makeLatheProfile([
    [L.rBin * 0.94, 0], [L.rBin, 0.018 * S], [L.rBin, L.binH - 0.016 * S], [L.rBin * 0.96, L.binH]
  ], 22);
  const binGlass = markNamedPart(makeMesh('vacuum_dustbin_glass', binGlassGeo, matGlass, false));
  binGlass.position.set(0, L.binBotY, L.binZ);
  reclineOff.add(binGlass);
  binGlassGeo.dispose();

  // Chunky front canister carry handle
  const binHandleGeo = makeTaperedTube([
    [0, L.binBotY + L.binH * 0.20, L.binZ + L.rBin - 0.008 * S],
    [0, L.binBotY + L.binH * 0.26, L.binZ + L.rBin + 0.044 * S],
    [0, L.binBotY + L.binH * 0.74, L.binZ + L.rBin + 0.044 * S],
    [0, L.binBotY + L.binH * 0.80, L.binZ + L.rBin - 0.008 * S]
  ], 0.013 * S, 16, 8, { profile: 'strap', aspect: 1.4, widthHint: [1, 0, 0] });
  const binHandle = markNamedPart(makeMesh('vacuum_bin_handle', binHandleGeo, matBody));
  reclineOff.add(binHandle);
  binHandleGeo.dispose();

  // Hinged dustbin lid (`lid_pivot` at upper-rear rim of canister)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', reclineOff, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const lidCenterZ = L.rBin * 0.88;

  const lidCapGeo = makeLatheProfile([
    [0, 0], [L.rBin * 1.04, 0], [L.rBin * 1.05, 0.022 * S],
    [L.rBin * 0.92, 0.046 * S], [L.rBin * 0.56, 0.058 * S], [0, 0.058 * S]
  ], 20);
  const lidCap = markNamedPart(makeMesh('vacuum_dustbin_lid', lidCapGeo, matBody));
  lidCap.position.set(0, -0.006 * S, lidCenterZ);
  lidOff.add(lidCap);
  lidCapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  const lidLatch = makeMesh('vacuum_lid_latch', latchGeo, matAccent);
  lidLatch.position.set(0, 0.032 * S, lidCenterZ + L.rBin * 0.86);
  lidOff.add(lidLatch);
  latchGeo.dispose();

  // ---- 4. Upper Control Console & Ergonomic Loop Handle ----
  const consoleGeo = makeRoundedBox(0.118 * S, 0.132 * S, 0.082 * S, 0.018 * S, 2, L.smoothG2);
  const consoleMesh = markNamedPart(makeMesh('vacuum_control_console', consoleGeo, matBody));
  consoleMesh.position.set(0, wandTopY - 0.018 * S, -0.018 * S);
  reclineOff.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('vacuum_telemetry_display', consoleMesh, matUiScreen, [0.072 * S, 0.072 * S], {
    face: '+z', offsetUV: [0, 0.010 * S], surfaceOffset: 0.0045 * S, parent: reclineOff
  });

  const powerBtnGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const powerBtn = makeMesh('vacuum_power_button', powerBtnGeo, matAccent);
  powerBtn.rotation.x = Math.PI * 0.5;
  powerBtn.position.set(0, wandTopY - 0.058 * S, 0.024 * S);
  reclineOff.add(powerBtn);
  powerBtnGeo.dispose();

  // Sculpted D-loop ergonomic handle with soft rubber top grip
  const handleArchGeo = makeTaperedTube([
    [-0.042 * S, wandTopY + 0.018 * S, -0.022 * S],
    [-0.058 * S, wandTopY + 0.088 * S, -0.014 * S],
    [-0.032 * S, wandTopY + 0.136 * S, 0.004 * S],
    [0.032 * S, wandTopY + 0.136 * S, 0.004 * S],
    [0.058 * S, wandTopY + 0.088 * S, -0.014 * S],
    [0.042 * S, wandTopY + 0.018 * S, -0.022 * S]
  ], L.rGrip, 24, 10, { profile: 'round' });
  const handleArch = markNamedPart(makeMesh('vacuum_loop_handle', handleArchGeo, matBody));
  reclineOff.add(handleArch);
  handleArchGeo.dispose();

  const topGripGeo = makeTaperedTube([
    [-0.036 * S, wandTopY + 0.136 * S, 0.004 * S],
    [0, wandTopY + 0.141 * S, 0.008 * S],
    [0.036 * S, wandTopY + 0.136 * S, 0.004 * S]
  ], L.rGrip * 1.18, 12, 10, { profile: 'round' });
  const topGrip = makeMesh('vacuum_handle_grip', topGripGeo, matRubber);
  reclineOff.add(topGrip);
  topGripGeo.dispose();

  // ---- 5. Optional Side Accessory Caddy & Flex Hose (`hasAccessoryCaddy`) ----
  if (L.hasAccessoryCaddy) {
    // Corrugated flex hose arching cleanly on the right side (-X) from motor pod to upper wand clip
    const hoseGeo = makeTaperedTube([
      [-L.motorW * 0.44, L.motorY + 0.012 * S, -0.018 * S],
      [-L.motorW * 0.72, L.motorY + 0.14 * S, -0.055 * S],
      [-L.motorW * 0.68, L.binCenterY + 0.12 * S, -0.068 * S],
      [-0.068 * S, wandTopY - 0.14 * S, -0.044 * S],
      [-0.042 * S, wandTopY - 0.06 * S, -0.026 * S]
    ], L.rHose, 26, 10, { profile: 'round' });
    const flexHose = markNamedPart(makeMesh('vacuum_flex_hose', hoseGeo, matRubber));
    reclineOff.add(flexHose);
    hoseGeo.dispose();

    const hoseClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.4));
    const hoseClip = makeMesh('vacuum_hose_clip', hoseClipGeo, matAccent);
    hoseClip.position.set(-0.088 * S, L.binCenterY + 0.08 * S, -0.056 * S);
    reclineOff.add(hoseClip);
    hoseClipGeo.dispose();

    // Side tool caddy on the left side (+X) holding a crevice nozzle and upholstery brush
    const caddyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.058 * S, 0.010 * S, 1, 2.5));
    const caddyClip = markNamedPart(makeMesh('vacuum_tool_caddy', caddyGeo, matTrim));
    caddyClip.position.set(0.078 * S, L.binCenterY + 0.04 * S, -0.042 * S);
    reclineOff.add(caddyClip);
    caddyGeo.dispose();

    const creviceGeo = makeRoundedBox(0.022 * S, 0.21 * S, 0.032 * S, 0.006 * S, 1, 2.4, 0.55);
    const creviceTool = markNamedPart(makeMesh('vacuum_crevice_tool', creviceGeo, matBody));
    creviceTool.position.set(0.096 * S, L.binCenterY + 0.05 * S, -0.028 * S);
    reclineOff.add(creviceTool);
    creviceGeo.dispose();

    const brushHeadGeo = makeRoundedBox(0.034 * S, 0.085 * S, 0.052 * S, 0.008 * S, 1, 2.4);
    const uphBrush = makeMesh('vacuum_upholstery_brush', brushHeadGeo, matAccent);
    uphBrush.position.set(0.092 * S, L.binCenterY - 0.07 * S, -0.062 * S);
    reclineOff.add(uphBrush);
    brushHeadGeo.dispose();
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', reclineOff, [0, L.binCenterY, L.binZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', reclineOff, [0.098 * S, L.binCenterY + 0.04 * S, -0.042 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', lidOff, [0, 0.056 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(headMain, {
    name: 'col_vacuum_floor_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(reclineOff, {
    name: 'col_vacuum_upright_body',
    type: 'box',
    parentNode: reclineOff,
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