// Asset: vinyl_turntable | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (+ platter_pivot & tonearm_pivot)
// Stylized direct-drive vinyl turntable with hinged acrylic dust cover, spinning platter, and S-curve tonearm

export const meta = {
  id: 'vinyl_turntable',
  name: 'Vinyl Turntable',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'turntable', 'vinyl', 'audio', 'music', 'hifi', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center platter spindle for swapping vinyl records or stabilizer weights',
    top_stack: 'Top center of the dust cover for resting small accessories when closed',
    slot_1: 'Right-rear deck pad for a 45 RPM adapter or record cleaning brush'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_hifi',
      options: ['walnut_hifi', 'studio_black', 'mint_retro']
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
      step: 0.02
    },
    hasDustCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      values: { colorway: 'walnut_hifi', accentColor: '', plinthWidth: 0.56, hasDustCover: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'studio_black', accentColor: '', plinthWidth: 0.48, hasDustCover: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Audiophile Turntable',
      values: { colorway: 'walnut_hifi', accentColor: '#FF9E2C', plinthWidth: 0.68, hasDustCover: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night DJ Deck',
      values: { colorway: 'studio_black', accentColor: '#00E5FF', plinthWidth: 0.58, hasDustCover: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Mint Retro Deck',
      values: { colorway: 'mint_retro', accentColor: '#FF3B6B', plinthWidth: 0.62, hasDustCover: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_cassette_deck',
    'vinyl_record_crate',
    'vintage_bookshelf_speaker',
    'studio_monitor_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_hifi', 'studio_black', 'mint_retro'], 'walnut_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.48, 0.68, 0.56);
  const hasDustCover = options.hasDustCover !== undefined ? Boolean(options.hasDustCover) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasDustCover, openAmount, nightMode, scale: scaleVal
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
    walnut_hifi:  { plinth: '#8C5832', deck: '#C8CFD8', trim: '#D4A24C', rubber: '#262A30', vinyl: '#181B20', label: '#D94E3B', led: '#FF9E2C', glass: '#CFE8F7' },
    studio_black: { plinth: '#2F343D', deck: '#474F5C', trim: '#B8C4D0', rubber: '#1C1F24', vinyl: '#14171C', label: '#2F6FD6', led: '#00E5FF', glass: '#C6DDF0' },
    mint_retro:   { plinth: '#6EB5A4', deck: '#F2ECE1', trim: '#D8A44A', rubber: '#32363E', vinyl: '#1A1D22', label: '#E86A58', led: '#FF3B6B', glass: '#D8F2EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_hifi;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const plinthW = plinthWidth * S;
  const plinthD = 0.44 * S;
  const plinthH = 0.088 * S;
  const footH = 0.026 * S;
  const rFoot = 0.030 * S;
  const deckY = footH + plinthH;
  const deckPlateH = 0.014 * S;
  const deckSurfaceY = deckY + deckPlateH;
  const platterX = -plinthW * 0.135;
  const platterZ = 0.008 * S;
  const rPlatter = Math.min(plinthW * 0.315, plinthD * 0.405);
  const platterH = 0.024 * S;
  const rVinyl = rPlatter * 0.955;
  const vinylH = 0.007 * S;
  const rSpindle = 0.0055 * S;
  const armBaseX = plinthW * 0.335;
  const armBaseZ = -plinthD * 0.235;
  const rGimbal = 0.042 * S;
  const lidW = plinthW - 0.016 * S;
  const lidD = plinthD - 0.012 * S;
  const lidH = 0.098 * S;
  const lidWallT = 0.007 * S;
  const lidHingeY = deckY + 0.004 * S;
  const lidHingeZ = -plinthD * 0.5;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, footH, rFoot, deckY, deckPlateH, deckSurfaceY,
    platterX, platterZ, rPlatter, platterH, rVinyl, vinylH, rSpindle,
    armBaseX, armBaseZ, rGimbal, lidW, lidD, lidH, lidWallT, lidHingeY, lidHingeZ,
    smoothness, hasDustCover
  });

  const matPlinth = makeMat('mat_turntable_plinth', colorway === 'walnut_hifi' ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: colorway === 'walnut_hifi' ? 0.72 : 0.46,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'walnut_hifi' ? 'wood' : 'panel_lines'
  });
  const matDeck = makeMat('mat_turntable_deck', 'metal_hardware', {
    color: pal.deck,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_turntable_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.23,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_turntable_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_turntable_vinyl', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.18,
    metalness: 0.10,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matGlass = makeMat('mat_turntable_lid_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });
  const matLed = makeMat('mat_turntable_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_turntable_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.05 });
  const matRcaWhite = makeMat('mat_turntable_rca_white', 'secondary_trim', { color: '#EEF5FB', roughness: 0.42, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_hifi;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_turntable_plinth) matByName.mat_turntable_plinth.color.set(p.plinth);
    if (matByName.mat_turntable_deck) matByName.mat_turntable_deck.color.set(p.deck);
    if (matByName.mat_turntable_trim) matByName.mat_turntable_trim.color.set(p.trim);
    if (matByName.mat_turntable_rubber) matByName.mat_turntable_rubber.color.set(p.rubber);
    if (matByName.mat_turntable_vinyl) matByName.mat_turntable_vinyl.color.set(p.vinyl);
    if (matByName.mat_turntable_lid_glass) matByName.mat_turntable_lid_glass.color.set(p.glass);
    if (matByName.mat_turntable_led) {
      matByName.mat_turntable_led.color.set(lHex);
      setDayEmissive(matByName.mat_turntable_led, lHex, 0.24);
      setNightEmissive(matByName.mat_turntable_led, lHex, 1.45);
    }
  });

  // 1. Primary Plinth & Isolation Damper Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('turntable_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.024 * S, L.deckPlateH, L.plinthD - 0.024 * S, 0.008 * S, 2, 2.4));
  const deckPlate = markNamedPart(makeMesh('turntable_deck_plate', deckPlateGeo, matDeck));
  deckPlate.position.set(0, L.deckY + L.deckPlateH * 0.5, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, 0.005 * S],
    [L.rFoot * 0.92, L.footH * 0.65],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 18);
  const footRingGeo = makeLatheProfile([
    [L.rFoot * 0.90, L.footH * 0.28],
    [L.rFoot * 1.05, L.footH * 0.34],
    [L.rFoot * 1.05, L.footH * 0.62],
    [L.rFoot * 0.90, L.footH * 0.66]
  ], 18);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.064 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.062 * S);
      const foot = makeMesh(`isolation_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`isolation_ring_${tag}`, footRingGeo, matTrim);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Front Hi-Fi Nameplate, Headphone Jack & Rear I/O Panel (4-View Polish)
  const matFrontBadge = makeCanvasDecal('mat_turntable_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIRECT DRIVE 33/45', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('turntable_front_badge', plinthMesh, matFrontBadge, [0.175 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [-L.plinthW * 0.14, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontJackBezel = makeMesh('front_phones_jack', makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.009 * S], [0.006 * S, 0.009 * S], [0.006 * S, 0.003 * S], [0, 0.003 * S]
  ], 14), matTrim);
  frontJackBezel.rotation.x = Math.PI * 0.5;
  frontJackBezel.position.set(L.plinthW * 0.30, L.footH + L.plinthH * 0.48, L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(frontJackBezel);

  const rearPanelGeo = makeRecessedPanel(0.18 * S, 0.048 * S, 0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_io_panel', rearPanelGeo, matRubber));
  rearPanel.position.set(-L.plinthW * 0.16, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0.006 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  for (const [idx, ox, matRing] of [[1, -0.042 * S, matRcaRed], [2, -0.014 * S, matRcaWhite]]) {
    const rca = makeMesh(`rear_rca_jack_${idx}`, rcaGeo, matRing);
    rca.rotation.x = -Math.PI * 0.5;
    rca.position.set(-L.plinthW * 0.16 + ox, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rca);
  }
  const gndScrew = makeMesh('rear_gnd_thumbscrew', rcaGeo, matTrim);
  gndScrew.rotation.x = -Math.PI * 0.5;
  gndScrew.position.set(-L.plinthW * 0.16 + 0.018 * S, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(gndScrew);
  rcaGeo.dispose();

  const acPortGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const acPort = makeMesh('rear_ac_socket', acPortGeo, matDeck);
  acPort.position.set(-L.plinthW * 0.16 + 0.056 * S, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(acPort);
  acPortGeo.dispose();

  // 3. Spinning Platter, Rubber Slipmat & Grooved Vinyl Record (platter_pivot)
  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [L.platterX, L.deckSurfaceY + 0.002 * S, L.platterZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rPlatter * 0.88, -0.006 * S],
    [L.rPlatter * 1.02, 0.002 * S],
    [L.rPlatter * 1.00, L.platterH * 0.45],
    [L.rPlatter * 0.96, L.platterH],
    [0, L.platterH]
  ], 36);
  const platterMesh = markNamedPart(makeMesh('aluminum_platter', platterGeo, matDeck));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const slipMatGeo = makeLatheProfile([
    [0, L.platterH],
    [L.rPlatter * 0.93, L.platterH],
    [L.rPlatter * 0.92, L.platterH + 0.004 * S],
    [0, L.platterH + 0.004 * S]
  ], 32);
  const slipMat = makeMesh('rubber_slipmat', slipMatGeo, matRubber);
  platterPivot.add(slipMat);
  slipMatGeo.dispose();

  const vinylBaseY = L.platterH + 0.004 * S;
  const vinylGeo = makeLatheProfile([
    [0, vinylBaseY],
    [L.rVinyl, vinylBaseY],
    [L.rVinyl, vinylBaseY + L.vinylH * 0.72],
    [L.rVinyl * 0.97, vinylBaseY + L.vinylH],
    [L.rVinyl * 0.36, vinylBaseY + L.vinylH],
    [L.rVinyl * 0.34, vinylBaseY + L.vinylH + 0.0015 * S],
    [0, vinylBaseY + L.vinylH + 0.0015 * S]
  ], 40);
  const vinylDisc = markNamedPart(makeMesh('vinyl_record_disc', vinylGeo, matVinyl));
  platterPivot.add(vinylDisc);
  vinylGeo.dispose();

  const matVinylLabel = makeCanvasDecal('mat_vinyl_record_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIDE A', cx, cy - 42, w * 0.62);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('33 RPM · STEREO', cx, cy + 48, w * 0.68);
    ctx2d.fillStyle = '#181B20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.04 });
  const labelDia = L.rVinyl * 0.66;
  mountSurfaceDecal('vinyl_record_label', vinylDisc, matVinylLabel, [labelDia, labelDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: platterPivot
  });

  const weightGeo = makeLatheProfile([
    [0, vinylBaseY + L.vinylH - 0.001 * S],
    [0.024 * S, vinylBaseY + L.vinylH - 0.001 * S],
    [0.026 * S, vinylBaseY + L.vinylH + 0.012 * S],
    [0.019 * S, vinylBaseY + L.vinylH + 0.022 * S],
    [L.rSpindle, vinylBaseY + L.vinylH + 0.024 * S],
    [L.rSpindle, vinylBaseY + L.vinylH + 0.036 * S],
    [0, vinylBaseY + L.vinylH + 0.038 * S]
  ], 20);
  const spindleWeight = markNamedPart(makeMesh('record_stabilizer_puck', weightGeo, matTrim));
  platterPivot.add(spindleWeight);
  weightGeo.dispose();

  // 4. Strobe Illuminator & Right-Side Controls (Start/Stop, Pitch Fader, Speed Knob)
  const strobeTowerGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.016 * S, -0.006 * S],
    [0.015 * S, 0.026 * S],
    [0.012 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 14);
  const strobeX = L.platterX - L.rPlatter * 0.88;
  const strobeZ = L.platterZ + L.rPlatter * 0.72;
  const strobeTower = markNamedPart(makeMesh('strobe_lamp_tower', strobeTowerGeo, matRubber));
  strobeTower.position.set(strobeX, L.deckSurfaceY, strobeZ);
  animGroup.add(strobeTower);
  strobeTowerGeo.dispose();

  const strobeLensGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const strobeLens = makeMesh('strobe_lamp_lens', strobeLensGeo, matLed, false);
  strobeLens.position.set(strobeX + 0.007 * S, L.deckSurfaceY + 0.021 * S, strobeZ - 0.006 * S);
  animGroup.add(strobeLens);
  strobeLensGeo.dispose();

  const ctrlBayX = L.plinthW * 0.34;
  const ctrlBayZ = L.plinthD * 0.25;
  const ctrlBayGeo = makeRecessedPanel(0.115 * S, 0.014 * S, 0.135 * S, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
  const ctrlBay = markNamedPart(makeMesh('control_panel_bay', ctrlBayGeo, matRubber));
  ctrlBay.position.set(ctrlBayX, L.deckSurfaceY + 0.005 * S, ctrlBayZ);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.4));
  const startBtn = markNamedPart(makeMesh('start_stop_button', startBtnGeo, matDeck));
  startBtn.position.set(ctrlBayX - 0.026 * S, L.deckSurfaceY + 0.012 * S, ctrlBayZ + 0.034 * S);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const startLedGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const startLed = makeMesh('start_status_led', startLedGeo, matLed, false);
  startLed.position.set(ctrlBayX - 0.026 * S, L.deckSurfaceY + 0.019 * S, ctrlBayZ + 0.034 * S);
  animGroup.add(startLed);
  startLedGeo.dispose();

  const pitchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const pitchCap = markNamedPart(makeMesh('pitch_fader_cap', pitchCapGeo, matTrim));
  pitchCap.position.set(ctrlBayX + 0.026 * S, L.deckSurfaceY + 0.014 * S, ctrlBayZ - 0.008 * S);
  animGroup.add(pitchCap);
  pitchCapGeo.dispose();

  const rKnob = 0.017 * S;
  const speedKnobGeo = makeLatheProfile([
    [0, -0.004 * S],
    [rKnob, -0.004 * S],
    [rKnob, 0.016 * S],
    [rKnob * 0.86, 0.020 * S],
    [0, 0.020 * S]
  ], 18);
  const speedKnob = markNamedPart(makeMesh('speed_selector_knob', speedKnobGeo, matTrim));
  speedKnob.position.set(ctrlBayX - 0.026 * S, L.deckSurfaceY + 0.008 * S, ctrlBayZ - 0.028 * S);
  animGroup.add(speedKnob);
  speedKnobGeo.dispose();

  // 5. Tonearm Gimbal Pedestal & Articulated S-Curve Tonearm (tonearm_pivot)
  const gimbalBaseGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rGimbal * 1.05, -0.008 * S],
    [L.rGimbal, 0.014 * S],
    [L.rGimbal * 0.72, 0.026 * S],
    [L.rGimbal * 0.52, 0.044 * S],
    [0, 0.044 * S]
  ], 24);
  const gimbalBase = markNamedPart(makeMesh('tonearm_gimbal_base', gimbalBaseGeo, matRubber));
  gimbalBase.position.set(L.armBaseX, L.deckSurfaceY, L.armBaseZ);
  animGroup.add(gimbalBase);
  gimbalBaseGeo.dispose();

  const gimbalRingGeo = makeLatheProfile([
    [L.rGimbal * 0.56, 0.022 * S],
    [L.rGimbal * 0.80, 0.024 * S],
    [L.rGimbal * 0.80, 0.036 * S],
    [L.rGimbal * 0.56, 0.038 * S]
  ], 20);
  const gimbalRing = makeMesh('tonearm_gimbal_collar', gimbalRingGeo, matTrim);
  gimbalRing.position.set(L.armBaseX, L.deckSurfaceY, L.armBaseZ);
  animGroup.add(gimbalRing);
  gimbalRingGeo.dispose();

  const restPost = makeStrutBetween(
    'tonearm_rest_post',
    [L.armBaseX - 0.014 * S, L.deckSurfaceY - 0.006 * S, L.armBaseZ + 0.095 * S],
    [L.armBaseX - 0.014 * S, L.deckSurfaceY + 0.044 * S, L.armBaseZ + 0.095 * S],
    [0.006 * S, 0.005 * S],
    matRubber,
    { parent: animGroup }
  );
  restPost.castShadow = true;

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.armBaseX, L.deckSurfaceY + 0.048 * S, L.armBaseZ], {
    role: 'tonearm_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-30, 12] }
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', { rot: [0, -0.34, 0] });

  const gimbalYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  const gimbalYoke = makeMesh('tonearm_gimbal_yoke', gimbalYokeGeo, matDeck);
  tonearmOffset.add(gimbalYoke);
  gimbalYokeGeo.dispose();

  const wandGeo = makeTaperedTube([
    [0, 0.002 * S, -0.062 * S],
    [0, 0.002 * S, 0.0],
    [0.010 * S, 0.001 * S, 0.085 * S],
    [-0.006 * S, -0.002 * S, 0.160 * S],
    [-0.028 * S, -0.006 * S, 0.212 * S]
  ], [0.0055 * S, 0.0052 * S, 0.0046 * S, 0.0042 * S, 0.0040 * S], 22, 10, { capEnds: true });
  const wandMesh = markNamedPart(makeMesh('tonearm_s_wand', wandGeo, matDeck));
  tonearmOffset.add(wandMesh);
  wandGeo.dispose();

  const rWeight = 0.016 * S;
  const counterGeo = makeLatheProfile([
    [0, -0.024 * S],
    [rWeight * 0.92, -0.024 * S],
    [rWeight, -0.018 * S],
    [rWeight, 0.018 * S],
    [rWeight * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const counterMesh = markNamedPart(makeMesh('tonearm_counterweight', counterGeo, matTrim));
  counterMesh.rotation.x = Math.PI * 0.5;
  counterMesh.position.set(0, 0.002 * S, -0.052 * S);
  tonearmOffset.add(counterMesh);
  counterGeo.dispose();

  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.4));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matRubber));
  headshell.position.set(-0.036 * S, -0.008 * S, 0.228 * S);
  headshell.rotation.y = -0.34;
  tonearmOffset.add(headshell);
  headshellGeo.dispose();

  const cartridgeGeo = makeRoundedBox(0.016 * S, 0.011 * S, 0.024 * S, 0.002 * S, 1, 2.2);
  const cartridge = makeMesh('tonearm_cartridge', cartridgeGeo, matTrim);
  cartridge.position.set(-0.037 * S, -0.015 * S, 0.230 * S);
  cartridge.rotation.y = -0.34;
  tonearmOffset.add(cartridge);
  cartridgeGeo.dispose();

  // 6. Rear Hinges & Hinged Clear Acrylic Dust Cover (lid_pivot)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hBase = makeMesh(`rear_hinge_base_${sx > 0 ? 'l' : 'r'}`, hingeBaseGeo, matDeck);
    hBase.position.set(sx * L.plinthW * 0.31, L.deckY - 0.008 * S, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(hBase);
  }
  hingeBaseGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hLeaf = makeMesh(`lid_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matTrim);
    hLeaf.position.set(sx * L.plinthW * 0.31, 0.010 * S, 0.006 * S);
    lidOffset.add(hLeaf);
  }
  hingeLeafGeo.dispose();

  let lidTopMesh = null;
  if (L.hasDustCover) {
    const sideH = L.lidH - L.lidWallT;
    const lidTopGeo = makeRoundedBox(L.lidW, L.lidWallT, L.lidD, 0.003 * S, 1, 2.4);
    lidTopMesh = markNamedPart(makeMesh('dust_cover_top', lidTopGeo, matGlass, false));
    lidTopMesh.position.set(0, L.lidH - L.lidWallT * 0.5, L.lidD * 0.5 + 0.004 * S);
    lidOffset.add(lidTopMesh);
    lidTopGeo.dispose();

    const lidFrontGeo = makeRoundedBox(L.lidW, sideH, L.lidWallT, 0.002 * S, 1, 2.4);
    const lidFront = makeMesh('dust_cover_front', lidFrontGeo, matGlass, false);
    lidFront.position.set(0, sideH * 0.5, L.lidD + 0.004 * S - L.lidWallT * 0.5);
    lidOffset.add(lidFront);

    const lidBack = makeMesh('dust_cover_back', lidFrontGeo, matGlass, false);
    lidBack.position.set(0, sideH * 0.5, 0.004 * S + L.lidWallT * 0.5);
    lidOffset.add(lidBack);
    lidFrontGeo.dispose();

    const lidSideGeo = makeRoundedBox(L.lidWallT, sideH, L.lidD - L.lidWallT * 2, 0.002 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sidePanel = makeMesh(`dust_cover_side_${sx > 0 ? 'l' : 'r'}`, lidSideGeo, matGlass, false);
      sidePanel.position.set(sx * (L.lidW * 0.5 - L.lidWallT * 0.5), sideH * 0.5, L.lidD * 0.5 + 0.004 * S);
      lidOffset.add(sidePanel);
    }
    lidSideGeo.dispose();

    const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    const liftLip = markNamedPart(makeMesh('dust_cover_lift_lip', liftLipGeo, matTrim));
    liftLip.position.set(0, 0.010 * S, L.lidD + 0.010 * S);
    lidOffset.add(liftLip);
    liftLipGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', platterPivot, [0, vinylBaseY + L.vinylH + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    L.hasDustCover ? lidOffset : animGroup,
    L.hasDustCover ? [0, L.lidH + 0.004 * S, L.lidD * 0.5 + 0.004 * S] : [0, L.deckSurfaceY + 0.04 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.deckSurfaceY + 0.004 * S, -L.plinthD * 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, deckPlate], {
    name: 'col_turntable_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (lidTopMesh) {
    addAutoCollider(lidTopMesh, {
      name: 'col_turntable_lid',
      type: 'box',
      parentNode: lidOffset,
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