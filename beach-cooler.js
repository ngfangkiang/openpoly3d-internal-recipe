// Asset: beach_cooler | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted vinyl-chibi beach cooler with hollow insulated tub, hinged cup-holder lid, wheels, drain plug, decals & chilled drinks.

export const meta = {
  id: 'beach_cooler',
  name: 'Beach Cooler',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['beach', 'cooler', 'summer', 'camping', 'outdoor', 'drinks', 'ice', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated cooler cavity for chilled drinks, ice packs, or small pickups',
    top_stack: 'Top center of closed lid for stacking beach towels, radios, or snack boxes',
    cup_slot_1: 'Front-left molded lid cup holder for beverage cans or tumblers',
    cup_slot_2: 'Front-right molded lid cup holder for beverage cans or tumblers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_turquoise',
      options: ['ocean_turquoise', 'sunset_coral', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasIceAndDrinks: {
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
      label: 'Ocean Turquoise Cooler',
      values: { colorway: 'ocean_turquoise', accentColor: '', coolerWidth: 0.78, hasIceAndDrinks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Day Cooler',
      values: { colorway: 'retro_mint', accentColor: '', coolerWidth: 0.58, hasIceAndDrinks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sunset Party Cooler',
      values: { colorway: 'sunset_coral', accentColor: '', coolerWidth: 1.04, hasIceAndDrinks: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beach Glow Cooler',
      values: { colorway: 'ocean_turquoise', accentColor: '#00E5FF', coolerWidth: 0.82, hasIceAndDrinks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Surf Cooler',
      values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', coolerWidth: 0.96, hasIceAndDrinks: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_beach_chair',
    'striped_beach_umbrella',
    'portable_camp_lantern',
    'insulated_water_jug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_turquoise', 'sunset_coral', 'retro_mint'], 'ocean_turquoise');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coolerWidth = clamp(options.coolerWidth, 0.58, 1.04, 0.78);
  const hasIceAndDrinks = options.hasIceAndDrinks !== undefined ? Boolean(options.hasIceAndDrinks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, coolerWidth, hasIceAndDrinks, openAmount, nightMode, scale: scaleVal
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
    ocean_turquoise: { shell: '#1FA3B8', trim: '#FFF6E5', stripe: '#F4A236', rubber: '#333B45', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', canA: '#E84A5F', canB: '#3BB273', canC: '#F6B93B', bottle: '#47C1BF' },
    sunset_coral:    { shell: '#E45B4F', trim: '#FFF6E5', stripe: '#2B7A9E', rubber: '#363942', metal: '#C0CAD4', brass: '#D8A84E', glow: '#FF9E2C', canA: '#2F6FD6', canB: '#F4B942', canC: '#38A87A', bottle: '#FF8A5B' },
    retro_mint:      { shell: '#57B894', trim: '#F9F4E8', stripe: '#E46B52', rubber: '#3A414A', metal: '#B6C2CE', brass: '#CFA049', glow: '#00E5FF', canA: '#E85A4F', canB: '#F2B83B', canC: '#3A7CA5', bottle: '#6BD4CD' }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_turquoise;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = coolerWidth * S;
  const bodyH = 0.41 * S;
  const bodyD = 0.44 * S;
  const footH = 0.042 * S;
  const wallT = 0.046 * S;
  const cavityD = bodyH * 0.78;
  const lidH = 0.082 * S;
  const lidOverhang = 0.014 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rWheel = 0.068 * S;
  const wheelW = 0.040 * S;
  const wheelX = -bodyW * 0.5 - wheelW * 0.5 - 0.010 * S;
  const wheelZSpan = bodyD * 0.30;
  const rCup = 0.042 * S;
  const rCan = 0.031 * S;
  const rBottle = 0.029 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, wallT, cavityD, lidH, lidOverhang,
    lidHingeY, lidHingeZ, rWheel, wheelW, wheelX, wheelZSpan, rCup, rCan, rBottle
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.15, 2.65, 2.35) : 2.35;

  const matShell = makeMat('mat_cooler_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_cooler_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.02, surfaceFinish: 'satin', aoMode: 'warm'
  });
  const matStripe = makeMat('mat_cooler_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.48, metalness: 0.03
  });
  const matRubber = makeMat('mat_cooler_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cooler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matIce = makeMat('mat_cooler_ice', 'glass_clear', {
    color: '#DDF6FF', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.82, depthWrite: false
  });
  const matCanA = makeMat('mat_drink_can_a', 'metal_hardware', {
    color: pal.canA, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matCanB = makeMat('mat_drink_can_b', 'metal_hardware', {
    color: pal.canB, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matCanC = makeMat('mat_drink_can_c', 'metal_hardware', {
    color: pal.canC, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matBottle = makeMat('mat_drink_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.12, metalness: 0.14
  });
  const matGlow = makeMat('mat_cooler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_turquoise;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_shell) matByName.mat_cooler_shell.color.set(p.shell);
    if (matByName.mat_cooler_trim) matByName.mat_cooler_trim.color.set(p.trim);
    if (matByName.mat_cooler_stripe) matByName.mat_cooler_stripe.color.set(p.stripe);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.metal);
    if (matByName.mat_cooler_brass) matByName.mat_cooler_brass.color.set(p.brass);
    if (matByName.mat_drink_can_a) matByName.mat_drink_can_a.color.set(p.canA);
    if (matByName.mat_drink_can_b) matByName.mat_drink_can_b.color.set(p.canB);
    if (matByName.mat_drink_can_c) matByName.mat_drink_can_c.color.set(p.canC);
    if (matByName.mat_drink_bottle) matByName.mat_drink_bottle.color.set(p.bottle);
    if (matByName.mat_cooler_glow) {
      matByName.mat_cooler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cooler_glow, gHex, 1.35);
    }
  });

  // 1. Primary Hollow Insulated Tub
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.022 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cooler_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower Two-Tone Cream Skid Base & Mid Accent Belt (stepped proud to avoid coplanar overlap)
  const skidGeo = makeRoundedBox(L.bodyW + 0.014 * S, 0.072 * S, L.bodyD + 0.014 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.98
  });
  const skidMesh = markNamedPart(makeMesh('cooler_lower_skid', skidGeo, matTrim));
  skidMesh.position.set(0, L.footH + 0.036 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const beltGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.024 * S, L.bodyD + 0.012 * S, 0.008 * S, {
    segments: 2, smoothness: smoothVal
  });
  const beltMesh = makeMesh('cooler_accent_belt', beltGeo, matStripe);
  beltMesh.position.set(0, L.footH + 0.088 * S, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  // Corner Rubber Bumpers & Level Feet (+X side feet touch y = 0; -X side rides on sand wheels touching y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.012 * S, 2, 2.4));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.4));
  for (const sz of [-1, 1]) {
    const footR = makeMesh(`cooler_foot_pos_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
    footR.position.set(L.bodyW * 0.5 - 0.075 * S, (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.068 * S));
    animGroup.add(footR);

    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`cooler_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.footH + 0.056 * S, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Asymmetric Beach Sand Wheels (-X side) + Axle & Bracket
  const axleMountGeo = makeRoundedBox(0.042 * S, 0.065 * S, L.wheelZSpan * 2.05, 0.010 * S, 2, 2.4);
  const axleMount = makeMesh('cooler_axle_bracket', axleMountGeo, matRubber);
  axleMount.position.set(-L.bodyW * 0.5 + 0.008 * S, L.rWheel + 0.008 * S, 0);
  animGroup.add(axleMount);
  axleMountGeo.dispose();

  const axleBar = markNamedPart(makeStrutBetween(
    'cooler_wheel_axle',
    [L.wheelX, L.rWheel, -L.wheelZSpan],
    [L.wheelX, L.rWheel, L.wheelZSpan],
    0.012 * S,
    matMetal,
    { embed: 0.018 * S, parent: animGroup }
  ));
  axleBar.name = 'cooler_wheel_axle';

  const wheelTireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.84, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.84, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 18);
  const wheelHubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.54],
    [L.rWheel * 0.46, -L.wheelW * 0.54],
    [L.rWheel * 0.48, L.wheelW * 0.54],
    [0, L.wheelW * 0.54]
  ], 14);
  for (const [wIdx, wz] of [[1, -L.wheelZSpan], [2, L.wheelZSpan]]) {
    const tire = markNamedPart(makeMesh(`cooler_wheel_${wIdx}`, wheelTireGeo, matRubber));
    tire.rotation.z = Math.PI * 0.5;
    tire.position.set(L.wheelX, L.rWheel, wz);
    animGroup.add(tire);

    const hub = makeMesh(`cooler_wheel_hub_${wIdx}`, wheelHubGeo, matTrim);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(L.wheelX - 0.003 * S, L.rWheel, wz);
    animGroup.add(hub);

    makeStrutBetween(
      `cooler_wheel_strut_${wIdx}`,
      [-L.bodyW * 0.5 + 0.015 * S, L.rWheel, wz],
      [L.wheelX + 0.008 * S, L.rWheel, wz],
      0.014 * S,
      matMetal,
      { embed: 0.016 * S, parent: animGroup }
    );
  }
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();

  // Side Carry Bail Handles (+X and -X) + Tow Grip Bar (+X) + Threaded Drain Plug (+X lower corner)
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.16 * S, 0.008 * S, 2, 2.3));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const hMount = makeMesh(`cooler_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matTrim);
    hMount.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.footH + L.bodyH * 0.72, 0);
    animGroup.add(hMount);

    const bailGeo = makeTaperedTube([
      [sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.72, -0.068 * S],
      [sx * (L.bodyW * 0.5 + 0.044 * S), L.footH + L.bodyH * 0.54, -0.056 * S],
      [sx * (L.bodyW * 0.5 + 0.048 * S), L.footH + L.bodyH * 0.50, 0],
      [sx * (L.bodyW * 0.5 + 0.044 * S), L.footH + L.bodyH * 0.54, 0.056 * S],
      [sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.72, 0.068 * S]
    ], 0.012 * S, 16, 8);
    const bail = markNamedPart(makeMesh(`cooler_carry_handle_${sx > 0 ? 'l' : 'r'}`, bailGeo, matRubber));
    animGroup.add(bail);
    bailGeo.dispose();

    for (const rz of [-0.056 * S, 0.056 * S]) {
      const riv = makeMesh(`cooler_handle_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(sx * (L.bodyW * 0.5 + 0.020 * S), L.footH + L.bodyH * 0.72, rz);
      animGroup.add(riv);
    }
  }
  handleMountGeo.dispose();

  // Drain Plug on +X Side Lower Front
  const drainGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.016 * S],
    [0.019 * S, 0.024 * S],
    [0.022 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 14);
  const drainPlug = markNamedPart(makeMesh('cooler_drain_plug', drainGeo, matBrass));
  drainPlug.rotation.z = -Math.PI * 0.5;
  drainPlug.position.set(L.bodyW * 0.5 - 0.004 * S, L.footH + 0.062 * S, L.bodyD * 0.28);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // Front Twin T-Latches + Built-In Steel Bottle Opener + Night LED Status Bar
  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.4));
  const latchStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.088 * S, 0.020 * S, 0.008 * S, 2, 2.3));
  const latchTBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.3));
  for (const [lIdx, lx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const catchBlock = makeMesh(`cooler_latch_catch_${lIdx}`, latchCatchGeo, matTrim);
    catchBlock.position.set(lx, L.lidHingeY - 0.062 * S, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(catchBlock);

    const strap = markNamedPart(makeMesh(`cooler_latch_strap_${lIdx}`, latchStrapGeo, matRubber));
    strap.position.set(lx, L.lidHingeY - 0.036 * S, L.bodyD * 0.5 + 0.018 * S);
    animGroup.add(strap);

    const tbar = makeMesh(`cooler_latch_tbar_${lIdx}`, latchTBarGeo, matRubber);
    tbar.position.set(lx, L.lidHingeY - 0.074 * S, L.bodyD * 0.5 + 0.022 * S);
    animGroup.add(tbar);
  }
  latchCatchGeo.dispose();
  latchStrapGeo.dispose();
  latchTBarGeo.dispose();

  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0.036 * S], [0.022 * S, 0.036 * S],
    [0.026 * S, -0.012 * S], [0.016 * S, -0.036 * S],
    [-0.016 * S, -0.036 * S], [-0.026 * S, -0.012 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const opener = markNamedPart(makeMesh('cooler_bottle_opener', openerGeo, matMetal));
  opener.position.set(L.bodyW * 0.40, L.lidHingeY - 0.068 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(opener);
  openerGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bodyW * 0.34, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.2);
  const ledStrip = markNamedPart(makeMesh('cooler_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.lidHingeY - 0.024 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Rear Reinforcement Ribs & Twin Heavy-Duty Hinges (back_34 detail)
  const ribGeo = makeRoundedBox(L.bodyW * 0.74, 0.020 * S, 0.014 * S, 0.006 * S, 2, 2.4);
  for (let rIdx = 0; rIdx < 3; rIdx++) {
    const rib = makeMesh(`cooler_rear_rib_${rIdx + 1}`, ribGeo, matTrim);
    rib.position.set(0, L.footH + 0.145 * S + rIdx * 0.062 * S, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.020 * S, 0.006 * S, 2, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.074 * S, 10);
  for (const [hIdx, hx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const hLeaf = makeMesh(`cooler_rear_hinge_${hIdx}`, hingeLeafGeo, matMetal);
    hLeaf.position.set(hx, L.lidHingeY - 0.024 * S, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(hLeaf);

    const hPin = makeMesh(`cooler_hinge_pin_${hIdx}`, hingePinGeo, matBrass);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(hx, L.lidHingeY, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(hPin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // Front Surf Brand Decal + Back Circular Surf Club Sticker
  const matFrontBadge = makeCanvasDecal('mat_cooler_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C4E63';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4A236';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.48, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1FA3B8';
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.20, h * 0.42, w * 0.36, h * 0.68);
    ctx2d.lineTo(w * 0.36, h - 24);
    ctx2d.lineTo(24, h - 24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1C4E63';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUNCOAST', w * 0.65, h * 0.40, w * 0.56);
    ctx2d.fillStyle = '#E45B4F';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CHILL BOX 48', w * 0.65, h * 0.70, w * 0.54);
  }, { width: 512, height: 224, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('cooler_front_badge', bodyMesh, matFrontBadge, [L.bodyW * 0.44, 0.135 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackSticker = makeCanvasDecal('mat_cooler_back_sticker', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F4A236';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1FA3B8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 26, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1C4E63';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SURF', cx, cy - 22, w * 0.62);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CLUB', cx, cy + 28, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06 });
  mountSurfaceDecal('cooler_back_sticker', bodyMesh, matBackSticker, [0.105 * S, 0.105 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [-L.bodyW * 0.24, 0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Interior White Liner
  const innerW = L.bodyW - L.wallT * 2.0 - 0.014 * S;
  const innerD = L.bodyD - L.wallT * 2.0 - 0.014 * S;
  const cavityFloorY = L.lidHingeY - L.cavityD;
  const linerGeo = makeRoundedBox(innerW, 0.014 * S, innerD, 0.005 * S, 1, 2.4);
  const liner = makeMesh('cooler_inner_liner', linerGeo, matTrim);
  liner.position.set(0, cavityFloorY + 0.010 * S, 0);
  animGroup.add(liner);
  linerGeo.dispose();

  // Optional Interior Ice Bed, Faceted Ice Cubes & Chilled Drinks
  if (hasIceAndDrinks) {
    const iceBedGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.42, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4,
      scaleX: (innerW * 0.46) / (Math.min(innerW, innerD) * 0.42),
      scaleY: 0.46,
      scaleZ: (innerD * 0.44) / (Math.min(innerW, innerD) * 0.42),
      seed: 19
    });
    const iceBed = markNamedPart(makeMesh('cooler_ice_bed', iceBedGeo, matIce, false));
    iceBed.position.set(0, cavityFloorY + L.cavityD * 0.38, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.007 * S, 1, 2.2)));
    const cubeSpots = [
      [-innerW * 0.30, 0.015 * S, innerD * 0.22],
      [innerW * 0.28, 0.018 * S, -innerD * 0.18],
      [-0.04 * S, 0.022 * S, -innerD * 0.24],
      [0.09 * S, 0.016 * S, innerD * 0.20],
      [-innerW * 0.14, 0.020 * S, 0.04 * S]
    ];
    for (let ci = 0; ci < cubeSpots.length; ci++) {
      const [cx, cy, cz] = cubeSpots[ci];
      const cube = makeMesh(`cooler_ice_cube_${ci + 1}`, cubeGeo, matIce, false);
      cube.position.set(cx, cavityFloorY + L.cavityD * 0.56 + cy, cz);
      cube.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
      animGroup.add(cube);
    }
    cubeGeo.dispose();

    const canH = 0.115 * S;
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCan * 0.86, 0],
      [L.rCan, 0.008 * S],
      [L.rCan, canH - 0.012 * S],
      [L.rCan * 0.88, canH],
      [0, canH]
    ], 14);
    const canTopGeo = new THREE.CylinderGeometry(L.rCan * 0.84, L.rCan * 0.84, 0.006 * S, 12);
    const canSpecs = [
      { id: 1, x: -innerW * 0.26, z: -innerD * 0.12, mat: matCanA, rx: 0.14, rz: -0.10 },
      { id: 2, x: -innerW * 0.04, z: innerD * 0.14, mat: matCanB, rx: -0.10, rz: 0.12 },
      { id: 3, x: innerW * 0.16, z: -innerD * 0.14, mat: matCanC, rx: 0.12, rz: 0.08 }
    ];
    for (const c of canSpecs) {
      const can = markNamedPart(makeMesh(`cooler_soda_can_${c.id}`, canGeo, c.mat));
      can.position.set(c.x, cavityFloorY + L.cavityD * 0.44, c.z);
      can.rotation.set(c.rx, rand() * 0.6, c.rz);
      animGroup.add(can);

      const canLid = makeMesh(`cooler_soda_can_top_${c.id}`, canTopGeo, matMetal);
      canLid.position.set(0, canH + 0.001 * S, 0);
      can.add(canLid);
    }
    canGeo.dispose();
    canTopGeo.dispose();

    const botH = 0.168 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 0.90, 0],
      [L.rBottle, 0.010 * S],
      [L.rBottle, botH * 0.56],
      [L.rBottle * 0.46, botH * 0.78],
      [L.rBottle * 0.42, botH * 0.96],
      [L.rBottle * 0.50, botH],
      [0, botH]
    ], 14);
    const capGeo = new THREE.CylinderGeometry(L.rBottle * 0.48, L.rBottle * 0.48, 0.014 * S, 12);
    const bottleSpecs = [
      { id: 1, x: innerW * 0.28, z: innerD * 0.12, rx: -0.12, rz: -0.14 },
      { id: 2, x: -innerW * 0.24, z: innerD * 0.16, rx: 0.08, rz: 0.15 }
    ];
    for (const b of bottleSpecs) {
      const bot = markNamedPart(makeMesh(`cooler_bottle_${b.id}`, bottleGeo, matBottle));
      bot.position.set(b.x, cavityFloorY + L.cavityD * 0.34, b.z);
      bot.rotation.set(b.rx, rand() * 0.5, b.rz);
      animGroup.add(bot);

      const cap = makeMesh(`cooler_bottle_cap_${b.id}`, capGeo, matBrass);
      cap.position.set(0, botH + 0.004 * S, 0);
      bot.add(cap);
    }
    bottleGeo.dispose();
    capGeo.dispose();
  }

  // 2. Zeroed Hinged Lid Pivot + Preview Open Offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.bodyW + L.lidOverhang * 2.0;
  const lidD = L.bodyD + L.lidOverhang * 2.0;
  const lidGeo = makeRoundedBox(lidW, L.lidH, lidD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matTrim));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Perimeter Accent Lip + Underside Rubber Seal Gasket
  const lidRimGeo = makeRoundedBox(lidW + 0.008 * S, 0.018 * S, lidD + 0.008 * S, 0.007 * S, 2, smoothVal);
  const lidRim = makeMesh('cooler_lid_rim_stripe', lidRimGeo, matShell);
  lidRim.position.set(0, 0.016 * S, L.bodyD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const gasketGeo = makeRoundedBox(L.bodyW - L.wallT * 1.15, 0.014 * S, L.bodyD - L.wallT * 1.15, 0.006 * S, 1, 2.4);
  const gasket = makeMesh('cooler_lid_gasket', gasketGeo, matRubber);
  gasket.position.set(0, -0.002 * S, L.bodyD * 0.5);
  lidOffset.add(gasket);
  gasketGeo.dispose();

  // Lid Front Latch Keepers (co-moving on lidOffset)
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.3));
  for (const [kIdx, kx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const keeper = makeMesh(`cooler_lid_keeper_${kIdx}`, keeperGeo, matMetal);
    keeper.position.set(kx, 0.026 * S, L.bodyD + L.lidOverhang + 0.004 * S);
    lidOffset.add(keeper);
  }
  keeperGeo.dispose();

  // Top-Down Detail: 4 Molded Cup Holders + Embossed Ruler Strip on Lid Top
  const cupRingGeo = new THREE.TorusGeometry(L.rCup, 0.0075 * S, 8, 16);
  const cupPadGeo = new THREE.CylinderGeometry(L.rCup * 0.90, L.rCup * 0.90, 0.006 * S, 14);
  const cupXSpan = Math.max(0.16 * S, L.bodyW * 0.34);
  const cupZOffs = [L.bodyD * 0.28, L.bodyD * 0.72];
  let cupIdx = 0;
  for (const cz of cupZOffs) {
    for (const cx of [-cupXSpan, cupXSpan]) {
      cupIdx += 1;
      const cupRing = makeMesh(`cooler_cup_ring_${cupIdx}`, cupRingGeo, matTrim);
      cupRing.rotation.x = Math.PI * 0.5;
      cupRing.position.set(cx, L.lidH + 0.003 * S, cz);
      lidOffset.add(cupRing);

      const cupPad = makeMesh(`cooler_cup_pad_${cupIdx}`, cupPadGeo, matRubber);
      cupPad.position.set(cx, L.lidH + 0.002 * S, cz);
      lidOffset.add(cupPad);
    }
  }
  cupRingGeo.dispose();
  cupPadGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_cooler_lid_ruler', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1C4E63';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1C4E63';
    for (let i = 1; i < 16; i++) {
      const tx = (w / 16) * i;
      const th = i % 4 === 0 ? h * 0.48 : h * 0.28;
      ctx2d.fillRect(tx - 2, 6, 4, th);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('BEACH MEASURE 0 — 24 IN', w * 0.5, h - 8, w - 24);
  }, { width: 512, height: 80, roughness: 0.44, metalness: 0.04 });
  mountSurfaceDecal('cooler_lid_ruler', lidMesh, matRulerDecal, [L.bodyW * 0.58, 0.052 * S], {
    face: '+y',
    offsetUV: [0, -L.bodyD * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  rivetGeo.dispose();

  // 3. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + L.cavityD * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.005 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot_1', lidOffset, [-cupXSpan, L.lidH + 0.006 * S, cupZOffs[1]], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cup_slot_2', lidOffset, [cupXSpan, L.lidH + 0.006 * S, cupZOffs[1]], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_beach_cooler_body',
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