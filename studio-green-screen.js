// Asset: studio_green_screen | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Retractable floor-standing chroma-key green screen with pneumatic X-frame scissor lift,
// hinged cassette dust cover, VFX tracking markers, and optional clip-on LED studio key lights.

export const meta = {
  id: 'studio_green_screen',
  name: 'Studio Green Screen',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retractable_backdrop', 'studio_equipment', 'customizable_colorway'],
  sceneTags: ['creator_studio', 'green_screen', 'chroma_key', 'streaming', 'video_production', 'backdrop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the tension rail for tally lights, boom mics, or studio badges',
    slot_1: 'Left base outrigger deck for studio sandbags or floor fill lamps',
    slot_2: 'Right base outrigger deck for studio sandbags or floor fill lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_chroma_green',
      options: ['studio_chroma_green', 'cinema_chroma_blue', 'broadcast_pro_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 1.95,
      step: 0.10
    },
    hasStudioLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.2,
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
      label: 'Pro Chroma Green Rig',
      values: { colorway: 'studio_chroma_green', accentColor: '', widthSpan: 1.65, hasStudioLights: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Studio',
      values: { colorway: 'broadcast_pro_white', accentColor: '', widthSpan: 1.35, hasStudioLights: false, openAmount: 0.45, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Cinema Chroma Wall',
      values: { colorway: 'studio_chroma_green', accentColor: '', widthSpan: 1.95, hasStudioLights: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Broadcast Studio',
      values: { colorway: 'cinema_chroma_blue', accentColor: '#00E5FF', widthSpan: 1.75, hasStudioLights: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Blue Screen',
      values: { colorway: 'cinema_chroma_blue', accentColor: '#FF9E2C', widthSpan: 1.55, hasStudioLights: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_ring_light_stand',
    'broadcast_boom_arm_mic',
    'creator_streaming_desk',
    'studio_softbox_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_chroma_green', 'cinema_chroma_blue', 'broadcast_pro_white'], 'studio_chroma_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.35, 1.95, 1.65);
  const hasStudioLights = options.hasStudioLights !== undefined ? Boolean(options.hasStudioLights) : true;
  const openAmount = clamp(options.openAmount, 0.2, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasStudioLights, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_chroma_green: {
      fabric: '#19B84A',
      cassette: '#2D333D',
      hardware: '#9AA6B4',
      chrome: '#DCE4EC',
      rubber: '#20242B',
      led: '#FFF5E0',
      status: '#00E5FF'
    },
    cinema_chroma_blue: {
      fabric: '#1B62D8',
      cassette: '#3B424E',
      hardware: '#B4C0CC',
      chrome: '#E2E9F0',
      rubber: '#1E2228',
      led: '#E6F7FF',
      status: '#00E5FF'
    },
    broadcast_pro_white: {
      fabric: '#1EC652',
      cassette: '#E4E9F0',
      hardware: '#8B97A6',
      chrome: '#D6DFE8',
      rubber: '#343B46',
      led: '#FFF6E5',
      status: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_chroma_green;
  const ledHex = resolveHex(accentColor, pal.led);
  const statusHex = resolveHex(accentColor, pal.status);

  const smoothVal = roleProfile.smoothness || 2.5;
  const screenW = widthSpan * S;
  const cassetteW = screenW + 0.14 * S;
  const cassetteH = 0.125 * S;
  const cassetteD = 0.155 * S;
  const footH = 0.028 * S;
  const footD = 0.54 * S;
  const footW = 0.078 * S;
  const cassetteBaseY = footH - 0.004 * S;
  const cassetteTopY = cassetteBaseY + cassetteH;
  const slotY = cassetteTopY - 0.018 * S;
  const minScreenH = 0.36 * S;
  const maxScreenH = 1.74 * S;
  const activeScreenH = minScreenH + openAmount * (maxScreenH - minScreenH);
  const topBarH = 0.044 * S;
  const topBarD = 0.048 * S;
  const topBarY = slotY + activeScreenH + topBarH * 0.42;
  const scissorHalfW = screenW * 0.34;
  const scissorZ = -0.044 * S;
  const rRoller = 0.026 * S;
  const rStrut = 0.013 * S;
  const rRod = 0.008 * S;
  const rHub = 0.028 * S;
  const rRivet = 0.0075 * S;

  const L = strictLayout({
    S, smoothVal, screenW, cassetteW, cassetteH, cassetteD,
    footH, footD, footW, cassetteBaseY, cassetteTopY, slotY,
    minScreenH, maxScreenH, activeScreenH, topBarH, topBarD, topBarY,
    scissorHalfW, scissorZ, rRoller, rStrut, rRod, rHub, rRivet
  });

  const matFabric = makeMat('mat_screen_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCassette = makeMat('mat_cassette_body', 'primary_surface', {
    color: pal.cassette, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.44,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_chrome_rod', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_led_glow', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.08,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.35,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_chroma_green;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_screen_fabric) matByName.mat_screen_fabric.color.set(p.fabric);
    if (matByName.mat_cassette_body) matByName.mat_cassette_body.color.set(p.cassette);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.hardware);
    if (matByName.mat_chrome_rod) matByName.mat_chrome_rod.color.set(p.chrome);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(lHex);
      setDayEmissive(matByName.mat_led_glow, lHex, 0.24);
      setNightEmissive(matByName.mat_led_glow, lHex, 1.45);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.35);
      setNightEmissive(matByName.mat_status_led, sHex, 1.60);
    }
  });

  // 1. Swiveling Outrigger Stabilizer Feet & Rubber Floor Pads
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.009 * S, 2, L.smoothVal));
  const padGeo = makeRoundedBox(L.footW + 0.010 * S, 0.014 * S, 0.056 * S, 0.005 * S, 1, 2.4);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.024 * S, 0.012 * S, L.cassetteD + 0.012 * S, 0.004 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * (L.cassetteW * 0.38);
    const foot = markNamedPart(makeMesh(`stabilizer_foot_${tag}`, footGeo, matCassette));
    foot.position.set(fx, L.footH * 0.5, 0);
    animGroup.add(foot);

    const plate = makeMesh(`stabilizer_plate_${tag}`, plateGeo, matHardware);
    plate.position.set(fx, L.footH + 0.002 * S, 0);
    animGroup.add(plate);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(fx, 0.007 * S, sz * (L.footD * 0.5 - 0.032 * S));
      animGroup.add(pad);
    }
  }
  footGeo.dispose(); padGeo.dispose(); plateGeo.dispose();

  // 2. Hollow Aluminum Base Cassette Housing + End Caps + Internal Roller Drum
  const cassetteGeo = makeRecessedPanel(
    L.cassetteW - 0.04 * S, L.cassetteH, L.cassetteD,
    0.026 * S, L.cassetteH * 0.64, 0.010 * S, { upAxis: '+y' }
  );
  const cassetteBody = markNamedPart(makeMesh('cassette_body', cassetteGeo, matCassette));
  cassetteBody.position.set(0, L.cassetteBaseY + L.cassetteH * 0.5, 0);
  animGroup.add(cassetteBody);
  cassetteGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.cassetteH + 0.008 * S, L.cassetteD + 0.010 * S, 0.012 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`cassette_cap_${tag}`, endCapGeo, matRubber));
    cap.position.set(sgn * (L.cassetteW * 0.5 - 0.018 * S), L.cassetteBaseY + L.cassetteH * 0.5, 0);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`cassette_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
      rivet.position.set(sgn * (L.cassetteW * 0.5 - 0.002 * S), L.cassetteBaseY + L.cassetteH * 0.72, sz * (L.cassetteD * 0.32));
      animGroup.add(rivet);
    }

    const latch = makeMesh(`cassette_latch_${tag}`, latchGeo, matHardware);
    latch.position.set(sgn * (L.cassetteW * 0.28), L.cassetteTopY - 0.032 * S, L.cassetteD * 0.5 + 0.008 * S);
    animGroup.add(latch);
  }
  endCapGeo.dispose(); rivetGeo.dispose(); latchGeo.dispose();

  // Internal rolled green fabric drum inside recessed cassette cavity
  const rollerGeo = makeLatheProfile([
    [0, -L.screenW * 0.49], [L.rRoller, -L.screenW * 0.49],
    [L.rRoller, L.screenW * 0.49], [0, L.screenW * 0.49]
  ], 12);
  const rollerDrum = makeMesh('screen_roller_drum', rollerGeo, matFabric);
  rollerDrum.rotation.z = Math.PI * 0.5;
  rollerDrum.position.set(0, L.cassetteBaseY + L.cassetteH * 0.56, 0.004 * S);
  animGroup.add(rollerDrum);
  rollerGeo.dispose();

  // Front ergonomic carrying handle & recessed control/brand plaque
  const carryGeo = makeTaperedTube([
    [-0.11 * S, 0, 0], [-0.10 * S, 0, 0.038 * S],
    [0.10 * S, 0, 0.038 * S], [0.11 * S, 0, 0]
  ], 0.011 * S, 12, 8);
  const carryHandle = makeMesh('cassette_carry_handle', carryGeo, matRubber);
  carryHandle.position.set(0, L.cassetteBaseY + L.cassetteH * 0.48, L.cassetteD * 0.5 - 0.006 * S);
  animGroup.add(carryHandle);
  carryGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const controlBezel = makeMesh('cassette_control_bezel', bezelGeo, matHardware);
  controlBezel.position.set(L.cassetteW * 0.14, L.cassetteBaseY + L.cassetteH * 0.52, L.cassetteD * 0.5 + 0.005 * S);
  animGroup.add(controlBezel);
  bezelGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const statusLed = makeMesh('cassette_status_led', statusLedGeo, matStatus, false);
  statusLed.position.set(L.cassetteW * 0.14 + 0.084 * S, L.cassetteBaseY + L.cassetteH * 0.52, L.cassetteD * 0.5 + 0.013 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_cassette_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHROMA PRO', 18, h * 0.5, w - 56);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.18, transparent: false });
  mountSurfaceDecal('cassette_brand_decal', controlBezel, matBrandDecal, [0.165 * S, 0.032 * S], {
    face: '+z', offsetUV: [-0.012 * S, 0], surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Rear service vent bay & cable clips (BACK 3/4 detail)
  const rearVentGeo = makeRecessedPanel(L.cassetteW * 0.36, L.cassetteH * 0.52, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = makeMesh('cassette_rear_vent', rearVentGeo, matHardware);
  rearVent.position.set(0, L.cassetteBaseY + L.cassetteH * 0.46, -L.cassetteD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const clip = makeMesh(`rear_cable_clip_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matRubber);
    clip.position.set(sgn * (L.cassetteW * 0.28), L.cassetteBaseY + L.cassetteH * 0.46, -L.cassetteD * 0.5 - 0.009 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. Hinged Cassette Dust-Cover Lid (Zeroed Rest Pose, upper-rear rim)
  const lidOpenRad = Math.min(1, openAmount * 2.4) * 1.78;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.cassetteTopY, -L.cassetteD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: Math.min(1, openAmount * 2.4)
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpenRad, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassetteW - 0.05 * S, 0.020 * S, L.cassetteD - 0.012 * S, 0.007 * S, 2, L.smoothVal));
  const lidMesh = markNamedPart(makeMesh('cassette_lid', lidGeo, matCassette));
  lidMesh.position.set(0, 0.010 * S, L.cassetteD * 0.5 - 0.006 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.028 * S], [0.010 * S, -0.028 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 8);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.cassetteW * 0.30), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Tensioned Chroma-Key Backdrop Fabric + Side Hems + VFX Tracking Crosshairs Decal
  const fabricH = L.activeScreenH + 0.032 * S;
  const fabricGeo = makeSubdividedSheet(L.screenW, fabricH, 0.010 * S, {
    segX: 10, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
    curveZ: 0.006 * S, pleatAmp: 0.002 * S, pleatCount: 3, centered: true
  });
  const screenFabric = markNamedPart(makeMesh('screen_fabric', fabricGeo, matFabric));
  screenFabric.position.set(0, L.slotY + L.activeScreenH * 0.5, 0);
  animGroup.add(screenFabric);
  fabricGeo.dispose();

  const hemGeo = makeRoundedBox(0.022 * S, L.activeScreenH + 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const hem = makeMesh(`screen_hem_${sgn > 0 ? 'l' : 'r'}`, hemGeo, matRubber);
    hem.position.set(sgn * (L.screenW * 0.5 + 0.004 * S), L.slotY + L.activeScreenH * 0.5, 0);
    animGroup.add(hem);
  }
  hemGeo.dispose();

  const matTrackingDecal = makeCanvasDecal('mat_vfx_tracking_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx2d.lineWidth = 4;
    const cols = [0.22, 0.5, 0.78];
    const rows = [0.22, 0.5, 0.78];
    for (const cx of cols) {
      for (const cy of rows) {
        const px = w * cx;
        const py = h * cy;
        const arm = 16;
        ctx2d.beginPath();
        ctx2d.moveTo(px - arm, py);
        ctx2d.lineTo(px + arm, py);
        ctx2d.moveTo(px, py - arm);
        ctx2d.lineTo(px, py + arm);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(px, py, 6, 0, Math.PI * 2);
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('CHROMA KEY · 16:9', w - 24, h - 18, w * 0.45);
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0, transparent: true });
  mountSurfaceDecal('screen_tracking_decal', screenFabric, matTrackingDecal, [L.screenW * 0.88, L.activeScreenH * 0.84], {
    face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 5. Prismatic Top Tension Rail, Ergonomic Pull Handle & Optional Clip-On LED Studio Lights
  const slideStroke = L.maxScreenH - L.minScreenH;
  const railPivot = markNamedPart(mountPivotAtLocal('screen_rail_pivot', animGroup, [0, L.slotY + L.minScreenH + L.topBarH * 0.42, 0], {
    role: 'screen_elevation',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, slideStroke] },
    defaultOpenRatio: openAmount
  }));
  const railOffset = makeOffsetGroup(railPivot, 'screen_rail_offset', { pos: [0, openAmount * slideStroke, 0] });

  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.04 * S, L.topBarH, L.topBarD, 0.010 * S, 2, L.smoothVal));
  const topBar = markNamedPart(makeMesh('screen_top_bar', topBarGeo, matCassette));
  railOffset.add(topBar);
  topBarGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.topBarH + 0.008 * S, L.topBarD + 0.008 * S, 0.008 * S, 1, 2.5));
  const clipClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, L.topBarD + 0.012 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = makeMesh(`top_cap_${tag}`, topCapGeo, matRubber);
    cap.position.set(sgn * (L.screenW * 0.5 + 0.024 * S), 0, 0);
    railOffset.add(cap);

    const tClip = makeMesh(`tension_clip_${tag}`, clipClampGeo, matHardware);
    tClip.position.set(sgn * (L.screenW * 0.46), -L.topBarH * 0.38, 0);
    railOffset.add(tClip);
  }
  topCapGeo.dispose(); clipClampGeo.dispose();

  const pullGeo = makeTaperedTube([
    [-0.085 * S, 0, 0], [-0.075 * S, 0.056 * S, 0],
    [0.075 * S, 0.056 * S, 0], [0.085 * S, 0, 0]
  ], 0.011 * S, 14, 8);
  const pullHandle = markNamedPart(makeMesh('top_pull_handle', pullGeo, matRubber));
  pullHandle.position.set(0, L.topBarH * 0.36, 0);
  railOffset.add(pullHandle);
  pullGeo.dispose();

  const collarGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.016 * S], [0, 0.016 * S]], 8);
  for (const sgn of [-1, 1]) {
    const collar = makeMesh(`handle_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matChrome);
    collar.position.set(sgn * 0.084 * S, L.topBarH * 0.42, 0);
    railOffset.add(collar);
  }
  collarGeo.dispose();

  // 6. Rear Pneumatic X-Frame Scissor Lift Mechanism (Back 3/4 Hero Engineering)
  const scisBotY = L.cassetteTopY - 0.010 * S;
  const scisTopY = L.topBarY - 0.010 * S;
  const scisMidY = (scisBotY + scisTopY) * 0.5;
  const scisZa = L.scissorZ + 0.010 * S;
  const scisZb = L.scissorZ - 0.010 * S;

  makeStrutBetween('scissor_arm_a', [-L.scissorHalfW, scisBotY, scisZa], [L.scissorHalfW, scisTopY, scisZa], L.rStrut, matHardware, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('scissor_arm_b', [L.scissorHalfW, scisBotY, scisZb], [-L.scissorHalfW, scisTopY, scisZb], L.rStrut, matHardware, { parent: animGroup, embed: 0.012 * S });

  const hubGeo = makeLatheProfile([[0, -0.022 * S], [L.rHub, -0.022 * S], [L.rHub, 0.022 * S], [0, 0.022 * S]], 12);
  const centerHub = markNamedPart(makeMesh('scissor_center_hub', hubGeo, matCassette));
  centerHub.rotation.x = Math.PI * 0.5;
  centerHub.position.set(0, scisMidY, L.scissorZ);
  animGroup.add(centerHub);
  hubGeo.dispose();

  const axleGeo = makeLatheProfile([[0, -0.028 * S], [0.012 * S, -0.028 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const hubAxle = makeMesh('scissor_hub_axle', axleGeo, matChrome);
  hubAxle.rotation.x = Math.PI * 0.5;
  hubAxle.position.set(0, scisMidY, L.scissorZ);
  animGroup.add(hubAxle);
  axleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.054 * S, 0.006 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lowBrk = makeMesh(`scissor_lower_bracket_${tag}`, bracketGeo, matCassette);
    lowBrk.position.set(sgn * L.scissorHalfW, scisBotY + 0.006 * S, L.scissorZ + 0.008 * S);
    animGroup.add(lowBrk);

    const upBrk = makeMesh(`scissor_upper_bracket_${tag}`, bracketGeo, matCassette);
    upBrk.position.set(sgn * L.scissorHalfW, -L.topBarH * 0.16, L.scissorZ + 0.012 * S);
    railOffset.add(upBrk);

    // Pneumatic gas-spring cylinders assisting the scissor lift
    const pStart = [sgn * 0.045 * S, scisBotY + 0.012 * S, L.scissorZ - 0.014 * S];
    const pMid = [sgn * (L.scissorHalfW * 0.38), scisBotY + (scisMidY - scisBotY) * 0.44, L.scissorZ - 0.014 * S];
    const pEnd = [sgn * (L.scissorHalfW * 0.56), scisBotY + (scisMidY - scisBotY) * 0.64, L.scissorZ - 0.014 * S];
    makeStrutBetween(`gas_spring_cyl_${tag}`, pStart, pMid, 0.014 * S, matRubber, { parent: animGroup, embed: 0.010 * S });
    makeStrutBetween(`gas_spring_rod_${tag}`, pMid, pEnd, L.rRod, matChrome, { parent: animGroup, embed: 0.012 * S });
  }
  bracketGeo.dispose();

  // 7. Optional Clip-On Studio LED Softbox Key Lights (Structure Knob)
  if (hasStudioLights) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.064 * S, 0.007 * S, 1, 2.6));
    const housingGeo = makeRecessedPanel(0.24 * S, 0.115 * S, 0.042 * S, 0.016 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' });
    const diffGeo = makeRoundedBox(0.204 * S, 0.080 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const finGeo = makeRoundedBox(0.18 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const knobGeo = makeLatheProfile([[0, -0.010 * S], [0.014 * S, -0.010 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * (L.screenW * 0.36);

      const cClamp = makeMesh(`studio_light_clamp_${tag}`, clampGeo, matHardware);
      cClamp.position.set(lx, 0.004 * S, 0);
      railOffset.add(cClamp);

      makeStrutBetween(`studio_light_neck_${tag}`, [lx, 0.022 * S, 0], [lx, 0.105 * S, 0.032 * S], 0.010 * S, matChrome, { parent: railOffset, embed: 0.014 * S });

      const lightPivot = markNamedPart(mountPivotAtLocal(`light_${tag}_pivot`, railOffset, [lx, 0.112 * S, 0.036 * S], {
        role: 'light_tilt',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-45, 45], y: [-35, 35] }
      }));
      const lightOff = makeOffsetGroup(lightPivot, `light_${tag}_offset`, { rot: [0.32, -sgn * 0.24, 0] });

      const housing = markNamedPart(makeMesh(`studio_light_housing_${tag}`, housingGeo, matCassette));
      const diffuser = makeMesh(`studio_light_diffuser_${tag}`, diffGeo, matLed, false);
      diffuser.position.set(0, 0, 0.012 * S);
      const heatsink = makeMesh(`studio_light_heatsink_${tag}`, finGeo, matHardware);
      heatsink.position.set(0, 0, -0.024 * S);
      const thumbKnob = makeMesh(`studio_light_knob_${tag}`, knobGeo, matRubber);
      thumbKnob.rotation.z = Math.PI * 0.5;
      thumbKnob.position.set(sgn * 0.128 * S, 0, 0);

      lightOff.add(housing, diffuser, heatsink, thumbKnob);
    }
    clampGeo.dispose(); housingGeo.dispose(); diffGeo.dispose(); finGeo.dispose(); knobGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Low-Poly Analytical Colliders
  addSocket('top_stack', railOffset, [0, L.topBarH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cassetteW * 0.38, L.footH, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.cassetteW * 0.38, L.footH, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_cassette_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cassetteTopY * 0.5, 0],
    halfExtents: [L.cassetteW * 0.5, L.cassetteTopY * 0.5, L.footD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_screen_panel',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.slotY + L.activeScreenH * 0.5, -0.015 * S],
    halfExtents: [L.screenW * 0.5 + 0.02 * S, L.activeScreenH * 0.5 + L.topBarH, 0.065 * S],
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