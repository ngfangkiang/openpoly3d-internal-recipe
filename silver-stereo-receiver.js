// Asset: silver_stereo_receiver | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Classic 1970s brushed-silver hi-fi stereo receiver with illuminated FM/AM dial, VU meters, articulated knobs, and optional walnut cabinet & rear antennas.

export const meta = {
  id: 'silver_stereo_receiver',
  name: 'Silver Stereo Receiver',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_controls', 'emissive_display', 'customizable_colorway'],
  sceneTags: ['retro', 'stereo', 'receiver', 'hifi', 'audio', 'vintage', 'electronics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat vented top deck for stacking a turntable, cassette deck, or vinyl sleeves',
    rear_input_l: 'Rear phono and aux RCA jack cluster for audio cable routing',
    rear_input_r: 'Rear speaker binding post cluster for speaker wire routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'champagne_gold', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    receiverWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.66,
      step: 0.02
    },
    hasWoodCabinet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRearAntenna: {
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
      label: 'Classic Silver & Walnut',
      values: { colorway: 'classic_silver', accentColor: '', receiverWidth: 0.52, hasWoodCabinet: true, hasRearAntenna: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Rack',
      values: { colorway: 'studio_graphite', accentColor: '', receiverWidth: 0.42, hasWoodCabinet: false, hasRearAntenna: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Flagship Champagne Receiver',
      values: { colorway: 'champagne_gold', accentColor: '', receiverWidth: 0.64, hasWoodCabinet: true, hasRearAntenna: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night FM Glow',
      values: { colorway: 'classic_silver', accentColor: '#00E5FF', receiverWidth: 0.54, hasWoodCabinet: true, hasRearAntenna: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Graphite Rack Studio Unit',
      values: { colorway: 'studio_graphite', accentColor: '#FF9E2C', receiverWidth: 0.58, hasWoodCabinet: false, hasRearAntenna: true, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_turntable',
    'dual_cassette_tape_deck',
    'walnut_bookshelf_speaker',
    'retro_headphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'champagne_gold', 'studio_graphite'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const receiverWidth = clamp(options.receiverWidth, 0.42, 0.66, 0.52);
  const hasWoodCabinet = options.hasWoodCabinet !== undefined ? Boolean(options.hasWoodCabinet) : true;
  const hasRearAntenna = options.hasRearAntenna !== undefined ? Boolean(options.hasRearAntenna) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, receiverWidth, hasWoodCabinet, hasRearAntenna, nightMode, scale: scaleVal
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
    classic_silver:  { face: '#CFD7E0', wood: '#7D4E2D', chassis: '#343A42', chrome: '#E2E9F0', brass: '#D4A24C', dialGlow: '#38D6FF', led: '#FF4B4B' },
    champagne_gold:  { face: '#DDD0B4', wood: '#6A3D22', chassis: '#3A3632', chrome: '#EFE5CE', brass: '#E2B454', dialGlow: '#FFAE42', led: '#FF5C38' },
    studio_graphite: { face: '#565F6B', wood: '#47372D', chassis: '#252A30', chrome: '#C8D2DC', brass: '#C99A44', dialGlow: '#4AE3B5', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glowHex = resolveHex(accentColor, pal.dialGlow);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = receiverWidth * S;
  const bodyH = 0.185 * S;
  const bodyD = 0.34 * S;
  const footH = 0.024 * S;
  const faceThick = 0.022 * S;
  const cheekThick = 0.024 * S;
  const faceFrontZ = bodyD * 0.5 + faceThick - 0.004 * S;
  const backFaceZ = -bodyD * 0.5;
  const topDeckY = footH + bodyH;
  const dialW = bodyW * 0.78;
  const dialH = bodyH * 0.40;
  const dialCenterY = footH + bodyH * 0.67;
  const knobRowY = footH + bodyH * 0.25;
  const rFoot = 0.026 * S;
  const rKnob = 0.0155 * S;
  const rBigKnob = 0.026 * S;
  const rTuningKnob = 0.031 * S;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, faceThick, cheekThick,
    faceFrontZ, backFaceZ, topDeckY, dialW, dialH, dialCenterY, knobRowY,
    rFoot, rKnob, rBigKnob, rTuningKnob
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matFace = makeMat('mat_receiver_face', 'primary_surface', {
    color: pal.face, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matWood = makeMat('mat_receiver_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.28
  });
  const matChassis = makeMat('mat_receiver_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.60, metalness: 0.34, hdrMetalness: 0.62,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.20
  });
  const matRubber = makeMat('mat_receiver_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matChrome = makeMat('mat_receiver_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_receiver_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRedCap = makeMat('mat_receiver_red_cap', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_receiver_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matLed = makeMat('mat_receiver_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_receiver_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2B3E52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    const drawMeter = (mx, my, mw, mh, label, needleFrac) => {
      ctx2d.fillStyle = '#182A3A';
      ctx2d.fillRect(mx, my, mw, mh);
      ctx2d.strokeStyle = '#7AA8C7';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(mx, my, mw, mh);
      ctx2d.strokeStyle = '#7CE0FF';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.arc(mx + mw * 0.5, my + mh * 0.92, mh * 0.68, Math.PI * 1.18, Math.PI * 1.82);
      ctx2d.stroke();
      const ang = Math.PI * (1.22 + needleFrac * 0.56);
      ctx2d.strokeStyle = '#FF6A3D';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(mx + mw * 0.5, my + mh * 0.92);
      ctx2d.lineTo(mx + mw * 0.5 + Math.cos(ang) * mh * 0.72, my + mh * 0.92 + Math.sin(ang) * mh * 0.72);
      ctx2d.stroke();
      ctx2d.fillStyle = '#B8E8FF';
      ctx2d.font = 'bold 10px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, mx + mw * 0.5, my + mh - 5, mw - 6);
    };
    drawMeter(14, 18, 66, 52, 'SIGNAL', 0.68);
    drawMeter(88, 18, 66, 52, 'TUNING', 0.50);

    const scaleX0 = 172;
    const scaleX1 = w - 22;
    ctx2d.strokeStyle = '#47D1FF';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(scaleX0, 44);
    ctx2d.lineTo(scaleX1, 44);
    ctx2d.stroke();

    ctx2d.fillStyle = '#8BE8FF';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.textAlign = 'center';
    const fmTicks = ['88', '92', '96', '100', '104', '108'];
    for (let i = 0; i < fmTicks.length; i++) {
      const tx = scaleX0 + (scaleX1 - scaleX0) * (i / (fmTicks.length - 1));
      ctx2d.fillRect(tx - 1, 36, 2, 12);
      ctx2d.fillText(fmTicks[i], tx, 30, 36);
    }

    ctx2d.strokeStyle = '#F6C667';
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(scaleX0, 82);
    ctx2d.lineTo(scaleX1, 82);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F6C667';
    ctx2d.font = 'bold 11px monospace';
    const amTicks = ['530', '700', '900', '1100', '1400', '1600'];
    for (let i = 0; i < amTicks.length; i++) {
      const tx = scaleX0 + (scaleX1 - scaleX0) * (i / (amTicks.length - 1));
      ctx2d.fillRect(tx - 1, 76, 2, 10);
      ctx2d.fillText(amTicks[i], tx, 102, 40);
    }

    const needleX = scaleX0 + (scaleX1 - scaleX0) * 0.42;
    ctx2d.fillStyle = '#FF5522';
    ctx2d.fillRect(needleX - 2, 16, 4, 86);

    ctx2d.fillStyle = '#FF4B4B';
    ctx2d.fillRect(16, 86, 62, 22);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO', 47, 101, 56);

    ctx2d.fillStyle = '#9ED8F5';
    ctx2d.font = 'bold 10px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FM · AM HI-FI RECEIVER', 88, 101, 160);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.92 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_receiver_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL SX-780 STEREO RECEIVER', 18, 34, w - 36);
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillStyle = '#AEB8C4';
    ctx2d.fillText('AC 120V ~ 60Hz  180W  CLASS-AB', 18, 60, w - 36);
    ctx2d.fillText('PHONO | AUX | TAPE | SPEAKERS A+B', 18, 86, w - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillText('CAUTION: RISK OF ELECTRIC SHOCK', 18, 110, w - 36);
  }, { width: 512, height: 128, transparent: false, roughness: 0.56, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.dialGlow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_receiver_face) matByName.mat_receiver_face.color.set(p.face);
    if (matByName.mat_receiver_wood) matByName.mat_receiver_wood.color.set(p.wood);
    if (matByName.mat_receiver_chassis) matByName.mat_receiver_chassis.color.set(p.chassis);
    if (matByName.mat_receiver_chrome) matByName.mat_receiver_chrome.color.set(p.chrome);
    if (matByName.mat_receiver_brass) matByName.mat_receiver_brass.color.set(p.brass);
    if (matByName.mat_receiver_led) {
      matByName.mat_receiver_led.color.set(lHex);
      setDayEmissive(matByName.mat_receiver_led, lHex, 0.18);
      setNightEmissive(matByName.mat_receiver_led, lHex, 1.45);
    }
    if (matByName.mat_receiver_dial_decal) {
      setDayEmissive(matByName.mat_receiver_dial_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_receiver_dial_decal, gHex, 0.92);
    }
  });

  // 1. Isolation Feet (4 corners, grounded at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.96, L.footH * 0.72],
    [L.rFoot * 0.84, L.footH],
    [0, L.footH]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.35],
    [L.rFoot * 1.04, L.footH * 0.35],
    [L.rFoot * 1.04, L.footH * 0.62],
    [0, L.footH * 0.62]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.052 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.048 * S);
      const foot = makeMesh(`receiver_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`receiver_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matChrome);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main Chassis & Brushed Silver Front Faceplate
  const chassisGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH, L.bodyD, 0.009 * S, 2, smooth);
  const chassisMesh = markNamedPart(makeMesh('receiver_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.008 * S, L.bodyH + 0.006 * S, L.faceThick, 0.006 * S, 2, smooth
  ));
  const faceplate = markNamedPart(makeMesh('receiver_faceplate', faceplateGeo, matFace));
  faceplate.position.set(0, L.footH + L.bodyH * 0.5, L.faceFrontZ - L.faceThick * 0.5);
  animGroup.add(faceplate);
  faceplateGeo.dispose();

  // Horizontal brushed-chrome trim divider bar between dial & knob rows
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const dividerBar = makeMesh('receiver_face_divider', dividerGeo, matChrome);
  dividerBar.position.set(0, L.footH + L.bodyH * 0.44, L.faceFrontZ + 0.002 * S);
  animGroup.add(dividerBar);
  dividerGeo.dispose();

  // 3. Recessed Analog Tuning Dial Bay, Glowing Scale Decal & Clear Acrylic Window
  const dialBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dialW + 0.028 * S, L.dialH + 0.020 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const dialBezel = markNamedPart(makeMesh('receiver_dial_bezel', dialBezelGeo, matChassis));
  dialBezel.position.set(0, L.dialCenterY, L.faceFrontZ + 0.005 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const dialBackGeo = makeRoundedBox(L.dialW - 0.002 * S, L.dialH - 0.002 * S, 0.006 * S, 0.001 * S, 1);
  const dialBackplate = markNamedPart(makeMesh('receiver_dial_backplate', dialBackGeo, matChassis));
  dialBackplate.position.set(0, L.dialCenterY, L.faceFrontZ + 0.006 * S);
  animGroup.add(dialBackplate);
  dialBackGeo.dispose();

  mountSurfaceDecal('receiver_dial_scale', dialBackplate, matDialDecal, [L.dialW * 0.96, L.dialH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const dialGlassGeo = makeRoundedBox(L.dialW + 0.004 * S, L.dialH + 0.004 * S, 0.003 * S, 0.001 * S, 1);
  const dialGlass = markNamedPart(makeMesh('receiver_dial_glass', dialGlassGeo, matGlass, false));
  dialGlass.position.set(0, L.dialCenterY, L.faceFrontZ + 0.0145 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // Power / Stereo LED indicator bezel + glowing jewel (upper-left beside dial)
  const ledX = -L.bodyW * 0.445;
  const ledBezelGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.009 * S, 0.007 * S], [0, 0.007 * S]], 12);
  const ledBezel = makeMesh('receiver_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(ledX, L.dialCenterY + 0.012 * S, L.faceFrontZ - 0.001 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('receiver_power_led', ledLensGeo, matLed, false));
  ledLens.position.set(ledX, L.dialCenterY + 0.012 * S, L.faceFrontZ + 0.006 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // 4. Lower Front Controls: Power Toggle, Headphone Jack, 4 Tone Knobs, Volume & Tuning Flywheel
  const powerPivot = markNamedPart(mountPivotAtLocal('power_switch_pivot', animGroup, [
    -L.bodyW * 0.43, L.knobRowY + 0.006 * S, L.faceFrontZ + 0.004 * S
  ], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const powerCollarGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.0085 * S, 0.008 * S], [0, 0.008 * S]], 10);
  const powerCollar = makeMesh('receiver_power_collar', powerCollarGeo, matChrome);
  powerCollar.rotation.x = Math.PI * 0.5;
  powerCollar.position.set(-L.bodyW * 0.43, L.knobRowY + 0.006 * S, L.faceFrontZ - 0.001 * S);
  animGroup.add(powerCollar);
  powerCollarGeo.dispose();

  const powerOffset = makeOffsetGroup(powerPivot, 'power_switch_offset', { rot: [nightMode ? -0.36 : 0.30, 0, 0] });
  const batGeo = makeLatheProfile([
    [0, 0], [0.0032 * S, 0], [0.0052 * S, 0.022 * S], [0.0040 * S, 0.025 * S], [0, 0.025 * S]
  ], 10);
  const powerBat = markNamedPart(makeMesh('receiver_power_bat', batGeo, matChrome));
  powerBat.rotation.x = Math.PI * 0.5;
  powerOffset.add(powerBat);
  batGeo.dispose();

  // 1/4" Headphone jack next to power toggle
  const jackCollarGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.010 * S, 0.006 * S], [0, 0.006 * S]], 8);
  const jackCollar = makeMesh('receiver_phones_jack', jackCollarGeo, matChrome);
  jackCollar.rotation.x = Math.PI * 0.5;
  jackCollar.position.set(-L.bodyW * 0.355, L.knobRowY - 0.008 * S, L.faceFrontZ - 0.001 * S);
  animGroup.add(jackCollar);
  jackCollarGeo.dispose();

  const jackBoreGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.004 * S, 10);
  const jackBore = makeMesh('receiver_phones_bore', jackBoreGeo, matRubber, false);
  jackBore.rotation.x = Math.PI * 0.5;
  jackBore.position.set(-L.bodyW * 0.355, L.knobRowY - 0.008 * S, L.faceFrontZ + 0.0045 * S);
  animGroup.add(jackBore);
  jackBoreGeo.dispose();

  // 4 Secondary Tone / Balance / Selector Knobs
  const smallKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.08, 0],
    [L.rKnob * 1.08, 0.005 * S],
    [L.rKnob * 0.96, 0.008 * S],
    [L.rKnob * 0.92, 0.022 * S],
    [L.rKnob * 0.78, 0.025 * S],
    [0, 0.025 * S]
  ], 16));
  const notchGeo = makeRoundedBox(0.003 * S, 0.011 * S, 0.004 * S, 0.0008 * S, 1);
  const knobNames = ['bass', 'treble', 'balance', 'selector'];
  const knobXs = [-0.24, -0.145, -0.05, 0.045];
  for (let i = 0; i < knobNames.length; i++) {
    const kx = knobXs[i] * L.bodyW;
    const knob = markNamedPart(makeMesh(`knob_${knobNames[i]}`, smallKnobGeo, matFace));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.knobRowY, L.faceFrontZ - 0.002 * S);
    animGroup.add(knob);

    const notch = makeMesh(`knob_${knobNames[i]}_notch`, notchGeo, matChassis, false);
    notch.position.set(kx, L.knobRowY + L.rKnob * 0.34, L.faceFrontZ + 0.0235 * S);
    animGroup.add(notch);
  }
  smallKnobGeo.dispose();

  // 3 Tactile Push-Button Switches above/between tone & volume controls
  const pushBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.5));
  for (const [bIdx, bxFrac] of [[1, -0.355], [2, 0.14], [3, 0.19]]) {
    const btn = makeMesh(`receiver_push_btn_${bIdx}`, pushBtnGeo, matChrome);
    btn.position.set(bxFrac * L.bodyW, L.knobRowY + 0.018 * S, L.faceFrontZ + 0.005 * S);
    animGroup.add(btn);
  }
  pushBtnGeo.dispose();

  // Articulated Hero Volume Knob
  const volPivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', animGroup, [
    L.bodyW * 0.27, L.knobRowY, L.faceFrontZ - 0.002 * S
  ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const volOffset = makeOffsetGroup(volPivot, 'volume_knob_offset', { rot: [0, 0, nightMode ? -0.55 : 0.25] });
  const bigKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBigKnob * 1.08, 0],
    [L.rBigKnob * 1.08, 0.006 * S],
    [L.rBigKnob * 0.96, 0.010 * S],
    [L.rBigKnob * 0.94, 0.028 * S],
    [L.rBigKnob * 0.80, 0.032 * S],
    [0, 0.032 * S]
  ], 20));
  const volMesh = markNamedPart(makeMesh('knob_volume', bigKnobGeo, matFace));
  volMesh.rotation.x = Math.PI * 0.5;
  volOffset.add(volMesh);
  const volNotch = makeMesh('knob_volume_notch', notchGeo, matChassis, false);
  volNotch.position.set(0, L.rBigKnob * 0.46, 0.0325 * S);
  volOffset.add(volNotch);
  bigKnobGeo.dispose();

  // Articulated Oversized Gyro-Tuning Flywheel Knob
  const tunePivot = markNamedPart(mountPivotAtLocal('tuning_knob_pivot', animGroup, [
    L.bodyW * 0.405, L.knobRowY + 0.004 * S, L.faceFrontZ - 0.002 * S
  ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const tuneOffset = makeOffsetGroup(tunePivot, 'tuning_knob_offset', { rot: [0, 0, nightMode ? 0.85 : -0.4] });
  const tuneKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTuningKnob * 1.06, 0],
    [L.rTuningKnob * 1.06, 0.007 * S],
    [L.rTuningKnob * 0.98, 0.012 * S],
    [L.rTuningKnob * 0.95, 0.032 * S],
    [L.rTuningKnob * 0.82, 0.036 * S],
    [0, 0.036 * S]
  ], 24));
  const tuneMesh = markNamedPart(makeMesh('knob_tuning_flywheel', tuneKnobGeo, matChrome));
  tuneMesh.rotation.x = Math.PI * 0.5;
  tuneOffset.add(tuneMesh);
  const tuneNotch = makeMesh('knob_tuning_notch', notchGeo, matChassis, false);
  tuneNotch.position.set(0, L.rTuningKnob * 0.52, 0.0365 * S);
  tuneOffset.add(tuneNotch);
  tuneKnobGeo.dispose();
  notchGeo.dispose();

  // 5. Structure Variant A: Walnut Wood Cabinet Sleeve vs Studio Rack-Mount Ears & Handles
  if (hasWoodCabinet) {
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.cheekThick, L.bodyH + 0.014 * S, L.bodyD + 0.008 * S, 0.007 * S, 2, smooth
    ));
    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`wood_side_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekThick * 0.5 - 0.006 * S), L.footH + L.bodyH * 0.5 + 0.004 * S, -0.004 * S);
      animGroup.add(cheek);

      for (const sz of [-1, 1]) {
        const screw = makeMesh(`wood_cheek_screw_${sideTag}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matBrass);
        screw.position.set(sx * (L.bodyW * 0.5 + L.cheekThick - 0.005 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.34));
        animGroup.add(screw);
      }
    }
    cheekGeo.dispose();
    screwGeo.dispose();

    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW - 0.004 * S, 0.016 * S, 0.064 * S, 0.005 * S, 2, smooth
    ));
    const topFrontWood = makeMesh('wood_top_front_rail', topBridgeGeo, matWood);
    topFrontWood.position.set(0, L.topDeckY + 0.005 * S, L.bodyD * 0.5 - 0.034 * S);
    animGroup.add(topFrontWood);
    const topRearWood = makeMesh('wood_top_rear_rail', topBridgeGeo, matWood);
    topRearWood.position.set(0, L.topDeckY + 0.005 * S, -L.bodyD * 0.5 + 0.034 * S);
    animGroup.add(topRearWood);
    topBridgeGeo.dispose();
  } else {
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, -L.bodyH * 0.48],
      [0.022 * S, -L.bodyH * 0.48],
      [0.022 * S, L.bodyH * 0.48],
      [-0.022 * S, L.bodyH * 0.48]
    ], 0.010 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const earX = sx * (L.bodyW * 0.5 + 0.018 * S);
      const ear = markNamedPart(makeMesh(`rack_mount_ear_${sideTag}`, earGeo, matFace));
      ear.position.set(earX, L.footH + L.bodyH * 0.5, L.faceFrontZ - 0.008 * S);
      animGroup.add(ear);

      const handlePts = [
        [earX, L.footH + L.bodyH * 0.78, L.faceFrontZ - 0.004 * S],
        [earX, L.footH + L.bodyH * 0.78, L.faceFrontZ + 0.034 * S],
        [earX, L.footH + L.bodyH * 0.22, L.faceFrontZ + 0.034 * S],
        [earX, L.footH + L.bodyH * 0.22, L.faceFrontZ - 0.004 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 18, 10, { capEnds: true });
      const handle = markNamedPart(makeMesh(`rack_handle_${sideTag}`, handleGeo, matChrome));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    earGeo.dispose();
  }

  // 6. Top Ventilation Grille Louvers (Top-Down Polish)
  const ventFrameGeo = makeRoundedBox(L.bodyW * 0.78, 0.006 * S, L.bodyD * 0.52, 0.002 * S, 1);
  const ventFrame = makeMesh('top_vent_frame', ventFrameGeo, matRubber);
  ventFrame.position.set(0, L.topDeckY + 0.002 * S, 0);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.72, 0.005 * S, 0.010 * S, 0.0015 * S, 1);
  for (let i = 0; i < 6; i++) {
    const lz = (-0.20 + i * 0.08) * L.bodyD;
    const louver = makeMesh(`top_vent_louver_${i + 1}`, louverGeo, matChassis);
    louver.position.set(0, L.topDeckY + 0.0065 * S, lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 7. Rear Panel Polish: Finned Heatsink, Spec Decal, RCA Jacks, Speaker Posts & Power Grommet
  const hsBaseGeo = makeRoundedBox(L.bodyW * 0.30, L.bodyH * 0.66, 0.014 * S, 0.003 * S, 1);
  const hsBase = markNamedPart(makeMesh('rear_heatsink_base', hsBaseGeo, matChassis));
  hsBase.position.set(-L.bodyW * 0.28, L.footH + L.bodyH * 0.50, L.backFaceZ - 0.005 * S);
  animGroup.add(hsBase);
  hsBaseGeo.dispose();

  const hsFinGeo = makeRoundedBox(0.006 * S, L.bodyH * 0.62, 0.024 * S, 0.0015 * S, 1);
  for (let f = 0; f < 7; f++) {
    const fx = -L.bodyW * 0.40 + f * (L.bodyW * 0.04);
    const fin = makeMesh(`rear_heatsink_fin_${f + 1}`, hsFinGeo, matChassis);
    fin.position.set(fx, L.footH + L.bodyH * 0.50, L.backFaceZ - 0.016 * S);
    animGroup.add(fin);
  }
  hsFinGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', chassisMesh, matRearDecal, [L.bodyW * 0.42, L.bodyH * 0.26], {
    face: '-z',
    offsetUV: [L.bodyW * 0.16, L.bodyH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6 RCA Input Jacks (2 rows x 3 columns)
  const rcaGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.006 * S, 0.014 * S], [0.004 * S, 0.015 * S], [0, 0.015 * S]], 10);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const rca = makeMesh(`rear_rca_${row}_${col}`, rcaGeo, row === 0 ? matBrass : matRedCap);
      rca.rotation.x = -Math.PI * 0.5;
      rca.position.set(
        (-0.04 + col * 0.042) * L.bodyW,
        L.footH + L.bodyH * (0.42 - row * 0.16),
        L.backFaceZ + 0.002 * S
      );
      animGroup.add(rca);
    }
  }
  rcaGeo.dispose();

  // 4 Speaker Binding Posts (Red / Black pairs)
  const postGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.008 * S, 0.016 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 10);
  for (let p = 0; p < 4; p++) {
    const post = makeMesh(`rear_speaker_post_${p + 1}`, postGeo, p % 2 === 0 ? matRedCap : matRubber);
    post.rotation.x = -Math.PI * 0.5;
    post.position.set((0.18 + p * 0.055) * L.bodyW, L.footH + L.bodyH * 0.34, L.backFaceZ + 0.002 * S);
    animGroup.add(post);
  }
  postGeo.dispose();

  // AC Power Strain-Relief Grommet
  const grommetGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.022 * S], [0, 0.022 * S]], 10);
  const grommet = makeMesh('rear_ac_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.bodyW * 0.42, L.footH + L.bodyH * 0.26, L.backFaceZ + 0.002 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 8. Structure Variant B: Rear AM Ferrite Bar + Twin Chrome FM Dipole Antennas
  if (hasRearAntenna) {
    const amBarGeo = makeRoundedBox(0.11 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.3);
    const amBar = markNamedPart(makeMesh('rear_am_ferrite_bar', amBarGeo, matRubber));
    amBar.position.set(-L.bodyW * 0.02, L.footH + L.bodyH * 0.74, L.backFaceZ - 0.032 * S);
    animGroup.add(amBar);
    amBarGeo.dispose();

    makeStrutBetween('rear_am_bracket_l', [-L.bodyW * 0.06, L.footH + L.bodyH * 0.74, L.backFaceZ + 0.006 * S], [-L.bodyW * 0.06, L.footH + L.bodyH * 0.74, L.backFaceZ - 0.032 * S], 0.0045 * S, matChassis, { parent: animGroup });
    makeStrutBetween('rear_am_bracket_r', [L.bodyW * 0.02, L.footH + L.bodyH * 0.74, L.backFaceZ + 0.006 * S], [L.bodyW * 0.02, L.footH + L.bodyH * 0.74, L.backFaceZ - 0.032 * S], 0.0045 * S, matChassis, { parent: animGroup });

    const antBaseGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.022 * S, 0.004 * S, 1);
    const antBase = makeMesh('rear_fm_antenna_base', antBaseGeo, matRubber);
    antBase.position.set(L.bodyW * 0.36, L.footH + L.bodyH * 0.72, L.backFaceZ - 0.008 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const tipBallGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [idx, dx] of [[1, -0.095], [2, 0.095]]) {
      const p0 = [L.bodyW * 0.36 + (idx === 1 ? -0.010 : 0.010) * S, L.footH + L.bodyH * 0.76, L.backFaceZ - 0.010 * S];
      const p1 = [L.bodyW * 0.36 + dx * S, L.topDeckY + 0.24 * S, L.backFaceZ - 0.055 * S];
      const whipGeo = makeTaperedTube([p0, p1], [0.0042 * S, 0.0020 * S], 8, 8, { capEnds: true });
      const whip = markNamedPart(makeMesh(`rear_fm_whip_${idx}`, whipGeo, matChrome));
      animGroup.add(whip);
      whipGeo.dispose();

      const tipBall = makeMesh(`rear_fm_tip_${idx}`, tipBallGeo, matChrome);
      tipBall.position.set(p1[0], p1[1], p1[2]);
      animGroup.add(tipBall);
    }
    tipBallGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topDeckY + (hasWoodCabinet ? 0.013 * S : 0.008 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('rear_input_l', animGroup, [0, L.footH + L.bodyH * 0.34, L.backFaceZ - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('rear_input_r', animGroup, [L.bodyW * 0.26, L.footH + L.bodyH * 0.34, L.backFaceZ - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_receiver_body',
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