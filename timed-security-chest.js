// Asset: timed_security_chest | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow vaulted armored vault chest with digital countdown timer & security clamps

export const meta = {
  id: 'timed_security_chest',
  name: 'Timed Security Chest',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['security', 'chest', 'timer', 'vault', 'trigger', 'loot', 'scifi', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of padded interior bay for high-value loot, data cores, or glowing relics',
    slot_1: 'Left interior compartment slot for secondary pickups or power cells',
    slot_2: 'Right interior compartment slot for secondary pickups or power cells',
    top_stack: 'Top center of closed armored lid for stacking beacons, keycards, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'hazard_amber', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.22,
      step: 0.04
    },
    hasSecurityClamps: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Timed Vault',
      values: { colorway: 'tactical_slate', accentColor: '', chestWidth: 0.94, hasSecurityClamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Light Lockbox',
      values: { colorway: 'tactical_slate', accentColor: '', chestWidth: 0.74, hasSecurityClamps: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Hazard Supply Vault',
      values: { colorway: 'hazard_amber', accentColor: '', chestWidth: 1.22, hasSecurityClamps: true, openAmount: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Active Countdown Night Vault',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', chestWidth: 0.98, hasSecurityClamps: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unclamped Relay Case',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', chestWidth: 1.12, hasSecurityClamps: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'keycard_access_terminal',
    'laser_tripwire_emitter',
    'pressure_plate_switch',
    'armored_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'hazard_amber', 'cyber_obsidian'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.22, 0.94);
  const hasSecurityClamps = options.hasSecurityClamps !== undefined ? Boolean(options.hasSecurityClamps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasSecurityClamps, openAmount, nightMode, scale: scaleVal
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
    tactical_slate: { shell: '#4E5B6B', frame: '#2B313A', hardware: '#B6C2CE', lining: '#383E48', loot: '#E6B84C', glow: '#00E5FF' },
    hazard_amber:   { shell: '#C98A2E', frame: '#32363E', hardware: '#C4CDD6', lining: '#3D352E', loot: '#F2C14E', glow: '#FF9E2C' },
    cyber_obsidian: { shell: '#363C4A', frame: '#22262F', hardware: '#9AA8BA', lining: '#2B2F3B', loot: '#D4A24C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.58 * S;
  const footH = 0.040 * S;
  const wallThick = 0.056 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const linerH = 0.026 * S;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const timerW = Math.min(0.28 * S, baseW * 0.34);
  const timerH = 0.155 * S;
  const timerD = 0.044 * S;
  const timerY = footH + baseH * 0.56;
  const timerZ = baseD * 0.5 + timerD * 0.5 - 0.008 * S;
  const rRivet = 0.010 * S;
  const rHandleTube = 0.011 * S;
  const rCoreBase = 0.058 * S;
  const beaconH = hasSecurityClamps ? 0.048 * S : 0.012 * S;
  const smoothK = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, linerH, lidH, archH, lidHingeY, lidHingeZ,
    timerW, timerH, timerD, timerY, timerZ, rRivet, rHandleTube, rCoreBase, beaconH, smoothK
  });

  const matShell = makeMat('mat_chest_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.62, metalness: 0.14, hdrMetalness: 0.32,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_chest_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_chest_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLining = makeMat('mat_chest_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLoot = makeMat('mat_chest_loot', 'metal_hardware', {
    color: pal.loot, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_chest_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matEmissive = makeMat('mat_chest_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F3A52';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#132638';
    ctx2d.fillRect(24, 24, w - 48, 44);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-LOCK TIMER', 36, 46, w - 180);
    ctx2d.fillStyle = '#FF5A6E';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ARMED', w - 36, 46, 120);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 104px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('00:45', w * 0.5, h * 0.56, w - 56);
    const segs = 10;
    const barW = (w - 64) / segs;
    for (let i = 0; i < segs; i++) {
      ctx2d.fillStyle = i < 7 ? glowHex : '#1C2E40';
      ctx2d.fillRect(32 + i * barW + 4, h - 54, barW - 8, 22);
    }
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_security_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - h + 18, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIMED VAULT', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chest_shell) matByName.mat_chest_shell.color.set(p.shell);
    if (matByName.mat_chest_frame) matByName.mat_chest_frame.color.set(p.frame);
    if (matByName.mat_chest_hardware) matByName.mat_chest_hardware.color.set(p.hardware);
    if (matByName.mat_chest_lining) matByName.mat_chest_lining.color.set(p.lining);
    if (matByName.mat_chest_loot) matByName.mat_chest_loot.color.set(p.loot);
    if (matByName.mat_chest_emissive) {
      matByName.mat_chest_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_chest_emissive, gHex, 0.32);
      setNightEmissive(matByName.mat_chest_emissive, gHex, 1.45);
    }
    if (matByName.mat_timer_screen_decal) {
      setDayEmissive(matByName.mat_timer_screen_decal, '#FFFFFF', 0.38);
      setNightEmissive(matByName.mat_timer_screen_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Hollow Armored Base Cavity
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower skid rim + 4 shock-absorber corner feet + corner armor bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH + 0.012 * S, 0.12 * S, 0.012 * S, 2, L.smoothK));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.014 * S, 0.064 * S, 0.012 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${tagX}_${tagZ}`, footGeo, matFrame);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`chest_bumper_${tagX}_${tagZ}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(bumper);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`chest_rivet_${tagX}_${tagZ}_${ryIdx}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    // Side heavy grip mount & curved carry handle
    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.18 * S, 0.006 * S, 1, 2.6));
    const handlePlate = makeMesh(`chest_handle_plate_${tagX}`, handlePlateGeo, matFrame);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const handlePts = [
      [sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, -0.062 * S],
      [sx * (L.baseW * 0.5 + 0.044 * S), L.footH + L.baseH * 0.50, -0.056 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.footH + L.baseH * 0.46, 0],
      [sx * (L.baseW * 0.5 + 0.044 * S), L.footH + L.baseH * 0.50, 0.056 * S],
      [sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0.062 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandleTube, 14, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`chest_side_handle_${tagX}`, handleGeo, matHardware));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Rear Power/Cooling Plate & Hinge Knuckles (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.46, L.baseH * 0.52, 0.028 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('chest_rear_panel', rearBayGeo, matFrame));
  rearBay.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const ventBarGeo = makeRoundedBox(L.baseW * 0.34, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (const [vIdx, vyOff] of [[1, -0.042], [2, 0], [3, 0.042]]) {
    const vent = makeMesh(`chest_rear_vent_${vIdx}`, ventBarGeo, matHardware);
    vent.position.set(0, L.footH + L.baseH * 0.48 + vyOff * S, -L.baseD * 0.5 - 0.010 * S);
    animGroup.add(vent);
  }
  ventBarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.048 * S, 0.014 * S, 2, 2.4));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`chest_rear_hinge_${hIdx}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 2. Front Countdown Timer Console & Core Lock Affordance (+Z)
  const timerBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.timerW, L.timerH, L.timerD, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }
  ));
  const timerBezel = markNamedPart(makeMesh('chest_timer_console', timerBezelGeo, matFrame));
  timerBezel.position.set(0, L.timerY, L.timerZ);
  animGroup.add(timerBezel);
  timerBezelGeo.dispose();

  mountSurfaceDecal('chest_timer_screen', timerBezel, matTimerDecal, [L.timerW - 0.042 * S, L.timerH - 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const timerGlassGeo = makeRoundedBox(L.timerW - 0.040 * S, L.timerH - 0.040 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const timerGlass = makeMesh('chest_timer_glass', timerGlassGeo, matGlass, false);
  timerGlass.position.set(0, L.timerY, L.timerZ + L.timerD * 0.5 - 0.004 * S);
  animGroup.add(timerGlass);
  timerGlassGeo.dispose();

  // Front Keypad Strip below Timer
  const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timerW * 0.86, 0.046 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const keypad = makeMesh('chest_keypad_bar', keypadGeo, matFrame);
  keypad.position.set(0, L.timerY - L.timerH * 0.5 - 0.032 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(keypad);
  keypadGeo.dispose();

  const keyBtnGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let k = -2; k <= 2; k++) {
    const btn = makeMesh(`chest_key_btn_${k + 3}`, keyBtnGeo, k === 2 ? matEmissive : matHardware, false);
    btn.position.set(k * 0.036 * S, L.timerY - L.timerH * 0.5 - 0.032 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(btn);
  }
  keyBtnGeo.dispose();

  // Energy Lock Core Node (core_pivot standard contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.024 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.026 * S], [0.044 * S, 0.026 * S], [0.036 * S, -0.028 * S], [0, -0.042 * S], [-0.036 * S, -0.028 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockHousing = makeMesh('chest_lock_housing', lockHousingGeo, matHardware);
  lockHousing.position.set(0, 0, -0.012 * S);
  corePivot.add(lockHousing);
  lockHousingGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const coreGem = makeMesh('chest_lock_core', coreGemGeo, matEmissive, false);
  coreGem.position.set(0, 0, 0.004 * S);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 3. Interior Padded Foam Liner & Secured Vault Loot
  const linerGeo = makeRoundedBox(L.innerW - 0.014 * S, L.linerH, L.innerD - 0.014 * S, 0.008 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('chest_interior_liner', linerGeo, matLining));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5 + 0.002 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const trayY = L.cavityFloorY + L.linerH + 0.002 * S;
  const dataCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rCoreBase, 0],
    [L.rCoreBase, 0.024 * S],
    [L.rCoreBase * 0.78, 0.036 * S],
    [L.rCoreBase * 0.78, 0.112 * S],
    [L.rCoreBase, 0.124 * S],
    [L.rCoreBase, 0.148 * S],
    [L.rCoreBase * 0.62, 0.164 * S],
    [0, 0.164 * S]
  ], 16, null, 28);
  const dataCore = markNamedPart(makeMesh('chest_vault_datacore', dataCoreGeo, matLoot));
  dataCore.position.set(0, trayY - 0.004 * S, 0);
  animGroup.add(dataCore);
  dataCoreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCoreBase * 0.82, 0.012 * S, 8, 18);
  const coreRing = makeMesh('chest_datacore_ring', coreRingGeo, matEmissive, false);
  coreRing.rotation.x = Math.PI / 2;
  coreRing.position.set(0, trayY + 0.074 * S, 0);
  animGroup.add(coreRing);
  coreRingGeo.dispose();

  const ingotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, -0.022 * S], [0.072 * S, -0.022 * S], [0.056 * S, 0.024 * S], [-0.056 * S, 0.024 * S]],
    0.058 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const [iIdx, ix, iz, iyRot] of [[1, -L.innerW * 0.28, 0.02 * S, 0.18], [2, L.innerW * 0.28, -0.02 * S, -0.22]]) {
    const ingot = makeMesh(`chest_vault_ingot_${iIdx}`, ingotGeo, matLoot);
    ingot.position.set(ix, trayY + 0.020 * S, iz);
    ingot.rotation.y = iyRot;
    animGroup.add(ingot);
  }
  ingotGeo.dispose();

  // 4. Zeroed Hinged Hollow Vaulted Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH,
    { hollow: true, wallThickness: 0.036 * S }
  );
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin Hollow Armored Reinforcement Bands (zero VAULTED_HOLLOW_MISMATCH)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.072 * S, L.lidH + 0.016 * S, L.baseD + 0.022 * S, L.baseD * 0.96 + 0.022 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top Crown Plate & Top-Down Hazard Badge Decal
  const crownW = L.baseW * 0.44;
  const crownD = L.baseD * 0.42;
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.024 * S, crownD, 0.008 * S, 1, 2.6));
  const crownMesh = markNamedPart(makeMesh('chest_lid_crown', crownGeo, matFrame));
  crownMesh.position.set(0, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  mountSurfaceDecal('chest_top_badge', crownMesh, matBadgeDecal, [crownW * 0.84, crownD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Shoulder Status Light Strips on Lid Front
  const stripGeo = makeRoundedBox(0.095 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`chest_lid_led_${sx > 0 ? 'l' : 'r'}`, stripGeo, matEmissive, false);
    strip.position.set(sx * (L.baseW * 0.16), L.lidH * 0.62, L.baseD + 0.004 * S);
    lidOffset.add(strip);
  }
  stripGeo.dispose();

  // Center Biometric Hasp on Lid Front
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matHardware));
  hasp.position.set(0, 0.018 * S, L.baseD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 5. Conditional Heavy Security Clamps & Top Countdown Beacon (structure knob)
  if (hasSecurityClamps) {
    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.145 * S, 0.048 * S, 0.008 * S, 1, 2.6));
    const clampClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.044 * S, 0.008 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const fx = sx * (L.baseW * 0.30);

      // Lower Pneumatic Clamp Receiver on Base Front
      const clampBase = markNamedPart(makeMesh(`chest_clamp_base_${tag}`, clampBaseGeo, matFrame));
      clampBase.position.set(fx, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.018 * S);
      animGroup.add(clampBase);

      // Hydraulic Strut Cylinder bridging lower clamp to base shoulder
      makeStrutBetween(
        `chest_clamp_rod_${tag}`,
        [fx, L.lidHingeY - 0.125 * S, L.baseD * 0.5 + 0.022 * S],
        [fx, L.lidHingeY - 0.012 * S, L.baseD * 0.5 + 0.022 * S],
        0.011 * S, matHardware, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );

      // Upper Locking Claw mounted on Lid Offset (swings cleanly with lid!)
      const clampClaw = markNamedPart(makeMesh(`chest_clamp_claw_${tag}`, clampClawGeo, matHardware));
      clampClaw.position.set(fx, 0.038 * S, L.baseD + 0.020 * S);
      lidOffset.add(clampClaw);
    }
    clampBaseGeo.dispose();
    clampClawGeo.dispose();

    // Top Armored Countdown Beacon Pod on Lid Crown (back-center, leaves front badge clear)
    const podBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.078 * S, 0.008 * S, 1, 2.6));
    const podBase = markNamedPart(makeMesh('chest_beacon_base', podBaseGeo, matFrame));
    podBase.position.set(0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.24);
    lidOffset.add(podBase);
    podBaseGeo.dispose();

    const podLensGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.024 * S, 0.024 * S],
      [0.014 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 12, null, 24);
    const podLens = makeMesh('chest_beacon_lens', podLensGeo, matEmissive, false);
    podLens.position.set(0, L.lidH + L.archH + 0.024 * S, L.baseD * 0.24);
    lidOffset.add(podLens);
    podLensGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.linerH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.cavityFloorY + L.linerH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.cavityFloorY + L.linerH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + L.beaconH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_timed_security_chest',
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