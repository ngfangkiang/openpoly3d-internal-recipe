// Asset: circus_safety_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Tensioned circus trapeze safety net with canted uprights, guy-rope stakes, woven catenary net bed, crash pads, and marquee bunting.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'circus_safety_net',
  name: 'Circus Safety Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_landing_zone', 'circus_prop', 'customizable_colorway'],
  sceneTags: ['circus', 'carnival', 'safety_net', 'trapeze', 'acrobat', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the woven safety net landing bed for acrobats, props, or impact VFX',
    front_entry: 'Front ground approach point in front of the safety net',
    slot_1: 'Front-left corner upright top mount for banners or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_bigtop',
      options: ['classic_bigtop', 'royal_starlight', 'vintage_carnival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasPennantsAndLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrashPads: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Big-Top Safety Net',
      values: { colorway: 'classic_bigtop', accentColor: '', netSpan: 3.2, hasPennantsAndLamps: true, hasCrashPads: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: { colorway: 'vintage_carnival', accentColor: '', netSpan: 2.4, hasPennantsAndLamps: false, hasCrashPads: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Starlight Trapeze Net',
      values: { colorway: 'royal_starlight', accentColor: '', netSpan: 4.2, hasPennantsAndLamps: true, hasCrashPads: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Evening Showtime Net',
      values: { colorway: 'royal_starlight', accentColor: '#FF9E2C', netSpan: 3.4, hasPennantsAndLamps: true, hasCrashPads: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Vintage Rigging Net',
      values: { colorway: 'vintage_carnival', accentColor: '#00E5FF', netSpan: 3.6, hasPennantsAndLamps: true, hasCrashPads: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'circus_trapeze_rig',
    'circus_striped_cannon',
    'carnival_ticket_booth',
    'circus_spotlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_bigtop', 'royal_starlight', 'vintage_carnival'], 'classic_bigtop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 2.4, 4.2, 3.2);
  const hasPennantsAndLamps = options.hasPennantsAndLamps !== undefined ? Boolean(options.hasPennantsAndLamps) : true;
  const hasCrashPads = options.hasCrashPads !== undefined ? Boolean(options.hasCrashPads) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasPennantsAndLamps, hasCrashPads, nightMode, scale: scaleVal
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
    classic_bigtop:   { primary: '#C93B4B', cream: '#FFF4DF', rope: '#E5D5B5', wood: '#7D4B28', iron: '#3A414A', brass: '#D4A24C', bulb: '#FF9E2C' },
    royal_starlight:  { primary: '#2F6FD6', cream: '#F4F7FC', rope: '#DDD3BE', wood: '#5A3B26', iron: '#323A46', brass: '#E2B44F', bulb: '#FFCA45' },
    vintage_carnival: { primary: '#2D8A7B', cream: '#F9EBD0', rope: '#D9C6A3', wood: '#6E4726', iron: '#43484F', brass: '#C99642', bulb: '#FF8A4C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_bigtop;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const netW = netSpan * S;
  const netD = netSpan * 0.72 * S;
  const halfW = netW * 0.5;
  const halfD = netD * 0.5;
  const poleH = 1.42 * S;
  const netH = 0.94 * S;
  const netSag = 0.16 * S;
  const outwardLean = 0.16 * S;
  const stakeOutX = 0.72 * S;
  const stakeOutZ = 0.58 * S;
  const footH = 0.048 * S;
  const rPole = 0.046 * S;
  const rRope = 0.011 * S;
  const rBorder = 0.026 * S;
  const rTarget = 0.34 * S;
  const rBulb = 0.068 * S;
  const rStake = 0.028 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.55, 2.3);

  const L = strictLayout({
    S, netW, netD, halfW, halfD, poleH, netH, netSag,
    outwardLean, stakeOutX, stakeOutZ, footH,
    rPole, rRope, rBorder, rTarget, rBulb, rStake, smoothness,
    hasPennantsAndLamps, hasCrashPads
  });

  const matPrimary = makeMat('mat_circus_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matCream = makeMat('mat_circus_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matRope = makeMat('mat_net_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', weathering: 'subtle'
  });
  const matWood = makeMat('mat_circus_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rigging_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_circus_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_bigtop;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_circus_primary) matByName.mat_circus_primary.color.set(p.primary);
    if (matByName.mat_circus_cream) matByName.mat_circus_cream.color.set(p.cream);
    if (matByName.mat_net_rope) matByName.mat_net_rope.color.set(p.rope);
    if (matByName.mat_circus_wood) matByName.mat_circus_wood.color.set(p.wood);
    if (matByName.mat_rigging_iron) matByName.mat_rigging_iron.color.set(p.iron);
    if (matByName.mat_circus_brass) matByName.mat_circus_brass.color.set(p.brass);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.45);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, L.footH * 0.45],
    [0.105 * S, L.footH * 0.72],
    [0.082 * S, L.footH],
    [0, L.footH]
  ], lodSeg(12, 8)));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [L.rPole * 1.45, -0.042 * S],
    [L.rPole * 1.62, -0.018 * S],
    [L.rPole * 1.62, 0.018 * S],
    [L.rPole * 1.45, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(12, 8)));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPole * 1.45, 0],
    [L.rPole * 1.15, 0.045 * S],
    [L.rPole * 1.55, 0.095 * S],
    [L.rPole * 0.78, 0.165 * S],
    [0, 0.21 * S]
  ], lodSeg(12, 8)));

  const stakePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.082 * S, 0.022 * S],
    [0.052 * S, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(10, 6)));

  const stakeCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rStake * 1.45, 0],
    [L.rStake * 1.55, 0.028 * S],
    [L.rStake * 1.15, 0.052 * S],
    [0, 0.058 * S]
  ], lodSeg(10, 6)));

  const turnbuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.085 * S],
    [0.022 * S, -0.085 * S],
    [0.032 * S, -0.055 * S],
    [0.032 * S, 0.055 * S],
    [0.022 * S, 0.085 * S],
    [0, 0.085 * S]
  ], lodSeg(10, 6)));

  const boltGeo = new THREE.SphereGeometry(0.013 * S, 6, 5);
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 7, 12);

  const cornerTops = [];
  const cornerNetAnchors = [];
  const corners = [
    { key: 'fl', sx: 1, sz: 1 },
    { key: 'fr', sx: -1, sz: 1 },
    { key: 'bl', sx: 1, sz: -1 },
    { key: 'br', sx: -1, sz: -1 }
  ];

  const netCornerInX = L.halfW - 0.14 * S;
  const netCornerInZ = L.halfD - 0.14 * S;

  for (const c of corners) {
    const baseX = c.sx * L.halfW;
    const baseZ = c.sz * L.halfD;
    const topX = baseX + c.sx * L.outwardLean;
    const topZ = baseZ + c.sz * L.outwardLean;
    const netT = (L.netH - L.footH * 0.5) / (L.poleH - L.footH * 0.5);
    const poleNetX = baseX + (topX - baseX) * netT;
    const poleNetZ = baseZ + (topZ - baseZ) * netT;
    cornerTops.push({ ...c, x: topX, y: L.poleH, z: topZ });
    cornerNetAnchors.push({ ...c, x: c.sx * netCornerInX, y: L.netH, z: c.sz * netCornerInZ });

    const foot = markNamedPart(makeMesh(`pole_foot_${c.key}`, footGeo, matIron));
    foot.position.set(baseX, 0, baseZ);
    animGroup.add(foot);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) / 2 + Math.PI / 4;
      const bolt = makeMesh(`foot_bolt_${c.key}_${bi}`, boltGeo, matBrass);
      bolt.position.set(baseX + Math.cos(ang) * 0.112 * S, L.footH * 0.48, baseZ + Math.sin(ang) * 0.112 * S);
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `corner_pole_${c.key}`,
      [baseX, L.footH * 0.55, baseZ],
      [topX, L.poleH, topZ],
      [L.rPole * 1.12, L.rPole * 0.88],
      matWood,
      { embed: 0.018 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
    );

    const netCollar = makeMesh(`pole_net_collar_${c.key}`, collarGeo, matBrass);
    netCollar.position.set(poleNetX, L.netH, poleNetZ);
    animGroup.add(netCollar);

    const topCollar = makeMesh(`pole_top_collar_${c.key}`, collarGeo, matBrass);
    topCollar.position.set(topX, L.poleH - 0.06 * S, topZ);
    animGroup.add(topCollar);

    if (!L.hasPennantsAndLamps) {
      const finial = makeMesh(`pole_finial_${c.key}`, finialGeo, matBrass);
      finial.position.set(topX, L.poleH - 0.015 * S, topZ);
      animGroup.add(finial);
    }

    const stakeX = baseX + c.sx * L.stakeOutX;
    const stakeZ = baseZ + c.sz * L.stakeOutZ;
    const stakePlate = makeMesh(`stake_plate_${c.key}`, stakePlateGeo, matIron);
    stakePlate.position.set(stakeX, 0, stakeZ);
    animGroup.add(stakePlate);

    const stakeTopX = stakeX + c.sx * 0.06 * S;
    const stakeTopZ = stakeZ + c.sz * 0.05 * S;
    const stakeTopY = 0.24 * S;
    makeStrutBetween(
      `ground_stake_${c.key}`,
      [stakeX, 0.015 * S, stakeZ],
      [stakeTopX, stakeTopY, stakeTopZ],
      [L.rStake, L.rStake * 0.9],
      matIron,
      { embed: 0.015 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );

    const stakeCap = makeMesh(`stake_cap_${c.key}`, stakeCapGeo, matBrass);
    stakeCap.position.set(stakeTopX, stakeTopY - 0.01 * S, stakeTopZ);
    animGroup.add(stakeCap);

    const guyTop = [topX, L.poleH - 0.06 * S, topZ];
    const guyBot = [stakeTopX - c.sx * 0.015 * S, stakeTopY - 0.03 * S, stakeTopZ - c.sz * 0.015 * S];
    makeStrutBetween(
      `guy_rope_${c.key}`,
      guyTop,
      guyBot,
      [L.rRope * 1.15, L.rRope * 1.15],
      matRope,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const tbPos = [
      guyTop[0] * 0.35 + guyBot[0] * 0.65,
      guyTop[1] * 0.35 + guyBot[1] * 0.65,
      guyTop[2] * 0.35 + guyBot[2] * 0.65
    ];
    const tb = makeMesh(`guy_turnbuckle_${c.key}`, turnbuckleGeo, matBrass);
    tb.position.set(tbPos[0], tbPos[1], tbPos[2]);
    tb.lookAt(guyTop[0], guyTop[1], guyTop[2]);
    tb.rotateX(Math.PI * 0.5);
    animGroup.add(tb);

    makeStrutBetween(
      `corner_tension_spring_${c.key}`,
      [poleNetX, L.netH, poleNetZ],
      [c.sx * netCornerInX, L.netH, c.sz * netCornerInZ],
      [0.022 * S, 0.022 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const shackle = makeMesh(`corner_shackle_${c.key}`, ringGeo, matIron);
    shackle.position.set(
      (poleNetX + c.sx * netCornerInX) * 0.5,
      L.netH,
      (poleNetZ + c.sz * netCornerInZ) * 0.5
    );
    shackle.rotation.y = Math.atan2(c.sx, c.sz);
    animGroup.add(shackle);
  }

  footGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  stakePlateGeo.dispose();
  stakeCapGeo.dispose();
  turnbuckleGeo.dispose();
  boltGeo.dispose();
  ringGeo.dispose();

  const evalNetY = (x, z) => {
    const ux = clamp(x / netCornerInX, -1, 1, 0);
    const uz = clamp(z / netCornerInZ, -1, 1, 0);
    return L.netH - L.netSag * (1 - ux * ux) * (1 - uz * uz);
  };

  const borderPts = [];
  const edgeSegs = 6;
  const edgeDef = [
    [netCornerInX, netCornerInZ, -netCornerInX, netCornerInZ],
    [-netCornerInX, netCornerInZ, -netCornerInX, -netCornerInZ],
    [-netCornerInX, -netCornerInZ, netCornerInX, -netCornerInZ],
    [netCornerInX, -netCornerInZ, netCornerInX, netCornerInZ]
  ];
  for (const [x0, z0, x1, z1] of edgeDef) {
    for (let i = 0; i < edgeSegs; i++) {
      const t = i / edgeSegs;
      const px = x0 + (x1 - x0) * t;
      const pz = z0 + (z1 - z0) * t;
      const dip = Math.sin(t * Math.PI) * 0.035 * S;
      borderPts.push([px, L.netH - dip, pz]);
    }
  }
  const borderGeo = makeTaperedTube(borderPts, L.rBorder, lodSeg(40, 24), lodSeg(8, 6), { closed: true });
  const borderMesh = markNamedPart(makeMesh('net_perimeter_cable', borderGeo, matRope));
  animGroup.add(borderMesh);
  borderGeo.dispose();

  const apronSegW = (netCornerInX * 2 - 0.14 * S) / 6;
  const apronSegD = (netCornerInZ * 2 - 0.14 * S) / 4;
  const apronGeoX = makeRoundedBox(apronSegW * 0.94, 0.068 * S, 0.088 * S, 0.018 * S, 2, L.smoothness);
  const apronGeoZ = makeRoundedBox(0.088 * S, 0.068 * S, apronSegD * 0.94, 0.018 * S, 2, L.smoothness);

  for (const sz of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6;
      const ax = -netCornerInX + 0.07 * S + (i + 0.5) * apronSegW;
      const dip = Math.sin(t * Math.PI) * 0.035 * S;
      const pad = makeMesh(`apron_pad_${sz > 0 ? 'f' : 'b'}_${i}`, apronGeoX, i % 2 === 0 ? matPrimary : matCream);
      pad.position.set(ax, L.netH - dip, sz * netCornerInZ);
      animGroup.add(pad);
    }
  }
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const t = (i + 0.5) / 4;
      const az = -netCornerInZ + 0.07 * S + (i + 0.5) * apronSegD;
      const dip = Math.sin(t * Math.PI) * 0.035 * S;
      const pad = makeMesh(`apron_pad_${sx > 0 ? 'l' : 'r'}_${i}`, apronGeoZ, i % 2 === 0 ? matCream : matPrimary);
      pad.position.set(sx * netCornerInX, L.netH - dip, az);
      animGroup.add(pad);
    }
  }
  apronGeoX.dispose();
  apronGeoZ.dispose();

  const countX = Math.max(7, Math.round(netSpan * 2.8));
  const countZ = Math.max(5, Math.round(netSpan * 2.0));
  const samples = 8;

  for (let iz = 1; iz <= countZ; iz++) {
    const fz = iz / (countZ + 1);
    const zPos = -netCornerInZ + fz * netCornerInZ * 2;
    const pts = [];
    for (let k = 0; k <= samples; k++) {
      const fx = k / samples;
      const xPos = -netCornerInX + fx * netCornerInX * 2;
      pts.push([xPos, evalNetY(xPos, zPos), zPos]);
    }
    const strandGeo = makeTaperedTube(pts, L.rRope, lodSeg(10, 6), 5);
    const strand = makeMesh(`net_strand_x_${iz}`, strandGeo, matRope);
    animGroup.add(strand);
    strandGeo.dispose();
  }

  for (let ix = 1; ix <= countX; ix++) {
    const fx = ix / (countX + 1);
    const xPos = -netCornerInX + fx * netCornerInX * 2;
    const pts = [];
    for (let k = 0; k <= samples; k++) {
      const fz = k / samples;
      const zPos = -netCornerInZ + fz * netCornerInZ * 2;
      pts.push([xPos, evalNetY(xPos, zPos) + 0.008 * S, zPos]);
    }
    const strandGeo = makeTaperedTube(pts, L.rRope, lodSeg(10, 6), 5);
    const strand = makeMesh(`net_strand_z_${ix}`, strandGeo, matRope);
    animGroup.add(strand);
    strandGeo.dispose();
  }

  const targetY = L.netH - L.netSag + 0.012 * S;
  const targetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [L.rTarget, -0.016 * S],
    [L.rTarget * 1.04, 0],
    [L.rTarget * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(20, 12)));
  const targetMesh = markNamedPart(makeMesh('net_center_target', targetGeo, matCream));
  targetMesh.position.set(0, targetY, 0);
  animGroup.add(targetMesh);
  targetGeo.dispose();

  const matTargetDecal = makeCanvasDecal('mat_circus_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = w * 0.075;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.03;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? rOuter * 0.52 : rOuter * 0.22;
      const sx = cx + Math.cos(a) * rr;
      const sy = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(sx, sy);
      else ctx2d.lineTo(sx, sy);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('net_target_star_decal', targetMesh, matTargetDecal, [L.rTarget * 1.72, L.rTarget * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (L.hasCrashPads) {
    const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.34 * S],
      [L.rPole * 1.95, -0.34 * S],
      [L.rPole * 2.18, -0.26 * S],
      [L.rPole * 2.18, 0.26 * S],
      [L.rPole * 1.95, 0.34 * S],
      [0, 0.34 * S]
    ], lodSeg(12, 8)));

    const strapGeo = new THREE.TorusGeometry(L.rPole * 2.22, 0.012 * S, 6, 14);
    for (const c of corners) {
      const baseX = c.sx * L.halfW;
      const baseZ = c.sz * L.halfD;
      const topX = baseX + c.sx * L.outwardLean;
      const topZ = baseZ + c.sz * L.outwardLean;
      const padT = 0.36;
      const padX = baseX + (topX - baseX) * padT;
      const padY = L.footH + (L.poleH - L.footH) * padT;
      const padZ = baseZ + (topZ - baseZ) * padT;

      const pad = markNamedPart(makeMesh(`pole_crash_pad_${c.key}`, bumperGeo, matPrimary));
      pad.position.set(padX, padY, padZ);
      pad.lookAt(topX, L.poleH, topZ);
      pad.rotateX(Math.PI * 0.5);
      animGroup.add(pad);

      for (const [si, sOff] of [[-0.19 * S], [0.19 * S]].map((v, idx) => [idx, v[0]])) {
        const strap = makeMesh(`pole_pad_strap_${c.key}_${si}`, strapGeo, matBrass);
        strap.position.set(0, sOff, 0);
        strap.rotation.x = Math.PI * 0.5;
        pad.add(strap);
      }
    }
    bumperGeo.dispose();
    strapGeo.dispose();

    const matW = L.netW * 0.42;
    const matH = 0.11 * S;
    const matD = L.netD * 0.52;
    const floorMatGeo = makeRoundedBox(matW, matH, matD, 0.032 * S, 2, L.smoothness);
    const stripeGeo = makeRoundedBox(matW * 0.24, matH + 0.008 * S, matD + 0.008 * S, 0.014 * S, 1, L.smoothness);

    for (const [mi, mx] of [[1, -matW * 0.54], [2, matW * 0.54]]) {
      const fm = markNamedPart(makeMesh(`floor_safety_mat_${mi}`, floorMatGeo, mi === 1 ? matPrimary : matCream));
      fm.position.set(mx, matH * 0.5, (mi === 1 ? 0.03 : -0.03) * S);
      fm.rotation.y = (rand() - 0.5) * 0.06;
      animGroup.add(fm);

      const st = makeMesh(`floor_mat_stripe_${mi}`, stripeGeo, mi === 1 ? matCream : matPrimary);
      fm.add(st);
    }
    floorMatGeo.dispose();
    stripeGeo.dispose();
  }

  if (L.hasPennantsAndLamps) {
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPole * 1.38, 0],
      [L.rPole * 1.48, 0.042 * S],
      [L.rPole * 1.12, 0.072 * S],
      [0, 0.072 * S]
    ], lodSeg(10, 8)));
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, lodSeg(12, 8), lodSeg(10, 6));

    for (const ct of cornerTops) {
      const lampBase = makeMesh(`corner_lamp_base_${ct.key}`, socketGeo, matBrass);
      lampBase.position.set(ct.x, ct.y - 0.015 * S, ct.z);
      animGroup.add(lampBase);

      const bulb = markNamedPart(makeMesh(`corner_lamp_bulb_${ct.key}`, bulbGeo, matBulb, false));
      bulb.position.set(ct.x, ct.y + 0.055 * S + L.rBulb * 0.72, ct.z);
      animGroup.add(bulb);
    }
    socketGeo.dispose();
    bulbGeo.dispose();

    const flagGeo = makeBeveledExtrude(
      [[-0.075 * S, 0], [0.075 * S, 0], [0, -0.18 * S]],
      0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );
    const buntSpans = [
      { tag: 'front', a: cornerTops[0], b: cornerTops[1] },
      { tag: 'back', a: cornerTops[2], b: cornerTops[3] }
    ];
    for (const sp of buntSpans) {
      const bPts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const bx = sp.a.x + (sp.b.x - sp.a.x) * t;
        const bz = sp.a.z + (sp.b.z - sp.a.z) * t;
        const by = L.poleH - 0.06 * S - Math.sin(t * Math.PI) * 0.16 * S;
        bPts.push([bx, by, bz]);
      }
      const buntRopeGeo = makeTaperedTube(bPts, 0.008 * S, lodSeg(12, 8), 5);
      const buntRope = makeMesh(`bunting_rope_${sp.tag}`, buntRopeGeo, matRope);
      animGroup.add(buntRope);
      buntRopeGeo.dispose();

      const flagCount = 7;
      for (let fi = 1; fi <= flagCount; fi++) {
        const t = fi / (flagCount + 1);
        const fx = sp.a.x + (sp.b.x - sp.a.x) * t;
        const fz = sp.a.z + (sp.b.z - sp.a.z) * t;
        const fy = L.poleH - 0.06 * S - Math.sin(t * Math.PI) * 0.16 * S;
        const flag = makeMesh(`bunting_flag_${sp.tag}_${fi}`, flagGeo, fi % 2 === 0 ? matCream : matPrimary);
        flag.position.set(fx, fy, fz);
        flag.rotation.x = (sp.tag === 'front' ? 0.08 : -0.08);
        animGroup.add(flag);
      }
    }
    flagGeo.dispose();

    const signW = 0.52 * S;
    const signH = 0.24 * S;
    const signD = 0.044 * S;
    const signX = -L.halfW + 0.34 * S;
    const signY = L.netH - 0.24 * S;
    const signZ = L.halfD + 0.18 * S;

    const signGeo = makeRecessedPanel(signW, signH, signD, 0.028 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' });
    const signMesh = markNamedPart(makeMesh('safety_signboard', signGeo, matWood));
    signMesh.position.set(signX, signY, signZ);
    animGroup.add(signMesh);
    signGeo.dispose();

    const frBaseX = -L.halfW;
    const frBaseZ = L.halfD;
    const frTopX = frBaseX - L.outwardLean;
    const frTopZ = frBaseZ + L.outwardLean;
    const sT = (signY - L.footH * 0.5) / (L.poleH - L.footH * 0.5);
    const postMountX = frBaseX + (frTopX - frBaseX) * sT;
    const postMountZ = frBaseZ + (frTopZ - frBaseZ) * sT;
    makeStrutBetween(
      'sign_bracket_top',
      [postMountX, signY + 0.06 * S, postMountZ],
      [signX - signW * 0.42, signY + 0.06 * S, signZ - signD * 0.3],
      [0.014 * S, 0.014 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'sign_bracket_bot',
      [postMountX, signY - 0.06 * S, postMountZ],
      [signX - signW * 0.42, signY - 0.06 * S, signZ - signD * 0.3],
      [0.014 * S, 0.014 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const matSignDecal = makeCanvasDecal('mat_safety_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF4DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SAFETY NET', w * 0.5, h * 0.42, w - 36);
      ctx2d.fillStyle = '#7D4B28';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('TRAPEZE LANDING', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04 });

    mountSurfaceDecal('safety_sign_front_decal', signMesh, matSignDecal, [signW * 0.84, signH * 0.78], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.netH - L.netSag + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('front_entry', animGroup, [0, 0, L.halfD + 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [cornerTops[0].x, L.poleH + 0.16 * S, cornerTops[0].z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_net_bed',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.netH - L.netSag * 0.35, 0],
    halfExtents: [L.halfW + 0.06 * S, 0.14 * S, L.halfD + 0.06 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rig_footprint',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.poleH * 0.5, 0],
    halfExtents: [L.halfW + L.stakeOutX * 0.65, L.poleH * 0.5, L.halfD + L.stakeOutZ * 0.65],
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