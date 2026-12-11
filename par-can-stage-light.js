// Asset: par_can_stage_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Dual-yoke stage PAR can luminaire with articulated tilt barrel, hinged barn doors, Fresnel optics, and rear DMX panel.
export const meta = {
  id: 'par_can_stage_light',
  name: 'PAR Can Stage Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'aimable_light', 'articulated_barn_doors', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['stage', 'lighting', 'par_can', 'spotlight', 'concert', 'studio', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_muzzle: 'Front optical aperture for volumetric stage beam cones or haze FX',
    top_stack: 'Upper barrel mounting point for truss C-clamps or color-gel accessories',
    slot_1: 'Floor yoke anchor point for stage truss clamps or cable ties'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_stage_black',
      options: ['matte_stage_black', 'chrome_touring', 'studio_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.38,
      step: 0.02
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: -22,
      min: -45,
      max: 30,
      step: 5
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
      label: 'Stage Black PAR64',
      values: { colorway: 'matte_stage_black', accentColor: '', canDiameter: 0.30, hasBarnDoors: true, tiltDeg: -22, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio PAR38',
      values: { colorway: 'studio_titanium', accentColor: '', canDiameter: 0.22, hasBarnDoors: false, tiltDeg: -10, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Touring Chrome PAR',
      values: { colorway: 'chrome_touring', accentColor: '', canDiameter: 0.38, hasBarnDoors: true, tiltDeg: -35, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Live Concert Magenta Wash',
      values: { colorway: 'matte_stage_black', accentColor: '#FF3B6B', canDiameter: 0.32, hasBarnDoors: true, tiltDeg: -25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Downwash Bare Can',
      values: { colorway: 'chrome_touring', accentColor: '#00E5FF', canDiameter: 0.34, hasBarnDoors: false, tiltDeg: 15, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_truss_tower',
    'dmx_lighting_console',
    'stage_floor_monitor',
    'moving_head_beam_light'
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

  const colorway = pick(options.colorway, ['matte_stage_black', 'chrome_touring', 'studio_titanium'], 'matte_stage_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canDiameter = clamp(options.canDiameter, 0.22, 0.38, 0.30);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltDeg = clamp(options.tiltDeg, -45, 30, -22);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canDiameter, hasBarnDoors, tiltDeg, nightMode, scale: scaleVal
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
    matte_stage_black: {
      body: '#2C313A', hardware: '#464E5B', yoke: '#353B45', brass: '#D4A24C',
      rubber: '#1E2229', beam: '#FF9E2C', status: '#00E5FF', bodyRough: 0.44, bodyMetal: 0.44
    },
    chrome_touring: {
      body: '#C6D0DC', hardware: '#8F9AA8', yoke: '#424A56', brass: '#E2B454',
      rubber: '#232730', beam: '#00E5FF', status: '#3FB950', bodyRough: 0.26, bodyMetal: 0.56
    },
    studio_titanium: {
      body: '#5D6674', hardware: '#39414C', yoke: '#2F3640', brass: '#C89B4B',
      rubber: '#22262E', beam: '#FF3B6B', status: '#FF9E2C', bodyRough: 0.38, bodyMetal: 0.50
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_stage_black;
  const beamHex = resolveHex(accentColor, pal.beam);

  const S = scaleVal;
  const rCan = canDiameter * 0.5 * S;
  const canRear = 0.19 * S;
  const canFront = 0.17 * S;
  const footH = 0.026 * S;
  const baseBarH = 0.032 * S;
  const baseBarD = 0.24 * S;
  const yokeThick = 0.024 * S;
  const yokeArmW = 0.052 * S;
  const yokeInnerHalfW = rCan + 0.038 * S;
  const baseBarW = (yokeInnerHalfW + yokeThick) * 2 + 0.072 * S;
  const baseBarTopY = footH + baseBarH * 0.85;
  const tiltY = baseBarTopY + 0.23 * S + rCan * 0.82;
  const gelHalfW = rCan * 1.07;
  const barnLen = rCan * 0.86;
  const rTrunnion = 0.028 * S;
  const rKnob = 0.034 * S;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  const L = strictLayout({
    S, rCan, canRear, canFront, footH, baseBarH, baseBarD,
    yokeThick, yokeArmW, yokeInnerHalfW, baseBarW, baseBarTopY,
    tiltY, gelHalfW, barnLen, rTrunnion, rKnob, tiltRad, hasBarnDoors
  });

  const matBody = makeMat('mat_par_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'chrome_touring' ? 0.92 : 0.82,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matYoke = makeMat('mat_par_yoke', 'secondary_trim', {
    color: pal.yoke,
    roughness: 0.50,
    metalness: 0.42,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_par_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_par_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_par_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_par_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_par_emitter', 'emissive_core', {
    color: beamHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_par_status_led', 'emissive_core', {
    color: pal.status,
    roughness: 0.16,
    metalness: 0.10,
    emissive: pal.status,
    emissiveIntensity: nightMode ? 1.4 : 0.25,
    dayEmissive: pal.status,
    dayEmissiveIntensity: 0.25,
    nightEmissive: pal.status,
    nightEmissiveIntensity: 1.4
  });

  const matDmxDecal = makeCanvasDecal('mat_dmx_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E4A5C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#090D12';
    ctx2d.fillRect(22, 18, w - 44, 52);
    ctx2d.fillStyle = '#FF4D5A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A001', w * 0.5, 45, w - 56);
    const labels = ['MENU', 'UP', 'DN', 'OK'];
    for (let i = 0; i < 4; i++) {
      const bx = 34 + i * 52;
      ctx2d.fillStyle = '#2C3442';
      ctx2d.fillRect(bx, 80, 38, 28);
      ctx2d.fillStyle = '#DCE4F0';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.fillText(labels[i], bx + 19, 95, 34);
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#331216',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF4D5A',
    nightEmissiveIntensity: 0.95
  });

  const matSpecDecal = makeCanvasDecal('mat_spec_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAR-64 LED', 22, 42, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('DMX512 · 240W', 22, 84, w - 44);
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.28,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_stage_black;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_par_body) {
      matByName.mat_par_body.color.set(p.body);
      setBasePbr(matByName.mat_par_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'chrome_touring' ? 0.92 : 0.82
      });
    }
    if (matByName.mat_par_yoke) matByName.mat_par_yoke.color.set(p.yoke);
    if (matByName.mat_par_hardware) matByName.mat_par_hardware.color.set(p.hardware);
    if (matByName.mat_par_brass) matByName.mat_par_brass.color.set(p.brass);
    if (matByName.mat_par_rubber) matByName.mat_par_rubber.color.set(p.rubber);
    if (matByName.mat_par_emitter) {
      matByName.mat_par_emitter.color.set(bHex);
      setDayEmissive(matByName.mat_par_emitter, bHex, 0.22);
      setNightEmissive(matByName.mat_par_emitter, bHex, 1.65);
    }
    if (matByName.mat_par_status_led) {
      matByName.mat_par_status_led.color.set(p.status);
      setDayEmissive(matByName.mat_par_status_led, p.status, 0.25);
      setNightEmissive(matByName.mat_par_status_led, p.status, 1.4);
    }
    if (matByName.mat_dmx_screen_decal) {
      setDayEmissive(matByName.mat_dmx_screen_decal, '#331216', 0.18);
      setNightEmissive(matByName.mat_dmx_screen_decal, '#FF4D5A', 0.95);
    }
  });

  // ---- Primary Base: Dual-Yoke Stage Floor Stand ----
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBarW, L.baseBarH, L.baseBarD, 0.010 * S, 2, 2.4));
  const basePlate = markNamedPart(makeMesh('yoke_floor_base', basePlateGeo, matYoke));
  basePlate.position.set(0, L.footH + L.baseBarH * 0.35, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const floorBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseBarW * 0.72, L.baseBarH * 0.75, L.baseBarD * 0.42, 0.008 * S, 2, 2.4));
  const floorBridge = makeMesh('yoke_center_rib', floorBridgeGeo, matHardware);
  floorBridge.position.set(0, L.footH + L.baseBarH * 0.78, 0);
  animGroup.add(floorBridge);
  floorBridgeGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.008 * S],
    [0.026 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseBarW * 0.5 - 0.042 * S), 0, sz * (L.baseBarD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear floor stabilizer spur (classic split-yoke floor scissor bar)
  const spurSpanX = L.yokeInnerHalfW + L.yokeThick * 0.5;
  const spurLeft = makeStrutBetween('yoke_rear_spur_l', [spurSpanX, L.footH + 0.012 * S, -L.baseBarD * 0.35], [spurSpanX, L.tiltY * 0.42, -0.015 * S], [0.012 * S, 0.011 * S], matHardware, { embed: 0.012 * S, parent: animGroup });
  const spurRight = makeStrutBetween('yoke_rear_spur_r', [-spurSpanX, L.footH + 0.012 * S, -L.baseBarD * 0.35], [-spurSpanX, L.tiltY * 0.42, -0.015 * S], [0.012 * S, 0.011 * S], matHardware, { embed: 0.012 * S, parent: animGroup });
  markNamedPart(spurLeft);
  markNamedPart(spurRight);

  // Twin upright U-yoke arms + locking star knobs
  const armBotY = L.footH + L.baseBarH * 0.25;
  const armTopY = L.tiltY + 0.038 * S;
  const armH = armTopY - armBotY;
  const armPts = [
    [-L.yokeArmW * 0.62, 0],
    [L.yokeArmW * 0.62, 0],
    [L.yokeArmW * 0.48, armH],
    [-L.yokeArmW * 0.48, armH]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.yokeThick, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.018 * S],
    [L.rKnob, 0.022 * S],
    [L.rKnob, 0.044 * S],
    [L.rKnob * 0.72, 0.052 * S],
    [0, 0.052 * S]
  ], 16);
  const knobLobeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.rKnob * 2.15, 0.016 * S, 0.005 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.yokeInnerHalfW + L.yokeThick * 0.5);
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matYoke));
    arm.position.set(armX, armBotY, 0);
    animGroup.add(arm);

    const knob = markNamedPart(makeMesh(`yoke_lock_knob_${tag}`, knobGeo, matBrass));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeInnerHalfW + L.yokeThick - 0.006 * S), L.tiltY, 0);
    animGroup.add(knob);

    for (let li = 0; li < 2; li++) {
      const lobe = makeMesh(`yoke_knob_lobe_${tag}_${li + 1}`, knobLobeGeo, matRubber);
      lobe.position.set(sx * (L.yokeInnerHalfW + L.yokeThick + 0.028 * S), L.tiltY, 0);
      lobe.rotation.x = li * (Math.PI * 0.5) + Math.PI * 0.25;
      animGroup.add(lobe);
    }

    for (const rz of [-0.016 * S, 0.016 * S]) {
      const bolt = makeMesh(`yoke_base_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.yokeInnerHalfW + L.yokeThick + 0.003 * S), armBotY + 0.032 * S, rz);
      animGroup.add(bolt);
    }
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();
  knobLobeGeo.dispose();

  // ---- Articulated Tilt Assembly (`lamp_tilt_pivot`) ----
  const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', animGroup, [0, L.tiltY, 0], {
    role: 'lamp_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 40] },
    defaultOpenRatio: (tiltDeg - (-45)) / 75
  }));
  const lampOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Trunnion bridges connecting barrel to yoke arms
  const trunnionGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunnion * 1.15, 0],
    [L.rTrunnion * 1.15, 0.016 * S],
    [L.rTrunnion * 0.72, 0.018 * S],
    [L.rTrunnion * 0.72, 0.064 * S],
    [0, 0.064 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const trun = makeMesh(`barrel_trunnion_${tag}`, trunnionGeo, matHardware);
    trun.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    trun.position.set(sx * (L.rCan - 0.016 * S), 0, 0);
    lampOffset.add(trun);
  }
  trunnionGeo.dispose();

  // Main PAR Can Barrel (watertight Lathe profile rotated +90 deg X so +Y -> +Z front)
  const canGeo = makeLatheProfile([
    [0, -L.canRear],
    [L.rCan * 0.72, -L.canRear],
    [L.rCan * 0.85, -L.canRear + 0.018 * S],
    [L.rCan * 0.88, -L.canRear * 0.58],
    [L.rCan * 0.96, -L.canRear * 0.42],
    [L.rCan * 0.98, L.canFront * 0.56],
    [L.rCan * 1.06, L.canFront * 0.74],
    [L.rCan * 1.08, L.canFront],
    [L.rCan * 0.93, L.canFront],
    [L.rCan * 0.86, L.canFront - 0.056 * S],
    [0, L.canFront - 0.056 * S]
  ], 28);
  const canMesh = markNamedPart(makeMesh('par_can_barrel', canGeo, matBody));
  canMesh.rotation.x = Math.PI * 0.5;
  lampOffset.add(canMesh);
  canGeo.dispose();

  // Mid-barrel reinforcement bands (front & rear rolled beads)
  const bandGeo = new THREE.TorusGeometry(L.rCan * 0.995, 0.0085 * S, 8, 28);
  for (const [bName, bz] of [['barrel_ring_rear', -L.canRear * 0.34], ['barrel_ring_front', L.canFront * 0.48]]) {
    const band = makeMesh(bName, bandGeo, matHardware);
    band.position.set(0, 0, bz);
    lampOffset.add(band);
  }
  bandGeo.dispose();

  // Radial aluminum heatsink cooling fins (8 chunky ribs around rear-mid section)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.028 * S, L.canRear * 0.58, 0.004 * S, 1, 2.4));
  for (let fi = 0; fi < 8; fi++) {
    const ang = (fi * Math.PI * 2) / 8 + Math.PI / 8;
    const fin = makeMesh(`cooling_fin_${fi + 1}`, finGeo, matHardware);
    const rFin = L.rCan * 0.91;
    fin.position.set(Math.cos(ang) * rFin, Math.sin(ang) * rFin, -L.canRear * 0.62);
    fin.rotation.z = ang - Math.PI * 0.5;
    lampOffset.add(fin);
  }
  finGeo.dispose();

  // Optical interior: 7-pod LED honeycomb emitter + domed Fresnel glass lens
  const emitterDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rCan * 0.80, 0],
    [L.rCan * 0.80, 0.012 * S],
    [0, 0.012 * S]
  ], 24);
  const emitterBacking = makeMesh('optical_emitter_plate', emitterDiscGeo, matHardware);
  emitterBacking.rotation.x = Math.PI * 0.5;
  emitterBacking.position.set(0, 0, L.canFront - 0.056 * S);
  lampOffset.add(emitterBacking);
  emitterDiscGeo.dispose();

  const podGeo = makeLatheProfile([
    [0, 0],
    [L.rCan * 0.21, 0],
    [L.rCan * 0.19, 0.018 * S],
    [L.rCan * 0.11, 0.026 * S],
    [0, 0.028 * S]
  ], 14);
  const centerPod = markNamedPart(makeMesh('led_emitter_center', podGeo, matEmitter, false));
  centerPod.rotation.x = Math.PI * 0.5;
  centerPod.position.set(0, 0, L.canFront - 0.048 * S);
  lampOffset.add(centerPod);

  for (let pi = 0; pi < 6; pi++) {
    const ang = (pi * Math.PI * 2) / 6;
    const pod = makeMesh(`led_emitter_ring_${pi + 1}`, podGeo, matEmitter, false);
    pod.rotation.x = Math.PI * 0.5;
    pod.position.set(Math.cos(ang) * L.rCan * 0.47, Math.sin(ang) * L.rCan * 0.47, L.canFront - 0.048 * S);
    lampOffset.add(pod);
  }
  podGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rCan * 0.89, 0],
    [L.rCan * 0.89, 0.012 * S],
    [L.rCan * 0.62, 0.026 * S],
    [L.rCan * 0.30, 0.032 * S],
    [0, 0.034 * S]
  ], 24);
  const lensMesh = markNamedPart(makeMesh('fresnel_lens_glass', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, 0, L.canFront - 0.026 * S);
  lampOffset.add(lensMesh);
  lensGeo.dispose();

  // Front Color-Gel Frame Bracket (square outer bezel with circular aperture hole) + Top Retaining Latch
  const gOut = L.gelHalfW;
  const gHoleR = L.rCan * 0.92;
  const holePts = [];
  for (let hi = 0; hi < 16; hi++) {
    const a = -(hi * Math.PI * 2) / 16;
    holePts.push([Math.cos(a) * gHoleR, Math.sin(a) * gHoleR]);
  }
  const gelFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-gOut, -gOut], [gOut, -gOut], [gOut, gOut], [-gOut, gOut]],
    0.024 * S, 0.0045 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      bevelSegments: 2,
      holes: [holePts]
    }
  ));
  const gelFrame = markNamedPart(makeMesh('front_gel_frame', gelFrameGeo, matHardware));
  gelFrame.position.set(0, 0, L.canFront - 0.002 * S);
  lampOffset.add(gelFrame);
  gelFrameGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const topLatch = makeMesh('gel_frame_top_latch', latchGeo, matBrass);
  topLatch.position.set(0, L.gelHalfW + 0.006 * S, L.canFront + 0.008 * S);
  lampOffset.add(topLatch);
  latchGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const gRivet = makeMesh(`gel_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      gRivet.position.set(sx * (L.gelHalfW - 0.018 * S), sy * (L.gelHalfW - 0.018 * S), L.canFront + 0.014 * S);
      lampOffset.add(gRivet);
    }
  }
  rivetGeo.dispose();

  // ---- Optional 4-Leaf Articulated Barn Doors (`hasBarnDoors`) ----
  if (L.hasBarnDoors) {
    const flapSplayRad = 0.48;
    const flapThick = 0.009 * S;
    const sideFlapHalfH = L.gelHalfW * 0.86;
    const sideFlapPts = [
      [0, -sideFlapHalfH],
      [L.barnLen, -sideFlapHalfH * 1.12],
      [L.barnLen, sideFlapHalfH * 1.12],
      [0, sideFlapHalfH]
    ];
    const sideFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideFlapPts, flapThick, 0.0028 * S, {
      axis: 'x',
      cornerRadius: 0.010 * S,
      bevelSegments: 1
    }));

    const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.046 * S, 8);

    // Left Barn Door (`door_l_pivot`, +X edge)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', lampOffset, [L.gelHalfW - 0.004 * S, 0, L.canFront + 0.012 * S], {
      role: 'barn_door_l',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-85, 40] }
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, flapSplayRad, 0] });
    const flapL = markNamedPart(makeMesh('barn_door_flap_l', sideFlapGeo, matYoke));
    doorLOffset.add(flapL);
    const hingeL = makeMesh('barn_hinge_l', hingeBarrelGeo, matBrass);
    doorLPivot.add(hingeL);

    // Right Barn Door (`door_r_pivot`, -X edge)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', lampOffset, [-(L.gelHalfW - 0.004 * S), 0, L.canFront + 0.012 * S], {
      role: 'barn_door_r',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-40, 85] }
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -flapSplayRad, 0] });
    const flapR = markNamedPart(makeMesh('barn_door_flap_r', sideFlapGeo, matYoke));
    doorROffset.add(flapR);
    const hingeR = makeMesh('barn_hinge_r', hingeBarrelGeo, matBrass);
    doorRPivot.add(hingeR);

    // Top & Bottom Barn Flaps (splayed symmetrically on +Y / -Y edges)
    const tbHalfW = L.gelHalfW * 0.84;
    const tbFlapPts = [
      [-tbHalfW, 0],
      [tbHalfW, 0],
      [tbHalfW * 1.12, L.barnLen * 0.90],
      [-tbHalfW * 1.12, L.barnLen * 0.90]
    ];
    const tbFlapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tbFlapPts, flapThick, 0.0028 * S, {
      axis: 'y',
      cornerRadius: 0.010 * S,
      bevelSegments: 1
    }));

    const flapTop = markNamedPart(makeMesh('barn_door_flap_top', tbFlapGeo, matYoke));
    flapTop.position.set(0, L.gelHalfW - 0.004 * S, L.canFront + 0.012 * S);
    flapTop.rotation.x = -flapSplayRad;
    lampOffset.add(flapTop);

    const flapBot = markNamedPart(makeMesh('barn_door_flap_bot', tbFlapGeo, matYoke));
    flapBot.position.set(0, -(L.gelHalfW - 0.004 * S), L.canFront + 0.012 * S);
    flapBot.rotation.x = flapSplayRad;
    lampOffset.add(flapBot);

    for (const [hName, hy] of [['barn_hinge_top', L.gelHalfW - 0.004 * S], ['barn_hinge_bot', -(L.gelHalfW - 0.004 * S)]]) {
      const hPin = makeMesh(hName, hingeBarrelGeo, matBrass);
      hPin.rotation.z = Math.PI * 0.5;
      hPin.position.set(0, hy, L.canFront + 0.012 * S);
      lampOffset.add(hPin);
    }

    sideFlapGeo.dispose();
    tbFlapGeo.dispose();
    hingeBarrelGeo.dispose();
  }

  // ---- Rear DMX Control Panel, Ports, Aim Handle & Asymmetric Power Tail (Back-3/4 Polish) ----
  const dmxBoxW = L.rCan * 1.18;
  const dmxBoxH = L.rCan * 0.88;
  const dmxBoxD = 0.056 * S;
  const rearDmxGeo = makeRecessedPanel(dmxBoxW, dmxBoxH, dmxBoxD, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearDmxBox = markNamedPart(makeMesh('rear_dmx_housing', rearDmxGeo, matYoke));
  rearDmxBox.position.set(0, 0, -L.canRear - dmxBoxD * 0.36);
  lampOffset.add(rearDmxBox);
  rearDmxGeo.dispose();

  const screenPlateGeo = makeRoundedBox(dmxBoxW * 0.78, dmxBoxH * 0.44, 0.008 * S, 0.003 * S, 1, 2.4);
  const screenPlate = makeMesh('rear_dmx_display_plate', screenPlateGeo, matRubber);
  screenPlate.position.set(0, dmxBoxH * 0.14, -L.canRear - dmxBoxD * 0.72);
  lampOffset.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('rear_dmx_screen_decal', screenPlate, matDmxDecal, [dmxBoxW * 0.74, dmxBoxH * 0.40], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: lampOffset
  });

  // Twin XLR DMX Ports + PowerCON Inlet + Status LED
  const xlrGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.015 * S, 0.014 * S],
    [0.011 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  for (const [pName, px, pMat] of [
    ['dmx_xlr_in', -dmxBoxW * 0.24, matHardware],
    ['dmx_xlr_out', 0, matHardware],
    ['powercon_inlet', dmxBoxW * 0.24, matBrass]
  ]) {
    const port = makeMesh(pName, xlrGeo, pMat);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, -dmxBoxH * 0.24, -L.canRear - dmxBoxD * 0.68);
    lampOffset.add(port);
  }
  xlrGeo.dispose();

  const statusLed = makeMesh('rear_dmx_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matStatusLed, false);
  statusLed.position.set(dmxBoxW * 0.34, dmxBoxH * 0.28, -L.canRear - dmxBoxD * 0.76);
  lampOffset.add(statusLed);

  // Rear Tubular Aiming Grab Handle (U-bar above DMX panel)
  const grabW = L.rCan * 0.56;
  const grabGeo = makeTaperedTube([
    [-grabW, L.rCan * 0.58, -L.canRear + 0.014 * S],
    [-grabW * 0.95, L.rCan * 0.66, -L.canRear - 0.048 * S],
    [0, L.rCan * 0.68, -L.canRear - 0.056 * S],
    [grabW * 0.95, L.rCan * 0.66, -L.canRear - 0.048 * S],
    [grabW, L.rCan * 0.58, -L.canRear + 0.014 * S]
  ], 0.0095 * S, 18, 8);
  const grabHandle = markNamedPart(makeMesh('rear_aim_handle', grabGeo, matHardware));
  lampOffset.add(grabHandle);
  grabGeo.dispose();

  // Safety Cable Anchor Loop (brass eyelet at upper rear rim)
  const safetyLoop = makeMesh('safety_cable_eyelet', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14), matBrass);
  safetyLoop.rotation.y = Math.PI * 0.5;
  safetyLoop.position.set(0, L.rCan * 0.88, -L.canRear * 0.78);
  lampOffset.add(safetyLoop);

  // Asymmetric Side Spec Badge (+X flank) & Coiled Power Pigtail (-X rear corner)
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.048 * S, 0.092 * S, 0.003 * S, 1, 2.4));
  const badgePlate = makeMesh('side_spec_badge_plate', badgePlateGeo, matHardware);
  badgePlate.position.set(L.rCan * 0.975, L.rCan * 0.28, -L.canRear * 0.08);
  badgePlate.rotation.z = 0.28;
  lampOffset.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('side_spec_decal', badgePlate, matSpecDecal, [0.084 * S, 0.042 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: lampOffset
  });

  const cableGeo = makeTaperedTube([
    [-dmxBoxW * 0.34, -dmxBoxH * 0.30, -L.canRear - dmxBoxD * 0.45],
    [-dmxBoxW * 0.48, -dmxBoxH * 0.46, -L.canRear - dmxBoxD * 0.95],
    [-dmxBoxW * 0.62, -dmxBoxH * 0.26, -L.canRear - dmxBoxD * 1.12],
    [-dmxBoxW * 0.52, -dmxBoxH * 0.05, -L.canRear - dmxBoxD * 0.85],
    [-dmxBoxW * 0.38, -dmxBoxH * 0.12, -L.canRear - dmxBoxD * 0.58]
  ], 0.0085 * S, 20, 8);
  const powerPigtail = markNamedPart(makeMesh('power_cable_pigtail', cableGeo, matRubber));
  lampOffset.add(powerPigtail);
  cableGeo.dispose();

  // ---- Standard Sockets & Colliders ----
  addSocket('vfx_muzzle', lampOffset, [0, 0, L.canFront + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', lampOffset, [0, L.rCan * 1.06, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseBarH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePlate, spurLeft, spurRight], {
    name: 'col_yoke_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([canMesh, gelFrame, rearDmxBox], {
    name: 'col_lamp_barrel',
    type: 'box',
    parentNode: lampOffset,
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