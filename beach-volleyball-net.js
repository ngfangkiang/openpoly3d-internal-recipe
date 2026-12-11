// Asset: beach_volleyball_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Beach Volleyball Net

export const meta = {
  id: 'beach_volleyball_net',
  name: 'Beach Volleyball Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_court_divider', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['beach', 'volleyball', 'net', 'sports', 'summer', 'outdoor', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    ball_spot: 'Court-side sand spot for placing a volleyball or small beach pickup',
    pole_top_l: 'Top of left net post for flags, beacons, or status VFX',
    pole_top_r: 'Top of right net post for flags, beacons, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_resort',
      options: ['sunset_resort', 'pro_tournament', 'tropical_tiki']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasCourtGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarLamps: {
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
      label: 'Sunset Resort Court',
      values: { colorway: 'sunset_resort', accentColor: '', netSpan: 3.4, hasCourtGear: true, hasSolarLamps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tiki Net',
      values: { colorway: 'tropical_tiki', accentColor: '', netSpan: 2.6, hasCourtGear: false, hasSolarLamps: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Pro Championship Court',
      values: { colorway: 'pro_tournament', accentColor: '', netSpan: 4.4, hasCourtGear: true, hasSolarLamps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Beach Match',
      values: { colorway: 'sunset_resort', accentColor: '#FF9E2C', netSpan: 3.6, hasCourtGear: true, hasSolarLamps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Practice Net',
      values: { colorway: 'pro_tournament', accentColor: '#00E5FF', netSpan: 3.8, hasCourtGear: false, hasSolarLamps: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'beach_volleyball',
    'beach_umbrella_lounger',
    'lifeguard_watch_tower',
    'beach_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_resort', 'pro_tournament', 'tropical_tiki'], 'sunset_resort');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 2.6, 4.4, 3.4);
  const hasCourtGear = options.hasCourtGear !== undefined ? Boolean(options.hasCourtGear) : true;
  const hasSolarLamps = options.hasSolarLamps !== undefined ? Boolean(options.hasSolarLamps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasCourtGear, hasSolarLamps, nightMode, scale: scaleVal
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
    sunset_resort: {
      pole: '#E8EDF2',
      pad: '#FF6B57',
      tape: '#FFF6E5',
      rope: '#D9CBB8',
      hardware: '#3E4652',
      brass: '#D4A24C',
      sand: '#E2C285',
      line: '#FF8A5B',
      ballA: '#FFF6E5',
      ballB: '#2F6FD6',
      glow: '#FF9E2C'
    },
    pro_tournament: {
      pole: '#B8C4D0',
      pad: '#2F6FD6',
      tape: '#F2C94C',
      rope: '#3A414A',
      hardware: '#323842',
      brass: '#C9A24B',
      sand: '#DEC38E',
      line: '#2F6FD6',
      ballA: '#F2C94C',
      ballB: '#2F6FD6',
      glow: '#00E5FF'
    },
    tropical_tiki: {
      pole: '#9C6B3F',
      pad: '#3B8C5A',
      tape: '#FFF3D6',
      rope: '#C8A87A',
      hardware: '#4A3A2E',
      brass: '#D4A24C',
      sand: '#E6C88B',
      line: '#E86A42',
      ballA: '#FFF3D6',
      ballB: '#E86A42',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_resort;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = netSpan * 0.5 * S;
  const poleH = 2.18 * S;
  const rPoleBot = 0.056 * S;
  const rPoleTop = 0.044 * S;
  const rPad = 0.088 * S;
  const padBotY = 0.22 * S;
  const padTopY = 1.38 * S;
  const netTopY = 2.02 * S;
  const netBotY = 1.22 * S;
  const netH = netTopY - netBotY;
  const sleeveX = halfSpan - 0.13 * S;
  const topSag = 0.032 * S;
  const botSag = 0.018 * S;
  const rBall = 0.145 * S;
  const boardX = halfSpan + 0.25 * S;
  const boardY = 1.56 * S;

  const L = strictLayout({
    S, halfSpan, poleH, rPoleBot, rPoleTop, rPad, padBotY, padTopY,
    netTopY, netBotY, netH, sleeveX, topSag, botSag, rBall, boardX, boardY
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matPole = makeMat('mat_vball_pole', 'secondary_trim', {
    color: pal.pole, roughness: colorway === 'tropical_tiki' ? 0.72 : 0.36, metalness: colorway === 'tropical_tiki' ? 0.04 : 0.42,
    microKind: colorway === 'tropical_tiki' ? 'wood' : 'metal'
  });
  const matPad = makeMat('mat_vball_pad', 'primary_surface', {
    color: pal.pad, roughness: 0.46, metalness: 0.04, microKind: 'leather'
  });
  const matTape = makeMat('mat_vball_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_vball_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matHardware = makeMat('mat_vball_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_vball_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSand = makeMat('mat_vball_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matLine = makeMat('mat_vball_line', 'cloth_accent', {
    color: pal.line, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAntennaRed = makeMat('mat_vball_ant_red', 'secondary_trim', {
    color: '#D93B3B', roughness: 0.36, metalness: 0.08
  });
  const matAntennaWhite = makeMat('mat_vball_ant_white', 'secondary_trim', {
    color: '#F5F7FA', roughness: 0.36, metalness: 0.06
  });
  const matBallA = makeMat('mat_vball_ball_a', 'primary_surface', {
    color: pal.ballA, roughness: 0.36, metalness: 0.04
  });
  const matBallB = makeMat('mat_vball_ball_b', 'cloth_accent', {
    color: pal.ballB, roughness: 0.38, metalness: 0.04
  });
  const matGlass = makeMat('mat_vball_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLampGlow = makeMat('mat_vball_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_resort;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vball_pole) matByName.mat_vball_pole.color.set(p.pole);
    if (matByName.mat_vball_pad) matByName.mat_vball_pad.color.set(p.pad);
    if (matByName.mat_vball_tape) matByName.mat_vball_tape.color.set(p.tape);
    if (matByName.mat_vball_rope) matByName.mat_vball_rope.color.set(p.rope);
    if (matByName.mat_vball_hardware) matByName.mat_vball_hardware.color.set(p.hardware);
    if (matByName.mat_vball_brass) matByName.mat_vball_brass.color.set(p.brass);
    if (matByName.mat_vball_sand) matByName.mat_vball_sand.color.set(p.sand);
    if (matByName.mat_vball_line) matByName.mat_vball_line.color.set(p.line);
    if (matByName.mat_vball_ball_a) matByName.mat_vball_ball_a.color.set(p.ballA);
    if (matByName.mat_vball_ball_b) matByName.mat_vball_ball_b.color.set(p.ballB);
    if (matByName.mat_vball_lamp_glow) {
      matByName.mat_vball_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vball_lamp_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_vball_lamp_glow, gHex, 1.45);
    }
  });

  const catY = (baseY, x, sag) => {
    const u = Math.max(-1, Math.min(1, x / L.sleeveX));
    return baseY - sag * (1 - u * u);
  };

  // 1. Court centerline tape & grounded sand mounds
  const centerLineGeo = makeRoundedBox(L.halfSpan * 2.0 - 0.18 * S, 0.022 * S, 0.085 * S, 0.008 * S, 2, smooth);
  const centerLine = markNamedPart(makeMesh('court_center_line', centerLineGeo, matLine));
  centerLine.position.set(0, 0.011 * S, 0);
  animGroup.add(centerLine);
  centerLineGeo.dispose();

  const sandMoundGeo = makeLatheProfile([
    [0, 0],
    [0.36 * S, 0],
    [0.34 * S, 0.032 * S],
    [0.24 * S, 0.082 * S],
    [0.12 * S, 0.105 * S],
    [0, 0.112 * S]
  ], 14);
  const basePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.135 * S, 0],
    [0.135 * S, 0.034 * S],
    [0.095 * S, 0.056 * S],
    [0.072 * S, 0.12 * S],
    [0, 0.12 * S]
  ], 12));
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.96, L.poleH * 0.45],
    [L.rPoleTop, L.poleH],
    [0, L.poleH]
  ], 14);
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.88, 0],
    [L.rPad, 0.06 * S],
    [L.rPad * 1.02, (L.padTopY - L.padBotY) * 0.5],
    [L.rPad, (L.padTopY - L.padBotY) - 0.06 * S],
    [L.rPad * 0.86, L.padTopY - L.padBotY],
    [0, L.padTopY - L.padBotY]
  ], 14);
  const padStrapGeo = new THREE.TorusGeometry(L.rPad + 0.009 * S, 0.013 * S, 6, 16);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.024 * S, 0.16 * S],
    [0.034 * S, 0.18 * S],
    [0.034 * S, 0.21 * S],
    [0, 0.22 * S]
  ], 10));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.18, 0],
    [L.rPoleTop * 1.24, 0.032 * S],
    [L.rPoleTop * 0.92, 0.078 * S],
    [0, 0.095 * S]
  ], 12));
  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.32, 0],
    [L.rPoleTop * 1.48, 0.036 * S],
    [L.rPoleTop * 1.26, 0.052 * S],
    [0, 0.052 * S]
  ], 12));
  const lampGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.12, 0],
    [L.rPoleTop * 1.22, 0.065 * S],
    [L.rPoleTop * 1.12, 0.125 * S],
    [0, 0.125 * S]
  ], 12);
  const lampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.56, 0],
    [L.rPoleTop * 1.44, 0.028 * S],
    [L.rPoleTop * 0.85, 0.058 * S],
    [0, 0.066 * S]
  ], 12));
  const lampCoreGeo = new THREE.SphereGeometry(L.rPoleTop * 0.62, 10, 8);
  const eyeRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12);

  for (const sx of [-1, 1]) {
    const side = sx < 0 ? 'l' : 'r';
    const px = sx * L.halfSpan;

    const mound = makeMesh(`sand_mound_${side}`, sandMoundGeo, matSand);
    mound.position.set(px, 0, 0);
    animGroup.add(mound);

    const basePlate = makeMesh(`pole_base_collar_${side}`, basePlateGeo, matHardware);
    basePlate.position.set(px, 0.08 * S, 0);
    animGroup.add(basePlate);

    const pole = markNamedPart(makeMesh(`net_pole_${side}`, poleGeo, matPole));
    pole.position.set(px, 0.04 * S, 0);
    animGroup.add(pole);

    const pad = markNamedPart(makeMesh(`pole_pad_${side}`, padGeo, matPad));
    pad.position.set(px, L.padBotY, 0);
    animGroup.add(pad);

    for (const [si, frac] of [0.16, 0.50, 0.84].entries()) {
      const sy = L.padBotY + (L.padTopY - L.padBotY) * frac;
      const strap = makeMesh(`pad_strap_${side}_${si + 1}`, padStrapGeo, matHardware);
      strap.rotation.x = Math.PI * 0.5;
      strap.position.set(px, sy, 0);
      animGroup.add(strap);

      const buckle = makeMesh(`pad_buckle_${side}_${si + 1}`, buckleGeo, matBrass);
      buckle.position.set(px, sy, L.rPad + 0.012 * S);
      animGroup.add(buckle);
    }

    // Top solar lantern or metal finial
    if (hasSolarLamps) {
      const lBase = makeMesh(`solar_lamp_base_${side}`, lampBaseGeo, matHardware);
      lBase.position.set(px, L.poleH + 0.02 * S, 0);
      animGroup.add(lBase);

      const lCore = markNamedPart(makeMesh(`solar_lamp_core_${side}`, lampCoreGeo, matLampGlow, false));
      lCore.position.set(px, L.poleH + 0.12 * S, 0);
      animGroup.add(lCore);

      const lGlass = makeMesh(`solar_lamp_glass_${side}`, lampGlassGeo, matGlass, false);
      lGlass.position.set(px, L.poleH + 0.068 * S, 0);
      animGroup.add(lGlass);

      const lCap = makeMesh(`solar_lamp_cap_${side}`, lampCapGeo, matHardware);
      lCap.position.set(px, L.poleH + 0.188 * S, 0);
      animGroup.add(lCap);
    } else {
      const finial = makeMesh(`pole_finial_${side}`, finialGeo, matBrass);
      finial.position.set(px, L.poleH + 0.02 * S, 0);
      animGroup.add(finial);
    }

    // Outer guy-lines & angled sand stakes
    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const stakeX = px + sx * 0.54 * S;
      const stakeZ = sz * 0.34 * S;
      const stake = makeMesh(`guy_stake_${side}_${tagZ}`, stakeGeo, matBrass);
      stake.position.set(stakeX, 0.0, stakeZ);
      stake.rotation.z = -sx * 0.28;
      stake.rotation.x = sz * 0.16;
      animGroup.add(stake);

      makeStrutBetween(
        `guy_line_${side}_${tagZ}`,
        [px, L.netTopY + 0.04 * S, 0],
        [stakeX - sx * 0.04 * S, 0.15 * S, stakeZ],
        0.008 * S,
        matRope,
        { radialSeg: 5, embed: 0.015 * S, parent: animGroup }
      );
    }

    // Tension tie-straps bridging pole to net side sleeve (top, mid, bottom)
    for (const [ti, ty] of [L.netBotY + 0.03 * S, (L.netBotY + L.netTopY) * 0.5, L.netTopY - 0.02 * S].entries()) {
      makeStrutBetween(
        `net_tie_${side}_${ti + 1}`,
        [px, ty, 0],
        [sx * L.sleeveX, ty, 0],
        0.011 * S,
        matHardware,
        { radialSeg: 6, embed: 0.018 * S, parent: animGroup }
      );
      const ring = makeMesh(`pole_eyebolt_${side}_${ti + 1}`, eyeRingGeo, matBrass);
      ring.position.set(px - sx * (L.rPoleTop + 0.016 * S), ty, 0);
      animGroup.add(ring);
    }
  }
  sandMoundGeo.dispose(); basePlateGeo.dispose(); poleGeo.dispose(); padGeo.dispose();
  padStrapGeo.dispose(); buckleGeo.dispose(); stakeGeo.dispose(); finialGeo.dispose();
  lampBaseGeo.dispose(); lampGlassGeo.dispose(); lampCapGeo.dispose(); lampCoreGeo.dispose(); eyeRingGeo.dispose();

  // 2. Tension Winch Crank on Left Pole (-X outer face)
  const winchY = 1.16 * S;
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.13 * S, 0.095 * S, 0.014 * S, 2, smooth));
  const winchBox = markNamedPart(makeMesh('tension_winch_box', winchBoxGeo, matHardware));
  winchBox.position.set(-L.halfSpan - L.rPad * 0.85, winchY, 0);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.056 * S, 0.042 * S, 0.45),
    0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const winchGear = makeMesh('tension_winch_gear', gearGeo, matBrass);
  winchGear.position.set(-L.halfSpan - L.rPad * 0.92, winchY, 0.056 * S);
  animGroup.add(winchGear);
  gearGeo.dispose();

  makeStrutBetween(
    'tension_crank_arm',
    [-L.halfSpan - L.rPad * 0.92, winchY, 0.068 * S],
    [-L.halfSpan - L.rPad * 0.92 - 0.095 * S, winchY - 0.065 * S, 0.068 * S],
    0.012 * S,
    matHardware,
    { radialSeg: 6, embed: 0.012 * S, parent: animGroup }
  );
  const handleGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.020 * S, 0.045 * S], [0.017 * S, 0.09 * S], [0, 0.095 * S]
  ], 10);
  const crankHandle = makeMesh('tension_crank_handle', handleGeo, matPad);
  crankHandle.rotation.x = Math.PI * 0.5;
  crankHandle.position.set(-L.halfSpan - L.rPad * 0.92 - 0.095 * S, winchY - 0.065 * S, 0.062 * S);
  animGroup.add(crankHandle);
  handleGeo.dispose();

  // 3. Net Side Sleeves, Catenary Top/Bottom Tapes, Woven Rope Lattice & Striped Antennae
  const sleeveGeo = makeRoundedBox(0.068 * S, L.netH + 0.065 * S, 0.036 * S, 0.009 * S, 2, smooth);
  const antSegH = 0.092 * S;
  const antSegGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, antSegH], [0, antSegH]
  ], 8);
  const antRodGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, L.netH], [0, L.netH]
  ], 8);
  const antTipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  const matSleeveDecal = makeCanvasDecal('mat_vball_sleeve_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D3557';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUN', w * 0.5, h * 0.34, w - 32);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillText('CUP', w * 0.5, h * 0.68, w - 32);
  }, { width: 128, height: 256, roughness: 0.55, metalness: 0.05 });

  for (const sx of [-1, 1]) {
    const side = sx < 0 ? 'l' : 'r';
    const sleeve = markNamedPart(makeMesh(`net_side_sleeve_${side}`, sleeveGeo, matTape));
    sleeve.position.set(sx * L.sleeveX, (L.netBotY + L.netTopY) * 0.5, 0);
    animGroup.add(sleeve);

    mountSurfaceDecal(`sleeve_banner_f_${side}`, sleeve, matSleeveDecal, [0.052 * S, 0.24 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal(`sleeve_banner_b_${side}`, sleeve, matSleeveDecal, [0.052 * S, 0.24 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower antenna pocket & 5 alternating red/white striped fiberglass segments above net
    const antX = sx * (L.sleeveX - 0.012 * S);
    const antZ = 0.024 * S;
    const antRod = makeMesh(`antenna_base_${side}`, antRodGeo, matAntennaWhite);
    antRod.position.set(antX, L.netBotY, antZ);
    animGroup.add(antRod);

    for (let ai = 0; ai < 5; ai++) {
      const segMat = ai % 2 === 0 ? matAntennaRed : matAntennaWhite;
      const seg = makeMesh(`antenna_seg_${side}_${ai + 1}`, antSegGeo, segMat);
      seg.position.set(antX, L.netTopY + 0.01 * S + ai * antSegH, antZ);
      animGroup.add(seg);
    }
    const antTip = makeMesh(`antenna_tip_${side}`, antTipGeo, matAntennaRed);
    antTip.position.set(antX, L.netTopY + 0.01 * S + 5 * antSegH, antZ);
    animGroup.add(antTip);
  }
  sleeveGeo.dispose(); antSegGeo.dispose(); antRodGeo.dispose(); antTipGeo.dispose();

  const buildCatenaryPoints = (baseY, sag, steps = 8) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -L.sleeveX + t * (L.sleeveX * 2);
      pts.push([x, catY(baseY, x, sag), 0]);
    }
    return pts;
  };

  const topTapeGeo = makeTaperedTube(buildCatenaryPoints(L.netTopY, L.topSag, 10), 0.036 * S, 14, 6, {
    profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
  });
  const topTape = markNamedPart(makeMesh('net_top_tape', topTapeGeo, matTape));
  animGroup.add(topTape);
  topTapeGeo.dispose();

  const botTapeGeo = makeTaperedTube(buildCatenaryPoints(L.netBotY, L.botSag, 10), 0.026 * S, 14, 6, {
    profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1]
  });
  const botTape = markNamedPart(makeMesh('net_bottom_tape', botTapeGeo, matTape));
  animGroup.add(botTape);
  botTapeGeo.dispose();

  // Woven 3D net lattice (6 horizontal catenary cords + dynamic vertical cords)
  const hRows = 6;
  for (let r = 1; r <= hRows; r++) {
    const frac = r / (hRows + 1);
    const rowY = L.netBotY + L.netH * frac;
    const rowSag = L.botSag + (L.topSag - L.botSag) * frac;
    const hGeo = makeTaperedTube(buildCatenaryPoints(rowY, rowSag, 8), 0.008 * S, 10, 5);
    const hCord = makeMesh(`net_cord_h_${r}`, hGeo, matRope, false);
    animGroup.add(hCord);
    hGeo.dispose();
  }

  const vCols = Math.max(7, Math.round((L.sleeveX * 2) / (0.26 * S)));
  for (let c = 1; c < vCols; c++) {
    const vx = -L.sleeveX + (c / vCols) * (L.sleeveX * 2);
    makeStrutBetween(
      `net_cord_v_${c}`,
      [vx, catY(L.netBotY, vx, L.botSag), 0],
      [vx, catY(L.netTopY, vx, L.topSag), 0],
      0.0065 * S,
      matRope,
      { radialSeg: 5, embed: 0.012 * S, shadow: false, parent: animGroup }
    );
  }

  // 4. Optional Court Gear: Pole-Mounted Flip Scoreboard + Beach Volleyball
  if (hasCourtGear) {
    // Twin clamp brackets bridging right pole to scoreboard
    for (const [bi, by] of [L.boardY - 0.06 * S, L.boardY + 0.06 * S].entries()) {
      makeStrutBetween(
        `scoreboard_clamp_${bi + 1}`,
        [L.halfSpan, by, 0],
        [L.boardX - 0.16 * S, by, 0],
        0.014 * S,
        matHardware,
        { radialSeg: 6, embed: 0.018 * S, parent: animGroup }
      );
    }

    const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      0.36 * S, 0.24 * S, 0.072 * S, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }
    ));
    const boardMesh = markNamedPart(makeMesh('court_scoreboard', boardGeo, matHardware));
    boardMesh.position.set(L.boardX, L.boardY, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const matScoreDecal = makeCanvasDecal('mat_vball_score_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E63946';
      ctx2d.fillRect(14, 24, w * 0.5 - 22, h - 38);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(w * 0.5 + 8, 24, w * 0.5 - 22, h - 38);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('18', w * 0.25 + 2, h * 0.58, w * 0.40);
      ctx2d.fillText('15', w * 0.75 - 2, h * 0.58, w * 0.40);
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillStyle = '#FFD166';
      ctx2d.fillText('MATCH SCORE', w * 0.5, 13, w - 24);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.08, transparent: false });

    mountSurfaceDecal('scoreboard_face_front', boardMesh, matScoreDecal, [0.30 * S, 0.18 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.020 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const matBackDecal = makeCanvasDecal('mat_vball_board_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3240';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BEACH OPEN', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('scoreboard_face_back', boardMesh, matBackDecal, [0.28 * S, 0.16 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const scoreLedGeo = makeRoundedBox(0.28 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const scoreLed = makeMesh('scoreboard_led_strip', scoreLedGeo, matLampGlow, false);
    scoreLed.position.set(L.boardX, L.boardY + 0.128 * S, 0.016 * S);
    animGroup.add(scoreLed);
    scoreLedGeo.dispose();

    // Court-side Beach Volleyball resting on sculpted sand cradle
    const ballX = L.halfSpan * 0.42;
    const ballZ = 0.42 * S;
    const ballCradleGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.15, scaleY: 0.24, scaleZ: 1.05, seed: 11
    });
    const ballCradle = makeMesh('volleyball_sand_cradle', ballCradleGeo, matSand);
    ballCradle.position.set(ballX, 0.022 * S, ballZ);
    animGroup.add(ballCradle);
    ballCradleGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
    const ballMesh = markNamedPart(makeMesh('beach_volleyball_prop', ballGeo, matBallA));
    ballMesh.position.set(ballX, L.rBall + 0.015 * S, ballZ);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const panelBandGeo = new THREE.TorusGeometry(L.rBall + 0.001 * S, 0.012 * S, 6, 22);
    for (const [pi, rot] of [[0, 0, 0], [Math.PI * 0.5, 0, 0], [0, Math.PI * 0.5, 0]].entries()) {
      const band = makeMesh(`volleyball_seam_${pi + 1}`, panelBandGeo, pi === 0 ? matBallB : matPad);
      band.position.set(ballX, L.rBall + 0.015 * S, ballZ);
      band.rotation.set(rot[0], rot[1], rot[2]);
      animGroup.add(band);
    }
    panelBandGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('ball_spot', animGroup, [L.halfSpan * 0.42, 0.02 * S, 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pole_top_l', animGroup, [-L.halfSpan, L.poleH + (hasSolarLamps ? 0.26 * S : 0.11 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pole_top_r', animGroup, [L.halfSpan, L.poleH + (hasSolarLamps ? 0.26 * S : 0.11 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_net_plane',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.netBotY + L.netTopY) * 0.5, 0],
    halfExtents: [L.halfSpan, L.netH * 0.52, 0.06 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pole_l',
    type: 'capsule',
    parentNode: animGroup,
    center: [-L.halfSpan, L.poleH * 0.5, 0],
    radius: L.rPad * 1.1,
    height: L.poleH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_pole_r',
    type: 'capsule',
    parentNode: animGroup,
    center: [L.halfSpan, L.poleH * 0.5, 0],
    radius: L.rPad * 1.1,
    height: L.poleH,
    axis: 'y',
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