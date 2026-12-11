// Asset: security_screening_arch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Walk-through security metal detector arch with dual swing barrier gates, multi-zone LED columns,
// top service hatch, recessed sensor bays, side diverter tray, wand holster, and 4-view telemetry decals.

export const meta = {
  id: 'security_screening_arch',
  name: 'Security Screening Arch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'walk_through_scanner',
    'animated_barrier_gate',
    'status_indicator',
    'customizable_colorway'
  ],
  sceneTags: ['security', 'scanner', 'arch', 'airport', 'checkpoint', 'metal_detector', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center walk-through detection zone floor anchor for scan VFX or trigger volume',
    top_stack: 'Top center of overhead service hatch for auxiliary CCTV dome or beacon',
    slot_1: 'Right-side stainless diverter tray for personal items, wand, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airport_silver',
      options: ['airport_silver', 'tactical_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    passageWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.74,
      max: 1.12,
      step: 0.02
    },
    hasSwingGates: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Airport Checkpoint Arch',
      values: {
        colorway: 'airport_silver',
        accentColor: '',
        passageWidth: 0.86,
        hasSwingGates: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Walk-Through',
      values: {
        colorway: 'tactical_slate',
        accentColor: '',
        passageWidth: 0.74,
        hasSwingGates: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Wide VIP Gate (Open)',
      values: {
        colorway: 'airport_silver',
        accentColor: '#00E5FF',
        passageWidth: 1.12,
        hasSwingGates: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Alert Mode',
      values: {
        colorway: 'tactical_slate',
        accentColor: '#FF3B6B',
        passageWidth: 0.90,
        hasSwingGates: true,
        openAmount: 0.2,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Hazard Open-Passage',
      values: {
        colorway: 'hazard_amber',
        accentColor: '#FF9E2C',
        passageWidth: 1.02,
        hasSwingGates: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'airport_baggage_scanner',
    'handheld_metal_detector',
    'retractable_stanchion_post',
    'checkpoint_security_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airport_silver', 'tactical_slate', 'hazard_amber'], 'airport_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const passageWidth = clamp(options.passageWidth, 0.74, 1.12, 0.86);
  const hasSwingGates = options.hasSwingGates !== undefined ? Boolean(options.hasSwingGates) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, passageWidth, hasSwingGates, openAmount, nightMode, scale: scaleVal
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
    airport_silver: { body: '#D4DCE4', trim: '#2E343E', metal: '#B8C4D0', glass: '#8FD3F4', led: '#2EE67A' },
    tactical_slate: { body: '#4A5260', trim: '#22262E', metal: '#8E99A8', glass: '#7CC6EE', led: '#00E5FF' },
    hazard_amber:   { body: '#D99B26', trim: '#2A2D34', metal: '#A8B2BE', glass: '#B5DFEE', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.airport_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const passW = passageWidth * S;
  const pillarW = 0.155 * S;
  const pillarH = 2.02 * S;
  const archD = 0.68 * S;
  const baseH = 0.046 * S;
  const outerW = passW + pillarW * 2;
  const pillarX = passW * 0.5 + pillarW * 0.5;
  const headerW = outerW + 0.06 * S;
  const headerH = 0.27 * S;
  const headerD = archD + 0.04 * S;
  const headerY = baseH + pillarH + headerH * 0.44;
  const headerTopY = headerY + headerH * 0.5;
  const lidW = headerW * 0.44;
  const lidD = headerD * 0.52;
  const lidH = 0.032 * S;
  const gateY = baseH + 0.86 * S;
  const gateH = 0.72 * S;
  const gateLeafW = passW * 0.5 - 0.038 * S;
  const trayY = baseH + 0.92 * S;
  const rBeacon = 0.052 * S;
  const rHinge = 0.018 * S;
  const rWand = 0.022 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.42);

  const L = strictLayout({
    S, passW, pillarW, pillarH, archD, baseH, outerW, pillarX,
    headerW, headerH, headerD, headerY, headerTopY,
    lidW, lidD, lidH, gateY, gateH, gateLeafW, trayY,
    rBeacon, rHinge, rWand, smooth
  });

  const matBody = makeMat('mat_arch_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_arch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_arch_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.34,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_arch_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#182432';
    ctx2d.fillRect(24, 24, w - 48, 62);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECURITY CHECK', w * 0.5, 56, w - 72);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ZONES 1-8  [OK]', w * 0.5, 134, w - 72);
    for (let z = 0; z < 8; z++) {
      ctx2d.fillStyle = z < 6 ? ledHex : '#2E3B4A';
      ctx2d.fillRect(46 + z * 54, 178, 40, 42);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matRearDecal = makeCanvasDecal('mat_arch_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 24, w - 48, 52);
    ctx2d.fillStyle = '#14181F';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMF SCREENING UNIT', w * 0.5, 50, w - 72);
    ctx2d.fillStyle = '#C8D4E0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL OP-3000 // 240V', w * 0.5, 126, w - 72);
    ctx2d.fillText('SERVICE ACCESS TOP', w * 0.5, 178, w - 72);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.20, transparent: false });

  const matFloorDecal = makeCanvasDecal('mat_arch_floor_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const cy of [h * 0.34, h * 0.62]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, cy + 28);
      ctx2d.lineTo(w * 0.50, cy - 22);
      ctx2d.lineTo(w * 0.76, cy + 28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PROCEED', w * 0.5, h * 0.88, w - 40);
  }, {
    width: 256, height: 256, roughness: 0.55, metalness: 0.02,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airport_silver;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_arch_body) matByName.mat_arch_body.color.set(p.body);
    if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
    if (matByName.mat_arch_metal) matByName.mat_arch_metal.color.set(p.metal);
    if (matByName.mat_arch_glass) matByName.mat_arch_glass.color.set(p.glass);
    if (matByName.mat_arch_led) {
      matByName.mat_arch_led.color.set(g);
      setDayEmissive(matByName.mat_arch_led, g, 0.34);
      setNightEmissive(matByName.mat_arch_led, g, 1.55);
    }
    if (matByName.mat_arch_floor_decal) {
      setDayEmissive(matByName.mat_arch_floor_decal, g, 0.16);
      setNightEmissive(matByName.mat_arch_floor_decal, g, 0.85);
    }
  });

  const floorMatGeo = makeRoundedBox(L.outerW + 0.12 * S, L.baseH, L.archD + 0.18 * S, 0.014 * S, 2, 2.35);
  const floorMat = markNamedPart(makeMesh('arch_floor_mat', floorMatGeo, matTrim));
  floorMat.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  mountSurfaceDecal('arch_floor_chevrons', floorMat, matFloorDecal, [L.passW * 0.58, L.archD * 0.62], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const threshGeo = makeRoundedBox(L.passW - 0.06 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5);
  for (const [ti, sz] of [[1, 1], [2, -1]]) {
    const strip = makeMesh(`arch_threshold_strip_${ti}`, threshGeo, matMetal);
    strip.position.set(0, L.baseH + 0.005 * S, sz * (L.archD * 0.5 + 0.035 * S));
    animGroup.add(strip);
  }
  threshGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.archD, 0.024 * S, 2, L.smooth));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.056 * S, 0.105 * S, L.archD + 0.064 * S, 0.016 * S, 2, 2.5));
  const boltGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]], 6);
  const bumperGeo = makeRoundedBox(0.024 * S, 0.18 * S, L.archD * 0.72, 0.008 * S, 1, 2.4);
  const ledBezelGeo = makeRoundedBox(0.044 * S, L.pillarH * 0.78, 0.020 * S, 0.006 * S, 1, 2.5);
  const ledSegGeo = makeRoundedBox(0.022 * S, L.pillarH * 0.16, 0.014 * S, 0.004 * S, 1, 2.4);
  const pillarMeshes = [];

  for (const sgn of [1, -1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pillarX;

    const shoe = markNamedPart(makeMesh(`arch_foot_${sideTag}`, shoeGeo, matMetal));
    shoe.position.set(px, L.baseH + 0.044 * S, 0);
    animGroup.add(shoe);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`arch_bolt_${sideTag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
        bolt.position.set(px + bx * (L.pillarW * 0.5 + 0.012 * S), L.baseH + 0.094 * S, bz * (L.archD * 0.5 + 0.014 * S));
        animGroup.add(bolt);
      }
    }

    const pillar = markNamedPart(makeMesh(`arch_pillar_${sideTag}`, pillarGeo, matBody));
    pillar.position.set(px, L.baseH + L.pillarH * 0.5 + 0.018 * S, 0);
    animGroup.add(pillar);
    pillarMeshes.push(pillar);

    const sensorBayGeo = makeRecessedPanel(0.036 * S, L.pillarH * 0.68, L.archD * 0.54, 0.026 * S, 0.016 * S, 0.007 * S, {
      upAxis: sgn > 0 ? '-x' : '+x'
    });
    const sensorBay = makeMesh(`arch_sensor_bay_${sideTag}`, sensorBayGeo, matTrim);
    sensorBay.position.set(px - sgn * (L.pillarW * 0.5 + 0.006 * S), L.baseH + L.pillarH * 0.54, 0);
    animGroup.add(sensorBay);
    sensorBayGeo.dispose();

    const bumper = makeMesh(`arch_bumper_${sideTag}`, bumperGeo, matTrim);
    bumper.position.set(px + sgn * (L.pillarW * 0.5 + 0.008 * S), L.baseH + 0.96 * S, 0);
    animGroup.add(bumper);

    for (const sz of [1, -1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const bezel = makeMesh(`arch_led_bezel_${sideTag}_${fTag}`, ledBezelGeo, matTrim);
      bezel.position.set(px, L.baseH + L.pillarH * 0.54, sz * (L.archD * 0.5 + 0.006 * S));
      animGroup.add(bezel);

      for (let zIdx = 0; zIdx < 4; zIdx++) {
        const segY = L.baseH + 0.42 * S + zIdx * (L.pillarH * 0.19);
        const seg = makeMesh(`arch_led_zone_${sideTag}_${fTag}_${zIdx + 1}`, ledSegGeo, matLed, false);
        seg.position.set(px, segY, sz * (L.archD * 0.5 + 0.015 * S));
        animGroup.add(seg);
      }
    }
  }
  pillarGeo.dispose(); shoeGeo.dispose(); boltGeo.dispose();
  bumperGeo.dispose(); ledBezelGeo.dispose(); ledSegGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.030 * S, 2, L.smooth));
  const header = markNamedPart(makeMesh('arch_header', headerGeo, matBody));
  header.position.set(0, L.headerY, 0);
  animGroup.add(header);
  headerGeo.dispose();

  const frontFrameGeo = makeRecessedPanel(L.outerW * 0.74, L.headerH * 0.68, 0.044 * S, 0.022 * S, 0.020 * S, 0.007 * S, { upAxis: '+z' });
  const frontFrame = markNamedPart(makeMesh('arch_front_console', frontFrameGeo, matTrim));
  frontFrame.position.set(0, L.headerY, L.headerD * 0.5 + 0.010 * S);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.outerW * 0.56, L.headerH * 0.48, 0.014 * S, 0.004 * S, 1, 2.5);
  const screenBacking = makeMesh('arch_screen_panel', screenBackingGeo, matTrim);
  screenBacking.position.set(0, L.headerY, L.headerD * 0.5 + 0.020 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('arch_front_display', screenBacking, matScreenDecal, [L.outerW * 0.52, L.headerH * 0.44], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusBarGeo = makeRoundedBox(L.outerW * 0.42, 0.026 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  for (const [si, sz] of [[1, 1], [2, -1]]) {
    const bar = makeMesh(`arch_status_bar_${si}`, statusBarGeo, matLed, false);
    bar.position.set(0, L.headerTopY - 0.026 * S, sz * (L.headerD * 0.5 + 0.012 * S));
    animGroup.add(bar);
  }
  statusBarGeo.dispose();

  const rearPlateGeo = makeRoundedBox(L.outerW * 0.46, L.headerH * 0.46, 0.016 * S, 0.005 * S, 1, 2.5);
  const rearPlate = makeMesh('arch_rear_panel', rearPlateGeo, matTrim);
  rearPlate.position.set(-L.outerW * 0.12, L.headerY - 0.01 * S, -(L.headerD * 0.5 + 0.008 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('arch_rear_stencil', rearPlate, matRearDecal, [L.outerW * 0.42, L.headerH * 0.40], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ventGeo = makeRoundedBox(L.outerW * 0.20, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.5);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`arch_rear_vent_${v + 1}`, ventGeo, matMetal);
    vent.position.set(L.outerW * 0.25, L.headerY - 0.055 * S + v * 0.036 * S, -(L.headerD * 0.5 + 0.008 * S));
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const cableGeo = makeTaperedTube([
    [L.pillarX + L.pillarW * 0.35, L.baseH + 0.28 * S, -(L.archD * 0.5 - 0.01 * S)],
    [L.pillarX + L.pillarW * 0.38, L.baseH + 0.14 * S, -(L.archD * 0.5 + 0.055 * S)],
    [L.pillarX + L.pillarW * 0.32, L.baseH + 0.04 * S, -(L.archD * 0.5 + 0.03 * S)]
  ], 0.016 * S, 12, 8);
  animGroup.add(makeMesh('arch_power_conduit', cableGeo, matTrim));
  cableGeo.dispose();

  const railGeo = makeRoundedBox(0.046 * S, 0.024 * S, L.headerD * 0.78, 0.008 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`arch_top_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sgn * (L.headerW * 0.38), L.headerTopY + 0.010 * S, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.028 * S], [L.rBeacon * 0.92, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const beaconBase = makeMesh('arch_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(-L.headerW * 0.34, L.headerTopY - 0.006 * S, 0.08 * S);
  const beaconDome = markNamedPart(makeMesh('arch_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matLed, false));
  beaconDome.position.set(-L.headerW * 0.34, L.headerTopY + 0.048 * S, 0.08 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  const lidOpenRad = hasSwingGates ? 0 : openAmount * 1.15;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.headerTopY, -L.lidD * 0.5], {
    role: 'service_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: hasSwingGates ? 0 : openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpenRad, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.008 * S, 1, 2.5));
  const lidMesh = markNamedPart(makeMesh('arch_service_lid', lidGeo, matMetal));
  lidMesh.position.set(0, L.lidH * 0.5 - 0.004 * S, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidHandleGeo = makeRoundedBox(L.lidW * 0.34, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const lidHandle = makeMesh('arch_lid_handle', lidHandleGeo, matTrim);
  lidHandle.position.set(0, L.lidH + 0.006 * S, L.lidD * 0.82);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const trayW = 0.24 * S;
  const trayD = 0.44 * S;
  const trayX = -(L.pillarX + L.pillarW * 0.5 + trayW * 0.5 - 0.012 * S);
  const trayGeo = makeRecessedPanel(trayW, 0.042 * S, trayD, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
  const sideTray = markNamedPart(makeMesh('arch_diverter_tray', trayGeo, matMetal));
  sideTray.position.set(trayX, L.trayY, 0.02 * S);
  animGroup.add(sideTray);
  trayGeo.dispose();

  for (const [bi, bz] of [[1, -0.14 * S], [2, 0.16 * S]]) {
    makeStrutBetween(
      `arch_tray_brace_${bi}`,
      [-(L.pillarX + L.pillarW * 0.44), L.trayY - 0.16 * S, bz],
      [trayX - 0.04 * S, L.trayY - 0.012 * S, bz],
      0.014 * S,
      matTrim,
      { embed: 0.016 * S, parent: animGroup }
    );
  }

  const holsterGeo = makeLatheProfile([
    [0, 0], [L.rWand * 1.45, 0], [L.rWand * 1.55, 0.16 * S], [L.rWand * 1.28, 0.16 * S], [L.rWand * 1.28, 0.02 * S], [0, 0.02 * S]
  ], 12);
  const holster = makeMesh('arch_wand_holster', holsterGeo, matTrim);
  holster.position.set(-(L.pillarX + L.pillarW * 0.5 + 0.048 * S), L.trayY + 0.18 * S, -0.16 * S);
  animGroup.add(holster);
  holsterGeo.dispose();

  const wandGeo = makeLatheProfile([
    [0, 0], [L.rWand * 0.85, 0], [L.rWand * 0.92, 0.12 * S], [L.rWand * 1.15, 0.16 * S],
    [L.rWand * 1.10, 0.34 * S], [L.rWand * 0.72, 0.38 * S], [0, 0.38 * S]
  ], 12);
  const wand = markNamedPart(makeMesh('arch_handheld_wand', wandGeo, matMetal));
  wand.position.set(-(L.pillarX + L.pillarW * 0.5 + 0.048 * S), L.trayY + 0.24 * S, -0.16 * S);
  animGroup.add(wand);
  wandGeo.dispose();

  const readerPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.11 * S, 0.014 * S, 1, 2.4));
  const readerPod = markNamedPart(makeMesh('arch_badge_reader', readerPodGeo, matTrim));
  readerPod.position.set(L.pillarX + L.pillarW * 0.5 + 0.028 * S, L.baseH + 1.12 * S, 0.18 * S);
  animGroup.add(readerPod);
  readerPodGeo.dispose();

  const readerLedGeo = makeRoundedBox(0.014 * S, 0.08 * S, 0.06 * S, 0.004 * S, 1, 2.4);
  const readerLed = makeMesh('arch_reader_led', readerLedGeo, matLed, false);
  readerLed.position.set(L.pillarX + L.pillarW * 0.5 + 0.062 * S, L.baseH + 1.12 * S, 0.18 * S);
  animGroup.add(readerLed);
  readerLedGeo.dispose();

  if (hasSwingGates) {
    const hingeGeo = makeLatheProfile([
      [0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.064 * S, 0.042 * S, 0.008 * S, 1, 2.5));
    const wingPts = [
      [0, -L.gateH * 0.48],
      [L.gateLeafW, -L.gateH * 0.36],
      [L.gateLeafW, L.gateH * 0.44],
      [0, L.gateH * 0.50]
    ];
    const wingGeoR = makeBeveledExtrude(wingPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 1 });
    const wingPtsL = wingPts.map(([x, y]) => [-x, y]);
    const wingGeoL = makeBeveledExtrude(wingPtsL, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 1 });
    const tipGeo = makeRoundedBox(0.018 * S, L.gateH * 0.72, 0.026 * S, 0.006 * S, 1, 2.4);
    const edgeLedGeo = makeRoundedBox(L.gateLeafW * 0.78, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.4);

    for (const sgn of [1, -1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const pivotX = sgn * (L.passW * 0.5 - 0.012 * S);
      const gatePivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [pivotX, L.gateY, 0.04 * S], {
        role: 'barrier_gate',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-85, 85] },
        defaultOpenRatio: openAmount
      }));
      const gateOffset = makeOffsetGroup(gatePivot, `door_${sideTag}_open_offset`, {
        rot: [0, sgn * openAmount * 1.35, 0]
      });

      for (const hy of [-L.gateH * 0.32, L.gateH * 0.32]) {
        const hPin = makeMesh(`arch_gate_hinge_${sideTag}_${hy > 0 ? 't' : 'b'}`, hingeGeo, matMetal);
        hPin.position.set(0, hy, 0);
        gateOffset.add(hPin);

        const clampMesh = makeMesh(`arch_gate_clamp_${sideTag}_${hy > 0 ? 't' : 'b'}`, clampGeo, matMetal);
        clampMesh.position.set(-sgn * 0.024 * S, hy, 0);
        gateOffset.add(clampMesh);
      }

      const wingMesh = markNamedPart(makeMesh(`arch_gate_wing_${sideTag}`, sgn > 0 ? wingGeoL : wingGeoR, matGlass));
      wingMesh.position.set(0, 0, 0);
      gateOffset.add(wingMesh);

      const tip = makeMesh(`arch_gate_bumper_${sideTag}`, tipGeo, matTrim);
      tip.position.set(-sgn * (L.gateLeafW - 0.004 * S), 0.02 * S, 0);
      gateOffset.add(tip);

      const edgeLed = makeMesh(`arch_gate_led_${sideTag}`, edgeLedGeo, matLed, false);
      edgeLed.position.set(-sgn * (L.gateLeafW * 0.50), L.gateH * 0.45, 0);
      gateOffset.add(edgeLed);
    }

    hingeGeo.dispose(); clampGeo.dispose(); wingGeoR.dispose(); wingGeoL.dispose();
    tipGeo.dispose(); edgeLedGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.baseH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [trayX, L.trayY + 0.022 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(pillarMeshes[0], { name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarMeshes[1], { name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(header, { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'prop' });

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