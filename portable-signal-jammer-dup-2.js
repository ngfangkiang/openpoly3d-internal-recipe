// Asset: portable_signal_jammer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Ruggedized tactical RF signal jammer with hinged armored lid, recessed spectrum deck,
// spinning RF emitter core, flank whip antenna pods, and optional parabolic booster dish.

export const meta = {
  id: 'portable_signal_jammer',
  name: 'Portable Signal Jammer',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'signal_jammer', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'jammer', 'tactical', 'electronics', 'gadget', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top control bay for modular cipher cartridge or status VFX',
    top_stack: 'Top center of protective lid for stacking small tactical props or beacons',
    vfx_emitter: 'Central RF pulse emitter crown for electromagnetic jamming wave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'hazard_amber', 'stealth_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasBoosterDish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Ops Jammer (Active)',
      values: { colorway: 'tactical_olive', accentColor: '', chassisWidth: 0.48, hasBoosterDish: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Compact Unit',
      values: { colorway: 'stealth_slate', accentColor: '', chassisWidth: 0.38, hasBoosterDish: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Relay Disruptor',
      values: { colorway: 'hazard_amber', accentColor: '', chassisWidth: 0.60, hasBoosterDish: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Blackout Mode',
      values: { colorway: 'stealth_slate', accentColor: '#00E5FF', chassisWidth: 0.50, hasBoosterDish: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Rig',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', chassisWidth: 0.56, hasBoosterDish: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_field_radio',
    'signal_scanner_handheld',
    'emp_beacon_mine',
    'rugged_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'hazard_amber', 'stealth_slate'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.38, 0.60, 0.48);
  const hasBoosterDish = options.hasBoosterDish !== undefined ? Boolean(options.hasBoosterDish) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasBoosterDish, openAmount, nightMode, scale: scaleVal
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
    tactical_olive: { body: '#4A5D46', trim: '#2E343B', rubber: '#23272C', steel: '#A8B4C0', brass: '#D4A24C', glow: '#00E5FF', warn: '#FF9E2C' },
    hazard_amber:   { body: '#D98A2B', trim: '#2B3038', rubber: '#1F2328', steel: '#B4BFC9', brass: '#E2B44F', glow: '#FF3B6B', warn: '#FF9E2C' },
    stealth_slate:  { body: '#3C4654', trim: '#242931', rubber: '#1B1F24', steel: '#9BA8B8', brass: '#C99B48', glow: '#39FF88', warn: '#FF5252' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = chassisWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.34 * S;
  const footH = 0.024 * S;
  const wallBorder = 0.036 * S;
  const recessDepth = baseH * 0.38;
  const lidH = 0.056 * S;
  const archH = 0.028 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const deckY = lidHingeY - recessDepth;
  const podOffsetX = baseW * 0.5 + 0.026 * S;
  const coreX = baseW * 0.22;
  const coreZ = -0.02 * S;
  const screenX = -baseW * 0.14;
  const screenZ = -0.02 * S;
  const screenW = Math.max(0.11 * S, baseW * 0.38);
  const screenD = 0.14 * S;
  const rCore = 0.032 * S;
  const rDial = 0.022 * S;
  const rWhipBase = 0.011 * S;
  const rDish = 0.088 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallBorder, recessDepth,
    lidH, archH, lidHingeY, lidHingeZ, deckY, podOffsetX,
    coreX, coreZ, screenX, screenZ, screenW, screenD,
    rCore, rDial, rWhipBase, rDish, smooth, hasBoosterDish
  });

  const matBody = makeMat('mat_jammer_body', 'primary_surface', {
    color: pal.body, roughness: 0.58, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_jammer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_jammer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_jammer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_jammer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_jammer_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_jammer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWarn = makeMat('mat_jammer_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.20, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jammer_body) matByName.mat_jammer_body.color.set(p.body);
    if (matByName.mat_jammer_trim) matByName.mat_jammer_trim.color.set(p.trim);
    if (matByName.mat_jammer_rubber) matByName.mat_jammer_rubber.color.set(p.rubber);
    if (matByName.mat_jammer_steel) matByName.mat_jammer_steel.color.set(p.steel);
    if (matByName.mat_jammer_brass) matByName.mat_jammer_brass.color.set(p.brass);
    if (matByName.mat_jammer_glow) {
      matByName.mat_jammer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jammer_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_jammer_glow, gHex, 1.45);
    }
    if (matByName.mat_jammer_warn) {
      matByName.mat_jammer_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_jammer_warn, p.warn, 0.22);
      setNightEmissive(matByName.mat_jammer_warn, p.warn, 1.15);
    }
  });

  // 1. Primary Chassis with True Hollow Top Control Bay
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('jammer_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner rubber shock bumpers, feet, and corner rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.008 * S, 1, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.010 * S, 0.044 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`jammer_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`jammer_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`jammer_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.011 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  // Front Carry Handle + Dual Latch Clasps
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.3));
  const handleBar = markNamedPart(makeMesh('jammer_carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.042 * S);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.20);
    makeStrutBetween(`jammer_handle_arm_${hTag}`, [hx, L.footH + L.baseH * 0.42, L.baseD * 0.5 - 0.008 * S], [hx, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.042 * S], 0.009 * S, matTrim, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.064 * S, 0.020 * S, 0.005 * S, 1, 2.6));
    const clasp = makeMesh(`jammer_front_clasp_${hTag}`, claspGeo, matSteel);
    clasp.position.set(sx * (L.baseW * 0.34), L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.009 * S);
    animGroup.add(clasp);
    claspGeo.dispose();
  }

  // Front Chassis Spec Label Decal
  const matFrontBadge = makeCanvasDecal('mat_jammer_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(14, 14, 24, h - 28);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RF-JAM // MK4', 48, h * 0.5, w - 62);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('jammer_front_badge', baseMesh, matFrontBadge, [L.baseW * 0.40, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Power Pack, Cooling Vent Ribs & Serial Plate (Back-3/4 Polish)
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, L.baseH * 0.54, 0.036 * S, 0.008 * S, 2, L.smooth));
  const battMesh = markNamedPart(makeMesh('jammer_rear_battery', battGeo, matTrim));
  battMesh.position.set(-L.baseW * 0.10, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(battMesh);
  battGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(12, 8));
  const rearPort = makeMesh('jammer_rear_power_port', portGeo, matBrass);
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(L.baseW * 0.27, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearPort);
  portGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseH * 0.42, 0.016 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`jammer_rear_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(-L.baseW * 0.24 + i * 0.026 * S, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.030 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_jammer_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24V DC · SHIELDED', w * 0.5, h * 0.35, w - 20);
    ctx2d.fillStyle = '#A8B4C0';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('SN-0482-TX', w * 0.5, h * 0.70, w - 20);
  }, { width: 192, height: 80, roughness: 0.40, metalness: 0.28 });
  mountSurfaceDecal('jammer_rear_serial', battMesh, matRearPlate, [L.baseW * 0.34, 0.048 * S], {
    face: '-z',
    offsetUV: [0.03 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Flank Antenna Pods + 4 Telescopic Whip Antennas (Outside Lid Sweep Envelope)
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, L.baseH * 0.72, L.baseD * 0.64, 0.010 * S, 2, L.smooth));
  const whipGeo = makeLatheProfile([
    [0, 0], [L.rWhipBase * 1.45, 0], [L.rWhipBase * 1.45, 0.022 * S],
    [L.rWhipBase, 0.028 * S], [L.rWhipBase * 0.85, 0.14 * S],
    [L.rWhipBase * 0.55, 0.146 * S], [L.rWhipBase * 0.42, 0.34 * S], [0, 0.35 * S]
  ], lodSeg(10, 8));
  const tipGeo = new THREE.SphereGeometry(L.rWhipBase * 0.85, 8, 6);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const pod = markNamedPart(makeMesh(`jammer_antenna_pod_${sTag}`, podGeo, matTrim));
    pod.position.set(sx * L.podOffsetX, L.footH + L.baseH * 0.52, 0);
    animGroup.add(pod);

    const antZList = [-0.058 * S, 0.058 * S];
    for (const [idx, az] of antZList.entries()) {
      const whip = makeMesh(`jammer_whip_${sTag}_${idx + 1}`, whipGeo, matSteel);
      whip.position.set(sx * L.podOffsetX, L.footH + L.baseH * 0.84, az);
      whip.rotation.z = -sx * 0.06;
      animGroup.add(whip);

      const tip = makeMesh(`jammer_whip_tip_${sTag}_${idx + 1}`, tipGeo, matGlow, false);
      tip.position.set(sx * (L.podOffsetX + 0.021 * S), L.footH + L.baseH * 0.84 + 0.35 * S, az);
      animGroup.add(tip);
    }
  }
  podGeo.dispose(); whipGeo.dispose(); tipGeo.dispose();

  // 3. Optional Directional Parabolic Booster Dish (Structure Toggle Knob)
  if (L.hasBoosterDish) {
    const dishX = -(L.podOffsetX + 0.072 * S);
    const dishY = L.lidHingeY + 0.11 * S;
    const dishZ = 0.02 * S;

    makeStrutBetween('jammer_dish_mast', [-L.podOffsetX, L.footH + L.baseH * 0.62, 0.01 * S], [dishX, dishY - 0.015 * S, dishZ - 0.015 * S], 0.010 * S, matTrim, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.25, 0.004 * S], [L.rDish * 0.65, 0.018 * S],
      [L.rDish, 0.042 * S], [L.rDish, 0.049 * S],
      [L.rDish * 0.62, 0.024 * S], [L.rDish * 0.22, 0.011 * S], [0, 0.008 * S]
    ], lodSeg(16, 10));
    const dishMesh = markNamedPart(makeMesh('jammer_booster_dish', dishGeo, matSteel));
    dishMesh.position.set(dishX, dishY, dishZ);
    dishMesh.rotation.set(Math.PI * 0.34, -0.35, 0.18);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.007 * S, 0.044 * S], [0.016 * S, 0.056 * S], [0, 0.062 * S]
    ], lodSeg(10, 8));
    const hornMesh = makeMesh('jammer_dish_feedhorn', hornGeo, matBrass);
    hornMesh.position.set(dishX, dishY, dishZ);
    hornMesh.rotation.set(Math.PI * 0.34, -0.35, 0.18);
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const coaxPts = [
      [-L.podOffsetX - 0.010 * S, L.footH + L.baseH * 0.42, 0.04 * S],
      [dishX + 0.015 * S, L.footH + L.baseH * 0.56, 0.06 * S],
      [dishX + 0.005 * S, dishY - 0.010 * S, dishZ - 0.008 * S]
    ];
    const coaxGeo = makeTaperedTube(coaxPts, 0.006 * S, 10, 6);
    const coaxMesh = makeMesh('jammer_dish_coax', coaxGeo, matRubber);
    animGroup.add(coaxMesh);
    coaxGeo.dispose();
  }

  // 4. Recessed Top Control Deck: Oscilloscope Screen, Dials, Switches & Spinning RF Emitter Core
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.018 * S, 0.016 * S, L.screenD + 0.018 * S, 0.004 * S, 1, 2.5));
  const screenBezel = markNamedPart(makeMesh('jammer_screen_bezel', bezelGeo, matTrim));
  screenBezel.position.set(L.screenX, L.deckY + 0.008 * S, L.screenZ);
  animGroup.add(screenBezel);
  bezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_jammer_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#07141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.25)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    const bars = [0.35, 0.62, 0.85, 0.48, 0.92, 0.70, 0.40, 0.78, 0.55];
    const barW = (w - 48) / bars.length;
    bars.forEach((bv, idx) => {
      const bh = bv * (h * 0.46);
      ctx2d.fillRect(24 + idx * barW + 4, h * 0.72 - bh, barW - 8, bh);
    });
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('BAND: 2.4/5.8G', 18, 16, w - 36);
    ctx2d.fillStyle = '#39FF88';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('RF JAM ACTIVE', 18, h - 14, w - 36);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('jammer_spectrum_screen', screenBezel, matScreenDecal, [L.screenW, L.screenD], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.006 * S, 0.005 * S, L.screenD + 0.006 * S, 0.0015 * S, 1, 2.2);
  const screenGlass = makeMesh('jammer_screen_glass', glassGeo, matGlass, false);
  screenGlass.position.set(L.screenX, L.deckY + 0.022 * S, L.screenZ);
  animGroup.add(screenGlass);
  glassGeo.dispose();

  // Tactile Frequency Dial, ARM Button & LED Signal Strip
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.018 * S], [L.rDial * 0.84, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(14, 10));
  const dialMesh = markNamedPart(makeMesh('jammer_freq_dial', dialGeo, matBrass));
  dialMesh.position.set(L.screenX - L.screenW * 0.28, L.deckY, L.screenZ + L.screenD * 0.5 + 0.036 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const armBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const armBtn = markNamedPart(makeMesh('jammer_arm_button', armBtnGeo, matWarn, false));
  armBtn.position.set(L.screenX + L.screenW * 0.26, L.deckY + 0.009 * S, L.screenZ + L.screenD * 0.5 + 0.036 * S);
  animGroup.add(armBtn);
  armBtnGeo.dispose();

  const ledGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const led = makeMesh(`jammer_status_led_${i + 1}`, ledGeo, i === 3 ? matWarn : matGlow, false);
    led.position.set(L.coreX - 0.036 * S + i * 0.024 * S, L.deckY + 0.005 * S, L.screenZ + L.screenD * 0.5 + 0.036 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Standard core_pivot Energy Emitter Node (RF Pulse Induction Coil + Faceted Core)
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCore * 1.48, 0], [L.rCore * 1.48, 0.016 * S], [L.rCore * 1.24, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(14, 10));
  const coreCollar = makeMesh('jammer_emitter_collar', collarGeo, matTrim);
  coreCollar.position.set(L.coreX, L.deckY, L.coreZ);
  animGroup.add(coreCollar);
  collarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.coreX, L.deckY + 0.044 * S, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const crystalMesh = markNamedPart(makeMesh('jammer_rf_core', crystalGeo, matGlow, false));
  crystalMesh.scale.set(0.85, 1.12, 0.85);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.0045 * S, 8, lodSeg(16, 10));
  for (const cy of [-0.012 * S, 0.010 * S]) {
    const coil = makeMesh(`jammer_coil_${cy < 0 ? 'low' : 'high'}`, coilGeo, matBrass);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(0, cy, 0);
    corePivot.add(coil);
  }
  coilGeo.dispose();

  // 5. Hinged Armored Protective Lid (Zeroed Rest Pose + Hollow Cavity)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.022 * S], [0.013 * S, -0.022 * S], [0.013 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`jammer_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('jammer_armored_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.014 * S], [-0.012 * S, 0.014 * S]],
    L.baseD * 0.72, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`jammer_lid_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.baseW * 0.30), L.lidH + L.archH * 0.78, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_jammer_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.fillStyle = '#F0F6FC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: RF FIELD', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.16 });
  mountSurfaceDecal('jammer_lid_stencil', lidMesh, matTopStencil, [L.baseW * 0.44, L.baseD * 0.34], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [L.screenX, L.deckY + 0.03 * S, L.screenZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, L.rCore * 1.15, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_jammer_body',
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