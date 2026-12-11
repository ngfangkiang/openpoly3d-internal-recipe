// Asset: strip_bay_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial linear LED high-bay strip luminaire with heatsink, recessed optical bay, wire guard & suspension rig
export const meta = {
  id: 'strip_bay_light',
  name: 'Industrial Strip Bay Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_luminaire', 'night_emissive_light', 'industrial_fixture', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'industrial', 'warehouse', 'bay_light', 'led', 'ceiling', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling suspension rail for truss clamps or junction boxes',
    slot_1: 'Right end-cap conduit port for industrial electrical piping',
    slot_2: 'Underside optical bay center for volumetric light cone or glare VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'factory_slate',
      options: ['factory_slate', 'warehouse_white', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fixtureLength: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.00,
      max: 2.20,
      step: 0.10
    },
    hasWireGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideReflectors: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Factory Slate High-Bay',
      values: { colorway: 'factory_slate', accentColor: '', fixtureLength: 1.60, hasWireGuard: true, hasSideReflectors: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Strip',
      values: { colorway: 'warehouse_white', accentColor: '', fixtureLength: 1.00, hasWireGuard: false, hasSideReflectors: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Foundry Double-Bay',
      values: { colorway: 'hazard_amber', accentColor: '', fixtureLength: 2.20, hasWireGuard: true, hasSideReflectors: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Shift Active Bay',
      values: { colorway: 'factory_slate', accentColor: '#00E5FF', fixtureLength: 1.70, hasWireGuard: true, hasSideReflectors: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Wing Enamel Bay',
      values: { colorway: 'warehouse_white', accentColor: '#FF9E2C', fixtureLength: 1.40, hasWireGuard: false, hasSideReflectors: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_cage_wall_sconce',
    'warehouse_emergency_exit_sign',
    'overhead_conduit_junction_box',
    'tripod_work_floodlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['factory_slate', 'warehouse_white', 'hazard_amber'], 'factory_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fixtureLength = clamp(options.fixtureLength, 1.00, 2.20, 1.60);
  const hasWireGuard = options.hasWireGuard !== undefined ? Boolean(options.hasWireGuard) : true;
  const hasSideReflectors = options.hasSideReflectors !== undefined ? Boolean(options.hasSideReflectors) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fixtureLength, hasWireGuard, hasSideReflectors, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatheringMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const PALETTES = {
    factory_slate:   { housing: '#48505C', trim: '#D99B26', metal: '#B8C4D0', rubber: '#2E333B', lens: '#DFF4FF', led: '#FFF3D6', status: '#3FB950' },
    warehouse_white: { housing: '#D8E0EA', trim: '#3D4550', metal: '#B2BECB', rubber: '#323740', lens: '#FFF6E8', led: '#FFE9B8', status: '#00E5FF' },
    hazard_amber:    { housing: '#363C45', trim: '#D67422', metal: '#C29B48', rubber: '#282C33', lens: '#FFE5B4', led: '#FF9E2C', status: '#FF5252' }
  };
  const pal = PALETTES[colorway] || PALETTES.factory_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const fixtureLen = fixtureLength * S;
  const halfLen = fixtureLen * 0.5;
  const bodyW = fixtureLen - 0.04 * S;
  const bodyH = 0.088 * S;
  const bodyD = 0.24 * S;
  const opticalH = 0.068 * S;
  const opticalW = bodyW - 0.018 * S;
  const opticalD = bodyD - 0.018 * S;
  const guardDrop = hasWireGuard ? 0.044 * S : 0.0;
  const opticalBottomY = guardDrop;
  const opticalCenterY = opticalBottomY + opticalH * 0.5;
  const bodyCenterY = opticalBottomY + opticalH + bodyH * 0.5 - 0.008 * S;
  const bodyTopY = bodyCenterY + bodyH * 0.5;
  const driverW = Math.min(fixtureLen * 0.36, 0.54 * S);
  const driverH = 0.076 * S;
  const driverD = bodyD * 0.68;
  const driverCenterY = bodyTopY + driverH * 0.5 - 0.008 * S;
  const driverTopY = driverCenterY + driverH * 0.5;
  const canopyY = bodyTopY + 0.34 * S;
  const hangerX = Math.max(driverW * 0.5 + 0.13 * S, halfLen - 0.22 * S);
  const baffleCount = Math.max(3, Math.round(fixtureLength * 3.0));
  const guardRibCount = Math.max(4, Math.round(fixtureLength * 3.5));

  const L = strictLayout({
    S, fixtureLen, halfLen, bodyW, bodyH, bodyD,
    opticalH, opticalW, opticalD, guardDrop, opticalBottomY, opticalCenterY,
    bodyCenterY, bodyTopY, driverW, driverH, driverD, driverCenterY, driverTopY,
    canopyY, hangerX, baffleCount, guardRibCount, hasWireGuard, hasSideReflectors
  });

  const matHousing = makeMat('mat_bay_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: weatheringMode
  });
  const matTrim = makeMat('mat_bay_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.38,
    microTexture: true, microKind: 'metal', weathering: weatheringMode
  });
  const matMetal = makeMat('mat_bay_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: weatheringMode
  });
  const matRubber = makeMat('mat_bay_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDiffuser = makeMat('mat_bay_diffuser', 'glass_clear', {
    color: pal.lens, roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_bay_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_bay_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.32,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.factory_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_bay_housing) matByName.mat_bay_housing.color.set(p.housing);
    if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
    if (matByName.mat_bay_metal) matByName.mat_bay_metal.color.set(p.metal);
    if (matByName.mat_bay_rubber) matByName.mat_bay_rubber.color.set(p.rubber);
    if (matByName.mat_bay_diffuser) matByName.mat_bay_diffuser.color.set(p.lens);
    if (matByName.mat_bay_led_core) {
      matByName.mat_bay_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_bay_led_core, lHex, 0.26);
      setNightEmissive(matByName.mat_bay_led_core, lHex, 1.65);
    }
    if (matByName.mat_bay_status_led) {
      matByName.mat_bay_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_bay_status_led, sHex, 0.32);
      setNightEmissive(matByName.mat_bay_status_led, sHex, 1.45);
    }
  });

  // 1. Primary Structural Chassis & Downward-Opening Optical Bay
  const opticalGeo = makeRecessedPanel(
    L.opticalW, L.opticalH, L.opticalD,
    0.024 * S, L.opticalH * 0.72, 0.008 * S, { upAxis: '-y' }
  );
  const opticalMesh = markNamedPart(makeMesh('bay_optical_bezel', opticalGeo, matHousing));
  opticalMesh.position.set(0, L.opticalCenterY, 0);
  animGroup.add(opticalMesh);
  opticalGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.014 * S,
    { segments: 2, smoothness, taper: 0.90 }
  ));
  const bodyMesh = markNamedPart(makeMesh('bay_chassis_body', bodyGeo, matHousing));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Inner Linear LED Emitter Strips + Transverse Baffles + Frosted Diffuser
  const ledStripGeo = makeRoundedBox(L.opticalW - 0.07 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  for (const [idx, sz] of [-1, 1].entries()) {
    const strip = markNamedPart(makeMesh(`bay_led_strip_${idx + 1}`, ledStripGeo, matLedCore, false));
    strip.position.set(0, L.opticalBottomY + L.opticalH * 0.56, sz * (L.opticalD * 0.22));
    animGroup.add(strip);
  }
  ledStripGeo.dispose();

  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.opticalH * 0.44, L.opticalD - 0.056 * S, 0.003 * S, 1, 2.6));
  const baffleSpan = L.opticalW - 0.14 * S;
  for (let i = 0; i < L.baffleCount; i++) {
    const u = L.baffleCount === 1 ? 0 : (i / (L.baffleCount - 1)) - 0.5;
    const baffle = makeMesh(`bay_optical_baffle_${i + 1}`, baffleGeo, matMetal);
    baffle.position.set(u * baffleSpan, L.opticalBottomY + L.opticalH * 0.34, 0);
    animGroup.add(baffle);
  }
  baffleGeo.dispose();

  const diffuserGeo = makeRoundedBox(L.opticalW - 0.052 * S, 0.014 * S, L.opticalD - 0.052 * S, 0.005 * S, 1, 2.3);
  const diffuserMesh = markNamedPart(makeMesh('bay_frosted_diffuser', diffuserGeo, matDiffuser, false));
  diffuserMesh.position.set(0, L.opticalBottomY + 0.014 * S, 0);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  // 2. Sculpted End-Caps, Central Ballast Driver Box & Top Heatsink Fins
  const capW = 0.044 * S;
  const capH = L.bodyH + L.opticalH + 0.006 * S;
  const capD = L.bodyD + 0.018 * S;
  const capPts = [
    [-capD * 0.44,  capH * 0.50],
    [ capD * 0.44,  capH * 0.50],
    [ capD * 0.50,  capH * 0.14],
    [ capD * 0.48, -capH * 0.50],
    [-capD * 0.48, -capH * 0.50],
    [-capD * 0.50,  capH * 0.14]
  ];
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, capW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const capCenterY = (L.opticalBottomY + L.bodyTopY) * 0.5;
  for (const sx of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`bay_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matTrim));
    cap.position.set(sx * (L.halfLen - capW * 0.35), capCenterY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  const driverGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.driverW, L.driverH, L.driverD, 0.012 * S,
    { segments: 2, smoothness, taper: 0.92 }
  ));
  const driverMesh = markNamedPart(makeMesh('bay_driver_housing', driverGeo, matTrim));
  driverMesh.position.set(0, L.driverCenterY, 0);
  animGroup.add(driverMesh);
  driverGeo.dispose();

  // Top Extruded Aluminum Heatsink Cooling Ribs (Left & Right Wings)
  const finSpan = Math.max(0.14 * S, L.halfLen - L.driverW * 0.5 - 0.07 * S);
  const finCenterX = L.driverW * 0.5 + finSpan * 0.5 + 0.016 * S;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(finSpan, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [fzIdx, fz] of [-0.068, -0.024, 0.024, 0.068].entries()) {
      const fin = makeMesh(`bay_heatsink_fin_${sx > 0 ? 'l' : 'r'}_${fzIdx + 1}`, finGeo, matMetal);
      fin.position.set(sx * finCenterX, L.bodyTopY + 0.008 * S, fz * S);
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  // 3. Asymmetric Hardware: Armored Conduit Gland + Pigtail (+X) & Status Beacon (-X)
  const glandProfile = [
    [0, 0.0], [0.024 * S, 0.0], [0.026 * S, 0.014 * S],
    [0.020 * S, 0.018 * S], [0.022 * S, 0.036 * S],
    [0.015 * S, 0.042 * S], [0.014 * S, 0.056 * S], [0, 0.058 * S]
  ];
  const glandGeo = makeLatheProfile(glandProfile, 12);
  const glandMesh = markNamedPart(makeMesh('bay_conduit_gland', glandGeo, matMetal));
  glandMesh.rotation.z = -Math.PI * 0.5;
  glandMesh.position.set(L.halfLen + 0.006 * S, L.bodyCenterY + 0.006 * S, 0);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const cablePts = [
    [L.halfLen + 0.052 * S, L.bodyCenterY + 0.006 * S, 0],
    [L.halfLen + 0.084 * S, L.bodyTopY + 0.046 * S, -0.012 * S],
    [L.halfLen * 0.62, L.driverTopY + 0.032 * S, -0.016 * S],
    [L.driverW * 0.5 - 0.012 * S, L.driverCenterY + 0.004 * S, 0]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.011 * S, 16, 8, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('bay_armored_conduit', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const statusBezelGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  const statusBezel = makeMesh('bay_status_bezel', statusBezelGeo, matRubber);
  statusBezel.position.set(-L.driverW * 0.34, L.driverCenterY, L.driverD * 0.5 + 0.004 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const rLed = 0.0095 * S;
  const statusDomeGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const statusDome = markNamedPart(makeMesh('bay_status_indicator', statusDomeGeo, matStatusLed, false));
  statusDome.position.set(-L.driverW * 0.34, L.driverCenterY, L.driverD * 0.5 + 0.016 * S);
  animGroup.add(statusDome);
  statusDomeGeo.dispose();

  // Chunky 1.5x Industrial Hex Fastener Bolts on End-Caps & Driver Box
  const rBolt = 0.009 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bCap = makeMesh(`bay_cap_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bCap.rotation.z = Math.PI * 0.5;
      bCap.position.set(sx * (L.halfLen + 0.008 * S), capCenterY - 0.02 * S, sz * (capD * 0.32));
      animGroup.add(bCap);

      const bDrv = makeMesh(`bay_driver_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bDrv.position.set(sx * (L.driverW * 0.42), L.driverTopY + 0.004 * S, sz * (L.driverD * 0.36));
      animGroup.add(bDrv);
    }
  }
  boltGeo.dispose();

  // 4. Optional Dual-Wing Angled Side Reflectors
  if (L.hasSideReflectors) {
    const wingLen = L.bodyW - 0.02 * S;
    const wingChord = 0.135 * S;
    const wingThick = 0.012 * S;
    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingLen, wingThick, wingChord, 0.004 * S, 1, 2.6));
    const wingY = L.opticalBottomY + L.opticalH * 0.58;
    const wingZDist = L.bodyD * 0.5 + 0.044 * S;

    for (const sz of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`bay_reflector_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matHousing));
      wing.position.set(0, wingY, sz * wingZDist);
      wing.rotation.x = sz * 0.52;
      animGroup.add(wing);

      for (const [gIdx, gx] of [-L.bodyW * 0.38, 0, L.bodyW * 0.38].entries()) {
        makeStrutBetween(
          `bay_wing_gusset_${sz > 0 ? 'f' : 'b'}_${gIdx + 1}`,
          [gx, L.bodyCenterY + 0.006 * S, sz * (L.bodyD * 0.44)],
          [gx, wingY + 0.006 * S, sz * (wingZDist + 0.012 * S)],
          0.008 * S, matTrim, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    wingGeo.dispose();
  }

  // 5. Optional Protective Industrial Wire Guard Cage
  if (L.hasWireGuard) {
    const rWire = 0.0048 * S;
    const cageHalfD = L.opticalD * 0.44;
    const cageBotY = rWire * 1.4;
    const cageTopY = L.opticalBottomY + 0.018 * S;
    const cageSpan = L.opticalW - 0.06 * S;

    for (let i = 0; i < L.guardRibCount; i++) {
      const u = (i / (L.guardRibCount - 1)) - 0.5;
      const gx = u * cageSpan;
      const hoopPts = [
        [gx, cageTopY, -cageHalfD],
        [gx, cageBotY + 0.008 * S, -cageHalfD * 0.94],
        [gx, cageBotY, -cageHalfD * 0.42],
        [gx, cageBotY,  cageHalfD * 0.42],
        [gx, cageBotY + 0.008 * S,  cageHalfD * 0.94],
        [gx, cageTopY,  cageHalfD]
      ];
      const hoopGeo = makeTaperedTube(hoopPts, rWire, 14, 6, { capEnds: true });
      const hoop = makeMesh(`bay_wire_hoop_${i + 1}`, hoopGeo, matMetal);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }

    for (const [rIdx, rz] of [-cageHalfD * 0.56, 0, cageHalfD * 0.56].entries()) {
      makeStrutBetween(
        `bay_wire_rail_${rIdx + 1}`,
        [-cageSpan * 0.5 - 0.01 * S, cageBotY + rWire * 1.35, rz],
        [ cageSpan * 0.5 + 0.01 * S, cageBotY + rWire * 1.35, rz],
        rWire * 0.92, matMetal, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 6. Overhead Suspension Yokes, Twin V-Cables & Ceiling Mounting Rail
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, L.bodyD * 0.72, 0.008 * S, 1, 2.6));
  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.12 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hx = sx * L.hangerX;
    const yoke = markNamedPart(makeMesh(`bay_suspension_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matMetal));
    yoke.position.set(hx, L.bodyTopY + 0.012 * S, 0);
    animGroup.add(yoke);

    const anchor = markNamedPart(makeMesh(`bay_ceiling_anchor_${sx > 0 ? 'l' : 'r'}`, anchorGeo, matTrim));
    anchor.position.set(hx, L.canopyY + 0.014 * S, 0);
    animGroup.add(anchor);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `bay_v_cable_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [hx, L.bodyTopY + 0.020 * S, sz * (L.bodyD * 0.28)],
        [hx, L.canopyY + 0.008 * S, sz * 0.018 * S],
        0.0055 * S, matMetal, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  yokeGeo.dispose();
  anchorGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hangerX * 2 + 0.14 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.6));
  const railMesh = markNamedPart(makeMesh('bay_ceiling_rail', railGeo, matHousing));
  railMesh.position.set(0, L.canopyY + 0.026 * S, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  // 7. Industrial Spec & High-Voltage Decals (Front & Back Driver Faces)
  const matSpecDecal = makeCanvasDecal('mat_bay_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0A228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E0A228';
    ctx2d.fillRect(24, 24, w - 48, 56);
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HB-400 HIGH BAY LED', w * 0.5, 52, w - 68);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('240V AC  |  IP65  |  5000K', w * 0.5, 132, w - 68);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('CAUTION: DISCONNECT BEFORE SERVICE', w * 0.5, 194, w - 68);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('bay_driver_front_label', driverMesh, matSpecDecal, [L.driverW * 0.56, L.driverH * 0.68], {
    face: '+z',
    offsetUV: [L.driverW * 0.08, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('bay_driver_back_label', driverMesh, matSpecDecal, [L.driverW * 0.58, L.driverH * 0.68], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Hardware Interface Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.canopyY + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfLen + 0.062 * S, L.bodyCenterY + 0.006 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.opticalBottomY, 0], [Math.PI, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([opticalMesh, bodyMesh, driverMesh], {
    name: 'col_bay_fixture',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([railMesh], {
    name: 'col_bay_ceiling_rail',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}