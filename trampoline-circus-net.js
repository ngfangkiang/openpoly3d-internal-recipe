// Asset: trampoline_circus_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Circus trampoline with articulated bounce bed, striped safety pads, step ladder, and optional enclosure net.

export const meta = {
  id: 'trampoline_circus_net',
  name: 'Circus Trampoline Safety Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_trigger', 'interactive_obstacle', 'customizable_colorway'],
  sceneTags: ['circus', 'trampoline', 'net', 'carnival', 'minigame', 'obstacle', 'bounce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the articulated trampoline bounce mat for characters, props, or jump VFX',
    interior_socket: 'Base center inside the trampoline ring for bounce trigger or status VFX',
    slot_1: 'Front entry step threshold facing +Z for welcome signage or queue markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'big_top_red',
      options: ['big_top_red', 'royal_starlight', 'carnival_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasSafetyNet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceCompression: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Big Top Circus Trampoline',
      values: { colorway: 'big_top_red', accentColor: '', ringRadius: 1.25, hasSafetyNet: true, bounceCompression: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Acro Pad',
      values: { colorway: 'carnival_mint', accentColor: '', ringRadius: 0.95, hasSafetyNet: false, bounceCompression: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Starlight Ring',
      values: { colorway: 'royal_starlight', accentColor: '', ringRadius: 1.60, hasSafetyNet: true, bounceCompression: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Carnival Marquee',
      values: { colorway: 'big_top_red', accentColor: '#FF9E2C', ringRadius: 1.30, hasSafetyNet: true, bounceCompression: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Stunt Bed',
      values: { colorway: 'royal_starlight', accentColor: '#00E5FF', ringRadius: 1.45, hasSafetyNet: false, bounceCompression: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'circus_cannon_launcher',
    'carnival_ring_toss_booth',
    'striped_big_top_tent',
    'acrobat_tightrope_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['big_top_red', 'royal_starlight', 'carnival_mint'], 'big_top_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.95, 1.65, 1.25);
  const hasSafetyNet = options.hasSafetyNet !== undefined ? Boolean(options.hasSafetyNet) : true;
  const bounceCompression = clamp(options.bounceCompression, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, hasSafetyNet, bounceCompression, nightMode, scale: scaleVal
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
    big_top_red:     { primary: '#C93B4B', cream: '#FFF5E1', mat: '#2E3440', steel: '#B4C0CE', brass: '#D8A448', rubber: '#323842', wood: '#9C6B3F', bulb: '#FF9E2C' },
    royal_starlight: { primary: '#2F5FD6', cream: '#F9F2DF', mat: '#252B3B', steel: '#C2CCD8', brass: '#E2B44F', rubber: '#2D323E', wood: '#7D5432', bulb: '#00E5FF' },
    carnival_mint:   { primary: '#2E9B78', cream: '#FFF8EB', mat: '#313944', steel: '#BAC6D2', brass: '#D99E44', rubber: '#373E47', wood: '#A47243', bulb: '#FF5C8A' }
  };
  const pal = PALETTES[colorway] || PALETTES.big_top_red;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rRing = ringRadius * S;
  const rTube = 0.036 * S;
  const footH = 0.045 * S;
  const frameY = 0.62 * S;
  const padThick = 0.075 * S;
  const padOuterR = rRing + 0.085 * S;
  const padInnerR = rRing * 0.78;
  const rMat = rRing * 0.74;
  const matY = frameY + 0.015 * S;
  const maxCompress = 0.19 * S;
  const netH = 1.48 * S;
  const netTopY = frameY + netH;
  const rNetTop = rRing * 0.90;
  const rPole = 0.026 * S;
  const rFoot = 0.056 * S;
  const L = strictLayout({
    S, rRing, rTube, footH, frameY, padThick, padOuterR, padInnerR,
    rMat, matY, maxCompress, netH, netTopY, rNetTop, rPole, rFoot,
    hasSafetyNet, bounceCompression, smoothness: roleProfile.smoothness || 2.3
  });

  const matPrimary = makeMat('mat_circus_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.46, metalness: 0.04, microKind: 'leather', normalScale: 0.35
  });
  const matCream = makeMat('mat_circus_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.50, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matJumpBed = makeMat('mat_trampoline_bed', 'cloth_accent', {
    color: pal.mat, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket', normalScale: 0.55
  });
  const matSteel = makeMat('mat_frame_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_circus_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber', normalScale: 0.45
  });
  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.12,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.big_top_red;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_circus_primary) matByName.mat_circus_primary.color.set(p.primary);
    if (matByName.mat_circus_cream) matByName.mat_circus_cream.color.set(p.cream);
    if (matByName.mat_trampoline_bed) matByName.mat_trampoline_bed.color.set(p.mat);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.steel);
    if (matByName.mat_circus_brass) matByName.mat_circus_brass.color.set(p.brass);
    if (matByName.mat_foot_rubber) matByName.mat_foot_rubber.color.set(p.rubber);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.55);
    }
  });

  // 1. Primary Structural Steel Frame Ring
  const ringPts = [];
  const ringCount = 24;
  for (let i = 0; i < ringCount; i++) {
    const a = (i / ringCount) * Math.PI * 2;
    ringPts.push([Math.sin(a) * L.rRing, L.frameY, Math.cos(a) * L.rRing]);
  }
  const frameRingGeo = makeTaperedTube(ringPts, L.rTube, 36, 10, { closed: true, profile: 'round' });
  const frameRing = markNamedPart(makeMesh('frame_main_ring', frameRingGeo, matSteel));
  animGroup.add(frameRing);
  frameRingGeo.dispose();

  // 2. Six Trestle Legs, Rubber Feet, Ground Stabilizer Arches & Brass T-Collars
  const legAngles = [];
  const legCount = 6;
  for (let i = 0; i < legCount; i++) {
    legAngles.push(((i * 60 + 30) * Math.PI) / 180);
  }

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH],
    [0, L.footH]
  ], 14);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [L.rTube * 1.48, -0.055 * S],
    [L.rTube * 1.56, 0],
    [L.rTube * 1.48, 0.055 * S],
    [0, 0.055 * S]
  ], 12));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < legCount; i++) {
    const a = legAngles[i];
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const topPos = [sx * L.rRing, L.frameY, sz * L.rRing];
    const botPos = [sx * (L.rRing * 1.03), L.footH * 0.75, sz * (L.rRing * 1.03)];

    const legMesh = makeStrutBetween(`frame_leg_${i + 1}`, topPos, botPos, [L.rTube * 0.92, L.rTube * 0.85], matSteel, {
      embedA: 0.015 * S, embedB: 0.015 * S, radialSeg: 10, parent: animGroup
    });
    if (i === 0) markNamedPart(legMesh);

    const foot = makeMesh(`frame_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(sx * (L.rRing * 1.03), 0, sz * (L.rRing * 1.03));
    animGroup.add(foot);

    const collar = makeMesh(`frame_t_collar_${i + 1}`, collarGeo, matBrass);
    collar.position.set(sx * L.rRing, L.frameY, sz * L.rRing);
    animGroup.add(collar);

    const rivet = makeMesh(`frame_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.rRing + L.rTube * 1.48), L.frameY, sz * (L.rRing + L.rTube * 1.48));
    animGroup.add(rivet);
  }

  // Pairwise W-base horizontal stabilizer arches (legs 0-1, 2-3, 4-5)
  for (let p = 0; p < 3; p++) {
    const a0 = legAngles[p * 2];
    const a1 = legAngles[p * 2 + 1];
    const aMid = (a0 + a1) * 0.5;
    const rLeg = L.rRing * 1.03;
    const p0 = [Math.sin(a0) * rLeg, L.footH + 0.06 * S, Math.cos(a0) * rLeg];
    const p1 = [Math.sin(aMid) * (rLeg * 0.96), L.footH * 0.72, Math.cos(aMid) * (rLeg * 0.96)];
    const p2 = [Math.sin(a1) * rLeg, L.footH + 0.06 * S, Math.cos(a1) * rLeg];
    const braceGeo = makeTaperedTube([p0, p1, p2], L.rTube * 0.72, 14, 8, { profile: 'round' });
    const brace = makeMesh(`frame_ground_brace_${p + 1}`, braceGeo, matSteel);
    animGroup.add(brace);
    braceGeo.dispose();
  }
  footGeo.dispose();
  collarGeo.dispose();

  // 3. Twelve Striped Circus Safety Pad Cushions & Scalloped Valance Skirt
  const wedgeCount = 12;
  const wedgeStep = (Math.PI * 2) / wedgeCount;
  const halfSpan = wedgeStep * 0.47;
  const wedgePts = [
    [Math.sin(-halfSpan) * L.padInnerR, Math.cos(-halfSpan) * L.padInnerR],
    [Math.sin(-halfSpan) * L.padOuterR, Math.cos(-halfSpan) * L.padOuterR],
    [0, L.padOuterR * 1.015],
    [Math.sin(halfSpan) * L.padOuterR, Math.cos(halfSpan) * L.padOuterR],
    [Math.sin(halfSpan) * L.padInnerR, Math.cos(halfSpan) * L.padInnerR],
    [0, L.padInnerR * 1.008]
  ];
  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.padThick, 0.016 * S, {
    axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
  }));

  const skirtW = (L.padOuterR * wedgeStep) * 0.90;
  const skirtH = 0.145 * S;
  const skirtPts = [
    [-skirtW * 0.5, 0],
    [skirtW * 0.5, 0],
    [skirtW * 0.44, -skirtH * 0.65],
    [0, -skirtH],
    [-skirtW * 0.44, -skirtH * 0.65]
  ];
  const skirtGeo = makeBeveledExtrude(skirtPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const tasselGeo = makeLatheProfile([
    [0, -0.065 * S],
    [0.022 * S, -0.055 * S],
    [0.014 * S, -0.015 * S],
    [0.018 * S, 0],
    [0, 0.008 * S]
  ], 10);

  for (let i = 0; i < wedgeCount; i++) {
    const a = i * wedgeStep;
    const isPrimary = i % 2 === 0;
    const padMat = isPrimary ? matPrimary : matCream;
    const wedge = makeMesh(`safety_pad_wedge_${i + 1}`, wedgeGeo, padMat);
    wedge.rotation.y = a;
    wedge.position.set(0, L.frameY + L.rTube * 0.72 + L.padThick * 0.5, 0);
    animGroup.add(wedge);
    if (i === 0) markNamedPart(wedge);

    const skirt = makeMesh(`circus_skirt_flap_${i + 1}`, skirtGeo, isPrimary ? matCream : matPrimary);
    skirt.position.set(Math.sin(a) * (L.padOuterR - 0.006 * S), L.frameY + L.rTube * 0.55, Math.cos(a) * (L.padOuterR - 0.006 * S));
    skirt.rotation.y = a;
    skirt.rotation.x = 0.08 + (rand() - 0.5) * 0.04;
    animGroup.add(skirt);

    if (i % 2 === 1) {
      const tassel = makeMesh(`skirt_tassel_${i + 1}`, tasselGeo, matBrass);
      tassel.position.set(Math.sin(a) * (L.padOuterR + 0.004 * S), L.frameY + L.rTube * 0.55 - skirtH, Math.cos(a) * (L.padOuterR + 0.004 * S));
      animGroup.add(tassel);
    }
  }
  wedgeGeo.dispose();
  skirtGeo.dispose();
  tasselGeo.dispose();

  // 4. Articulated Bounce Bed Pivot (Zeroed Rest Pose Prismatic Slide)
  const bouncePivot = markNamedPart(mountPivotAtLocal('bounce_pad_pivot', animGroup, [0, L.matY, 0], {
    role: 'bounce_bed',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.maxCompress, 0.12 * S] },
    defaultOpenRatio: bounceCompression
  }));
  const bounceOffset = makeOffsetGroup(bouncePivot, 'bounce_pad_offset', {
    pos: [0, -bounceCompression * L.maxCompress, 0]
  });

  const dishDrop = (0.025 + bounceCompression * 0.045) * S;
  const matGeo = makeLatheProfile([
    [0, -0.028 * S - dishDrop],
    [L.rMat * 0.45, -0.024 * S - dishDrop * 0.65],
    [L.rMat * 0.92, -0.020 * S],
    [L.rMat, -0.012 * S],
    [L.rMat, 0.018 * S],
    [L.rMat * 0.93, 0.024 * S],
    [L.rMat * 0.86, 0.016 * S],
    [L.rMat * 0.45, 0.010 * S - dishDrop * 0.55],
    [0, 0.006 * S - dishDrop]
  ], 28);
  const jumpMatMesh = markNamedPart(makeMesh('trampoline_jump_mat', matGeo, matJumpBed));
  bounceOffset.add(jumpMatMesh);
  matGeo.dispose();

  // Stitched brass welt collar around jump mat perimeter
  const weltPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    weltPts.push([Math.sin(a) * (L.rMat * 0.96), 0.018 * S, Math.cos(a) * (L.rMat * 0.96)]);
  }
  const weltGeo = makeTaperedTube(weltPts, 0.014 * S, 32, 8, { closed: true, profile: 'round' });
  const weltMesh = makeMesh('mat_stitch_welt', weltGeo, matBrass);
  bounceOffset.add(weltMesh);
  weltGeo.dispose();

  // Top-down Circus Starburst Bullseye Decal on Jump Mat
  const matTargetDecal = makeCanvasDecal('mat_circus_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.mat;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.cream;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.primary;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    for (let k = 0; k < 10; k++) {
      const ang = (k * Math.PI) / 5 - Math.PI * 0.5;
      const rr = k % 2 === 0 ? rad * 0.42 : rad * 0.19;
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNCE', cx, cy + rad * 0.72, rad * 0.92);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.68, metalness: 0.04 });

  const decalDiam = L.rMat * 1.48;
  mountSurfaceDecal('mat_bullseye_decal', jumpMatMesh, matTargetDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bounceOffset
  });

  // Twelve Radial Tension Coil Springs linking Frame Ring to Bounce Mat
  const springCount = 12;
  const matCurrentY = L.matY - bounceCompression * L.maxCompress;
  for (let i = 0; i < springCount; i++) {
    const a = (i / springCount) * Math.PI * 2 + wedgeStep * 0.5;
    const pOuter = [Math.sin(a) * (L.rRing - L.rTube * 0.4), L.frameY, Math.cos(a) * (L.rRing - L.rTube * 0.4)];
    const pInner = [Math.sin(a) * (L.rMat - 0.015 * S), matCurrentY, Math.cos(a) * (L.rMat - 0.015 * S)];
    makeStrutBetween(`tension_spring_${i + 1}`, pOuter, pInner, 0.016 * S, matBrass, {
      embedA: 0.012 * S, embedB: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 5. Front Entry Step Ladder (+Z Hero Affordance)
  const ladderHalfW = 0.22 * S;
  const ladderTopZ = L.rRing + 0.03 * S;
  const ladderBotZ = L.rRing + 0.34 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railPts = [
      [sx * ladderHalfW, L.frameY + 0.04 * S, ladderTopZ - 0.04 * S],
      [sx * ladderHalfW, L.frameY + 0.02 * S, ladderTopZ + 0.04 * S],
      [sx * ladderHalfW, L.frameY * 0.52, (ladderTopZ + ladderBotZ) * 0.52],
      [sx * ladderHalfW, 0.015 * S, ladderBotZ]
    ];
    const railGeo = makeTaperedTube(railPts, 0.018 * S, 16, 8, { profile: 'round' });
    const railMesh = makeMesh(`entry_ladder_rail_${tag}`, railGeo, matSteel);
    if (sx > 0) markNamedPart(railMesh);
    animGroup.add(railMesh);
    railGeo.dispose();
  }
  const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(ladderHalfW * 2.15, 0.032 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  for (let rIdx = 0; rIdx < 2; rIdx++) {
    const frac = rIdx === 0 ? 0.34 : 0.68;
    const ry = L.frameY * frac;
    const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * frac + 0.01 * S;
    const rung = makeMesh(`entry_ladder_rung_${rIdx + 1}`, rungGeo, matWood);
    rung.position.set(0, ry, rz);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // 6. Optional Circus Safety Net Enclosure, Draped Pennants & Marquee Bulbs
  const bulbGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
  const bulbSocketGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.026 * S],
    [0.024 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 10);

  if (L.hasSafetyNet) {
    // Diamond-mesh Circus Safety Net Texture (Alpha-Cutout MASK)
    const matNetPanel = makeCanvasDecal('mat_circus_safety_net', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F5EFE2';
      ctx2d.lineWidth = 7;
      const step = 32;
      for (let x = -h; x < w + h; x += step) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + h, h);
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.moveTo(x + h, 0);
        ctx2d.lineTo(x, h);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 256, transparent: false, alphaTest: 0.35, doubleSide: true, roughness: 0.86, metalness: 0.02 });

    const finialGeo = makeLatheProfile([
      [0, 0],
      [L.rPole * 1.35, 0],
      [L.rPole * 1.45, 0.035 * S],
      [L.rPole * 0.95, 0.065 * S],
      [L.rPole * 1.65, 0.11 * S],
      [L.rPole * 1.25, 0.155 * S],
      [0, 0.18 * S]
    ], 12);

    // Six Curved Enclosure Poles with Striped Foam Sleeves & Brass Finials
    for (let i = 0; i < legCount; i++) {
      const a = legAngles[i];
      const sx = Math.sin(a);
      const sz = Math.cos(a);
      const polePts = [
        [sx * L.rRing, L.frameY - 0.02 * S, sz * L.rRing],
        [sx * (L.rRing * 1.02), L.frameY + L.netH * 0.42, sz * (L.rRing * 1.02)],
        [sx * (L.rRing * 0.97), L.frameY + L.netH * 0.78, sz * (L.rRing * 0.97)],
        [sx * L.rNetTop, L.netTopY, sz * L.rNetTop]
      ];
      const poleGeo = makeTaperedTube(polePts, [L.rPole * 1.05, L.rPole, L.rPole * 0.92, L.rPole * 0.85], 18, 10, { profile: 'round' });
      const poleMesh = makeMesh(`net_pole_${i + 1}`, poleGeo, i % 2 === 0 ? matPrimary : matCream);
      if (i === 0) markNamedPart(poleMesh);
      animGroup.add(poleMesh);
      poleGeo.dispose();

      const finial = makeMesh(`net_pole_finial_${i + 1}`, finialGeo, matBrass);
      finial.position.set(sx * L.rNetTop, L.netTopY - 0.01 * S, sz * L.rNetTop);
      animGroup.add(finial);

      const bSock = makeMesh(`marquee_socket_pole_${i + 1}`, bulbSocketGeo, matBrass);
      bSock.position.set(sx * (L.rNetTop + 0.035 * S), L.netTopY - 0.02 * S, sz * (L.rNetTop + 0.035 * S));
      animGroup.add(bSock);

      const bulb = makeMesh(`marquee_bulb_pole_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(sx * (L.rNetTop + 0.035 * S), L.netTopY + 0.032 * S, sz * (L.rNetTop + 0.035 * S));
      animGroup.add(bulb);
    }
    finialGeo.dispose();

    // Upper Tension Halo Ring
    const haloPts = [];
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      haloPts.push([Math.sin(a) * L.rNetTop, L.netTopY, Math.cos(a) * L.rNetTop]);
    }
    const haloGeo = makeTaperedTube(haloPts, L.rPole * 0.78, 36, 8, { closed: true, profile: 'round' });
    const haloMesh = markNamedPart(makeMesh('net_upper_halo', haloGeo, matBrass));
    animGroup.add(haloMesh);
    haloGeo.dispose();

    // Five Enclosed Diamond-Mesh Net Panels (Bay 5 at +Z remains open as Entry Archway)
    const rNetMid = (L.rRing * 0.98 + L.rNetTop) * 0.5;
    const bayArcW = rNetMid * (Math.PI / 3) * 0.97;
    const panelH = L.netH - 0.08 * S;
    const netSheetGeo = makeSubdividedSheet(bayArcW, panelH, 0.003 * S, {
      segX: 8, segY: 6, wrapCurvX: 1.0 / rNetMid, centered: true
    });

    const pennantGeo = makeBeveledExtrude([
      [-0.075 * S, 0],
      [0.075 * S, 0],
      [0, -0.17 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });

    for (let b = 0; b < legCount; b++) {
      const a0 = legAngles[b];
      const a1 = legAngles[(b + 1) % legCount];
      const aMid = b === 5 ? 0 : (a0 + a1) * 0.5;

      // Mid-span marquee light + festive circus pennants on all 6 upper spans
      const mSock = makeMesh(`marquee_socket_mid_${b + 1}`, bulbSocketGeo, matBrass);
      mSock.position.set(Math.sin(aMid) * (L.rNetTop + 0.025 * S), L.netTopY - 0.03 * S, Math.cos(aMid) * (L.rNetTop + 0.025 * S));
      animGroup.add(mSock);

      const mBulb = makeMesh(`marquee_bulb_mid_${b + 1}`, bulbGeo, matBulb, false);
      mBulb.position.set(Math.sin(aMid) * (L.rNetTop + 0.025 * S), L.netTopY + 0.022 * S, Math.cos(aMid) * (L.rNetTop + 0.025 * S));
      animGroup.add(mBulb);

      for (const frac of [-0.24, 0.24]) {
        const pa = aMid + frac * (Math.PI / 3);
        const flag = makeMesh(`circus_pennant_${b + 1}_${frac < 0 ? 'a' : 'b'}`, pennantGeo, frac < 0 ? matPrimary : matCream);
        flag.position.set(Math.sin(pa) * (L.rNetTop + 0.012 * S), L.netTopY - 0.015 * S, Math.cos(pa) * (L.rNetTop + 0.012 * S));
        flag.rotation.y = pa;
        flag.rotation.x = 0.06 + (rand() - 0.5) * 0.06;
        animGroup.add(flag);
      }

      if (b === 5) continue; // Keep +Z front bay open for entry archway

      const netMesh = makeMesh(`safety_net_panel_${b + 1}`, netSheetGeo, matNetPanel, false);
      netMesh.receiveShadow = false;
      netMesh.position.set(Math.sin(aMid) * rNetMid, L.frameY + L.netH * 0.50, Math.cos(aMid) * rNetMid);
      netMesh.rotation.y = aMid;
      if (b === 0) markNamedPart(netMesh);
      animGroup.add(netMesh);
    }
    netSheetGeo.dispose();
    pennantGeo.dispose();

    // Rolled-Back Circus Entry Curtain Flaps at +Z Doorway Poles (Poles 0 and 5)
    for (const [cIdx, pIdx] of [[1, 0], [2, 5]]) {
      const a = legAngles[pIdx];
      const inwardSign = pIdx === 0 ? -1 : 1;
      const ca = a + inwardSign * 0.06;
      const sx = Math.sin(ca);
      const sz = Math.cos(ca);
      const rollPts = [
        [sx * (L.rRing * 0.96), L.frameY + 0.08 * S, sz * (L.rRing * 0.96)],
        [sx * (L.rRing * 0.94), L.frameY + L.netH * 0.48, sz * (L.rRing * 0.94)],
        [sx * (L.rNetTop * 0.98), L.netTopY - 0.04 * S, sz * (L.rNetTop * 0.98)]
      ];
      const rollGeo = makeTaperedTube(rollPts, [0.052 * S, 0.042 * S, 0.048 * S], 14, 10, { profile: 'round' });
      const rollMesh = makeMesh(`entry_curtain_roll_${cIdx}`, rollGeo, matPrimary);
      animGroup.add(rollMesh);
      rollGeo.dispose();

      const tieRing = makeMesh(`entry_curtain_tie_${cIdx}`, new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 12), matBrass);
      tieRing.rotation.x = Math.PI * 0.5;
      tieRing.position.set(sx * (L.rRing * 0.94), L.frameY + L.netH * 0.48, sz * (L.rRing * 0.94));
      animGroup.add(tieRing);
    }

    // Asymmetric Hero Accent: Brass Circus Ringmaster Bell mounted on right-front pole (-X, +Z)
    const bellAng = legAngles[5];
    const bx = Math.sin(bellAng) * (L.rRing * 1.04);
    const bz = Math.cos(bellAng) * (L.rRing * 1.04);
    const bellY = L.frameY + 0.62 * S;
    makeStrutBetween('ringmaster_bell_arm', [Math.sin(bellAng) * L.rRing, bellY, Math.cos(bellAng) * L.rRing], [bx * 1.08, bellY, bz * 1.08], 0.012 * S, matBrass, {
      embedA: 0.015 * S, embedB: 0.01 * S, radialSeg: 8, parent: animGroup
    });
    const bellGeo = makeLatheProfile([
      [0, -0.09 * S],
      [0.062 * S, -0.088 * S],
      [0.046 * S, -0.045 * S],
      [0.032 * S, -0.01 * S],
      [0, 0.008 * S]
    ], 14);
    const bellMesh = markNamedPart(makeMesh('ringmaster_bell', bellGeo, matBrass));
    bellMesh.position.set(bx * 1.08, bellY, bz * 1.08);
    animGroup.add(bellMesh);
    bellGeo.dispose();
  } else {
    // Open Acro Mode: Compact Marquee Rim Lamps at the 6 Frame T-Collars so nightMode stays vibrant
    for (let i = 0; i < legCount; i++) {
      const a = legAngles[i];
      const rx = Math.sin(a) * (L.padOuterR + 0.012 * S);
      const rz = Math.cos(a) * (L.padOuterR + 0.012 * S);
      const rSock = makeMesh(`rim_marquee_socket_${i + 1}`, bulbSocketGeo, matBrass);
      rSock.position.set(rx, L.frameY + L.rTube * 0.4, rz);
      animGroup.add(rSock);

      const rBulb = makeMesh(`rim_marquee_bulb_${i + 1}`, bulbGeo, matBulb, false);
      rBulb.position.set(rx, L.frameY + L.rTube * 0.4 + 0.048 * S, rz);
      animGroup.add(rBulb);
    }
  }
  bulbGeo.dispose();
  bulbSocketGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', bounceOffset, [0, 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.matY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.02 * S, ladderBotZ + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(frameRing, {
    name: 'col_trampoline_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasSafetyNet) {
    addAutoCollider(animGroup, {
      name: 'col_trampoline_enclosure',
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