// Asset: portable_crt_television | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky 1970s/80s portable CRT TV with recessed curved glass tube, SMPTE screen decal,
// right-side rotary tuner & power lever, top folding carry handle, tapered rear CRT neck, and rabbit-ear antennas.

export const meta = {
  id: 'portable_crt_television',
  name: 'Portable CRT Television',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_controls', 'emissive_screen', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'television', 'tv', 'vintage', 'electronics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center for placing small retro props, figurines, or remote controls',
    slot_1: 'Rear AV/coax terminal port facing -Z for cable or adapter attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tangerine_70s',
      options: ['tangerine_70s', 'cream_studio', 'charcoal_monitor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tvWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasRabbitEars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    antennaSpread: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Tangerine 70s Portable',
      values: { colorway: 'tangerine_70s', accentColor: '', tvWidth: 0.54, hasRabbitEars: true, antennaSpread: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Monitor',
      values: { colorway: 'cream_studio', accentColor: '', tvWidth: 0.44, hasRabbitEars: false, antennaSpread: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Broadcast Portable',
      values: { colorway: 'charcoal_monitor', accentColor: '', tvWidth: 0.68, hasRabbitEars: true, antennaSpread: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast',
      values: { colorway: 'charcoal_monitor', accentColor: '#00E5FF', tvWidth: 0.56, hasRabbitEars: true, antennaSpread: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cream Desk CRT (No Ears)',
      values: { colorway: 'cream_studio', accentColor: '#FF9E2C', tvWidth: 0.62, hasRabbitEars: false, antennaSpread: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_vhs_cassette_deck',
    'chunky_tv_remote_control',
    'vintage_boombox_stereo',
    'retro_cassette_tape_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tangerine_70s', 'cream_studio', 'charcoal_monitor'], 'tangerine_70s');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tvWidth = clamp(options.tvWidth, 0.44, 0.68, 0.54);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const antennaSpread = clamp(options.antennaSpread, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tvWidth, hasRabbitEars, antennaSpread, nightMode, scale: scaleVal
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
    tangerine_70s:    { body: '#D95428', bezel: '#2B3038', trim: '#E8DFCF', chrome: '#C5CFD8', rubber: '#26292E', led: '#FF3B30', screenTint: '#E8F7FF' },
    cream_studio:     { body: '#E5DCC8', bezel: '#3A3E45', trim: '#5B4636', chrome: '#C2CCD6', rubber: '#2C2F35', led: '#FF9E2C', screenTint: '#FFF8EB' },
    charcoal_monitor: { body: '#3B424C', bezel: '#1F242B', trim: '#7A8594', chrome: '#B8C4D0', rubber: '#1C1F24', led: '#00E5FF', screenTint: '#E6F9FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tangerine_70s;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = tvWidth * S;
  const cabH = 0.41 * S;
  const cabD = 0.28 * S;
  const footH = 0.032 * S;
  const rFoot = 0.032 * S;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const frontZ = cabD * 0.5;
  const backZ = -cabD * 0.5;

  const neckW = cabW * 0.62;
  const neckH = cabH * 0.66;
  const neckD = 0.16 * S;
  const neckCenterZ = backZ - neckD * 0.5 + 0.018 * S;
  const neckBackZ = backZ - neckD + 0.018 * S;

  const ctrlW = Math.max(0.115 * S, cabW * 0.24);
  const bezelPad = 0.024 * S;
  const screenBayW = cabW - ctrlW - bezelPad * 2.2;
  const screenBayH = cabH - bezelPad * 2.4;
  const screenCenterX = -cabW * 0.5 + bezelPad + screenBayW * 0.5;
  const screenCenterY = cabCenterY + 0.008 * S;
  const ctrlCenterX = cabW * 0.5 - bezelPad * 0.85 - ctrlW * 0.5;
  const recessD = 0.044 * S;

  const rVhfDial = Math.min(ctrlW * 0.34, 0.036 * S);
  const rUhfDial = rVhfDial * 0.78;
  const handleSpanX = cabW * 0.64;
  const handleH = 0.088 * S;
  const handleZ = 0.012 * S;
  const antTurretZ = backZ + 0.068 * S;
  const antTurretY = cabTopY;
  const antLen = 0.36 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, rFoot, cabCenterY, cabTopY, frontZ, backZ,
    neckW, neckH, neckD, neckCenterZ, neckBackZ,
    ctrlW, bezelPad, screenBayW, screenBayH, screenCenterX, screenCenterY, ctrlCenterX, recessD,
    rVhfDial, rUhfDial, handleSpanX, handleH, handleZ, antTurretZ, antTurretY, antLen
  });

  const bodySmooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.35);

  const matBody = makeMat('mat_tv_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin',
    clearcoat: 0.22, clearcoatRoughness: 0.28, weathering: 'subtle'
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.72, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_tv_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08
  });
  const matRubber = makeMat('mat_tv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#9ED8F0', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const bars = ['#E6E6E6', '#F2D027', '#2CD8D5', '#34C759', '#D63AF9', '#E03E36', '#2B5CE6'];
    const barW = w / bars.length;
    const topH = Math.round(h * 0.72);
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(Math.floor(i * barW), 0, Math.ceil(barW) + 1, topH);
    }
    const subBars = ['#2B5CE6', '#181B20', '#D63AF9', '#181B20', '#2CD8D5', '#181B20', '#E6E6E6'];
    const midH = Math.round(h * 0.10);
    for (let i = 0; i < subBars.length; i++) {
      ctx2d.fillStyle = subBars[i];
      ctx2d.fillRect(Math.floor(i * barW), topH, Math.ceil(barW) + 1, midH);
    }
    const botY = topH + midH;
    const botH = h - botY;
    ctx2d.fillStyle = '#122238';
    ctx2d.fillRect(0, botY, w * 0.22, botH);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.fillRect(w * 0.22, botY, w * 0.22, botH);
    ctx2d.fillStyle = '#2A1845';
    ctx2d.fillRect(w * 0.44, botY, w * 0.22, botH);
    ctx2d.fillStyle = '#14171C';
    ctx2d.fillRect(w * 0.66, botY, w * 0.34, botH);

    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.22)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }

    const vig = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.62);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(8,12,18,0.58)');
    ctx2d.fillStyle = vig;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(12, 24, 18, 0.72)';
    ctx2d.fillRect(w - 134, 20, 110, 38);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillStyle = '#5BFF7A';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH 03', w - 79, 40, 96);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: pal.screenTint, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.screenTint, nightEmissiveIntensity: 0.92
  });

  const matBrandDecal = makeCanvasDecal('mat_tv_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-900 TRINI', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  const matSpecDecal = makeCanvasDecal('mat_tv_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA5B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPENPOLY CORP.', 18, 34, w - 36);
    ctx2d.font = '16px monospace';
    ctx2d.fillStyle = '#B8C2CC';
    ctx2d.fillText('MODEL: OP-900 PORTABLE', 18, 64, w - 36);
    ctx2d.fillText('POWER: 120V AC / 12V DC', 18, 90, w - 36);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE CRT', 18, 118, w - 36);
  }, { width: 256, height: 144, roughness: 0.42, metalness: 0.18 });

  const matDialDecal = makeCanvasDecal('mat_tv_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#242930';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['2', '4', '6', '8', '10', '12'];
    for (let i = 0; i < labels.length; i++) {
      const ang = (i / labels.length) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.fillText(labels[i], cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72, 26);
    }
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.25, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tangerine_70s;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tv_body) matByName.mat_tv_body.color.set(p.body);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_trim) matByName.mat_tv_trim.color.set(p.trim);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.chrome);
    if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.rubber);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.28);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.45);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, p.screenTint, 0.22);
      setNightEmissive(matByName.mat_tv_screen_decal, p.screenTint, 0.92);
    }
  });

  // 1. Primary Cabinet Shell & Tapered Rear CRT Neck
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.034 * S, {
    segments: 2, smoothness: bodySmooth, taper: 0.96, taperAnchor: 'bottom'
  });
  const cabMesh = markNamedPart(makeMesh('tv_cabinet_shell', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const frontFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.022 * S, L.cabH - 0.022 * S, 0.026 * S, 0.024 * S, 2, 2.4));
  const frontFrame = markNamedPart(makeMesh('tv_front_faceplate', frontFrameGeo, matBezel));
  frontFrame.position.set(0, L.cabCenterY, L.frontZ - 0.004 * S);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.screenBayW, L.screenBayH, L.recessD, 0.024 * S, L.recessD * 0.72, 0.012 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('tv_screen_bezel', screenBezelGeo, matBezel));
  screenBezel.position.set(L.screenCenterX, L.screenCenterY, L.frontZ + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const innerScreenW = L.screenBayW - 0.056 * S;
  const innerScreenH = L.screenBayH - 0.056 * S;
  const screenBackGeo = makeRoundedBox(innerScreenW, innerScreenH, 0.012 * S, 0.004 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('tv_crt_phosphor_back', screenBackGeo, matRubber));
  screenBack.position.set(L.screenCenterX, L.screenCenterY, L.frontZ - 0.004 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('tv_crt_screen_image', screenBack, matScreenDecal, [innerScreenW * 0.96, innerScreenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const crtGlassGeo = makeCurvedPatch(innerScreenW * 1.01, innerScreenH * 1.01, 0.006 * S, 0.42 / S, 0.36 / S, { segX: 12, segY: 10, oval: 0.14 });
  const crtGlass = markNamedPart(makeMesh('tv_crt_glass_tube', crtGlassGeo, matGlass, false));
  crtGlass.position.set(L.screenCenterX, L.screenCenterY, L.frontZ + 0.018 * S);
  animGroup.add(crtGlass);
  crtGlassGeo.dispose();

  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const topTrim = makeMesh('tv_front_trim_top', trimStripGeo, matChrome);
  topTrim.position.set(0, L.cabTopY - 0.016 * S, L.frontZ + 0.010 * S);
  animGroup.add(topTrim);
  const botTrim = makeMesh('tv_front_trim_bot', trimStripGeo, matChrome);
  botTrim.position.set(0, L.footH + 0.016 * S, L.frontZ + 0.010 * S);
  animGroup.add(botTrim);
  trimStripGeo.dispose();

  mountSurfaceDecal('tv_brand_badge', frontFrame, matBrandDecal, [0.115 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [L.screenCenterX, -L.cabH * 0.445],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Right-Side Control Strip: Dials, Power Lever, Pilot LED & Speaker Grille
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.screenBayH, 0.016 * S, 0.008 * S, 1, 2.4));
  const ctrlPlate = markNamedPart(makeMesh('tv_control_plate', ctrlPlateGeo, matTrim));
  ctrlPlate.position.set(L.ctrlCenterX, L.screenCenterY, L.frontZ + 0.010 * S);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rVhfDial * 1.18, 0], [L.rVhfDial * 1.16, 0.008 * S],
    [L.rVhfDial * 0.96, 0.011 * S], [0, 0.011 * S]
  ], 18);
  const vhfY = L.screenCenterY + L.screenBayH * 0.31;
  const vhfBezel = makeMesh('tv_vhf_dial_bezel', dialBezelGeo, matBezel);
  vhfBezel.rotation.x = Math.PI * 0.5;
  vhfBezel.position.set(L.ctrlCenterX, vhfY, L.frontZ + 0.016 * S);
  animGroup.add(vhfBezel);
  dialBezelGeo.dispose();

  mountSurfaceDecal('tv_vhf_dial_scale', vhfBezel, matDialDecal, [L.rVhfDial * 2.0, L.rVhfDial * 2.0], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const tunerDialPivot = markNamedPart(mountPivotAtLocal('tuner_dial_pivot', animGroup, [L.ctrlCenterX, vhfY, L.frontZ + 0.024 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const tunerOffset = makeOffsetGroup(tunerDialPivot, 'tuner_dial_offset', { rot: [0, 0, -antennaSpread * 1.1] });

  const cogPts = makeCogPoints(14, L.rVhfDial * 0.88, L.rVhfDial * 0.78, 0.48);
  const vhfKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const vhfKnob = markNamedPart(makeMesh('tv_vhf_tuner_knob', vhfKnobGeo, matChrome));
  vhfKnob.position.set(0, 0, 0.011 * S);
  tunerOffset.add(vhfKnob);
  vhfKnobGeo.dispose();

  const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.rVhfDial * 1.38, 0.016 * S, 0.003 * S, 1, 2.4));
  const dialBar = makeMesh('tv_vhf_dial_bar', dialBarGeo, matBezel);
  dialBar.position.set(0, 0, 0.022 * S);
  tunerOffset.add(dialBar);
  dialBarGeo.dispose();

  const uhfY = vhfY - L.rVhfDial * 2.35;
  const uhfGeo = makeLatheProfile([
    [0, 0], [L.rUhfDial, 0], [L.rUhfDial * 0.94, 0.020 * S],
    [L.rUhfDial * 0.72, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const uhfKnob = markNamedPart(makeMesh('tv_uhf_tuner_knob', uhfGeo, matChrome));
  uhfKnob.rotation.x = Math.PI * 0.5;
  uhfKnob.position.set(L.ctrlCenterX, uhfY, L.frontZ + 0.016 * S);
  animGroup.add(uhfKnob);
  uhfGeo.dispose();

  // Power Toggle Switch (lever_pivot - mandatory hinge_mechanism baseline) & Pilot LED
  const switchRowY = uhfY - L.rUhfDial * 2.1;
  const switchHousingGeo = makeRecessedPanel(0.036 * S, 0.044 * S, 0.014 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const switchHousing = makeMesh('tv_power_switch_housing', switchHousingGeo, matBezel);
  switchHousing.position.set(L.ctrlCenterX - L.ctrlW * 0.18, switchRowY, L.frontZ + 0.018 * S);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlCenterX - L.ctrlW * 0.18, switchRowY, L.frontZ + 0.022 * S], {
    role: 'power_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1 : 0.4
  }));
  const leverAngle = nightMode ? -0.45 : 0.35;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [leverAngle, 0, 0] });
  const leverShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  const leverShaft = markNamedPart(makeMesh('tv_power_lever', leverShaftGeo, matChrome));
  leverShaft.position.set(0, 0, 0.012 * S);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const rLed = 0.011 * S;
  const ledBezelGeo = makeLatheProfile([[0, 0], [rLed * 1.4, 0], [rLed * 1.3, 0.008 * S], [0, 0.008 * S]], 12);
  const ledBezel = makeMesh('tv_power_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.ctrlCenterX + L.ctrlW * 0.22, switchRowY, L.frontZ + 0.016 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(rLed, 12, 8);
  const ledLens = markNamedPart(makeMesh('tv_power_pilot_led', ledLensGeo, matLed, false));
  ledLens.position.set(L.ctrlCenterX + L.ctrlW * 0.22, switchRowY, L.frontZ + 0.024 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Bottom-Right Speaker Grille
  const spkW = L.ctrlW * 0.78;
  const spkH = L.screenBayH * 0.28;
  const spkY = L.screenCenterY - L.screenBayH * 0.31;
  const spkBackGeo = makeRoundedBox(spkW, spkH, 0.008 * S, 0.003 * S, 1, 2.4);
  const spkBack = markNamedPart(makeMesh('tv_speaker_backing', spkBackGeo, matRubber));
  spkBack.position.set(L.ctrlCenterX, spkY, L.frontZ + 0.018 * S);
  animGroup.add(spkBack);
  spkBackGeo.dispose();

  const slatCount = 5;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(spkW * 0.94, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < slatCount; i++) {
    const sy = spkY - spkH * 0.36 + (i / (slatCount - 1)) * (spkH * 0.72);
    const slat = makeMesh(`tv_speaker_slat_${i + 1}`, slatGeo, matBezel);
    slat.position.set(L.ctrlCenterX, sy, L.frontZ + 0.024 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 3. Tapered Rear CRT Neck Cowling, Louvers, Spec Plate & I/O Terminals (Back-3/4 Polish)
  const neckGeo = makeRoundedBox(L.neckW, L.neckH, L.neckD, 0.028 * S, {
    segments: 2, smoothness: bodySmooth, taper: 0.86, taperAnchor: 'bottom'
  });
  const neckMesh = markNamedPart(makeMesh('tv_rear_crt_neck', neckGeo, matBezel));
  neckMesh.position.set(0, L.cabCenterY + 0.006 * S, L.neckCenterZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const neckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 0.76, L.neckH * 0.76, 0.024 * S, 0.014 * S, 1, 2.5));
  const neckCap = markNamedPart(makeMesh('tv_rear_anode_cap', neckCapGeo, matRubber));
  neckCap.position.set(0, L.cabCenterY + 0.006 * S, L.neckBackZ - 0.004 * S);
  animGroup.add(neckCap);
  neckCapGeo.dispose();

  mountSurfaceDecal('tv_rear_spec_plate', neckCap, matSpecDecal, [L.neckW * 0.62, L.neckH * 0.36], {
    face: '-z',
    offsetUV: [0, L.neckH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Coax & RCA Jacks + Cooling Vents
  const rJack = 0.012 * S;
  const jackGeo = makeLatheProfile([[0, 0], [rJack, 0], [rJack, 0.016 * S], [rJack * 0.65, 0.018 * S], [0, 0.018 * S]], 10);
  const jackOffsets = [-0.055 * S, 0, 0.055 * S];
  for (const [idx, jx] of jackOffsets.entries()) {
    const jack = makeMesh(`tv_rear_terminal_${idx + 1}`, jackGeo, matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.cabCenterY - L.neckH * 0.22, L.neckBackZ - 0.012 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const sideVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.009 * S, L.cabD * 0.56, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (let vi = 0; vi < 4; vi++) {
      const vent = makeMesh(`tv_side_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, sideVentGeo, matBezel);
      vent.position.set(sx * (L.cabW * 0.5 + 0.002 * S), L.cabCenterY + 0.07 * S - vi * 0.026 * S, -0.012 * S);
      animGroup.add(vent);
    }
  }
  sideVentGeo.dispose();

  const topVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.54, 0.008 * S, 0.011 * S, 0.003 * S, 1, 2.4));
  for (let ti = 0; ti < 3; ti++) {
    const tVent = makeMesh(`tv_top_vent_${ti + 1}`, topVentGeo, matBezel);
    tVent.position.set(0, L.cabTopY + 0.002 * S, L.frontZ - 0.055 * S - ti * 0.026 * S);
    animGroup.add(tVent);
  }
  topVentGeo.dispose();

  // 4. Four Chunky Rubber Feet (Planted Flat at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH], [0, L.footH]
  ], 14);
  const footXOff = L.cabW * 0.5 - 0.072 * S;
  const footZOff = L.cabD * 0.5 - 0.052 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tv_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * footXOff, 0, sz * footZOff);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 5. Folding Top Carry Handle (handle_pivot)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.040 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`tv_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matChrome);
    lug.position.set(sx * L.handleSpanX * 0.5, L.cabTopY + 0.006 * S, L.handleZ);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.cabTopY + 0.012 * S, L.handleZ], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: antennaSpread
  }));
  const handleTiltX = -(1.0 - antennaSpread) * 1.15;
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_fold_offset', { rot: [handleTiltX, 0, 0] });

  const hHalfX = L.handleSpanX * 0.5;
  const handlePts = [
    [-hHalfX, 0, 0],
    [-hHalfX, L.handleH * 0.82, 0],
    [-hHalfX * 0.84, L.handleH, 0],
    [hHalfX * 0.84, L.handleH, 0],
    [hHalfX, L.handleH * 0.82, 0],
    [hHalfX, 0, 0]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, 0.011 * S, 24, 10, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1] });
  const handleBar = markNamedPart(makeMesh('tv_carry_handle_bar', handleBarGeo, matChrome));
  handleOffset.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = makeRoundedBox(L.handleSpanX * 0.48, 0.026 * S, 0.028 * S, 0.009 * S, 1, 2.4);
  const handleGrip = markNamedPart(makeMesh('tv_carry_handle_grip', gripGeo, matRubber));
  handleGrip.position.set(0, L.handleH, 0);
  handleOffset.add(handleGrip);
  gripGeo.dispose();

  // 6. Optional Rabbit-Ear Telescoping Dipoles + UHF Loop (hasRabbitEars structure knob)
  if (hasRabbitEars) {
    const rTurret = 0.044 * S;
    const turretGeo = makeLatheProfile([
      [0, -0.008 * S], [rTurret, -0.008 * S], [rTurret * 0.94, 0.014 * S],
      [rTurret * 0.72, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const antTurret = markNamedPart(makeMesh('tv_antenna_turret', turretGeo, matBezel));
    antTurret.position.set(0, L.antTurretY, L.antTurretZ);
    animGroup.add(antTurret);
    turretGeo.dispose();

    const rLoop = 0.046 * S;
    const uhfLoop = markNamedPart(makeMesh('tv_uhf_loop', new THREE.TorusGeometry(rLoop, 0.006 * S, 8, 18), matChrome));
    uhfLoop.position.set(0, L.antTurretY + 0.024 * S + rLoop + 0.012 * S, L.antTurretZ - 0.012 * S);
    animGroup.add(uhfLoop);

    makeStrutBetween('tv_uhf_loop_stem', [0, L.antTurretY + 0.018 * S, L.antTurretZ - 0.012 * S], [0, L.antTurretY + 0.024 * S + 0.018 * S, L.antTurretZ - 0.012 * S], 0.006 * S, matChrome, { embed: 0.008 * S, parent: animGroup });

    const rodGeo = makeLatheProfile([
      [0, 0], [0.0085 * S, 0], [0.0085 * S, L.antLen * 0.36],
      [0.0062 * S, L.antLen * 0.38], [0.0062 * S, L.antLen * 0.72],
      [0.0042 * S, L.antLen * 0.74], [0.0042 * S, L.antLen],
      [0, L.antLen]
    ], 10);
    const tipBallGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const spreadRad = 0.18 + antennaSpread * 0.62;

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [sx * 0.022 * S, L.antTurretY + 0.020 * S, L.antTurretZ], {
        role: 'antenna_dipole',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: sx > 0 ? [-65, 5] : [-5, 65] }
      }));
      const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.14, 0, -sx * spreadRad] });

      const rod = markNamedPart(makeMesh(`tv_antenna_rod_${side}`, rodGeo, matChrome));
      antOffset.add(rod);

      const tipBall = makeMesh(`tv_antenna_tip_${side}`, tipBallGeo, matBody);
      tipBall.position.set(0, L.antLen, 0);
      antOffset.add(tipBall);
    }
    rodGeo.dispose();
    tipBallGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cabTopY, L.frontZ - 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.cabCenterY - L.neckH * 0.22, L.neckBackZ - 0.026 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addCollider({
    name: 'col_tv_cabinet',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabCenterY, 0],
    halfExtents: [L.cabW * 0.5, L.cabH * 0.5 + L.footH * 0.5, L.cabD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_tv_rear_neck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabCenterY + 0.006 * S, L.neckCenterZ],
    halfExtents: [L.neckW * 0.5, L.neckH * 0.5, L.neckD * 0.5],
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