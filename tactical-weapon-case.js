// Asset: tactical_weapon_case | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hard-shell tactical weapon transport case with hinged ribbed lid, throw latches, purge valve, biometric seal lock & modular foam loadout.

export const meta = {
  id: 'tactical_weapon_case',
  name: 'Tactical Weapon Case',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'weapon_case', 'hardcase', 'supply', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Primary padded foam bay for mounting a rifle, carbine, or tactical equipment',
    slot_1: 'Left interior foam cutout for spare magazines, optics, or tactical pickups',
    slot_2: 'Right interior foam cutout for suppressors, tools, or compact battery cells',
    top_stack: 'Ribbed top lid surface for stacking ammo tins, radios, or additional cases'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'stealth_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseLength: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    latchCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasFoamLoadout: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Field Case',
      values: { colorway: 'olive_drab', accentColor: '', caseLength: 1.12, latchCount: 3, hasFoamLoadout: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Carbine Case',
      values: { colorway: 'stealth_black', accentColor: '', caseLength: 0.85, latchCount: 2, hasFoamLoadout: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Desert Ops Case',
      values: { colorway: 'desert_tan', accentColor: '', caseLength: 1.35, latchCount: 4, hasFoamLoadout: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Spec-Ops Seal Case',
      values: { colorway: 'stealth_black', accentColor: '#00E5FF', caseLength: 1.12, latchCount: 4, hasFoamLoadout: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Medium Recon Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', caseLength: 1.00, latchCount: 2, hasFoamLoadout: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'field_comms_radio',
    'portable_gear_locker',
    'armory_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'stealth_black'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseLength = clamp(options.caseLength, 0.85, 1.35, 1.12);
  const latchCount = clampInt(options.latchCount, 2, 4, 3);
  const hasFoamLoadout = options.hasFoamLoadout !== undefined ? Boolean(options.hasFoamLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, caseLength, latchCount, hasFoamLoadout, openAmount, nightMode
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
    olive_drab:    { shell: '#4E5B45', rib: '#3B4534', rubber: '#262A2E', steel: '#B4BEC8', darkMetal: '#373E47', foam: '#2C3036', led: '#39FF88', stencil: '#E6B84C' },
    desert_tan:    { shell: '#B69A72', rib: '#937A56', rubber: '#322C26', steel: '#BCC4CC', darkMetal: '#443F39', foam: '#302E2C', led: '#FF9E2C', stencil: '#2C261F' },
    stealth_black: { shell: '#363C44', rib: '#272C33', rubber: '#1D2126', steel: '#AEB9C6', darkMetal: '#2B313A', foam: '#23272D', led: '#00E5FF', stencil: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);
  const caseW = caseLength;
  const caseD = 0.44;
  const footH = 0.024;
  const baseH = 0.145;
  const lidH = 0.072;
  const wallT = 0.036;
  const innerW = caseW - wallT * 2;
  const innerD = caseD - wallT * 2;
  const baseFloorY = footH + baseH * 0.24;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const rWheel = 0.032;
  const rValve = 0.022;
  const rPin = 0.008;
  const rCanister = 0.022;

  const L = strictLayout({
    smooth, caseW, caseD, footH, baseH, lidH, wallT,
    innerW, innerD, baseFloorY, lidHingeY, lidHingeZ,
    rWheel, rValve, rPin, rCanister, latchCount
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRib = makeMat('mat_case_rib', 'secondary_trim', {
    color: pal.rib, roughness: 0.54, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_case_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_case_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_case_lens', 'glass_clear', {
    color: '#6EC8F5', roughness: 0.10, metalness: 0.22,
    transparent: true, opacity: 0.72, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const nextLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_rib) matByName.mat_case_rib.color.set(p.rib);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_case_steel) matByName.mat_case_steel.color.set(p.steel);
    if (matByName.mat_case_dark_metal) matByName.mat_case_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(nextLed);
      setDayEmissive(matByName.mat_case_led, nextLed, 0.22);
      setNightEmissive(matByName.mat_case_led, nextLed, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.76, 0.012, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.footH, 0.072, 0.009, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.baseH * 0.84, 0.064, 0.011, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.08), L.footH * 0.5, sz * (L.caseD * 0.5 - 0.065));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRib);
      bumper.position.set(sx * (L.caseW * 0.5 - 0.022), L.footH + L.baseH * 0.46, sz * (L.caseD * 0.5 - 0.022));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.018, 0.022, 0.016, 0.005, 1, L.smooth));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.022, L.caseD - 0.018, 0.005, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`case_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matRib);
    rim.position.set(0, L.lidHingeY - 0.012, sz * (L.caseD * 0.5 + 0.003));
    animGroup.add(rim);
  }
  for (const sx of [-1, 1]) {
    const rim = makeMesh(`case_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matRib);
    rim.position.set(sx * (L.caseW * 0.5 + 0.003), L.lidHingeY - 0.012, 0);
    animGroup.add(rim);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  const baseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.baseH * 0.72, 0.018, 0.006, 1, L.smooth));
  const ribSpanX = L.caseW * 0.36;
  for (let i = 0; i < L.latchCount; i++) {
    const t = L.latchCount === 1 ? 0.5 : i / (L.latchCount - 1);
    const rx = (t - 0.5) * 2 * ribSpanX;
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`case_base_rib_${i + 1}_${sz > 0 ? 'f' : 'b'}`, baseRibGeo, matRib);
      rib.position.set(rx, L.footH + L.baseH * 0.44, sz * (L.caseD * 0.5 + 0.004));
      animGroup.add(rib);
    }
  }
  baseRibGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.068, 0.024, 0.006, 2, L.smooth));
  const latchPinGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.062, 8);
  latchPinGeo.rotateZ(Math.PI / 2);
  const latchSpanX = L.caseW * 0.36;
  for (let i = 0; i < L.latchCount; i++) {
    const t = L.latchCount === 1 ? 0.5 : i / (L.latchCount - 1);
    const lx = (t - 0.5) * 2 * latchSpanX;
    if (L.latchCount === 3 && i === 1) {
      continue;
    }
    const lb = makeMesh(`case_latch_base_${i + 1}`, latchBaseGeo, matDarkMetal);
    lb.position.set(lx, L.lidHingeY - 0.044, L.caseD * 0.5 + 0.010);
    animGroup.add(lb);

    const pin = makeMesh(`case_latch_pin_${i + 1}`, latchPinGeo, matSteel);
    pin.position.set(lx, L.lidHingeY - 0.062, L.caseD * 0.5 + 0.018);
    animGroup.add(pin);
  }
  if (L.latchCount === 3) {
    for (const [idx, lx] of [[1, -L.caseW * 0.16], [2, L.caseW * 0.16]]) {
      const lb = makeMesh(`case_latch_inner_${idx}`, latchBaseGeo, matDarkMetal);
      lb.position.set(lx, L.lidHingeY - 0.044, L.caseD * 0.5 + 0.010);
      animGroup.add(lb);
    }
  }
  latchBaseGeo.dispose();
  latchPinGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.046, 0.026, 0.006, 1, L.smooth));
  const handleArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.024, 0.056, 0.005, 1, L.smooth));
  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168, 0.032, 0.030, 0.010, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const hMount = makeMesh(`front_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matRib);
    hMount.position.set(sx * 0.088, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.008);
    animGroup.add(hMount);

    const hArm = makeMesh(`front_handle_arm_${sx > 0 ? 'l' : 'r'}`, handleArmGeo, matDarkMetal);
    hArm.position.set(sx * 0.078, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.032);
    animGroup.add(hArm);
  }
  const frontGrip = markNamedPart(makeMesh('case_front_handle', handleGripGeo, matRubber));
  frontGrip.position.set(0, L.footH + L.baseH * 0.50, L.caseD * 0.5 + 0.056);
  animGroup.add(frontGrip);
  handleMountGeo.dispose();
  handleArmGeo.dispose();
  handleGripGeo.dispose();

  const sideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.042, 0.030, 0.006, 1, L.smooth));
  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.030, 0.148, 0.009, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const sm = makeMesh(`side_handle_mount_${sz > 0 ? 'f' : 'b'}`, sideMountGeo, matRib);
    sm.position.set(-L.caseW * 0.5 - 0.008, L.footH + L.baseH * 0.50, sz * 0.072);
    animGroup.add(sm);
  }
  const sideGrip = markNamedPart(makeMesh('case_side_handle', sideGripGeo, matRubber));
  sideGrip.position.set(-L.caseW * 0.5 - 0.036, L.footH + L.baseH * 0.50, 0);
  animGroup.add(sideGrip);
  sideMountGeo.dispose();
  sideGripGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0], [L.rValve, 0], [L.rValve, 0.010], [L.rValve * 0.78, 0.014],
    [L.rValve * 0.78, 0.022], [L.rValve * 0.45, 0.024], [0, 0.024]
  ], 14, null, 35);
  valveGeo.rotateX(Math.PI / 2);
  const purgeValve = markNamedPart(makeMesh('case_purge_valve', valveGeo, matSteel));
  purgeValve.position.set(L.caseW * 0.25, L.footH + L.baseH * 0.46, L.caseD * 0.5 + 0.002);
  animGroup.add(purgeValve);
  valveGeo.dispose();

  const lockBodyGeo = makeRecessedPanel(0.088, 0.056, 0.024, 0.012, 0.010, 0.004, { upAxis: '+z' });
  const lockModule = markNamedPart(makeMesh('case_biometric_lock', lockBodyGeo, matDarkMetal));
  lockModule.position.set(-L.caseW * 0.25, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.008);
  animGroup.add(lockModule);
  lockBodyGeo.dispose();

  const lockGlassGeo = makeRoundedBox(0.052, 0.024, 0.006, 0.002, 1, 2.6);
  const lockGlass = makeMesh('case_lock_scanner', lockGlassGeo, matLens, false);
  lockGlass.position.set(-L.caseW * 0.25, L.footH + L.baseH * 0.48, L.caseD * 0.5 + 0.016);
  animGroup.add(lockGlass);
  lockGlassGeo.dispose();

  const lockLedGeo = makeRoundedBox(0.058, 0.009, 0.008, 0.002, 1, 2.6);
  const lockLed = markNamedPart(makeMesh('case_status_led', lockLedGeo, matLed, false));
  lockLed.position.set(-L.caseW * 0.25, L.footH + L.baseH * 0.65, L.caseD * 0.5 + 0.018);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  const haspLoopGeo = new THREE.TorusGeometry(0.016, 0.0045, 8, 12);
  for (const sx of [-1, 1]) {
    const hasp = makeMesh(`case_padlock_hasp_${sx > 0 ? 'l' : 'r'}`, haspLoopGeo, matSteel);
    hasp.position.set(sx * (L.caseW * 0.44), L.lidHingeY - 0.016, L.caseD * 0.5 + 0.014);
    animGroup.add(hasp);
  }
  haspLoopGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.042, 0.026, 0.007, 1, L.smooth));
  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.082, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  for (const [idx, hx] of [[1, -L.caseW * 0.34], [2, 0], [3, L.caseW * 0.34]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${idx}`, hingeKnuckleGeo, matRib);
    knuckle.position.set(hx, L.lidHingeY - 0.004, L.lidHingeZ - 0.008);
    animGroup.add(knuckle);

    const hPin = makeMesh(`rear_hinge_pin_${idx}`, hingePinGeo, matSteel);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014);
    animGroup.add(hPin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.014], [L.rWheel, -0.014], [L.rWheel, 0.014], [0, 0.014]
  ], 14, null, 35);
  wheelGeo.rotateX(Math.PI / 2);
  const wheelGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.048, 0.044, 0.008, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const guard = makeMesh(`case_wheel_guard_${sz > 0 ? 'f' : 'b'}`, wheelGuardGeo, matRib);
    guard.position.set(L.caseW * 0.5 - 0.038, L.footH + 0.020, sz * (L.caseD * 0.5 - 0.048));
    animGroup.add(guard);

    const wh = makeMesh(`case_transport_wheel_${sz > 0 ? 'f' : 'b'}`, wheelGeo, matRubber);
    wh.position.set(L.caseW * 0.5 - 0.014, L.rWheel, sz * (L.caseD * 0.5 - 0.048));
    animGroup.add(wh);
  }
  wheelGeo.dispose();
  wheelGuardGeo.dispose();

  const matStencilFront = makeCanvasDecal('mat_case_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 24, 28, 0.72)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPEC-OPS // 07', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('case_front_stencil', baseMesh, matStencilFront, [0.18, 0.042], {
    face: '+z',
    offsetUV: [0, -0.042],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const foamFloorGeo = makeRoundedBox(L.innerW - 0.014, 0.024, L.innerD - 0.014, 0.005, 1, 2.6);
  const foamFloor = markNamedPart(makeMesh('case_foam_floor', foamFloorGeo, matFoam));
  foamFloor.position.set(0, L.baseFloorY + 0.012, 0);
  animGroup.add(foamFloor);
  foamFloorGeo.dispose();

  if (hasFoamLoadout) {
    const trayH = 0.068;
    const trayGeo = makeRecessedPanel(L.innerW - 0.018, trayH, L.innerD - 0.018, 0.036, trayH * 0.68, 0.006, { upAxis: '+y' });
    const foamTray = markNamedPart(makeMesh('case_foam_tray', trayGeo, matFoam));
    foamTray.position.set(0, L.baseFloorY + 0.024 + trayH * 0.5, 0);
    animGroup.add(foamTray);
    trayGeo.dispose();

    const bayY = L.baseFloorY + 0.046;
    const recvW = Math.min(L.innerW * 0.34, 0.34);
    const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(recvW, 0.042, 0.088, 0.007, 2, 2.55));
    const receiver = markNamedPart(makeMesh('loadout_receiver', recvGeo, matDarkMetal));
    receiver.position.set(-0.04, bayY + 0.021, -0.025);
    animGroup.add(receiver);
    recvGeo.dispose();

    const barrelLen = Math.min(L.innerW * 0.32, 0.34);
    const barrelGeo = makeLatheProfile([
      [0, 0], [0.016, 0], [0.016, barrelLen * 0.72], [0.011, barrelLen * 0.75],
      [0.011, barrelLen], [0, barrelLen]
    ], 12, null, 35);
    barrelGeo.rotateZ(-Math.PI / 2);
    const barrel = markNamedPart(makeMesh('loadout_barrel', barrelGeo, matSteel));
    barrel.position.set(-0.04 + recvW * 0.48, bayY + 0.024, -0.025);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.038, 0.072, 0.008, 1, 2.55));
    const stock = makeMesh('loadout_stock', stockGeo, matRib);
    stock.position.set(-0.04 - recvW * 0.5 - 0.072, bayY + 0.020, -0.025);
    animGroup.add(stock);
    stockGeo.dispose();

    const opticGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, 0.034, 0.042, 0.006, 1, 2.5));
    const optic = makeMesh('loadout_optic', opticGeo, matDarkMetal);
    optic.position.set(-0.03, bayY + 0.020, 0.072);
    animGroup.add(optic);
    opticGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.008, 10);
    lensGeo.rotateZ(Math.PI / 2);
    const opticLens = makeMesh('loadout_optic_lens', lensGeo, matLens, false);
    opticLens.position.set(0.015, bayY + 0.020, 0.072);
    animGroup.add(opticLens);
    lensGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.026, 0.098, 0.006, 1, 2.5));
    for (const [mi, mx] of [[1, -L.innerW * 0.30], [2, -L.innerW * 0.19]]) {
      const mag = makeMesh(`loadout_mag_${mi}`, magGeo, matDarkMetal);
      mag.position.set(mx, bayY + 0.016, 0.078);
      animGroup.add(mag);
    }
    magGeo.dispose();

    const canisterGeo = makeLatheProfile([
      [0, 0], [L.rCanister, 0], [L.rCanister, 0.16], [L.rCanister * 0.72, 0.168], [0, 0.168]
    ], 12, null, 35);
    canisterGeo.rotateZ(-Math.PI / 2);
    const canister = markNamedPart(makeMesh('loadout_canister', canisterGeo, matDarkMetal));
    canister.position.set(L.innerW * 0.16, bayY + 0.022, 0.076);
    animGroup.add(canister);
    canisterGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.68, 0.012, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.lidH * 0.82, 0.064, 0.010, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matRib);
      lc.position.set(sx * (L.caseW * 0.5 - 0.022), L.lidH * 0.52, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.022));
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  const topRibCount = L.latchCount + 2;
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040, 0.016, L.caseD * 0.84, 0.005, 1, L.smooth));
  const topSpanX = L.caseW * 0.39;
  for (let i = 0; i < topRibCount; i++) {
    const t = i / (topRibCount - 1);
    const rx = (t - 0.5) * 2 * topSpanX;
    const rib = makeMesh(`lid_top_rib_${i + 1}`, topRibGeo, matRib);
    rib.position.set(rx, L.lidH + 0.005, L.caseD * 0.5);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050, 0.062, 0.022, 0.006, 2, L.smooth));
  for (let i = 0; i < L.latchCount; i++) {
    const t = L.latchCount === 1 ? 0.5 : i / (L.latchCount - 1);
    const lx = (t - 0.5) * 2 * latchSpanX;
    if (L.latchCount === 3 && i === 1) {
      continue;
    }
    const clasp = makeMesh(`lid_latch_clasp_${i + 1}`, claspGeo, matDarkMetal);
    clasp.position.set(lx, 0.018, L.caseD + 0.012);
    lidOffset.add(clasp);
  }
  if (L.latchCount === 3) {
    for (const [idx, lx] of [[1, -L.caseW * 0.16], [2, L.caseW * 0.16]]) {
      const clasp = makeMesh(`lid_latch_inner_${idx}`, claspGeo, matDarkMetal);
      clasp.position.set(lx, 0.018, L.caseD + 0.012);
      lidOffset.add(clasp);
    }
  }
  claspGeo.dispose();

  if (hasFoamLoadout) {
    const lidFoamGeo = makeRoundedBox(L.innerW - 0.020, 0.024, L.innerD - 0.020, 0.005, 1, 2.5);
    const lidFoam = markNamedPart(makeMesh('lid_foam_pad', lidFoamGeo, matFoam));
    lidFoam.position.set(0, L.lidH - 0.032, L.caseD * 0.5);
    lidOffset.add(lidFoam);
    lidFoamGeo.dispose();

    const waveGeo = makeRoundedBox(L.innerW - 0.044, 0.012, 0.022, 0.005, 1, 2.4);
    for (let w = 0; w < 5; w++) {
      const wz = L.caseD * 0.5 + (w - 2) * 0.062;
      const wave = makeMesh(`lid_foam_wave_${w + 1}`, waveGeo, matFoam);
      wave.position.set(0, L.lidH - 0.045, wz);
      lidOffset.add(wave);
    }
    waveGeo.dispose();
  }

  const matTopPlaque = makeCanvasDecal('mat_case_top_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TACTICAL CASE', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('IP67 // MIL-STD', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18, transparent: false });
  mountSurfaceDecal('case_top_plaque', lidMesh, matTopPlaque, [0.22, 0.11], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.baseFloorY + 0.052, -0.025], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.baseFloorY + 0.052, 0.075], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'ammo_quiver']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.22, L.baseFloorY + 0.052, 0.075], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_case_lid',
    type: 'box',
    parentNode: lidOffset,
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