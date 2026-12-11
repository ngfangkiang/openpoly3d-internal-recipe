// Asset: clay_pigeon_launcher | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'clay_pigeon_launcher',
  name: 'Clay Pigeon Launcher',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'projectile_launcher', 'customizable_colorway'],
  sceneTags: ['clay', 'pigeon', 'launcher', 'trap', 'skeet', 'trigger', 'range', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Throwing arm cradle tip where clay target projectiles spawn on launch',
    top_stack: 'Top of the vertical clay magazine or feeder deck for ammo refills',
    interior_socket: 'Base frame utility tray for power pack or status VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'range_orange',
      options: ['range_orange', 'field_olive', 'pro_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackCount: {
      type: 'number',
      group: 'proportion',
      default: 8,
      min: 4,
      max: 10,
      step: 2
    },
    hasCarouselStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cockAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Range Orange Auto-Trap',
      values: { colorway: 'range_orange', accentColor: '', stackCount: 8, hasCarouselStack: true, cockAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Manual Thrower',
      values: { colorway: 'field_olive', accentColor: '', stackCount: 4, hasCarouselStack: false, cockAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Steel 10-Stack Trap',
      values: { colorway: 'pro_steel', accentColor: '', stackCount: 10, hasCarouselStack: true, cockAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Range Armed Trap',
      values: { colorway: 'range_orange', accentColor: '#00E5FF', stackCount: 6, hasCarouselStack: true, cockAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Cocked Single-Feed',
      values: { colorway: 'field_olive', accentColor: '#FF9E2C', stackCount: 6, hasCarouselStack: false, cockAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'clay_pigeon_target_disc',
    'range_ammo_crate',
    'shooting_range_target_stand',
    'foot_release_trigger_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['range_orange', 'field_olive', 'pro_steel'], 'range_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackCount = clampInt(options.stackCount, 4, 10, 8);
  const hasCarouselStack = options.hasCarouselStack !== undefined ? Boolean(options.hasCarouselStack) : true;
  const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackCount, hasCarouselStack, cockAmount, nightMode, scale: scaleVal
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
    range_orange: { frame: '#D94B26', iron: '#353C46', steel: '#C2CDD8', safety: '#F2B830', clay: '#FF5A1F', rubber: '#262A30', glow: '#FF9E2C' },
    field_olive:  { frame: '#4A6342', iron: '#323834', steel: '#B8C2C8', safety: '#E8A828', clay: '#FF6224', rubber: '#242724', glow: '#3FB950' },
    pro_steel:    { frame: '#3B6EA8', iron: '#2E3440', steel: '#D0DBE6', safety: '#F2C12E', clay: '#A8E62E', rubber: '#23272E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.range_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.62 * S;
  const baseD = 0.78 * S;
  const footH = 0.042 * S;
  const railH = 0.048 * S;
  const rWheel = 0.105 * S;
  const wheelW = 0.048 * S;
  const trunnionY = 0.46 * S;
  const trunnionZ = -0.02 * S;
  const deckW = 0.44 * S;
  const deckH = 0.042 * S;
  const deckD = 0.68 * S;
  const deckCenterY = 0.042 * S;
  const deckCenterZ = 0.04 * S;
  const deckTopY = deckCenterY + deckH * 0.5;
  const armPivotY = deckTopY + 0.056 * S;
  const armPivotZ = 0.10 * S;
  const armLen = 0.44 * S;
  const rClay = 0.082 * S;
  const clayH = 0.024 * S;
  const clayPitch = 0.026 * S;
  const magX = 0.055 * S;
  const magZ = -0.20 * S;
  const rMag = rClay + 0.018 * S;
  const magH = (0.06 + stackCount * 0.027) * S;
  const elevRad = 0.24 + cockAmount * 0.16;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseD, footH, railH, rWheel, wheelW,
    trunnionY, trunnionZ, deckW, deckH, deckD, deckCenterY, deckCenterZ, deckTopY,
    armPivotY, armPivotZ, armLen, rClay, clayH, clayPitch, magX, magZ, rMag, magH,
    elevRad, smooth, stackCount, hasCarouselStack
  });

  const matFrame = makeMat('mat_trap_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_trap_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSafety = makeMat('mat_trap_safety', 'cloth_accent', {
    color: pal.safety, roughness: 0.42, metalness: 0.08
  });
  const matClay = makeMat('mat_trap_clay', 'cloth_accent', {
    color: pal.clay, roughness: 0.52, metalness: 0.02
  });
  const matRubber = makeMat('mat_trap_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_trap_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matPanelDecal = makeCanvasDecal('mat_trap_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(18, 18, w - 36, 44);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP MK-IV', w * 0.5, 41, w - 48);
    ctx2d.fillStyle = '#2B333F';
    ctx2d.fillRect(24, 80, w - 48, 66);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(64, 113, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ARMED', 96, 106, w - 128);
    ctx2d.fillStyle = '#8FA0B2';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('12V DC', 96, 130, w - 128);
    ctx2d.fillStyle = '#D94B26';
    ctx2d.fillRect(24, 166, w - 48, 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: ARM', w * 0.5, 195, w - 60);
  }, {
    width: 256, height: 256, roughness: 0.32, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_trap_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 22, 0);
      ctx2d.lineTo(i - h + 22, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLEAR ARC', w * 0.5, h * 0.52, w * 0.58);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.range_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trap_frame) matByName.mat_trap_frame.color.set(p.frame);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_safety) matByName.mat_trap_safety.color.set(p.safety);
    if (matByName.mat_trap_clay) matByName.mat_trap_clay.color.set(p.clay);
    if (matByName.mat_trap_rubber) matByName.mat_trap_rubber.color.set(p.rubber);
    if (matByName.mat_trap_beacon) {
      matByName.mat_trap_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_trap_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_trap_beacon, gHex, 1.50);
    }
    if (matByName.mat_trap_panel_decal) {
      setDayEmissive(matByName.mat_trap_panel_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_trap_panel_decal, gHex, 0.95);
    }
  });

  // 1. Grounded H-Frame Base, Rubber Feet & Rear Transport Wheels
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.railH, L.baseD, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`launcher_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron));
    rail.position.set(sx * (L.baseW * 0.45), L.footH + L.railH * 0.5, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.railH * 0.86, 0.062 * S, 0.010 * S, 2, L.smooth));
  for (const [tag, cz] of [['front', L.baseD * 0.38], ['mid', L.trunnionZ], ['rear', -L.baseD * 0.42]]) {
    const bar = makeMesh(`launcher_crossbar_${tag}`, crossGeo, matFrame);
    bar.position.set(0, L.footH + L.railH * 0.5, cz);
    animGroup.add(bar);
  }
  crossGeo.dispose();

  const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.115 * S, 0.014 * S, 2, 2.4);
  const boltGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`launcher_front_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * (L.baseW * 0.45), L.footH * 0.5, L.baseD * 0.38);
    animGroup.add(foot);

    const bolt = makeMesh(`launcher_front_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
    bolt.position.set(sx * (L.baseW * 0.45), L.footH + L.railH + 0.006 * S, L.baseD * 0.38);
    animGroup.add(bolt);
  }
  footGeo.dispose();

  const rearAxleY = L.rWheel;
  const rearAxleZ = -L.baseD * 0.42;
  const axleGeo = makeLatheProfile([[0, -L.baseW * 0.62], [0.018 * S, -L.baseW * 0.62], [0.018 * S, L.baseW * 0.62], [0, L.baseW * 0.62]], 10);
  axleGeo.rotateZ(Math.PI * 0.5);
  const rearAxle = makeMesh('launcher_rear_axle', axleGeo, matSteel);
  rearAxle.position.set(0, rearAxleY, rearAxleZ);
  animGroup.add(rearAxle);
  axleGeo.dispose();

  const tireGeo = makeLatheProfile([
    [0.052 * S, -L.wheelW * 0.5], [L.rWheel * 0.92, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.92, L.wheelW * 0.5], [0.052 * S, L.wheelW * 0.5]
  ], 16);
  tireGeo.rotateZ(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56], [0.056 * S, -L.wheelW * 0.56], [0.056 * S, L.wheelW * 0.56], [0, L.wheelW * 0.56]
  ], 12);
  hubGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const wx = sx * (L.baseW * 0.5 + L.wheelW * 0.55);
    const tire = markNamedPart(makeMesh(`launcher_wheel_${sx > 0 ? 'l' : 'r'}`, tireGeo, matRubber));
    tire.position.set(wx, rearAxleY, rearAxleZ);
    const hub = makeMesh(`launcher_wheel_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matSteel);
    hub.position.set(wx, rearAxleY, rearAxleZ);
    animGroup.add(tire, hub);
    makeStrutBetween(`launcher_axle_drop_${sx > 0 ? 'l' : 'r'}`, [sx * (L.baseW * 0.45), L.footH + L.railH * 0.5, rearAxleZ], [sx * (L.baseW * 0.45), rearAxleY, rearAxleZ], 0.022 * S, matIron, { embed: 0.012 * S, parent: animGroup });
  }
  tireGeo.dispose();
  hubGeo.dispose();

  // Rear pull handle for back_34 polish
  const handleLoopGeo = makeTaperedTube([
    [-0.14 * S, L.footH + L.railH * 0.6, -L.baseD * 0.44],
    [-0.14 * S, L.footH + 0.12 * S, -L.baseD * 0.56],
    [0.14 * S, L.footH + 0.12 * S, -L.baseD * 0.56],
    [0.14 * S, L.footH + L.railH * 0.6, -L.baseD * 0.44]
  ], 0.015 * S, 16, 8);
  animGroup.add(makeMesh('launcher_rear_pull_handle', handleLoopGeo, matIron));
  handleLoopGeo.dispose();

  // 2. Central Pedestal & Elevation Trunnion Cheeks
  const basePlate = makeMesh('launcher_pedestal_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.032 * S, 0.30 * S, 0.008 * S, 1, L.smooth)), matIron);
  basePlate.position.set(0, L.footH + L.railH + 0.012 * S, L.trunnionZ);
  animGroup.add(basePlate);

  const pedestalH = L.trunnionY - (L.footH + L.railH) - 0.05 * S;
  const pedestalCol = markNamedPart(makeMesh('launcher_pedestal_column', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, pedestalH, 0.18 * S, 0.022 * S, 2, L.smooth, 0.86)), matFrame));
  pedestalCol.position.set(0, L.footH + L.railH + pedestalH * 0.5, L.trunnionZ);
  animGroup.add(pedestalCol);

  const cheekPts = [[-0.075 * S, -0.06 * S], [0.075 * S, -0.06 * S], [0.055 * S, 0.065 * S], [-0.055 * S, 0.065 * S]];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`launcher_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(sx * 0.105 * S, L.trunnionY - 0.015 * S, L.trunnionZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const trunnionPinGeo = makeLatheProfile([[0, -0.155 * S], [0.024 * S, -0.155 * S], [0.024 * S, 0.155 * S], [0, 0.155 * S]], 12);
  trunnionPinGeo.rotateZ(Math.PI * 0.5);
  const trunnionPin = makeMesh('launcher_trunnion_pin', trunnionPinGeo, matSteel);
  trunnionPin.position.set(0, L.trunnionY, L.trunnionZ);
  animGroup.add(trunnionPin);
  trunnionPinGeo.dispose();

  // Side Elevation Locking T-Knob (+X side of trunnion)
  const lockKnob = makeMesh('launcher_elev_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.6)), matSafety);
  lockKnob.position.set(0.168 * S, L.trunnionY, L.trunnionZ);
  animGroup.add(lockKnob);

  // 3. Asymmetric Side Battery & Control Box (-X side, below deck sweep)
  const batBoxW = 0.18 * S;
  const batBoxH = 0.20 * S;
  const batBoxD = 0.24 * S;
  const batBoxX = -L.baseW * 0.42;
  const batBoxY = L.footH + L.railH + batBoxH * 0.5 - 0.006 * S;
  const batBoxZ = -0.06 * S;
  const batBox = markNamedPart(makeMesh('launcher_battery_box', bakeConvexEdgeHighlight(makeRoundedBox(batBoxW, batBoxH, batBoxD, 0.018 * S, 2, L.smooth)), matIron));
  batBox.position.set(batBoxX, batBoxY, batBoxZ);
  animGroup.add(batBox);

  mountSurfaceDecal('launcher_control_panel', batBox, matPanelDecal, [0.135 * S, 0.145 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Back cooling fins on battery box (back_34 detail)
  const finGeo = makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`launcher_bat_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(batBoxX, batBoxY - 0.054 * S + i * 0.036 * S, batBoxZ - batBoxD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Status Beacon on top of Battery Box
  const beaconPed = makeMesh('launcher_beacon_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10), matIron);
  beaconPed.position.set(batBoxX, batBoxY + batBoxH * 0.5 - 0.004 * S, batBoxZ);
  const beaconDome = markNamedPart(makeMesh('launcher_status_beacon', new THREE.SphereGeometry(0.034 * S, 12, 8), matBeacon, false));
  beaconDome.position.set(batBoxX, batBoxY + batBoxH * 0.5 + 0.042 * S, batBoxZ);
  animGroup.add(beaconPed, beaconDome);

  // Wired Foot-Release Trigger Pedal on Ground (+X rear-side, sum-of-radii spaced)
  const pedalX = L.baseW * 0.5 + 0.16 * S;
  const pedalZ = 0.08 * S;
  const pedalBase = markNamedPart(makeMesh('launcher_foot_pedal_base', makeRoundedBox(0.13 * S, 0.034 * S, 0.18 * S, 0.010 * S, 1, 2.5), matRubber));
  pedalBase.position.set(pedalX, 0.017 * S, pedalZ);
  const pedalPad = makeMesh('launcher_foot_pedal_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.13 * S, 0.008 * S, 1, 2.5)), matSafety);
  pedalPad.position.set(pedalX, 0.040 * S, pedalZ + 0.008 * S);
  pedalPad.rotation.x = 0.14;
  animGroup.add(pedalBase, pedalPad);

  const cableGeo = makeTaperedTube([
    [batBoxX + batBoxW * 0.42, batBoxY - 0.04 * S, batBoxZ + 0.06 * S],
    [0.0, L.footH + 0.02 * S, 0.12 * S],
    [L.baseW * 0.42, 0.018 * S, 0.14 * S],
    [pedalX - 0.04 * S, 0.020 * S, pedalZ]
  ], 0.011 * S, 18, 8);
  animGroup.add(makeMesh('launcher_trigger_cable', cableGeo, matRubber));
  cableGeo.dispose();

  // 4. Articulated Elevation Tilt Deck (tilt_pivot -> tilt_elevation_offset)
  const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
    role: 'elevation_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 0] },
    defaultOpenRatio: cockAmount
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'tilt_elevation_offset', { rot: [-L.elevRad, 0, 0] });

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('launcher_launch_deck', deckGeo, matFrame));
  deckMesh.position.set(0, L.deckCenterY, L.deckCenterZ);
  tiltOffset.add(deckMesh);
  deckGeo.dispose();

  mountSurfaceDecal('launcher_deck_hazard', deckMesh, matHazardDecal, [L.deckW * 0.72, 0.072 * S], {
    face: '+y', offsetUV: [0, -L.deckD * 0.36], surfaceOffset: 0.0045 * S, parent: tiltOffset
  });

  // Under-deck motor & gearbox housing
  const motorGeo = makeLatheProfile([[0, -0.095 * S], [0.072 * S, -0.095 * S], [0.078 * S, -0.07 * S], [0.078 * S, 0.07 * S], [0.065 * S, 0.095 * S], [0, 0.095 * S]], 14);
  motorGeo.rotateX(Math.PI * 0.5);
  const motorHousing = markNamedPart(makeMesh('launcher_motor_housing', motorGeo, matIron));
  motorHousing.position.set(0, -0.048 * S, 0.02 * S);
  tiltOffset.add(motorHousing);
  motorGeo.dispose();

  // Rear Main Tension Spring & Turnbuckle Knob
  const springPts = [];
  const turns = 8;
  const springZ0 = -0.25 * S;
  const springZ1 = 0.03 * S;
  const springX = -0.145 * S;
  const springY = L.deckTopY + 0.044 * S;
  for (let i = 0; i <= turns * 8; i++) {
    const t = i / (turns * 8);
    const ang = t * turns * Math.PI * 2;
    springPts.push([
      springX + Math.cos(ang) * 0.024 * S,
      springY + Math.sin(ang) * 0.024 * S,
      springZ0 + t * (springZ1 - springZ0)
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0075 * S, 48, 6);
  tiltOffset.add(markNamedPart(makeMesh('launcher_main_spring', springGeo, matSteel)));
  springGeo.dispose();

  const springAnchor = makeMesh('launcher_spring_anchor', makeRoundedBox(0.056 * S, 0.065 * S, 0.042 * S, 0.008 * S, 1, 2.6), matIron);
  springAnchor.position.set(springX, L.deckTopY + 0.028 * S, springZ0 - 0.022 * S);
  const tensionKnob = makeMesh('launcher_tension_tbar', makeRoundedBox(0.095 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6), matSafety);
  tensionKnob.position.set(springX, springY, springZ0 - 0.062 * S);
  tiltOffset.add(springAnchor, tensionKnob);
  makeStrutBetween('launcher_tension_rod', [springX, springY, springZ0 - 0.055 * S], [springX, springY, springZ0 + 0.015 * S], 0.010 * S, matSteel, { embed: 0.008 * S, parent: tiltOffset });

  // Safety Guard Hoop around Rear/Sides of Launch Deck
  const hoopY = L.deckTopY + 0.115 * S;
  const hoopPts = [
    [L.deckW * 0.52, hoopY, 0.14 * S],
    [L.deckW * 0.54, hoopY, -0.16 * S],
    [L.deckW * 0.34, hoopY, -L.deckD * 0.50],
    [-L.deckW * 0.34, hoopY, -L.deckD * 0.50],
    [-L.deckW * 0.54, hoopY, -0.16 * S],
    [-L.deckW * 0.52, hoopY, 0.14 * S]
  ];
  const hoopGeo = makeTaperedTube(hoopPts, 0.016 * S, 24, 8);
  tiltOffset.add(markNamedPart(makeMesh('launcher_safety_hoop', hoopGeo, matSafety)));
  hoopGeo.dispose();

  for (const [si, sx, sz] of [[1, L.deckW * 0.46, 0.12 * S], [2, -L.deckW * 0.46, 0.12 * S], [3, 0, -L.deckD * 0.44]]) {
    makeStrutBetween(`launcher_hoop_post_${si}`, [sx, L.deckTopY - 0.01 * S, sz], [sx * (si === 3 ? 1 : 1.12), hoopY, sz * (si === 3 ? 1.12 : 1)], 0.014 * S, matIron, { embed: 0.012 * S, parent: tiltOffset });
  }

  // Reusable Watertight Clay Pigeon Disc Geometry
  const clayGeo = makeLatheProfile([
    [0, 0],
    [L.rClay * 0.86, 0],
    [L.rClay, 0.005 * S],
    [L.rClay, 0.011 * S],
    [L.rClay * 0.84, 0.014 * S],
    [L.rClay * 0.68, L.clayH],
    [0, L.clayH]
  ], 16);

  // 5. Spring-Loaded Throwing Arm (lever_pivot -> lever_cock_offset)
  const shaftMesh = makeMesh('launcher_drive_shaft', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.068 * S], [0, 0.068 * S]], 12), matSteel);
  shaftMesh.position.set(0, L.deckTopY - 0.008 * S, L.armPivotZ);
  tiltOffset.add(shaftMesh);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', tiltOffset, [0, L.armPivotY, L.armPivotZ], {
    role: 'throwing_arm_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 25] },
    defaultOpenRatio: cockAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_cock_offset', { rot: [0, -cockAmount * 1.62, 0] });

  const armHub = makeMesh('launcher_arm_hub', makeLatheProfile([[0, -0.022 * S], [0.056 * S, -0.022 * S], [0.056 * S, 0.026 * S], [0, 0.026 * S]], 12), matIron);
  leverOffset.add(armHub);

  const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, L.armLen, 0.007 * S, 2, 2.6));
  const armBeam = markNamedPart(makeMesh('launcher_throwing_arm', armBeamGeo, matSteel));
  armBeam.position.set(0, 0.004 * S, L.armLen * 0.46);
  leverOffset.add(armBeam);
  armBeamGeo.dispose();

  const rubberStrip = makeMesh('launcher_arm_friction_rail', makeRoundedBox(0.018 * S, 0.026 * S, L.armLen * 0.86, 0.005 * S, 1, 2.4), matRubber);
  rubberStrip.position.set(0.032 * S, 0.014 * S, L.armLen * 0.48);
  leverOffset.add(rubberStrip);

  const armLip = makeMesh('launcher_arm_tip_guide', makeRoundedBox(0.072 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.4), matSafety);
  armLip.position.set(0.012 * S, 0.020 * S, L.armLen * 0.90);
  leverOffset.add(armLip);

  const loadedClay = markNamedPart(makeMesh('launcher_loaded_clay', clayGeo, matClay));
  loadedClay.position.set(0.056 * S, 0.008 * S, L.armLen * 0.56);
  leverOffset.add(loadedClay);

  // 6. Vertical Clay Pigeon Carousel Magazine (Structure Knob Toggle)
  let topStackY = L.deckTopY + 0.08 * S;
  let topStackZ = L.magZ;
  if (hasCarouselStack) {
    const magBaseRing = markNamedPart(makeMesh('launcher_mag_base_ring', new THREE.TorusGeometry(L.rMag, 0.014 * S, 8, 18), matIron));
    magBaseRing.rotation.x = Math.PI * 0.5;
    magBaseRing.position.set(L.magX, L.deckTopY + 0.016 * S, L.magZ);
    tiltOffset.add(magBaseRing);

    const magTopRing = markNamedPart(makeMesh('launcher_mag_top_ring', new THREE.TorusGeometry(L.rMag, 0.014 * S, 8, 18), matSafety));
    magTopRing.rotation.x = Math.PI * 0.5;
    magTopRing.position.set(L.magX, L.deckTopY + L.magH, L.magZ);
    tiltOffset.add(magTopRing);

    for (let r = 0; r < 4; r++) {
      const ang = (r * Math.PI * 0.5) + Math.PI * 0.25;
      const rx = L.magX + Math.cos(ang) * L.rMag;
      const rz = L.magZ + Math.sin(ang) * L.rMag;
      makeStrutBetween(`launcher_mag_rod_${r + 1}`, [rx, L.deckTopY - 0.008 * S, rz], [rx, L.deckTopY + L.magH + 0.008 * S, rz], 0.009 * S, matSteel, { embed: 0.008 * S, parent: tiltOffset });
    }

    for (let c = 0; c < stackCount; c++) {
      const disc = makeMesh(`launcher_stack_clay_${c + 1}`, clayGeo, matClay);
      disc.position.set(L.magX, L.deckTopY + 0.016 * S + c * L.clayPitch, L.magZ);
      tiltOffset.add(disc);
    }

    const dropChute = makeMesh('launcher_drop_chute', makeRoundedBox(0.11 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.5), matIron);
    dropChute.position.set(L.magX * 0.5, L.deckTopY + 0.010 * S, L.magZ + L.rMag * 0.85);
    tiltOffset.add(dropChute);

    topStackY = L.deckTopY + L.magH + 0.015 * S;
  } else {
    // Manual single-throw drop tray & rear carry grip
    const feedTray = markNamedPart(makeMesh('launcher_manual_tray', makeRecessedPanel(0.22 * S, 0.044 * S, 0.22 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matIron));
    feedTray.position.set(L.magX, L.deckTopY + 0.018 * S, L.magZ);
    tiltOffset.add(feedTray);

    const spareClay = makeMesh('launcher_spare_clay', clayGeo, matClay);
    spareClay.position.set(L.magX, L.deckTopY + 0.016 * S, L.magZ);
    tiltOffset.add(spareClay);

    topStackY = L.deckTopY + 0.055 * S;
  }
  clayGeo.dispose();
  boltGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', leverOffset, [0.056 * S, 0.022 * S, L.armLen * 0.88], [0, 0, 0], {
    accepts: ['projectile', 'pickup']
  });
  addSocket('top_stack', tiltOffset, [L.magX, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.railH + 0.03 * S, 0.22 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_launcher_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_launcher_deck',
    type: 'box',
    parentNode: tiltOffset,
    layer: 'mechanism'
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