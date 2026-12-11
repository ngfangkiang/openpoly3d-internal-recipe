// Asset: reflective_traffic_cone | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi heavy octagonal rubber ballast base -> G2 tapered PVC cone body with stepped retro-reflective collars, stencil warning plaque, and top-mounted rotary LED hazard beacon.

export const meta = {
  id: 'reflective_traffic_cone',
  name: 'Reflective Traffic Cone',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'hazard_marker', 'stackable_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['traffic', 'cone', 'reflective', 'roadblock', 'construction', 'hazard', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown socket for stacking a second cone, barrier chain ring, or warning flag',
    slot_1: 'Front collar clip socket for attaching directional signage or caution tape',
    slot_2: 'Side collar clip socket for linking retractable barrier bars or rope hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'lime_hi_vis', 'cobalt_workzone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    reflectiveBands: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasTopBeacon: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Safety Cone',
      values: { colorway: 'safety_orange', accentColor: '', coneHeight: 0.90, reflectiveBands: 2, hasTopBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Pylon',
      values: { colorway: 'safety_orange', accentColor: '', coneHeight: 0.65, reflectiveBands: 1, hasTopBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Motorway Beacon Cone',
      values: { colorway: 'lime_hi_vis', accentColor: '', coneHeight: 1.15, reflectiveBands: 3, hasTopBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hazard Strobe Cone',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', coneHeight: 0.95, reflectiveBands: 2, hasTopBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Airport Tarmac Marker',
      values: { colorway: 'cobalt_workzone', accentColor: '#00E5FF', coneHeight: 0.85, reflectiveBands: 3, hasTopBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retractable_belt_stanchion',
    'wooden_sawhorse_barricade',
    'solar_flashing_road_flare',
    'concrete_jersey_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'lime_hi_vis', 'cobalt_workzone'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.65, 1.15, 0.90);
  const reflectiveBands = clampInt(options.reflectiveBands, 1, 3, 2);
  const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, reflectiveBands, hasTopBeacon, nightMode, scale: scaleVal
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
    safety_orange:   { cone: '#FF5A1F', stripe: '#EEF5FB', rubber: '#262B33', metal: '#B8C4D0', brass: '#D4A24C', beacon: '#FF9E2C' },
    lime_hi_vis:     { cone: '#9BE52A', stripe: '#EEF5FB', rubber: '#22272E', metal: '#B8C4D0', brass: '#3A414A', beacon: '#00E5FF' },
    cobalt_workzone: { cone: '#2F6FD6', stripe: '#EEF5FB', rubber: '#262B33', metal: '#B8C4D0', brass: '#D4A24C', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = 0.48 * S;
  const baseH = 0.058 * S;
  const footH = 0.014 * S;
  const skirtH = 0.028 * S;
  const bodyBotY = footH + baseH;
  const bodyH = (coneHeight - 0.072) * S;
  const bodyTopY = bodyBotY + bodyH;
  const rConeBot = 0.175 * S;
  const rConeTop = 0.056 * S;
  const rFlange = 0.205 * S;
  const rCrownLip = 0.064 * S;
  const plaqueW = 0.135 * S;
  const plaqueH = 0.095 * S;
  const plaqueD = 0.022 * S;
  const plaqueY = bodyBotY + bodyH * 0.16;
  const beaconBaseY = bodyTopY + 0.014 * S;
  const rBeaconPod = 0.046 * S;
  const beaconPodH = 0.044 * S;
  const rBeaconLens = 0.038 * S;
  const beaconLensH = 0.062 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, coneHeight, reflectiveBands, hasTopBeacon,
    baseW, baseH, footH, skirtH, bodyBotY, bodyH, bodyTopY,
    rConeBot, rConeTop, rFlange, rCrownLip,
    plaqueW, plaqueH, plaqueD, plaqueY,
    beaconBaseY, rBeaconPod, beaconPodH, rBeaconLens, beaconLensH, smoothVal
  });

  const evalConeRadiusAtY = (yWorld) => {
    const t = Math.max(0, Math.min(1, (yWorld - L.bodyBotY) / L.bodyH));
    return L.rConeBot + (L.rConeTop - L.rConeBot) * t;
  };
  const coneSlopeRad = Math.atan2(L.rConeBot - L.rConeTop, L.bodyH);

  // Materials (5-Tier PBR Roughness Ladder: 0.88 rubber -> 0.42 vinyl PVC -> 0.26 steel -> 0.18 retro-reflective -> 0.10 lens)
  const matCone = makeMat('mat_cone_pvc', 'primary_surface', {
    color: pal.cone,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.32,
    aoMode: 'warm'
  });
  const matRubber = makeMat('mat_ballast_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matReflective = makeMat('mat_reflective_collar', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.18,
    metalness: 0.28,
    hdrMetalness: 0.45,
    microTexture: true,
    microKind: 'carbon_weave',
    emissive: pal.stripe,
    emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: pal.stripe,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.stripe,
    nightEmissiveIntensity: 0.42
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.86
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matBeaconCore, {
    pulseHz: 1.8,
    pulseAmpRange: [0.65, 1.35]
  });

  const matHazardDecal = makeCanvasDecal('mat_cone_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Hazard diagonal corner ticks
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.lineTo(w * 0.22, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F5B82E';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.48, w * 0.35);

    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 256,
    height: 192,
    roughness: 0.32,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cone_pvc) matByName.mat_cone_pvc.color.set(p.cone);
    if (matByName.mat_ballast_rubber) matByName.mat_ballast_rubber.color.set(p.rubber);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.metal);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_reflective_collar) {
      matByName.mat_reflective_collar.color.set(p.stripe);
      setDayEmissive(matByName.mat_reflective_collar, p.stripe, 0.04);
      setNightEmissive(matByName.mat_reflective_collar, p.stripe, 0.42);
    }
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
  });

  // 1. Primary: Heavy Octagonal Rubber Ballast Base + Corner Feet
  const halfB = L.baseW * 0.5;
  const cham = L.baseW * 0.14;
  const octPts = [
    [-halfB + cham, -halfB],
    [halfB - cham, -halfB],
    [halfB, -halfB + cham],
    [halfB, halfB - cham],
    [halfB - cham, halfB],
    [-halfB + cham, halfB],
    [-halfB, halfB - cham],
    [-halfB, -halfB + cham]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.010 * S, {
    axis: 'y',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('cone_ballast_base', baseGeo, matRubber));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 Molded Rubber Corner Cleat Pads + 4 Base Weight Studs + 4 Gusset Ribs
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH + 0.010 * S, 0.105 * S, 0.010 * S, 1, L.smoothVal));
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, L.smoothVal));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.048 * S, 0.072 * S, 0.006 * S, 1, L.smoothVal, 0.65));

  for (const [ix, sx] of [-1, 1].entries()) {
    for (const [iz, sz] of [-1, 1].entries()) {
      const tag = `${ix === 0 ? 'r' : 'l'}_${iz === 0 ? 'b' : 'f'}`;
      const foot = makeMesh(`cone_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (halfB - 0.078 * S), (L.footH + 0.010 * S) * 0.5, sz * (halfB - 0.078 * S));
      animGroup.add(foot);

      const stud = makeMesh(`cone_ballast_stud_${tag}`, studGeo, matSteel);
      stud.position.set(sx * (halfB - 0.068 * S), L.bodyBotY + 0.004 * S, sz * (halfB - 0.068 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();
  studGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const rGusset = L.rConeBot + 0.016 * S;
    const gusset = makeMesh(`cone_base_gusset_${i + 1}`, gussetGeo, matCone);
    gusset.position.set(Math.sin(ang) * rGusset, L.bodyBotY + 0.018 * S, Math.cos(ang) * rGusset);
    gusset.rotation.y = ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Primary: Tapered G2 Vinyl Cone Body (Closed Watertight Lathe Solid)
  const coneLathePts = [
    [0, -0.012 * S],
    [L.rFlange, -0.012 * S],
    [L.rFlange, L.skirtH * 0.65],
    [L.rConeBot, L.skirtH],
    [L.rConeTop + (L.rConeBot - L.rConeTop) * 0.5, L.bodyH * 0.52],
    [L.rConeTop, L.bodyH - 0.018 * S],
    [L.rCrownLip, L.bodyH - 0.008 * S],
    [L.rCrownLip, L.bodyH + 0.014 * S],
    [L.rConeTop * 0.72, L.bodyH + 0.018 * S],
    [0, L.bodyH + 0.018 * S]
  ];
  const coneBodyGeo = makeLatheProfile(coneLathePts, 28, null, 42);
  const coneBodyMesh = markNamedPart(makeMesh('cone_tapered_body', coneBodyGeo, matCone));
  coneBodyMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(coneBodyMesh);
  coneBodyGeo.dispose();

  // Top Molded Grip Ring & Side Rope Hooks (Back-3/4 & Top-Down Visual Interest)
  const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rCrownLip * 2.15, 0.022 * S, L.rCrownLip * 1.45, 0.007 * S, 1, L.smoothVal
  ));
  const gripCollar = markNamedPart(makeMesh('cone_crown_grip_lug', gripCollarGeo, matCone));
  gripCollar.position.set(0, L.bodyTopY + 0.004 * S, 0);
  animGroup.add(gripCollar);
  gripCollarGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.026 * S, 0.006 * S, 1, L.smoothVal));
  const yHook = L.bodyBotY + L.bodyH * 0.82;
  const rHook = evalConeRadiusAtY(yHook);
  for (const [idx, sx] of [-1, 1].entries()) {
    const hook = makeMesh(`cone_chain_hook_${idx === 0 ? 'r' : 'l'}`, hookGeo, matSteel);
    hook.position.set(sx * (rHook + 0.006 * S), yHook, 0);
    hook.rotation.z = sx * coneSlopeRad;
    animGroup.add(hook);
  }
  hookGeo.dispose();

  // 3. Secondary: Stepped Retro-Reflective Collars (`reflectiveBands` = 1..3 structure knob)
  const bandSpecs = L.reflectiveBands === 1
    ? [{ u0: 0.50, u1: 0.76 }]
    : L.reflectiveBands === 2
      ? [{ u0: 0.34, u1: 0.52 }, { u0: 0.62, u1: 0.80 }]
      : [{ u0: 0.28, u1: 0.41 }, { u0: 0.49, u1: 0.62 }, { u0: 0.70, u1: 0.82 }];

  const stepProud = 0.0075 * S;
  for (let b = 0; b < bandSpecs.length; b++) {
    const { u0, u1 } = bandSpecs[b];
    const y0 = u0 * L.bodyH;
    const y1 = u1 * L.bodyH;
    const yMid = (y0 + y1) * 0.5;
    const r0 = L.rConeBot + (L.rConeTop - L.rConeBot) * u0 + stepProud;
    const r1 = L.rConeBot + (L.rConeTop - L.rConeBot) * u1 + stepProud;
    const rMid = (r0 + r1) * 0.5 + 0.0015 * S;

    const bandPts = [
      [0, y0],
      [r0 - 0.003 * S, y0],
      [r0, y0 + 0.004 * S],
      [rMid, yMid],
      [r1, y1 - 0.004 * S],
      [r1 - 0.003 * S, y1],
      [0, y1]
    ];
    const bandGeo = makeLatheProfile(bandPts, 28, null, 38);
    const bandMesh = markNamedPart(makeMesh(`reflective_band_${b + 1}`, bandGeo, matReflective));
    bandMesh.position.set(0, L.bodyBotY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 4. Secondary & Tertiary: Front & Rear Embossed Stencil Plaque + Caution Decal + Rivets
  const rPlaqueHost = evalConeRadiusAtY(L.plaqueY);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plaqueW, L.plaqueH, L.plaqueD, 0.006 * S, 1, L.smoothVal
  ));
  const plaqueMesh = markNamedPart(makeMesh('cone_front_plaque', plaqueGeo, matRubber));
  plaqueMesh.position.set(0, L.plaqueY, rPlaqueHost - 0.002 * S);
  plaqueMesh.rotation.x = -coneSlopeRad;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('cone_front_caution_decal', plaqueMesh, matHazardDecal, [L.plaqueW * 0.84, L.plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 Inspection Tag Boss & Twin Brass Fasteners
  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.088 * S, 0.046 * S, 0.018 * S, 0.005 * S, 1, L.smoothVal
  ));
  const rearBoss = markNamedPart(makeMesh('cone_rear_serial_plate', rearBossGeo, matBrass));
  rearBoss.position.set(0, L.plaqueY, -(rPlaqueHost - 0.002 * S));
  rearBoss.rotation.x = coneSlopeRad;
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // 5. Optional Top-Mounted LED Hazard Strobe Beacon (`hasTopBeacon` structure knob)
  let topStackY = L.bodyTopY + 0.018 * S;
  if (L.hasTopBeacon) {
    const podPts = [
      [0, -0.012 * S],
      [L.rBeaconPod * 0.88, -0.012 * S],
      [L.rBeaconPod, 0.006 * S],
      [L.rBeaconPod, L.beaconPodH * 0.78],
      [L.rBeaconLens + 0.004 * S, L.beaconPodH],
      [0, L.beaconPodH]
    ];
    const podGeo = makeLatheProfile(podPts, 20, null, 36);
    const podMesh = markNamedPart(makeMesh('beacon_collar_pod', podGeo, matRubber));
    podMesh.position.set(0, L.beaconBaseY, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal(
      'beacon_core',
      animGroup,
      [0, L.beaconBaseY + L.beaconPodH - 0.004 * S, 0],
      {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
      }
    ));

    const lensPts = [
      [0, -0.008 * S],
      [L.rBeaconLens, -0.008 * S],
      [L.rBeaconLens * 0.96, L.beaconLensH * 0.68],
      [L.rBeaconLens * 0.72, L.beaconLensH * 0.94],
      [0, L.beaconLensH]
    ];
    const lensGeo = makeLatheProfile(lensPts, 20, null, 38);
    const lensMesh = markNamedPart(makeMesh('beacon_strobe_lens', lensGeo, matBeaconCore));
    beaconPivot.add(lensMesh);
    lensGeo.dispose();

    const cageCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rBeaconLens * 1.75, 0.012 * S, L.rBeaconLens * 1.75, 0.004 * S, 1, L.smoothVal
    ));
    const cageCap = makeMesh('beacon_guard_cap', cageCapGeo, matSteel);
    cageCap.position.set(0, L.beaconLensH + 0.002 * S, 0);
    beaconPivot.add(cageCap);
    cageCapGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.010 * S, L.beaconLensH * 0.86, L.rBeaconLens * 2.18, 0.003 * S, 1, L.smoothVal
    ));
    const guardArchA = makeMesh('beacon_guard_arch_z', finGeo, matSteel);
    guardArchA.position.set(0, L.beaconLensH * 0.46, 0);
    beaconPivot.add(guardArchA);

    const guardArchB = makeMesh('beacon_guard_arch_x', finGeo, matSteel);
    guardArchB.position.set(0, L.beaconLensH * 0.46, 0);
    guardArchB.rotation.y = Math.PI * 0.5;
    beaconPivot.add(guardArchB);
    finGeo.dispose();

    topStackY = L.beaconBaseY + L.beaconPodH + L.beaconLensH + 0.008 * S;
  }

  // 6. Standard Hardware Sockets & Physics Colliders
  const ySlotFront = L.bodyBotY + L.bodyH * 0.65;
  const rSlotFront = evalConeRadiusAtY(ySlotFront);
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('slot_1', animGroup, [0, ySlotFront, rSlotFront + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [rHook + 0.016 * S, yHook, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(baseMesh, {
    name: 'col_cone_ballast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(coneBodyMesh, {
    name: 'col_cone_shaft',
    type: 'capsule',
    axis: 'y',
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