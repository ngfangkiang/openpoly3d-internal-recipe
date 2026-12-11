// Asset: stage_drum_kit | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stage_drum_kit',
  name: 'Stage Drum Kit',
  pack: 'music_stage',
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
  affordances: ['music_instrument', 'seating_throne', 'articulated_pedals', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'drums', 'drum_kit', 'concert', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top center of the swivel drum throne cushion for a seated drummer',
    tabletop_center: 'Center of the snare drum batter head for drumsticks or small stage props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_rock',
      options: ['crimson_rock', 'cobalt_jazz', 'amber_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kitSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasDoubleToms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalPress: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.88,
      max: 1.12,
      step: 0.04
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Rock 5-Piece',
      values: { colorway: 'crimson_rock', accentColor: '', kitSpread: 1.0, hasDoubleToms: true, pedalPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jazz Bop Kit',
      values: { colorway: 'cobalt_jazz', accentColor: '', kitSpread: 0.85, hasDoubleToms: false, pedalPress: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Arena Vintage Kit',
      values: { colorway: 'amber_vintage', accentColor: '', kitSpread: 1.20, hasDoubleToms: true, pedalPress: 0.6, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Live Encore Stage Mode',
      values: { colorway: 'crimson_rock', accentColor: '#00E5FF', kitSpread: 1.05, hasDoubleToms: true, pedalPress: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Club Studio 4-Piece',
      values: { colorway: 'cobalt_jazz', accentColor: '#FF9E2C', kitSpread: 0.95, hasDoubleToms: false, pedalPress: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_electric_guitar_amp',
    'studio_vocal_mic_stand',
    'concert_stage_monitor_wedge',
    'synthesizer_keyboard_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_rock', 'cobalt_jazz', 'amber_vintage'], 'crimson_rock');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kitSpread = clamp(options.kitSpread, 0.85, 1.20, 1.0);
  const hasDoubleToms = options.hasDoubleToms !== undefined ? Boolean(options.hasDoubleToms) : true;
  const pedalPress = clamp(options.pedalPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.88, 1.12, 1.0);

  setAppliedOptions({ colorway, accentColor, kitSpread, hasDoubleToms, pedalPress, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_rock:  { shell: '#B8293D', rug: '#2B303A', rugTrim: '#525964', wood: '#9C6B3F', brass: '#D8A644', leather: '#262A32', glow: '#FF3B6B' },
    cobalt_jazz:   { shell: '#275CB8', rug: '#333945', rugTrim: '#636D7E', wood: '#B88450', brass: '#E0B24C', leather: '#3A281E', glow: '#00E5FF' },
    amber_vintage: { shell: '#C4762B', rug: '#4A382B', rugTrim: '#7D6048', wood: '#6E4726', brass: '#CFA03E', leather: '#4B2E1E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_rock;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rugH = 0.018 * S;
  const rKick = 0.285 * S;
  const kickD = 0.45 * S;
  const kickY = rugH + rKick + 0.022 * S;
  const kickZ = 0.20 * S;
  const snareX = 0.33 * kitSpread * S;
  const snareY = 0.65 * S;
  const snareZ = -0.22 * S;
  const rSnare = 0.175 * S;
  const snareH = 0.14 * S;
  const floorX = -0.45 * kitSpread * S;
  const floorZ = -0.18 * S;
  const rFloorTom = 0.21 * S;
  const floorTomH = 0.41 * S;
  const floorTomY = rugH + 0.20 * S + floorTomH * 0.5;
  const hihatX = 0.57 * kitSpread * S;
  const hihatZ = -0.02 * S;
  const hihatY = 0.90 * S;
  const rHiHat = 0.175 * S;
  const rideX = -0.58 * kitSpread * S;
  const rideZ = 0.18 * S;
  const rideY = 1.02 * S;
  const rRide = 0.245 * S;
  const crashLX = 0.54 * kitSpread * S;
  const crashLZ = 0.30 * S;
  const crashLY = 1.14 * S;
  const rCrash = 0.205 * S;
  const crashRX = -0.35 * kitSpread * S;
  const crashRZ = 0.44 * S;
  const crashRY = 1.24 * S;
  const throneZ = -0.62 * S;
  const throneY = 0.48 * S;
  const rThrone = 0.175 * S;

  const L = strictLayout({
    S, kitSpread, rugW: 1.72 * kitSpread * S, rugD: 1.66 * S, rugH,
    rKick, kickD, kickY, kickZ,
    snareX, snareY, snareZ, rSnare, snareH,
    floorX, floorZ, rFloorTom, floorTomH, floorTomY,
    hihatX, hihatZ, hihatY, rHiHat,
    rideX, rideZ, rideY, rRide,
    crashLX, crashLZ, crashLY, rCrash,
    crashRX, crashRZ, crashRY,
    throneZ, throneY, rThrone,
    rTomHigh: 0.145 * S, rTomMid: 0.165 * S, tomH: 0.21 * S,
    hihatSlide: 0.036 * S
  });

  const matShell = makeMat('mat_kit_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.18, clearcoat: 0.45, clearcoatRoughness: 0.18, weathering: roleProfile.weatheringPreset
  });
  const matHead = makeMat('mat_kit_head', 'secondary_trim', { color: '#F3EEE4', roughness: 0.68, metalness: 0.02 });
  const matChrome = makeMat('mat_kit_chrome', 'metal_hardware', { color: '#C6D0DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matBrass = makeMat('mat_kit_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
  const matWood = makeMat('mat_kit_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matRug = makeMat('mat_kit_rug', 'cloth_accent', { color: pal.rug, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
  const matRugTrim = makeMat('mat_kit_rug_trim', 'secondary_trim', { color: pal.rugTrim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
  const matRubber = makeMat('mat_kit_rubber', 'secondary_trim', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
  const matLeather = makeMat('mat_kit_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
  const matGlow = makeMat('mat_kit_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_rock;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kit_shell) matByName.mat_kit_shell.color.set(p.shell);
    if (matByName.mat_kit_rug) matByName.mat_kit_rug.color.set(p.rug);
    if (matByName.mat_kit_rug_trim) matByName.mat_kit_rug_trim.color.set(p.rugTrim);
    if (matByName.mat_kit_wood) matByName.mat_kit_wood.color.set(p.wood);
    if (matByName.mat_kit_brass) matByName.mat_kit_brass.color.set(p.brass);
    if (matByName.mat_kit_leather) matByName.mat_kit_leather.color.set(p.leather);
    if (matByName.mat_kit_glow) {
      matByName.mat_kit_glow.color.set(g);
      setDayEmissive(matByName.mat_kit_glow, g, 0.20);
      setNightEmissive(matByName.mat_kit_glow, g, 1.45);
    }
  });

  const makeDrumShellGeo = (r, h, seg = 18) => makeLatheProfile([
    [0, -h * 0.5], [r * 0.96, -h * 0.5], [r, -h * 0.46],
    [r, h * 0.46], [r * 0.96, h * 0.5], [0, h * 0.5]
  ], seg);

  const makeRimGeo = (r, rimH, thick, seg = 18) => makeLatheProfile([
    [r - thick * 0.3, -rimH * 0.5], [r + thick, -rimH * 0.5],
    [r + thick, rimH * 0.5], [r - thick * 0.3, rimH * 0.5],
    [r - thick * 0.3, -rimH * 0.5]
  ], seg);

  const makeCymbalGeo = (r, seg = 20) => makeLatheProfile([
    [0, 0.022 * S], [r * 0.16, 0.020 * S], [r * 0.24, 0.008 * S],
    [r * 0.62, 0.003 * S], [r, -0.004 * S], [r, -0.008 * S],
    [r * 0.62, -0.001 * S], [r * 0.22, 0.003 * S], [0, 0.015 * S]
  ], seg);

  const buildTripodBase = (prefix, cx, cz, legSpan, collarY, topY, rCol = 0.012 * S) => {
    const colGeo = makeLatheProfile([
      [0, L.rugH + 0.08 * S], [rCol * 1.15, L.rugH + 0.08 * S],
      [rCol * 1.15, collarY + 0.05 * S], [rCol * 0.85, collarY + 0.06 * S],
      [rCol * 0.85, topY], [0, topY]
    ], 10);
    const col = makeMesh(`${prefix}_column`, colGeo, matChrome);
    col.position.set(cx, 0, cz);
    animGroup.add(col);
    colGeo.dispose();

    const collar = makeMesh(`${prefix}_collar`, makeRoundedBox(rCol * 3.4, 0.036 * S, rCol * 3.4, 0.006 * S, 1, 2.5), matRubber);
    collar.position.set(cx, collarY, cz);
    animGroup.add(collar);

    const footGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const fx = cx + Math.cos(ang) * legSpan;
      const fz = cz + Math.sin(ang) * legSpan;
      makeStrutBetween(`${prefix}_leg_${i + 1}`, [cx, collarY, cz], [fx, L.rugH + 0.010 * S, fz], 0.0085 * S, matChrome, { parent: animGroup, embed: 0.010 * S });
      const foot = makeMesh(`${prefix}_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(fx, L.rugH + 0.009 * S, fz);
      foot.rotation.y = -ang;
      animGroup.add(foot);
    }
    footGeo.dispose();
  };

  // 1. Acoustic Stage Rug & Front LED Accent Strip
  const rugBorder = makeMesh('stage_rug_border', makeRoundedBox(L.rugW, L.rugH, L.rugD, 0.014 * S, 2, 2.5), matRugTrim);
  rugBorder.position.set(0, L.rugH * 0.5, -0.06 * S);
  const rugInner = markNamedPart(makeMesh('stage_rug_mat', makeRoundedBox(L.rugW - 0.08 * S, L.rugH * 0.65, L.rugD - 0.08 * S, 0.010 * S, 2, 2.5), matRug));
  rugInner.position.set(0, L.rugH * 0.72, -0.06 * S);
  const ledBarFrame = makeMesh('stage_led_bar_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matRubber);
  ledBarFrame.position.set(0, L.rugH + 0.010 * S, L.rugD * 0.5 - 0.12 * S);
  const ledBarCore = makeMesh('stage_led_bar_core', makeRoundedBox(0.50 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
  ledBarCore.position.set(0, L.rugH + 0.012 * S, L.rugD * 0.5 - 0.104 * S);
  animGroup.add(rugBorder, rugInner, ledBarFrame, ledBarCore);

  // 2. Hero Bass Drum (Kick) + Resonant Front Decal + Spurs + Lugs
  const kickShellGeo = makeDrumShellGeo(L.rKick, L.kickD, 22);
  const kickShell = markNamedPart(makeMesh('bass_drum_shell', kickShellGeo, matShell));
  kickShell.rotation.x = Math.PI * 0.5;
  kickShell.position.set(0, L.kickY, L.kickZ);
  animGroup.add(kickShell);
  kickShellGeo.dispose();

  const kickHeadGeo = makeLatheProfile([[0, -0.008 * S], [L.rKick * 0.96, -0.008 * S], [L.rKick * 0.96, 0.008 * S], [0, 0.008 * S]], 20);
  const kickFrontHead = markNamedPart(makeMesh('bass_drum_front_head', kickHeadGeo, matHead));
  kickFrontHead.rotation.x = Math.PI * 0.5;
  kickFrontHead.position.set(0, L.kickY, L.kickZ + L.kickD * 0.5 + 0.002 * S);
  const kickRearHead = makeMesh('bass_drum_rear_head', kickHeadGeo, matHead);
  kickRearHead.rotation.x = Math.PI * 0.5;
  kickRearHead.position.set(0, L.kickY, L.kickZ - L.kickD * 0.5 - 0.002 * S);
  animGroup.add(kickFrontHead, kickRearHead);
  kickHeadGeo.dispose();

  const kickHoopGeo = makeRimGeo(L.rKick, 0.042 * S, 0.016 * S, 22);
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const hoop = makeMesh(`bass_drum_hoop_${tag}`, kickHoopGeo, matWood);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, L.kickY, L.kickZ + sz * (L.kickD * 0.5 - 0.006 * S));
    animGroup.add(hoop);
  }
  kickHoopGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8 + Math.PI / 8;
    const lx = Math.cos(a) * (L.rKick + 0.008 * S);
    const ly = L.kickY + Math.sin(a) * (L.rKick + 0.008 * S);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const lug = makeMesh(`bass_lug_${i + 1}_${tag}`, lugGeo, matChrome);
      lug.position.set(lx, ly, L.kickZ + sz * (L.kickD * 0.34));
      lug.rotation.z = a;
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`bass_spur_${tag}`, [sgn * (L.rKick * 0.88), L.kickY - L.rKick * 0.36, L.kickZ + 0.06 * S], [sgn * (L.rKick + 0.14 * S), L.rugH + 0.008 * S, L.kickZ + 0.16 * S], 0.010 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
    const spurFoot = makeMesh(`bass_spur_foot_${tag}`, makeRoundedBox(0.032 * S, 0.020 * S, 0.032 * S, 0.006 * S, 1, 2.5), matRubber);
    spurFoot.position.set(sgn * (L.rKick + 0.14 * S), L.rugH + 0.010 * S, L.kickZ + 0.16 * S);
    animGroup.add(spurFoot);
  }

  const matKickDecal = makeCanvasDecal('mat_kick_head_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F3EEE4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#262A32';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262A32';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULSE', w * 0.5, h * 0.38, w * 0.68);
    ctx2d.fillStyle = '#B8293D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STAGE SERIES', w * 0.5, h * 0.52, w * 0.62);
    ctx2d.fillStyle = '#181B20';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.67, h * 0.68, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C6D0DC';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('bass_front_logo', kickFrontHead, matKickDecal, [L.rKick * 1.68, L.rKick * 1.68], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Articulated Kick Pedal & Beater Assembly (hinge_mechanism)
  const pedalZ = L.kickZ - L.kickD * 0.5 - 0.06 * S;
  const pedalBase = markNamedPart(makeMesh('kick_pedal_base', makeRoundedBox(0.11 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.5), matRubber));
  pedalBase.position.set(0, L.rugH + 0.007 * S, pedalZ - 0.10 * S);
  animGroup.add(pedalBase);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(`kick_pedal_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.045 * S, L.rugH + 0.012 * S, pedalZ - 0.02 * S], [sgn * 0.045 * S, L.rugH + 0.145 * S, pedalZ - 0.02 * S], 0.009 * S, matChrome, { parent: animGroup, embed: 0.010 * S });
  }
  makeStrutBetween('kick_pedal_axle', [-0.048 * S, L.rugH + 0.135 * S, pedalZ - 0.02 * S], [0.048 * S, L.rugH + 0.135 * S, pedalZ - 0.02 * S], 0.007 * S, matChrome, { parent: animGroup, embed: 0.006 * S });

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_kick_pivot', animGroup, [0, L.rugH + 0.016 * S, pedalZ - 0.20 * S], {
    role: 'pedal_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-22, 0] }, defaultOpenRatio: pedalPress
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_kick_offset', { rot: [-0.30 + pedalPress * 0.24, 0, 0] });
  const footboard = makeMesh('kick_pedal_board', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.012 * S, 0.19 * S, 0.005 * S, 1, 2.5)), matChrome);
  footboard.position.set(0, 0.008 * S, 0.095 * S);
  pedalOff.add(footboard);

  const beaterPivot = markNamedPart(mountPivotAtLocal('beater_pivot', animGroup, [0, L.rugH + 0.135 * S, pedalZ - 0.02 * S], {
    role: 'beater_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 36] }, defaultOpenRatio: pedalPress
  }));
  const beaterOff = makeOffsetGroup(beaterPivot, 'beater_offset', { rot: [-0.36 + pedalPress * 0.56, 0, 0] });
  makeStrutBetween('kick_beater_shaft', [0, 0, 0], [0, 0.15 * S, 0], 0.005 * S, matChrome, { parent: beaterOff, embed: 0.008 * S });
  const beaterHead = makeMesh('kick_beater_head', makeRoundedBox(0.036 * S, 0.042 * S, 0.036 * S, 0.012 * S, 2, 2.2), matHead);
  beaterHead.position.set(0, 0.158 * S, 0.006 * S);
  beaterOff.add(beaterHead);

  // 4. Mounted Rack Toms (1 or 2 via hasDoubleToms)
  const mountBlock = makeMesh('tom_mount_block', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.5)), matChrome);
  mountBlock.position.set(0, L.kickY + L.rKick - 0.004 * S, L.kickZ + 0.01 * S);
  animGroup.add(mountBlock);

  const tomStemTopY = L.kickY + L.rKick + 0.17 * S;
  makeStrutBetween('tom_mount_stem', [0, L.kickY + L.rKick - 0.01 * S, L.kickZ + 0.01 * S], [0, tomStemTopY, L.kickZ + 0.01 * S], 0.013 * S, matChrome, { parent: animGroup, embed: 0.015 * S });

  const buildDrumUnit = (name, r, h, pos, rotXYZ, isSnare = false) => {
    const grp = makeOffsetGroup(animGroup, `${name}_group`, { rot: rotXYZ, pos });
    const shGeo = makeDrumShellGeo(r, h, 18);
    const shell = markNamedPart(makeMesh(`${name}_shell`, shGeo, isSnare ? matChrome : matShell));
    grp.add(shell);
    shGeo.dispose();

    const hdGeo = makeLatheProfile([[0, -0.005 * S], [r * 0.96, -0.005 * S], [r * 0.96, 0.005 * S], [0, 0.005 * S]], 18);
    const topHd = makeMesh(`${name}_top_head`, hdGeo, matHead);
    topHd.position.y = h * 0.5 + 0.002 * S;
    const botHd = makeMesh(`${name}_bot_head`, hdGeo, matHead);
    botHd.position.y = -h * 0.5 - 0.002 * S;
    grp.add(topHd, botHd);
    hdGeo.dispose();

    const rmGeo = makeRimGeo(r, 0.022 * S, 0.011 * S, 18);
    for (const [rTag, sy] of [['top', 1], ['bot', -1]]) {
      const rim = makeMesh(`${name}_rim_${rTag}`, rmGeo, matChrome);
      rim.position.y = sy * (h * 0.5 - 0.003 * S);
      grp.add(rim);
    }
    rmGeo.dispose();

    const tLugGeo = makeRoundedBox(0.016 * S, h * 0.48, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const lg = makeMesh(`${name}_lug_${i + 1}`, tLugGeo, matChrome);
      lg.position.set(Math.cos(a) * (r + 0.005 * S), 0, Math.sin(a) * (r + 0.005 * S));
      lg.rotation.y = -a;
      grp.add(lg);
    }
    tLugGeo.dispose();
    return grp;
  };

  const tomHighPos = hasDoubleToms ? [0.165 * S, tomStemTopY + 0.08 * S, L.kickZ - 0.06 * S] : [0.06 * S, tomStemTopY + 0.07 * S, L.kickZ - 0.05 * S];
  makeStrutBetween('tom_high_arm', [0, tomStemTopY - 0.01 * S, L.kickZ + 0.01 * S], tomHighPos, 0.010 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
  buildDrumUnit('rack_tom_high', L.rTomHigh, L.tomH, tomHighPos, [-0.38, 0.14, 0]);

  if (hasDoubleToms) {
    const tomMidPos = [-0.185 * S, tomStemTopY + 0.06 * S, L.kickZ - 0.04 * S];
    makeStrutBetween('tom_mid_arm', [0, tomStemTopY - 0.01 * S, L.kickZ + 0.01 * S], tomMidPos, 0.010 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
    buildDrumUnit('rack_tom_mid', L.rTomMid, L.tomH * 1.08, tomMidPos, [-0.34, -0.16, 0]);
  }

  // 5. Snare Drum + Tripod Basket Stand + Drumsticks
  buildTripodBase('snare_stand', L.snareX, L.snareZ, 0.19 * S, L.rugH + 0.14 * S, L.snareY - L.snareH * 0.5 - 0.03 * S);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    makeStrutBetween(`snare_basket_arm_${i + 1}`,
      [L.snareX, L.snareY - L.snareH * 0.5 - 0.04 * S, L.snareZ],
      [L.snareX + Math.cos(a) * L.rSnare * 0.96, L.snareY - L.snareH * 0.5 + 0.01 * S, L.snareZ + Math.sin(a) * L.rSnare * 0.96],
      0.006 * S, matChrome, { parent: animGroup, embed: 0.008 * S });
  }
  const snareGrp = buildDrumUnit('snare_drum', L.rSnare, L.snareH, [L.snareX, L.snareY, L.snareZ], [-0.10, 0, -0.05], true);

  const stickGeo = makeLatheProfile([
    [0, -0.17 * S], [0.0075 * S, -0.165 * S], [0.0072 * S, 0.06 * S],
    [0.0042 * S, 0.145 * S], [0.0068 * S, 0.165 * S], [0, 0.175 * S]
  ], 8);
  for (const [idx, ox, oz, ry] of [[1, -0.03 * S, 0.01 * S, 0.42 + (rand() - 0.5) * 0.06], [2, 0.04 * S, -0.02 * S, -0.28 + (rand() - 0.5) * 0.06]]) {
    const stick = makeMesh(`drumstick_${idx}`, stickGeo, matWood);
    stick.rotation.set(Math.PI * 0.5, 0, ry);
    stick.position.set(ox, L.snareH * 0.5 + 0.012 * S, oz);
    snareGrp.add(stick);
  }
  stickGeo.dispose();

  // 6. Floor Tom + 3 Chrome Legs
  buildDrumUnit('floor_tom', L.rFloorTom, L.floorTomH, [L.floorX, L.floorTomY, L.floorZ], [-0.04, 0, 0.04]);
  const ftFootGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + 0.4;
    const tx = L.floorX + Math.cos(a) * (L.rFloorTom + 0.012 * S);
    const tz = L.floorZ + Math.sin(a) * (L.rFloorTom + 0.012 * S);
    const bx = L.floorX + Math.cos(a) * (L.rFloorTom + 0.042 * S);
    const bz = L.floorZ + Math.sin(a) * (L.rFloorTom + 0.042 * S);
    makeStrutBetween(`floor_tom_leg_${i + 1}`, [tx, L.floorTomY + 0.04 * S, tz], [bx, L.rugH + 0.010 * S, bz], 0.0075 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
    const ftFoot = makeMesh(`floor_tom_foot_${i + 1}`, ftFootGeo, matRubber);
    ftFoot.position.set(bx, L.rugH + 0.010 * S, bz);
    animGroup.add(ftFoot);
  }
  ftFootGeo.dispose();

  // 7. Hi-Hat Stand + Articulated Prismatic Top Cymbal
  buildTripodBase('hihat_stand', L.hihatX, L.hihatZ, 0.19 * S, L.rugH + 0.15 * S, L.hihatY + 0.09 * S, 0.010 * S);
  const hhPedal = makeMesh('hihat_pedal_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.18 * S, 0.004 * S, 1, 2.5)), matChrome);
  hhPedal.position.set(L.hihatX - 0.03 * S, L.rugH + 0.032 * S, L.hihatZ - 0.11 * S);
  hhPedal.rotation.set(-0.24 + pedalPress * 0.16, 0.35, 0);
  animGroup.add(hhPedal);

  const hhCymGeo = makeCymbalGeo(L.rHiHat, 20);
  const hhBot = markNamedPart(makeMesh('hihat_cymbal_bottom', hhCymGeo, matBrass));
  hhBot.rotation.x = Math.PI;
  hhBot.position.set(L.hihatX, L.hihatY - 0.008 * S, L.hihatZ);
  animGroup.add(hhBot);

  const hhTopPivot = markNamedPart(mountPivotAtLocal('hihat_top_pivot', animGroup, [L.hihatX, L.hihatY + L.hihatSlide, L.hihatZ], {
    role: 'hihat_slide', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [-L.hihatSlide, 0] }, defaultOpenRatio: pedalPress
  }));
  const hhTopOff = makeOffsetGroup(hhTopPivot, 'hihat_top_offset', { pos: [0, -pedalPress * (L.hihatSlide - 0.006 * S), 0] });
  const hhTop = markNamedPart(makeMesh('hihat_cymbal_top', hhCymGeo, matBrass));
  const hhClutch = makeMesh('hihat_clutch', makeRoundedBox(0.026 * S, 0.038 * S, 0.026 * S, 0.005 * S, 1, 2.5), matChrome);
  hhClutch.position.y = 0.036 * S;
  hhTopOff.add(hhTop, hhClutch);
  hhCymGeo.dispose();

  // 8. Cymbal Boom Stands (Crash L, Ride R, Optional Extra Crash R)
  const buildBoomCymbal = (prefix, baseX, baseZ, cymX, cymY, cymZ, rCym, tiltX, tiltZ) => {
    const colTopY = cymY - 0.10 * S;
    buildTripodBase(prefix, baseX, baseZ, 0.21 * S, L.rugH + 0.16 * S, colTopY, 0.011 * S);
    const tilter = makeMesh(`${prefix}_tilter`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.5)), matChrome);
    tilter.position.set(baseX, colTopY, baseZ);
    animGroup.add(tilter);
    makeStrutBetween(`${prefix}_boom_arm`, [baseX, colTopY, baseZ], [cymX, cymY - 0.01 * S, cymZ], 0.0075 * S, matChrome, { parent: animGroup, embed: 0.012 * S });

    const cymGeo = makeCymbalGeo(rCym, 22);
    const cymMesh = markNamedPart(makeMesh(`${prefix}_cymbal`, cymGeo, matBrass));
    cymMesh.position.set(cymX, cymY, cymZ);
    cymMesh.rotation.set(tiltX, 0, tiltZ);
    const wingNut = makeMesh(`${prefix}_wingnut`, makeRoundedBox(0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5), matChrome);
    wingNut.position.set(0, 0.032 * S, 0);
    cymMesh.add(wingNut);
    animGroup.add(cymMesh);
    cymGeo.dispose();
  };

  buildBoomCymbal('crash_left', L.crashLX + 0.10 * S, L.crashLZ + 0.10 * S, L.crashLX, L.crashLY, L.crashLZ, L.rCrash, -0.24, -0.14);
  buildBoomCymbal('ride_right', L.rideX - 0.08 * S, L.rideZ + 0.10 * S, L.rideX, L.rideY, L.rideZ, L.rRide, -0.20, 0.18);
  if (hasDoubleToms) {
    buildBoomCymbal('crash_right', L.crashRX - 0.06 * S, L.crashRZ + 0.12 * S, L.crashRX, L.crashRY, L.crashRZ, L.rCrash * 0.92, -0.26, 0.12);
  }

  // 9. Ergonomic Swivel Drum Throne
  buildTripodBase('drum_throne', 0, L.throneZ, 0.21 * S, L.rugH + 0.13 * S, L.throneY - 0.08 * S, 0.016 * S);
  const thronePivot = markNamedPart(mountPivotAtLocal('throne_swivel_pivot', animGroup, [0, L.throneY - 0.08 * S, L.throneZ], {
    role: 'seat_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const cushionGeo = makeLatheProfile([
    [0, 0], [L.rThrone * 0.88, 0], [L.rThrone, 0.016 * S],
    [L.rThrone, 0.064 * S], [L.rThrone * 0.92, 0.080 * S], [0, 0.082 * S]
  ], 20);
  const cushion = markNamedPart(makeMesh('drum_throne_cushion', cushionGeo, matLeather));
  const cushionPiping = makeMesh('drum_throne_piping', makeRimGeo(L.rThrone, 0.014 * S, 0.006 * S, 20), matShell);
  cushionPiping.position.y = 0.068 * S;
  thronePivot.add(cushion, cushionPiping);
  cushionGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('seat_point', thronePivot, [0, 0.082 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [L.snareX, L.snareY + L.snareH * 0.5 + 0.008 * S, L.snareZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, { name: 'col_drum_kit_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(thronePivot, { name: 'col_drum_throne', type: 'box', parentNode: thronePivot, layer: 'prop' });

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