// Asset: pogo_jumping_stick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide + foldable footpegs)
// Features: Exposed helical spring / bellows boot, foldable ribbed footpegs, BMX bar, optional jump counter

export const meta = {
  id: 'pogo_jumping_stick',
  name: 'Pogo Jumping Stick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'rideable_prop', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'pogo', 'toy', 'sport', 'bounce', 'spring', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    grip_l: 'Left handlebar foam grip for rider left hand',
    grip_r: 'Right handlebar foam grip for rider right hand',
    foot_l: 'Left ribbed footpeg platform for rider left foot IK',
    foot_r: 'Right ribbed footpeg platform for rider right foot IK',
    impact_fx: 'Bottom rubber bounce tip emitter for shockwave and spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'cyber_volt', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.88,
      max: 1.24,
      step: 0.06
    },
    springStyle: {
      type: 'select',
      group: 'structure',
      default: 'exposed_coil',
      options: ['exposed_coil', 'bellows_boot']
    },
    hasJumpCounter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    compressAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Pro Pogo',
      values: {
        colorway: 'arcade_crimson',
        accentColor: '',
        stickHeight: 1.06,
        springStyle: 'exposed_coil',
        hasJumpCounter: true,
        compressAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Junior Classic Pogo',
      values: {
        colorway: 'retro_mint',
        accentColor: '',
        stickHeight: 0.88,
        springStyle: 'exposed_coil',
        hasJumpCounter: false,
        compressAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Stunt Bellows Pogo',
      values: {
        colorway: 'cyber_volt',
        accentColor: '',
        stickHeight: 1.24,
        springStyle: 'bellows_boot',
        hasJumpCounter: true,
        compressAmount: 0.4,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Night Bounce',
      values: {
        colorway: 'cyber_volt',
        accentColor: '#00E5FF',
        stickHeight: 1.06,
        springStyle: 'bellows_boot',
        hasJumpCounter: true,
        compressAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Retro Covered Cruiser',
      values: {
        colorway: 'retro_mint',
        accentColor: '#FF9E2C',
        stickHeight: 1.12,
        springStyle: 'bellows_boot',
        hasJumpCounter: false,
        compressAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'bouncing_spring_pad',
    'arcade_jump_hurdle',
    'stunt_safety_helmet',
    'minigame_score_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_volt', 'retro_mint'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 0.88, 1.24, 1.06);
  const springStyle = pick(options.springStyle, ['exposed_coil', 'bellows_boot'], 'exposed_coil');
  const hasJumpCounter = options.hasJumpCounter !== undefined ? Boolean(options.hasJumpCounter) : true;
  const compressAmount = clamp(options.compressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stickHeight, springStyle, hasJumpCounter, compressAmount, nightMode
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
    arcade_crimson: {
      primary: '#D93848',
      trim: '#E8B23A',
      spring: '#FFE05C',
      chrome: '#CBD5E1',
      darkMetal: '#373F4B',
      rubber: '#242932',
      grip: '#2B313C',
      glow: '#00E5FF'
    },
    cyber_volt: {
      primary: '#2F6FD6',
      trim: '#A3E635',
      spring: '#C2F745',
      chrome: '#D2DCE6',
      darkMetal: '#2D3440',
      rubber: '#1E232B',
      grip: '#262C36',
      glow: '#00E5FF'
    },
    retro_mint: {
      primary: '#35A888',
      trim: '#F6E8C8',
      spring: '#F26A4B',
      chrome: '#C8D2DC',
      darkMetal: '#3E4652',
      rubber: '#2B3038',
      grip: '#6B442A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = stickHeight / 1.06;
  const tipH = 0.082 * S;
  const rTipPad = 0.036 * S;
  const rTipBulge = 0.045 * S;
  const rRod = 0.019 * S;
  const lowerSeatY = 0.106 * S;
  const frameRestY = 0.345 * S;
  const maxCompress = 0.135 * S;
  const compressOffset = compressAmount * maxCompress;
  const springBotY = lowerSeatY + 0.006 * S;
  const springTopY = frameRestY - compressOffset - 0.020 * S;
  const rCoil = 0.043 * S;
  const rWire = 0.0092 * S;

  const yokeW = 0.118 * S;
  const yokeH = 0.068 * S;
  const yokeD = 0.074 * S;
  const clevisX = yokeW * 0.5 + 0.012 * S;
  const pegLen = 0.116 * S;
  const pegD = 0.072 * S;
  const pegH = 0.026 * S;

  const barrelH = 0.335 * S;
  const rBarrelBot = 0.035 * S;
  const rBarrelTop = 0.030 * S;
  const stemTopLocalY = stickHeight - frameRestY - 0.038 * S;
  const rStem = 0.023 * S;
  const barHalfW = 0.218 * S;
  const gripStartX = 0.106 * S;
  const gripYLocal = stemTopLocalY + 0.022 * S;
  const gripZLocal = -0.018 * S;
  const rBar = 0.0145 * S;
  const rGrip = 0.0235 * S;

  const L = strictLayout({
    S, tipH, rTipPad, rTipBulge, rRod, lowerSeatY,
    frameRestY, maxCompress, compressOffset, springBotY, springTopY, rCoil, rWire,
    yokeW, yokeH, yokeD, clevisX, pegLen, pegD, pegH,
    barrelH, rBarrelBot, rBarrelTop, stemTopLocalY, rStem,
    barHalfW, gripStartX, gripYLocal, gripZLocal, rBar, rGrip
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matPrimary = makeMat('mat_pogo_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.42,
    metalness: 0.12,
    hdrMetalness: 0.34,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pogo_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.46,
    hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matSpring = makeMat('mat_pogo_spring', 'metal_hardware', {
    color: pal.spring,
    roughness: 0.28,
    metalness: 0.48,
    hdrMetalness: 0.82
  });
  const matChrome = makeMat('mat_pogo_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_pogo_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_pogo_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'cool'
  });
  const matGrip = makeMat('mat_pogo_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_pogo_glass', 'glass_clear', {
    color: '#A5E3FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matGlow = makeMat('mat_pogo_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStemBadge = makeCanvasDecal('mat_pogo_stem_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 12, w - 20, h - 24, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE05C';
    ctx2d.fillRect(24, 34, w - 48, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNCE', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('PRO-01', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.15 });

  const matCounterScreen = makeCanvasDecal('mat_pogo_counter_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('JUMPS', 24, 44, w * 0.45);
    ctx2d.fillStyle = '#A3FF12';
    ctx2d.fillRect(w - 86, 24, 58, 22);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 84px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0248', w * 0.5, h * 0.62, w - 44);
  }, {
    width: 256,
    height: 160,
    transparent: false,
    roughness: 0.18,
    metalness: 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matFrontPlateDecal = makeCanvasDecal('mat_pogo_plate_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#242932';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#D93848';
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.28);
    ctx2d.lineTo(w - 26, h * 0.18);
    ctx2d.lineTo(w - 26, h * 0.36);
    ctx2d.lineTo(26, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('88', w * 0.5, h * 0.66, w - 52);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pogo_primary) matByName.mat_pogo_primary.color.set(p.primary);
    if (matByName.mat_pogo_trim) matByName.mat_pogo_trim.color.set(p.trim);
    if (matByName.mat_pogo_spring) matByName.mat_pogo_spring.color.set(p.spring);
    if (matByName.mat_pogo_chrome) matByName.mat_pogo_chrome.color.set(p.chrome);
    if (matByName.mat_pogo_dark_metal) matByName.mat_pogo_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_pogo_rubber) matByName.mat_pogo_rubber.color.set(p.rubber);
    if (matByName.mat_pogo_grip) matByName.mat_pogo_grip.color.set(p.grip);
    if (matByName.mat_pogo_glow) {
      matByName.mat_pogo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pogo_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_pogo_glow, gHex, 1.45);
    }
    if (matByName.mat_pogo_counter_screen) {
      setDayEmissive(matByName.mat_pogo_counter_screen, gHex, 0.35);
      setNightEmissive(matByName.mat_pogo_counter_screen, gHex, 1.25);
    }
  });

  // 1. Stationary Lower Plunger Assembly (grounded at y = 0)
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rTipPad * 0.92, 0],
    [L.rTipPad, 0.008 * S],
    [L.rTipBulge, 0.022 * S],
    [L.rTipBulge * 0.90, 0.032 * S],
    [L.rTipBulge * 1.02, 0.044 * S],
    [L.rTipBulge * 0.88, 0.056 * S],
    [L.rTipPad * 0.82, L.tipH],
    [0, L.tipH]
  ], 20, null, 38);
  const tipMesh = markNamedPart(makeMesh('pogo_rubber_tip', tipGeo, matRubber));
  animGroup.add(tipMesh);
  tipGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tipH - 0.012 * S],
    [L.rTipPad * 0.88, L.tipH - 0.012 * S],
    [L.rTipPad * 0.94, L.tipH + 0.004 * S],
    [L.rTipPad * 0.86, L.lowerSeatY],
    [0, L.lowerSeatY]
  ], 18, null, 32));
  const ferruleMesh = markNamedPart(makeMesh('pogo_tip_ferrule', ferruleGeo, matDarkMetal));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const lowerSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lowerSeatY - 0.008 * S],
    [L.rCoil + 0.016 * S, L.lowerSeatY - 0.008 * S],
    [L.rCoil + 0.018 * S, L.lowerSeatY + 0.012 * S],
    [L.rCoil + 0.008 * S, L.lowerSeatY + 0.018 * S],
    [L.rRod + 0.006 * S, L.lowerSeatY + 0.014 * S],
    [0, L.lowerSeatY + 0.014 * S]
  ], 20, null, 32));
  const lowerSeatMesh = markNamedPart(makeMesh('pogo_lower_seat', lowerSeatGeo, matTrim));
  animGroup.add(lowerSeatMesh);
  lowerSeatGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, 0.010 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const bolt = makeMesh(`pogo_ferrule_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.cos(ang) * (L.rTipPad * 0.91), L.tipH + 0.006 * S, Math.sin(ang) * (L.rTipPad * 0.91));
    bolt.rotation.set(0, -ang, Math.PI * 0.5);
    animGroup.add(bolt);
  }

  const bumpStopGeo = makeLatheProfile([
    [0, L.lowerSeatY + 0.010 * S],
    [L.rRod + 0.012 * S, L.lowerSeatY + 0.010 * S],
    [L.rRod + 0.014 * S, L.lowerSeatY + 0.032 * S],
    [L.rRod + 0.009 * S, L.lowerSeatY + 0.044 * S],
    [0, L.lowerSeatY + 0.044 * S]
  ], 16, null, 40);
  const bumpStop = makeMesh('pogo_bump_stop', bumpStopGeo, matRubber);
  animGroup.add(bumpStop);
  bumpStopGeo.dispose();

  const rodTopY = L.frameRestY + 0.16 * S;
  const rodGeo = makeLatheProfile([
    [0, L.tipH - 0.015 * S],
    [L.rRod, L.tipH - 0.015 * S],
    [L.rRod, rodTopY],
    [0, rodTopY]
  ], 18, null, 36);
  const plungerRod = markNamedPart(makeMesh('pogo_plunger_rod', rodGeo, matChrome));
  animGroup.add(plungerRod);
  rodGeo.dispose();

  // 2. Compression Spring / Bellows Boot Span
  if (springStyle === 'exposed_coil') {
    const coilPts = [];
    const turns = 5.5;
    const samples = 52;
    const spanBot = L.springBotY - 0.004 * S;
    const spanTop = L.springTopY + 0.006 * S;
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const ang = t * turns * Math.PI * 2;
      const y = spanBot + t * (spanTop - spanBot);
      coilPts.push([Math.cos(ang) * L.rCoil, y, Math.sin(ang) * L.rCoil]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rWire, 56, 8, { profile: 'round' });
    const coilMesh = markNamedPart(makeMesh('pogo_coil_spring', coilGeo, matSpring));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  } else {
    const bellowsPairs = [[0, L.springBotY - 0.005 * S]];
    const pleats = 6;
    const spanBot = L.springBotY - 0.005 * S;
    const spanTop = L.springTopY + 0.006 * S;
    const stepY = (spanTop - spanBot) / pleats;
    const rInner = L.rCoil * 0.84;
    const rOuter = L.rCoil * 1.24;
    for (let i = 0; i < pleats; i++) {
      const y0 = spanBot + i * stepY;
      bellowsPairs.push([rInner, y0 + stepY * 0.12]);
      bellowsPairs.push([rOuter, y0 + stepY * 0.50]);
      bellowsPairs.push([rInner, y0 + stepY * 0.88]);
    }
    bellowsPairs.push([0, spanTop]);
    const bellowsGeo = makeLatheProfile(bellowsPairs, 20, null, 34);
    const bellowsMesh = markNamedPart(makeMesh('pogo_bellows_boot', bellowsGeo, matRubber));
    animGroup.add(bellowsMesh);
    bellowsGeo.dispose();

    const guardSpanTop = L.springTopY + 0.025 * S;
    const guardSpanBot = L.lowerSeatY + 0.006 * S;
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const gx = sx * (L.rCoil + 0.020 * S);
      const railGeo = makeTaperedTube([
        [sx * (L.rCoil + 0.010 * S), guardSpanBot, 0],
        [gx, guardSpanBot + (guardSpanTop - guardSpanBot) * 0.25, 0],
        [gx, guardSpanBot + (guardSpanTop - guardSpanBot) * 0.78, 0],
        [sx * (L.rCoil + 0.010 * S), guardSpanTop, 0]
      ], 0.0075 * S, 16, 8, { profile: 'round' });
      const rail = makeMesh(`pogo_guard_rail_${side}`, railGeo, matTrim);
      animGroup.add(rail);
      railGeo.dispose();
    }
  }

  // 3. Upper Sliding Frame Pivot (Zeroed Rest Pose + prismatic_slide)
  const framePivot = markNamedPart(mountPivotAtLocal('frame_pivot', animGroup, [0, L.frameRestY, 0], {
    role: 'piston_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.maxCompress, 0] },
    defaultOpenRatio: compressAmount
  }));
  const frameOffset = makeOffsetGroup(framePivot, 'frame_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -L.compressOffset, 0]
  });

  const upperSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rCoil + 0.016 * S, -0.036 * S],
    [L.rCoil + 0.018 * S, -0.016 * S],
    [L.rBarrelBot + 0.008 * S, -0.004 * S],
    [0, -0.004 * S]
  ], 20, null, 32));
  const upperSeat = markNamedPart(makeMesh('pogo_upper_seat', upperSeatGeo, matTrim));
  frameOffset.add(upperSeat);
  upperSeatGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.014 * S, 2, smoothVal));
  const yokeMesh = markNamedPart(makeMesh('pogo_footpeg_yoke', yokeGeo, matDarkMetal));
  yokeMesh.position.set(0, 0.012 * S, 0);
  frameOffset.add(yokeMesh);
  yokeGeo.dispose();

  const rearReflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const rearReflector = makeMesh('pogo_rear_reflector', rearReflectorGeo, matGlow, false);
  rearReflector.position.set(0, 0.012 * S, -L.yokeD * 0.5 - 0.002 * S);
  frameOffset.add(rearReflector);
  rearReflectorGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const yBolt = makeMesh(`pogo_yoke_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      yBolt.position.set(sx * (L.yokeW * 0.32), 0.012 * S, sz * (L.yokeD * 0.5 + 0.003 * S));
      yBolt.rotation.x = Math.PI * 0.5;
      frameOffset.add(yBolt);
    }
  }

  // 4. Foldable Articulated Footpegs
  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.018 * S, -0.024 * S],
    [0.020 * S, -0.016 * S],
    [0.020 * S, 0.016 * S],
    [0.018 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14, null, 36);
  const pegBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pegLen, L.pegH, L.pegD, 0.008 * S, 2, smoothVal));
  const pegPadGeo = makeRoundedBox(L.pegLen * 0.86, 0.010 * S, L.pegD * 0.82, 0.003 * S, 1, 2.6);
  const pegRibGeo = makeRoundedBox(0.008 * S, 0.007 * S, L.pegD * 0.72, 0.002 * S, 1, 2.6);
  const pegLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, L.pegD * 0.88, 0.004 * S, 1, 2.8));
  const pegLedGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.028 * S, 0.002 * S, 1, 2.6);

  const footpegPivots = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const fpPivot = markNamedPart(mountPivotAtLocal(`footpeg_${side}_pivot`, frameOffset, [sx * L.clevisX, 0.010 * S, 0], {
      role: 'footpeg_fold',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sx > 0 ? [0, 82] : [-82, 0] }
    }));
    footpegPivots[side] = fpPivot;

    const knuckle = makeMesh(`pogo_peg_knuckle_${side}`, knuckleGeo, matChrome);
    knuckle.rotation.x = Math.PI * 0.5;
    fpPivot.add(knuckle);

    const pegCenterX = sx * (L.pegLen * 0.5 + 0.006 * S);
    const pegBody = markNamedPart(makeMesh(`pogo_peg_body_${side}`, pegBodyGeo, matPrimary));
    pegBody.position.set(pegCenterX, 0, 0);
    fpPivot.add(pegBody);

    const pegPad = makeMesh(`pogo_peg_pad_${side}`, pegPadGeo, matRubber);
    pegPad.position.set(pegCenterX, L.pegH * 0.5 + 0.002 * S, 0);
    fpPivot.add(pegPad);

    for (let r = 0; r < 4; r++) {
      const rx = sx * (0.024 * S + r * 0.024 * S);
      const rib = makeMesh(`pogo_peg_rib_${side}_${r + 1}`, pegRibGeo, matTrim);
      rib.position.set(rx, L.pegH * 0.5 + 0.008 * S, 0);
      fpPivot.add(rib);
    }

    const lip = makeMesh(`pogo_peg_bumper_${side}`, pegLipGeo, matDarkMetal);
    lip.position.set(sx * (L.pegLen + 0.008 * S), 0.006 * S, 0);
    fpPivot.add(lip);

    const led = makeMesh(`pogo_peg_led_${side}`, pegLedGeo, matGlow, false);
    led.position.set(sx * (L.pegLen + 0.015 * S), 0.006 * S, 0);
    fpPivot.add(led);

    makeStrutBetween(
      `pogo_peg_gusset_${side}`,
      [0, -0.016 * S, 0],
      [sx * (L.pegLen * 0.78), -L.pegH * 0.35, 0],
      [0.0075 * S, 0.006 * S],
      matDarkMetal,
      { embed: 0.008 * S, radialSeg: 8, parent: fpPivot }
    );
  }
  knuckleGeo.dispose(); pegBodyGeo.dispose(); pegPadGeo.dispose();
  pegRibGeo.dispose(); pegLipGeo.dispose(); pegLedGeo.dispose();

  // 5. Main Telescoping Barrel, Mid-Collar & Upper Stem
  const barrelGeo = makeLatheProfile([
    [0, 0.024 * S],
    [L.rBarrelBot, 0.024 * S],
    [L.rBarrelBot * 1.04, 0.075 * S],
    [L.rBarrelTop * 1.03, L.barrelH - 0.025 * S],
    [L.rBarrelTop, L.barrelH],
    [0, L.barrelH]
  ], 22, null, 36);
  const barrelMesh = markNamedPart(makeMesh('pogo_main_barrel', barrelGeo, matPrimary));
  frameOffset.add(barrelMesh);
  barrelGeo.dispose();

  mountSurfaceDecal('pogo_barrel_badge', barrelMesh, matStemBadge, [0.052 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: frameOffset
  });

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `pogo_brace_${side}`,
      [sx * (L.yokeW * 0.44), 0.036 * S, 0],
      [sx * (L.rBarrelTop * 0.92), L.barrelH * 0.78, 0],
      [0.0085 * S, 0.007 * S],
      matTrim,
      { embed: 0.012 * S, radialSeg: 8, parent: frameOffset }
    );
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.barrelH - 0.016 * S],
    [L.rBarrelTop + 0.010 * S, L.barrelH - 0.016 * S],
    [L.rBarrelTop + 0.012 * S, L.barrelH + 0.026 * S],
    [L.rStem + 0.008 * S, L.barrelH + 0.036 * S],
    [0, L.barrelH + 0.036 * S]
  ], 20, null, 32));
  const midCollar = markNamedPart(makeMesh('pogo_mid_collar', collarGeo, matDarkMetal));
  frameOffset.add(midCollar);
  collarGeo.dispose();

  const qrLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.008 * S], [0.044 * S, -0.005 * S], [0.048 * S, 0.006 * S], [0.012 * S, 0.010 * S], [0, 0.008 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const qrLever = makeMesh('pogo_qr_lever', qrLeverGeo, matTrim);
  qrLever.position.set(0.010 * S, L.barrelH + 0.006 * S, -(L.rBarrelTop + 0.014 * S));
  qrLever.rotation.y = 0.28;
  frameOffset.add(qrLever);
  qrLeverGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, L.barrelH + 0.018 * S],
    [L.rStem, L.barrelH + 0.018 * S],
    [L.rStem, L.stemTopLocalY + 0.008 * S],
    [0, L.stemTopLocalY + 0.008 * S]
  ], 18, null, 36);
  const upperStem = markNamedPart(makeMesh('pogo_upper_stem', stemGeo, matChrome));
  frameOffset.add(upperStem);
  stemGeo.dispose();

  // 6. Sculpted BMX Handlebar Crown & Ribbed Grips
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.056 * S, 0.064 * S, 0.012 * S, 2, smoothVal));
  const barCrown = markNamedPart(makeMesh('pogo_bar_crown', crownGeo, matDarkMetal));
  barCrown.position.set(0, L.stemTopLocalY, 0);
  frameOffset.add(barCrown);
  crownGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cBolt = makeMesh(`pogo_crown_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      cBolt.position.set(sx * 0.022 * S, L.stemTopLocalY + sy * 0.014 * S, 0.032 * S);
      cBolt.rotation.x = Math.PI * 0.5;
      frameOffset.add(cBolt);
    }
  }
  boltGeo.dispose();

  const rearLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  const rearLoop = makeMesh('pogo_rear_loop', rearLoopGeo, matTrim);
  rearLoop.position.set(0, L.stemTopLocalY - 0.010 * S, -0.032 * S);
  rearLoop.rotation.x = Math.PI * 0.35;
  frameOffset.add(rearLoop);
  rearLoopGeo.dispose();

  const barPts = [
    [-L.barHalfW, L.gripYLocal, L.gripZLocal],
    [-L.gripStartX, L.gripYLocal, L.gripZLocal],
    [-0.048 * S, L.stemTopLocalY + 0.006 * S, -0.004 * S],
    [0, L.stemTopLocalY, 0],
    [0.048 * S, L.stemTopLocalY + 0.006 * S, -0.004 * S],
    [L.gripStartX, L.gripYLocal, L.gripZLocal],
    [L.barHalfW, L.gripYLocal, L.gripZLocal]
  ];
  const handlebarGeo = makeTaperedTube(barPts, L.rBar, 32, 12, { profile: 'round' });
  const handlebarMesh = markNamedPart(makeMesh('pogo_handlebar', handlebarGeo, matPrimary));
  frameOffset.add(handlebarMesh);
  handlebarGeo.dispose();

  const gripLen = L.barHalfW - L.gripStartX + 0.010 * S;
  const gripProfile = [[0, 0], [L.rGrip * 1.28, 0], [L.rGrip * 1.28, 0.012 * S]];
  const gripRibs = 5;
  for (let i = 0; i < gripRibs; i++) {
    const y0 = 0.014 * S + (i / gripRibs) * (gripLen - 0.022 * S);
    const yMid = y0 + ((gripLen - 0.022 * S) / gripRibs) * 0.5;
    const y1 = y0 + ((gripLen - 0.022 * S) / gripRibs);
    gripProfile.push([L.rGrip * 0.96, y0]);
    gripProfile.push([L.rGrip * 1.08, yMid]);
    gripProfile.push([L.rGrip * 0.96, y1]);
  }
  gripProfile.push([L.rGrip * 1.04, gripLen], [0, gripLen]);
  const gripGeo = makeLatheProfile(gripProfile, 18, null, 36);

  const barEndGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.98, 0],
    [L.rGrip * 1.02, 0.012 * S],
    [L.rGrip * 0.72, 0.022 * S],
    [0, 0.022 * S]
  ], 16, null, 32));
  const barEndLedGeo = new THREE.SphereGeometry(L.rGrip * 0.44, 10, 8);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const grip = markNamedPart(makeMesh(`pogo_grip_${side}`, gripGeo, matGrip));
    grip.position.set(sx * L.gripStartX, L.gripYLocal, L.gripZLocal);
    grip.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    frameOffset.add(grip);

    const barEnd = makeMesh(`pogo_barend_${side}`, barEndGeo, matTrim);
    barEnd.position.set(sx * (L.gripStartX + gripLen - 0.004 * S), L.gripYLocal, L.gripZLocal);
    barEnd.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    frameOffset.add(barEnd);

    const endLed = makeMesh(`pogo_barend_led_${side}`, barEndLedGeo, matGlow, false);
    endLed.position.set(sx * (L.gripStartX + gripLen + 0.014 * S), L.gripYLocal, L.gripZLocal);
    frameOffset.add(endLed);
  }
  gripGeo.dispose(); barEndGeo.dispose(); barEndLedGeo.dispose();

  // 7. Optional Digital Jump Counter & Stunt Number Plate
  if (hasJumpCounter) {
    const consoleW = 0.118 * S;
    const consoleH = 0.036 * S;
    const consoleD = 0.082 * S;
    const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      consoleW, consoleH, consoleD, 0.012 * S, 0.010 * S, 0.008 * S, { upAxis: '+y' }
    ));
    const consoleMesh = markNamedPart(makeMesh('pogo_jump_counter', consoleGeo, matDarkMetal));
    consoleMesh.position.set(0, L.stemTopLocalY + 0.038 * S, 0.004 * S);
    consoleMesh.rotation.x = 0.24;
    frameOffset.add(consoleMesh);
    consoleGeo.dispose();

    mountSurfaceDecal('pogo_counter_lcd', consoleMesh, matCounterScreen, [consoleW - 0.026 * S, consoleD - 0.026 * S], {
      face: '+y',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.002 * S,
      parent: frameOffset
    });

    const lensGeo = makeRoundedBox(consoleW - 0.024 * S, 0.004 * S, consoleD - 0.024 * S, 0.0015 * S, 1, 2.4);
    const lensMesh = makeMesh('pogo_counter_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.stemTopLocalY + 0.052 * S, 0.008 * S);
    lensMesh.rotation.x = 0.24;
    frameOffset.add(lensMesh);
    lensGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6));
    const resetBtn = makeMesh('pogo_counter_btn', btnGeo, matTrim);
    resetBtn.position.set(consoleW * 0.5 + 0.003 * S, L.stemTopLocalY + 0.038 * S, 0.004 * S);
    resetBtn.rotation.x = 0.24;
    frameOffset.add(resetBtn);
    btnGeo.dispose();

    const plateW = 0.142 * S;
    const plateH = 0.132 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-plateW * 0.46, plateH * 0.5],
      [plateW * 0.46, plateH * 0.5],
      [plateW * 0.50, plateH * 0.06],
      [plateW * 0.34, -plateH * 0.5],
      [-plateW * 0.34, -plateH * 0.5],
      [-plateW * 0.50, plateH * 0.06]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const frontPlate = markNamedPart(makeMesh('pogo_front_plate', plateGeo, matPrimary));
    frontPlate.position.set(0, L.stemTopLocalY - 0.088 * S, 0.036 * S);
    frontPlate.rotation.x = -0.08;
    frameOffset.add(frontPlate);
    plateGeo.dispose();

    mountSurfaceDecal('pogo_front_plate_graphic', frontPlate, matFrontPlateDecal, [plateW * 0.78, plateH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: frameOffset
    });

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `pogo_plate_mount_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.024 * S, L.stemTopLocalY - 0.048 * S, 0.008 * S],
        [sx * 0.034 * S, L.stemTopLocalY - 0.068 * S, 0.034 * S],
        0.006 * S,
        matDarkMetal,
        { embed: 0.008 * S, radialSeg: 6, parent: frameOffset }
      );
    }
  }

  // 8. Standard Hardware Sockets & Colliders
  const gripCenterX = L.gripStartX + gripLen * 0.5;
  addSocket('grip_l', frameOffset, [gripCenterX, L.gripYLocal, L.gripZLocal], [0, 0, 0], {
    accepts: ['tool', 'vfx_status'],
    provides: 'tool'
  });
  addSocket('grip_r', frameOffset, [-gripCenterX, L.gripYLocal, L.gripZLocal], [0, 0, 0], {
    accepts: ['tool', 'vfx_status'],
    provides: 'tool'
  });
  addSocket('foot_l', footpegPivots.l, [L.pegLen * 0.52, L.pegH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik']
  });
  addSocket('foot_r', footpegPivots.r, [-L.pegLen * 0.52, L.pegH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik']
  });
  addSocket('impact_fx', animGroup, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider([tipMesh, plungerRod, barrelMesh, upperStem], {
    name: 'col_pogo_column',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([handlebarMesh, barCrown], {
    name: 'col_pogo_handlebar',
    type: 'box',
    parentNode: frameOffset,
    layer: 'prop'
  });
  addAutoCollider([yokeMesh, footpegPivots.l, footpegPivots.r], {
    name: 'col_pogo_footpegs',
    type: 'box',
    parentNode: frameOffset,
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