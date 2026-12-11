// Asset: spring_bounce_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Vinyl-chibi kinetic spring bounce pad with helical coil, telescoping damper, top chevron emblem, and side tension lever.

export const meta = {
  id: 'spring_bounce_pad',
  name: 'Spring Bounce Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_launcher', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['bounce_pad', 'spring', 'jump_pad', 'trigger', 'arcade', 'platformer', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bounce cushion plate for launchable props, pickups, or status VFX',
    slot_1: 'Base center emitter anchor for shockwave rings or jump-boost VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'cyber_volt', 'brass_clockwork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceExtension: {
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
      label: 'Arcade Crimson Pad',
      values: { colorway: 'arcade_crimson', accentColor: '', padRadius: 0.56, coilTurns: 4, hasCornerBumpers: true, bounceExtension: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mini Jumper',
      values: { colorway: 'brass_clockwork', accentColor: '', padRadius: 0.42, coilTurns: 3, hasCornerBumpers: false, bounceExtension: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Mega Launcher',
      values: { colorway: 'arcade_crimson', accentColor: '#FF9E2C', padRadius: 0.74, coilTurns: 6, hasCornerBumpers: true, bounceExtension: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Cyber Boost Pad',
      values: { colorway: 'cyber_volt', accentColor: '#00E5FF', padRadius: 0.60, coilTurns: 5, hasCornerBumpers: true, bounceExtension: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stripped Tall Spring',
      values: { colorway: 'brass_clockwork', accentColor: '#FF3B6B', padRadius: 0.52, coilTurns: 6, hasCornerBumpers: false, bounceExtension: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'speed_boost_arrow_strip',
    'spinning_bumper_post',
    'checkpoint_flag_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_volt', 'brass_clockwork'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padRadius = clamp(options.padRadius, 0.42, 0.74, 0.56);
  const coilTurns = clampInt(options.coilTurns, 3, 6, 4);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const bounceExtension = clamp(options.bounceExtension, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padRadius, coilTurns, hasCornerBumpers, bounceExtension, nightMode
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
      pad: '#D93848',
      base: '#3A414A',
      spring: '#B8C4D0',
      trim: '#E6B84C',
      rubber: '#262B33',
      glow: '#00E5FF',
      emblemInk: '#FFF6E5'
    },
    cyber_volt: {
      pad: '#2F6FD6',
      base: '#2B3240',
      spring: '#A4B8CC',
      trim: '#38D9A9',
      rubber: '#1E232B',
      glow: '#00E5FF',
      emblemInk: '#E8FBFF'
    },
    brass_clockwork: {
      pad: '#C95B3B',
      base: '#4A3E36',
      spring: '#D4A24C',
      trim: '#E2C285',
      rubber: '#302822',
      glow: '#FF9E2C',
      emblemInk: '#FFF4DC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = padRadius / 0.56;
  const rPad = padRadius;
  const rBase = rPad * 1.08;
  const rGasket = rBase * 1.02;
  const gasketH = 0.026 * S;
  const baseH = 0.115 * S;
  const baseTopY = gasketH + baseH;
  const rSeat = rPad * 0.52;
  const seatH = 0.042 * S;
  const rSpring = rPad * 0.42;
  const rWire = 0.032 * S;
  const restCoilSpan = (0.14 + coilTurns * 0.042) * S;
  const maxBounceLift = 0.24 * S;
  const extY = bounceExtension * maxBounceLift;
  const restPadY = baseTopY + restCoilSpan;
  const padH = 0.125 * S;
  const underplateH = 0.034 * S;
  const rBarrel = 0.092 * S;
  const barrelH = restCoilSpan * 0.86;
  const rRod = 0.056 * S;
  const rodLen = restCoilSpan + maxBounceLift * 0.55;
  const rRim = rPad + 0.018 * S;
  const flatCapDiam = rPad * 1.48;

  const L = strictLayout({
    S, rPad, rBase, rGasket, gasketH, baseH, baseTopY,
    rSeat, seatH, rSpring, rWire, restCoilSpan, maxBounceLift,
    extY, restPadY, padH, underplateH, rBarrel, barrelH, rRod, rodLen,
    rRim, flatCapDiam, coilTurns, hasCornerBumpers
  });

  const matPad = makeMat('mat_bounce_pad_top', 'primary_surface', {
    color: pal.pad,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_bounce_base_iron', 'metal_hardware', {
    color: pal.base,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matSpring = makeMat('mat_bounce_spring_steel', 'metal_hardware', {
    color: pal.spring,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_bounce_trim_brass', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bounce_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_bounce_glow_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matChevronDecal = makeCanvasDecal('mat_bounce_chevron_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.47;

    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.emblemInk;
    ctx2d.lineWidth = w * 0.036;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = w * 0.018;
    ctx2d.setLineDash([w * 0.055, w * 0.035]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    for (const yOff of [-0.14, 0.06]) {
      const yTop = cy + h * yOff - h * 0.12;
      const yMid = cy + h * yOff + h * 0.02;
      ctx2d.fillStyle = pal.emblemInk;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, yTop);
      ctx2d.lineTo(cx + w * 0.24, yMid);
      ctx2d.lineTo(cx + w * 0.16, yMid + h * 0.085);
      ctx2d.lineTo(cx, yTop + h * 0.095);
      ctx2d.lineTo(cx - w * 0.16, yMid + h * 0.085);
      ctx2d.lineTo(cx - w * 0.24, yMid);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = w * 0.012;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.emblemInk;
    ctx2d.font = `900 ${Math.round(w * 0.095)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNCE', cx, cy + h * 0.25, w * 0.56);
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_bounce_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#1D222B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = w * 0.05;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, Math.PI * 1.85, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = w * 0.04;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = `700 ${Math.round(w * 0.14)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + rad * 0.46, w * 0.48);
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.20,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bounce_pad_top) matByName.mat_bounce_pad_top.color.set(p.pad);
    if (matByName.mat_bounce_base_iron) matByName.mat_bounce_base_iron.color.set(p.base);
    if (matByName.mat_bounce_spring_steel) matByName.mat_bounce_spring_steel.color.set(p.spring);
    if (matByName.mat_bounce_trim_brass) matByName.mat_bounce_trim_brass.color.set(p.trim);
    if (matByName.mat_bounce_rubber) matByName.mat_bounce_rubber.color.set(p.rubber);
    if (matByName.mat_bounce_glow_core) {
      matByName.mat_bounce_glow_core.color.set(gHex);
      setDayEmissive(matByName.mat_bounce_glow_core, gHex, 0.22);
      setNightEmissive(matByName.mat_bounce_glow_core, gHex, 1.45);
    }
    if (matByName.mat_bounce_chevron_decal) {
      setDayEmissive(matByName.mat_bounce_chevron_decal, gHex, 0.10);
      setNightEmissive(matByName.mat_bounce_chevron_decal, gHex, 0.85);
    }
  });

  // 1. Base Rubber Gasket & Heavy Plinth
  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rGasket, 0],
    [L.rGasket, L.gasketH * 0.72],
    [L.rGasket * 0.96, L.gasketH + 0.008 * S],
    [0, L.gasketH + 0.008 * S]
  ], lodSeg(24, 14));
  const gasketMesh = markNamedPart(makeMesh('base_rubber_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.gasketH],
    [L.rBase, L.gasketH],
    [L.rBase * 0.985, L.gasketH + L.baseH * 0.42],
    [L.rBase * 0.91, L.gasketH + L.baseH * 0.86],
    [L.rBase * 0.85, L.baseTopY],
    [0, L.baseTopY]
  ], lodSeg(16, 12)));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Lower spring seat cup + center damper barrel
  const lowerSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseTopY - 0.015 * S],
    [L.rSeat * 1.08, L.baseTopY - 0.015 * S],
    [L.rSeat * 1.04, L.baseTopY + L.seatH * 0.65],
    [L.rSeat * 0.95, L.baseTopY + L.seatH],
    [0, L.baseTopY + L.seatH]
  ], lodSeg(20, 12)));
  const lowerSeatMesh = markNamedPart(makeMesh('lower_spring_seat', lowerSeatGeo, matTrim));
  animGroup.add(lowerSeatMesh);
  lowerSeatGeo.dispose();

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseTopY],
    [L.rBarrel * 1.18, L.baseTopY],
    [L.rBarrel * 1.15, L.baseTopY + L.seatH * 1.2],
    [L.rBarrel, L.baseTopY + L.seatH * 1.35],
    [L.rBarrel, L.baseTopY + L.barrelH * 0.86],
    [L.rBarrel * 1.12, L.baseTopY + L.barrelH * 0.92],
    [L.rBarrel * 1.06, L.baseTopY + L.barrelH],
    [0, L.baseTopY + L.barrelH]
  ], lodSeg(18, 12)));
  const barrelMesh = markNamedPart(makeMesh('center_damper_barrel', barrelGeo, matBase));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Standard core_pivot energy ring around the damper collar
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + L.seatH * 1.32, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const coreRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.16, 0.015 * S, 8, lodSeg(20, 12));
  const coreRingMesh = makeMesh('core_charge_ring', coreRingGeo, matGlow, false);
  coreRingMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRingMesh);
  coreRingGeo.dispose();

  // 2. Dynamic Helical Coil Spring connecting base seat to moving bounce plate
  const springY0 = L.baseTopY + L.seatH * 0.55;
  const springY1 = L.restPadY + L.extY - L.underplateH * 0.45;
  const springSamples = clampInt(L.coilTurns * 16, 48, 104, 64);
  const springPts = [];
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * L.coilTurns * Math.PI * 2;
    const y = springY0 + (springY1 - springY0) * t;
    const rLocal = L.rSpring * (1.0 - 0.06 * Math.sin(t * Math.PI));
    springPts.push([Math.cos(ang) * rLocal, y, Math.sin(ang) * rLocal]);
  }
  const springGeo = makeTaperedTube(springPts, L.rWire, {
    tubularSeg: springSamples,
    radialSeg: lodSeg(10, 7),
    profile: 'round',
    capEnds: true
  });
  const springMesh = markNamedPart(makeMesh('hero_coil_spring', springGeo, matSpring));
  animGroup.add(springMesh);
  springGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.072 * S, 0.012 * S, 2, 2.35));
  const botClamp = makeMesh('spring_clamp_bot', clampGeo, matBase);
  botClamp.position.set(L.rSpring, springY0 + 0.008 * S, 0);
  animGroup.add(botClamp);

  // 3. Moving Bounce Cushion Plate (prismatic_slide on pad_plate_pivot, Zeroed Rest Pose)
  const padPlatePivot = markNamedPart(mountPivotAtLocal('pad_plate_pivot', animGroup, [0, L.restPadY, 0], {
    role: 'bounce_platform',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxBounceLift] },
    defaultOpenRatio: bounceExtension
  }));
  const padPlateOffset = makeOffsetGroup(padPlatePivot, 'pad_plate_offset', {
    rot: [0, 0, 0],
    pos: [0, L.extY, 0]
  });

  const topClamp = makeMesh('spring_clamp_top', clampGeo, matBase);
  topClamp.position.set(L.rSpring, -L.underplateH * 0.52, 0);
  padPlateOffset.add(topClamp);
  clampGeo.dispose();

  const rodGeo = makeLatheProfile([
    [0, -L.rodLen],
    [L.rRod, -L.rodLen],
    [L.rRod, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(14, 10));
  const rodMesh = markNamedPart(makeMesh('center_damper_rod', rodGeo, matSpring));
  padPlateOffset.add(rodMesh);
  rodGeo.dispose();

  const underplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.underplateH],
    [L.rPad * 0.88, -L.underplateH],
    [L.rPad * 0.94, -L.underplateH * 0.25],
    [L.rPad * 0.94, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(24, 14)));
  const underplateMesh = markNamedPart(makeMesh('pad_underplate', underplateGeo, matBase));
  padPlateOffset.add(underplateMesh);
  underplateGeo.dispose();

  const upperSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.underplateH - L.seatH * 0.82],
    [L.rSeat * 0.94, -L.underplateH - L.seatH * 0.82],
    [L.rSeat * 1.04, -L.underplateH - L.seatH * 0.2],
    [L.rSeat * 1.06, -L.underplateH + 0.010 * S],
    [0, -L.underplateH + 0.010 * S]
  ], lodSeg(20, 12)));
  const upperSeatMesh = makeMesh('upper_spring_seat', upperSeatGeo, matTrim);
  padPlateOffset.add(upperSeatMesh);
  upperSeatGeo.dispose();

  const padCushionGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.96, 0],
    [L.rPad, L.padH * 0.34],
    [L.rPad * 0.98, L.padH * 0.72],
    [L.rPad * 0.86, L.padH * 0.96],
    [L.rPad * 0.78, L.padH],
    [0, L.padH]
  ], lodSeg(28, 16));
  const padCushionMesh = markNamedPart(makeMesh('pad_cushion_top', padCushionGeo, matPad));
  padPlateOffset.add(padCushionMesh);
  padCushionGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPad * 0.92, -0.004 * S],
    [L.rRim, 0.008 * S],
    [L.rRim, L.padH * 0.44],
    [L.rPad * 0.985, L.padH * 0.56],
    [L.rPad * 0.92, L.padH * 0.56]
  ], lodSeg(28, 16)));
  const rimBandMesh = markNamedPart(makeMesh('pad_rim_band', rimBandGeo, matTrim));
  padPlateOffset.add(rimBandMesh);
  rimBandGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.35));
  const studCount = 8;
  for (let i = 0; i < studCount; i++) {
    const ang = (i / studCount) * Math.PI * 2 + Math.PI / 8;
    const stud = makeMesh(`pad_rim_stud_${i + 1}`, studGeo, matRubber);
    stud.position.set(Math.cos(ang) * (L.rRim - 0.004 * S), L.padH * 0.28, Math.sin(ang) * (L.rRim - 0.004 * S));
    stud.rotation.y = -ang + Math.PI * 0.5;
    padPlateOffset.add(stud);
  }
  studGeo.dispose();

  mountSurfaceDecal('pad_top_emblem', padCushionMesh, matChevronDecal, [L.flatCapDiam * 0.88, L.flatCapDiam * 0.88], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: padPlateOffset
  });

  // 4. Optional Corner Anchor Bumpers & LED Status Beacons (Structure Knob)
  if (L.hasCornerBumpers) {
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, L.baseH * 1.08, 0.145 * S, 0.022 * S, 2, 2.35));
    const capGeo = makeRoundedBox(0.145 * S, 0.038 * S, 0.105 * S, 0.012 * S, 2, 2.30);
    const boltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.028 * S, 6);
    const beaconGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleY: 0.65 });

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const dist = L.rBase * 0.90;
      const cx = Math.cos(ang) * dist;
      const cz = Math.sin(ang) * dist;
      const rotY = -ang + Math.PI * 0.5;

      const guard = makeMesh(`corner_bumper_${i + 1}`, guardGeo, matBase);
      guard.position.set(cx, L.gasketH + L.baseH * 0.54, cz);
      guard.rotation.y = rotY;
      animGroup.add(guard);

      const cap = makeMesh(`corner_cap_${i + 1}`, capGeo, matRubber);
      cap.position.set(Math.cos(ang) * (dist + 0.028 * S), L.gasketH + L.baseH * 0.50, Math.sin(ang) * (dist + 0.028 * S));
      cap.rotation.y = rotY;
      animGroup.add(cap);

      const bolt = makeMesh(`corner_bolt_${i + 1}`, boltGeo, matTrim);
      bolt.position.set(cx, L.gasketH + L.baseH * 1.12, cz);
      animGroup.add(bolt);

      const beacon = makeMesh(`corner_beacon_${i + 1}`, beaconGeo, matGlow, false);
      beacon.position.set(Math.cos(ang) * (dist + 0.068 * S), L.gasketH + L.baseH * 0.72, Math.sin(ang) * (dist + 0.068 * S));
      animGroup.add(beacon);
    }
    guardGeo.dispose(); capGeo.dispose(); boltGeo.dispose(); beaconGeo.dispose();
  }

  // 5. Asymmetric Side Tension Gearbox + Pressure Gauge + Articulated lever_pivot (+X)
  const boxW = 0.145 * S;
  const boxH = L.baseH * 1.18;
  const boxD = 0.22 * S;
  const boxX = L.rBase * 0.92 + boxW * 0.34;
  const boxY = L.gasketH + boxH * 0.5;

  const tensionBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.018 * S, 2, 2.35));
  const tensionBox = markNamedPart(makeMesh('tension_gearbox', tensionBoxGeo, matBase));
  tensionBox.position.set(boxX, boxY, 0);
  animGroup.add(tensionBox);
  tensionBoxGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.052 * S, 0.022 * S],
    [0.044 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(16, 10)));
  const gaugeBezel = makeMesh('tension_gauge_bezel', bezelGeo, matTrim);
  gaugeBezel.position.set(boxX, boxY + boxH * 0.46, -0.028 * S);
  animGroup.add(gaugeBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('tension_gauge_face', gaugeBezel, matGaugeDecal, [0.078 * S, 0.078 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [boxX + boxW * 0.44, boxY + 0.010 * S, 0.042 * S], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: bounceExtension
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [-0.28 + bounceExtension * 0.72, 0, 0]
  });

  const leverArm = makeStrutBetween('tension_lever_arm', [0, 0, 0], [0.036 * S, 0.165 * S, 0], [0.015 * S, 0.012 * S], matSpring, {
    embed: 0.016 * S,
    radialSeg: 8,
    parent: leverOffset
  });
  markNamedPart(leverArm);

  const knobGeo = makeSmoothBlob(0.034 * S, { wSeg: 12, hSeg: 10, amp: 0.0, scaleY: 0.92 });
  const knobMesh = makeMesh('tension_lever_knob', knobGeo, matPad);
  knobMesh.position.set(0.036 * S, 0.175 * S, 0);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // 6. Rear Conduit Junction Block (-Z Back-3/4 Detail)
  const rearBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.baseH * 0.92, 0.11 * S, 0.016 * S, 2, 2.35));
  const rearBlock = markNamedPart(makeMesh('rear_conduit_block', rearBlockGeo, matBase));
  rearBlock.position.set(0, L.gasketH + L.baseH * 0.46, -(L.rBase * 0.92));
  animGroup.add(rearBlock);
  rearBlockGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    const term = makeMesh(`rear_terminal_${sx > 0 ? 'l' : 'r'}`, termGeo, matTrim);
    term.rotation.x = Math.PI * 0.5;
    term.position.set(sx * 0.072 * S, L.gasketH + L.baseH * 0.48, -(L.rBase * 0.92 + 0.052 * S));
    animGroup.add(term);
  }
  termGeo.dispose();

  const rearLensGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.0, scaleZ: 0.55 });
  const rearLens = makeMesh('rear_status_lens', rearLensGeo, matGlow, false);
  rearLens.position.set(0, L.gasketH + L.baseH * 0.48, -(L.rBase * 0.92 + 0.054 * S));
  animGroup.add(rearLens);
  rearLensGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', padPlateOffset, [0, L.padH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([gasketMesh, plinthMesh, tensionBox, rearBlock], {
    name: 'col_bounce_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([underplateMesh, padCushionMesh, rimBandMesh], {
    name: 'col_bounce_pad_top',
    type: 'box',
    parentNode: padPlateOffset,
    layer: 'mechanism'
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