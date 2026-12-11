// Asset: finish_line_ribbon_gate | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized finish-line gantry with twin pylons, double-sided FINISH marquee, optional timer/flags, and articulated breakaway ribbon halves.
// Rig: hinge_mechanism (door_l_pivot / door_r_pivot zeroed rest pose; openAmount sunk into offset groups).

export const meta = {
  id: 'finish_line_ribbon_gate',
  name: 'Finish Line Ribbon Gate',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['racing', 'finish_line', 'gate', 'ribbon', 'minigame', 'signage', 'celebration'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the finish-line ribbon plane for confetti bursts or victory VFX',
    top_stack: 'Top center of the overhead gantry crown for trophies or fireworks emitters',
    slot_1: 'Left pylon cap mount for extra beacons, banners, or sparklers',
    slot_2: 'Right pylon cap mount for extra beacons, banners, or sparklers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix',
      options: ['grand_prix', 'arcade_festival', 'golden_marathon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.40,
      max: 4.20,
      step: 0.20
    },
    hasTimerAndFlags: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Grand Prix Finish Gate',
      values: { colorway: 'grand_prix', accentColor: '', gateWidth: 3.20, hasTimerAndFlags: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Track Ribbon',
      values: { colorway: 'golden_marathon', accentColor: '', gateWidth: 2.40, hasTimerAndFlags: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival Burst',
      values: { colorway: 'arcade_festival', accentColor: '', gateWidth: 4.20, hasTimerAndFlags: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Night Circuit',
      values: { colorway: 'grand_prix', accentColor: '#00E5FF', gateWidth: 3.40, hasTimerAndFlags: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Marathon Arch',
      values: { colorway: 'golden_marathon', accentColor: '#FF9E2C', gateWidth: 3.60, hasTimerAndFlags: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'checkered_winner_podium',
    'traffic_cone_barrier_set',
    'confetti_cannon_launcher',
    'speed_boost_chevron_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix', 'arcade_festival', 'golden_marathon'], 'grand_prix');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 2.40, 4.20, 3.20);
  const hasTimerAndFlags = options.hasTimerAndFlags !== undefined ? Boolean(options.hasTimerAndFlags) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, hasTimerAndFlags, openAmount, nightMode, scale: scaleVal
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
    grand_prix: {
      primary: '#C93B4B',
      secondary: '#EEF5FB',
      dark: '#2E333B',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      ribbon: '#E63946',
      emissive: '#FF9E2C',
      screenGlow: '#00E5FF'
    },
    arcade_festival: {
      primary: '#2F6FD6',
      secondary: '#FFF6E5',
      dark: '#313748',
      metal: '#C2CEDB',
      brass: '#F2B83B',
      ribbon: '#FF3B6B',
      emissive: '#00E5FF',
      screenGlow: '#FF9E2C'
    },
    golden_marathon: {
      primary: '#2E6F40',
      secondary: '#FFF6E5',
      dark: '#383E46',
      metal: '#B8C4D0',
      brass: '#E2B04A',
      ribbon: '#F4A236',
      emissive: '#FFD166',
      screenGlow: '#56E39F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const ledHex = resolveHex(accentColor, pal.emissive);
  const screenHex = resolveHex(accentColor, pal.screenGlow);

  const S = scaleVal;
  const spanW = gateWidth * S;
  const pylonW = 0.34 * S;
  const pylonD = 0.38 * S;
  const plinthW = 0.56 * S;
  const plinthD = 0.62 * S;
  const plinthH = 0.24 * S;
  const footPadH = 0.055 * S;
  const pylonH = 2.32 * S;
  const pylonX = spanW * 0.5;
  const innerHalfW = pylonX - pylonW * 0.5;
  const archBaseY = footPadH + plinthH + pylonH;
  const gantryH = 0.54 * S;
  const gantryD = 0.36 * S;
  const gantryW = spanW + pylonW * 1.18;
  const gantryCenterY = archBaseY + gantryH * 0.5;
  const gantryTopY = archBaseY + gantryH;
  const ribbonY = 1.08 * S;
  const ribbonH = 0.16 * S;
  const ribbonThick = 0.012 * S;
  const hingeInset = 0.065 * S;
  const hingeX = innerHalfW - hingeInset;
  const ribbonHalfW = hingeX - 0.005 * S;
  const timerW = Math.min(1.18 * S, spanW * 0.42);
  const timerH = 0.36 * S;
  const timerD = 0.28 * S;
  const timerCenterY = gantryTopY + timerH * 0.5 + 0.045 * S;
  const topStackY = hasTimerAndFlags ? (timerCenterY + timerH * 0.5 + 0.03 * S) : (gantryTopY + 0.04 * S);
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    S, spanW, pylonW, pylonD, plinthW, plinthD, plinthH, footPadH, pylonH,
    pylonX, innerHalfW, archBaseY, gantryH, gantryD, gantryW, gantryCenterY, gantryTopY,
    ribbonY, ribbonH, ribbonThick, hingeInset, hingeX, ribbonHalfW,
    timerW, timerH, timerD, timerCenterY, topStackY, smooth
  });

  const matPrimary = makeMat('mat_gate_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matSecondary = makeMat('mat_gate_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_gate_rubber', 'stone_mineral', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRibbon = makeMat('mat_gate_ribbon', 'cloth_accent', {
    color: ribbonHex, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#A9DEF9', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.55, depthWrite: false
  });
  const matLed = makeMat('mat_gate_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSensorLed = makeMat('mat_sensor_led', 'emissive_core', {
    color: screenHex, roughness: 0.14, metalness: 0.10,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.28,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matFinishBanner = makeCanvasDecal('mat_finish_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222D';
    ctx2d.fillRect(0, 0, w, h);

    const sq = 16;
    for (let x = 0; x < w; x += sq) {
      const idx = Math.floor(x / sq);
      ctx2d.fillStyle = idx % 2 === 0 ? '#F4F7FA' : '#181D26';
      ctx2d.fillRect(x, 0, sq, sq);
      ctx2d.fillStyle = idx % 2 === 1 ? '#F4F7FA' : '#181D26';
      ctx2d.fillRect(x, h - sq, sq, sq);
    }

    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, sq + 4, w - 16, h - sq * 2 - 8);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINISH', w * 0.5, h * 0.52, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF4D6', nightEmissiveIntensity: 0.52
  });

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAP 3/3  ·  BEST', w * 0.5, h * 0.25, w - 40);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('00:42.85', w * 0.5, h * 0.66, w - 36);
  }, {
    width: 512, height: 192, roughness: 0.18, metalness: 0.12, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matFlagDecal = makeCanvasDecal('mat_checkered_flag_decal', (ctx2d, w, h) => {
    const cols = 6;
    const rows = 4;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F6F8FB' : '#1B2028';
        ctx2d.fillRect(c * cw, r * ch, cw + 1, ch + 1);
      }
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 192, roughness: 0.68, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
    const rHexCol = rHex(applied.accentColor, p.ribbon);
    const lHexCol = rHex(applied.accentColor, p.emissive);
    const sHexCol = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_gate_primary) matByName.mat_gate_primary.color.set(p.primary);
    if (matByName.mat_gate_secondary) matByName.mat_gate_secondary.color.set(p.secondary);
    if (matByName.mat_gate_rubber) matByName.mat_gate_rubber.color.set(p.dark);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.metal);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_ribbon) matByName.mat_gate_ribbon.color.set(rHexCol);
    if (matByName.mat_gate_led) {
      matByName.mat_gate_led.color.set(lHexCol);
      setDayEmissive(matByName.mat_gate_led, lHexCol, 0.22);
      setNightEmissive(matByName.mat_gate_led, lHexCol, 1.45);
    }
    if (matByName.mat_sensor_led) {
      matByName.mat_sensor_led.color.set(sHexCol);
      setDayEmissive(matByName.mat_sensor_led, sHexCol, 0.28);
      setNightEmissive(matByName.mat_sensor_led, sHexCol, 1.35);
    }
    if (matByName.mat_finish_banner_decal) {
      setDayEmissive(matByName.mat_finish_banner_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_finish_banner_decal, '#FFF4D6', 0.52);
    }
    if (matByName.mat_timer_screen_decal) {
      setDayEmissive(matByName.mat_timer_screen_decal, sHexCol, 0.18);
      setNightEmissive(matByName.mat_timer_screen_decal, sHexCol, 1.15);
    }
  });

  // 1. Twin Pylons: Weighted Rubber Foot Pads, Stepped Plinths, Tapered Columns & Collar Bands
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.08 * S, L.footPadH, L.plinthD + 0.08 * S, 0.018 * S, 2, L.smooth));
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth, 0.86));
  const columnGeo = makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.045 * S, 2, L.smooth, 0.90);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.042 * S, 0.11 * S, L.pylonD + 0.042 * S, 0.018 * S, 2, L.smooth));
  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.09 * S, 0.09 * S, L.pylonD + 0.09 * S, 0.020 * S, 2, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.024 * S, 6);
  const rSpool = 0.042 * S;
  const spoolGeo = makeLatheProfile([
    [0, -0.055 * S], [rSpool * 1.15, -0.055 * S], [rSpool * 1.15, -0.038 * S],
    [rSpool * 0.72, -0.032 * S], [rSpool * 0.72, 0.032 * S],
    [rSpool * 1.15, 0.038 * S], [rSpool * 1.15, 0.055 * S], [0, 0.055 * S]
  ], lodSeg(14, 10));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.18 * S, 0.12 * S, 0.014 * S, 2, L.smooth));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonX;

    const pad = makeMesh(`pylon_foot_pad_${tag}`, footPadGeo, matRubber);
    pad.position.set(px, L.footPadH * 0.5, 0);
    animGroup.add(pad);

    const plinth = markNamedPart(makeMesh(`pylon_plinth_${tag}`, plinthGeo, matPrimary));
    plinth.position.set(px, L.footPadH + L.plinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinth);

    const col = markNamedPart(makeMesh(`pylon_column_${tag}`, columnGeo, matSecondary));
    col.position.set(px, L.footPadH + L.plinthH + L.pylonH * 0.5 - 0.016 * S, 0);
    animGroup.add(col);

    for (const [bIdx, by] of [[1, L.footPadH + L.plinthH + 0.26 * S], [2, L.ribbonY], [3, L.archBaseY - 0.24 * S]]) {
      const collar = makeMesh(`pylon_collar_${tag}_${bIdx}`, collarGeo, bIdx === 2 ? matBrass : matPrimary);
      collar.position.set(px, by, 0);
      animGroup.add(collar);
    }

    const cap = makeMesh(`pylon_cap_${tag}`, capPlateGeo, matSteel);
    cap.position.set(px, L.archBaseY - 0.015 * S, 0);
    animGroup.add(cap);

    // Corner anchor bolts on weighted rubber foot pad
    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`pylon_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matSteel);
        bolt.position.set(px + bx * (L.plinthW * 0.5 - 0.02 * S), L.footPadH + 0.008 * S, bz * (L.plinthD * 0.5 - 0.02 * S));
        animGroup.add(bolt);
      }
    }

    // Inner-face spring-loaded ribbon spool housing
    const bracket = makeMesh(`ribbon_bracket_${tag}`, bracketGeo, matSteel);
    bracket.position.set(px - sx * (L.pylonW * 0.5 + 0.012 * S), L.ribbonY, 0);
    animGroup.add(bracket);

    const spool = makeMesh(`ribbon_spool_${tag}`, spoolGeo, matBrass);
    spool.position.set(sx * L.hingeX, L.ribbonY, 0);
    animGroup.add(spool);

    // Rear pylon conduit pipe for back_34 depth
    const conduitGeo = makeTaperedTube([
      [px, L.footPadH + L.plinthH * 0.5, -L.pylonD * 0.5 - 0.018 * S],
      [px, L.archBaseY - 0.16 * S, -L.pylonD * 0.5 - 0.018 * S],
      [px, L.archBaseY + 0.12 * S, -L.gantryD * 0.5 + 0.02 * S]
    ], 0.020 * S, lodSeg(12, 8), lodSeg(8, 6));
    const conduit = makeMesh(`pylon_conduit_${tag}`, conduitGeo, matRubber);
    animGroup.add(conduit);
    conduitGeo.dispose();

    // Diagonal corner knee-brace strut from pylon up into gantry underside
    makeStrutBetween(
      `gantry_brace_${tag}`,
      [px - sx * (L.pylonW * 0.42), L.archBaseY - 0.44 * S, 0],
      [px - sx * (L.pylonW * 0.5 + 0.38 * S), L.archBaseY + 0.04 * S, 0],
      0.028 * S,
      matSteel,
      { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
  }
  footPadGeo.dispose(); plinthGeo.dispose(); columnGeo.dispose(); collarGeo.dispose();
  capPlateGeo.dispose(); boltGeo.dispose(); spoolGeo.dispose(); bracketGeo.dispose();

  // Asymmetric Hero Accents: Left Pylon Photo-Finish Sensor Pod (+X) & Right Pylon Manual Tension Crank (-X)
  const sensorBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.20 * S, 0.022 * S, 2, L.smooth));
  const sensorPod = markNamedPart(makeMesh('photo_finish_sensor_pod', sensorBoxGeo, matRubber));
  sensorPod.position.set(L.pylonX + L.pylonW * 0.5 + 0.075 * S, L.ribbonY + 0.34 * S, 0.02 * S);
  animGroup.add(sensorPod);
  sensorBoxGeo.dispose();

  const rLens = 0.048 * S;
  const lensBezelGeo = makeLatheProfile([
    [0, 0], [rLens * 1.18, 0], [rLens * 1.18, 0.055 * S], [rLens * 0.85, 0.055 * S], [0, 0.042 * S]
  ], lodSeg(14, 10));
  const lensBezel = makeMesh('sensor_lens_bezel', lensBezelGeo, matSteel);
  lensBezel.rotation.x = Math.PI * 0.5;
  lensBezel.position.set(L.pylonX + L.pylonW * 0.5 + 0.075 * S, L.ribbonY + 0.34 * S, 0.11 * S);
  animGroup.add(lensBezel);
  lensBezelGeo.dispose();

  const lensGlass = makeMesh('sensor_lens_glass', new THREE.SphereGeometry(rLens * 0.78, 12, 8), matSensorLed, false);
  lensGlass.scale.set(1, 1, 0.42);
  lensGlass.position.set(L.pylonX + L.pylonW * 0.5 + 0.075 * S, L.ribbonY + 0.34 * S, 0.162 * S);
  animGroup.add(lensGlass);

  const rCrank = 0.115 * S;
  const crankWheel = markNamedPart(makeMesh('ribbon_tension_wheel', new THREE.TorusGeometry(rCrank, 0.018 * S, 8, lodSeg(18, 12)), matBrass));
  crankWheel.rotation.y = Math.PI * 0.5;
  crankWheel.position.set(-L.pylonX - L.pylonW * 0.5 - 0.065 * S, L.ribbonY, 0);
  animGroup.add(crankWheel);

  makeStrutBetween(
    'ribbon_crank_axle',
    [-L.pylonX - L.pylonW * 0.40, L.ribbonY, 0],
    [-L.pylonX - L.pylonW * 0.5 - 0.075 * S, L.ribbonY, 0],
    0.024 * S,
    matSteel,
    { embed: 0.018 * S, parent: animGroup }
  );
  makeStrutBetween(
    'ribbon_crank_handle',
    [-L.pylonX - L.pylonW * 0.5 - 0.065 * S, L.ribbonY + rCrank, 0],
    [-L.pylonX - L.pylonW * 0.5 - 0.165 * S, L.ribbonY + rCrank, 0],
    0.016 * S,
    matPrimary,
    { embed: 0.012 * S, parent: animGroup }
  );

  // 2. Overhead Gantry Arch, Double-Sided Recessed FINISH Marquee & LED Bulbs
  const gantryBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW, L.gantryH, L.gantryD, 0.036 * S, 2, L.smooth));
  const gantryBody = markNamedPart(makeMesh('gantry_arch_beam', gantryBodyGeo, matPrimary));
  gantryBody.position.set(0, L.gantryCenterY, 0);
  animGroup.add(gantryBody);
  gantryBodyGeo.dispose();

  const marqueeW = L.spanW * 0.82;
  const marqueeH = L.gantryH * 0.70;
  const marqueeD = 0.048 * S;
  const frontMarqueeGeo = makeRecessedPanel(marqueeW, marqueeH, marqueeD, 0.028 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const frontMarquee = markNamedPart(makeMesh('gantry_marquee_front', frontMarqueeGeo, matRubber));
  frontMarquee.position.set(0, L.gantryCenterY, L.gantryD * 0.5 + marqueeD * 0.5 - 0.006 * S);
  animGroup.add(frontMarquee);
  frontMarqueeGeo.dispose();

  const backMarqueeGeo = makeRecessedPanel(marqueeW, marqueeH, marqueeD, 0.028 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' });
  const backMarquee = markNamedPart(makeMesh('gantry_marquee_back', backMarqueeGeo, matRubber));
  backMarquee.position.set(0, L.gantryCenterY, -(L.gantryD * 0.5 + marqueeD * 0.5 - 0.006 * S));
  animGroup.add(backMarquee);
  backMarqueeGeo.dispose();

  mountSurfaceDecal('finish_sign_front', frontMarquee, matFinishBanner, [marqueeW - 0.068 * S, marqueeH - 0.068 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.015 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('finish_sign_back', backMarquee, matFinishBanner, [marqueeW - 0.068 * S, marqueeH - 0.068 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.015 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top roof rib plate & twin pylon cap beacon domes (polished top_down & night glow)
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW - 0.14 * S, 0.055 * S, L.gantryD - 0.06 * S, 0.016 * S, 2, L.smooth));
  const roofCap = makeMesh('gantry_roof_cap', roofCapGeo, matSteel);
  roofCap.position.set(0, L.gantryTopY + 0.018 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const rBeacon = 0.062 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [rBeacon * 1.18, 0], [rBeacon * 1.05, 0.045 * S], [0, 0.045 * S]
  ], lodSeg(14, 10));
  const beaconCoreGeo = new THREE.SphereGeometry(rBeacon * 0.62, 10, 8);
  const beaconDomeGeo = new THREE.SphereGeometry(rBeacon * 0.94, 12, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.pylonX;
    const bBase = makeMesh(`pylon_beacon_base_${tag}`, beaconBaseGeo, matRubber);
    bBase.position.set(bx, L.gantryTopY + 0.025 * S, 0);
    animGroup.add(bBase);

    const bCore = makeMesh(`pylon_beacon_core_${tag}`, beaconCoreGeo, matLed, false);
    bCore.position.set(bx, L.gantryTopY + 0.075 * S, 0);
    animGroup.add(bCore);

    const bDome = makeMesh(`pylon_beacon_dome_${tag}`, beaconDomeGeo, matGlass, false);
    bDome.position.set(bx, L.gantryTopY + 0.078 * S, 0);
    animGroup.add(bDome);
  }
  beaconBaseGeo.dispose(); beaconCoreGeo.dispose(); beaconDomeGeo.dispose();

  // Localized LED marquee bulbs along top rim (front & back)
  const rBulb = 0.022 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
  const bulbCount = Math.max(5, Math.min(9, Math.round(gateWidth * 2.1)));
  for (let i = 0; i < bulbCount; i++) {
    const u = bulbCount === 1 ? 0 : (i / (bulbCount - 1)) * 2 - 1;
    const bx = u * (marqueeW * 0.46);
    for (const sz of [-1, 1]) {
      const bulb = makeMesh(`marquee_led_${sz > 0 ? 'f' : 'b'}_${i + 1}`, bulbGeo, matLed, false);
      bulb.position.set(bx, L.gantryCenterY + marqueeH * 0.5 + 0.036 * S, sz * (L.gantryD * 0.5 + 0.012 * S));
      animGroup.add(bulb);
    }
  }
  bulbGeo.dispose();

  // 3. Optional Crown Structure: Digital Race Timer Scoreboard & Twin Checkered Winner Flags
  if (hasTimerAndFlags) {
    const timerPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timerW * 0.72, 0.065 * S, L.timerD * 0.82, 0.012 * S, 2, L.smooth));
    const timerPedestal = makeMesh('timer_pedestal', timerPedestalGeo, matSteel);
    timerPedestal.position.set(0, L.gantryTopY + 0.042 * S, 0);
    animGroup.add(timerPedestal);
    timerPedestalGeo.dispose();

    const timerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timerW, L.timerH, L.timerD, 0.032 * S, 2, L.smooth));
    const timerBox = markNamedPart(makeMesh('race_timer_housing', timerBoxGeo, matRubber));
    timerBox.position.set(0, L.timerCenterY, 0);
    animGroup.add(timerBox);
    timerBoxGeo.dispose();

    const timerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timerW + 0.036 * S, 0.042 * S, L.timerD + 0.036 * S, 0.012 * S, 2, L.smooth));
    const timerTrim = makeMesh('race_timer_crown_trim', timerTrimGeo, matBrass);
    timerTrim.position.set(0, L.timerCenterY + L.timerH * 0.5 - 0.012 * S, 0);
    animGroup.add(timerTrim);
    timerTrimGeo.dispose();

    mountSurfaceDecal('race_timer_screen_front', timerBox, matTimerDecal, [L.timerW * 0.86, L.timerH * 0.74], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('race_timer_screen_back', timerBox, matTimerDecal, [L.timerW * 0.86, L.timerH * 0.74], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin angled checkered winner flags flanking the timer
    const flagW = 0.46 * S;
    const flagH = 0.30 * S;
    const flagThick = 0.014 * S;
    const poleLen = 0.74 * S;
    const rPole = 0.016 * S;
    const finialGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    const flagClothGeo = makeSubdividedSheet(flagW, flagH, flagThick, {
      segX: 8, segY: 4, pleatAmp: 0.016 * S, pleatCount: 1.5, curveZ: 0.022 * S
    });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const mountX = sx * Math.min(L.pylonX * 0.62, L.timerW * 0.5 + 0.28 * S);
      const flagGroup = makeOffsetGroup(animGroup, `winner_flag_${tag}`, {
        pos: [mountX, L.gantryTopY + 0.025 * S, 0],
        rot: [0, 0, -sx * 0.28]
      });

      const poleGeo = makeTaperedTube([[0, -0.02 * S, 0], [0, poleLen, 0]], [rPole * 1.15, rPole * 0.85], 6, 8);
      const pole = makeMesh(`flag_pole_${tag}`, poleGeo, matBrass);
      flagGroup.add(pole);
      poleGeo.dispose();

      const finial = makeMesh(`flag_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(0, poleLen + 0.018 * S, 0);
      flagGroup.add(finial);

      const cloth = markNamedPart(makeMesh(`flag_cloth_${tag}`, flagClothGeo, matSecondary));
      cloth.position.set(sx * (flagW * 0.5 + rPole * 0.65), poleLen - flagH * 0.52, 0);
      flagGroup.add(cloth);

      mountSurfaceDecal(`flag_decal_${tag}_f`, cloth, matFlagDecal, [flagW * 0.92, flagH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: flagGroup
      });
      mountSurfaceDecal(`flag_decal_${tag}_b`, cloth, matFlagDecal, [flagW * 0.92, flagH * 0.88], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: flagGroup
      });
    }
    finialGeo.dispose();
    flagClothGeo.dispose();
  }

  // 4. Articulated Breakaway Finish Ribbon Halves (hinge_mechanism: door_l_pivot & door_r_pivot)
  const openAngRad = openAmount * 1.24;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.ribbonY, 0], {
    role: 'ribbon_gate_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 85] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAngRad, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, L.ribbonY, 0], {
    role: 'ribbon_gate_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 85] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAngRad, 0] });

  const ribbonSheetGeo = makeSubdividedSheet(L.ribbonHalfW, L.ribbonH, L.ribbonThick, {
    segX: lodSeg(14, 8),
    segY: 4,
    pleatAmp: (0.007 + openAmount * 0.014) * S,
    pleatCount: 2.0,
    curveZ: (0.012 + openAmount * 0.032) * S
  });
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.ribbonH + 0.022 * S, 0.032 * S, 0.008 * S, 2, L.smooth));
  const hemStripGeo = makeRoundedBox(L.ribbonHalfW - 0.02 * S, 0.018 * S, L.ribbonThick + 0.008 * S, 0.004 * S, 1, 2.4);

  const ribbonL = markNamedPart(makeMesh('ribbon_half_l', ribbonSheetGeo, matRibbon));
  ribbonL.position.set(-L.ribbonHalfW * 0.5, 0, 0);
  doorLOffset.add(ribbonL);

  const clampL = makeMesh('ribbon_clamp_l', clampGeo, matBrass);
  clampL.position.set(-0.022 * S, 0, 0);
  doorLOffset.add(clampL);

  const ribbonR = markNamedPart(makeMesh('ribbon_half_r', ribbonSheetGeo, matRibbon));
  ribbonR.position.set(L.ribbonHalfW * 0.5, 0, 0);
  doorROffset.add(ribbonR);

  const clampR = makeMesh('ribbon_clamp_r', clampGeo, matBrass);
  clampR.position.set(0.022 * S, 0, 0);
  doorROffset.add(clampR);

  for (const sy of [-1, 1]) {
    const hemL = makeMesh(`ribbon_hem_l_${sy > 0 ? 't' : 'b'}`, hemStripGeo, matBrass);
    hemL.position.set(-L.ribbonHalfW * 0.5, sy * (L.ribbonH * 0.5 - 0.012 * S), 0);
    doorLOffset.add(hemL);

    const hemR = makeMesh(`ribbon_hem_r_${sy > 0 ? 't' : 'b'}`, hemStripGeo, matBrass);
    hemR.position.set(L.ribbonHalfW * 0.5, sy * (L.ribbonH * 0.5 - 0.012 * S), 0);
    doorROffset.add(hemR);
  }
  ribbonSheetGeo.dispose(); clampGeo.dispose(); hemStripGeo.dispose();

  // Center breakaway star emblem seal mounted on left ribbon tip (protrudes cleanly in +Z/-Z, zero coplanar clash)
  const starPts = [];
  const starSpikes = 5;
  for (let i = 0; i < starSpikes * 2; i++) {
    const ang = (i / (starSpikes * 2)) * Math.PI * 2 + Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.105 : 0.048) * S;
    starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const sealMesh = markNamedPart(makeMesh('ribbon_breakaway_seal', sealGeo, matBrass));
  sealMesh.position.set(-L.ribbonHalfW, 0, 0.018 * S);
  doorLOffset.add(sealMesh);
  sealGeo.dispose();

  // 5. Standard Sockets & Non-Blocking Portal Colliders
  addSocket('interior_socket', animGroup, [0, L.ribbonY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pylonX, L.gantryTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.pylonX, L.gantryTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // 3-piece portal colliders so runners/vehicles pass cleanly through the ribbon opening
  addCollider({
    name: 'col_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pylonX, L.archBaseY * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, L.archBaseY * 0.5, L.plinthD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pylonX, L.archBaseY * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, L.archBaseY * 0.5, L.plinthD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_gantry_arch',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.gantryCenterY, 0],
    halfExtents: [L.gantryW * 0.5, L.gantryH * 0.55, L.gantryD * 0.55],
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