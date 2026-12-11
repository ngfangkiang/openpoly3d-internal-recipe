// Asset: snare_drum_on_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'snare_drum_on_stand',
  name: 'Snare Drum on Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'musical_instrument', 'adjustable_tilt', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'drum', 'snare', 'percussion', 'instrument', 'stand', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the coated batter head playing surface for strike VFX or resting sticks',
    top_stack: 'Top center of the snare drum head for stacking small stage props or dampener rings',
    slot_1: 'Accessory clamp mount on the vertical stand shaft for cowbells, tambourines, or stick holders'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_lacquer',
      options: ['crimson_lacquer', 'vintage_maple', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.165,
      min: 0.12,
      max: 0.23,
      step: 0.015
    },
    hasDrumsticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Crimson Stage Snare',
      values: { colorway: 'crimson_lacquer', accentColor: '', shellDepth: 0.165, hasDrumsticks: true, tiltAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Piccolo Snare',
      values: { colorway: 'midnight_chrome', accentColor: '', shellDepth: 0.12, hasDrumsticks: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deep Orchestral Snare',
      values: { colorway: 'vintage_maple', accentColor: '', shellDepth: 0.23, hasDrumsticks: true, tiltAmount: 0.35, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Live Gig Night Stage',
      values: { colorway: 'crimson_lacquer', accentColor: '#00E5FF', shellDepth: 0.18, hasDrumsticks: true, tiltAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Studio Snare',
      values: { colorway: 'vintage_maple', accentColor: '#FF9E2C', shellDepth: 0.21, hasDrumsticks: false, tiltAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'acoustic_bass_drum',
    'hi_hat_cymbal_stand',
    'drummer_padded_throne',
    'stage_wedge_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_lacquer', 'vintage_maple', 'midnight_chrome'], 'crimson_lacquer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellDepth = clamp(options.shellDepth, 0.12, 0.23, 0.165);
  const hasDrumsticks = options.hasDrumsticks !== undefined ? Boolean(options.hasDrumsticks) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, shellDepth, hasDrumsticks, tiltAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_lacquer: { shell: '#A82638', head: '#F4EFE6', chrome: '#C6D1DC', brass: '#D8A74A', rubber: '#282D35', wood: '#CFA572', glow: '#00E5FF' },
    vintage_maple:   { shell: '#B6773B', head: '#F3EBD8', chrome: '#BDC8D4', brass: '#E0B24F', rubber: '#2E2A28', wood: '#D9B582', glow: '#FF9E2C' },
    midnight_chrome: { shell: '#2E384A', head: '#EEF2F6', chrome: '#CFD9E3', brass: '#C7A052', rubber: '#1F232A', wood: '#C89E6C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rShell = 0.195 * S;
  const rHead = rShell - 0.008 * S;
  const rHoop = rShell + 0.013 * S;
  const shellH = shellDepth * S;
  const footH = 0.034 * S;
  const tripodSpread = 0.27 * S;
  const lowerCollarY = 0.13 * S;
  const upperCollarY = 0.34 * S;
  const midCollarY = 0.46 * S;
  const tiltPivotY = 0.545 * S;
  const drumBotLocalY = 0.088 * S;
  const drumMidLocalY = drumBotLocalY + shellH * 0.5;
  const drumTopLocalY = drumBotLocalY + shellH;

  const L = strictLayout({
    S, rShell, rHead, rHoop, shellH, footH, tripodSpread,
    lowerCollarY, upperCollarY, midCollarY, tiltPivotY,
    drumBotLocalY, drumMidLocalY, drumTopLocalY,
    hoopH: 0.026 * S,
    rOuterCol: 0.020 * S,
    rInnerCol: 0.014 * S,
    smooth: roleProfile.smoothness || 2.4
  });

  const matShell = makeMat('mat_snare_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.28, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matHead = makeMat('mat_snare_head', 'secondary_trim', {
    color: pal.head, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
  });
  const matChrome = makeMat('mat_snare_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_snare_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_snare_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_snare_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matLed = makeMat('mat_snare_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_snare_shell) matByName.mat_snare_shell.color.set(p.shell);
    if (matByName.mat_snare_head) matByName.mat_snare_head.color.set(p.head);
    if (matByName.mat_snare_chrome) matByName.mat_snare_chrome.color.set(p.chrome);
    if (matByName.mat_snare_brass) matByName.mat_snare_brass.color.set(p.brass);
    if (matByName.mat_snare_rubber) matByName.mat_snare_rubber.color.set(p.rubber);
    if (matByName.mat_snare_wood) matByName.mat_snare_wood.color.set(p.wood);
    if (matByName.mat_snare_led) {
      matByName.mat_snare_led.color.set(gHex);
      setDayEmissive(matByName.mat_snare_led, gHex, 0.22);
      setNightEmissive(matByName.mat_snare_led, gHex, 1.45);
    }
  });

  // ---- Primary Stand Base: Tripod Legs, Rubber Feet & Telescoping Column ----
  const standBaseGroup = animGroup;
  const colOuterGeo = makeLatheProfile([
    [0, L.lowerCollarY - 0.025 * S],
    [L.rOuterCol, L.lowerCollarY - 0.025 * S],
    [L.rOuterCol, L.midCollarY],
    [0, L.midCollarY]
  ], 14);
  const colOuter = markNamedPart(makeMesh('stand_column_lower', colOuterGeo, matChrome));
  standBaseGroup.add(colOuter);
  colOuterGeo.dispose();

  const colInnerGeo = makeLatheProfile([
    [0, L.midCollarY - 0.02 * S],
    [L.rInnerCol, L.midCollarY - 0.02 * S],
    [L.rInnerCol, L.tiltPivotY + 0.012 * S],
    [0, L.tiltPivotY + 0.012 * S]
  ], 14);
  const colInner = markNamedPart(makeMesh('stand_column_upper', colInnerGeo, matChrome));
  standBaseGroup.add(colInner);
  colInnerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.035 * S, 0.010 * S],
    [0.035 * S, 0.044 * S],
    [0.029 * S, 0.054 * S],
    [0, 0.054 * S]
  ], 14);
  const lowerCollar = markNamedPart(makeMesh('stand_collar_lower', collarGeo, matRubber));
  lowerCollar.position.set(0, L.lowerCollarY - 0.027 * S, 0);
  const upperCollar = markNamedPart(makeMesh('stand_collar_upper', collarGeo, matChrome));
  upperCollar.position.set(0, L.upperCollarY - 0.027 * S, 0);
  const midCollar = markNamedPart(makeMesh('stand_collar_height', collarGeo, matRubber));
  midCollar.position.set(0, L.midCollarY - 0.027 * S, 0);
  standBaseGroup.add(lowerCollar, upperCollar, midCollar);
  collarGeo.dispose();

  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const stemGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.032 * S], [0, 0.032 * S]], 8);
  for (const [wName, wY, wAng] of [
    ['stand_wingnut_tripod', L.upperCollarY, 0.52],
    ['stand_wingnut_height', L.midCollarY, -0.65]
  ]) {
    const cx = Math.sin(wAng) * 0.042 * S;
    const cz = Math.cos(wAng) * 0.042 * S;
    const wStem = makeMesh(`${wName}_stem`, stemGeo, matChrome);
    wStem.position.set(Math.sin(wAng) * 0.022 * S, wY, Math.cos(wAng) * 0.022 * S);
    wStem.rotation.set(Math.cos(wAng) * Math.PI * 0.5, 0, -Math.sin(wAng) * Math.PI * 0.5);
    const wHead = makeMesh(wName, wingGeo, matBrass);
    wHead.position.set(cx, wY, cz);
    wHead.rotation.y = wAng;
    standBaseGroup.add(wStem, wHead);
  }
  wingGeo.dispose();
  stemGeo.dispose();

  const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.072 * S, 0.010 * S, 2, 2.4);
  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  for (const [idx, ang] of legAngles.entries()) {
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const footX = sx * L.tripodSpread;
    const footZ = sz * L.tripodSpread;
    const foot = markNamedPart(makeMesh(`stand_rubber_foot_${idx + 1}`, footGeo, matRubber));
    foot.position.set(footX, L.footH * 0.5, footZ);
    foot.rotation.y = ang;
    standBaseGroup.add(foot);

    const pTop = [sx * 0.026 * S, L.upperCollarY, sz * 0.026 * S];
    const pFoot = [footX - sx * 0.010 * S, L.footH * 0.72, footZ - sz * 0.010 * S];
    const pMid = [
      pTop[0] + (pFoot[0] - pTop[0]) * 0.56,
      pTop[1] + (pFoot[1] - pTop[1]) * 0.56,
      pTop[2] + (pFoot[2] - pTop[2]) * 0.56
    ];
    const pLow = [sx * 0.024 * S, L.lowerCollarY, sz * 0.024 * S];

    makeStrutBetween(`stand_leg_main_${idx + 1}`, pTop, pFoot, [0.011 * S, 0.010 * S], matChrome, {
      parent: standBaseGroup, embed: 0.014 * S, radialSeg: 8
    });
    makeStrutBetween(`stand_leg_brace_${idx + 1}`, pLow, pMid, [0.008 * S, 0.008 * S], matChrome, {
      parent: standBaseGroup, embed: 0.012 * S, radialSeg: 8
    });
  }
  footGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.046 * S, 0.008 * S, 2, 2.5));
  const clevisMesh = markNamedPart(makeMesh('stand_tilter_clevis', clevisGeo, matChrome));
  clevisMesh.position.set(0, L.tiltPivotY - 0.004 * S, 0);
  standBaseGroup.add(clevisMesh);
  clevisGeo.dispose();

  const tilterKnobGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.023 * S, 0.008 * S], [0.023 * S, 0.024 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const tilterKnob = makeMesh('stand_tilter_knob', tilterKnobGeo, matRubber);
  tilterKnob.rotation.z = -Math.PI * 0.5;
  tilterKnob.position.set(0.022 * S, L.tiltPivotY, 0);
  standBaseGroup.add(tilterKnob);
  tilterKnobGeo.dispose();

  // ---- Articulated Basket Tilt Pivot -> Snare Basket & Drum Assembly ----
  const basketTiltPivot = markNamedPart(mountPivotAtLocal('basket_tilt_pivot', standBaseGroup, [0, L.tiltPivotY, 0], {
    role: 'basket_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] },
    defaultOpenRatio: tiltAmount
  }));
  const tiltRad = tiltAmount * 0.28;
  const basketTiltOffset = makeOffsetGroup(basketTiltPivot, 'basket_tilt_offset', { rot: [tiltRad, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.048 * S, 0.024 * S],
    [0.048 * S, 0.042 * S],
    [0.034 * S, 0.050 * S],
    [0.034 * S, 0.074 * S],
    [0, 0.074 * S]
  ], 14);
  const basketHub = markNamedPart(makeMesh('basket_hub_wheel', hubGeo, matRubber));
  basketHub.position.set(0, 0.004 * S, 0);
  basketTiltOffset.add(basketHub);
  hubGeo.dispose();

  const clawTipGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.032 * S, 0.007 * S, 1, 2.5);
  const basketAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  for (const [bIdx, bAng] of basketAngles.entries()) {
    const bx = Math.cos(bAng);
    const bz = Math.sin(bAng);
    const pHub = [bx * 0.028 * S, 0.052 * S, bz * 0.028 * S];
    const pElbow = [bx * (L.rHoop + 0.010 * S), L.drumBotLocalY - 0.016 * S, bz * (L.rHoop + 0.010 * S)];
    const pClawTop = [bx * (L.rHoop + 0.008 * S), L.drumBotLocalY + 0.020 * S, bz * (L.rHoop + 0.008 * S)];

    makeStrutBetween(`basket_arm_${bIdx + 1}`, pHub, pElbow, [0.009 * S, 0.008 * S], matChrome, {
      parent: basketTiltOffset, embed: 0.012 * S, radialSeg: 8
    });
    makeStrutBetween(`basket_claw_upright_${bIdx + 1}`, pElbow, pClawTop, [0.008 * S, 0.007 * S], matChrome, {
      parent: basketTiltOffset, embed: 0.010 * S, radialSeg: 8
    });

    const clawTip = makeMesh(`basket_claw_rubber_${bIdx + 1}`, clawTipGeo, matRubber);
    clawTip.position.set(bx * (L.rHoop + 0.004 * S), L.drumBotLocalY + 0.006 * S, bz * (L.rHoop + 0.004 * S));
    clawTip.rotation.y = -bAng + Math.PI * 0.5;
    basketTiltOffset.add(clawTip);
  }
  clawTipGeo.dispose();

  // ---- Primary Snare Drum Shell, Heads & Triple-Flanged Counterhoops ----
  const shellGeo = makeLatheProfile([
    [0, 0],
    [L.rShell - 0.004 * S, 0],
    [L.rShell, 0.008 * S],
    [L.rShell, L.shellH * 0.46],
    [L.rShell + 0.005 * S, L.shellH * 0.50],
    [L.rShell, L.shellH * 0.54],
    [L.rShell, L.shellH - 0.008 * S],
    [L.rShell - 0.004 * S, L.shellH],
    [0, L.shellH]
  ], 24);
  const shellMesh = markNamedPart(makeMesh('snare_drum_shell', shellGeo, matShell));
  shellMesh.position.set(0, L.drumBotLocalY, 0);
  basketTiltOffset.add(shellMesh);
  shellGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead, 0],
    [L.rHead, 0.010 * S],
    [0, 0.010 * S]
  ], 24);
  const batterHead = markNamedPart(makeMesh('snare_batter_head', headGeo, matHead));
  batterHead.position.set(0, L.drumTopLocalY - 0.004 * S, 0);
  const resonantHead = markNamedPart(makeMesh('snare_resonant_head', headGeo, matHead));
  resonantHead.position.set(0, L.drumBotLocalY - 0.006 * S, 0);
  basketTiltOffset.add(batterHead, resonantHead);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_snare_head_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EFE6';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = 'rgba(130, 118, 102, 0.28)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(120, 108, 94, 0.14)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CUSTOM COATED', cx, h * 0.24, w * 0.55);
    ctx2d.fillStyle = '#A82638';
    ctx2d.fillRect(cx - 32, h * 0.265, 64, 4);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, clipCircle: true });
  mountSurfaceDecal('snare_head_logo_decal', batterHead, matHeadDecal, [L.rHead * 1.80, L.rHead * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: basketTiltOffset
  });

  const hoopGeo = makeLatheProfile([
    [L.rHead - 0.002 * S, 0],
    [L.rHoop + 0.004 * S, 0],
    [L.rHoop + 0.004 * S, 0.007 * S],
    [L.rHoop - 0.002 * S, 0.009 * S],
    [L.rHoop - 0.002 * S, L.hoopH - 0.007 * S],
    [L.rHoop + 0.003 * S, L.hoopH - 0.005 * S],
    [L.rHoop + 0.003 * S, L.hoopH],
    [L.rHead - 0.002 * S, L.hoopH],
    [L.rHead - 0.002 * S, L.hoopH - 0.006 * S],
    [L.rShell + 0.003 * S, L.hoopH - 0.006 * S],
    [L.rShell + 0.003 * S, 0.006 * S],
    [L.rHead - 0.002 * S, 0.006 * S]
  ], 24);
  const topHoop = markNamedPart(makeMesh('snare_hoop_top', hoopGeo, matChrome));
  topHoop.position.set(0, L.drumTopLocalY - 0.009 * S, 0);
  const botHoop = markNamedPart(makeMesh('snare_hoop_bottom', hoopGeo, matChrome));
  botHoop.position.set(0, L.drumBotLocalY - 0.015 * S, 0);
  basketTiltOffset.add(topHoop, botHoop);
  hoopGeo.dispose();

  // ---- Secondary Hardware: 8 Lugs, 16 Tension Rods & Snare Wires ----
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lugCount = 8;
  for (let i = 0; i < lugCount; i++) {
    const ang = (i * Math.PI * 2) / lugCount + Math.PI / 8;
    const lx = Math.sin(ang);
    const lz = Math.cos(ang);
    const lug = makeMesh(`snare_lug_${i + 1}`, lugGeo, matChrome);
    lug.position.set(lx * (L.rShell + 0.007 * S), L.drumMidLocalY, lz * (L.rShell + 0.007 * S));
    lug.rotation.y = ang;
    basketTiltOffset.add(lug);

    const rodX = lx * (L.rShell + 0.012 * S);
    const rodZ = lz * (L.rShell + 0.012 * S);
    makeStrutBetween(`snare_rod_top_${i + 1}`, [rodX, L.drumMidLocalY + 0.016 * S, rodZ], [rodX, L.drumTopLocalY + 0.015 * S, rodZ], 0.0042 * S, matChrome, {
      parent: basketTiltOffset, embed: 0.006 * S, radialSeg: 6
    });
    makeStrutBetween(`snare_rod_bot_${i + 1}`, [rodX, L.drumMidLocalY - 0.016 * S, rodZ], [rodX, L.drumBotLocalY - 0.012 * S, rodZ], 0.0042 * S, matChrome, {
      parent: basketTiltOffset, embed: 0.006 * S, radialSeg: 6
    });
  }
  lugGeo.dispose();

  const wirePlateGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.068 * S, 0.002 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const wPlate = makeMesh(`snare_wire_plate_${sgn > 0 ? 'l' : 'r'}`, wirePlateGeo, matBrass);
    wPlate.position.set(sgn * (L.rHead - 0.018 * S), L.drumBotLocalY - 0.008 * S, 0);
    basketTiltOffset.add(wPlate);
  }
  wirePlateGeo.dispose();

  for (let w = 0; w < 6; w++) {
    const wz = (-0.025 + w * 0.010) * S;
    makeStrutBetween(`snare_wire_strand_${w + 1}`, [-(L.rHead - 0.022 * S), L.drumBotLocalY - 0.009 * S, wz], [L.rHead - 0.022 * S, L.drumBotLocalY - 0.009 * S, wz], 0.0022 * S, matBrass, {
      parent: basketTiltOffset, embed: 0.005 * S, radialSeg: 6
    });
  }

  // ---- Front Brass Badge & Articulated Snare Throw-Off Strainer (lever_pivot) ----
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.022 * S], [0.032 * S, 0.022 * S], [0.026 * S, -0.018 * S], [0, -0.028 * S], [-0.026 * S, -0.018 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const badgeMesh = markNamedPart(makeMesh('snare_front_badge', badgeGeo, matBrass));
  badgeMesh.position.set(0, L.drumMidLocalY, L.rShell + 0.004 * S);
  basketTiltOffset.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_snare_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B24F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7DF9B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STAGE PRO', w * 0.5, h * 0.58, w - 24);
  }, { width: 128, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('snare_badge_text', badgeMesh, matBadgeDecal, [0.048 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: basketTiltOffset
  });

  const strainerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const strainerBody = markNamedPart(makeMesh('snare_strainer_housing', strainerBodyGeo, matChrome));
  strainerBody.position.set(L.rShell + 0.010 * S, L.drumMidLocalY, 0);
  basketTiltOffset.add(strainerBody);
  strainerBodyGeo.dispose();

  const tensionKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.006 * S], [0.014 * S, 0.020 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const tensionKnob = makeMesh('snare_tension_knob', tensionKnobGeo, matBrass);
  tensionKnob.position.set(L.rShell + 0.015 * S, L.drumMidLocalY + 0.034 * S, 0);
  basketTiltOffset.add(tensionKnob);
  tensionKnobGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', basketTiltOffset, [L.rShell + 0.022 * S, L.drumMidLocalY - 0.008 * S, 0], {
    role: 'snare_throw_off',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 0] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [0, 0, -tiltAmount * 0.65] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const leverArm = makeMesh('snare_throw_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0.006 * S, 0.024 * S, 0);
  const leverTipGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const leverTip = makeMesh('snare_throw_lever_tip', leverTipGeo, matRubber);
  leverTip.position.set(0.008 * S, 0.052 * S, 0);
  leverOffset.add(leverArm, leverTip);
  leverArmGeo.dispose();
  leverTipGeo.dispose();

  // ---- Rear-Left Clip-On Stage Rim Mic & Night-Mode Status LED ----
  const micAng = (5 * Math.PI) / 6;
  const mx = Math.sin(micAng);
  const mz = Math.cos(micAng);
  const micClampGeo = makeRoundedBox(0.032 * S, 0.038 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  const micClamp = markNamedPart(makeMesh('stage_mic_clamp', micClampGeo, matRubber));
  micClamp.position.set(mx * (L.rHoop + 0.004 * S), L.drumTopLocalY + 0.006 * S, mz * (L.rHoop + 0.004 * S));
  micClamp.rotation.y = micAng;
  basketTiltOffset.add(micClamp);
  micClampGeo.dispose();

  const pMicBase = [mx * (L.rHoop + 0.002 * S), L.drumTopLocalY + 0.020 * S, mz * (L.rHoop + 0.002 * S)];
  const pMicHead = [mx * (L.rHead - 0.022 * S), L.drumTopLocalY + 0.052 * S, mz * (L.rHead - 0.022 * S)];
  makeStrutBetween('stage_mic_boom', pMicBase, pMicHead, 0.0055 * S, matChrome, {
    parent: basketTiltOffset, embed: 0.008 * S, radialSeg: 8
  });

  const micCapGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.012 * S], [0.015 * S, 0.044 * S], [0.011 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const micCapsule = markNamedPart(makeMesh('stage_mic_capsule', micCapGeo, matRubber));
  micCapsule.position.set(pMicHead[0], pMicHead[1], pMicHead[2]);
  micCapsule.rotation.set(0.65, micAng, 0);
  basketTiltOffset.add(micCapsule);
  micCapGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const micLed = makeMesh('stage_mic_status_led', ledGeo, matLed, false);
  micLed.position.set(mx * (L.rHoop + 0.018 * S), L.drumTopLocalY + 0.012 * S, mz * (L.rHoop + 0.018 * S));
  basketTiltOffset.add(micLed);
  ledGeo.dispose();

  // ---- Structure Toggle: Hickory Drumsticks & Side Stick-Holder Quiver ----
  if (hasDrumsticks) {
    const stickGeo = makeLatheProfile([
      [0, -0.195 * S],
      [0.0082 * S, -0.192 * S],
      [0.0085 * S, -0.180 * S],
      [0.0082 * S, 0.045 * S],
      [0.0044 * S, 0.172 * S],
      [0.0068 * S, 0.184 * S],
      [0.0048 * S, 0.194 * S],
      [0, 0.196 * S]
    ], 10);

    const stickA = markNamedPart(makeMesh('drumstick_primary', stickGeo, matWood));
    stickA.position.set(-0.025 * S, L.drumTopLocalY + 0.013 * S, 0.012 * S);
    stickA.rotation.set(Math.PI * 0.5, 0, 0.42);

    const stickB = markNamedPart(makeMesh('drumstick_secondary', stickGeo, matWood));
    stickB.position.set(0.032 * S, L.drumTopLocalY + 0.028 * S, -0.010 * S);
    stickB.rotation.set(Math.PI * 0.5, 0, -0.58);
    basketTiltOffset.add(stickA, stickB);

    const holderClamp = makeMesh('stick_holder_clamp', makeRoundedBox(0.044 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5), matChrome);
    holderClamp.position.set(-0.032 * S, L.midCollarY - 0.075 * S, 0);
    standBaseGroup.add(holderClamp);

    const quiverGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.030 * S, 0.012 * S], [0.032 * S, 0.155 * S], [0.025 * S, 0.155 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const stickQuiver = markNamedPart(makeMesh('stick_holder_quiver', quiverGeo, matRubber));
    stickQuiver.position.set(-0.068 * S, L.midCollarY - 0.16 * S, 0);
    stickQuiver.rotation.z = 0.14;
    standBaseGroup.add(stickQuiver);
    quiverGeo.dispose();

    const spareStick = makeMesh('drumstick_spare', stickGeo, matWood);
    spareStick.position.set(-0.088 * S, L.midCollarY - 0.02 * S, 0.004 * S);
    spareStick.rotation.z = 0.14;
    standBaseGroup.add(spareStick);
    stickGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('tabletop_center', basketTiltOffset, [0, L.drumTopLocalY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', basketTiltOffset, [0, L.drumTopLocalY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', standBaseGroup, [0.036 * S, L.midCollarY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([colOuter, colInner, lowerCollar, upperCollar], {
    name: 'col_snare_stand',
    type: 'box',
    parentNode: standBaseGroup,
    pad: 0.18 * S,
    layer: 'prop'
  });
  addAutoCollider([shellMesh, topHoop, botHoop], {
    name: 'col_snare_drum',
    type: 'box',
    parentNode: basketTiltOffset,
    pad: 0.015 * S,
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