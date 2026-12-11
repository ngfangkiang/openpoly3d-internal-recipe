// Asset: turntable_record_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Interactive Hi-Fi vinyl turntable with hinged smoked-acrylic dust cover, spinning platter,
// articulated S-shaped tonearm, and optional matched vacuum-tube phono preamp pod.

export const meta = {
  id: 'turntable_record_player',
  name: 'Turntable Record Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'rotary_turntable', 'customizable_colorway'],
  sceneTags: ['retro', 'turntable', 'vinyl', 'audio', 'music', 'hifi', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the vinyl platter for placing record weights, collectibles, or status VFX',
    top_stack: 'Top center of the closed dust cover for stacking sleeves or small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_hi_fi',
      options: ['walnut_hi_fi', 'studio_silver', 'midnight_dj']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.04
    },
    hasTubePreamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Walnut Hi-Fi Deck',
      values: { colorway: 'walnut_hi_fi', accentColor: '', plinthWidth: 0.56, hasTubePreamp: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'studio_silver', accentColor: '', plinthWidth: 0.48, hasTubePreamp: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Audiophile Flagship Rig',
      values: { colorway: 'walnut_hi_fi', accentColor: '#FF9E2C', plinthWidth: 0.68, hasTubePreamp: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight DJ Session',
      values: { colorway: 'midnight_dj', accentColor: '#00E5FF', plinthWidth: 0.60, hasTubePreamp: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Standalone DJ Deck',
      values: { colorway: 'midnight_dj', accentColor: '#FF3B6B', plinthWidth: 0.64, hasTubePreamp: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_record_crate',
    'retro_bookshelf_speaker_pair',
    'analog_cassette_boombox',
    'studio_monitor_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_hi_fi', 'studio_silver', 'midnight_dj'], 'walnut_hi_fi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.48, 0.68, 0.56);
  const hasTubePreamp = options.hasTubePreamp !== undefined ? Boolean(options.hasTubePreamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasTubePreamp, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_hi_fi:  { plinth: '#8C5630', deck: '#3B4049', metal: '#C4CCD6', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C', labelA: '#D9534F', labelB: '#FFF2D6' },
    studio_silver: { plinth: '#7B8490', deck: '#B6C0CA', metal: '#CFD7E0', brass: '#C79B4B', rubber: '#282D34', glow: '#38BDF8', labelA: '#2F6FD6', labelB: '#EEF5FB' },
    midnight_dj:   { plinth: '#323842', deck: '#232830', metal: '#AEB8C4', brass: '#D4A24C', rubber: '#1C2026', glow: '#00E5FF', labelA: '#FF3B6B', labelB: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_hi_fi;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = plinthWidth * S;
  const plinthD = 0.44 * S;
  const plinthH = 0.088 * S;
  const footH = 0.026 * S;
  const plinthTopY = footH + plinthH;
  const deckH = 0.010 * S;
  const deckTopY = plinthTopY + deckH;
  const platterX = -0.052 * S;
  const platterZ = -0.006 * S;
  const rPlatter = Math.min(plinthW * 0.34, plinthD * 0.405);
  const platterH = 0.024 * S;
  const rVinyl = rPlatter * 0.945;
  const vinylH = 0.006 * S;
  const tonearmPivotX = plinthW * 0.5 - 0.086 * S;
  const tonearmPivotZ = -plinthD * 0.5 + 0.118 * S;
  const lidW = plinthW - 0.012 * S;
  const lidD = plinthD - 0.018 * S;
  const lidH = 0.098 * S;
  const lidThick = 0.007 * S;
  const lidHingeY = plinthTopY + 0.004 * S;
  const lidHingeZ = -plinthD * 0.5 + 0.014 * S;
  const preampW = 0.168 * S;
  const preampD = 0.245 * S;
  const preampH = 0.070 * S;
  const preampX = -(plinthW * 0.5 + preampW * 0.5 + 0.044 * S);
  const preampZ = -0.024 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, footH, plinthTopY, deckH, deckTopY,
    platterX, platterZ, rPlatter, platterH, rVinyl, vinylH,
    tonearmPivotX, tonearmPivotZ, lidW, lidD, lidH, lidThick, lidHingeY, lidHingeZ,
    preampW, preampD, preampH, preampX, preampZ, hasTubePreamp
  });

  const matPlinth = makeMat('mat_turntable_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: colorway === 'walnut_hi_fi' ? 'wood' : 'panel_lines'
  });
  const matDeck = makeMat('mat_turntable_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.80,
    microTexture: true, microKind: 'metal'
  });
  const matMetal = makeMat('mat_turntable_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_turntable_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_turntable_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_turntable_vinyl', 'primary_surface', {
    color: '#1C2028', roughness: 0.18, metalness: 0.12,
    clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matGlass = makeMat('mat_turntable_glass', 'glass_clear', {
    color: '#C8E0F0', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_turntable_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matTubeFilament = makeMat('mat_turntable_tube_filament', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.16, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.60 : 0.35,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.60
  });
  const matRedRing = makeMat('mat_turntable_rca_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_hi_fi;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_turntable_plinth) matByName.mat_turntable_plinth.color.set(p.plinth);
    if (matByName.mat_turntable_deck) matByName.mat_turntable_deck.color.set(p.deck);
    if (matByName.mat_turntable_metal) matByName.mat_turntable_metal.color.set(p.metal);
    if (matByName.mat_turntable_brass) matByName.mat_turntable_brass.color.set(p.brass);
    if (matByName.mat_turntable_rubber) matByName.mat_turntable_rubber.color.set(p.rubber);
    if (matByName.mat_turntable_glow) {
      matByName.mat_turntable_glow.color.set(gHex);
      setDayEmissive(matByName.mat_turntable_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_turntable_glow, gHex, 1.45);
    }
    if (matByName.mat_turntable_tube_filament) {
      setDayEmissive(matByName.mat_turntable_tube_filament, '#FF9E2C', 0.35);
      setNightEmissive(matByName.mat_turntable_tube_filament, '#FF9E2C', 1.60);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  // ---- 1. Plinth Chassis, Stepped Top Deck & Isolation Feet ----
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.015 * S, 2, smoothVal, 0.97);
  const plinthMesh = markNamedPart(makeMesh('turntable_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.036 * S, L.deckH + 0.008 * S, L.plinthD - 0.036 * S, 0.008 * S, 1, 2.5));
  const deckMesh = markNamedPart(makeMesh('turntable_top_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.002 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const rFoot = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.28], [rFoot * 0.94, L.footH * 0.62],
    [rFoot * 0.82, L.footH * 0.92], [rFoot * 0.78, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [rFoot * 0.90, L.footH * 0.55], [rFoot * 1.02, L.footH * 0.62],
    [rFoot * 1.02, L.footH * 0.82], [rFoot * 0.88, L.footH * 0.88]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.056 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.056 * S);
      const foot = makeMesh(`isolation_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`foot_brass_ring_${tag}`, footRingGeo, matBrass);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose(); footRingGeo.dispose();

  // Front Hi-Fi Brand Nameplate Decal
  const matBrandDecal = makeCanvasDecal('mat_turntable_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY MK-II · DIRECT DRIVE', w * 0.5, h * 0.52, w - 24);
  }, { width: 320, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('turntable_brand_plate', plinthMesh, matBrandDecal, [0.165 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Deck Controls (Start/Stop, 33/45 RPM, Pitch Fader, Strobe Tower, 45 Adapter) ----
  const btnStartX = -L.plinthW * 0.5 + 0.068 * S;
  const btnStartZ = L.plinthD * 0.5 - 0.068 * S;
  const btnBezelGeo = makeRoundedBox(0.064 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.6);
  const btnBezel = makeMesh('start_btn_bezel', btnBezelGeo, matRubber);
  btnBezel.position.set(btnStartX, L.deckTopY + 0.004 * S, btnStartZ);
  animGroup.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4));
  const btnCap = markNamedPart(makeMesh('start_stop_button', btnCapGeo, matMetal));
  btnCap.position.set(btnStartX, L.deckTopY + 0.010 * S, btnStartZ);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  const speedBtnGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.015 * S, 0.003 * S, 1, 2.4);
  for (const [idx, ox] of [-0.014 * S, 0.014 * S].entries()) {
    const sBtn = makeMesh(`speed_btn_${idx + 1}`, speedBtnGeo, matMetal);
    sBtn.position.set(btnStartX + 0.066 * S + ox, L.deckTopY + 0.005 * S, btnStartZ + 0.008 * S);
    animGroup.add(sBtn);
  }
  speedBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const powerLed = makeMesh('power_status_led', ledGeo, matGlow, false);
  powerLed.position.set(btnStartX + 0.052 * S, L.deckTopY + 0.006 * S, btnStartZ - 0.012 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // Strobe Target Lamp Tower (angled toward platter rim)
  const strobeX = -L.plinthW * 0.5 + 0.058 * S;
  const strobeZ = L.plinthD * 0.5 - 0.132 * S;
  const strobeBaseGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.018 * S, 0.026 * S], [0.013 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const strobeBase = markNamedPart(makeMesh('strobe_lamp_tower', strobeBaseGeo, matMetal));
  strobeBase.position.set(strobeX, L.deckTopY - 0.004 * S, strobeZ);
  animGroup.add(strobeBase);
  strobeBaseGeo.dispose();

  const strobeLensGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const strobeLens = makeMesh('strobe_lamp_lens', strobeLensGeo, matGlow, false);
  strobeLens.position.set(strobeX + 0.012 * S, L.deckTopY + 0.022 * S, strobeZ - 0.008 * S);
  animGroup.add(strobeLens);
  strobeLensGeo.dispose();

  // Pitch Fader Well & Cap (Front-Right Deck)
  const faderX = L.plinthW * 0.5 - 0.052 * S;
  const faderZ = L.plinthD * 0.5 - 0.118 * S;
  const faderWellGeo = makeRecessedPanel(0.034 * S, 0.012 * S, 0.128 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
  const faderWell = markNamedPart(makeMesh('pitch_fader_well', faderWellGeo, matRubber));
  faderWell.position.set(faderX, L.deckTopY + 0.002 * S, faderZ);
  animGroup.add(faderWell);
  faderWellGeo.dispose();

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.020 * S, 0.003 * S, 1, 2.4));
  const faderCap = makeMesh('pitch_fader_cap', faderCapGeo, matMetal);
  faderCap.position.set(faderX, L.deckTopY + 0.012 * S, faderZ - 0.012 * S);
  animGroup.add(faderCap);
  faderCapGeo.dispose();

  // 45 RPM Brass Adapter Puck in Rear-Left Deck Corner
  const adapterGeo = makeLatheProfile([
    [0.005 * S, 0], [0.020 * S, 0], [0.020 * S, 0.012 * S], [0.016 * S, 0.015 * S], [0.005 * S, 0.015 * S]
  ], 14);
  const adapterPuck = makeMesh('adapter_45rpm_puck', adapterGeo, matBrass);
  adapterPuck.position.set(-L.plinthW * 0.5 + 0.052 * S, L.deckTopY - 0.002 * S, -L.plinthD * 0.5 + 0.062 * S);
  animGroup.add(adapterPuck);
  adapterGeo.dispose();

  // ---- 3. Rear I/O Panel (Back-3/4 Detail: RCA Jacks, Ground Lug, AC Power Inlet) ----
  const ioPanelGeo = makeRecessedPanel(0.165 * S, 0.044 * S, 0.018 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' });
  const ioPanel = markNamedPart(makeMesh('rear_io_panel', ioPanelGeo, matRubber));
  ioPanel.position.set(-0.04 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(ioPanel);
  ioPanelGeo.dispose();

  const rcaJackGeo = makeLatheProfile([
    [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.014 * S], [0.0045 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const rcaCollarGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.006 * S, 10);
  for (const [jIdx, jx] of [-0.088 * S, -0.062 * S].entries()) {
    const jack = makeMesh(`rear_rca_jack_${jIdx + 1}`, rcaJackGeo, matBrass);
    jack.rotation.x = -Math.PI / 2;
    jack.position.set(jx, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(jack);

    const collar = makeMesh(`rear_rca_collar_${jIdx + 1}`, rcaCollarGeo, jIdx === 0 ? matRedRing : matMetal);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(jx, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.010 * S);
    animGroup.add(collar);
  }
  rcaJackGeo.dispose(); rcaCollarGeo.dispose();

  const gndLugGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.008 * S, 0.010 * S], [0.006 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const gndLug = makeMesh('rear_ground_lug', gndLugGeo, matBrass);
  gndLug.rotation.x = -Math.PI / 2;
  gndLug.position.set(-0.032 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(gndLug);
  gndLugGeo.dispose();

  const acInletGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const acInlet = makeMesh('rear_ac_inlet', acInletGeo, matMetal);
  acInlet.position.set(0.014 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  // ---- 4. Spinning Platter, Slipmat & Grooved Vinyl LP (Autonomous Rotary Joint) ----
  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [L.platterX, L.deckTopY - 0.002 * S, L.platterZ], {
    role: 'platter_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0], [L.rPlatter * 0.92, 0], [L.rPlatter, 0.003 * S],
    [L.rPlatter * 0.96, L.platterH * 0.85], [L.rPlatter * 0.93, L.platterH], [0, L.platterH]
  ], 28);
  const platterMesh = markNamedPart(makeMesh('aluminum_platter', platterGeo, matMetal));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  // Strobe rim dot accents around the sloped platter skirt
  const dotGeo = new THREE.BoxGeometry(0.006 * S, 0.008 * S, 0.004 * S);
  const strobeDotCount = 16;
  for (let di = 0; di < strobeDotCount; di++) {
    const ang = (di / strobeDotCount) * Math.PI * 2;
    const dot = makeMesh(`platter_strobe_dot_${di + 1}`, dotGeo, matRubber);
    const rDot = L.rPlatter * 0.985;
    dot.position.set(Math.sin(ang) * rDot, L.platterH * 0.44, Math.cos(ang) * rDot);
    dot.rotation.y = ang;
    platterPivot.add(dot);
  }
  dotGeo.dispose();

  const slipmatGeo = makeLatheProfile([
    [0, L.platterH - 0.001 * S], [L.rVinyl * 0.98, L.platterH - 0.001 * S],
    [L.rVinyl * 0.98, L.platterH + 0.004 * S], [0, L.platterH + 0.004 * S]
  ], 24);
  const slipmatMesh = makeMesh('platter_slipmat', slipmatGeo, matRubber);
  platterPivot.add(slipmatMesh);
  slipmatGeo.dispose();

  const vinylY0 = L.platterH + 0.004 * S;
  const vinylGeo = makeLatheProfile([
    [0, vinylY0], [L.rVinyl, vinylY0], [L.rVinyl, vinylY0 + L.vinylH],
    [L.rVinyl * 0.96, vinylY0 + L.vinylH * 0.82], [L.rVinyl * 0.38, vinylY0 + L.vinylH * 0.82],
    [L.rVinyl * 0.36, vinylY0 + L.vinylH * 1.15], [0, vinylY0 + L.vinylH * 1.15]
  ], 28);
  const vinylMesh = markNamedPart(makeMesh('vinyl_record_lp', vinylGeo, matVinyl));
  platterPivot.add(vinylMesh);
  vinylGeo.dispose();

  // Circular Vinyl Center Label Decal (clipCircle: true, shape: 'circle', <= 0.92 flat cap)
  const matVinylLabel = makeCanvasDecal('mat_vinyl_record_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.labelA;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.labelB;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#23272F';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#23272F';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIDE A · 33 RPM', cx, cy - 58, w * 0.62);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ANALOG GROOVE', cx, cy + 62, w * 0.62);
  }, { size: 512, clipCircle: true, roughness: 0.48, metalness: 0.04 });

  const labelDiam = L.rVinyl * 0.66;
  mountSurfaceDecal('vinyl_center_label', vinylMesh, matVinylLabel, [labelDiam, labelDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: platterPivot
  });

  // Spindle Pin & Brass Record Stabilizer Weight
  const stabilizerGeo = makeLatheProfile([
    [0, vinylY0 + L.vinylH], [0.032 * S, vinylY0 + L.vinylH],
    [0.030 * S, vinylY0 + L.vinylH + 0.018 * S], [0.022 * S, vinylY0 + L.vinylH + 0.026 * S],
    [0.006 * S, vinylY0 + L.vinylH + 0.026 * S], [0.005 * S, vinylY0 + L.vinylH + 0.034 * S],
    [0, vinylY0 + L.vinylH + 0.036 * S]
  ], 16);
  const stabilizer = markNamedPart(makeMesh('record_stabilizer_puck', stabilizerGeo, matBrass));
  platterPivot.add(stabilizer);
  stabilizerGeo.dispose();

  // ---- 5. Articulated S-Shaped Tonearm Assembly (Autonomous Pivot Joint) ----
  const tonearmBaseGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.014 * S], [0.034 * S, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const tonearmBase = markNamedPart(makeMesh('tonearm_base_plinth', tonearmBaseGeo, matRubber));
  tonearmBase.position.set(L.tonearmPivotX, L.deckTopY - 0.002 * S, L.tonearmPivotZ);
  animGroup.add(tonearmBase);
  tonearmBaseGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const antiSkate = makeMesh('anti_skate_dial', antiSkateGeo, matBrass);
  antiSkate.position.set(L.tonearmPivotX + 0.036 * S, L.deckTopY + 0.004 * S, L.tonearmPivotZ - 0.012 * S);
  animGroup.add(antiSkate);
  antiSkateGeo.dispose();

  const armRestPostGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.005 * S, 0.040 * S], [0.009 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const armRestPost = makeMesh('tonearm_rest_post', armRestPostGeo, matRubber);
  armRestPost.position.set(L.tonearmPivotX - 0.006 * S, L.deckTopY - 0.002 * S, L.tonearmPivotZ + 0.072 * S);
  animGroup.add(armRestPost);
  armRestPostGeo.dispose();

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.tonearmPivotX, L.deckTopY + 0.020 * S, L.tonearmPivotZ], {
    role: 'tonearm_sweep',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 10] }
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', { rot: [0, -0.22, 0] });

  const gimbalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.034 * S, 0.006 * S, 1, 2.5));
  const gimbal = makeMesh('tonearm_gimbal_yoke', gimbalGeo, matMetal);
  gimbal.position.set(0, 0.020 * S, 0);
  tonearmOffset.add(gimbal);
  gimbalGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.028 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const counterweight = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matBrass));
  counterweight.rotation.x = -Math.PI / 2;
  counterweight.position.set(0, 0.024 * S, -0.024 * S);
  tonearmOffset.add(counterweight);
  cwGeo.dispose();

  // S-Shaped Chrome Tonearm Wand
  const wandLen = 0.215 * S;
  const wandPts = [
    [0, 0.024 * S, -0.026 * S],
    [0, 0.024 * S, 0.055 * S],
    [0.014 * S, 0.023 * S, 0.120 * S],
    [-0.010 * S, 0.020 * S, 0.175 * S],
    [-0.036 * S, 0.018 * S, wandLen]
  ];
  const wandGeo = makeTaperedTube(wandPts, [0.0055 * S, 0.005 * S, 0.0046 * S, 0.0044 * S, 0.0042 * S], 20, 10);
  const wandMesh = markNamedPart(makeMesh('tonearm_s_wand', wandGeo, matMetal));
  tonearmOffset.add(wandMesh);
  wandGeo.dispose();

  // Headshell, Cartridge & Stylus at tip of S-wand
  const headshellGroup = makeGroup('tonearm_headshell_grp');
  headshellGroup.position.set(-0.036 * S, 0.018 * S, wandLen);
  headshellGroup.rotation.y = -0.34;
  tonearmOffset.add(headshellGroup);

  const headshellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, 0], [0.012 * S, 0], [0.015 * S, 0.036 * S], [0.009 * S, 0.044 * S],
    [-0.009 * S, 0.044 * S], [-0.015 * S, 0.036 * S]
  ], 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matRubber));
  headshell.position.set(0, 0.002 * S, 0.002 * S);
  headshellGroup.add(headshell);
  headshellGeo.dispose();

  const cartGeo = makeRoundedBox(0.018 * S, 0.013 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  const cartridge = makeMesh('phono_cartridge', cartGeo, matBrass);
  cartridge.position.set(0, -0.006 * S, 0.022 * S);
  headshellGroup.add(cartridge);
  cartGeo.dispose();

  const liftGeo = makeTaperedTube([
    [0.012 * S, 0.003 * S, 0.026 * S], [0.028 * S, 0.005 * S, 0.030 * S], [0.032 * S, 0.010 * S, 0.032 * S]
  ], 0.0022 * S, 8, 6);
  const fingerLift = makeMesh('headshell_finger_lift', liftGeo, matMetal);
  headshellGroup.add(fingerLift);
  liftGeo.dispose();

  // ---- 6. Hinged Smoked-Acrylic Dust Cover (Mandatory hinge_mechanism lid_pivot) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  // Twin rear spring hinges bridging plinth rear edge and dust cover
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  for (const [hIdx, hx] of [-L.lidW * 0.34, L.lidW * 0.34].entries()) {
    const hBase = makeMesh(`lid_hinge_base_${hIdx + 1}`, hingeBaseGeo, matMetal);
    hBase.position.set(hx, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(hBase);

    const hLeaf = makeMesh(`lid_hinge_leaf_${hIdx + 1}`, hingeLeafGeo, matMetal);
    hLeaf.position.set(hx, 0.012 * S, 0.004 * S);
    lidOffset.add(hLeaf);
  }
  hingeBaseGeo.dispose(); hingeLeafGeo.dispose();

  // Open-bottom 5-panel smoked acrylic dust cover (zero coplanar overlap, zero clipping when closed)
  const lidTopGeo = makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.003 * S, 1, 2.6);
  const lidTop = markNamedPart(makeMesh('dust_cover_top', lidTopGeo, matGlass, false));
  lidTop.position.set(0, L.lidH - L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidTop);
  lidTopGeo.dispose();

  const wallH = L.lidH - L.lidThick - 0.002 * S;
  const frontBackGeo = makeRoundedBox(L.lidW - 0.004 * S, wallH, L.lidThick, 0.002 * S, 1, 2.6);
  const lidFront = makeMesh('dust_cover_front', frontBackGeo, matGlass, false);
  lidFront.position.set(0, wallH * 0.5, L.lidD - L.lidThick * 0.5);
  lidOffset.add(lidFront);

  const lidBack = makeMesh('dust_cover_back', frontBackGeo, matGlass, false);
  lidBack.position.set(0, wallH * 0.5, L.lidThick * 0.5);
  lidOffset.add(lidBack);
  frontBackGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.lidThick, wallH, L.lidD - L.lidThick * 2 - 0.004 * S, 0.002 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const sWall = makeMesh(`dust_cover_side_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matGlass, false);
    sWall.position.set(sx * (L.lidW * 0.5 - L.lidThick * 0.5), wallH * 0.5, L.lidD * 0.5);
    lidOffset.add(sWall);
  }
  sideWallGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const lidLip = makeMesh('dust_cover_pull_lip', lidLipGeo, matBrass);
  lidLip.position.set(0, 0.005 * S, L.lidD + 0.004 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // ---- 7. Optional Vacuum-Tube Phono Preamp & VU Meter Pod (Structure Knob) ----
  let preampGroup = null;
  if (L.hasTubePreamp) {
    preampGroup = markNamedPart(makeGroup('tube_preamp_pod'));
    preampGroup.position.set(L.preampX, 0, L.preampZ);
    animGroup.add(preampGroup);

    const pFootH = 0.016 * S;
    const pFootGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.015 * S, pFootH * 0.6], [0.012 * S, pFootH + 0.006 * S], [0, pFootH + 0.006 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pf = makeMesh(`preamp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matRubber);
        pf.position.set(sx * (L.preampW * 0.5 - 0.026 * S), 0, sz * (L.preampD * 0.5 - 0.032 * S));
        preampGroup.add(pf);
      }
    }
    pFootGeo.dispose();

    const pBodyGeo = makeRoundedBox(L.preampW, L.preampH, L.preampD, 0.012 * S, 2, smoothVal, 0.97);
    const pBody = markNamedPart(makeMesh('preamp_chassis', pBodyGeo, matPlinth));
    pBody.position.set(0, pFootH + L.preampH * 0.5, 0);
    preampGroup.add(pBody);
    pBodyGeo.dispose();

    const pTopY = pFootH + L.preampH;
    const pTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.preampW - 0.024 * S, 0.008 * S, L.preampD - 0.024 * S, 0.005 * S, 1, 2.5));
    const pTop = makeMesh('preamp_top_plate', pTopGeo, matDeck);
    pTop.position.set(0, pTopY + 0.002 * S, 0);
    preampGroup.add(pTop);
    pTopGeo.dispose();

    // Twin Vacuum Tubes with Brass Sockets & Glowing Filaments
    const rTube = 0.018 * S;
    const tubeSocketGeo = makeLatheProfile([
      [0, 0], [rTube * 1.25, 0], [rTube * 1.18, 0.012 * S], [rTube * 0.95, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const tubeGlassGeo = makeLatheProfile([
      [0, 0.008 * S], [rTube, 0.008 * S], [rTube, 0.048 * S],
      [rTube * 0.82, 0.062 * S], [rTube * 0.35, 0.069 * S], [0, 0.072 * S]
    ], 14);
    const tubeCoreGeo = makeLatheProfile([
      [0, 0.012 * S], [rTube * 0.42, 0.012 * S], [rTube * 0.42, 0.042 * S],
      [rTube * 0.28, 0.048 * S], [0, 0.048 * S]
    ], 10);
    for (const [tIdx, tz] of [-0.042 * S, 0.036 * S].entries()) {
      const sock = makeMesh(`vacuum_tube_socket_${tIdx + 1}`, tubeSocketGeo, matBrass);
      sock.position.set(0, pTopY + 0.002 * S, tz);
      preampGroup.add(sock);

      const core = makeMesh(`vacuum_tube_filament_${tIdx + 1}`, tubeCoreGeo, matTubeFilament, false);
      core.position.set(0, pTopY + 0.002 * S, tz);
      preampGroup.add(core);

      const env = makeMesh(`vacuum_tube_glass_${tIdx + 1}`, tubeGlassGeo, matGlass, false);
      env.position.set(0, pTopY + 0.002 * S, tz);
      preampGroup.add(env);
    }
    tubeSocketGeo.dispose(); tubeGlassGeo.dispose(); tubeCoreGeo.dispose();

    // Front Analog VU Meter Window & Rotary Gain Knob
    const vuBezelGeo = makeRecessedPanel(0.076 * S, 0.042 * S, 0.014 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
    const vuBezel = markNamedPart(makeMesh('preamp_vu_bezel', vuBezelGeo, matRubber));
    vuBezel.position.set(-0.028 * S, pFootH + L.preampH * 0.52, L.preampD * 0.5 + 0.002 * S);
    preampGroup.add(vuBezel);
    vuBezelGeo.dispose();

    const matVuDecal = makeCanvasDecal('mat_preamp_vu_meter', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF1C9';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2A2F38';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 1.05, h * 0.72, Math.PI * 1.22, Math.PI * 1.62);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D9383A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 1.05, h * 0.72, Math.PI * 1.62, Math.PI * 1.78);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D9383A';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.96);
      ctx2d.lineTo(w * 0.68, h * 0.24);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A2F38';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VU', w * 0.5, h * 0.80, w * 0.5);
    }, {
      width: 256, height: 128, transparent: false, roughness: 0.25, metalness: 0.04,
      emissive: '#FFBE6B', emissiveIntensity: nightMode ? 0.95 : 0.16,
      dayEmissive: '#FFBE6B', dayEmissiveIntensity: 0.16,
      nightEmissive: '#FFBE6B', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('preamp_vu_dial', vuBezel, matVuDecal, [0.060 * S, 0.028 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.005 * S,
      surfaceOffset: 0.003 * S,
      parent: preampGroup
    });

    const rKnob = 0.017 * S;
    const gainKnobGeo = makeLatheProfile([
      [0, 0], [rKnob, 0], [rKnob * 0.96, 0.018 * S], [rKnob * 0.80, 0.021 * S], [0, 0.021 * S]
    ], 14);
    const gainKnob = makeMesh('preamp_gain_knob', gainKnobGeo, matBrass);
    gainKnob.rotation.x = Math.PI / 2;
    gainKnob.position.set(0.042 * S, pFootH + L.preampH * 0.50, L.preampD * 0.5 - 0.002 * S);
    preampGroup.add(gainKnob);
    gainKnobGeo.dispose();

    // Braided RCA Interconnect Cable bridging Preamp rear to Turntable rear RCA jacks
    const cableGeo = makeTaperedTube([
      [L.preampX + 0.018 * S, pFootH + L.preampH * 0.48, L.preampZ - L.preampD * 0.5 + 0.010 * S],
      [L.preampX + 0.036 * S, pFootH + L.preampH * 0.44, L.preampZ - L.preampD * 0.5 - 0.055 * S],
      [-0.18 * S, L.footH + L.plinthH * 0.45, -L.plinthD * 0.5 - 0.068 * S],
      [-0.075 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 + 0.008 * S]
    ], 0.0065 * S, 18, 8);
    const cableMesh = markNamedPart(makeMesh('preamp_interconnect_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // ---- 8. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [L.platterX, L.deckTopY + L.platterH + L.vinylH + 0.036 * S, L.platterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, deckMesh], {
    name: 'col_turntable_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_dust_cover',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (preampGroup) {
    addAutoCollider(preampGroup, {
      name: 'col_tube_preamp',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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