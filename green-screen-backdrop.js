// Asset: green_screen_backdrop | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Retractable pneumatic studio green screen backdrop with telescoping dual masts,
// rear X-scissor tension frame, spring clamps, and optional LED studio key-light kit.

export const meta = {
  id: 'green_screen_backdrop',
  name: 'Green Screen Backdrop',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retractable_screen', 'studio_backdrop', 'customizable_colorway'],
  sceneTags: ['creator_studio', 'green_screen', 'backdrop', 'streaming', 'film', 'chroma_key', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the telescoping crossbar for clip-on lights, microphones, or tally indicators',
    slot_1: 'Front left outrigger foot pad for floor uplights, power strips, or cable reels',
    slot_2: 'Front right outrigger foot pad for floor uplights, power strips, or sandbag weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chroma_green',
      options: ['chroma_green', 'chroma_blue', 'studio_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.20,
      step: 0.10
    },
    hasStudioKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Chroma Green Rig',
      values: { colorway: 'chroma_green', accentColor: '', screenWidth: 1.80, hasStudioKit: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Backdrop',
      values: { colorway: 'chroma_green', accentColor: '', screenWidth: 1.40, hasStudioKit: false, openAmount: 0.1, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Cinema Stage Screen',
      values: { colorway: 'chroma_green', accentColor: '', screenWidth: 2.20, hasStudioKit: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Chroma Blue Stream',
      values: { colorway: 'chroma_blue', accentColor: '#00E5FF', screenWidth: 1.90, hasStudioKit: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Matte Grey Cyclorama',
      values: { colorway: 'studio_slate', accentColor: '#FF9E2C', screenWidth: 1.70, hasStudioKit: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_ring_light_stand',
    'broadcast_boom_microphone',
    'creator_streaming_desk',
    'cinema_softbox_keylight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeTaperedTube, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chroma_green', 'chroma_blue', 'studio_slate'], 'chroma_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 1.40, 2.20, 1.80);
  const hasStudioKit = options.hasStudioKit !== undefined ? Boolean(options.hasStudioKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasStudioKit, openAmount, nightMode, scale: S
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
    chroma_green: {
      screen: '#29B84D',
      marker: '#177531',
      housing: '#2D323A',
      chrome: '#C4CFD9',
      accent: '#E04F3E',
      rubber: '#1F2329',
      sandbag: '#454C56',
      led: '#F4FAFF'
    },
    chroma_blue: {
      screen: '#1F6AE1',
      marker: '#114194',
      housing: '#262C36',
      chrome: '#BAC7D4',
      accent: '#00C2FF',
      rubber: '#1B1F26',
      sandbag: '#3A424E',
      led: '#00E5FF'
    },
    studio_slate: {
      screen: '#767E8A',
      marker: '#4D545E',
      housing: '#343942',
      chrome: '#CFD7E0',
      accent: '#FF9E2C',
      rubber: '#20242A',
      sandbag: '#544B42',
      led: '#FFF1D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.chroma_green;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const footH = 0.036 * S;
  const footLen = 0.56 * S;
  const cassetteW = (screenWidth + 0.16) * S;
  const cassetteH = 0.115 * S;
  const cassetteD = 0.145 * S;
  const cassetteTopY = footH + cassetteH;
  const standX = cassetteW * 0.5 - 0.055 * S;
  const screenW = screenWidth * S;
  const baseLiftY = 1.18 * S;
  const liftStroke = 0.84 * S;
  const currentTopY = baseLiftY + openAmount * liftStroke;
  const barH = 0.048 * S;
  const barD = 0.052 * S;
  const outerMastTopY = 1.04 * S;
  const rMastOuter = 0.020 * S;
  const rMastInner = 0.013 * S;
  const screenBotY = cassetteTopY - 0.012 * S;
  const screenTopY = currentTopY + 0.004 * S;
  const screenH = Math.max(0.55 * S, screenTopY - screenBotY);
  const screenCenterY = (screenBotY + screenTopY) * 0.5;

  const L = strictLayout({
    S, smooth, footH, footLen, cassetteW, cassetteH, cassetteD, cassetteTopY,
    standX, screenW, baseLiftY, liftStroke, currentTopY, barH, barD,
    outerMastTopY, rMastOuter, rMastInner, screenBotY, screenTopY, screenH, screenCenterY,
    hasStudioKit: hasStudioKit ? 1 : 0
  });

  const matScreen = makeMat('mat_chroma_screen', 'cloth_accent', {
    color: pal.screen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.28
  });
  const matHousing = makeMat('mat_studio_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
  });
  const matChrome = makeMat('mat_studio_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_studio_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.30, metalness: 0.40, hdrMetalness: 0.72
  });
  const matRubber = makeMat('mat_studio_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_studio_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLedDiffuser = makeMat('mat_led_diffuser', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chroma_green;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_chroma_screen) matByName.mat_chroma_screen.color.set(p.screen);
    if (matByName.mat_studio_housing) matByName.mat_studio_housing.color.set(p.housing);
    if (matByName.mat_studio_chrome) matByName.mat_studio_chrome.color.set(p.chrome);
    if (matByName.mat_studio_accent) matByName.mat_studio_accent.color.set(aHex);
    if (matByName.mat_studio_sandbag) matByName.mat_studio_sandbag.color.set(p.sandbag);
    if (matByName.mat_led_diffuser) {
      matByName.mat_led_diffuser.color.set(lHex);
      setDayEmissive(matByName.mat_led_diffuser, lHex, 0.22);
      setNightEmissive(matByName.mat_led_diffuser, lHex, 1.55);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(aHex);
      setDayEmissive(matByName.mat_status_led, aHex, 0.35);
      setNightEmissive(matByName.mat_status_led, aHex, 1.40);
    }
  });

  // --- Floor Cassette Housing ---
  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassetteW, L.cassetteH, L.cassetteD, 0.020 * S, 2, L.smooth));
  const cassetteBody = markNamedPart(makeMesh('backdrop_cassette_body', cassetteGeo, matHousing));
  cassetteBody.position.set(0, L.footH + L.cassetteH * 0.5, 0);
  animGroup.add(cassetteBody);
  cassetteGeo.dispose();

  const slotGeo = makeRecessedPanel(L.screenW + 0.04 * S, 0.026 * S, 0.056 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' });
  const cassetteSlot = markNamedPart(makeMesh('backdrop_cassette_slot', slotGeo, matRubber));
  cassetteSlot.position.set(0, L.cassetteTopY + 0.004 * S, 0.008 * S);
  animGroup.add(cassetteSlot);
  slotGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.cassetteH + 0.016 * S, L.cassetteD + 0.016 * S, 0.016 * S, 2, L.smooth));
  const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, L.footLen, 0.012 * S, 2, L.smooth));
  const footPadGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.095 * S, 0.007 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = makeMesh(`backdrop_endcap_${tag}`, endCapGeo, matHousing);
    cap.position.set(sgn * (L.cassetteW * 0.5 - 0.016 * S), L.footH + L.cassetteH * 0.5, 0);
    animGroup.add(cap);

    const outrigger = markNamedPart(makeMesh(`foot_outrigger_${tag}`, footBarGeo, matHousing));
    outrigger.position.set(sgn * L.standX, L.footH * 0.5, 0);
    animGroup.add(outrigger);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(sgn * L.standX, 0.009 * S, sz * (L.footLen * 0.5 - 0.048 * S));
      animGroup.add(pad);
    }
  }
  endCapGeo.dispose();
  footBarGeo.dispose();
  footPadGeo.dispose();

  // Front recessed carry handle, badge plate + decal, and status LED
  const handlePts = [
    [-0.085 * S, L.footH + L.cassetteH * 0.52, L.cassetteD * 0.5 - 0.012 * S],
    [-0.080 * S, L.footH + L.cassetteH * 0.52, L.cassetteD * 0.5 + 0.036 * S],
    [0.080 * S, L.footH + L.cassetteH * 0.52, L.cassetteD * 0.5 + 0.036 * S],
    [0.085 * S, L.footH + L.cassetteH * 0.52, L.cassetteD * 0.5 - 0.012 * S]
  ];
  const carryHandle = markNamedPart(makeMesh('backdrop_carry_handle', makeTaperedTube(handlePts, 0.011 * S, 14, 8), matChrome));
  animGroup.add(carryHandle);

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const badgePlate = markNamedPart(makeMesh('backdrop_front_badge', badgePlateGeo, matChrome));
  badgePlate.position.set(-L.cassetteW * 0.26, L.footH + L.cassetteH * 0.52, L.cassetteD * 0.5 + 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_backdrop_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#29B84D';
    ctx2d.fillRect(14, 14, 16, h - 28);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHROMA PRO', 42, h * 0.40, w - 56);
    ctx2d.fillStyle = '#A8B5C4';
    ctx2d.font = '600 12px sans-serif';
    ctx2d.fillText('STUDIO SERIES // 4K', 42, h * 0.72, w - 56);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.20, transparent: false });
  mountSurfaceDecal('backdrop_brand_decal', badgePlate, matBadgeDecal, [0.25 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const statusLed = makeMesh('backdrop_status_led', makeRoundedBox(0.036 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matStatusLed, false);
  statusLed.position.set(L.cassetteW * 0.26, L.footH + L.cassetteH * 0.52, L.cassetteD * 0.5 + 0.004 * S);
  animGroup.add(statusLed);

  // Rear service panel & cable clips (Back 3/4 polish)
  const rearPanelGeo = makeRecessedPanel(L.cassetteW * 0.42, L.cassetteH * 0.62, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('backdrop_rear_service_panel', rearPanelGeo, matRubber));
  rearPanel.position.set(0, L.footH + L.cassetteH * 0.52, -L.cassetteD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const clipGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  for (const cx of [-L.cassetteW * 0.32, L.cassetteW * 0.32]) {
    const clip = makeMesh(`backdrop_rear_clip_${cx > 0 ? 'l' : 'r'}`, clipGeo, matChrome);
    clip.position.set(cx, L.footH + L.cassetteH * 0.52, -L.cassetteD * 0.5 - 0.008 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // --- Dual Telescoping Studio Upright Columns ---
  const outerMastLen = L.outerMastTopY - (L.footH + L.cassetteH * 0.5);
  const outerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastOuter * 1.45, 0],
    [L.rMastOuter * 1.45, 0.032 * S],
    [L.rMastOuter, 0.050 * S],
    [L.rMastOuter, outerMastLen],
    [0, outerMastLen]
  ], 12);
  const lockCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rMastOuter * 1.38, 0],
    [L.rMastOuter * 1.46, 0.020 * S],
    [L.rMastOuter * 1.46, 0.056 * S],
    [L.rMastOuter * 1.24, 0.072 * S],
    [0, 0.072 * S]
  ], 12);
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.022 * S, 0.007 * S, 1, 2.4));
  const innerMastBotY = L.outerMastTopY - 0.10 * S;
  const innerMastLen = Math.max(0.18 * S, L.currentTopY - innerMastBotY);
  const innerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastInner, 0],
    [L.rMastInner, innerMastLen],
    [0, innerMastLen]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const mx = sgn * L.standX;
    const outerMast = markNamedPart(makeMesh(`mast_outer_${tag}`, outerMastGeo, matHousing));
    outerMast.position.set(mx, L.footH + L.cassetteH * 0.5, -0.006 * S);
    animGroup.add(outerMast);

    const collar = makeMesh(`mast_lock_collar_${tag}`, lockCollarGeo, matRubber);
    collar.position.set(mx, L.outerMastTopY - 0.036 * S, -0.006 * S);
    animGroup.add(collar);

    const knobStem = makeStrutBetween(
      `mast_knob_stem_${tag}`,
      [mx, L.outerMastTopY, -0.006 * S],
      [mx + sgn * 0.048 * S, L.outerMastTopY, -0.006 * S],
      0.007 * S, matChrome, { parent: animGroup, embed: 0.008 * S }
    );
    const knob = makeMesh(`mast_tension_knob_${tag}`, knobGeo, matAccent);
    knob.position.set(mx + sgn * 0.054 * S, L.outerMastTopY, -0.006 * S);
    animGroup.add(knob);
    void knobStem;

    const innerMast = markNamedPart(makeMesh(`mast_inner_${tag}`, innerMastGeo, matChrome));
    innerMast.position.set(mx, innerMastBotY, -0.006 * S);
    animGroup.add(innerMast);
  }
  outerMastGeo.dispose();
  lockCollarGeo.dispose();
  knobGeo.dispose();
  innerMastGeo.dispose();

  // --- Chroma-Key Fabric Backdrop Sheet ---
  const screenGeo = makeSubdividedSheet(L.screenW, L.screenH, 0.010 * S, {
    segX: 16, segY: 12, pleatAmp: 0.007 * S, pleatCount: 5, centered: true
  });
  const screenMesh = markNamedPart(makeMesh('chroma_screen_fabric', screenGeo, matScreen));
  screenMesh.position.set(0, L.screenCenterY, 0.008 * S);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  if (hasStudioKit) {
    const matMarkers = makeCanvasDecal('mat_chroma_markers', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.marker;
      ctx2d.fillStyle = pal.marker;
      ctx2d.lineWidth = 4;
      const cols = [0.20, 0.50, 0.80];
      const rows = [0.22, 0.50, 0.78];
      for (const cx of cols) {
        for (const cy of rows) {
          const px = cx * w;
          const py = cy * h;
          ctx2d.beginPath();
          ctx2d.moveTo(px - 14, py);
          ctx2d.lineTo(px + 14, py);
          ctx2d.moveTo(px, py - 14);
          ctx2d.lineTo(px, py + 14);
          ctx2d.stroke();
          ctx2d.beginPath();
          ctx2d.arc(px, py, 4, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, alphaTest: 0.15 });
    mountSurfaceDecal('chroma_tracking_markers', screenMesh, matMarkers, [L.screenW * 0.84, L.screenH * 0.78], {
      face: '+z',
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // --- Rear Pneumatic X-Scissor Tension Frame (-Z Back Detail) ---
  const scissorBotY = L.cassetteTopY - 0.006 * S;
  const scissorTopY = L.currentTopY - 0.008 * S;
  const scissorMidY = (scissorBotY + scissorTopY) * 0.5;
  const scissorSpanX = L.screenW * 0.36;
  const zArmA = -0.046 * S;
  const zArmB = -0.064 * S;

  makeStrutBetween('scissor_arm_a1', [-scissorSpanX, scissorBotY, zArmA], [scissorSpanX, scissorTopY, zArmA], 0.011 * S, matHousing, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('scissor_arm_b1', [scissorSpanX, scissorBotY, zArmB], [-scissorSpanX, scissorTopY, zArmB], 0.011 * S, matHousing, { parent: animGroup, embed: 0.014 * S });

  const hubGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 12);
  const scissorHub = markNamedPart(makeMesh('scissor_center_hub', hubGeo, matChrome));
  scissorHub.rotation.x = -Math.PI * 0.5;
  scissorHub.position.set(0, scissorMidY, zArmA + 0.006 * S);
  animGroup.add(scissorHub);
  hubGeo.dispose();

  // Central gas-spring pneumatic cylinder behind the scissor hub
  const cylLen = Math.min(0.72 * S, (scissorTopY - scissorBotY) * 0.58);
  makeStrutBetween('pneumatic_cylinder', [0, scissorBotY, -0.082 * S], [0, scissorBotY + cylLen, -0.082 * S], 0.016 * S, matHousing, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('pneumatic_piston_rod', [0, scissorBotY + cylLen - 0.04 * S, -0.082 * S], [0, scissorTopY, -0.082 * S], 0.009 * S, matChrome, { parent: animGroup, embed: 0.014 * S });

  // --- Articulated Prismatic Lift Pivot (Top Crossbar + Spring Clamps + Optional Studio Key Lights) ---
  const liftPivot = markNamedPart(mountPivotAtLocal('screen_lift_pivot', animGroup, [0, L.baseLiftY, 0], {
    role: 'screen_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: openAmount
  }));
  const liftOffset = makeOffsetGroup(liftPivot, 'screen_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassetteW + 0.04 * S, L.barH, L.barD, 0.012 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('backdrop_crossbar', barGeo, matHousing));
  crossbar.position.set(0, 0, 0);
  liftOffset.add(crossbar);
  barGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, 0.068 * S, 0.012 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const brk = makeMesh(`crossbar_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matHousing);
    brk.position.set(sgn * L.standX, -0.010 * S, -0.004 * S);
    liftOffset.add(brk);
  }
  bracketGeo.dispose();

  // 4 Chunky Studio Spring Clamps along the top crossbar
  const clampProfile = [
    [-0.022 * S, -0.042 * S], [0.022 * S, -0.042 * S],
    [0.028 * S, 0.012 * S], [0.036 * S, 0.056 * S],
    [0.012 * S, 0.062 * S], [0, 0.026 * S],
    [-0.012 * S, 0.062 * S], [-0.036 * S, 0.056 * S],
    [-0.028 * S, 0.012 * S]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampProfile, 0.026 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const clampPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.034 * S, 8);
  clampPinGeo.rotateZ(Math.PI * 0.5);

  const clampXs = [-L.screenW * 0.42, -L.screenW * 0.16, L.screenW * 0.16, L.screenW * 0.42];
  for (const [idx, cx] of clampXs.entries()) {
    const clampMesh = makeMesh(`studio_spring_clamp_${idx + 1}`, clampGeo, matRubber);
    clampMesh.position.set(cx, 0.016 * S, 0.006 * S);
    const pinMesh = makeMesh(`studio_clamp_pin_${idx + 1}`, clampPinGeo, matAccent);
    pinMesh.position.set(cx, 0.018 * S, 0.006 * S);
    liftOffset.add(clampMesh, pinMesh);
  }
  clampGeo.dispose();
  clampPinGeo.dispose();

  // --- Optional Studio Key-Light Bar & Weighted Sandbags ---
  if (hasStudioKit) {
    const lightHousingGeo = makeRecessedPanel(0.32 * S, 0.14 * S, 0.052 * S, 0.018 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const lightDiffGeo = makeRoundedBox(0.27 * S, 0.095 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const finGeo = makeRoundedBox(0.24 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * (L.screenW * 0.30);
      const lightY = 0.18 * S;
      const lightZ = 0.22 * S;
      makeStrutBetween(`studio_light_arm_${tag}`, [lx, 0.015 * S, 0], [lx, lightY, lightZ - 0.02 * S], 0.010 * S, matChrome, {
        parent: liftOffset, embed: 0.012 * S
      });

      const lightGrp = makeOffsetGroup(liftOffset, `studio_light_head_${tag}`, {
        rot: [0.38, -sgn * 0.14, 0],
        pos: [lx, lightY, lightZ]
      });
      const housing = markNamedPart(makeMesh(`studio_light_housing_${tag}`, lightHousingGeo, matHousing));
      const diffuser = makeMesh(`studio_light_diffuser_${tag}`, lightDiffGeo, matLedDiffuser, false);
      diffuser.position.set(0, 0, 0.012 * S);
      lightGrp.add(housing, diffuser);

      for (const fy of [-0.030 * S, 0, 0.030 * S]) {
        const fin = makeMesh(`studio_light_fin_${tag}_${fy > 0 ? 't' : fy < 0 ? 'b' : 'm'}`, finGeo, matChrome);
        fin.position.set(0, fy, -0.028 * S);
        lightGrp.add(fin);
      }
    }
    lightHousingGeo.dispose();
    lightDiffGeo.dispose();
    finGeo.dispose();

    // Weighted studio sandbags draped over the rear stabilizer outriggers
    const bagGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.45, scaleY: 0.56, scaleZ: 1.15, seed: 19
    });
    const strapGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.17 * S, 0.004 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * L.standX;
      const bz = -L.footLen * 0.30;
      const bag = markNamedPart(makeMesh(`studio_sandbag_${tag}`, bagGeo, matSandbag));
      bag.position.set(bx, L.footH + 0.032 * S, bz);
      bag.rotation.y = sgn * 0.06;
      const strap = makeMesh(`studio_sandbag_strap_${tag}`, strapGeo, matAccent);
      strap.position.set(bx, L.footH + 0.078 * S, bz);
      animGroup.add(bag, strap);
    }
    bagGeo.dispose();
    strapGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', liftOffset, [0, L.barH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.standX, L.footH, L.footLen * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.standX, L.footH, L.footLen * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([screenMesh, crossbar], {
    name: 'col_backdrop_screen',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_backdrop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.cassetteH) * 0.5, 0],
    halfExtents: [L.cassetteW * 0.52, (L.footH + L.cassetteH) * 0.5, L.footLen * 0.52],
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