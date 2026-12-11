// Asset: stage_monitor_wedge | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Asymmetric pro-audio floor wedge monitor with coaxial 12" woofer, HF horn, bass ports, optional steel grille, and active/passive rear amp bay.

export const meta = {
  id: 'stage_monitor_wedge',
  name: 'Stage Monitor Wedge',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_audio_equipment', 'customizable_colorway'],
  sceneTags: ['music_stage', 'speaker', 'monitor', 'wedge', 'audio', 'concert', 'live'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rear flat deck for placing a wireless receiver, setlist, or small stage prop',
    vfx_emitter: 'Front acoustic baffle center for sound-wave pulse or beat-reactive VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_black',
      options: ['tour_black', 'vintage_tweed', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.52,
      max: 0.84,
      step: 0.04
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRearAmpModule: {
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
      label: 'Touring Active Wedge',
      values: {
        colorway: 'tour_black',
        accentColor: '',
        cabinetWidth: 0.66,
        hasProtectiveGrille: true,
        hasRearAmpModule: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Passive Wedge',
      values: {
        colorway: 'studio_slate',
        accentColor: '',
        cabinetWidth: 0.52,
        hasProtectiveGrille: false,
        hasRearAmpModule: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Festival Wide Wedge',
      values: {
        colorway: 'tour_black',
        accentColor: '',
        cabinetWidth: 0.84,
        hasProtectiveGrille: true,
        hasRearAmpModule: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Live Stage Night Active',
      values: {
        colorway: 'studio_slate',
        accentColor: '#00E5FF',
        cabinetWidth: 0.70,
        hasProtectiveGrille: true,
        hasRearAmpModule: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Vintage Open-Baffle Monitor',
      values: {
        colorway: 'vintage_tweed',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.62,
        hasProtectiveGrille: false,
        hasRearAmpModule: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'stage_mic_stand',
    'concert_line_array_speaker',
    'dj_mixer_console',
    'stage_truss_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_black', 'vintage_tweed', 'studio_slate'], 'tour_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.52, 0.84, 0.66);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const hasRearAmpModule = options.hasRearAmpModule !== undefined ? Boolean(options.hasRearAmpModule) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    cabinetWidth,
    hasProtectiveGrille,
    hasRearAmpModule,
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
    tour_black: {
      cab: '#2B3038',
      rubber: '#1E2228',
      cone: '#383E48',
      metal: '#B6C0CC',
      grille: '#3A414C',
      badge: '#D4A24C',
      glow: '#00E5FF'
    },
    vintage_tweed: {
      cab: '#B58954',
      rubber: '#4A3422',
      cone: '#3D352E',
      metal: '#D4A24C',
      grille: '#5A4330',
      badge: '#F2C96B',
      glow: '#FF9E2C'
    },
    studio_slate: {
      cab: '#444E5C',
      rubber: '#262B33',
      cone: '#2F3640',
      metal: '#C4CFD9',
      grille: '#323A46',
      badge: '#2F6FD6',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.44 * S;
  const halfD = cabD * 0.5;
  const cabH = 0.36 * S;
  const footH = 0.022 * S;
  const frontLipH = 0.074 * S;
  const topCrestZ = -0.10 * S;
  const rearTopH = cabH - 0.036 * S;
  const baffleDz = halfD - topCrestZ;
  const baffleDy = cabH - frontLipH;
  const baffleLen = Math.hypot(baffleDz, baffleDy);
  const baffleNormalY = baffleDz / baffleLen;
  const baffleNormalZ = baffleDy / baffleLen;
  const bafflePitchX = -Math.atan2(baffleNormalY, baffleNormalZ);
  const baffleCenterY = footH + (frontLipH + cabH) * 0.5;
  const baffleCenterZ = (halfD + topCrestZ) * 0.5;
  const baffleInnerW = cabW - 0.096 * S;
  const baffleInnerH = baffleLen - 0.088 * S;
  const rWoofer = Math.min(baffleInnerH * 0.44, baffleInnerW * 0.29);
  const wooferX = -baffleInnerW * 0.175;
  const hornX = baffleInnerW * 0.255;
  const hornY = baffleInnerH * 0.145;
  const rPort = 0.026 * S;
  const rFoot = 0.032 * S;
  const rKnob = 0.017 * S;

  const L = strictLayout({
    S,
    cabW,
    cabD,
    halfD,
    cabH,
    footH,
    frontLipH,
    topCrestZ,
    rearTopH,
    baffleDz,
    baffleDy,
    baffleLen,
    bafflePitchX,
    baffleCenterY,
    baffleCenterZ,
    baffleInnerW,
    baffleInnerH,
    rWoofer,
    wooferX,
    hornX,
    hornY,
    rPort,
    rFoot,
    rKnob
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matCab = makeMat('mat_wedge_cabinet', 'primary_surface', {
    color: pal.cab,
    roughness: 0.84,
    metalness: 0.03,
    microKind: colorway === 'vintage_tweed' ? 'woven_basket' : 'rubber',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_wedge_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCone = makeMat('mat_wedge_cone', 'cloth_accent', {
    color: pal.cone,
    roughness: 0.78,
    metalness: 0.04,
    microKind: 'carbon_weave'
  });
  const matDustCap = makeMat('mat_wedge_dustcap', 'primary_surface', {
    color: '#22262E',
    roughness: 0.16,
    metalness: 0.12
  });
  const matMetal = makeMat('mat_wedge_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGrille = makeMat('mat_wedge_grille', 'metal_hardware', {
    color: pal.grille,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matBadge = makeMat('mat_wedge_badge', 'metal_hardware', {
    color: pal.badge,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_wedge_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wedge_cabinet) matByName.mat_wedge_cabinet.color.set(p.cab);
    if (matByName.mat_wedge_rubber) matByName.mat_wedge_rubber.color.set(p.rubber);
    if (matByName.mat_wedge_cone) matByName.mat_wedge_cone.color.set(p.cone);
    if (matByName.mat_wedge_metal) matByName.mat_wedge_metal.color.set(p.metal);
    if (matByName.mat_wedge_grille) matByName.mat_wedge_grille.color.set(p.grille);
    if (matByName.mat_wedge_badge) matByName.mat_wedge_badge.color.set(p.badge);
    if (matByName.mat_wedge_glow) {
      matByName.mat_wedge_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wedge_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_wedge_glow, gHex, 1.45);
    }
  });

  // Primary Wedge Enclosure (Pentagonal profile extruded along X)
  const wedgeProfile = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontLipH],
    [L.topCrestZ, L.cabH],
    [-L.halfD, L.rearTopH]
  ];
  const cabGeo = makeBeveledExtrude(wedgeProfile, L.cabW, 0.014 * S, {
    axis: 'x',
    cornerRadius: 0.022 * S,
    cornerSegments: 3,
    bevelSegments: 2
  });
  const cabMesh = markNamedPart(makeMesh('wedge_cabinet', cabGeo, matCab));
  cabMesh.position.set(0, L.footH, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Four Rubber Stage Feet & Corner Protectors
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.65],
    [L.rFoot * 0.92, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`rubber_foot_${xTag}_${zTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.068 * S), 0, sz * (L.halfD - 0.062 * S));
      animGroup.add(foot);

      const guard = makeMesh(`corner_guard_${xTag}_${zTag}`, cornerGeo, matGrille);
      guard.position.set(
        sx * (L.cabW * 0.5 - 0.016 * S),
        L.footH + 0.028 * S,
        sz * (L.halfD - 0.016 * S)
      );
      animGroup.add(guard);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // Top Deck Wear Rails & Rigging Inserts (Top-Down Detail)
  const railGeo = makeRoundedBox(L.cabW * 0.72, 0.014 * S, 0.022 * S, 0.005 * S, 1, smoothVal);
  for (const [rIdx, rz] of [[-L.halfD + 0.042 * S], [L.topCrestZ - 0.036 * S]].map((v, i) => [i + 1, v[0]])) {
    const tFrac = (rz - L.topCrestZ) / (-L.halfD - L.topCrestZ);
    const ry = L.footH + L.cabH + tFrac * (L.rearTopH - L.cabH) + 0.003 * S;
    const rail = makeMesh(`top_wear_rail_${rIdx}`, railGeo, matRubber);
    rail.position.set(0, ry, rz);
    rail.rotation.x = -Math.atan2(L.cabH - L.rearTopH, L.halfD + L.topCrestZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const insertGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]], 10);
  for (const sx of [-1, 1]) {
    const insert = makeMesh(`rigging_insert_${sx > 0 ? 'l' : 'r'}`, insertGeo, matMetal);
    insert.position.set(sx * (L.cabW * 0.32), L.footH + (L.cabH + L.rearTopH) * 0.5 - 0.002 * S, (L.topCrestZ - L.halfD) * 0.5);
    animGroup.add(insert);
  }
  insertGeo.dispose();

  // Recessed Side Carry Handles (+X / -X) & 35mm Pole-Mount Cup (-X)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pocketGeo = makeRecessedPanel(0.036 * S, 0.115 * S, 0.145 * S, 0.016 * S, 0.024 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const pocket = markNamedPart(makeMesh(`side_handle_pocket_${tag}`, pocketGeo, matGrille));
    pocket.position.set(sx * (L.cabW * 0.5 - 0.006 * S), L.footH + 0.145 * S, -0.045 * S);
    animGroup.add(pocket);
    pocketGeo.dispose();

    makeStrutBetween(
      `side_handle_bar_${tag}`,
      [sx * (L.cabW * 0.5 - 0.002 * S), L.footH + 0.145 * S, -0.095 * S],
      [sx * (L.cabW * 0.5 - 0.002 * S), L.footH + 0.145 * S, 0.005 * S],
      0.011 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  const poleCupGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.010 * S],
    [0.022 * S, 0.010 * S],
    [0.022 * S, 0.003 * S],
    [0, 0.003 * S]
  ], 14);
  const poleCup = markNamedPart(makeMesh('pole_mount_cup', poleCupGeo, matMetal));
  poleCup.rotation.z = Math.PI * 0.5;
  poleCup.position.set(-L.cabW * 0.5 - 0.002 * S, L.footH + 0.115 * S, 0.085 * S);
  animGroup.add(poleCup);
  poleCupGeo.dispose();

  // Slanted Acoustic Baffle Frame & Drivers
  const baffleGroup = markNamedPart(makeGroup('baffle_assembly'));
  baffleGroup.position.set(0, L.baffleCenterY, L.baffleCenterZ);
  baffleGroup.rotation.x = L.bafflePitchX;
  animGroup.add(baffleGroup);

  const baffleFrameGeo = makeRecessedPanel(
    L.cabW - 0.056 * S,
    L.baffleLen - 0.048 * S,
    0.034 * S,
    0.022 * S,
    0.018 * S,
    0.006 * S,
    { upAxis: '+z' }
  );
  const baffleFrame = markNamedPart(makeMesh('baffle_recess_frame', baffleFrameGeo, matRubber));
  baffleFrame.position.set(0, 0, -0.006 * S);
  baffleGroup.add(baffleFrame);
  baffleFrameGeo.dispose();

  // Primary 12" Coaxial Woofer (Basket + Surround + Cone + Dust Cap + Bolts)
  const basketGeo = makeLatheProfile([
    [0, 0],
    [L.rWoofer, 0],
    [L.rWoofer, 0.012 * S],
    [L.rWoofer * 0.87, 0.014 * S],
    [L.rWoofer * 0.85, 0.004 * S],
    [0, 0.004 * S]
  ], 22);
  const wooferBasket = markNamedPart(makeMesh('woofer_basket', basketGeo, matMetal));
  wooferBasket.rotation.x = Math.PI * 0.5;
  wooferBasket.position.set(L.wooferX, 0, -0.004 * S);
  baffleGroup.add(wooferBasket);
  basketGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, 0.001 * S],
    [L.rWoofer * 0.30, 0.002 * S],
    [L.rWoofer * 0.72, 0.015 * S],
    [L.rWoofer * 0.82, 0.021 * S],
    [L.rWoofer * 0.89, 0.013 * S],
    [L.rWoofer * 0.89, 0.002 * S],
    [0, 0.001 * S]
  ], 22);
  const wooferCone = markNamedPart(makeMesh('woofer_cone', coneGeo, matCone));
  wooferCone.rotation.x = Math.PI * 0.5;
  wooferCone.position.set(L.wooferX, 0, -0.004 * S);
  baffleGroup.add(wooferCone);
  coneGeo.dispose();

  const dustCapGeo = makeLatheProfile([
    [0, 0],
    [L.rWoofer * 0.31, 0],
    [L.rWoofer * 0.28, 0.012 * S],
    [L.rWoofer * 0.16, 0.020 * S],
    [0, 0.022 * S]
  ], 16);
  const wooferDustCap = markNamedPart(makeMesh('woofer_dust_cap', dustCapGeo, matDustCap));
  wooferDustCap.rotation.x = Math.PI * 0.5;
  wooferDustCap.position.set(L.wooferX, 0, 0.002 * S);
  baffleGroup.add(wooferDustCap);
  dustCapGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`woofer_bolt_${i + 1}`, boltGeo, matGrille);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(
      L.wooferX + Math.cos(ang) * L.rWoofer * 0.935,
      Math.sin(ang) * L.rWoofer * 0.935,
      0.009 * S
    );
    baffleGroup.add(bolt);
  }
  boltGeo.dispose();

  // High-Frequency Constant-Directivity Horn + Phase Plug + Diffraction Vane
  const hornW = Math.min(L.baffleInnerW * 0.34, 0.175 * S);
  const hornH = L.baffleInnerH * 0.44;
  const hornGeo = makeRecessedPanel(hornW, hornH, 0.028 * S, 0.020 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const hfHorn = markNamedPart(makeMesh('hf_horn_flare', hornGeo, matGrille));
  hfHorn.position.set(L.hornX, L.hornY, -0.002 * S);
  baffleGroup.add(hfHorn);
  hornGeo.dispose();

  const plugGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.013 * S, 0.014 * S],
    [0.005 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 10);
  const hfPlug = makeMesh('hf_phase_plug', plugGeo, matMetal);
  hfPlug.rotation.x = Math.PI * 0.5;
  hfPlug.position.set(L.hornX, L.hornY, -0.004 * S);
  baffleGroup.add(hfPlug);
  plugGeo.dispose();

  const vaneGeo = makeRoundedBox(hornW - 0.044 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const hfVane = makeMesh('hf_diffraction_vane', vaneGeo, matMetal);
  hfVane.position.set(L.hornX, L.hornY, 0.004 * S);
  baffleGroup.add(hfVane);
  vaneGeo.dispose();

  // Twin Bass Reflex Ports
  const portGeo = makeLatheProfile([
    [0, 0],
    [L.rPort, 0],
    [L.rPort, 0.014 * S],
    [L.rPort * 0.76, 0.015 * S],
    [L.rPort * 0.74, 0.003 * S],
    [0, 0.003 * S]
  ], 14);
  for (const [pIdx, pxOff] of [[-0.036 * S], [0.036 * S]].map((v, i) => [i + 1, v[0]])) {
    const port = makeMesh(`bass_port_${pIdx}`, portGeo, matDustCap);
    port.rotation.x = Math.PI * 0.5;
    port.position.set(L.hornX + pxOff, -L.baffleInnerH * 0.25, -0.004 * S);
    baffleGroup.add(port);
  }
  portGeo.dispose();

  // Front Power / Signal / Limit LED Indicator Strip
  const ledBezelGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const ledBezel = makeMesh('front_led_bezel', ledBezelGeo, matDustCap);
  ledBezel.position.set(L.baffleInnerW * 0.32, -L.baffleLen * 0.5 + 0.034 * S, 0.014 * S);
  baffleGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [lIdx, lxOff] of [[-0.018 * S], [0], [0.018 * S]].map((v, i) => [i + 1, v[0]])) {
    const led = makeMesh(`front_status_led_${lIdx}`, ledGeo, matGlow, false);
    led.position.set(L.baffleInnerW * 0.32 + lxOff, -L.baffleLen * 0.5 + 0.034 * S, 0.020 * S);
    baffleGroup.add(led);
  }
  ledGeo.dispose();

  // Brand Nameplate Decal
  const matBadgeDecal = makeCanvasDecal('mat_wedge_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D · M12 PRO', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });

  // Optional Protective Perforated Steel Grille
  if (hasProtectiveGrille) {
    const grilleW = L.cabW - 0.088 * S;
    const grilleH = L.baffleLen - 0.078 * S;
    const railTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(grilleW, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    for (const [rTag, ry] of [['top', grilleH * 0.5], ['bot', -grilleH * 0.5]]) {
      const gRail = markNamedPart(makeMesh(`grille_rail_${rTag}`, railTopBotGeo, matGrille));
      gRail.position.set(0, ry, 0.022 * S);
      baffleGroup.add(gRail);
    }
    railTopBotGeo.dispose();

    const sideStileGeo = makeRoundedBox(0.014 * S, grilleH, 0.014 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`grille_stile_${sx > 0 ? 'l' : 'r'}`, sideStileGeo, matGrille);
      stile.position.set(sx * (grilleW * 0.5 - 0.007 * S), 0, 0.022 * S);
      baffleGroup.add(stile);
    }
    sideStileGeo.dispose();

    const slatCount = 7;
    const slatGeo = makeRoundedBox(grilleW - 0.018 * S, 0.0085 * S, 0.007 * S, 0.0025 * S, 1, 2.6);
    for (let i = 0; i < slatCount; i++) {
      const u = (i + 1) / (slatCount + 1);
      const sy = -grilleH * 0.5 + u * grilleH;
      const slat = makeMesh(`grille_slat_${i + 1}`, slatGeo, matGrille);
      slat.position.set(0, sy, 0.024 * S);
      baffleGroup.add(slat);
    }
    slatGeo.dispose();

    const centerRibGeo = makeRoundedBox(0.010 * S, grilleH - 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.6);
    const centerRib = makeMesh('grille_center_rib', centerRibGeo, matGrille);
    centerRib.position.set(0, 0, 0.021 * S);
    baffleGroup.add(centerRib);
    centerRibGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const gClamp = makeMesh(`grille_clamp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clampGeo, matMetal);
        gClamp.position.set(sx * (grilleW * 0.5 + 0.004 * S), sy * (grilleH * 0.34), 0.016 * S);
        baffleGroup.add(gClamp);
      }
    }
    clampGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.6));
    const badgePlate = markNamedPart(makeMesh('brand_badge_plate', badgeGeo, matBadge));
    badgePlate.position.set(0, -grilleH * 0.5 + 0.002 * S, 0.031 * S);
    baffleGroup.add(badgePlate);
    badgeGeo.dispose();

    mountSurfaceDecal('brand_badge_decal', badgePlate, matBadgeDecal, [0.106 * S, 0.024 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: baffleGroup
    });
  } else {
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.6));
    const badgePlate = markNamedPart(makeMesh('brand_badge_plate', badgeGeo, matBadge));
    badgePlate.position.set(0, -L.baffleLen * 0.5 + 0.034 * S, 0.014 * S);
    baffleGroup.add(badgePlate);
    badgeGeo.dispose();

    mountSurfaceDecal('brand_badge_decal', badgePlate, matBadgeDecal, [0.106 * S, 0.022 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: baffleGroup
    });
  }

  // Rear Service & Amplifier Bay (-Z Face Detail)
  const rearBayW = hasRearAmpModule ? L.cabW * 0.58 : L.cabW * 0.34;
  const rearBayH = hasRearAmpModule ? L.rearTopH * 0.68 : L.rearTopH * 0.42;
  const rearBayY = L.footH + L.rearTopH * 0.50;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_amp_bay', rearBayGeo, matGrille));
  rearBay.position.set(0, rearBayY, -L.halfD + 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7787';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(hasRearAmpModule ? 'ACTIVE DSP · 1200W' : 'PASSIVE · 8 OHM', w * 0.5, 36, w - 24);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText(hasRearAmpModule ? 'XLR IN / LINK · AC 100-240V' : 'DUAL NL4 SPEAKON', w * 0.5, 68, w - 24);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.20 });

  if (hasRearAmpModule) {
    const finGeo = makeRoundedBox(0.008 * S, rearBayH * 0.36, 0.016 * S, 0.002 * S, 1, 2.6);
    const finSpan = rearBayW * 0.74;
    for (let i = 0; i < 6; i++) {
      const fx = -finSpan * 0.5 + (i / 5) * finSpan;
      const fin = makeMesh(`amp_heatsink_fin_${i + 1}`, finGeo, matMetal);
      fin.position.set(fx, rearBayY + rearBayH * 0.20, -L.halfD - 0.004 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const specPlateGeo = makeRoundedBox(rearBayW * 0.78, rearBayH * 0.24, 0.008 * S, 0.003 * S, 1, 2.6);
    const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matDustCap);
    specPlate.position.set(0, rearBayY - rearBayH * 0.06, -L.halfD - 0.004 * S);
    animGroup.add(specPlate);
    specPlateGeo.dispose();

    mountSurfaceDecal('rear_io_decal', specPlate, matRearDecal, [rearBayW * 0.72, rearBayH * 0.21], {
      face: '-z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const knobGeo = makeLatheProfile([
      [0, 0],
      [L.rKnob, 0],
      [L.rKnob * 0.88, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    const gainKnob = markNamedPart(makeMesh('amp_gain_knob', knobGeo, matMetal));
    gainKnob.rotation.x = -Math.PI * 0.5;
    gainKnob.position.set(-rearBayW * 0.28, rearBayY - rearBayH * 0.28, -L.halfD - 0.002 * S);
    animGroup.add(gainKnob);
    knobGeo.dispose();

    const jackGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.015 * S, 0.012 * S],
      [0.010 * S, 0.012 * S],
      [0.010 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 12);
    for (const [jName, jx] of [['amp_xlr_in', -rearBayW * 0.06], ['amp_xlr_thru', rearBayW * 0.12], ['amp_power_inlet', rearBayW * 0.30]]) {
      const jack = makeMesh(jName, jackGeo, jName === 'amp_power_inlet' ? matBadge : matMetal);
      jack.rotation.x = -Math.PI * 0.5;
      jack.position.set(jx, rearBayY - rearBayH * 0.28, -L.halfD - 0.002 * S);
      animGroup.add(jack);
    }
    jackGeo.dispose();

    const rearLed = makeMesh('amp_power_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    rearLed.position.set(-rearBayW * 0.38, rearBayY - rearBayH * 0.28, -L.halfD - 0.008 * S);
    animGroup.add(rearLed);
  } else {
    const specPlateGeo = makeRoundedBox(rearBayW * 0.78, rearBayH * 0.36, 0.008 * S, 0.003 * S, 1, 2.6);
    const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matDustCap);
    specPlate.position.set(0, rearBayY + rearBayH * 0.14, -L.halfD - 0.004 * S);
    animGroup.add(specPlate);
    specPlateGeo.dispose();

    mountSurfaceDecal('rear_io_decal', specPlate, matRearDecal, [rearBayW * 0.72, rearBayH * 0.32], {
      face: '-z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const speakonGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.016 * S, 0.012 * S],
      [0.010 * S, 0.012 * S],
      [0.010 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 12);
    for (const [jIdx, jx] of [[-rearBayW * 0.18], [rearBayW * 0.18]].map((v, i) => [i + 1, v[0]])) {
      const jack = makeMesh(`passive_speakon_${jIdx}`, speakonGeo, matMetal);
      jack.rotation.x = -Math.PI * 0.5;
      jack.position.set(jx, rearBayY - rearBayH * 0.20, -L.halfD - 0.002 * S);
      animGroup.add(jack);
    }
    speakonGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.footH + (L.cabH + L.rearTopH) * 0.5 + 0.006 * S, (L.topCrestZ - L.halfD) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', baffleGroup, [0, 0, 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_stage_monitor_wedge',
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