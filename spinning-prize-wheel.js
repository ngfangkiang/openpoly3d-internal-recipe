// Asset: spinning_prize_wheel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism (rotor_pivot + flapper_pivot)
// Stylized carnival & arcade spinning prize wheel with 512px segmented prize face and marquee arch.

export const meta = {
  id: 'spinning_prize_wheel',
  name: 'Spinning Prize Wheel',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_trigger', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['carnival', 'minigame', 'arcade', 'prize', 'wheel', 'game_show', 'lucky_spin'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Front center hub anchor for jackpot confetti or sparkle burst VFX',
    top_stack: 'Top crown of marquee arch or pointer cap for trophy or status icon',
    slot_1: 'Front plinth deck display spot for small prize trophies or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_gold',
      options: ['carnival_gold', 'neon_arcade', 'royal_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    segmentCount: {
      type: 'select',
      group: 'structure',
      default: '12',
      options: ['8', '12', '16']
    },
    hasMarqueeArch: {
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
      label: 'Carnival Jackpot Wheel',
      values: { colorway: 'carnival_gold', accentColor: '', wheelRadius: 0.62, segmentCount: '12', hasMarqueeArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Mini Wheel',
      values: { colorway: 'royal_velvet', accentColor: '', wheelRadius: 0.46, segmentCount: '8', hasMarqueeArch: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Showstopper Wheel',
      values: { colorway: 'carnival_gold', accentColor: '#FF9E2C', wheelRadius: 0.78, segmentCount: '16', hasMarqueeArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Spin Wheel',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', wheelRadius: 0.66, segmentCount: '12', hasMarqueeArch: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Open-Top Wheel',
      values: { colorway: 'neon_arcade', accentColor: '#FF3B6B', wheelRadius: 0.58, segmentCount: '16', hasMarqueeArch: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carnival_ticket_booth',
    'arcade_claw_machine',
    'prize_trophy_pedestal',
    'minigame_buzzer_podium'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_gold', 'neon_arcade', 'royal_velvet'], 'carnival_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.46, 0.78, 0.62);
  const segmentCount = pick(String(options.segmentCount ?? '12'), ['8', '12', '16'], '12');
  const hasMarqueeArch = options.hasMarqueeArch !== undefined ? Boolean(options.hasMarqueeArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const segN = parseInt(segmentCount, 10);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, segmentCount, hasMarqueeArch, nightMode, scale: scaleVal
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
    carnival_gold: {
      body: '#C93B4B',
      wood: '#7A4B2A',
      trimDark: '#363C47',
      brass: '#E0AE48',
      pointer: '#D93848',
      bulb: '#FFAE38',
      wedges: ['#C93B4B', '#FFF4DC', '#2F6FD6', '#F4B942']
    },
    neon_arcade: {
      body: '#2C3E6E',
      wood: '#333A48',
      trimDark: '#232833',
      brass: '#BCC9D8',
      pointer: '#FF3B6B',
      bulb: '#00E5FF',
      wedges: ['#FF3B6B', '#232B42', '#00C2D1', '#FFB830']
    },
    royal_velvet: {
      body: '#5B2D6E',
      wood: '#683E26',
      trimDark: '#2F2C38',
      brass: '#D8A44A',
      pointer: '#C93B4B',
      bulb: '#FFD166',
      wedges: ['#6C3483', '#FFF5E1', '#2E7D5B', '#D8A44A']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_gold;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const wheelThick = 0.092 * S;
  const rPeg = rWheel * 0.895;
  const rHub = rWheel * 0.19;
  const footH = 0.032 * S;
  const plinthH = 0.145 * S;
  const rPlinth = Math.max(0.36 * S, rWheel * 0.64);
  const plinthTopY = footH + plinthH;
  const wheelCenterY = plinthTopY + rWheel + 0.34 * S;
  const mastZ = -0.095 * S;
  const rColBot = 0.115 * S;
  const rColTop = 0.088 * S;
  const yokeW = 0.25 * S;
  const yokeH = 0.26 * S;
  const yokeD = 0.22 * S;
  const axleFrontZ = mastZ + yokeD * 0.5;
  const wheelZ = axleFrontZ + 0.072 * S;
  const flapperPivotY = wheelCenterY + rWheel + 0.072 * S;
  const flapperZ = wheelZ + wheelThick * 0.5 + 0.032 * S;
  const rArch = rWheel + 0.105 * S;
  const marqueeW = rWheel * 1.12;
  const marqueeH = 0.185 * S;
  const marqueeD = 0.076 * S;
  const marqueeY = wheelCenterY + rArch + marqueeH * 0.42;
  const rBulb = 0.022 * S;
  const topSocketY = hasMarqueeArch ? (marqueeY + marqueeH * 0.5 + rBulb * 2.2) : (flapperPivotY + 0.065 * S);

  const L = strictLayout({
    S, rWheel, wheelThick, rPeg, rHub, footH, plinthH, rPlinth, plinthTopY,
    wheelCenterY, mastZ, rColBot, rColTop, yokeW, yokeH, yokeD,
    axleFrontZ, wheelZ, flapperPivotY, flapperZ, rArch,
    marqueeW, marqueeH, marqueeD, marqueeY, rBulb, topSocketY, segN
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_wheel_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, aoAxis: 'y'
  });
  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matTrimDark = makeMat('mat_wheel_trim_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.82, metalness: 0.08, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPointer = makeMat('mat_wheel_pointer', 'cloth_accent', {
    color: pal.pointer, roughness: 0.36, metalness: 0.05
  });
  const matBulb = makeMat('mat_wheel_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.12,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_gold;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_wheel_body) matByName.mat_wheel_body.color.set(p.body);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_trim_dark) matByName.mat_wheel_trim_dark.color.set(p.trimDark);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_pointer) matByName.mat_wheel_pointer.color.set(p.pointer);
    if (matByName.mat_wheel_bulb) {
      matByName.mat_wheel_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_wheel_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_wheel_bulb, bHex, 1.45);
    }
  });

  // ---- 1. Stepped Carnival Pedestal Base & Feet ----
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.38],
    [L.rPlinth * 0.90, L.plinthH * 0.56],
    [L.rPlinth * 0.86, L.plinthH * 0.86],
    [L.rPlinth * 0.72, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(24, 16), null, 32);
  const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.92, 0],
    [L.rPlinth * 0.935, 0.018 * S],
    [L.rPlinth * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(24, 16), null, 30);
  const plinthTrim = makeMesh('pedestal_brass_ring', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.footH + L.plinthH * 0.48, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.062 * S, L.footH * 0.55],
    [0.048 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], lodSeg(12, 8), null, 32);
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`pedestal_foot_${fi + 1}`, footGeo, matTrimDark);
    foot.position.set(Math.cos(ang) * L.rPlinth * 0.76, 0, Math.sin(ang) * L.rPlinth * 0.76);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front plinth brass placard
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.088 * S, 0.028 * S, 0.009 * S, 2, smoothVal));
  const placardMesh = markNamedPart(makeMesh('pedestal_placard', placardGeo, matBrass));
  placardMesh.position.set(0, L.footH + L.plinthH * 0.52, L.rPlinth * 0.88);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matPlacardDecal = makeCanvasDecal('mat_wheel_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPIN TO WIN', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('placard_title_decal', placardMesh, matPlacardDecal, [0.24 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Support Mast, A-Frame Buttress Struts & Rear Axle Yoke ----
  const mastH = L.wheelCenterY - L.plinthTopY + 0.04 * S;
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot * 1.38, 0],
    [L.rColBot * 1.24, 0.055 * S],
    [L.rColBot, 0.11 * S],
    [L.rColTop * 1.06, mastH * 0.55],
    [L.rColTop, mastH],
    [0, mastH]
  ], lodSeg(18, 12), null, 30);
  const mastMesh = markNamedPart(makeMesh('support_mast', colGeo, matBody));
  mastMesh.position.set(0, L.plinthTopY - 0.015 * S, L.mastZ);
  animGroup.add(mastMesh);
  colGeo.dispose();

  const mastCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot * 1.18, 0],
    [L.rColBot * 1.24, 0.022 * S],
    [L.rColBot * 1.16, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(18, 12), null, 28);
  const mastCollar = makeMesh('mast_mid_collar', mastCollarGeo, matBrass);
  mastCollar.position.set(0, L.plinthTopY + mastH * 0.36, L.mastZ);
  animGroup.add(mastCollar);
  mastCollarGeo.dispose();

  // Twin side A-frame buttress struts for stability & silhouette richness
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `mast_buttress_${tag}`,
      [sx * L.rPlinth * 0.58, L.plinthTopY - 0.012 * S, L.mastZ + 0.02 * S],
      [sx * (L.yokeW * 0.38), L.wheelCenterY - L.yokeH * 0.34, L.mastZ],
      [0.032 * S, 0.024 * S],
      matBrass,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
  }
  // Rear stabilizer strut from back plinth up to axle yoke
  makeStrutBetween(
    'mast_rear_brace',
    [0, L.plinthTopY - 0.012 * S, -L.rPlinth * 0.66],
    [0, L.wheelCenterY - L.yokeH * 0.22, L.mastZ - L.yokeD * 0.32],
    [0.034 * S, 0.026 * S],
    matTrimDark,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );

  // Upper Axle Yoke Housing
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.026 * S, 2, smoothVal));
  const yokeMesh = markNamedPart(makeMesh('axle_yoke_housing', yokeGeo, matBody));
  yokeMesh.position.set(0, L.wheelCenterY, L.mastZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // Rear service inspection panel & brass brake knob on -Z face (Back-3/4 detail)
  const rearHatchGeo = makeRecessedPanel(L.yokeW * 0.68, L.yokeH * 0.64, 0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matTrimDark));
  rearHatch.position.set(0, L.wheelCenterY, L.mastZ - L.yokeD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearKnobGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.026 * S, 0.028 * S],
    [0.044 * S, 0.042 * S],
    [0.038 * S, 0.062 * S],
    [0, 0.062 * S]
  ], lodSeg(14, 10), null, 30);
  const rearKnob = makeMesh('rear_tension_knob', rearKnobGeo, matBrass);
  rearKnob.rotation.x = -Math.PI * 0.5;
  rearKnob.position.set(0, L.wheelCenterY, L.mastZ - L.yokeD * 0.5 - 0.014 * S);
  animGroup.add(rearKnob);
  rearKnobGeo.dispose();

  // Solid mechanical brass axle shaft bridging yoke to wheel hub
  makeStrutBetween(
    'main_axle_shaft',
    [0, L.wheelCenterY, L.mastZ],
    [0, L.wheelCenterY, L.wheelZ + 0.01 * S],
    [0.042 * S, 0.038 * S],
    matBrass,
    { embed: 0.02 * S, radialSeg: 14, parent: animGroup }
  );

  // ---- 3. Spinning Prize Wheel Assembly (rotor_pivot, Zeroed Rest Pose) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelCenterY, L.wheelZ], {
    role: 'wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, 0, 0] });

  // Main Wheel Drum (lathe around +Y rotated +90 deg X so +Y maps to +Z)
  const drumHalfT = L.wheelThick * 0.5;
  const drumGeo = makeLatheProfile([
    [0, -drumHalfT],
    [L.rWheel * 0.94, -drumHalfT],
    [L.rWheel * 0.985, -drumHalfT * 0.65],
    [L.rWheel * 0.985, drumHalfT * 0.65],
    [L.rWheel * 0.94, drumHalfT],
    [0, drumHalfT]
  ], lodSeg(36, 24), null, 28);
  const drumMesh = markNamedPart(makeMesh('wheel_drum', drumGeo, matWood));
  drumMesh.rotation.x = Math.PI * 0.5;
  rotorOffset.add(drumMesh);
  drumGeo.dispose();

  // Outer sculpted brass rim bezel wrapping the wheel circumference
  const rimGeo = new THREE.TorusGeometry(L.rWheel * 0.975, 0.038 * S, lodSeg(12, 8), lodSeg(36, 24));
  const rimMesh = markNamedPart(makeMesh('wheel_outer_rim', rimGeo, matBrass));
  rotorOffset.add(rimMesh);
  rimGeo.dispose();

  // Rear decorative hub plate & radial reinforcement ribs (Back-3/4 visual polish)
  const rearPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rWheel * 0.34, 0],
    [L.rWheel * 0.30, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(20, 14), null, 28);
  const rearPlate = makeMesh('wheel_rear_boss', rearPlateGeo, matBrass);
  rearPlate.rotation.x = -Math.PI * 0.5;
  rearPlate.position.set(0, 0, -drumHalfT + 0.004 * S);
  rotorOffset.add(rearPlate);
  rearPlateGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWheel * 1.72, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`wheel_rear_rib_${ri + 1}`, ribGeo, matTrimDark);
    rib.position.set(0, 0, -drumHalfT - 0.004 * S);
    rib.rotation.z = (ri * Math.PI) / 3;
    rotorOffset.add(rib);
  }
  ribGeo.dispose();

  // 512x512 Circular Segmented Prize Face Decal (clipCircle: true, shape: 'circle')
  const PRIZE_LABELS = [
    'JACKPOT', '100', '2X', 'BONUS', '500', 'FREE', '250', 'MYSTERY',
    '3X', '150', 'WILD', '750', '50', 'GIFT', '400', 'MEGA'
  ];
  const matWheelFace = makeCanvasDecal('mat_wheel_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.49;
    const wedgeAng = (Math.PI * 2) / segN;

    ctx2d.clearRect(0, 0, w, h);
    for (let i = 0; i < segN; i++) {
      const a0 = i * wedgeAng - Math.PI * 0.5;
      const a1 = a0 + wedgeAng;
      const bg = pal.wedges[i % pal.wedges.length];
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rad, a0, a1);
      ctx2d.closePath();
      ctx2d.fillStyle = bg;
      ctx2d.fill();

      ctx2d.strokeStyle = '#E0AE48';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a0 + wedgeAng * 0.5);
      const isLight = bg === '#FFF4DC' || bg === '#FFF5E1' || bg === '#F4B942' || bg === '#FFB830' || bg === '#D8A44A';
      ctx2d.fillStyle = isLight ? '#231C18' : '#FFF8EC';
      ctx2d.font = segN >= 16 ? 'bold 21px sans-serif' : 'bold 26px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.textBaseline = 'middle';
      const label = PRIZE_LABELS[i % PRIZE_LABELS.length];
      ctx2d.fillText(label, rad * 0.86, 0, rad * 0.54);
      ctx2d.restore();
    }

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.96, 0, Math.PI * 2);
    ctx2d.strokeStyle = '#E0AE48';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
    ctx2d.fillStyle = '#2A1D16';
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0AE48';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  const faceDiam = L.rWheel * 2 * 0.91;
  mountSurfaceDecal('wheel_prize_face', drumMesh, matWheelFace, [faceDiam, faceDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorOffset
  });

  // Perimeter Brass Pegs (count matches segmentCount)
  const pegGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.016 * S, -0.012 * S],
    [0.014 * S, 0.036 * S],
    [0.018 * S, 0.044 * S],
    [0.011 * S, 0.054 * S],
    [0, 0.054 * S]
  ], 10, null, 28);
  for (let pi = 0; pi < segN; pi++) {
    const a = (pi / segN) * Math.PI * 2;
    const peg = makeMesh(`wheel_peg_${pi + 1}`, pegGeo, matBrass);
    peg.rotation.x = Math.PI * 0.5;
    peg.position.set(Math.cos(a) * L.rPeg, Math.sin(a) * L.rPeg, drumHalfT);
    rotorOffset.add(peg);
  }
  pegGeo.dispose();

  // Chunky Center Hub Cap & Faceted Star Gem
  const hubGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rHub, -0.008 * S],
    [L.rHub * 0.96, 0.028 * S],
    [L.rHub * 0.72, 0.054 * S],
    [L.rHub * 0.34, 0.068 * S],
    [0, 0.072 * S]
  ], lodSeg(20, 14), null, 30);
  const hubCap = markNamedPart(makeMesh('wheel_hub_cap', hubGeo, matBrass));
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0, drumHalfT);
  rotorOffset.add(hubCap);
  hubGeo.dispose();

  const hubGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub * 0.42, 0)));
  const hubGem = markNamedPart(makeMesh('wheel_hub_gem', hubGemGeo, matBulb, false));
  hubGem.scale.set(1.0, 1.0, 0.58);
  hubGem.position.set(0, 0, drumHalfT + 0.068 * S);
  rotorOffset.add(hubGem);
  hubGemGeo.dispose();

  // ---- 4. Overhead Marquee Arch (Conditional) OR Sleek Top Pointer Bracket ----
  if (hasMarqueeArch) {
    const archPts = [];
    const archSteps = 14;
    for (let ai = 0; ai <= archSteps; ai++) {
      const t = ai / archSteps;
      const ang = Math.PI * (1 - t); // PI (left -X) -> 0 (right +X)
      const ax = Math.cos(ang) * L.rArch;
      const ay = L.wheelCenterY + Math.sin(ang) * L.rArch;
      const az = L.mastZ + Math.sin(ang) * (L.wheelZ - L.mastZ);
      archPts.push([ax, ay, az]);
    }
    const archGeo = makeTaperedTube(archPts, 0.028 * S, lodSeg(24, 16), 10, {
      profile: 'round',
      capEnds: true
    });
    const archMesh = markNamedPart(makeMesh('marquee_arch_frame', archGeo, matBrass));
    animGroup.add(archMesh);
    archGeo.dispose();

    // Bridge arch left/right ends cleanly into the rear axle yoke
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `marquee_yoke_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.yokeW * 0.42), L.wheelCenterY, L.mastZ],
        [sx * L.rArch, L.wheelCenterY, L.mastZ],
        [0.026 * S, 0.024 * S],
        matTrimDark,
        { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
      );
    }

    // Top Marquee Sign Box
    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.020 * S, 2, smoothVal));
    const marqueeMesh = markNamedPart(makeMesh('marquee_header_sign', marqueeGeo, matBody));
    marqueeMesh.position.set(0, L.marqueeY, L.wheelZ - 0.008 * S);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_wheel_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#221828';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0AE48';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFE89E';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LUCKY SPIN', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.16 });
    mountSurfaceDecal('marquee_title_decal', marqueeMesh, matMarqueeDecal, [L.marqueeW * 0.88, L.marqueeH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // 5 Carnival Chase Bulbs along the top crest of the marquee sign
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const sockGeo = makeLatheProfile([
      [0, 0],
      [L.rBulb * 0.95, 0],
      [L.rBulb * 0.80, 0.018 * S],
      [0, 0.018 * S]
    ], 10, null, 28);
    const bulbCount = 5;
    for (let bi = 0; bi < bulbCount; bi++) {
      const u = (bi / (bulbCount - 1)) - 0.5;
      const bx = u * L.marqueeW * 0.76;
      const by = L.marqueeY + L.marqueeH * 0.5;
      const sock = makeMesh(`marquee_bulb_socket_${bi + 1}`, sockGeo, matBrass);
      sock.position.set(bx, by - 0.006 * S, L.wheelZ - 0.008 * S);
      animGroup.add(sock);
      const bulb = makeMesh(`marquee_bulb_${bi + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by + L.rBulb * 0.95, L.wheelZ - 0.008 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
    sockGeo.dispose();

    // Vertical drop bracket connecting marquee underside to flapper pivot
    makeStrutBetween(
      'flapper_drop_mount',
      [0, L.marqueeY - L.marqueeH * 0.42, L.wheelZ - 0.008 * S],
      [0, L.flapperPivotY, L.flapperZ - 0.022 * S],
      [0.022 * S, 0.020 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  } else {
    // Sleek Open-Top Cantilever Mast Extension supporting the flapper directly
    makeStrutBetween(
      'open_top_mast_ext',
      [0, L.wheelCenterY + L.yokeH * 0.35, L.mastZ],
      [0, L.flapperPivotY + 0.022 * S, L.mastZ],
      [0.036 * S, 0.028 * S],
      matTrimDark,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      'open_top_flapper_arm',
      [0, L.flapperPivotY + 0.012 * S, L.mastZ],
      [0, L.flapperPivotY, L.flapperZ - 0.018 * S],
      [0.026 * S, 0.022 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // ---- 5. Articulated Top Clapper / Pointer (flapper_pivot, Zeroed Rest Pose) ----
  const flapperPivot = markNamedPart(mountPivotAtLocal('flapper_pivot', animGroup, [0, L.flapperPivotY, L.flapperZ], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] }
  }));
  const flapperOffset = makeOffsetGroup(flapperPivot, 'flapper_rest_offset', { rot: [0, 0, 0] });

  const tipDrop = 0.072 * S + L.rWheel * 0.115;
  const ptrPts = [
    [-0.036 * S, 0.024 * S],
    [0.036 * S, 0.024 * S],
    [0.028 * S, -tipDrop * 0.36],
    [0, -tipDrop],
    [-0.028 * S, -tipDrop * 0.36]
  ];
  const ptrGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptrPts, 0.026 * S, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const ptrMesh = markNamedPart(makeMesh('clapper_pointer', ptrGeo, matPointer));
  flapperOffset.add(ptrMesh);
  ptrGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.020 * S, -0.022 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.026 * S]
  ], 12, null, 28);
  const pinMesh = makeMesh('clapper_pivot_bolt', pinGeo, matBrass);
  pinMesh.rotation.x = Math.PI * 0.5;
  flapperOffset.add(pinMesh);
  pinGeo.dispose();

  // ---- 6. Standard Sockets & Colliders ----
  addSocket('vfx_origin', rotorOffset, [0, 0, drumHalfT + 0.078 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.wheelZ - 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinth * 0.56], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, mastMesh, yokeMesh], {
    name: 'col_pedestal_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rotorOffset, {
    name: 'col_prize_wheel',
    type: 'box',
    parentNode: rotorPivot,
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