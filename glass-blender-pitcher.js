// Asset: glass_blender_pitcher | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade borosilicate glass blender pitcher with 4-wing stainless blade, ergonomic handle, measurement markings, optional smoothie fill, and LED motor plinth.

export const meta = {
  id: 'glass_blender_pitcher',
  name: 'Glass Blender Pitcher',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'commercial_product', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'kitchen', 'blender', 'pitcher', 'glass', 'appliance', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating commercial product spec callout anchor above the blender pitcher',
    interior_socket: 'Inside the glass pitcher cavity above the blade hub for fruit or smoothie ingredients'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'nordic_cream', 'copper_barista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitcherHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.92,
      step: 0.04
    },
    hasSmoothieFill: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMotorPlinth: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Pitcher',
      values: { colorway: 'studio_graphite', accentColor: '', pitcherHeight: 0.74, hasSmoothieFill: true, hasMotorPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Standalone Empty Carafe',
      values: { colorway: 'nordic_cream', accentColor: '', pitcherHeight: 0.58, hasSmoothieFill: false, hasMotorPlinth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Barista Tall Carafe',
      values: { colorway: 'copper_barista', accentColor: '', pitcherHeight: 0.92, hasSmoothieFill: true, hasMotorPlinth: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night LED Countertop Mode',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', pitcherHeight: 0.78, hasSmoothieFill: true, hasMotorPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Pitcher on Motor Base',
      values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', pitcherHeight: 0.70, hasSmoothieFill: false, hasMotorPlinth: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_portafilter_tamper',
    'ceramic_pour_over_kettle',
    'stainless_measuring_cup_set',
    'bamboo_kitchen_cutting_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'nordic_cream', 'copper_barista'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitcherHeight = clamp(options.pitcherHeight, 0.58, 0.92, 0.74);
  const hasSmoothieFill = options.hasSmoothieFill !== undefined ? Boolean(options.hasSmoothieFill) : true;
  const hasMotorPlinth = options.hasMotorPlinth !== undefined ? Boolean(options.hasMotorPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitcherHeight, hasSmoothieFill, hasMotorPlinth, nightMode, scale: S
  });

  const PALETTES = {
    studio_graphite: {
      body: '#2C323C',
      steel: '#C2CCD6',
      rubber: '#1E2228',
      glass: '#BCE4F7',
      smoothie: '#D63B68',
      garnish: '#3B8C5A',
      led: '#00E5FF'
    },
    nordic_cream: {
      body: '#EDE6DA',
      steel: '#BCC6D0',
      rubber: '#3C3F44',
      glass: '#CBEBFA',
      smoothie: '#E8A838',
      garnish: '#56A846',
      led: '#FF9E2C'
    },
    copper_barista: {
      body: '#352A26',
      steel: '#D4956A',
      rubber: '#231D1A',
      glass: '#B8E0F2',
      smoothie: '#8C5332',
      garnish: '#E2C285',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = hasMotorPlinth ? 0.026 * S : 0;
  const plinthH = hasMotorPlinth ? 0.275 * S : 0;
  const plinthW = 0.44 * S;
  const plinthD = 0.44 * S;
  const collarBaseY = hasMotorPlinth ? footH + plinthH - 0.012 * S : 0.018 * S;
  const collarH = 0.095 * S;
  const rCollar = 0.168 * S;
  const glassBaseY = collarBaseY + collarH * 0.78;
  const jarH = pitcherHeight * S;
  const glassTopY = glassBaseY + jarH;
  const rJarBot = 0.146 * S;
  const rJarTop = 0.214 * S;
  const lidH = 0.068 * S;
  const rLid = rJarTop + 0.012 * S;
  const rCap = 0.078 * S;
  const capH = 0.056 * S;
  const rDial = 0.044 * S;

  const L = strictLayout({
    S, footH, plinthH, plinthW, plinthD,
    collarBaseY, collarH, rCollar,
    glassBaseY, jarH, glassTopY, rJarBot, rJarTop,
    lidH, rLid, rCap, capH, rDial
  });

  const matBody = makeMat('mat_blender_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matSteel = makeMat('mat_blender_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_blender_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_blender_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 6, transparentLayer: 'outer',
    hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.05
  });
  const matCapGlass = makeMat('mat_blender_cap_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 7, transparentLayer: 'outer',
    hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.08
  });
  const matSmoothie = makeMat('mat_blender_smoothie', 'organic_skin', {
    color: pal.smoothie, roughness: 0.32, metalness: 0.02, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
  });
  const matGarnish = makeMat('mat_blender_garnish', 'cloth_accent', {
    color: pal.garnish, roughness: 0.58, metalness: 0.02
  });
  const matLed = makeMat('mat_blender_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_blender_body) matByName.mat_blender_body.color.set(p.body);
    if (matByName.mat_blender_steel) matByName.mat_blender_steel.color.set(p.steel);
    if (matByName.mat_blender_rubber) matByName.mat_blender_rubber.color.set(p.rubber);
    if (matByName.mat_blender_glass) matByName.mat_blender_glass.color.set(p.glass);
    if (matByName.mat_blender_cap_glass) matByName.mat_blender_cap_glass.color.set(p.glass);
    if (matByName.mat_blender_smoothie) matByName.mat_blender_smoothie.color.set(p.smoothie);
    if (matByName.mat_blender_garnish) matByName.mat_blender_garnish.color.set(p.garnish);
    if (matByName.mat_blender_led) {
      matByName.mat_blender_led.color.set(lHex);
      setDayEmissive(matByName.mat_blender_led, lHex, 0.28);
      setNightEmissive(matByName.mat_blender_led, lHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  if (hasMotorPlinth) {
    const footGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.042 * S, L.footH], [0, L.footH]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`blender_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.34), 0, sz * (L.plinthD * 0.34));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.052 * S, {
      segments: 3, smoothness: roleProfile.smoothness, taper: 0.90, taperAnchor: 'bottom'
    });
    const plinthMesh = markNamedPart(makeMesh('blender_motor_plinth', plinthGeo, matBody));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.plinthW * 0.96, 0.016 * S, L.plinthD * 0.96, 0.046 * S, {
      segments: 2, smoothness: roleProfile.smoothness
    });
    const ledStrip = makeMesh('blender_led_ring', ledStripGeo, matLed, false);
    ledStrip.position.set(0, L.footH + 0.024 * S, 0);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const deckWellGeo = makeRecessedPanel(L.plinthW * 0.78, 0.036 * S, L.plinthD * 0.78, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
    const deckWell = makeMesh('blender_motor_deck', deckWellGeo, matSteel);
    deckWell.position.set(0, L.footH + L.plinthH - 0.008 * S, 0);
    animGroup.add(deckWell);
    deckWellGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.165 * S, 0.036 * S, 0.014 * S, 2, 2.6));
    const controlBezel = markNamedPart(makeMesh('blender_control_bezel', bezelGeo, matSteel));
    mountOnBounds(controlBezel, plinthMesh, '+z', 0.012 * S, [0, 0.004 * S, 0], animGroup);
    bezelGeo.dispose();

    const matOled = makeCanvasDecal('mat_blender_oled_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E8F2FA';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('1800W PRO', 34, 72, w - 180);
      ctx2d.fillStyle = ledHex;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('00:45', w - 34, 70, 140);
      for (let i = 0; i < 8; i++) {
        ctx2d.fillStyle = i < 5 ? ledHex : '#283342';
        ctx2d.fillRect(34 + i * 54, 104, 42, 28);
      }
    }, {
      width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.10,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('blender_oled_screen', controlBezel, matOled, [0.22 * S, 0.062 * S], {
      face: '+z', offsetUV: [0, 0.038 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialGeo = makeLatheProfile([
      [0, 0], [L.rDial, 0], [L.rDial, 0.018 * S], [L.rDial * 0.88, 0.030 * S],
      [L.rDial * 0.84, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(20, 12));
    const speedDial = markNamedPart(makeMesh('blender_speed_dial', dialGeo, matRubber));
    speedDial.rotation.x = Math.PI / 2;
    speedDial.position.set(0, L.footH + L.plinthH * 0.36, L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(speedDial);
    dialGeo.dispose();

    const dialCapGeo = makeLatheProfile([
      [0, 0], [L.rDial * 0.72, 0], [L.rDial * 0.72, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(18, 12));
    const dialCap = makeMesh('blender_dial_cap', dialCapGeo, matSteel);
    dialCap.rotation.x = Math.PI / 2;
    dialCap.position.set(0, L.footH + L.plinthH * 0.36, L.plinthD * 0.5 + 0.036 * S);
    animGroup.add(dialCap);
    dialCapGeo.dispose();

    const btnGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.5);
    for (const [bTag, bx] of [['pulse', -0.088 * S], ['crush', 0.088 * S]]) {
      const btn = makeMesh(`blender_btn_${bTag}`, btnGeo, matRubber);
      btn.position.set(bx, L.footH + L.plinthH * 0.36, L.plinthD * 0.5 + 0.016 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const rearVentGeo = makeRecessedPanel(0.24 * S, 0.11 * S, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S, { face: '-z' });
    const rearVent = makeMesh('blender_rear_vent', rearVentGeo, matRubber);
    rearVent.position.set(0, L.footH + L.plinthH * 0.56, -L.plinthD * 0.465);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const cordCleatGeo = makeRoundedBox(0.072 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const cordCleat = makeMesh('blender_cord_cleat', cordCleatGeo, matSteel);
    cordCleat.position.set(0, L.footH + L.plinthH * 0.22, -L.plinthD * 0.485);
    animGroup.add(cordCleat);
    cordCleatGeo.dispose();
  }

  const clutchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, 0.056 * S, 0.040 * S, 0.45),
    0.026 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const clutchMesh = makeMesh('blender_drive_clutch', clutchGeo, matSteel);
  clutchMesh.position.set(0, L.collarBaseY - 0.005 * S, 0);
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.86, 0], [L.rCollar * 0.96, 0.016 * S],
    [L.rCollar, L.collarH * 0.42], [L.rCollar * 0.98, L.collarH * 0.86],
    [L.rJarBot * 0.96, L.collarH], [0, L.collarH]
  ], radialSeg);
  const collarMesh = markNamedPart(makeMesh('blender_blade_collar', collarGeo, matRubber));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarBezelGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 1.03, 0], [L.rCollar * 1.04, 0.014 * S],
    [L.rCollar * 1.01, 0.024 * S], [0, 0.024 * S]
  ], radialSeg);
  const collarBezel = makeMesh('blender_collar_bezel', collarBezelGeo, matSteel);
  collarBezel.position.set(0, L.collarBaseY + L.collarH * 0.72, 0);
  animGroup.add(collarBezel);
  collarBezelGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rJarBot * 0.98, 0.010 * S, 8, radialSeg);
  const gasketMesh = makeMesh('blender_collar_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.collarBaseY + L.collarH * 0.94, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.018 * S, L.collarH * 0.56, 0.020 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`blender_collar_rib_${i + 1}`, gripRibGeo, matSteel);
    rib.position.set(
      Math.cos(ang) * (L.rCollar * 0.97),
      L.collarBaseY + L.collarH * 0.42,
      Math.sin(ang) * (L.rCollar * 0.97)
    );
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', animGroup, [0, L.glassBaseY + 0.044 * S, 0], {
    role: 'rotary_blade',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 140, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.024 * S], [0.036 * S, -0.024 * S], [0.038 * S, 0.004 * S],
    [0.028 * S, 0.028 * S], [0.014 * S, 0.040 * S], [0, 0.044 * S]
  ], lodSeg(16, 10));
  bladePivot.add(makeMesh('blender_blade_hub', hubGeo, matSteel));
  hubGeo.dispose();

  const bladePts = [
    [0.016 * S, -0.008 * S],
    [0.088 * S, -0.014 * S],
    [0.106 * S, 0.004 * S],
    [0.072 * S, 0.022 * S],
    [0.016 * S, 0.016 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.007 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const bMesh = makeMesh(`blender_blade_wing_${i + 1}`, bladeGeo, matSteel);
    const yaw = (i * Math.PI) / 2;
    const isUp = i % 2 === 0;
    bMesh.rotation.set(isUp ? 0.24 : -0.18, yaw, isUp ? 0.32 : -0.12);
    bMesh.position.set(0, isUp ? 0.012 * S : -0.006 * S, 0);
    bladePivot.add(bMesh);
  }
  bladeGeo.dispose();

  if (hasSmoothieFill) {
    const fillH = L.jarH * 0.68;
    const rFillBot = L.rJarBot - 0.022 * S;
    const rFillTop = L.rJarBot + (L.rJarTop - L.rJarBot) * 0.68 - 0.022 * S;
    const smoothieGeo = makeLatheProfile([
      [0, 0.018 * S],
      [rFillBot * 0.94, 0.018 * S],
      [rFillBot, 0.048 * S],
      [rFillBot + (rFillTop - rFillBot) * 0.52, fillH * 0.52],
      [rFillTop, fillH],
      [rFillTop * 0.72, fillH - 0.012 * S],
      [rFillTop * 0.34, fillH - 0.036 * S],
      [0, fillH - 0.048 * S]
    ], radialSeg);
    const smoothieMesh = markNamedPart(makeMesh('blender_smoothie_fill', smoothieGeo, matSmoothie));
    smoothieMesh.position.set(0, L.glassBaseY, 0);
    animGroup.add(smoothieMesh);
    smoothieGeo.dispose();

    const garnishGeo = makeSmoothBlob(0.028 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.45, scaleZ: 0.92, seed: 19
    });
    for (const [gi, gx, gz, gyOff, gRot] of [
      [1, -0.068 * S, 0.042 * S, -0.008 * S, 0.4],
      [2, 0.056 * S, -0.048 * S, -0.010 * S, 1.9],
      [3, 0.018 * S, 0.068 * S, -0.006 * S, 3.2]
    ]) {
      const garnish = makeMesh(`blender_smoothie_garnish_${gi}`, garnishGeo, matGarnish);
      garnish.position.set(gx, L.glassBaseY + fillH + gyOff, gz);
      garnish.rotation.set(0.18, gRot, -0.14);
      animGroup.add(garnish);
    }
    garnishGeo.dispose();
  }

  const glassJarGeo = makeLatheProfile([
    [0, 0],
    [L.rJarBot * 0.92, 0],
    [L.rJarBot, 0.024 * S],
    [L.rJarBot + (L.rJarTop - L.rJarBot) * 0.35, L.jarH * 0.35],
    [L.rJarBot + (L.rJarTop - L.rJarBot) * 0.72, L.jarH * 0.72],
    [L.rJarTop, L.jarH * 0.95],
    [L.rJarTop + 0.009 * S, L.jarH * 0.985],
    [L.rJarTop - 0.006 * S, L.jarH],
    [L.rJarTop - 0.016 * S, L.jarH * 0.96],
    [0, L.jarH * 0.96]
  ], radialSeg);
  const glassJar = markNamedPart(makeMesh('blender_glass_jar', glassJarGeo, matGlass, false));
  glassJar.position.set(0, L.glassBaseY, 0);
  animGroup.add(glassJar);
  glassJarGeo.dispose();

  const ribTilt = Math.atan2(L.rJarTop - L.rJarBot, L.jarH);
  const jarRibGeo = makeRoundedBox(0.018 * S, L.jarH * 0.78, 0.022 * S, 0.007 * S, 2, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rMid = (L.rJarBot + L.rJarTop) * 0.5 - 0.002 * S;
    const rib = makeMesh(`blender_glass_rib_${i + 1}`, jarRibGeo, matGlass, false);
    rib.position.set(Math.cos(ang) * rMid, L.glassBaseY + L.jarH * 0.48, Math.sin(ang) * rMid);
    rib.rotation.order = 'YXZ';
    rib.rotation.y = -ang + Math.PI / 2;
    rib.rotation.x = -ribTilt;
    animGroup.add(rib);
  }
  jarRibGeo.dispose();

  const spoutPts = [
    [0, -0.072 * S],
    [-0.068 * S, -0.022 * S],
    [-0.082 * S, 0.012 * S],
    [-0.012 * S, 0.016 * S],
    [0.018 * S, -0.016 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutPts, 0.076 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const spoutMesh = markNamedPart(makeMesh('blender_pour_spout', spoutGeo, matGlass, false));
  spoutMesh.position.set(-L.rJarTop + 0.016 * S, L.glassTopY - 0.014 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_blender_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    const cx = w * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, 36);
    ctx2d.lineTo(cx, h - 36);
    ctx2d.stroke();

    const marks = [
      { y: 0.14, ml: '1500 mL', cup: '6 CUP' },
      { y: 0.38, ml: '1000 mL', cup: '4 CUP' },
      { y: 0.62, ml: '500 mL', cup: '2 CUP' },
      { y: 0.84, ml: '250 mL', cup: '1 CUP' }
    ];
    ctx2d.font = 'bold 34px sans-serif';
    for (const m of marks) {
      const py = h * m.y;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 56, py);
      ctx2d.lineTo(cx + 56, py);
      ctx2d.stroke();
      ctx2d.textAlign = 'right';
      ctx2d.fillText(m.ml, cx - 68, py + 11, cx - 80);
      ctx2d.textAlign = 'left';
      ctx2d.fillText(m.cup, cx + 68, py + 11, cx - 80);
    }
    ctx2d.lineWidth = 4;
    for (let t = 0.26; t < 0.80; t += 0.24) {
      const py = h * t;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 28, py);
      ctx2d.lineTo(cx + 28, py);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.05 });
  mountSurfaceDecal('blender_scale_decal', glassJar, matScaleDecal, [0.20 * S, L.jarH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const handleTopY = L.glassTopY - 0.075 * S;
  const handleBotY = L.glassBaseY + 0.105 * S;
  const handleTopX = L.rJarTop - 0.012 * S;
  const handleBotX = L.rJarBot + (L.rJarTop - L.rJarBot) * 0.16 - 0.010 * S;
  const handleOutX = L.rJarTop + 0.132 * S;

  const handlePts = [
    [handleTopX, handleTopY, 0],
    [handleOutX - 0.018 * S, handleTopY + 0.004 * S, 0],
    [handleOutX, handleTopY - 0.068 * S, 0],
    [handleOutX - 0.012 * S, (handleTopY + handleBotY) * 0.5, 0],
    [handleOutX - 0.032 * S, handleBotY + 0.048 * S, 0],
    [handleBotX, handleBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [
    0.022 * S, 0.024 * S, 0.023 * S, 0.021 * S, 0.020 * S, 0.020 * S
  ], lodSeg(24, 14), lodSeg(12, 8), {
    profile: 'strap', aspect: 0.58, widthHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('blender_side_handle', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbPadGeo = makeRoundedBox(0.062 * S, 0.022 * S, 0.040 * S, 0.008 * S, 2, 2.5);
  const thumbPad = makeMesh('blender_handle_thumb_grip', thumbPadGeo, matRubber);
  thumbPad.position.set((handleTopX + handleOutX) * 0.52, handleTopY + 0.012 * S, 0);
  thumbPad.rotation.z = -0.10;
  animGroup.add(thumbPad);
  thumbPadGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.058 * S, 0.010 * S, 2, 2.5));
  const bracketTop = makeMesh('blender_handle_bracket_top', bracketGeo, matSteel);
  bracketTop.position.set(handleTopX + 0.010 * S, handleTopY, 0);
  const bracketBot = makeMesh('blender_handle_bracket_bot', bracketGeo, matSteel);
  bracketBot.position.set(handleBotX + 0.012 * S, handleBotY, 0);
  animGroup.add(bracketTop, bracketBot);
  bracketGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rJarTop - 0.018 * S, -0.018 * S],
    [L.rJarTop - 0.012 * S, 0.004 * S],
    [L.rLid, 0.006 * S],
    [L.rLid, 0.026 * S],
    [L.rLid * 0.94, L.lidH * 0.68],
    [L.rCap * 1.18, L.lidH],
    [L.rCap * 0.96, L.lidH],
    [L.rCap * 0.92, L.lidH * 0.45],
    [0, L.lidH * 0.45]
  ], radialSeg);
  const lidMesh = markNamedPart(makeMesh('blender_lid_main', lidGeo, matRubber));
  lidMesh.position.set(0, L.glassTopY - 0.004 * S, 0);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = new THREE.TorusGeometry(L.rLid * 0.96, 0.009 * S, 8, radialSeg);
  const lidTrim = makeMesh('blender_lid_trim_ring', lidTrimGeo, matSteel);
  lidTrim.rotation.x = Math.PI / 2;
  lidTrim.position.set(0, L.glassTopY + 0.022 * S, 0);
  animGroup.add(lidTrim);
  lidTrimGeo.dispose();

  const lidTabGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.056 * S, 0.007 * S, 2, 2.4);
  const lidTab = makeMesh('blender_lid_pull_tab', lidTabGeo, matRubber);
  lidTab.position.set(L.rLid + 0.016 * S, L.glassTopY + 0.018 * S, 0);
  lidTab.rotation.z = -0.14;
  animGroup.add(lidTab);
  lidTabGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.88, 0],
    [L.rCap * 0.92, L.capH * 0.58],
    [L.rCap * 1.08, L.capH * 0.72],
    [L.rCap * 1.04, L.capH],
    [0, L.capH]
  ], lodSeg(20, 12));
  const fillerCap = markNamedPart(makeMesh('blender_filler_cap', capGeo, matCapGlass, false));
  fillerCap.position.set(0, L.glassTopY + L.lidH * 0.42, 0);
  animGroup.add(fillerCap);
  capGeo.dispose();

  const earGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`blender_cap_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
    ear.position.set(sx * (L.rCap * 1.02), L.glassTopY + L.lidH * 0.42 + L.capH * 0.82, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const topY = L.glassTopY + L.lidH * 0.42 + L.capH;
  addSocket('label_anchor', animGroup, [0, topY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.glassBaseY + L.jarH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_blender_pitcher',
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