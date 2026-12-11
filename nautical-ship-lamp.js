// Asset: nautical_ship_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'nautical_ship_lamp',
  name: 'Nautical Ship Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'hangable_prop', 'customizable_colorway'],
  sceneTags: ['lamp', 'lantern', 'ship', 'nautical', 'maritime', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top forged bail ring anchor for hanging from ship beams, hooks, or davits',
    interior_socket: 'Center of the Fresnel glass chamber for custom flame VFX or arcane cores',
    slot_1: 'Front brass nameplate bezel mount for ship crest or signal tag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_brass',
      options: ['weathered_brass', 'copper_galleon', 'iron_lighthouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.86,
      step: 0.04
    },
    cageGuardBars: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasRopeWrap: {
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
      label: 'Weathered Brass Lantern',
      values: { colorway: 'weathered_brass', accentColor: '', lampHeight: 0.62, cageGuardBars: 4, hasRopeWrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cabin Lamp',
      values: { colorway: 'iron_lighthouse', accentColor: '', lampHeight: 0.46, cageGuardBars: 3, hasRopeWrap: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Galleon Beacon',
      values: { colorway: 'copper_galleon', accentColor: '', lampHeight: 0.86, cageGuardBars: 6, hasRopeWrap: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Watch Deck Glow',
      values: { colorway: 'weathered_brass', accentColor: '#FF9E2C', lampHeight: 0.66, cageGuardBars: 4, hasRopeWrap: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Signal Lantern',
      values: { colorway: 'copper_galleon', accentColor: '#00E5FF', lampHeight: 0.74, cageGuardBars: 5, hasRopeWrap: false, nightMode: true, scale: 1.1 }
    }
  },
  relatedAssets: [
    'ship_wall_sconce',
    'nautical_compass_binnacle',
    'brass_ship_bell',
    'harbor_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_brass', 'copper_galleon', 'iron_lighthouse'], 'weathered_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.46, 0.86, 0.62);
  const cageGuardBars = clampInt(options.cageGuardBars, 3, 6, 4);
  const hasRopeWrap = options.hasRopeWrap !== undefined ? Boolean(options.hasRopeWrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, cageGuardBars, hasRopeWrap, nightMode, scale: scaleVal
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
    weathered_brass: { metal: '#C89B46', dark: '#3D3730', wood: '#7C4F2B', rope: '#C9B288', glass: '#B5E4F4', flame: '#FF9E2C', plaqueBg: '#2B241B' },
    copper_galleon:  { metal: '#B86A43', dark: '#362D2A', wood: '#5E3820', rope: '#D4BE96', glass: '#BCE8EE', flame: '#FF8A2B', plaqueBg: '#2A1D18' },
    iron_lighthouse: { metal: '#58626E', dark: '#2A3038', wood: '#6B4E34', rope: '#B8A88C', glass: '#A7D8F2', flame: '#FFD066', plaqueBg: '#1F252D' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const H = lampHeight * S;
  const plinthH = H * 0.085;
  const tankH = H * 0.235;
  const glassH = H * 0.345;
  const chimneyH = H * 0.175;
  const capH = H * 0.105;
  const rPlinth = 0.165 * S;
  const rTank = 0.148 * S;
  const rGlass = 0.102 * S;
  const rCage = 0.128 * S;
  const rChimney = 0.118 * S;
  const rCap = 0.142 * S;
  const tankBaseY = plinthH * 0.86;
  const glassBaseY = tankBaseY + tankH;
  const glassTopY = glassBaseY + glassH;
  const flameBaseY = glassBaseY + glassH * 0.24;
  const chimneyTopY = glassTopY + chimneyH;
  const capTopY = chimneyTopY + capH;
  const bailApexY = capTopY + 0.115 * S;

  const L = strictLayout({
    S, H, plinthH, tankH, glassH, chimneyH, capH,
    rPlinth, rTank, rGlass, rCage, rChimney, rCap,
    tankBaseY, glassBaseY, glassTopY, flameBaseY, chimneyTopY, capTopY, bailApexY,
    cageGuardBars, hasRopeWrap
  });

  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_lamp_dark_metal', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matRope = makeMat('mat_lamp_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_dark_metal) matByName.mat_lamp_dark_metal.color.set(p.dark);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_rope) matByName.mat_lamp_rope.color.set(p.rope);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_lamp_flame, fHex, 1.85);
    }
  });

  const latheSeg = lodSeg(24, 14);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  // 1. Turned wooden deck plinth + 4 cast-iron mounting feet
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.22],
    [L.rPlinth * 0.98, L.plinthH * 0.62],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], latheSeg);
  const plinthMesh = markNamedPart(makeMesh('lamp_wood_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH * 0.72, 0.036 * S, 0.008 * S, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`lamp_deck_foot_${i + 1}`, footGeo, matDarkMetal);
    foot.position.set(Math.cos(ang) * (L.rPlinth * 0.92), L.plinthH * 0.36, Math.sin(ang) * (L.rPlinth * 0.92));
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Stepped brass oil reservoir tank + lower gallery rim
  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.98, 0],
    [L.rTank * 1.04, L.tankH * 0.14],
    [L.rTank * 1.01, L.tankH * 0.48],
    [L.rTank * 0.94, L.tankH * 0.76],
    [L.rCage * 1.03, L.tankH * 0.88],
    [L.rCage * 1.03, L.tankH * 1.02],
    [L.rGlass * 0.92, L.tankH * 1.02],
    [0, L.tankH * 0.96]
  ], latheSeg);
  const tankMesh = markNamedPart(makeMesh('lamp_oil_reservoir', tankGeo, matMetal));
  tankMesh.position.set(0, L.tankBaseY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const lowerTrimGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 1.05, 0],
    [L.rTank * 1.07, 0.016 * S],
    [L.rTank * 1.02, 0.026 * S],
    [0, 0.026 * S]
  ], latheSeg);
  const lowerTrim = makeMesh('lamp_base_bezel_ring', lowerTrimGeo, matDarkMetal);
  lowerTrim.position.set(0, L.tankBaseY + L.tankH * 0.04, 0);
  animGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  // 3. Asymmetric hardware: Oil filler cap (+X/+Z) & Wick adjuster cog (-X)
  const fillerAng = 0.62;
  const fillerBaseX = Math.sin(fillerAng) * (L.rTank * 0.76);
  const fillerBaseZ = Math.cos(fillerAng) * (L.rTank * 0.76);
  const fillerBaseY = L.tankBaseY + L.tankH * 0.72;
  const fillerGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.017 * S, 0.024 * S],
    [0.024 * S, 0.028 * S],
    [0.024 * S, 0.042 * S],
    [0.014 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  const fillerCap = markNamedPart(makeMesh('lamp_oil_filler_cap', fillerGeo, matMetal));
  fillerCap.position.set(fillerBaseX, fillerBaseY, fillerBaseZ);
  fillerCap.rotation.set(0.32 * Math.cos(fillerAng), 0, -0.32 * Math.sin(fillerAng));
  animGroup.add(fillerCap);
  fillerGeo.dispose();

  const fillerChain = makeStrutBetween(
    'lamp_filler_chain',
    [fillerBaseX * 1.05, fillerBaseY + 0.032 * S, fillerBaseZ * 1.05],
    [fillerBaseX * 1.18, L.tankBaseY + L.tankH * 0.56, fillerBaseZ * 1.18],
    [0.004 * S, 0.004 * S],
    matDarkMetal,
    { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
  );
  fillerChain.castShadow = false;

  const wickY = L.glassBaseY - 0.012 * S;
  makeStrutBetween(
    'lamp_wick_shaft',
    [-L.rGlass * 0.65, wickY, 0],
    [-L.rCage * 1.24, wickY, 0],
    [0.007 * S, 0.007 * S],
    matDarkMetal,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  const cogPts = makeCogPoints(10, 0.026 * S, 0.019 * S, 0.48);
  const wickKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const wickKnob = markNamedPart(makeMesh('lamp_wick_adjuster_knob', wickKnobGeo, matMetal));
  wickKnob.position.set(-L.rCage * 1.26, wickY, 0);
  animGroup.add(wickKnob);
  wickKnobGeo.dispose();

  // 4. Front nameplate plaque + nautical canvas decal (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('lamp_front_plaque', plaqueGeo, matDarkMetal));
  plaqueMesh.position.set(0, L.tankBaseY + L.tankH * 0.44, L.rTank * 0.96);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: pal.plaqueBg,
      primaryColor: pal.metal,
      accentColor: '#FFF2CC',
      transparentBg: false
    });
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(14, h * 0.64, w - 28, h * 0.24);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT WATCH', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });
  mountSurfaceDecal('lamp_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear bulkhead wall-hook bracket (-Z back-3/4 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.020 * S, 0.006 * S, 2, 2.4));
  const rearPlate = markNamedPart(makeMesh('lamp_rear_hook_plate', rearPlateGeo, matDarkMetal));
  rearPlate.position.set(0, L.tankBaseY + L.tankH * 0.56, -L.rTank * 0.95);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearHookGeo = makeTaperedTube([
    [0, L.tankBaseY + L.tankH * 0.72, -L.rTank * 0.98],
    [0, L.tankBaseY + L.tankH * 0.80, -L.rTank * 1.22],
    [0, L.tankBaseY + L.tankH * 0.64, -L.rTank * 1.26],
    [0, L.tankBaseY + L.tankH * 0.56, -L.rTank * 1.15]
  ], [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8);
  const rearHook = makeMesh('lamp_rear_bulkhead_hook', rearHookGeo, matMetal);
  animGroup.add(rearHook);
  rearHookGeo.dispose();

  // 6. Optional nautical hemp rope wrap + cleats (structure knob)
  if (L.hasRopeWrap) {
    const ropeGeo = wrapRibbonOnSurface(
      L.rTank * 1.01,
      L.tankBaseY + L.tankH * 0.22,
      L.tankBaseY + L.tankH * 0.66,
      { turns: 3.5, samples: 72, thickness: 0.015 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round' }
    );
    const ropeMesh = markNamedPart(makeMesh('lamp_hemp_rope_wrap', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.024 * S, 0.005 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const cleat = makeMesh(`lamp_rope_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matDarkMetal);
      cleat.position.set(sx * (L.rTank * 1.01), L.tankBaseY + L.tankH * 0.44, 0);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();
  }

  // 7. Inner burner cone + core_pivot energy flame
  const burnerGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 0.56, 0],
    [L.rGlass * 0.48, L.glassH * 0.16],
    [L.rGlass * 0.28, L.glassH * 0.26],
    [0, L.glassH * 0.26]
  ], 16);
  const burnerMesh = markNamedPart(makeMesh('lamp_burner_cone', burnerGeo, matDarkMetal));
  burnerMesh.position.set(0, L.glassBaseY - 0.012 * S, 0);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.005 * S, bobHz: 1.8 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0.010 * S],
    [0.028 * S, 0.032 * S],
    [0.022 * S, 0.064 * S],
    [0.010 * S, 0.094 * S],
    [0, 0.114 * S]
  ], 14);
  const flameMesh = markNamedPart(makeMesh('lamp_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const wickRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 12);
  const wickRing = makeMesh('lamp_wick_collar', wickRingGeo, matMetal, false);
  wickRing.rotation.x = Math.PI * 0.5;
  wickRing.position.set(0, 0.003 * S, 0);
  corePivot.add(wickRing);
  wickRingGeo.dispose();

  // 8. Ribbed Fresnel Glass Globe
  const glassPts = [
    [0, -0.012 * S],
    [L.rGlass * 0.88, -0.012 * S],
    [L.rGlass * 0.94, L.glassH * 0.06]
  ];
  const lensRibs = 5;
  for (let i = 0; i < lensRibs; i++) {
    const t0 = 0.10 + (i / lensRibs) * 0.80;
    const tMid = t0 + (0.40 / lensRibs);
    const t1 = t0 + (0.80 / lensRibs);
    const belly = 1.0 + 0.09 * Math.sin(((i + 0.5) / lensRibs) * Math.PI);
    glassPts.push([L.rGlass * 0.94 * belly, L.glassH * t0]);
    glassPts.push([L.rGlass * 1.05 * belly, L.glassH * tMid]);
    glassPts.push([L.rGlass * 0.94 * belly, L.glassH * t1]);
  }
  glassPts.push([L.rGlass * 0.92, L.glassH * 0.96]);
  glassPts.push([L.rGlass * 0.86, L.glassH + 0.012 * S]);
  glassPts.push([0, L.glassH + 0.012 * S]);

  const glassGeo = makeLatheProfile(glassPts, latheSeg);
  const glassMesh = markNamedPart(makeMesh('lamp_fresnel_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassBaseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 9. Upper gallery collar + Protective Brass Cage (cageGuardBars structure knob)
  const upperCollarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rCage * 1.04, -0.008 * S],
    [L.rCage * 1.06, 0.016 * S],
    [L.rChimney * 1.02, 0.036 * S],
    [0, 0.036 * S]
  ], latheSeg);
  const upperCollar = markNamedPart(makeMesh('lamp_upper_collar', upperCollarGeo, matMetal));
  upperCollar.position.set(0, L.glassTopY - 0.008 * S, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(L.rCage * 1.01, 0.0085 * S, 8, latheSeg);
  const midRing = markNamedPart(makeMesh('lamp_cage_mid_ring', midRingGeo, matMetal));
  midRing.rotation.x = Math.PI * 0.5;
  midRing.position.set(0, L.glassBaseY + L.glassH * 0.50, 0);
  animGroup.add(midRing);
  midRingGeo.dispose();

  for (let i = 0; i < L.cageGuardBars; i++) {
    const ang = (i / L.cageGuardBars) * Math.PI * 2 + Math.PI / L.cageGuardBars;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rEnd = L.rCage * 0.95;
    const rBow = L.rCage * 1.04;
    const barGeo = makeTaperedTube([
      [ca * rEnd, L.glassBaseY - 0.012 * S, sa * rEnd],
      [ca * rBow, L.glassBaseY + L.glassH * 0.28, sa * rBow],
      [ca * (rBow * 1.02), L.glassBaseY + L.glassH * 0.50, sa * (rBow * 1.02)],
      [ca * rBow, L.glassBaseY + L.glassH * 0.72, sa * rBow],
      [ca * rEnd, L.glassTopY + 0.012 * S, sa * rEnd]
    ], 0.0085 * S, 12, 8);
    const barMesh = makeMesh(`lamp_cage_bar_${i + 1}`, barGeo, matMetal);
    animGroup.add(barMesh);
    barGeo.dispose();

    const rBot = makeMesh(`lamp_cage_rivet_bot_${i + 1}`, rivetGeo, matDarkMetal);
    rBot.position.set(ca * (L.rCage * 1.02), L.glassBaseY - 0.006 * S, sa * (L.rCage * 1.02));
    animGroup.add(rBot);

    const rTop = makeMesh(`lamp_cage_rivet_top_${i + 1}`, rivetGeo, matDarkMetal);
    rTop.position.set(ca * (L.rCage * 1.02), L.glassTopY + 0.008 * S, sa * (L.rCage * 1.02));
    animGroup.add(rTop);
  }
  rivetGeo.dispose();

  // 10. Tiered Chimney Vent Dome, Exhaust Fins & Weather Cap (Top-down polish)
  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [L.rChimney, 0],
    [L.rChimney * 0.92, L.chimneyH * 0.35],
    [L.rChimney * 0.72, L.chimneyH * 0.48],
    [L.rChimney * 0.68, L.chimneyH * 0.96],
    [0, L.chimneyH]
  ], latheSeg);
  const chimneyMesh = markNamedPart(makeMesh('lamp_chimney_dome', chimneyGeo, matMetal));
  chimneyMesh.position.set(0, L.glassTopY + 0.020 * S, 0);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.chimneyH * 0.44, 0.036 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`lamp_vent_fin_${i + 1}`, ventFinGeo, matDarkMetal);
    fin.position.set(
      Math.cos(ang) * (L.rChimney * 0.72),
      L.glassTopY + 0.020 * S + L.chimneyH * 0.68,
      Math.sin(ang) * (L.rChimney * 0.72)
    );
    fin.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rCap, L.capH * 0.22],
    [L.rCap * 0.78, L.capH * 0.58],
    [L.rCap * 0.36, L.capH * 0.88],
    [L.rCap * 0.22, L.capH * 1.05],
    [0, L.capH * 1.12]
  ], latheSeg);
  const capMesh = markNamedPart(makeMesh('lamp_rain_cap', capGeo, matDarkMetal));
  capMesh.position.set(0, L.chimneyTopY + 0.006 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.018 * S, 0.018 * S],
    [0.026 * S, 0.032 * S],
    [0.014 * S, 0.044 * S],
    [0, 0.048 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('lamp_crown_finial', finialGeo, matMetal));
  finialMesh.position.set(0, L.capTopY + 0.004 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 11. Swinging Bail Handle, Hinge Lugs, Wooden Grip & Forged Hanging Ring
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, -0.018 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0.014 * S], [-0.016 * S, 0.018 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lugY = L.glassTopY + 0.012 * S;
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lamp_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matDarkMetal);
    lug.position.set(sx * (L.rCage * 1.04), lugY, 0);
    if (sx < 0) lug.rotation.y = Math.PI;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const bailPts = [];
  const bailSegs = 14;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    const bx = Math.cos(ang) * (L.rCap * 1.08);
    const by = lugY + Math.sin(ang) * (L.bailApexY - lugY);
    bailPts.push([bx, by, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 20, 8);
  const bailMesh = markNamedPart(makeMesh('lamp_bail_handle', bailGeo, matMetal));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.013 * S, -0.044 * S],
    [0.018 * S, -0.022 * S],
    [0.019 * S, 0],
    [0.018 * S, 0.022 * S],
    [0.013 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('lamp_bail_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.bailApexY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('lamp_hang_ring', hangRingGeo, matDarkMetal));
  hangRing.position.set(0, L.bailApexY + 0.036 * S, 0);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.bailApexY + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0.045 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.tankBaseY + L.tankH * 0.44, L.rTank * 1.06], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ship_lamp_body',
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