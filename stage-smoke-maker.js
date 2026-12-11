// Asset: stage_smoke_maker | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stage_smoke_maker',
  name: 'Stage Smoke Maker',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'emissive_fixture', 'customizable_colorway'],
  sceneTags: ['stage', 'smoke', 'fog', 'machine', 'lighting', 'fx', 'concert', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rear fluid bay for fog juice bottles or cartridge refills',
    top_stack: 'Top of hinged fluid hatch lid for stacking small stage props or remotes',
    custom_nozzle_fx: 'Front heated brass nozzle tip for emitting smoke and fog plume VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_noir',
      options: ['stage_noir', 'studio_cobalt', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasMountingYoke: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stage Noir FX-900',
      values: { colorway: 'stage_noir', accentColor: '', chassisWidth: 0.56, hasMountingYoke: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Fogger',
      values: { colorway: 'studio_cobalt', accentColor: '', chassisWidth: 0.44, hasMountingYoke: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Arena Heavy Fogger',
      values: { colorway: 'hazard_amber', accentColor: '', chassisWidth: 0.72, hasMountingYoke: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Club Neon Active',
      values: { colorway: 'stage_noir', accentColor: '#FF3B6B', chassisWidth: 0.60, hasMountingYoke: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Floor Unit',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', chassisWidth: 0.64, hasMountingYoke: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'stage_par_can_light',
    'dmx_lighting_console',
    'fog_fluid_jerrycan',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_noir', 'studio_cobalt', 'hazard_amber'], 'stage_noir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.44, 0.72, 0.56);
  const hasMountingYoke = options.hasMountingYoke !== undefined ? Boolean(options.hasMountingYoke) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasMountingYoke, openAmount, nightMode, scale: scaleVal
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
    stage_noir:    { body: '#363C46', trim: '#525A68', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', fluid: '#32C5E8', led: '#00E5FF', switchRed: '#C93B4B' },
    studio_cobalt: { body: '#2C5697', trim: '#434C5C', steel: '#C2CDD8', brass: '#D8A954', rubber: '#282C33', fluid: '#4CE0B3', led: '#FF9E2C', switchRed: '#D94350' },
    hazard_amber:  { body: '#D99326', trim: '#383E48', steel: '#B4C0CC', brass: '#C8963E', rubber: '#25282E', fluid: '#59C3FF', led: '#FF9E2C', switchRed: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_noir;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.042 * S;
  const rFoot = 0.036 * S;
  const bodyW = chassisWidth * S;
  const bodyH = 0.28 * S;
  const bodyD = 0.64 * S;
  const splitZ = -0.02 * S;
  const fwdD = bodyD * 0.5 - splitZ;
  const fwdZ = (splitZ + bodyD * 0.5) * 0.5;
  const rearD = splitZ - (-bodyD * 0.5);
  const rearZ = (-bodyD * 0.5 + splitZ) * 0.5;
  const rearW = bodyW - 0.018 * S;
  const rearH = bodyH - 0.016 * S;
  const lidThick = 0.024 * S;
  const lidHingeY = footH + rearH;
  const lidHingeZ = -bodyD * 0.5;
  const nozzleY = footH + bodyH * 0.48;
  const nozzleBayD = 0.042 * S;
  const nozzleBayZ = bodyD * 0.5 + 0.012 * S;
  const rNozzle = 0.046 * S;
  const nozzleLen = 0.082 * S;
  const nozzleTipZ = nozzleBayZ + nozzleBayD * 0.5 + nozzleLen * 0.84;
  const rTank = Math.min(rearW * 0.30, rearD * 0.34);
  const tankH = rearH * 0.68;
  const yokeZ = fwdZ + 0.02 * S;
  const yokeArmX = bodyW * 0.5 + 0.026 * S;
  const yokeTopY = footH + bodyH + 0.145 * S;
  const rKnob = 0.032 * S;

  const L = strictLayout({
    S, footH, rFoot, bodyW, bodyH, bodyD, splitZ, fwdD, fwdZ,
    rearD, rearZ, rearW, rearH, lidThick, lidHingeY, lidHingeZ,
    nozzleY, nozzleBayD, nozzleBayZ, rNozzle, nozzleLen, nozzleTipZ,
    rTank, tankH, yokeZ, yokeArmX, yokeTopY, rKnob,
    hasMountingYoke, smoothness: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_smoke_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_smoke_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_smoke_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_smoke_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_smoke_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKnurl = makeMat('mat_smoke_knurl', 'metal_hardware', {
    color: '#343A44', roughness: 0.44, metalness: 0.38,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSwitch = makeMat('mat_smoke_switch', 'cloth_accent', {
    color: pal.switchRed, roughness: 0.38, metalness: 0.06
  });
  const matGlass = makeMat('mat_smoke_tank_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_smoke_fluid', 'emissive_core', {
    color: pal.fluid, roughness: 0.14, metalness: 0.08,
    emissive: pal.fluid, emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: pal.fluid, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.fluid, nightEmissiveIntensity: 0.85
  });
  const matLed = makeMat('mat_smoke_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_noir;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_smoke_body) matByName.mat_smoke_body.color.set(p.body);
    if (matByName.mat_smoke_trim) matByName.mat_smoke_trim.color.set(p.trim);
    if (matByName.mat_smoke_steel) matByName.mat_smoke_steel.color.set(p.steel);
    if (matByName.mat_smoke_brass) matByName.mat_smoke_brass.color.set(p.brass);
    if (matByName.mat_smoke_switch) matByName.mat_smoke_switch.color.set(p.switchRed);
    if (matByName.mat_smoke_fluid) {
      matByName.mat_smoke_fluid.color.set(p.fluid);
      setDayEmissive(matByName.mat_smoke_fluid, p.fluid, 0.12);
      setNightEmissive(matByName.mat_smoke_fluid, p.fluid, 0.85);
    }
    if (matByName.mat_smoke_led) {
      matByName.mat_smoke_led.color.set(eHex);
      setDayEmissive(matByName.mat_smoke_led, eHex, 0.28);
      setNightEmissive(matByName.mat_smoke_led, eHex, 1.55);
    }
  });

  // 1. Rubber isolation feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.28],
    [L.rFoot * 0.86, L.footH * 0.62], [L.rFoot * 0.92, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`smoke_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.072 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Forward heater chassis + rear hollow fluid tank bay (stepped seam, zero coplanar overlap)
  const fwdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.fwdD, 0.022 * S, 2, L.smoothness, 0.96));
  const fwdMesh = markNamedPart(makeMesh('smoke_heater_chassis', fwdGeo, matBody));
  fwdMesh.position.set(0, L.footH + L.bodyH * 0.5, L.fwdZ);
  animGroup.add(fwdMesh);
  fwdGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.rearW, L.rearH, L.rearD, 0.034 * S, L.rearH * 0.74, 0.012 * S, { upAxis: '+y' });
  const rearBayMesh = markNamedPart(makeMesh('smoke_tank_bay', rearBayGeo, matTrim));
  rearBayMesh.position.set(0, L.footH + L.rearH * 0.5, L.rearZ);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  // Lower skid rail trim along sides
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, L.bodyD * 0.92, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`smoke_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matSteel);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.footH + 0.024 * S, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 3. Top heat-dissipation louvers on forward deck
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`smoke_top_fin_${i + 1}`, louverGeo, matTrim);
    fin.position.set(0, L.footH + L.bodyH + 0.003 * S, L.fwdZ - 0.075 * S + i * 0.052 * S);
    animGroup.add(fin);
  }
  louverGeo.dispose();

  // 4. Side cooling vent recesses + slats
  for (const sx of [-1, 1]) {
    const face = sx > 0 ? '+x' : '-x';
    const ventGeo = makeRecessedPanel(0.026 * S, L.bodyH * 0.44, L.fwdD * 0.54, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: face });
    const vent = makeMesh(`smoke_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
    vent.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.48, L.fwdZ + 0.01 * S);
    animGroup.add(vent);
    ventGeo.dispose();
  }

  // 5. Front heated nozzle assembly (+Z hero face)
  const nozzleBayGeo = makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.62, L.nozzleBayD, 0.022 * S, 0.024 * S, 0.008 * S, { face: '+z' });
  const nozzleBay = markNamedPart(makeMesh('smoke_nozzle_bay', nozzleBayGeo, matTrim));
  nozzleBay.position.set(0, L.nozzleY, L.nozzleBayZ);
  animGroup.add(nozzleBay);
  nozzleBayGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rNozzle * 1.18, 0], [L.rNozzle * 1.12, L.nozzleLen * 0.28],
    [L.rNozzle * 0.84, L.nozzleLen * 0.68], [L.rNozzle * 0.62, L.nozzleLen],
    [L.rNozzle * 0.36, L.nozzleLen], [L.rNozzle * 0.32, L.nozzleLen * 0.55], [0, L.nozzleLen * 0.55]
  ], 18));
  const nozzleMesh = markNamedPart(makeMesh('smoke_brass_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI / 2;
  nozzleMesh.position.set(0, L.nozzleY, L.nozzleBayZ + 0.002 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const ledHaloGeo = new THREE.TorusGeometry(L.rNozzle * 1.24, 0.011 * S, 10, 22);
  const ledHalo = markNamedPart(makeMesh('smoke_nozzle_led_ring', ledHaloGeo, matLed, false));
  ledHalo.position.set(0, L.nozzleY, L.nozzleBayZ + L.nozzleBayD * 0.5 + 0.004 * S);
  animGroup.add(ledHalo);
  ledHaloGeo.dispose();

  // Protective nozzle bumper bar
  const guardPts = [
    [-L.bodyW * 0.24, L.nozzleY - 0.055 * S, L.nozzleBayZ + 0.006 * S],
    [-L.bodyW * 0.24, L.nozzleY - 0.055 * S, L.nozzleTipZ - 0.018 * S],
    [L.bodyW * 0.24, L.nozzleY - 0.055 * S, L.nozzleTipZ - 0.018 * S],
    [L.bodyW * 0.24, L.nozzleY - 0.055 * S, L.nozzleBayZ + 0.006 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.009 * S, 18, 8);
  const guardMesh = makeMesh('smoke_nozzle_guard', guardGeo, matSteel);
  animGroup.add(guardMesh);
  guardGeo.dispose();

  // Front safety & brand decal
  const matFrontDecal = makeCanvasDecal('mat_smoke_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5B82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0); ctx2d.lineTo(x - 6, 18); ctx2d.lineTo(x - 20, 18);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FX-900  HOT NOZZLE', w * 0.5, h * 0.64, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('smoke_front_badge', fwdMesh, matFrontDecal, [L.bodyW * 0.64, 0.044 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.38],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior fluid reservoir bottle + liquid core + intake hose inside rear hollow bay
  const tankInnerGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.84, 0], [L.rTank * 0.86, L.tankH * 0.72], [0, L.tankH * 0.72]
  ], 16);
  const tankFluid = markNamedPart(makeMesh('smoke_fluid_liquid', tankInnerGeo, matFluid, false));
  tankFluid.position.set(0, L.footH + L.rearH * 0.30, L.rearZ);
  animGroup.add(tankFluid);
  tankInnerGeo.dispose();

  const tankBottleGeo = makeLatheProfile([
    [0, 0], [L.rTank, 0], [L.rTank * 1.02, L.tankH * 0.78],
    [L.rTank * 0.42, L.tankH * 0.94], [L.rTank * 0.42, L.tankH * 1.08], [0, L.tankH * 1.08]
  ], 16);
  const tankBottle = markNamedPart(makeMesh('smoke_fluid_bottle', tankBottleGeo, matGlass, false));
  tankBottle.position.set(0, L.footH + L.rearH * 0.28, L.rearZ);
  animGroup.add(tankBottle);
  tankBottleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.48, 0], [L.rTank * 0.48, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const tankCap = makeMesh('smoke_fluid_cap', capGeo, matKnurl);
  tankCap.position.set(0, L.footH + L.rearH * 0.28 + L.tankH * 1.04, L.rearZ);
  animGroup.add(tankCap);
  capGeo.dispose();

  const hoseGeo = makeTaperedTube([
    [0, L.footH + L.rearH * 0.28 + L.tankH * 1.08, L.rearZ],
    [0.02 * S, L.footH + L.rearH * 0.82, L.rearZ + L.rearD * 0.28],
    [0, L.footH + L.rearH * 0.68, L.splitZ + 0.018 * S]
  ], 0.008 * S, 12, 8);
  const tankHose = makeMesh('smoke_intake_hose', hoseGeo, matRubber);
  animGroup.add(tankHose);
  hoseGeo.dispose();

  // 7. Hinged rear fluid tank hatch lid (lid_pivot at upper-rear rim Z <= 0, swings -X cleanly away from yoke)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearW + 0.012 * S, L.lidThick, L.rearD + 0.010 * S, 0.009 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('smoke_tank_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5 + 0.002 * S, L.rearD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const lidLatch = makeMesh('smoke_lid_latch', latchGeo, matBrass);
  lidLatch.position.set(0, L.lidThick + 0.007 * S, L.rearD - 0.032 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.048 * S], [0, 0.048 * S]], 10);
  for (const sx of [-1, 1]) {
    const hPin = makeMesh(`smoke_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matSteel);
    hPin.rotation.z = Math.PI / 2;
    hPin.position.set(sx * (L.rearW * 0.34) + 0.024 * S, 0, 0);
    lidOffset.add(hPin);
  }
  hingePinGeo.dispose();

  // 8. Rear DMX / power control panel + articulated fog trigger lever (-Z view polish)
  const rearPanelGeo = makeRecessedPanel(L.rearW * 0.78, L.rearH * 0.68, 0.030 * S, 0.016 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('smoke_rear_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.footH + L.rearH * 0.48, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const sightBarGeo = makeRoundedBox(0.022 * S, L.rearH * 0.40, 0.010 * S, 0.004 * S, 1, 2.6);
  const sightBar = makeMesh('smoke_fluid_sight_bar', sightBarGeo, matFluid, false);
  sightBar.position.set(-L.rearW * 0.24, L.footH + L.rearH * 0.48, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(sightBar);
  sightBarGeo.dispose();

  const xlrGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 12);
  for (const [idx, ox] of [[1, -0.025 * S], [2, 0.032 * S]]) {
    const xlr = makeMesh(`smoke_dmx_port_${idx}`, xlrGeo, matSteel);
    xlr.rotation.x = -Math.PI / 2;
    xlr.position.set(ox, L.footH + L.rearH * 0.42, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rearW * 0.22, L.footH + L.rearH * 0.48, -L.bodyD * 0.5 - 0.014 * S], {
    role: 'toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.45 : 0.35, 0, 0] });
  const leverStemGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const leverStem = makeMesh('smoke_manual_trigger', leverStemGeo, matSwitch);
  leverStem.position.set(0, 0.012 * S, -0.016 * S);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_smoke_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C788A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLUID    DMX-512    BLAST', w * 0.5, h * 0.5, w - 20);
  }, { width: 256, height: 48, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('smoke_rear_label', rearPanel, matRearDecal, [L.rearW * 0.68, 0.032 * S], {
    face: '-z',
    offsetUV: [0, L.rearH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Asymmetric docked wired remote holster on -X side (hero asymmetry)
  const holsterX = -L.bodyW * 0.5 - 0.022 * S;
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.105 * S, 0.068 * S, 0.010 * S, 2, 2.4));
  const remoteMesh = markNamedPart(makeMesh('smoke_wired_remote', holsterGeo, matTrim));
  remoteMesh.position.set(holsterX, L.footH + L.bodyH * 0.52, L.rearZ);
  animGroup.add(remoteMesh);
  holsterGeo.dispose();

  const btnGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const remoteBtn = makeMesh('smoke_remote_button', btnGeo, matSwitch);
  remoteBtn.rotation.z = Math.PI / 2;
  remoteBtn.position.set(holsterX - 0.018 * S, L.footH + L.bodyH * 0.56, L.rearZ);
  animGroup.add(remoteBtn);
  btnGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const remoteLed = makeMesh('smoke_remote_led', statusLedGeo, matLed, false);
  remoteLed.position.set(holsterX - 0.019 * S, L.footH + L.bodyH * 0.68, L.rearZ);
  animGroup.add(remoteLed);
  statusLedGeo.dispose();

  const cordGeo = makeTaperedTube([
    [holsterX, L.footH + L.bodyH * 0.36, L.rearZ - 0.018 * S],
    [holsterX - 0.012 * S, L.footH + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.022 * S],
    [-L.rearW * 0.32, L.footH + L.rearH * 0.30, -L.bodyD * 0.5 - 0.012 * S]
  ], 0.007 * S, 14, 8);
  const remoteCord = makeMesh('smoke_remote_cord', cordGeo, matRubber);
  animGroup.add(remoteCord);
  cordGeo.dispose();

  // 10. Structural knob: Overhead U-shaped stage truss mounting yoke + C-clamp + knurled locking knobs
  if (L.hasMountingYoke) {
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.024 * S, 0], [0.024 * S, 0], [0.020 * S, L.yokeTopY - L.nozzleY], [-0.020 * S, L.yokeTopY - L.nozzleY]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob * 0.62, 0], [L.rKnob * 0.62, 0.012 * S],
      [L.rKnob, 0.014 * S], [L.rKnob, 0.036 * S], [L.rKnob * 0.85, 0.042 * S], [0, 0.042 * S]
    ], 14);

    for (const sx of [-1, 1]) {
      const arm = makeMesh(`smoke_yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matSteel);
      arm.position.set(sx * L.yokeArmX, L.nozzleY, L.yokeZ);
      animGroup.add(arm);

      makeStrutBetween(`smoke_yoke_axle_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.bodyW * 0.5 - 0.02 * S), L.nozzleY, L.yokeZ],
        [sx * (L.yokeArmX + 0.012 * S), L.nozzleY, L.yokeZ],
        0.012 * S, matBrass, { parent: animGroup }
      );

      const knob = makeMesh(`smoke_yoke_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matKnurl);
      knob.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      knob.position.set(sx * (L.yokeArmX + 0.006 * S), L.nozzleY, L.yokeZ);
      animGroup.add(knob);
    }
    yokeArmGeo.dispose();
    knobGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmX * 2 + 0.024 * S, 0.022 * S, 0.046 * S, 0.006 * S, 2, 2.6));
    const yokeBar = markNamedPart(makeMesh('smoke_yoke_crossbar', crossGeo, matSteel));
    yokeBar.position.set(0, L.yokeTopY, L.yokeZ);
    animGroup.add(yokeBar);
    crossGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.6));
    const trussClamp = makeMesh('smoke_truss_clamp', clampGeo, matBrass);
    trussClamp.position.set(0, L.yokeTopY + 0.024 * S, L.yokeZ);
    animGroup.add(trussClamp);
    clampGeo.dispose();
  }

  // 11. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.rearH * 0.55, L.rearZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, L.rearD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_nozzle_fx', animGroup, [0, L.nozzleY, L.nozzleTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_smoke_maker_body',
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