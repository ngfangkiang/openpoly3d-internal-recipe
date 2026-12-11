// Asset: five_piece_drum_set | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Acoustic 5-piece studio drum kit (bass, snare, 2 rack toms, floor tom) with bronze cymbals, chrome hardware & optional throne.

export const meta = {
  id: 'five_piece_drum_set',
  name: 'Five-Piece Drum Set',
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
  affordances: ['placeable_floor', 'musical_instrument', 'stage_equipment', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'drums', 'percussion', 'band', 'studio', 'concert', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Drummer throne seat anchor facing the kit (+Z)',
    tabletop_center: 'Snare drum top center for drumsticks or small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_burst',
      options: ['crimson_burst', 'midnight_indigo', 'vintage_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.20,
      step: 0.05
    },
    hasDrumThrone: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasExtraCrash: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Studio 5-Piece',
      values: { colorway: 'crimson_burst', accentColor: '', scale: 1.0, hasDrumThrone: true, hasExtraCrash: true, pedalPress: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Club Kit',
      values: { colorway: 'vintage_maple', accentColor: '', scale: 0.85, hasDrumThrone: false, hasExtraCrash: false, pedalPress: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Arena Rock Rig',
      values: { colorway: 'midnight_indigo', accentColor: '', scale: 1.15, hasDrumThrone: true, hasExtraCrash: true, pedalPress: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Stage Encore',
      values: { colorway: 'midnight_indigo', accentColor: '#00E5FF', scale: 1.0, hasDrumThrone: true, hasExtraCrash: false, pedalPress: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Vintage Maple Display',
      values: { colorway: 'vintage_maple', accentColor: '#FF9E2C', scale: 1.0, hasDrumThrone: false, hasExtraCrash: true, pedalPress: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_guitar_amplifier',
    'vintage_condenser_mic_stand',
    'electric_stage_keyboard',
    'concert_floor_monitor_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_burst', 'midnight_indigo', 'vintage_maple'], 'crimson_burst');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const S = clamp(options.scale, 0.80, 1.20, 1.0);
  const hasDrumThrone = options.hasDrumThrone !== undefined ? Boolean(options.hasDrumThrone) : true;
  const hasExtraCrash = options.hasExtraCrash !== undefined ? Boolean(options.hasExtraCrash) : true;
  const pedalPress = clamp(options.pedalPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: S, hasDrumThrone, hasExtraCrash, pedalPress, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_burst:   { shell: '#A82634', hoop: '#5C221E', resHead: '#1C2026', rug: '#2C313A', leather: '#282B32', glow: '#FF9E2C' },
    midnight_indigo: { shell: '#264488', hoop: '#1E2A44', resHead: '#161A22', rug: '#252934', leather: '#222630', glow: '#00E5FF' },
    vintage_maple:   { shell: '#C48442', hoop: '#7C4B22', resHead: '#EFE6D2', rug: '#3B342E', leather: '#4C3322', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_burst;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rugH = 0.014 * S;
  const rBass = 0.285 * S;
  const dBass = 0.44 * S;
  const yBass = rugH + rBass + 0.036 * S;
  const zBass = 0.10 * S;

  const rTom1 = 0.145 * S;
  const dTom1 = 0.21 * S;
  const rTom2 = 0.165 * S;
  const dTom2 = 0.23 * S;
  const rFloor = 0.205 * S;
  const dFloor = 0.38 * S;
  const rSnare = 0.172 * S;
  const dSnare = 0.145 * S;

  const rHiHat = 0.168 * S;
  const rCrashL = 0.215 * S;
  const rRide = 0.255 * S;
  const rCrashR = 0.195 * S;
  const rThrone = 0.165 * S;
  const throneSeatY = 0.48 * S;

  const L = strictLayout({
    S, rugH, rugW: 1.76 * S, rugD: 1.46 * S,
    rBass, dBass, yBass, zBass,
    rTom1, dTom1, tom1X: 0.175 * S, tom1Y: yBass + rBass + 0.135 * S, tom1Z: zBass - 0.04 * S,
    rTom2, dTom2, tom2X: -0.195 * S, tom2Y: yBass + rBass + 0.132 * S, tom2Z: zBass - 0.05 * S,
    rFloor, dFloor, floorX: -0.52 * S, floorY: rugH + 0.44 * S, floorZ: -0.22 * S,
    rSnare, dSnare, snareX: 0.40 * S, snareY: rugH + 0.59 * S, snareZ: -0.28 * S,
    rHiHat, hihatX: 0.66 * S, hihatZ: -0.14 * S, hihatBotY: rugH + 0.86 * S, hihatStroke: 0.030 * S,
    rCrashL, crashLX: 0.56 * S, crashLY: rugH + 1.18 * S, crashLZ: 0.24 * S,
    rRide, rideX: -0.58 * S, rideY: rugH + 1.06 * S, rideZ: 0.18 * S,
    rCrashR, crashRX: -0.70 * S, crashRY: rugH + 1.24 * S, crashRZ: -0.06 * S,
    rThrone, throneX: 0.02 * S, throneZ: -0.62 * S, throneSeatY,
    hasDrumThrone, hasExtraCrash
  });

  const matShell = makeMat('mat_drum_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.24, metalness: 0.06,
    clearcoat: 0.45, clearcoatRoughness: 0.16, hdrClearcoat: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matHoopWood = makeMat('mat_drum_hoop_wood', 'wood_natural', {
    color: pal.hoop, roughness: 0.66, metalness: 0.02
  });
  const matBatterHead = makeMat('mat_drum_batter_head', 'secondary_trim', {
    color: '#F4EFE4', roughness: 0.62, metalness: 0.02
  });
  const matResHead = makeMat('mat_drum_res_head', 'secondary_trim', {
    color: pal.resHead, roughness: 0.34, metalness: 0.04
  });
  const matChrome = makeMat('mat_drum_chrome', 'metal_hardware', {
    color: '#C6D1DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkIron = makeMat('mat_drum_dark_iron', 'metal_hardware', {
    color: '#343A44', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matBronze = makeMat('mat_drum_bronze', 'metal_hardware', {
    color: '#D8A94A', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMapleStick = makeMat('mat_drum_stick_wood', 'wood_natural', {
    color: '#D6AE78', roughness: 0.68, metalness: 0.02
  });
  const matLeather = makeMat('mat_drum_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matRug = makeMat('mat_drum_rug', 'cloth_accent', {
    color: pal.rug, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: '#20242A', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_burst;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_shell) matByName.mat_drum_shell.color.set(p.shell);
    if (matByName.mat_drum_hoop_wood) matByName.mat_drum_hoop_wood.color.set(p.hoop);
    if (matByName.mat_drum_res_head) matByName.mat_drum_res_head.color.set(p.resHead);
    if (matByName.mat_drum_rug) matByName.mat_drum_rug.color.set(p.rug);
    if (matByName.mat_drum_leather) matByName.mat_drum_leather.color.set(p.leather);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.45);
    }
  });

  // 1. Stage Drum Rug & Front Stage LED Trim
  const rugGeo = makeRoundedBox(L.rugW, L.rugH, L.rugD, 0.012 * S, 2, 2.5);
  const rugMesh = markNamedPart(makeMesh('drum_stage_rug', rugGeo, matRug));
  rugMesh.position.set(0, L.rugH * 0.5, -0.10 * S);
  animGroup.add(rugMesh);
  rugGeo.dispose();

  const rugTrimGeo = makeRoundedBox(L.rugW - 0.16 * S, 0.008 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  const rugTrim = makeMesh('drum_stage_led_bar', rugTrimGeo, matGlow, false);
  rugTrim.position.set(0, L.rugH + 0.004 * S, -0.10 * S + L.rugD * 0.5 - 0.045 * S);
  animGroup.add(rugTrim);
  rugTrimGeo.dispose();

  // Helper: Cylindrical Drum Builder (vertical Y-axis, centered at local [0, 0, 0])
  function buildDrumCylinder(prefix, radius, depth, lugCount, hoopMat, parentNode, opts = {}) {
    const grp = makeGroup(`${prefix}_grp`);
    const seg = lodSeg(opts.seg || 20, 12);
    const halfD = depth * 0.5;
    const rShell = radius;
    const rHoop = radius + (opts.hoopBulge || 0.011 * S);
    const hoopBand = opts.hoopBand || 0.024 * S;

    const shellPts = [
      [0, -halfD + 0.006 * S],
      [rShell - 0.004 * S, -halfD + 0.006 * S],
      [rShell, -halfD + hoopBand],
      [rShell, halfD - hoopBand],
      [rShell - 0.004 * S, halfD - 0.006 * S],
      [0, halfD - 0.006 * S]
    ];
    const shellGeo = makeLatheProfile(shellPts, seg);
    const shellMesh = markNamedPart(makeMesh(`${prefix}_shell`, shellGeo, matShell));
    grp.add(shellMesh);
    shellGeo.dispose();

    const hoopGeo = makeLatheProfile([
      [rShell - 0.006 * S, 0],
      [rHoop, 0],
      [rHoop, hoopBand],
      [rShell - 0.006 * S, hoopBand],
      [rShell - 0.006 * S, 0]
    ], seg);
    for (const [sideTag, hy] of [['top', halfD - hoopBand + 0.004 * S], ['bot', -halfD - 0.004 * S]]) {
      const hoop = makeMesh(`${prefix}_hoop_${sideTag}`, hoopGeo, hoopMat);
      hoop.position.set(0, hy, 0);
      grp.add(hoop);
    }
    hoopGeo.dispose();

    const headPts = [
      [0, 0],
      [rShell - 0.008 * S, 0],
      [rShell - 0.008 * S, 0.008 * S],
      [0, 0.008 * S]
    ];
    const headGeo = makeLatheProfile(headPts, seg);
    const topHead = makeMesh(`${prefix}_head_top`, headGeo, opts.topHeadMat || matBatterHead);
    topHead.position.set(0, halfD - 0.004 * S, 0);
    const botHead = makeMesh(`${prefix}_head_bot`, headGeo, opts.botHeadMat || matBatterHead);
    botHead.position.set(0, -halfD - 0.004 * S, 0);
    grp.add(topHead, botHead);
    headGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.8));
    const rodGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, depth - 0.012 * S, 6);
    for (let i = 0; i < lugCount; i++) {
      const ang = (i / lugCount) * Math.PI * 2 + (opts.lugPhase || 0);
      const lx = Math.cos(ang) * (rShell + 0.006 * S);
      const lz = Math.sin(ang) * (rShell + 0.006 * S);
      const lug = makeMesh(`${prefix}_lug_${i}`, lugGeo, matChrome, false);
      lug.position.set(lx, 0, lz);
      lug.rotation.y = -ang;
      const rod = makeMesh(`${prefix}_rod_${i}`, rodGeo, matChrome, false);
      rod.position.set(Math.cos(ang) * (rShell + 0.009 * S), 0, Math.sin(ang) * (rShell + 0.009 * S));
      grp.add(lug, rod);
    }
    lugGeo.dispose();
    rodGeo.dispose();

    parentNode.add(grp);
    return grp;
  }

  // Helper: Sculpted Bronze Cymbal Builder
  function buildCymbalMesh(name, radius, bellRatio = 0.24) {
    const seg = lodSeg(22, 14);
    const rBell = radius * bellRatio;
    const hBell = 0.026 * S;
    const pts = [
      [0, hBell],
      [rBell * 0.55, hBell],
      [rBell, 0.009 * S],
      [radius * 0.62, 0.003 * S],
      [radius, -0.006 * S],
      [radius - 0.004 * S, -0.009 * S],
      [radius * 0.60, -0.001 * S],
      [rBell * 0.92, 0.004 * S],
      [rBell * 0.45, hBell - 0.005 * S],
      [0, hBell - 0.005 * S]
    ];
    const geo = makeLatheProfile(pts, seg);
    const mesh = markNamedPart(makeMesh(name, geo, matBronze));
    geo.dispose();
    return mesh;
  }

  // Helper: Chrome Tripod Stand Base
  function buildTripodStand(prefix, x, z, topY, legSpread, collarY, parentNode) {
    const mast = makeStrutBetween(`${prefix}_mast`, [x, L.rugH + 0.08 * S, z], [x, topY, z], 0.011 * S, matChrome, {
      embed: 0.008 * S, radialSeg: 8, parent: parentNode
    });
    const collarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const collar = makeMesh(`${prefix}_collar`, collarGeo, matDarkIron);
    collar.position.set(x, collarY, z);
    parentNode.add(collar);
    collarGeo.dispose();

    const footGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + 0.45;
      const fx = x + Math.cos(ang) * legSpread;
      const fz = z + Math.sin(ang) * legSpread;
      makeStrutBetween(`${prefix}_leg_${i}`, [x, collarY + 0.02 * S, z], [fx, L.rugH + 0.006 * S, fz], 0.0085 * S, matChrome, {
        embed: 0.006 * S, radialSeg: 7, parent: parentNode
      });
      const foot = makeMesh(`${prefix}_foot_${i}`, footGeo, matRubber, false);
      foot.position.set(fx, L.rugH + 0.006 * S, fz);
      foot.rotation.y = -ang + Math.PI * 0.5;
      parentNode.add(foot);
    }
    footGeo.dispose();
    return mast;
  }

  // 2. Bass Drum (Piece #1) — Centered, facing +Z
  const bassGroup = buildDrumCylinder('bass_drum', L.rBass, L.dBass, 8, matHoopWood, animGroup, {
    seg: 26, hoopBulge: 0.016 * S, hoopBand: 0.038 * S,
    topHeadMat: matResHead, botHeadMat: matBatterHead, lugPhase: Math.PI / 8
  });
  bassGroup.rotation.x = Math.PI * 0.5;
  bassGroup.position.set(0, L.yBass, L.zBass);

  // Dedicated flat front resonant head disk (+Z) for crisp circular brand decal
  const circlePts = [];
  const circSeg = lodSeg(24, 16);
  const rLogoDisk = L.rBass - 0.014 * S;
  for (let i = 0; i < circSeg; i++) {
    const a = (i / circSeg) * Math.PI * 2;
    circlePts.push([Math.cos(a) * rLogoDisk, Math.sin(a) * rLogoDisk]);
  }
  const frontDiskGeo = makeBeveledExtrude(circlePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
  const frontDisk = markNamedPart(makeMesh('bass_front_head_plate', frontDiskGeo, matResHead));
  frontDisk.position.set(0, L.yBass, L.zBass + L.dBass * 0.5 + 0.002 * S);
  animGroup.add(frontDisk);
  frontDiskGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_bass_logo_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.resHead;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D8A94A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F4EFE4';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();

    const textColor = colorway === 'vintage_maple' ? '#2A221C' : '#F6F1E6';
    ctx2d.fillStyle = textColor;
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RHYTHM', cx, cy - 52, w * 0.68);

    ctx2d.fillStyle = '#D8A94A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('STUDIO FIVE', cx, cy + 4, w * 0.62);

    // Classic acoustic mic port hole graphic on lower-right
    const px = cx + w * 0.16;
    const py = cy + h * 0.19;
    ctx2d.fillStyle = '#090B0E';
    ctx2d.beginPath();
    ctx2d.arc(px, py, w * 0.095, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D8A94A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12
  });

  mountSurfaceDecal('bass_head_logo', frontDisk, matLogoDecal, [rLogoDisk * 1.82, rLogoDisk * 1.82], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Subtle stage glow ring on bass drum front inner hoop rim
  const portRingGeo = new THREE.TorusGeometry(L.rBass * 0.94, 0.0055 * S, 8, lodSeg(26, 16));
  const portRing = makeMesh('bass_front_led_ring', portRingGeo, matGlow, false);
  portRing.position.set(0, L.yBass, L.zBass + L.dBass * 0.5 + 0.008 * S);
  animGroup.add(portRing);
  portRingGeo.dispose();

  // Bass drum telescopic spurs (2 splayed legs supporting bass drum cleanly on rug)
  const spurBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  const spurFootGeo = makeRoundedBox(0.030 * S, 0.018 * S, 0.030 * S, 0.005 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * (L.rBass - 0.012 * S);
    const by = L.yBass - 0.06 * S;
    const bz = L.zBass + 0.08 * S;
    const fx = sgn * (L.rBass + 0.14 * S);
    const fz = L.zBass + 0.16 * S;
    const brk = makeMesh(`bass_spur_bracket_${tag}`, spurBracketGeo, matChrome);
    brk.position.set(bx, by, bz);
    animGroup.add(brk);
    makeStrutBetween(`bass_spur_leg_${tag}`, [bx, by, bz], [fx, L.rugH + 0.006 * S, fz], 0.009 * S, matChrome, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
    const foot = makeMesh(`bass_spur_foot_${tag}`, spurFootGeo, matRubber, false);
    foot.position.set(fx, L.rugH + 0.006 * S, fz);
    animGroup.add(foot);
  }
  spurBracketGeo.dispose();
  spurFootGeo.dispose();

  // Bass Drum Kick Pedal & Articulated Beater Hinge
  const pedalBaseZ = L.zBass - L.dBass * 0.5 - 0.14 * S;
  const pedalBase = markNamedPart(makeMesh('kick_pedal_base', makeRoundedBox(0.11 * S, 0.014 * S, 0.24 * S, 0.004 * S, 1, 2.6), matDarkIron));
  pedalBase.position.set(0, L.rugH + 0.007 * S, pedalBaseZ);
  animGroup.add(pedalBase);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(`kick_pedal_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.042 * S, L.rugH + 0.010 * S, pedalBaseZ + 0.095 * S], [sgn * 0.042 * S, L.rugH + 0.165 * S, pedalBaseZ + 0.095 * S], 0.0075 * S, matChrome, {
      embed: 0.006 * S, radialSeg: 7, parent: animGroup
    });
  }

  const footboardPivot = markNamedPart(mountPivotAtLocal('kick_pedal_pivot', animGroup, [0, L.rugH + 0.018 * S, pedalBaseZ - 0.095 * S], {
    role: 'pedal_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-24, 0] }, defaultOpenRatio: pedalPress
  }));
  const footboardOff = makeOffsetGroup(footboardPivot, 'kick_pedal_offset', { rot: [-(1 - pedalPress) * 0.30, 0, 0] });
  const footboard = makeMesh('kick_footboard', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.014 * S, 0.21 * S, 0.004 * S, 1, 2.6)), matChrome);
  footboard.position.set(0, 0.006 * S, 0.105 * S);
  footboardOff.add(footboard);

  const beaterPivot = markNamedPart(mountPivotAtLocal('kick_beater_pivot', animGroup, [0, L.rugH + 0.160 * S, pedalBaseZ + 0.095 * S], {
    role: 'beater_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-15, 42] }, defaultOpenRatio: pedalPress
  }));
  const beaterOff = makeOffsetGroup(beaterPivot, 'kick_beater_offset', { rot: [-0.36 + pedalPress * 0.38, 0, 0] });
  const axleMesh = makeMesh('kick_beater_axle', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.096 * S, 8), matDarkIron);
  axleMesh.rotation.z = Math.PI * 0.5;
  const beaterRod = makeStrutBetween('kick_beater_rod', [0, 0, 0], [0, 0.155 * S, 0], 0.005 * S, matChrome, {
    embed: 0.006 * S, radialSeg: 7, parent: beaterOff
  });
  const beaterHead = makeMesh('kick_beater_felt', makeRoundedBox(0.036 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.4), matBatterHead);
  beaterHead.position.set(0, 0.165 * S, 0);
  beaterOff.add(axleMesh, beaterRod, beaterHead);

  // 3. Double Rack Tom Mount + Rack Toms (Pieces #2 & #3)
  const tomBaseY = L.yBass + L.rBass;
  const tomBasePlate = makeMesh('bass_tom_mount_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.026 * S, 0.09 * S, 0.006 * S, 1, 2.6)), matChrome);
  tomBasePlate.position.set(0, tomBaseY + 0.004 * S, L.zBass + 0.02 * S);
  animGroup.add(tomBasePlate);
  makeStrutBetween('tom_mount_stem', [0, tomBaseY, L.zBass + 0.02 * S], [0, tomBaseY + 0.16 * S, L.zBass + 0.02 * S], 0.014 * S, matChrome, {
    embed: 0.010 * S, radialSeg: 8, parent: animGroup
  });

  const tom1Grp = buildDrumCylinder('rack_tom_1', L.rTom1, L.dTom1, 6, matChrome, animGroup, { seg: 20, hoopBulge: 0.009 * S, hoopBand: 0.020 * S });
  tom1Grp.position.set(L.tom1X, L.tom1Y, L.tom1Z);
  tom1Grp.rotation.set(-0.34, 0, -0.08);
  makeStrutBetween('tom_1_arm', [0, tomBaseY + 0.145 * S, L.zBass + 0.02 * S], [L.tom1X - 0.08 * S, L.tom1Y - 0.01 * S, L.tom1Z], 0.009 * S, matChrome, {
    embed: 0.012 * S, radialSeg: 7, parent: animGroup
  });

  const tom2Grp = buildDrumCylinder('rack_tom_2', L.rTom2, L.dTom2, 6, matChrome, animGroup, { seg: 20, hoopBulge: 0.009 * S, hoopBand: 0.020 * S });
  tom2Grp.position.set(L.tom2X, L.tom2Y, L.tom2Z);
  tom2Grp.rotation.set(-0.34, 0, 0.08);
  makeStrutBetween('tom_2_arm', [0, tomBaseY + 0.145 * S, L.zBass + 0.02 * S], [L.tom2X + 0.09 * S, L.tom2Y - 0.01 * S, L.tom2Z], 0.009 * S, matChrome, {
    embed: 0.012 * S, radialSeg: 7, parent: animGroup
  });

  // 4. Floor Tom (Piece #4) — Drummer's right (-X, -Z) with 3 splayed chrome legs
  const floorGrp = buildDrumCylinder('floor_tom', L.rFloor, L.dFloor, 6, matChrome, animGroup, { seg: 22, hoopBulge: 0.010 * S, hoopBand: 0.022 * S });
  floorGrp.position.set(L.floorX, L.floorY, L.floorZ);
  const fFootGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.35;
    const bx = L.floorX + Math.cos(ang) * (L.rFloor + 0.008 * S);
    const bz = L.floorZ + Math.sin(ang) * (L.rFloor + 0.008 * S);
    const fx = L.floorX + Math.cos(ang) * (L.rFloor + 0.055 * S);
    const fz = L.floorZ + Math.sin(ang) * (L.rFloor + 0.055 * S);
    makeStrutBetween(`floor_tom_leg_${i}`, [bx, L.floorY - 0.04 * S, bz], [fx, L.rugH + 0.006 * S, fz], 0.0075 * S, matChrome, {
      embed: 0.008 * S, radialSeg: 7, parent: animGroup
    });
    const foot = makeMesh(`floor_tom_foot_${i}`, fFootGeo, matRubber, false);
    foot.position.set(fx, L.rugH + 0.006 * S, fz);
    animGroup.add(foot);
  }
  fFootGeo.dispose();

  // 5. Snare Drum (Piece #5) — Drummer's left (+X, -Z) on tripod basket stand
  const snareGrp = buildDrumCylinder('snare_drum', L.rSnare, L.dSnare, 8, matChrome, animGroup, { seg: 22, hoopBulge: 0.010 * S, hoopBand: 0.020 * S });
  snareGrp.position.set(L.snareX, L.snareY, L.snareZ);
  snareGrp.rotation.set(-0.10, 0, 0.06);
  buildTripodStand('snare_stand', L.snareX, L.snareZ, L.snareY - L.dSnare * 0.5 - 0.02 * S, 0.19 * S, L.rugH + 0.18 * S, animGroup);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.25;
    makeStrutBetween(`snare_basket_${i}`, [L.snareX, L.snareY - L.dSnare * 0.5 - 0.05 * S, L.snareZ], [
      L.snareX + Math.cos(ang) * (L.rSnare - 0.01 * S),
      L.snareY - L.dSnare * 0.5 + 0.01 * S,
      L.snareZ + Math.sin(ang) * (L.rSnare - 0.01 * S)
    ], 0.0065 * S, matChrome, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
  }

  // 6. Hi-Hat Stand & Articulated Top Cymbal (prismatic_slide)
  buildTripodStand('hihat_stand', L.hihatX, L.hihatZ, L.hihatBotY + 0.11 * S, 0.19 * S, L.rugH + 0.18 * S, animGroup);
  const hihatPedal = makeMesh('hihat_pedal', makeRoundedBox(0.075 * S, 0.014 * S, 0.18 * S, 0.004 * S, 1, 2.6), matDarkIron);
  hihatPedal.position.set(L.hihatX - 0.06 * S, L.rugH + 0.022 * S, L.hihatZ - 0.09 * S);
  hihatPedal.rotation.set(0.16 - pedalPress * 0.12, 0.48, 0);
  animGroup.add(hihatPedal);

  const hihatBot = buildCymbalMesh('hihat_cymbal_bottom', L.rHiHat, 0.26);
  hihatBot.rotation.x = Math.PI;
  hihatBot.position.set(L.hihatX, L.hihatBotY, L.hihatZ);
  animGroup.add(hihatBot);

  const hihatTopPivot = markNamedPart(mountPivotAtLocal('hihat_top_pivot', animGroup, [L.hihatX, L.hihatBotY + 0.042 * S, L.hihatZ], {
    role: 'hihat_slide', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [-L.hihatStroke, 0] }, defaultOpenRatio: pedalPress
  }));
  const hihatTopOff = makeOffsetGroup(hihatTopPivot, 'hihat_top_offset', { pos: [0, -pedalPress * L.hihatStroke, 0] });
  const hihatTop = buildCymbalMesh('hihat_cymbal_top', L.rHiHat, 0.26);
  const hihatClutch = makeMesh('hihat_clutch', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.042 * S, 8), matDarkIron);
  hihatClutch.position.set(0, 0.036 * S, 0);
  hihatTopOff.add(hihatTop, hihatClutch);

  // 7. Left Crash Cymbal & Right Ride Cymbal (Articulated Tilters)
  buildTripodStand('crash_l_stand', L.crashLX, L.crashLZ, L.crashLY, 0.22 * S, L.rugH + 0.22 * S, animGroup);
  const crashLPivot = markNamedPart(mountPivotAtLocal('crash_l_pivot', animGroup, [L.crashLX, L.crashLY, L.crashLZ], {
    role: 'cymbal_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
    limitsDeg: { x: [-25, 25], z: [-25, 25] }
  }));
  const crashLOff = makeOffsetGroup(crashLPivot, 'crash_l_offset', { rot: [-0.22, 0, 0.14] });
  const crashLMesh = buildCymbalMesh('cymbal_crash_l', L.rCrashL, 0.23);
  const crashLNut = makeMesh('crash_l_wingnut', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.024 * S, 8), matChrome);
  crashLNut.position.set(0, 0.026 * S, 0);
  crashLOff.add(crashLMesh, crashLNut);

  buildTripodStand('ride_stand', L.rideX, L.rideZ, L.rideY, 0.23 * S, L.rugH + 0.22 * S, animGroup);
  const ridePivot = markNamedPart(mountPivotAtLocal('ride_cymbal_pivot', animGroup, [L.rideX, L.rideY, L.rideZ], {
    role: 'cymbal_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] }
  }));
  const rideOff = makeOffsetGroup(ridePivot, 'ride_cymbal_offset', { rot: [-0.24, 0, -0.14] });
  const rideMesh = buildCymbalMesh('cymbal_ride', L.rRide, 0.25);
  const rideNut = makeMesh('ride_wingnut', new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.026 * S, 8), matChrome);
  rideNut.position.set(0, 0.028 * S, 0);
  rideOff.add(rideMesh, rideNut);

  // 8. Optional Secondary Crash Boom Stand & Bass-Mounted Cowbell
  if (L.hasExtraCrash) {
    buildTripodStand('crash_r_stand', L.crashRX, L.crashRZ, L.crashRY - 0.10 * S, 0.22 * S, L.rugH + 0.22 * S, animGroup);
    const boomTip = [L.crashRX + 0.14 * S, L.crashRY + 0.04 * S, L.crashRZ + 0.12 * S];
    makeStrutBetween('crash_r_boom_arm', [L.crashRX - 0.08 * S, L.crashRY - 0.14 * S, L.crashRZ - 0.06 * S], boomTip, 0.0085 * S, matChrome, {
      embed: 0.008 * S, radialSeg: 7, parent: animGroup
    });
    const crashRPivot = markNamedPart(mountPivotAtLocal('crash_r_pivot', animGroup, boomTip, {
      role: 'cymbal_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
      limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));
    const crashROff = makeOffsetGroup(crashRPivot, 'crash_r_offset', { rot: [-0.20, 0, -0.16] });
    const crashRMesh = buildCymbalMesh('cymbal_crash_r', L.rCrashR, 0.23);
    const crashRNut = makeMesh('crash_r_wingnut', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.024 * S, 8), matChrome);
    crashRNut.position.set(0, 0.026 * S, 0);
    crashROff.add(crashRMesh, crashRNut);

    // Macro Asymmetric Focal Accent: Hoop-mounted Cowbell on bass drum rear top hoop
    const cowbellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.115 * S, 0.008 * S, 1, 2.5, 0.72));
    const cowbell = markNamedPart(makeMesh('bass_cowbell', cowbellGeo, matDarkIron));
    cowbell.position.set(-0.08 * S, L.yBass + L.rBass + 0.038 * S, L.zBass - L.dBass * 0.5 + 0.02 * S);
    cowbell.rotation.set(0.18, -0.22, 0);
    animGroup.add(cowbell);
    cowbellGeo.dispose();
    makeStrutBetween('cowbell_clamp', [-0.08 * S, L.yBass + L.rBass - 0.01 * S, L.zBass - L.dBass * 0.5 + 0.01 * S], [-0.08 * S, L.yBass + L.rBass + 0.036 * S, L.zBass - L.dBass * 0.5 + 0.02 * S], 0.008 * S, matChrome, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
  }

  // 9. Optional Ergonomic Padded Drum Throne & Resting Drumsticks
  if (L.hasDrumThrone) {
    const throneGroup = makeGroup('drum_throne_grp');
    buildTripodStand('throne_stand', L.throneX, L.throneZ, L.throneSeatY - 0.055 * S, 0.22 * S, L.rugH + 0.18 * S, throneGroup);
    const cushionPts = [
      [0, 0],
      [L.rThrone * 0.92, 0],
      [L.rThrone, 0.018 * S],
      [L.rThrone, 0.064 * S],
      [L.rThrone * 0.90, 0.082 * S],
      [0, 0.086 * S]
    ];
    const cushionGeo = makeLatheProfile(cushionPts, lodSeg(22, 14));
    const cushion = markNamedPart(makeMesh('drum_throne_cushion', cushionGeo, matLeather));
    cushion.position.set(L.throneX, L.throneSeatY - 0.086 * S, L.throneZ);
    throneGroup.add(cushion);
    cushionGeo.dispose();
    animGroup.add(throneGroup);

    // Pair of turned maple drumsticks resting cleanly on snare batter head
    const stickGeo = makeLatheProfile([
      [0, 0], [0.0072 * S, 0.006 * S], [0.0070 * S, 0.22 * S],
      [0.0042 * S, 0.34 * S], [0.0064 * S, 0.352 * S], [0, 0.360 * S]
    ], 8);
    const stickY = L.snareY + L.dSnare * 0.5 + 0.010 * S;
    for (const [sIdx, ox, oz, yaw] of [[1, -0.025 * S, -0.02 * S, 0.65], [2, 0.020 * S, 0.015 * S, 1.05]]) {
      const stick = makeMesh(`drumstick_${sIdx}`, stickGeo, matMapleStick);
      stick.position.set(L.snareX + ox, stickY, L.snareZ + oz);
      stick.rotation.set(Math.PI * 0.5 - 0.08, 0.04, yaw);
      animGroup.add(stick);
    }
    stickGeo.dispose();
  }

  // 10. Standard Hardware Sockets & Physics Colliders
  addSocket('seat_point', animGroup, [L.throneX, L.throneSeatY, L.throneZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [L.snareX, L.snareY + L.dSnare * 0.5 + 0.008 * S, L.snareZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drum_kit_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasDrumThrone) {
    addCollider({
      name: 'col_drum_throne',
      type: 'capsule',
      parentNode: animGroup,
      center: [L.throneX, L.throneSeatY * 0.5, L.throneZ],
      radius: L.rThrone,
      height: L.throneSeatY,
      axis: 'y',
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