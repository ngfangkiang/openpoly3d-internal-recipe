// Asset: crt_television_portable | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Portable 1970s/80s CRT television with curved phosphor screen, rotary VHF/UHF dials,
// hinged carry handle, power toggle lever, optional rabbit-ear antennas, and outdoor sun hood.

export const meta = {
  id: 'crt_television_portable',
  name: 'Portable CRT Television',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'retro_display', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'television', 'tv', 'portable', 'vintage', 'electronics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the TV cabinet for stacking small props, tapes, or antennas',
    slot_1: 'Rear coaxial and composite input terminal bay for video cables or dongles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tangerine_70s',
      options: ['tangerine_70s', 'cream_studio', 'mint_spaceage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tvWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.62,
      step: 0.02
    },
    hasRabbitEars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSunHood: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      values: { colorway: 'tangerine_70s', accentColor: '', tvWidth: 0.52, hasRabbitEars: true, hasSunHood: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Monitor',
      values: { colorway: 'cream_studio', accentColor: '', tvWidth: 0.44, hasRabbitEars: false, hasSunHood: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deluxe Field Television',
      values: { colorway: 'mint_spaceage', accentColor: '', tvWidth: 0.62, hasRabbitEars: true, hasSunHood: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast',
      values: { colorway: 'tangerine_70s', accentColor: '#00E5FF', tvWidth: 0.54, hasRabbitEars: true, hasSunHood: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Outdoor Sun-Hood Set',
      values: { colorway: 'cream_studio', accentColor: '#FF9E2C', tvWidth: 0.50, hasRabbitEars: false, hasSunHood: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vhs_cassette_tape',
    'retro_boombox_stereo',
    'vintage_rotary_telephone',
    'crt_tv_rolling_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeLoftSurface, makeCurvedPatch,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tangerine_70s', 'cream_studio', 'mint_spaceage'], 'tangerine_70s');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tvWidth = clamp(options.tvWidth, 0.44, 0.62, 0.52);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const hasSunHood = options.hasSunHood !== undefined ? Boolean(options.hasSunHood) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tvWidth, hasRabbitEars, hasSunHood, nightMode, scale: scaleVal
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
    tangerine_70s: { shell: '#DF5A2B', bezel: '#EFE5D1', dark: '#2E333B', chrome: '#C6D0DA', glass: '#1B2A32', glow: '#00E5FF', led: '#FF3B6B' },
    cream_studio:  { shell: '#E4DBC6', bezel: '#434B56', dark: '#2A2E35', chrome: '#BDC7D2', glass: '#1C252E', glow: '#FF9E2C', led: '#3FB950' },
    mint_spaceage: { shell: '#4CA293', bezel: '#F3EDE0', dark: '#2B323A', chrome: '#CBD5DF', glass: '#162629', glow: '#3FB950', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tangerine_70s;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = tvWidth * S;
  const baseH = 0.38 * S;
  const frontD = 0.22 * S;
  const rearD = 0.19 * S;
  const footH = 0.026 * S;
  const bodyCenterY = footH + baseH * 0.5;
  const bodyTopY = footH + baseH;
  const frontCenterZ = 0.06 * S;
  const zFront = frontCenterZ + frontD * 0.5;
  const zMid = frontCenterZ - frontD * 0.5;
  const zRear = zMid - rearD;
  const screenBayW = baseW * 0.60;
  const screenBayH = baseH * 0.78;
  const screenBayX = -baseW * 0.15;
  const screenBayY = bodyCenterY + 0.010 * S;
  const ctrlW = baseW * 0.26;
  const ctrlH = baseH * 0.78;
  const ctrlX = baseW * 0.315;
  const ctrlY = screenBayY;
  const handleZ = frontCenterZ + 0.015 * S;
  const antennaZ = zMid + 0.032 * S;

  const L = strictLayout({
    S, baseW, baseH, frontD, rearD, footH, bodyCenterY, bodyTopY,
    frontCenterZ, zFront, zMid, zRear,
    screenBayW, screenBayH, screenBayX, screenBayY,
    ctrlW, ctrlH, ctrlX, ctrlY, handleZ, antennaZ,
    hasRabbitEars, hasSunHood,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matShell = makeMat('mat_tv_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04,
    hdrClearcoat: 0.42, hdrClearcoatRoughness: 0.22,
    weathering: 'subtle'
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.46, metalness: 0.03,
    weathering: 'subtle'
  });
  const matDark = makeMat('mat_tv_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false,
    renderOrder: 6
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaYellow = makeMat('mat_rca_yellow', 'cloth_accent', { color: '#E8B931', roughness: 0.42, metalness: 0.04 });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.04 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#EEF2F6', roughness: 0.42, metalness: 0.04 });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const bars = ['#E6E8EC', '#EBD43B', '#2CCED8', '#42C752', '#C942B8', '#D93B3B', '#2E5BD6'];
    const bw = w / bars.length;
    const upperH = Math.round(h * 0.72);
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(Math.floor(i * bw), 0, Math.ceil(bw) + 1, upperH);
    }
    const midY = upperH;
    const midH = Math.round(h * 0.10);
    const subBars = ['#2E5BD6', '#191D24', '#C942B8', '#191D24', '#2CCED8', '#191D24', '#E6E8EC'];
    for (let i = 0; i < subBars.length; i++) {
      ctx2d.fillStyle = subBars[i];
      ctx2d.fillRect(Math.floor(i * bw), midY, Math.ceil(bw) + 1, midH);
    }
    const botY = midY + midH;
    const botH = h - botY;
    ctx2d.fillStyle = '#182436';
    ctx2d.fillRect(0, botY, w * 0.30, botH);
    ctx2d.fillStyle = '#EAECEF';
    ctx2d.fillRect(w * 0.30, botY, w * 0.22, botH);
    ctx2d.fillStyle = '#261C42';
    ctx2d.fillRect(w * 0.52, botY, w * 0.22, botH);
    ctx2d.fillStyle = '#12151B';
    ctx2d.fillRect(w * 0.74, botY, w * 0.26, botH);

    ctx2d.fillStyle = 'rgba(10, 16, 22, 0.22)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }
    ctx2d.fillStyle = 'rgba(20, 26, 34, 0.72)';
    ctx2d.fillRect(w * 0.24, h * 0.42, w * 0.52, h * 0.16);
    ctx2d.strokeStyle = '#E6E8EC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.42, w * 0.52, h * 0.16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH-03 · AV', w * 0.5, h * 0.50, w * 0.46);
  }, {
    width: 512, height: 384,
    roughness: 0.22, metalness: 0.05,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.78 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tangerine_70s;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tv_shell) matByName.mat_tv_shell.color.set(p.shell);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_dark) matByName.mat_tv_dark.color.set(p.dark);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.chrome);
    if (matByName.mat_tv_glass) matByName.mat_tv_glass.color.set(p.glass);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.45);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_tv_screen_decal, gHex, 0.78);
    }
  });

  // 1. Primary Front Cabinet & Tapered CRT Rear Housing
  const frontChassisGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.baseH, L.frontD, 0.026 * S, 2, L.smoothness, 0.96)
  );
  const frontChassis = markNamedPart(makeMesh('tv_chassis_front', frontChassisGeo, matShell));
  frontChassis.position.set(0, L.bodyCenterY, L.frontCenterZ);
  animGroup.add(frontChassis);
  frontChassisGeo.dispose();

  const rearLoftGeo = makeLoftSurface(
    [
      [0, L.bodyCenterY, L.zMid + 0.024 * S],
      [0, L.bodyCenterY + 0.004 * S, L.zMid - L.rearD * 0.52],
      [0, L.bodyCenterY + 0.008 * S, L.zRear]
    ],
    [
      { t: 0.0, profile: 'rect', scaleX: L.baseW * 0.455, scaleY: L.baseH * 0.445 },
      { t: 0.52, profile: 'rect', scaleX: L.baseW * 0.37, scaleY: L.baseH * 0.365 },
      { t: 1.0, profile: 'rect', scaleX: L.baseW * 0.25, scaleY: L.baseH * 0.245 }
    ],
    { tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const rearHousing = markNamedPart(makeMesh('tv_rear_housing', rearLoftGeo, matShell));
  animGroup.add(rearHousing);
  rearLoftGeo.dispose();

  const neckCapW = L.baseW * 0.33;
  const neckCapH = L.baseH * 0.33;
  const neckCapD = 0.056 * S;
  const neckCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(neckCapW, neckCapH, neckCapD, 0.014 * S, 2, 2.4, 0.90)
  );
  const neckCap = markNamedPart(makeMesh('tv_crt_neck_cap', neckCapGeo, matDark));
  neckCap.position.set(0, L.bodyCenterY + 0.008 * S, L.zRear - neckCapD * 0.34);
  animGroup.add(neckCap);
  neckCapGeo.dispose();

  // Mid-chassis dark seam collar framing the front/rear shell join
  const seamBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW + 0.008 * S, L.baseH + 0.008 * S, 0.018 * S, 0.026 * S, 2, L.smoothness, 0.96)
  );
  const seamBand = makeMesh('tv_chassis_seam_trim', seamBandGeo, matDark);
  seamBand.position.set(0, L.bodyCenterY, L.zMid + 0.012 * S);
  animGroup.add(seamBand);
  seamBandGeo.dispose();

  // 2. Four Rubber Isolation Feet (flush at y = 0)
  const rFootTop = 0.028 * S;
  const rFootBot = 0.022 * S;
  const footGeo = makeLatheProfile(
    [
      [0, 0],
      [rFootBot, 0],
      [rFootBot * 1.04, L.footH * 0.35],
      [rFootTop, L.footH],
      [rFootTop, L.footH + 0.010 * S],
      [0, L.footH + 0.010 * S]
    ],
    14
  );
  for (const [fxTag, fx] of [['l', L.baseW * 0.36], ['r', -L.baseW * 0.36]]) {
    for (const [fzTag, fz] of [['f', L.frontCenterZ + L.frontD * 0.28], ['b', L.zMid - L.rearD * 0.22]]) {
      const foot = makeMesh(`tv_foot_${fxTag}_${fzTag}`, footGeo, matDark);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Recessed Front Bezel, Curved CRT Screen & Glass Lens
  const bezelDepth = 0.044 * S;
  const bezelRecess = 0.028 * S;
  const screenBezelGeo = makeRecessedPanel(
    L.screenBayW, L.screenBayH, bezelDepth, 0.026 * S, bezelRecess, 0.010 * S, { upAxis: '+z' }
  );
  const screenBezel = markNamedPart(makeMesh('tv_screen_bezel', screenBezelGeo, matBezel));
  screenBezel.position.set(L.screenBayX, L.screenBayY, L.zFront + 0.012 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const innerScreenW = L.screenBayW - 0.056 * S;
  const innerScreenH = L.screenBayH - 0.056 * S;
  const screenBackGeo = makeCurvedPatch(innerScreenW, innerScreenH, 0.008 * S, 0.015 * S, 0.012 * S, {
    segX: 12, segY: 10
  });
  const screenMesh = markNamedPart(makeMesh('tv_crt_screen', screenBackGeo, matScreenDecal, false));
  screenMesh.position.set(L.screenBayX, L.screenBayY, L.zFront + 0.018 * S);
  animGroup.add(screenMesh);
  screenBackGeo.dispose();

  const glassLensGeo = makeCurvedPatch(innerScreenW + 0.004 * S, innerScreenH + 0.004 * S, 0.006 * S, 0.018 * S, 0.015 * S, {
    segX: 12, segY: 10
  });
  const glassLens = markNamedPart(makeMesh('tv_crt_glass', glassLensGeo, matGlass, false));
  glassLens.position.set(L.screenBayX, L.screenBayY, L.zFront + 0.027 * S);
  animGroup.add(glassLens);
  glassLensGeo.dispose();

  // Brand nameplate decal on lower front chin
  const matBrandDecal = makeCanvasDecal('mat_tv_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6D0DA';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLYTRON · 1978', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 56, roughness: 0.30, metalness: 0.40 });
  mountSurfaceDecal('tv_front_badge', frontChassis, matBrandDecal, [0.16 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [L.screenBayX, -L.baseH * 0.425],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Right Control Panel Bay: VHF/UHF Rotary Dials, Mini Knobs, Power Lever, LED & Speaker Grille
  const ctrlDepth = 0.036 * S;
  const ctrlBayGeo = makeRecessedPanel(
    L.ctrlW, L.ctrlH, ctrlDepth, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }
  );
  const ctrlBay = markNamedPart(makeMesh('tv_control_bay', ctrlBayGeo, matDark));
  ctrlBay.position.set(L.ctrlX, L.ctrlY, L.zFront + 0.008 * S);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  const rDialBase = Math.min(L.ctrlW * 0.30, 0.036 * S);
  const dialRingGeo = makeLatheProfile(
    [
      [0, 0],
      [rDialBase * 1.12, 0],
      [rDialBase * 1.08, 0.008 * S],
      [rDialBase * 0.85, 0.010 * S],
      [0, 0.010 * S]
    ],
    16
  );
  const dialCogGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(makeCogPoints(14, rDialBase * 0.82, rDialBase * 0.68, 0.45), 0.018 * S, 0.003 * S, {
      axis: 'z', bevelSegments: 1
    })
  );
  const dialBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(rDialBase * 1.48, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.8)
  );

  const matDialDecal = makeCanvasDecal('mat_tv_dial_ring', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = '#242931';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4DCE4';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8EEF4';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.72), cy + Math.sin(a) * (rad * 0.72));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.90), cy + Math.sin(a) * (rad * 0.90));
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.25 });

  const dialYList = [
    ['vhf', L.ctrlY + L.ctrlH * 0.29, 0.35],
    ['uhf', L.ctrlY + L.ctrlH * 0.04, -0.42]
  ];
  for (const [dTag, dy, rotZ] of dialYList) {
    const ring = makeMesh(`tv_dial_ring_${dTag}`, dialRingGeo, matBezel);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(L.ctrlX, dy, L.zFront + 0.010 * S);
    animGroup.add(ring);

    mountSurfaceDecal(`tv_dial_scale_${dTag}`, ring, matDialDecal, [rDialBase * 1.95, rDialBase * 1.95], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const knob = markNamedPart(makeMesh(`tv_dial_knob_${dTag}`, dialCogGeo, matChrome));
    knob.position.set(L.ctrlX, dy, L.zFront + 0.025 * S);
    knob.rotation.z = rotZ;
    animGroup.add(knob);

    const bar = makeMesh(`tv_dial_bar_${dTag}`, dialBarGeo, matDark);
    bar.position.set(L.ctrlX, dy, L.zFront + 0.036 * S);
    bar.rotation.z = rotZ;
    animGroup.add(bar);
  }
  dialRingGeo.dispose();
  dialCogGeo.dispose();
  dialBarGeo.dispose();

  // Mini Volume & Brightness Knobs
  const rMiniKnob = 0.013 * S;
  const miniKnobGeo = makeLatheProfile(
    [
      [0, 0],
      [rMiniKnob, 0],
      [rMiniKnob * 0.92, 0.016 * S],
      [rMiniKnob * 0.72, 0.019 * S],
      [0, 0.019 * S]
    ],
    12
  );
  for (const [mkTag, mx] of [['vol', L.ctrlX - L.ctrlW * 0.21], ['brt', L.ctrlX + L.ctrlW * 0.21]]) {
    const mk = makeMesh(`tv_knob_${mkTag}`, miniKnobGeo, matChrome);
    mk.rotation.x = Math.PI * 0.5;
    mk.position.set(mx, L.ctrlY - L.ctrlH * 0.14, L.zFront + 0.010 * S);
    animGroup.add(mk);
  }
  miniKnobGeo.dispose();

  // Articulated Power Toggle Lever (baseline hinge_mechanism lever_pivot)
  const leverX = L.ctrlX - L.ctrlW * 0.20;
  const leverY = L.ctrlY - L.ctrlH * 0.26;
  const leverZ = L.zFront + 0.013 * S;
  const leverCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const leverCollar = makeMesh('tv_power_collar', leverCollarGeo, matChrome);
  leverCollar.position.set(leverX, leverY, leverZ);
  animGroup.add(leverCollar);
  leverCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ + 0.004 * S], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [nightMode ? -0.36 : 0.32, 0, 0]
  });
  const leverToggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  const leverToggle = makeMesh('tv_power_lever', leverToggleGeo, matBezel);
  leverToggle.position.set(0, 0, 0.011 * S);
  leverOffset.add(leverToggle);
  leverToggleGeo.dispose();

  // Power Indicator LED Jewel
  const ledX = L.ctrlX + L.ctrlW * 0.21;
  const ledY = leverY;
  const ledBezelGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.010 * S, 0.008 * S], [0, 0.008 * S]], 12);
  const ledBezel = makeMesh('tv_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(ledX, ledY, L.zFront + 0.010 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 1)));
  const ledJewel = markNamedPart(makeMesh('tv_power_led', ledJewelGeo, matLed, false));
  ledJewel.position.set(ledX, ledY, L.zFront + 0.020 * S);
  animGroup.add(ledJewel);
  ledJewelGeo.dispose();

  // Front Speaker Grille Louvers
  const spkBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.72, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const spk = makeMesh(`tv_speaker_louver_${i + 1}`, spkBarGeo, matBezel);
    spk.position.set(L.ctrlX, L.ctrlY - L.ctrlH * 0.36 - i * 0.012 * S, L.zFront + 0.015 * S);
    animGroup.add(spk);
  }
  spkBarGeo.dispose();

  // 5. Folding Chrome Carry Handle (handle_pivot)
  const handleSpanHalf = L.baseW * 0.30;
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (const [bTag, bx] of [['l', handleSpanHalf], ['r', -handleSpanHalf]]) {
    const boss = makeMesh(`tv_handle_boss_${bTag}`, bossGeo, matChrome);
    boss.position.set(bx, L.bodyTopY + 0.004 * S, L.handleZ);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bodyTopY + 0.012 * S, L.handleZ], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] },
    defaultOpenRatio: 0.25
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [-0.26, 0, 0] });

  const handleH = 0.088 * S;
  const rHandleBar = 0.0085 * S;
  const handleTubeGeo = makeTaperedTube(
    [
      [-handleSpanHalf, -0.004 * S, 0],
      [-handleSpanHalf, handleH * 0.82, 0],
      [-handleSpanHalf * 0.82, handleH, 0],
      [handleSpanHalf * 0.82, handleH, 0],
      [handleSpanHalf, handleH * 0.82, 0],
      [handleSpanHalf, -0.004 * S, 0]
    ],
    rHandleBar,
    24,
    10
  );
  const handleBar = markNamedPart(makeMesh('tv_carry_handle_bar', handleTubeGeo, matChrome));
  handleOffset.add(handleBar);
  handleTubeGeo.dispose();

  const handleGripGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(handleSpanHalf * 1.05, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.4)
  );
  const handleGrip = makeMesh('tv_carry_handle_grip', handleGripGeo, matDark);
  handleGrip.position.set(0, handleH, 0);
  handleOffset.add(handleGrip);
  handleGripGeo.dispose();

  // 6. Optional Telescoping Rabbit-Ear Antennas (hasRabbitEars)
  if (hasRabbitEars) {
    const rTurret = 0.044 * S;
    const turretGeo = makeLatheProfile(
      [
        [0, -0.012 * S],
        [rTurret, -0.012 * S],
        [rTurret, 0.010 * S],
        [rTurret * 0.78, 0.024 * S],
        [0, 0.024 * S]
      ],
      16
    );
    const turret = markNamedPart(makeMesh('tv_antenna_turret', turretGeo, matDark));
    turret.position.set(0, L.bodyTopY, L.antennaZ);
    animGroup.add(turret);
    turretGeo.dispose();

    const antLen = 0.30 * S;
    const antGeo = makeLatheProfile(
      [
        [0, -0.008 * S],
        [0.011 * S, -0.008 * S],
        [0.011 * S, 0.014 * S],
        [0.0065 * S, 0.016 * S],
        [0.0060 * S, antLen * 0.42],
        [0.0046 * S, antLen * 0.43],
        [0.0042 * S, antLen * 0.76],
        [0.0032 * S, antLen * 0.77],
        [0.0028 * S, antLen],
        [0, antLen]
      ],
      10
    );
    const antTipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);

    for (const [aTag, sgn] of [['l', 1], ['r', -1]]) {
      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${aTag}_pivot`, animGroup, [sgn * 0.024 * S, L.bodyTopY + 0.018 * S, L.antennaZ], {
        role: 'antenna_ear',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: sgn > 0 ? { x: [-40, 40], z: [-55, 10] } : { x: [-40, 40], z: [-10, 55] }
      }));
      const antOffset = makeOffsetGroup(antPivot, `antenna_${aTag}_spread`, {
        rot: [-0.22, 0, -sgn * 0.44]
      });
      const antRod = makeMesh(`tv_antenna_rod_${aTag}`, antGeo, matChrome);
      antOffset.add(antRod);
      const antTip = makeMesh(`tv_antenna_tip_${aTag}`, antTipGeo, matBezel);
      antTip.position.set(0, antLen + 0.004 * S, 0);
      antOffset.add(antTip);
    }
    antGeo.dispose();
    antTipGeo.dispose();
  }

  // 7. Optional Outdoor Detachable Sun-Visor Hood (hasSunHood)
  if (hasSunHood) {
    const hoodProj = 0.088 * S;
    const hoodThick = 0.014 * S;
    const hoodTopGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.screenBayW + 0.014 * S, hoodThick, hoodProj, 0.005 * S, 1, 2.6)
    );
    const hoodTop = markNamedPart(makeMesh('tv_sun_hood_top', hoodTopGeo, matDark));
    hoodTop.position.set(L.screenBayX, L.screenBayY + L.screenBayH * 0.5 + hoodThick * 0.35, L.zFront + hoodProj * 0.5);
    animGroup.add(hoodTop);
    hoodTopGeo.dispose();

    const cheekPts = [
      [-0.012 * S, L.screenBayH * 0.5 + hoodThick * 0.65],
      [hoodProj - 0.004 * S, L.screenBayH * 0.5 + hoodThick * 0.30],
      [hoodProj * 0.55, -L.screenBayH * 0.36],
      [-0.012 * S, -L.screenBayH * 0.46]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(cheekPts, hoodThick, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 })
    );
    for (const [cTag, sgn] of [['l', 1], ['r', -1]]) {
      const cheek = makeMesh(`tv_sun_hood_cheek_${cTag}`, cheekGeo, matDark);
      cheek.position.set(L.screenBayX + sgn * (L.screenBayW * 0.5 + hoodThick * 0.25), L.screenBayY, L.zFront + 0.010 * S);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();
  }

  // 8. Top & Rear Polish: Cooling Louvers, Rear Spec Plate, Coaxial & RCA Jacks, Power Grommet
  const topVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const tvt = makeMesh(`tv_top_vent_${i + 1}`, topVentGeo, matDark);
    tvt.position.set(0, L.bodyTopY + 0.001 * S, L.zMid + 0.072 * S - i * 0.016 * S);
    animGroup.add(tvt);
  }
  topVentGeo.dispose();

  const rearSpecDecal = makeCanvasDecal('mat_tv_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', w * 0.5, h * 0.30, w - 24);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('MODEL PT-78C · 120V AC', w * 0.5, h * 0.62, w - 24);
    ctx2d.fillText('VHF / UHF 75 OHM', w * 0.5, h * 0.82, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('tv_rear_spec_plate', neckCap, rearSpecDecal, [neckCapW * 0.72, neckCapH * 0.52], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear terminal strip (Coaxial + 3 RCA jacks + AC strain relief)
  const termPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const termPlate = markNamedPart(makeMesh('tv_rear_terminal_plate', termPlateGeo, matDark));
  termPlate.position.set(0, L.footH + 0.056 * S, L.zRear + 0.022 * S);
  animGroup.add(termPlate);
  termPlateGeo.dispose();

  const rJack = 0.0075 * S;
  const jackGeo = makeLatheProfile(
    [[0, 0], [rJack, 0], [rJack, 0.014 * S], [rJack * 0.62, 0.016 * S], [0, 0.016 * S]],
    10
  );
  const rcaList = [
    ['coax', -L.baseW * 0.13, matChrome],
    ['video', -L.baseW * 0.04, matRcaYellow],
    ['audio_l', L.baseW * 0.04, matRcaWhite],
    ['audio_r', L.baseW * 0.12, matRcaRed]
  ];
  for (const [jTag, jx, jMat] of rcaList) {
    const jk = makeMesh(`tv_rear_jack_${jTag}`, jackGeo, jMat);
    jk.rotation.x = -Math.PI * 0.5;
    jk.position.set(jx, L.footH + 0.056 * S, L.zRear + 0.016 * S);
    animGroup.add(jk);
  }
  jackGeo.dispose();

  // 9. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.bodyTopY, L.frontCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + 0.056 * S, L.zRear], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addAutoCollider([frontChassis, rearHousing, neckCap], {
    name: 'col_tv_body',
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