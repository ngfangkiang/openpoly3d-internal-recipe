// Asset: step_pedal_trash_can | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized rounded-rectangular step pedal trash can with hollow cavity, articulated foot pedal, rear damper spine, hinged lid, and removable inner liner.

export const meta = {
  id: 'step_pedal_trash_can',
  name: 'Step Pedal Trash Can',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_actuated', 'customizable_colorway'],
  sceneTags: ['interior', 'kitchen', 'office', 'trash_can', 'pedal_bin', 'furniture', 'waste', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity or removable liner for waste items and interior props',
    top_stack: 'Top center of closed lid for placing small interior or cleaning props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'cream_retro', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    hasInnerLinerAndHandles: {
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
      label: 'Brushed Steel Pedal Bin',
      values: {
        colorway: 'brushed_steel',
        accentColor: '',
        binHeight: 0.64,
        hasInnerLinerAndHandles: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Retro Bathroom Bin',
      values: {
        colorway: 'cream_retro',
        accentColor: '',
        binHeight: 0.46,
        hasInnerLinerAndHandles: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Charcoal Kitchen Bin',
      values: {
        colorway: 'matte_charcoal',
        accentColor: '',
        binHeight: 0.78,
        hasInnerLinerAndHandles: true,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Smart Sensor Night Bin',
      values: {
        colorway: 'brushed_steel',
        accentColor: '#00E5FF',
        binHeight: 0.68,
        hasInnerLinerAndHandles: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Mid Cream Recycling Bin',
      values: {
        colorway: 'cream_retro',
        accentColor: '#3FB950',
        binHeight: 0.56,
        hasInnerLinerAndHandles: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'kitchen_island_counter',
    'wooden_broom_dustpan',
    'recycling_sorting_bin',
    'modern_soap_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'cream_retro', 'matte_charcoal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.46, 0.78, 0.64);
  const hasInnerLinerAndHandles = options.hasInnerLinerAndHandles !== undefined ? Boolean(options.hasInnerLinerAndHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasInnerLinerAndHandles, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      body: '#B8C4D0',
      bodyRough: 0.28,
      bodyMetal: 0.54,
      bodyHdrMetal: 0.88,
      trim: '#2D323A',
      metal: '#CFD8E2',
      liner: '#353B45',
      led: '#00E5FF'
    },
    cream_retro: {
      body: '#EDE4D3',
      bodyRough: 0.36,
      bodyMetal: 0.14,
      bodyHdrMetal: 0.30,
      trim: '#3D3732',
      metal: '#D4A24C',
      liner: '#47433E',
      led: '#FF9E2C'
    },
    matte_charcoal: {
      body: '#3C424D',
      bodyRough: 0.42,
      bodyMetal: 0.24,
      bodyHdrMetal: 0.50,
      trim: '#22262D',
      metal: '#B2BECB',
      liner: '#282C34',
      led: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = binHeight * S;
  const footH = 0.012 * S;
  const baseH = 0.056 * S;
  const collarH = 0.026 * S;
  const lidH = 0.042 * S;
  const bodyW = 0.38 * S;
  const bodyD = 0.33 * S;
  const bodyH = Math.max(0.28 * S, totalH - footH - baseH - collarH - lidH);
  const wallThick = 0.026 * S;
  const bodyBotY = footH + baseH - 0.008 * S;
  const bodyTopY = bodyBotY + bodyH;
  const lidHingeY = bodyTopY + collarH;
  const lidHingeZ = -bodyD * 0.5 - 0.010 * S;
  const pedalHingeY = footH + baseH * 0.62;
  const pedalHingeZ = bodyD * 0.5 - 0.024 * S;
  const pedalArmLen = 0.088 * S;
  const rDamper = 0.018 * S;
  const rPin = 0.008 * S;
  const rHandle = 0.008 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, collarH, lidH,
    bodyW, bodyD, bodyH, wallThick,
    bodyBotY, bodyTopY, lidHingeY, lidHingeZ,
    pedalHingeY, pedalHingeZ, pedalArmLen,
    rDamper, rPin, rHandle,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.78,
    metalness: 0.02
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.trim);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.20);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // 1. Base Plinth & Non-Slip Rubber Feet
  const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, L.footH], [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW + 0.020 * S, L.baseH, L.bodyD + 0.020 * S, 0.018 * S, 2, L.smoothness);
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Hollow Body Shell & Sculpted Trim Bands
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH * 0.86, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.022 * S, L.bodyD + 0.012 * S, 0.008 * S, 2, 2.5));
  const lowerBand = makeMesh('bin_lower_trim_band', lowerBandGeo, matMetal);
  lowerBand.position.set(0, L.bodyBotY + 0.022 * S, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  // Watertight beveled upper rim collar with central mouth aperture
  const colOuterW = L.bodyW * 0.5 + 0.009 * S;
  const colOuterD = L.bodyD * 0.5 + 0.009 * S;
  const colInnerW = L.bodyW * 0.5 - L.wallThick + 0.003 * S;
  const colInnerD = L.bodyD * 0.5 - L.wallThick + 0.003 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-colOuterW, -colOuterD], [colOuterW, -colOuterD], [colOuterW, colOuterD], [-colOuterW, colOuterD]],
    L.collarH,
    0.006 * S,
    {
      axis: 'y',
      cornerRadius: 0.024 * S,
      cornerSegments: 4,
      bevelSegments: 2,
      holes: [[[-colInnerW, -colInnerD], [colInnerW, -colInnerD], [colInnerW, colInnerD], [-colInnerW, colInnerD]]]
    }
  ));
  const collarMesh = markNamedPart(makeMesh('bin_upper_collar_rim', collarGeo, matRubber));
  collarMesh.position.set(0, L.bodyTopY + L.collarH * 0.5 - 0.003 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Front soft-close sensor / status LED strip embedded in front upper collar
  const ledBezelGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const ledBezel = makeMesh('bin_front_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(0, L.bodyTopY + L.collarH * 0.45, colOuterD + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.064 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('bin_front_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.bodyTopY + L.collarH * 0.45, colOuterD + 0.010 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 3. Front Step Pedal Housing & Articulated Foot Pedal Pivot
  const pedalHousingGeo = makeRecessedPanel(0.16 * S, L.baseH + 0.008 * S, 0.044 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' });
  const pedalHousing = markNamedPart(makeMesh('bin_pedal_housing', pedalHousingGeo, matRubber));
  pedalHousing.position.set(0, L.footH + L.baseH * 0.5 + 0.002 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(pedalHousing);
  pedalHousingGeo.dispose();

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalHingeY, L.pedalHingeZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.27, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, L.pedalArmLen, 0.004 * S, 1, 2.5));
  const pedalArm = makeMesh('pedal_arm', pedalArmGeo, matMetal);
  pedalArm.position.set(0, 0, L.pedalArmLen * 0.5);
  pedalOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.016 * S, 0.056 * S, 0.006 * S, 2, 2.4));
  const pedalPad = markNamedPart(makeMesh('pedal_pad', pedalPadGeo, matMetal));
  pedalPad.position.set(0, 0.004 * S, L.pedalArmLen + 0.016 * S);
  pedalOffset.add(pedalPad);
  pedalPadGeo.dispose();

  const treadGeo = makeRoundedBox(0.106 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [ti, tz] of [[1, -0.014 * S], [2, 0], [3, 0.014 * S]]) {
    const tread = makeMesh(`pedal_tread_${ti}`, treadGeo, matRubber);
    tread.position.set(0, 0.013 * S, L.pedalArmLen + 0.016 * S + tz);
    pedalOffset.add(tread);
  }
  treadGeo.dispose();

  // 4. Rear Mechanical Spine, Soft-Close Damper & Filter Vents (Back-3/4 Polish)
  const hingeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.064 * S, 0.042 * S, 0.010 * S, 2, 2.5));
  const hingeBox = markNamedPart(makeMesh('bin_rear_hinge_box', hingeBoxGeo, matRubber));
  hingeBox.position.set(0, L.lidHingeY - 0.036 * S, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(hingeBox);
  hingeBoxGeo.dispose();

  const spineH = L.bodyH - 0.04 * S;
  const rodChannelGeo = makeRoundedBox(0.052 * S, spineH, 0.026 * S, 0.008 * S, 2, 2.5);
  const rodChannel = markNamedPart(makeMesh('bin_rear_rod_channel', rodChannelGeo, matRubber));
  rodChannel.position.set(0, L.bodyBotY + spineH * 0.5 + 0.012 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rodChannel);
  rodChannelGeo.dispose();

  const damperGeo = makeLatheProfile([[0, 0], [L.rDamper, 0], [L.rDamper, 0.14 * S], [L.rDamper * 0.72, 0.155 * S], [0, 0.155 * S]], 10);
  const damperMesh = makeMesh('bin_rear_damper_cyl', damperGeo, matMetal);
  damperMesh.position.set(0, L.bodyBotY + 0.045 * S, -L.bodyD * 0.5 - 0.022 * S);
  animGroup.add(damperMesh);
  damperGeo.dispose();

  const ventGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  for (const [vi, vx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const vent = makeMesh(`bin_rear_vent_${vi}`, ventGeo, matRubber);
    vent.position.set(vx, L.bodyTopY - 0.065 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 5. Optional Removable Inner Liner, Carry Handles & Front Sorting Badge
  if (hasInnerLinerAndHandles) {
    const linerW = L.bodyW - L.wallThick * 2 - 0.016 * S;
    const linerD = L.bodyD - L.wallThick * 2 - 0.016 * S;
    const linerH = L.bodyH * 0.82;
    const linerGeo = makeRecessedPanel(linerW, linerH, linerD, 0.014 * S, linerH * 0.88, 0.008 * S, { upAxis: '+y' });
    const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.bodyTopY - linerH * 0.5 - 0.008 * S, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const bailPts = [
      [-linerW * 0.44, L.bodyTopY - 0.022 * S, 0],
      [-linerW * 0.36, L.bodyTopY - 0.020 * S, linerD * 0.36],
      [0, L.bodyTopY - 0.018 * S, linerD * 0.42],
      [linerW * 0.36, L.bodyTopY - 0.020 * S, linerD * 0.36],
      [linerW * 0.44, L.bodyTopY - 0.022 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 14, 6);
    const bailMesh = makeMesh('bin_liner_bail', bailGeo, matMetal);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const rearHandlePts = [
      [-0.068 * S, L.bodyTopY - 0.095 * S, -L.bodyD * 0.5 + 0.006 * S],
      [-0.068 * S, L.bodyTopY - 0.095 * S, -L.bodyD * 0.5 - 0.044 * S],
      [0, L.bodyTopY - 0.095 * S, -L.bodyD * 0.5 - 0.050 * S],
      [0.068 * S, L.bodyTopY - 0.095 * S, -L.bodyD * 0.5 - 0.044 * S],
      [0.068 * S, L.bodyTopY - 0.095 * S, -L.bodyD * 0.5 + 0.006 * S]
    ];
    const rearHandleGeo = makeTaperedTube(rearHandlePts, L.rHandle, 14, 8);
    const rearHandle = markNamedPart(makeMesh('bin_rear_carry_handle', rearHandleGeo, matMetal));
    animGroup.add(rearHandle);
    rearHandleGeo.dispose();

    const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.11 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sideGrip = makeMesh(`bin_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matRubber);
      sideGrip.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyTopY - 0.052 * S, 0);
      animGroup.add(sideGrip);
    }
    sideGripGeo.dispose();

    const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.088 * S, 0.010 * S, 0.004 * S, 1, 2.6));
    const badgePlate = markNamedPart(makeMesh('bin_front_badge_plate', badgePlateGeo, matRubber));
    mountOnBounds(badgePlate, bodyMesh, '+z', 0.002 * S, [0, L.bodyH * 0.18, 0], animGroup);
    badgePlateGeo.dispose();

    const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252A32';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.28, h * 0.5, 24, 0.3, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLEAN', w * 0.44, h * 0.40, w * 0.46);
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('30L STEP', w * 0.44, h * 0.68, w * 0.46);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.15 });

    mountSurfaceDecal('bin_front_badge_decal', badgePlate, matBadgeDecal, [0.116 * S, 0.074 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Articulated Hinged Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 + 0.010 * S;
  const lidMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, L.lidH, L.bodyD + 0.018 * S, 0.016 * S, 2, L.smoothness, 0.94));
  const lidMain = markNamedPart(makeMesh('lid_main_shell', lidMainGeo, matBody));
  lidMain.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMain);
  lidMainGeo.dispose();

  const lidTopInlayGeo = makeRoundedBox(L.bodyW * 0.72, 0.010 * S, L.bodyD * 0.68, 0.008 * S, 2, 2.5);
  const lidTopInlay = makeMesh('lid_top_inlay', lidTopInlayGeo, matMetal);
  lidTopInlay.position.set(0, L.lidH + 0.002 * S, lidCenterZ);
  lidOffset.add(lidTopInlay);
  lidTopInlayGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.012 * S, 0.028 * S, 0.005 * S, 1, 2.5));
  const lidLip = makeMesh('lid_front_lip', lidLipGeo, matMetal);
  lidLip.position.set(0, 0.010 * S, lidCenterZ + L.bodyD * 0.5 + 0.014 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const gasketOuterW = L.bodyW * 0.5 - L.wallThick - 0.004 * S;
  const gasketOuterD = L.bodyD * 0.5 - L.wallThick - 0.004 * S;
  const gasketInnerW = gasketOuterW - 0.014 * S;
  const gasketInnerD = gasketOuterD - 0.014 * S;
  const gasketGeo = makeBeveledExtrude(
    [[-gasketOuterW, -gasketOuterD], [gasketOuterW, -gasketOuterD], [gasketOuterW, gasketOuterD], [-gasketOuterW, gasketOuterD]],
    0.012 * S,
    0.003 * S,
    {
      axis: 'y',
      cornerRadius: 0.014 * S,
      cornerSegments: 3,
      bevelSegments: 1,
      holes: [[[-gasketInnerW, -gasketInnerD], [gasketInnerW, -gasketInnerD], [gasketInnerW, gasketInnerD], [-gasketInnerW, gasketInnerD]]]
    }
  );
  const lidGasket = makeMesh('lid_seal_gasket', gasketGeo, matRubber);
  lidGasket.position.set(0, -0.004 * S, lidCenterZ);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * 0.044 * S, 0.006 * S, 0.006 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = makeLatheProfile([[0, -0.066 * S], [L.rPin, -0.066 * S], [L.rPin, 0.066 * S], [0, 0.066 * S]], 8);
  const hingePin = makeMesh('lid_hinge_pin', pinGeo, matMetal);
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  pinGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.007 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bin_body',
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