// Asset: tactical_grenade_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_grenade_box',
  name: 'Tactical Grenade Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'explosive_hazard', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'grenade', 'ammo', 'crate', 'box', 'ordnance', 'explosive', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of foam tray cavity for ordnance or tactical pickups',
    slot_1: 'Left grenade foam bay socket inside case',
    slot_2: 'Center grenade foam bay socket inside case',
    slot_3: 'Right grenade foam bay socket inside case',
    top_stack: 'Top center of closed lid for stacking extra ammo cases or field gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'spec_ops_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.04
    },
    grenadeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 6,
      step: 3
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
      label: 'Olive Drab Ordnance Case',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.76, grenadeCount: 6, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'spec_ops_slate', accentColor: '', boxWidth: 0.58, grenadeCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Desert Munitions Crate',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.98, grenadeCount: 6, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spec-Ops Night Armed Box',
      values: { colorway: 'spec_ops_slate', accentColor: '#00E5FF', boxWidth: 0.80, grenadeCount: 6, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Load Tactical Supply',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boxWidth: 0.90, grenadeCount: 3, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'frag_grenade_mk2',
    'tactical_ammo_can',
    'field_radio_pack',
    'hazard_explosive_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'spec_ops_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.58, 0.98, 0.76);
  const rawCount = clampInt(options.grenadeCount, 0, 6, 6);
  const grenadeCount = rawCount <= 1 ? 0 : (rawCount <= 4 ? 3 : 6);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, grenadeCount, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      caseHex: '#4E5D42',
      rubber: '#2B3036',
      foam: '#262A30',
      metal: '#3A414A',
      brass: '#D4A24C',
      grenade: '#3D5438',
      hazard: '#E8A825',
      led: '#FF9E2C'
    },
    desert_tan: {
      caseHex: '#B69A72',
      rubber: '#3C352E',
      foam: '#2C2824',
      metal: '#454A52',
      brass: '#D8AA52',
      grenade: '#6E6346',
      hazard: '#E86A25',
      led: '#FF9E2C'
    },
    spec_ops_slate: {
      caseHex: '#3D4654',
      rubber: '#21262D',
      foam: '#1D2127',
      metal: '#56606E',
      brass: '#C9A24D',
      grenade: '#2F3946',
      hazard: '#F2B83B',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.27 * S;
  const baseD = 0.46 * S;
  const footH = 0.030 * S;
  const wallT = 0.044 * S;
  const recessD = baseH * 0.78;
  const cavityFloorY = footH + baseH - recessD;
  const foamH = 0.056 * S;
  const lidH = 0.094 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const rGrenade = Math.min(0.046 * S, innerW / 7.4, innerD / 5.2);
  const grenadeH = rGrenade * 2.25;
  const colStepX = Math.min(innerW * 0.30, rGrenade * 2.65);
  const rowStepZ = Math.min(innerD * 0.24, rGrenade * 1.48);
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    foamH, lidH, lidHingeY, lidHingeZ, innerW, innerD,
    rGrenade, grenadeH, colStepX, rowStepZ, smooth, grenadeCount
  });

  const matCase = makeMat('mat_tactical_case', 'primary_surface', {
    color: pal.caseHex,
    roughness: 0.54,
    metalness: 0.14,
    hdrMetalness: 0.32,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_tactical_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFoam = makeMat('mat_tactical_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_tactical_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrenade = makeMat('mat_tactical_grenade', 'secondary_trim', {
    color: pal.grenade,
    roughness: 0.44,
    metalness: 0.20,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matHazard = makeMat('mat_tactical_hazard', 'cloth_accent', {
    color: pal.hazard,
    roughness: 0.38,
    metalness: 0.06
  });
  const matLed = makeMat('mat_tactical_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tactical_case) matByName.mat_tactical_case.color.set(p.caseHex);
    if (matByName.mat_tactical_rubber) matByName.mat_tactical_rubber.color.set(p.rubber);
    if (matByName.mat_tactical_foam) matByName.mat_tactical_foam.color.set(p.foam);
    if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
    if (matByName.mat_tactical_brass) matByName.mat_tactical_brass.color.set(p.brass);
    if (matByName.mat_tactical_grenade) matByName.mat_tactical_grenade.color.set(p.grenade);
    if (matByName.mat_tactical_hazard) matByName.mat_tactical_hazard.color.set(p.hazard);
    if (matByName.mat_tactical_led) {
      matByName.mat_tactical_led.color.set(lHex);
      setDayEmissive(matByName.mat_tactical_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tactical_led, lHex, 1.45);
    }
  });

  // Base hollow case
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tactical_box_base', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner feet & armor bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.012 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.baseH - 0.016 * S, 0.048 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, lodSeg(8, 6), lodSeg(6, 5));

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`box_foot_${tagX}_${tagZ}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`box_bumper_${tagX}_${tagZ}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`box_rivet_${tagX}_${tagZ}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }

    // Side folding carry handles
    const sideX = sx * (L.baseW * 0.5);
    const handleY = L.footH + L.baseH * 0.54;
    const hHalfZ = 0.078 * S;
    const hOutX = sx * (L.baseW * 0.5 + 0.034 * S);
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.19 * S, 0.006 * S, 1, 2.8));
    const mountPlate = makeMesh(`handle_plate_${tagX}`, mountPlateGeo, matMetal);
    mountPlate.position.set(sideX + sx * 0.004 * S, handleY, 0);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const armF = makeStrutBetween(`handle_arm_f_${tagX}`, [sideX - sx * 0.006 * S, handleY, hHalfZ], [hOutX, handleY - 0.014 * S, hHalfZ], 0.009 * S, matMetal, { embed: 0.008 * S, parent: animGroup });
    const armB = makeStrutBetween(`handle_arm_b_${tagX}`, [sideX - sx * 0.006 * S, handleY, -hHalfZ], [hOutX, handleY - 0.014 * S, -hHalfZ], 0.009 * S, matMetal, { embed: 0.008 * S, parent: animGroup });
    void armF;
    void armB;

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, hHalfZ * 2.1, 0.010 * S, 2, L.smooth));
    const grip = markNamedPart(makeMesh(`handle_grip_${tagX}`, gripGeo, matRubber));
    grip.position.set(hOutX, handleY - 0.014 * S, 0);
    animGroup.add(grip);
    gripGeo.dispose();
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Horizontal front and back armor ribs
  const ribW = L.baseW - 0.12 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [rIdx, yFrac] of [0.24, 0.78].entries()) {
      const rib = makeMesh(`box_rib_${faceTag}_${rIdx + 1}`, ribGeo, matCase);
      rib.position.set(0, L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Weather-seal rubber gasket collar on upper rim
  const gasketFBGeo = makeRoundedBox(L.baseW - 0.032 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const gasketLRGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.baseD - 0.068 * S, 0.004 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const gFB = makeMesh(`box_gasket_${sz > 0 ? 'f' : 'b'}`, gasketFBGeo, matRubber);
    gFB.position.set(0, L.lidHingeY - 0.002 * S, sz * (L.baseD * 0.5 - L.wallT * 0.48));
    animGroup.add(gFB);
  }
  for (const sx of [-1, 1]) {
    const gLR = makeMesh(`box_gasket_${sx > 0 ? 'l' : 'r'}`, gasketLRGeo, matRubber);
    gLR.position.set(sx * (L.baseW * 0.5 - L.wallT * 0.48), L.lidHingeY - 0.002 * S, 0);
    animGroup.add(gLR);
  }
  gasketFBGeo.dispose();
  gasketLRGeo.dispose();

  // Rear heavy-duty barrel hinge knuckles (back_34 detail)
  const hingeCylGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.092 * S, lodSeg(12, 8));
  hingeCylGeo.rotateZ(Math.PI * 0.5);
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hx = sx * L.baseW * 0.28;
    const hTag = sx > 0 ? 'l' : 'r';
    const knuckle = markNamedPart(makeMesh(`rear_hinge_knuckle_${hTag}`, hingeCylGeo, matMetal));
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const hBrk = makeMesh(`rear_hinge_bracket_${hTag}`, hingeBracketGeo, matMetal);
    hBrk.position.set(hx, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hBrk);
  }
  hingeCylGeo.dispose();
  hingeBracketGeo.dispose();

  // Front pressure valve & status LED affordance
  const valveBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const valveBezel = markNamedPart(makeMesh('front_valve_bezel', valveBezelGeo, matMetal));
  valveBezel.position.set(0, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(valveBezel);
  valveBezelGeo.dispose();

  const valveDialGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.018 * S, lodSeg(12, 8));
  valveDialGeo.rotateX(Math.PI * 0.5);
  const valveDial = makeMesh('front_pressure_valve', valveDialGeo, matBrass);
  valveDial.position.set(-0.018 * S, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(valveDial);
  valveDialGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.011 * S, lodSeg(10, 8), lodSeg(8, 6));
  const statusLed = markNamedPart(makeMesh('front_status_led', ledGeo, matLed, false));
  statusLed.position.set(0.020 * S, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.021 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // Front lower latch catch plates
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lx = sx * L.baseW * 0.28;
    const catchPlate = makeMesh(`latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matMetal);
    catchPlate.position.set(lx, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(catchPlate);

    const catchRiv = makeMesh(`latch_catch_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    catchRiv.position.set(lx, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.022 * S);
    animGroup.add(catchRiv);
  }
  catchGeo.dispose();
  rivetGeo.dispose();

  // Front hazard stencil decal
  const matFrontStencil = makeCanvasDecal('mat_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, 12);
    ctx2d.fillRect(0, h - 12, w, 12);
    ctx2d.fillStyle = '#1E2328';
    for (let x = -16; x < w + 16; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 6, 12);
      ctx2d.lineTo(x - 8, 12);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5E9C8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXPLOSIVE · M67', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('FRAG GRENADES · LOT 04B', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('box_front_stencil', baseMesh, matFrontStencil, [Math.min(0.28 * S, L.baseW * 0.40), 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior sculpted protective foam tray
  const foamGeo = makeRoundedBox(L.innerW - 0.008 * S, L.foamH, L.innerD - 0.008 * S, 0.008 * S, 1, 2.6);
  const foamTray = markNamedPart(makeMesh('interior_foam_tray', foamGeo, matFoam));
  foamTray.position.set(0, L.cavityFloorY + L.foamH * 0.5, 0);
  animGroup.add(foamTray);
  foamGeo.dispose();

  // 6 sculpted foam cradle rings
  const bayRingGeo = new THREE.TorusGeometry(L.rGrenade * 0.96, 0.007 * S, lodSeg(8, 6), lodSeg(16, 12));
  bayRingGeo.rotateX(Math.PI * 0.5);
  const bayCoords = [];
  for (const rz of [-L.rowStepZ, L.rowStepZ]) {
    for (const cx of [-L.colStepX, 0, L.colStepX]) {
      bayCoords.push([cx, rz]);
    }
  }
  for (const [bIdx, [bx, bz]] of bayCoords.entries()) {
    const bayRing = makeMesh(`foam_bay_collar_${bIdx + 1}`, bayRingGeo, matRubber);
    bayRing.position.set(bx, L.cavityFloorY + L.foamH + 0.002 * S, bz);
    animGroup.add(bayRing);
  }
  bayRingGeo.dispose();

  // Tactile frag grenades inside foam tray (controlled by structure knob grenadeCount)
  if (L.grenadeCount > 0) {
    const rG = L.rGrenade;
    const gH = L.grenadeH;
    const bodyPts = [
      [0, 0],
      [rG * 0.52, 0.002 * S],
      [rG * 0.88, gH * 0.18],
      [rG * 1.00, gH * 0.40],
      [rG * 0.96, gH * 0.56],
      [rG * 1.00, gH * 0.70],
      [rG * 0.82, gH * 0.86],
      [rG * 0.44, gH * 0.96],
      [0, gH]
    ];
    const grenBodyGeo = makeLatheProfile(bodyPts, lodSeg(14, 10));
    const fuzeGeo = new THREE.CylinderGeometry(rG * 0.36, rG * 0.42, gH * 0.24, lodSeg(10, 8));
    const bandGeo = new THREE.CylinderGeometry(rG * 0.66, rG * 0.78, gH * 0.14, lodSeg(12, 8));
    const spoonGeo = bakeConvexEdgeHighlight(makeRoundedBox(rG * 0.34, gH * 0.68, rG * 0.20, 0.003 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(rG * 0.28, 0.0035 * S, lodSeg(6, 5), lodSeg(12, 8));

    const activeCoords = L.grenadeCount === 3
      ? [[-L.colStepX, 0], [0, 0], [L.colStepX, 0]]
      : bayCoords;

    const grenBaseY = L.cavityFloorY + L.foamH - 0.012 * S;
    for (const [gIdx, [gx, gz]] of activeCoords.entries()) {
      const gBody = makeMesh(`grenade_body_${gIdx + 1}`, grenBodyGeo, matGrenade);
      gBody.position.set(gx, grenBaseY, gz);
      animGroup.add(gBody);

      const gBand = makeMesh(`grenade_hazard_band_${gIdx + 1}`, bandGeo, matHazard);
      gBand.position.set(gx, grenBaseY + gH * 0.84, gz);
      animGroup.add(gBand);

      const gFuze = makeMesh(`grenade_fuze_${gIdx + 1}`, fuzeGeo, matBrass);
      gFuze.position.set(gx, grenBaseY + gH + gH * 0.09, gz);
      animGroup.add(gFuze);

      const gSpoon = makeMesh(`grenade_spoon_${gIdx + 1}`, spoonGeo, matMetal);
      gSpoon.position.set(gx + rG * 0.82, grenBaseY + gH * 0.78, gz);
      gSpoon.rotation.z = 0.22;
      animGroup.add(gSpoon);

      const gRing = makeMesh(`grenade_pin_ring_${gIdx + 1}`, ringGeo, matBrass);
      gRing.position.set(gx - rG * 0.56, grenBaseY + gH + gH * 0.10, gz);
      gRing.rotation.y = Math.PI * 0.25;
      animGroup.add(gRing);
    }
    grenBodyGeo.dispose();
    fuzeGeo.dispose();
    bandGeo.dispose();
    spoonGeo.dispose();
    ringGeo.dispose();
  }

  // Articulated hinged lid (Zeroed Rest Pose; preview openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidShellGeo = makeRecessedPanel(
    L.baseW * 1.01, L.lidH, L.baseD * 1.01,
    L.wallT * 0.92, L.lidH * 0.64, 0.014 * S,
    { upAxis: '-y' }
  );
  const lidMesh = markNamedPart(makeMesh('tactical_box_lid', lidShellGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Inner lid protective foam pad
  const lidFoamGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, L.innerD - 0.014 * S, 0.005 * S, 1, 2.4);
  const lidFoam = makeMesh('lid_inner_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH * 0.62, L.baseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  // Top-down structural ribs & stacking interlock lugs
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, L.baseD - 0.08 * S, 0.005 * S, 1, 2.8));
  for (const [rIdx, rx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
    const lRib = makeMesh(`lid_top_rib_${rIdx + 1}`, lidRibGeo, matCase);
    lRib.position.set(rx, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`lid_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matRubber);
      lug.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.lidH + 0.006 * S, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.056 * S));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  // Front draw-latches attached to lid
  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.082 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const lx = sx * L.baseW * 0.28;
    const tag = sx > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`lid_latch_${tag}`, latchBodyGeo, matMetal));
    latch.position.set(lx, 0.012 * S, L.baseD + 0.014 * S);
    lidOffset.add(latch);

    const tab = makeMesh(`lid_latch_tab_${tag}`, latchTabGeo, matHazard);
    tab.position.set(lx, -0.026 * S, L.baseD + 0.018 * S);
    lidOffset.add(tab);
  }
  latchBodyGeo.dispose();
  latchTabGeo.dispose();

  // Top-down ordnance stencil decal
  const matTopStencil = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE CASE', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#F5E9C8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS 1.1D // HANDLE WITH CARE', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('lid_top_stencil', lidMesh, matTopStencil, [Math.min(0.36 * S, L.baseW * 0.50), 0.18 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Sockets & collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.foamH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.colStepX, L.cavityFloorY + L.foamH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.cavityFloorY + L.foamH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.colStepX, L.cavityFloorY + L.foamH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_grenade_box_body',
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