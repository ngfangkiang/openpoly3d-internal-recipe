// Asset: sink_faucet_modern | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Modern Vessel Sink Vanity & Articulated Gooseneck Faucet (ergonomic_furniture / hinge_mechanism)
// Features: Recessed vanity cabinet + sliding storage drawer, sculpted ceramic vessel basin, articulated swivel gooseneck spout + mixer lever, backlit LED mirror & soap dispenser.

export const meta = {
  id: 'sink_faucet_modern',
  name: 'Sink Faucet Modern',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_faucet',
    'openable_drawer',
    'surface_placement',
    'customizable_colorway'
  ],
  sceneTags: ['sink', 'faucet', 'modern', 'bathroom', 'kitchen', 'vanity', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Countertop deck beside the sink basin for toiletries, cups, or small props',
    interior_socket: 'Inside the pull-out vanity drawer for folded towels or bathroom pickups',
    faucet_stream_fx: 'Aerator nozzle tip under the gooseneck spout for water stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_nickel_walnut',
      options: ['brushed_nickel_walnut', 'matte_black_oak', 'champagne_brass_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.24,
      step: 0.04
    },
    spoutArchHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.38,
      step: 0.02
    },
    hasMirrorAndSoapSet: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Nickel & Walnut Vanity',
      values: {
        colorway: 'brushed_nickel_walnut',
        accentColor: '',
        widthSpan: 0.96,
        spoutArchHeight: 0.30,
        hasMirrorAndSoapSet: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Powder Room Sink',
      values: {
        colorway: 'matte_black_oak',
        accentColor: '',
        widthSpan: 0.78,
        spoutArchHeight: 0.22,
        hasMirrorAndSoapSet: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.90
      }
    },
    grand_max: {
      label: 'Grand Spa Suite Vanity',
      values: {
        colorway: 'champagne_brass_slate',
        accentColor: '',
        widthSpan: 1.24,
        spoutArchHeight: 0.38,
        hasMirrorAndSoapSet: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.12
      }
    },
    night_or_state: {
      label: 'Night Smart LED Washstand',
      values: {
        colorway: 'matte_black_oak',
        accentColor: '#00E5FF',
        widthSpan: 0.96,
        spoutArchHeight: 0.32,
        hasMirrorAndSoapSet: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Island Counter Sink',
      values: {
        colorway: 'champagne_brass_slate',
        accentColor: '#FF9E2C',
        widthSpan: 1.16,
        spoutArchHeight: 0.26,
        hasMirrorAndSoapSet: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'folded_linen_towel_stack',
    'backlit_vanity_mirror',
    'modern_freestanding_bathtub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['brushed_nickel_walnut', 'matte_black_oak', 'champagne_brass_slate'],
    'brushed_nickel_walnut'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.78, 1.24, 0.96);
  const spoutArchHeight = clamp(options.spoutArchHeight, 0.22, 0.38, 0.30);
  const hasMirrorAndSoapSet = options.hasMirrorAndSoapSet !== undefined ? Boolean(options.hasMirrorAndSoapSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    widthSpan,
    spoutArchHeight,
    hasMirrorAndSoapSet,
    openAmount,
    nightMode,
    scale: scaleVal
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
    brushed_nickel_walnut: {
      wood: '#7A4F2B',
      counter: '#EEF5FB',
      ceramic: '#FFFFFF',
      faucet: '#C4D0DC',
      darkMetal: '#3A414A',
      towel: '#3B8C5A',
      water: '#48CAE4',
      glow: '#00E5FF'
    },
    matte_black_oak: {
      wood: '#B88B58',
      counter: '#DCE3EC',
      ceramic: '#F8FBFF',
      faucet: '#2A3038',
      darkMetal: '#485260',
      towel: '#2F6FD6',
      water: '#00E5FF',
      glow: '#00E5FF'
    },
    champagne_brass_slate: {
      wood: '#3E4552',
      counter: '#F4F1EA',
      ceramic: '#FFFDF9',
      faucet: '#D4A24C',
      darkMetal: '#262B34',
      towel: '#C93B4B',
      water: '#56CFE1',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_nickel_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const vanityW = widthSpan * S;
  const counterH = 0.78 * S;
  const vanityD = 0.58 * S;
  const legH = 0.22 * S;
  const cabH = 0.50 * S;
  const topThick = 0.06 * S;
  const splashH = 0.085 * S;
  const splashD = 0.032 * S;
  const basinW = Math.min(0.54 * S, vanityW * 0.60);
  const basinH = 0.135 * S;
  const basinD = 0.36 * S;
  const basinZ = 0.045 * S;
  const faucetBaseZ = -0.175 * S;
  const rEscutcheon = 0.044 * S;
  const rFaucetCol = 0.026 * S;
  const faucetColH = 0.135 * S;
  const spoutArchH = spoutArchHeight * S;
  const spoutReach = 0.185 * S;
  const drawerW = vanityW - 0.14 * S;
  const drawerH = 0.21 * S;
  const drawerD = 0.44 * S;
  const drawerStroke = 0.26 * S;

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    vanityW,
    counterH,
    vanityD,
    legH,
    cabH,
    topThick,
    splashH,
    splashD,
    basinW,
    basinH,
    basinD,
    basinZ,
    faucetBaseZ,
    rEscutcheon,
    rFaucetCol,
    faucetColH,
    spoutArchH,
    spoutReach,
    drawerW,
    drawerH,
    drawerD,
    drawerStroke,
    hasMirrorAndSoapSet
  });

  const matWood = makeMat('mat_vanity_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matCounter = makeMat('mat_vanity_counter', 'stone_mineral', {
    color: pal.counter,
    roughness: 0.84,
    metalness: 0.02
  });
  const matCeramic = makeMat('mat_sink_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.20,
    metalness: 0.05,
    surfaceFinish: 'glossy'
  });
  const matFaucet = makeMat('mat_faucet_metal', 'metal_hardware', {
    color: pal.faucet,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_vanity_frame', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matTowel = makeMat('mat_vanity_towel', 'cloth_accent', {
    color: pal.towel,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.38,
    hdrMetalness: 0.85
  });
  const matWater = makeMat('mat_basin_water', 'emissive_core', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_faucet_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTempDialDecal = makeCanvasDecal('mat_faucet_temp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, Math.PI * 0.8, Math.PI * 1.45);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, Math.PI * 1.55, Math.PI * 2.2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('38°C', w * 0.5, h * 0.52, w * 0.62);
  }, {
    width: 128,
    height: 128,
    clipCircle: true,
    roughness: 0.20,
    metalness: 0.18,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_nickel_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vanity_wood) matByName.mat_vanity_wood.color.set(p.wood);
    if (matByName.mat_vanity_counter) matByName.mat_vanity_counter.color.set(p.counter);
    if (matByName.mat_sink_ceramic) matByName.mat_sink_ceramic.color.set(p.ceramic);
    if (matByName.mat_faucet_metal) matByName.mat_faucet_metal.color.set(p.faucet);
    if (matByName.mat_vanity_frame) matByName.mat_vanity_frame.color.set(p.darkMetal);
    if (matByName.mat_vanity_towel) matByName.mat_vanity_towel.color.set(p.towel);
    if (matByName.mat_basin_water) {
      matByName.mat_basin_water.color.set(p.water);
      setDayEmissive(matByName.mat_basin_water, p.water, 0.12);
      setNightEmissive(matByName.mat_basin_water, g, 0.85);
    }
    if (matByName.mat_faucet_led) {
      matByName.mat_faucet_led.color.set(g);
      setDayEmissive(matByName.mat_faucet_led, g, 0.26);
      setNightEmissive(matByName.mat_faucet_led, g, 1.55);
    }
    if (matByName.mat_faucet_temp_decal) {
      setDayEmissive(matByName.mat_faucet_temp_decal, '#00E5FF', 0.22);
      setNightEmissive(matByName.mat_faucet_temp_decal, g, 1.15);
    }
  });

  // ---- 1. Vanity Cabinet & Support Frame (Primary Structure) ----
  const cabCenterY = L.legH + L.cabH * 0.5;
  const cabGeo = makeRecessedPanel(
    L.vanityW - 0.024 * S,
    L.cabH,
    L.vanityD - 0.024 * S,
    0.042 * S,
    L.vanityD * 0.72,
    0.012 * S,
    { upAxis: '+z' }
  );
  const cabBody = markNamedPart(makeMesh('vanity_cabinet_body', cabGeo, matWood));
  cabBody.position.set(0, cabCenterY, 0);
  animGroup.add(cabBody);
  cabGeo.dispose();

  // Rear service plumbing access panel & P-trap manifold on -Z face (4-view back_34 polish)
  const backPanelGeo = makeRecessedPanel(
    L.vanityW * 0.68,
    L.cabH * 0.72,
    0.028 * S,
    0.028 * S,
    0.014 * S,
    0.006 * S,
    { upAxis: '-z' }
  );
  const backPanel = markNamedPart(makeMesh('vanity_rear_service_panel', backPanelGeo, matDarkMetal));
  backPanel.position.set(0, cabCenterY, -L.vanityD * 0.5 + 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  for (const [vIdx, vx] of [[-0.12 * S, 1], [0.12 * S, 2]]) {
    const valve = makeMesh(
      `vanity_rear_shutoff_valve_${vx}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.5)),
      matFaucet
    );
    valve.position.set(vIdx, cabCenterY + 0.04 * S, -L.vanityD * 0.5 - 0.010 * S);
    animGroup.add(valve);
  }

  // Four turned splayed legs + brass ferrules + perimeter stretcher rails
  const legGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.05 * S],
    [0.030 * S, L.legH + 0.018 * S],
    [0, L.legH + 0.018 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.024 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 10);

  const legX = L.vanityW * 0.5 - 0.068 * S;
  const legZ = L.vanityD * 0.5 - 0.068 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`vanity_leg_${tag}`, legGeo, matDarkMetal));
      leg.position.set(sx * legX, 0, sz * legZ);
      const ferrule = makeMesh(`vanity_ferrule_${tag}`, ferruleGeo, matFaucet);
      ferrule.position.set(sx * legX, 0, sz * legZ);
      animGroup.add(leg, ferrule);
    }
    makeStrutBetween(
      `vanity_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
      [sx * legX, L.legH * 0.48, -legZ],
      [sx * legX, L.legH * 0.48, legZ],
      0.013 * S,
      matDarkMetal,
      { parent: animGroup, embed: 0.014 * S }
    );
  }
  makeStrutBetween(
    'vanity_rear_stretcher',
    [-legX, L.legH * 0.48, -legZ],
    [legX, L.legH * 0.48, -legZ],
    0.013 * S,
    matDarkMetal,
    { parent: animGroup, embed: 0.014 * S }
  );
  legGeo.dispose();
  ferruleGeo.dispose();

  // Side towel bar mounted on +X side of vanity cabinet
  const towelBarY = cabCenterY + 0.09 * S;
  const towelOutX = L.vanityW * 0.5 + 0.048 * S;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `towel_bar_post_${sz > 0 ? 'f' : 'b'}`,
      [L.vanityW * 0.5 - 0.02 * S, towelBarY, sz * 0.14 * S],
      [towelOutX, towelBarY, sz * 0.14 * S],
      0.010 * S,
      matFaucet,
      { parent: animGroup, embed: 0.012 * S }
    );
  }
  makeStrutBetween(
    'towel_bar_rail',
    [towelOutX, towelBarY, -0.16 * S],
    [towelOutX, towelBarY, 0.16 * S],
    0.011 * S,
    matFaucet,
    { parent: animGroup, embed: 0.012 * S }
  );
  const hangingTowel = markNamedPart(makeMesh(
    'vanity_side_hand_towel',
    makeRoundedBox(0.024 * S, 0.22 * S, 0.20 * S, 0.008 * S, 2, 2.3),
    matTowel
  ));
  hangingTowel.position.set(towelOutX + 0.004 * S, towelBarY - 0.095 * S, 0);
  animGroup.add(hangingTowel);

  // ---- 2. Articulated Prismatic Pull-Out Vanity Drawer ----
  const drawerPivotY = L.legH + L.cabH * 0.34;
  const drawerPivotZ = L.vanityD * 0.5 - 0.012 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_main_pivot',
    animGroup,
    [0, drawerPivotY, drawerPivotZ],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW,
    L.drawerH,
    L.drawerD,
    0.024 * S,
    L.drawerH * 0.78,
    0.008 * S,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('vanity_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.024 * S, 0.026 * S, 0.010 * S, 2, L.smoothness)
  );
  const drawerFront = makeMesh('vanity_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.22 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.5)
  );
  const drawerPull = makeMesh('vanity_drawer_pull', drawerPullGeo, matFaucet);
  drawerPull.position.set(0, 0.035 * S, 0.028 * S);
  drawerPullGeo.dispose();

  // Rolled spa towel inside drawer cavity
  const drawerTowel = makeMesh(
    'drawer_folded_towel',
    makeRoundedBox(L.drawerW * 0.36, 0.055 * S, L.drawerD * 0.48, 0.016 * S, 2, 2.2),
    matTowel
  );
  drawerTowel.position.set(-L.drawerW * 0.22, -0.015 * S, -L.drawerD * 0.46);
  drawerOff.add(drawerBox, drawerFront, drawerPull, drawerTowel);

  // Upper decorative false-front apron panel (allows plumbing clearance around basin)
  const upperApron = makeMesh(
    'vanity_upper_apron_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, 0.17 * S, 0.026 * S, 0.010 * S, 2, L.smoothness)),
    matWood
  );
  upperApron.position.set(0, L.legH + L.cabH * 0.78, L.vanityD * 0.5 - 0.004 * S);
  animGroup.add(upperApron);

  // ---- 3. Stone Countertop, Backsplash & Under-Counter LED Strip ----
  const counterTop = markNamedPart(makeMesh(
    'vanity_countertop',
    bakeConvexEdgeHighlight(makeRoundedBox(L.vanityW, L.topThick, L.vanityD, 0.016 * S, 2, L.smoothness)),
    matCounter
  ));
  counterTop.position.set(0, L.counterH - L.topThick * 0.5, 0);
  animGroup.add(counterTop);

  const backsplash = markNamedPart(makeMesh(
    'vanity_backsplash',
    bakeConvexEdgeHighlight(makeRoundedBox(L.vanityW, L.splashH, L.splashD, 0.010 * S, 2, L.smoothness)),
    matCounter
  ));
  backsplash.position.set(0, L.counterH + L.splashH * 0.5 - 0.008 * S, -L.vanityD * 0.5 + L.splashD * 0.5);
  animGroup.add(backsplash);

  const underCounterLed = makeMesh(
    'vanity_undercounter_led_strip',
    makeRoundedBox(L.vanityW * 0.86, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4),
    matGlow,
    false
  );
  underCounterLed.position.set(0, L.counterH - L.topThick - 0.003 * S, L.vanityD * 0.5 - 0.016 * S);
  animGroup.add(underCounterLed);

  // ---- 4. Sculpted Ceramic Vessel Sink Basin, Water Level & Overflow Trim ----
  const basinGeo = makeRecessedPanel(
    L.basinW,
    L.basinH,
    L.basinD,
    0.036 * S,
    L.basinH * 0.76,
    0.016 * S,
    { upAxis: '+y' }
  );
  const sinkBasin = markNamedPart(makeMesh('sink_vessel_basin', basinGeo, matCeramic));
  sinkBasin.position.set(0, L.counterH + L.basinH * 0.5 - 0.010 * S, L.basinZ);
  animGroup.add(sinkBasin);
  basinGeo.dispose();

  const basinInnerFloorY = L.counterH + L.basinH * 0.24 - 0.010 * S;
  const drainStopperGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.022 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const drainStopper = markNamedPart(makeMesh('sink_drain_stopper', drainStopperGeo, matFaucet));
  drainStopper.position.set(0, basinInnerFloorY - 0.004 * S, L.basinZ);
  animGroup.add(drainStopper);
  drainStopperGeo.dispose();

  const overflowBezel = makeMesh(
    'sink_overflow_slot_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
    matFaucet
  );
  overflowBezel.position.set(0, L.counterH + L.basinH * 0.72, L.basinZ - L.basinD * 0.5 + 0.038 * S);
  animGroup.add(overflowBezel);

  // Subtle luminous water pool when faucet is turned on (openAmount > 0 or nightMode)
  const waterPool = makeMesh(
    'sink_basin_water_surface',
    makeRoundedBox(L.basinW - 0.088 * S, 0.014 * S, L.basinD - 0.088 * S, 0.005 * S, 2, 2.2),
    matWater,
    false
  );
  waterPool.position.set(0, basinInnerFloorY + (0.010 + openAmount * 0.028) * S, L.basinZ);
  animGroup.add(waterPool);

  // ---- 5. Modern Gooseneck Faucet Deck Base, Temperature Dial & Articulated Rig ----
  const escutcheonGeo = makeLatheProfile([
    [0, 0],
    [L.rEscutcheon, 0],
    [L.rEscutcheon * 0.94, 0.018 * S],
    [L.rFaucetCol * 1.15, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  const faucetEscutcheon = markNamedPart(makeMesh('faucet_deck_escutcheon', escutcheonGeo, matFaucet));
  faucetEscutcheon.position.set(0, L.counterH - 0.006 * S, L.faucetBaseZ);
  animGroup.add(faucetEscutcheon);
  escutcheonGeo.dispose();

  const tempRing = makeMesh(
    'faucet_temp_led_ring',
    new THREE.TorusGeometry(L.rFaucetCol * 1.16, 0.0045 * S, 8, 16),
    matGlow,
    false
  );
  tempRing.rotation.x = Math.PI * 0.5;
  tempRing.position.set(0, L.counterH + 0.021 * S, L.faucetBaseZ);
  animGroup.add(tempRing);

  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rFaucetCol, 0],
    [L.rFaucetCol * 0.96, L.faucetColH * 0.88],
    [L.rFaucetCol * 0.88, L.faucetColH],
    [0, L.faucetColH]
  ], 14);
  const faucetColumn = markNamedPart(makeMesh('faucet_main_column', colGeo, matFaucet));
  faucetColumn.position.set(0, L.counterH + 0.016 * S, L.faucetBaseZ);
  animGroup.add(faucetColumn);
  colGeo.dispose();

  // Digital temperature display pod beside faucet base with circular canvas decal
  const dialPodH = 0.024 * S;
  const dialDiameter = 0.056 * S;
  const dialPodGeo = makeLatheProfile([
    [0, 0],
    [dialDiameter * 0.52, 0],
    [dialDiameter * 0.50, dialPodH],
    [0, dialPodH]
  ], 14);
  const dialPod = markNamedPart(makeMesh('faucet_temp_dial_pod', dialPodGeo, matDarkMetal));
  dialPod.position.set(-0.095 * S, L.counterH - 0.004 * S, L.faucetBaseZ + 0.015 * S);
  animGroup.add(dialPod);
  dialPodGeo.dispose();

  mountSurfaceDecal(
    'faucet_temp_dial_face',
    dialPod,
    matTempDialDecal,
    [dialDiameter * 0.88, dialDiameter * 0.88],
    {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  // Articulated Gooseneck Spout Pivot (swivels left/right around Y axis)
  const spoutBaseY = L.counterH + 0.016 * S + L.faucetColH - 0.012 * S;
  const spoutPivot = markNamedPart(mountPivotAtLocal(
    'spout_swivel_pivot',
    animGroup,
    [0, spoutBaseY, L.faucetBaseZ],
    {
      role: 'spout_swivel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-65, 65] },
      defaultOpenRatio: openAmount
    }
  ));
  const spoutOff = makeOffsetGroup(spoutPivot, 'spout_swivel_offset', {
    rot: [0, openAmount * 0.24, 0]
  });

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rFaucetCol * 1.08, 0],
    [L.rFaucetCol * 1.08, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const spoutCollar = makeMesh('faucet_spout_swivel_collar', collarGeo, matDarkMetal);
  spoutCollar.position.set(0, -0.004 * S, 0);
  spoutOff.add(spoutCollar);
  collarGeo.dispose();

  const archPeakY = L.spoutArchH - L.faucetColH;
  const tipDropY = archPeakY - 0.095 * S;
  const spoutTubeGeo = makeTaperedTube(
    [
      [0, -0.008 * S, 0],
      [0, archPeakY * 0.55, 0.008 * S],
      [0, archPeakY, L.spoutReach * 0.36],
      [0, archPeakY * 0.92, L.spoutReach * 0.78],
      [0, tipDropY + 0.024 * S, L.spoutReach],
      [0, tipDropY, L.spoutReach]
    ],
    [
      0.021 * S,
      0.020 * S,
      0.019 * S,
      0.018 * S,
      0.017 * S,
      0.017 * S
    ],
    18,
    12,
    { capEnds: true }
  );
  const gooseneckSpout = markNamedPart(makeMesh('faucet_gooseneck_spout', spoutTubeGeo, matFaucet));
  spoutOff.add(gooseneckSpout);
  spoutTubeGeo.dispose();

  // Pull-down spray aerator head & glowing nozzle tip at spout end
  const aeratorGeo = makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.024 * S, 0.036 * S],
    [0.018 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 12);
  const aeratorHead = markNamedPart(makeMesh('faucet_aerator_head', aeratorGeo, matFaucet));
  aeratorHead.position.set(0, tipDropY - 0.032 * S, L.spoutReach);
  spoutOff.add(aeratorHead);
  aeratorGeo.dispose();

  const nozzleRing = makeMesh(
    'faucet_aerator_nozzle',
    makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 10),
    matGlow,
    false
  );
  nozzleRing.position.set(0, tipDropY - 0.036 * S, L.spoutReach);
  spoutOff.add(nozzleRing);

  // Articulated Side Mixer Lever Pivot (tilts around X axis to control flow)
  const leverAnchorY = L.counterH + 0.016 * S + L.faucetColH * 0.56;
  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.rFaucetCol + 0.016 * S, leverAnchorY, L.faucetBaseZ],
    {
      role: 'mixer_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-45, 45], z: [-28, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [-openAmount * 0.55, 0, -openAmount * 0.22]
  });

  const leverHubGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 10);
  const leverHub = makeMesh('faucet_lever_hub', leverHubGeo, matFaucet);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverHub.position.set(-0.018 * S, 0, 0);
  leverOff.add(leverHub);
  leverHubGeo.dispose();

  const leverPaddle = markNamedPart(makeMesh(
    'faucet_mixer_paddle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.092 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
    matFaucet
  ));
  leverPaddle.position.set(0.014 * S, 0.038 * S, 0);
  const leverTipDot = makeMesh(
    'faucet_lever_temp_dot',
    makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4),
    matGlow,
    false
  );
  leverTipDot.position.set(0.015 * S, 0.072 * S, 0.008 * S);
  leverOff.add(leverPaddle, leverTipDot);

  // ---- 6. Conditional Structure: Backlit Vanity Mirror & Pump Soap Dispenser Set ----
  if (L.hasMirrorAndSoapSet) {
    const soapX = L.basinW * 0.5 + Math.min(0.11 * S, (L.vanityW - L.basinW) * 0.28);
    const soapZ = L.basinZ - 0.04 * S;

    const soapBottleGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.038 * S, 0.085 * S],
      [0.016 * S, 0.112 * S],
      [0.016 * S, 0.132 * S],
      [0, 0.132 * S]
    ], 12);
    const soapBottle = markNamedPart(makeMesh('vanity_soap_dispenser_bottle', soapBottleGeo, matCeramic));
    soapBottle.position.set(soapX, L.counterH - 0.006 * S, soapZ);
    animGroup.add(soapBottle);
    soapBottleGeo.dispose();

    const soapPumpHead = makeMesh(
      'vanity_soap_pump_head',
      bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.052 * S, 0.005 * S, 1, 2.5)),
      matFaucet
    );
    soapPumpHead.position.set(soapX, L.counterH + 0.132 * S, soapZ + 0.014 * S);
    animGroup.add(soapPumpHead);

    // Backlit LED vanity mirror mounted on dual rear riser struts above backsplash
    const mirrorW = L.vanityW * 0.76;
    const mirrorH = 0.48 * S;
    const mirrorCenterY = L.counterH + L.splashH + 0.34 * S;
    const mirrorZ = -L.vanityD * 0.5 + 0.022 * S;

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `vanity_mirror_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [sx * (mirrorW * 0.32), L.counterH + L.splashH - 0.02 * S, mirrorZ],
        [sx * (mirrorW * 0.32), mirrorCenterY - mirrorH * 0.35, mirrorZ],
        0.012 * S,
        matDarkMetal,
        { parent: animGroup, embed: 0.016 * S }
      );
    }

    const mirrorHalo = makeMesh(
      'vanity_mirror_led_halo',
      makeRoundedBox(mirrorW + 0.024 * S, mirrorH + 0.024 * S, 0.014 * S, 0.012 * S, 2, 2.4),
      matGlow,
      false
    );
    mirrorHalo.position.set(0, mirrorCenterY, mirrorZ - 0.004 * S);
    animGroup.add(mirrorHalo);

    const mirrorFrameGeo = makeRecessedPanel(
      mirrorW,
      mirrorH,
      0.026 * S,
      0.024 * S,
      0.012 * S,
      0.006 * S,
      { upAxis: '+z' }
    );
    const mirrorFrame = markNamedPart(makeMesh('vanity_mirror_frame', mirrorFrameGeo, matDarkMetal));
    mirrorFrame.position.set(0, mirrorCenterY, mirrorZ + 0.010 * S);
    animGroup.add(mirrorFrame);
    mirrorFrameGeo.dispose();

    const mirrorGlass = makeMesh(
      'vanity_mirror_glass',
      makeRoundedBox(mirrorW - 0.052 * S, mirrorH - 0.052 * S, 0.008 * S, 0.004 * S, 1, 2.4),
      matGlass
    );
    mirrorGlass.position.set(0, mirrorCenterY, mirrorZ + 0.014 * S);
    animGroup.add(mirrorGlass);
  }

  // ---- 7. Sockets & Physics Colliders ----
  const deckSocketX = -(L.basinW * 0.5 + (L.vanityW * 0.5 - L.basinW * 0.5) * 0.5);
  addSocket(
    'tabletop_center',
    animGroup,
    [deckSocketX, L.counterH, 0.04 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'interior_socket',
    drawerOff,
    [L.drawerW * 0.18, -0.02 * S, -L.drawerD * 0.48],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );
  addSocket(
    'faucet_stream_fx',
    spoutOff,
    [0, tipDropY - 0.038 * S, L.spoutReach],
    [Math.PI, 0, 0],
    { accepts: ['vfx_status', 'vfx_trail'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_sink_vanity_main',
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