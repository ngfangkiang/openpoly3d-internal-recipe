// Asset: monkey_bar_overhead | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Overhead calisthenics monkey bar rig with splayed A-frame ladders, knurled rungs, optional gymnastic rings, and LED signage.
export const meta = {
  id: 'monkey_bar_overhead',
  name: 'Overhead Monkey Bar Rig',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'overhead_traversal', 'calisthenics_rig', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'monkey_bar', 'calisthenics', 'parkour', 'playground', 'overhead', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level entry zone in front of the rubber landing mat',
    top_stack: 'Top center of the overhead truss frame for hanging signage or spot lamps',
    slot_1: 'Left overhead ladder start grip zone',
    slot_2: 'Right overhead ladder finish grip zone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'park_cobalt', 'ninja_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.20,
      step: 0.20
    },
    rungCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 10,
      step: 1
    },
    hasGymRings: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Calisthenics Rig',
      values: { colorway: 'pro_obsidian', accentColor: '', spanWidth: 2.40, rungCount: 7, hasGymRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Bar',
      values: { colorway: 'park_cobalt', accentColor: '', spanWidth: 1.80, rungCount: 5, hasGymRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ninja Course',
      values: { colorway: 'ninja_crimson', accentColor: '', spanWidth: 3.20, rungCount: 10, hasGymRings: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Gym LED Rig',
      values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', spanWidth: 2.60, rungCount: 8, hasGymRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pure Overhead Ladder',
      values: { colorway: 'park_cobalt', accentColor: '#FF9E2C', spanWidth: 2.80, rungCount: 9, hasGymRings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pullup_dip_station',
    'plyometric_jump_box',
    'gym_chalk_stand',
    'outdoor_parallel_bars'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'park_cobalt', 'ninja_crimson'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.80, 3.20, 2.40);
  const rungCount = clampInt(options.rungCount, 5, 10, 7);
  const hasGymRings = options.hasGymRings !== undefined ? Boolean(options.hasGymRings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, rungCount, hasGymRings, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_obsidian:  { frame: '#2B303A', accent: '#FF6B2B', rubber: '#383E48', steel: '#BCC6D2', wood: '#C4945A', strap: '#23272F', glow: '#00E5FF' },
    park_cobalt:   { frame: '#265BB8', accent: '#F2B83B', rubber: '#3F4A56', steel: '#C4CED9', wood: '#B8864D', strap: '#2E3440', glow: '#FF9E2C' },
    ninja_crimson: { frame: '#A82A38', accent: '#E6B84C', rubber: '#2E333B', steel: '#B5C0CC', wood: '#C99A60', strap: '#22262E', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    spanW: spanWidth * S,
    rigH: 2.35 * S,
    matH: 0.045 * S,
    matW: (spanWidth + 0.72) * S,
    matD: 1.44 * S,
    footX: (spanWidth * 0.5 + 0.16) * S,
    topX: (spanWidth * 0.5) * S,
    footZ: 0.54 * S,
    topZ: 0.41 * S,
    railY: 2.32 * S,
    railH: 0.088 * S,
    railThick: 0.068 * S,
    railOverhang: 0.14 * S,
    plateW: 0.22 * S,
    plateH: 0.022 * S,
    plateD: 0.22 * S,
    rPost: 0.042 * S,
    rLadder: 0.021 * S,
    rRung: 0.019 * S,
    rGrip: 0.024 * S,
    rBrace: 0.022 * S,
    rBolt: 0.011 * S,
    rRingMajor: 0.112 * S,
    rRingTube: 0.018 * S,
    strapDrop: 0.62 * S,
    rungCount,
    hasGymRings
  });

  const smooth = roleProfile.smoothness || 2.55;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matFrame = makeMat('mat_rig_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72,
    microKind: 'metal', weathering: weather
  });
  const matAccent = makeMat('mat_rig_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.55,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_rig_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', weathering: weather
  });
  const matSteel = makeMat('mat_rig_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matGrip = makeMat('mat_rig_grip', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matWoodRing = makeMat('mat_rig_wood_ring', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02,
    microKind: 'wood'
  });
  const matStrap = makeMat('mat_rig_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_rig_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rig_frame) matByName.mat_rig_frame.color.set(p.frame);
    if (matByName.mat_rig_accent) matByName.mat_rig_accent.color.set(aHex);
    if (matByName.mat_rig_rubber) matByName.mat_rig_rubber.color.set(p.rubber);
    if (matByName.mat_rig_steel) matByName.mat_rig_steel.color.set(p.steel);
    if (matByName.mat_rig_wood_ring) matByName.mat_rig_wood_ring.color.set(p.wood);
    if (matByName.mat_rig_strap) matByName.mat_rig_strap.color.set(p.strap);
    if (matByName.mat_rig_led) {
      matByName.mat_rig_led.color.set(gHex);
      setDayEmissive(matByName.mat_rig_led, gHex, 0.16);
      setNightEmissive(matByName.mat_rig_led, gHex, 1.45);
    }
  });

  // 1. Shock-absorbing rubber floor mat + bolted base anchor plates
  const floorMatGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.020 * S, 2, smooth);
  const floorMatMesh = markNamedPart(makeMesh('rig_safety_mat', floorMatGeo, matRubber));
  floorMatMesh.position.set(0, L.matH * 0.5, 0);
  animGroup.add(floorMatMesh);
  floorMatGeo.dispose();

  const laneStripGeo = makeRoundedBox(L.spanW - 0.12 * S, 0.006 * S, 0.055 * S, 0.002 * S, 1, 2.8);
  for (const sz of [-1, 1]) {
    const laneStrip = makeMesh(`rig_mat_lane_${sz > 0 ? 'f' : 'b'}`, laneStripGeo, matAccent);
    laneStrip.position.set(0, L.matH + 0.003 * S, sz * (L.topZ + 0.04 * S));
    animGroup.add(laneStrip);
  }
  laneStripGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, 2.8));
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.064 * S, 0.028 * S],
    [0.052 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 12);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);

  // 2. Splayed A-Frame uprights, base plates, bolts, and side stabilizer bars
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const px0 = sx * L.footX;
      const pz0 = sz * L.footZ;
      const px1 = sx * L.topX;
      const pz1 = sz * L.topZ;

      const plate = makeMesh(`rig_base_plate_${sideTag}_${fbTag}`, plateGeo, matSteel);
      plate.position.set(px0, L.matH + L.plateH * 0.5 - 0.003 * S, pz0);
      animGroup.add(plate);

      const collar = makeMesh(`rig_post_collar_${sideTag}_${fbTag}`, collarGeo, matAccent);
      collar.position.set(px0, L.matH + L.plateH - 0.004 * S, pz0);
      animGroup.add(collar);

      for (const bx of [-1, 1]) {
        for (const bz of [-1, 1]) {
          const bolt = makeMesh(`rig_anchor_bolt_${sideTag}_${fbTag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'c' : 'd'}`, boltGeo, matFrame);
          bolt.position.set(px0 + bx * 0.078 * S, L.matH + L.plateH + 0.005 * S, pz0 + bz * 0.078 * S);
          animGroup.add(bolt);
        }
      }

      const post = markNamedPart(makeStrutBetween(
        `rig_upright_${sideTag}_${fbTag}`,
        [px0, L.matH + L.plateH * 0.5, pz0],
        [px1, L.railY, pz1],
        L.rPost,
        matFrame,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 12 }
      ));
      post.castShadow = true;

      // Upper diagonal knee brace connecting upright to overhead rail
      const tBrace = 0.78;
      const bStartX = px0 + (px1 - px0) * tBrace;
      const bStartY = L.matH + (L.railY - L.matH) * tBrace;
      const bStartZ = pz0 + (pz1 - pz0) * tBrace;
      const bEndX = px1 - sx * 0.36 * S;
      makeStrutBetween(
        `rig_knee_brace_${sideTag}_${fbTag}`,
        [bStartX, bStartY, bStartZ],
        [bEndX, L.railY, pz1],
        L.rBrace,
        matFrame,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
      );
    }

    // Lower stabilizer bar joining front and rear base plates
    makeStrutBetween(
      `rig_base_tie_${sideTag}`,
      [sx * L.footX, L.matH + L.plateH + 0.026 * S, -L.footZ],
      [sx * L.footX, L.matH + L.plateH + 0.026 * S, L.footZ],
      0.024 * S,
      matFrame,
      { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
    );

    // 3. End climbing ladder rungs (4 steps on each side)
    const ladderFracs = [0.18, 0.37, 0.56, 0.75];
    for (let li = 0; li < ladderFracs.length; li++) {
      const t = ladderFracs[li];
      const ly = L.matH + (L.railY - L.matH) * t;
      const lx = sx * (L.footX + (L.topX - L.footX) * t);
      const lz = L.footZ + (L.topZ - L.footZ) * t;
      makeStrutBetween(
        `rig_ladder_rung_${sideTag}_${li + 1}`,
        [lx, ly, -lz],
        [lx, ly, lz],
        L.rLadder,
        matSteel,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
      );
      makeStrutBetween(
        `rig_ladder_grip_${sideTag}_${li + 1}`,
        [lx, ly, -lz * 0.56],
        [lx, ly, lz * 0.56],
        L.rLadder + 0.005 * S,
        matGrip,
        { parent: animGroup, embed: 0.0, radialSeg: 10 }
      );
    }
  }
  plateGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  // 4. Overhead longitudinal rails + high-visibility end caps + gusset plates
  const railLen = L.spanW + L.railOverhang * 2;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railThick, 0.014 * S, 2, smooth));
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railH + 0.012 * S, L.railThick + 0.012 * S, 0.010 * S, 2, 2.6));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0, -0.22 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));

  for (const sz of [-1, 1]) {
    const fbTag = sz > 0 ? 'f' : 'b';
    const rail = markNamedPart(makeMesh(`rig_overhead_rail_${fbTag}`, railGeo, matFrame));
    rail.position.set(0, L.railY, sz * L.topZ);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`rig_rail_cap_${fbTag}_${sx > 0 ? 'r' : 'l'}`, endCapGeo, matAccent);
      cap.position.set(sx * (railLen * 0.5 + 0.012 * S), L.railY, sz * L.topZ);
      animGroup.add(cap);

      const gusset = makeMesh(`rig_gusset_${fbTag}_${sx > 0 ? 'r' : 'l'}`, gussetGeo, matAccent);
      gusset.position.set(sx * L.topX, L.railY - L.railH * 0.42, sz * L.topZ);
      if (sx > 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }
  }
  railGeo.dispose(); endCapGeo.dispose(); gussetGeo.dispose();

  // 5. Overhead monkey bar rungs (parametric rungCount)
  const usableSpan = L.spanW - 0.34 * S;
  const flangeGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.016 * S, 10);
  flangeGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < L.rungCount; i++) {
    const u = L.rungCount === 1 ? 0.5 : i / (L.rungCount - 1);
    const rx = -usableSpan * 0.5 + u * usableSpan;
    const rung = makeStrutBetween(
      `rig_monkey_rung_${i + 1}`,
      [rx, L.railY, -L.topZ],
      [rx, L.railY, L.topZ],
      L.rRung,
      matSteel,
      { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
    );
    if (i === 0 || i === L.rungCount - 1) markNamedPart(rung);

    makeStrutBetween(
      `rig_monkey_grip_${i + 1}`,
      [rx, L.railY, -L.topZ * 0.62],
      [rx, L.railY, L.topZ * 0.62],
      L.rGrip,
      matGrip,
      { parent: animGroup, embed: 0.0, radialSeg: 10 }
    );

    for (const sz of [-1, 1]) {
      const fl = makeMesh(`rig_rung_flange_${i + 1}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matAccent);
      fl.position.set(rx, L.railY, sz * (L.topZ - L.railThick * 0.5 - 0.006 * S));
      animGroup.add(fl);
    }
  }
  flangeGeo.dispose();

  // 6. Front (+Z) & Rear (-Z) overhead header signage + localized LED strips
  const headerW = Math.min(L.spanW * 0.58, 1.48 * S);
  const headerH = 0.20 * S;
  const headerD = 0.056 * S;
  const headerY = L.railY + L.railH * 0.5 + 0.08 * S + headerH * 0.5;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, headerD, 0.012 * S, 2, smooth));
  const ledStripGeo = makeRoundedBox(headerW * 0.86, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6);

  const matFrontDecal = makeCanvasDecal('mat_rig_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF6B2B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF6B2B';
    for (let sx = 18; sx < 72; sx += 16) {
      ctx2d.fillRect(sx, 20, 8, h - 40);
      ctx2d.fillRect(w - sx - 8, 20, 8, h - 40);
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX MONKEY RIG', w * 0.5, h * 0.44, w - 180);
    ctx2d.fillStyle = '#BCC6D2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OVERHEAD GRIP COURSE · PRO', w * 0.5, h * 0.76, w - 180);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.15 });

  const matRearDecal = makeCanvasDecal('mat_rig_rear_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#BCC6D2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.42, w - 60);
    ctx2d.fillStyle = '#C4CED9';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSPECT STRAPS & GRIPS BEFORE USE', w * 0.5, h * 0.74, w - 60);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.12 });

  for (const sz of [-1, 1]) {
    const fbTag = sz > 0 ? 'f' : 'b';
    const hz = sz * L.topZ;
    const headerMesh = markNamedPart(makeMesh(`rig_header_${fbTag}`, headerGeo, matFrame));
    headerMesh.position.set(0, headerY, hz);
    animGroup.add(headerMesh);

    for (const rx of [-headerW * 0.36, headerW * 0.36]) {
      makeStrutBetween(
        `rig_header_riser_${fbTag}_${rx > 0 ? 'r' : 'l'}`,
        [rx, L.railY + L.railH * 0.35, hz],
        [rx, headerY - headerH * 0.35, hz],
        0.018 * S,
        matSteel,
        { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
      );
    }

    const ledBar = makeMesh(`rig_led_strip_${fbTag}`, ledStripGeo, matGlow, false);
    ledBar.position.set(0, headerY - headerH * 0.5 - 0.008 * S, hz);
    animGroup.add(ledBar);

    mountSurfaceDecal(
      `rig_sign_decal_${fbTag}`,
      headerMesh,
      sz > 0 ? matFrontDecal : matRearDecal,
      [headerW * 0.90, headerH * 0.80],
      { face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.0045 * S, parent: animGroup }
    );
  }
  headerGeo.dispose(); ledStripGeo.dispose();

  // Asymmetric hero accent: side chalk & bottle caddy mounted on right-front upright
  const tCaddy = 0.46;
  const caddyX = L.footX + (L.topX - L.footX) * tCaddy;
  const caddyY = L.matH + (L.railY - L.matH) * tCaddy;
  const caddyZ = L.footZ + (L.topZ - L.footZ) * tCaddy;
  makeStrutBetween(
    'rig_caddy_arm',
    [caddyX, caddyY, caddyZ],
    [caddyX + 0.14 * S, caddyY, caddyZ + 0.04 * S],
    0.016 * S,
    matSteel,
    { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
  );
  const caddyBoxGeo = makeRecessedPanel(0.18 * S, 0.12 * S, 0.18 * S, 0.018 * S, 0.095 * S, 0.008 * S, { upAxis: '+y' });
  const caddyBox = markNamedPart(makeMesh('rig_chalk_caddy', caddyBoxGeo, matFrame));
  caddyBox.position.set(caddyX + 0.21 * S, caddyY, caddyZ + 0.04 * S);
  animGroup.add(caddyBox);
  caddyBoxGeo.dispose();

  const chalkBlockGeo = makeRoundedBox(0.085 * S, 0.070 * S, 0.085 * S, 0.014 * S, 2, 2.2);
  const chalkMat = makeMat('mat_rig_chalk', 'stone_mineral', { color: '#F0F4F8', roughness: 0.92, metalness: 0.0 });
  const chalkBlock = makeMesh('rig_chalk_block', chalkBlockGeo, chalkMat);
  chalkBlock.position.set(caddyX + 0.21 * S, caddyY + 0.018 * S, caddyZ + 0.04 * S);
  chalkBlock.rotation.y = 0.35;
  animGroup.add(chalkBlock);
  chalkBlockGeo.dispose();

  // 7. Optional suspended gymnastic rings (zeroed pivots for runtime swing)
  if (L.hasGymRings) {
    const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.6));
    const strapGeo = makeRoundedBox(0.028 * S, L.strapDrop, 0.008 * S, 0.002 * S, 1, 2.6);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(L.rRingMajor, L.rRingTube, 10, 24);

    for (const sx of [-1, 1]) {
      const rTag = sx > 0 ? 'r' : 'l';
      const ringX = sx * 0.28 * S;
      const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${rTag}_pivot`, animGroup, [ringX, L.railY, 0], {
        role: 'gym_ring_pendulum',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-20, 20] }
      }));
      const ringOff = makeOffsetGroup(ringPivot, `ring_${rTag}_offset`, { rot: [0, 0, 0] });

      const shackle = makeMesh(`rig_ring_shackle_${rTag}`, shackleGeo, matSteel);
      shackle.position.set(0, 0, 0);
      const strap = makeMesh(`rig_ring_strap_${rTag}`, strapGeo, matStrap);
      strap.position.set(0, -L.strapDrop * 0.5, 0);
      const buckle = makeMesh(`rig_ring_buckle_${rTag}`, buckleGeo, matAccent);
      buckle.position.set(0, -L.strapDrop * 0.68, 0);
      const woodRing = markNamedPart(makeMesh(`rig_gym_ring_${rTag}`, ringGeo, matWoodRing));
      woodRing.position.set(0, -L.strapDrop - L.rRingMajor + 0.018 * S, 0);
      woodRing.rotation.y = Math.PI * 0.5;

      ringOff.add(shackle, strap, buckle, woodRing);
    }
    shackleGeo.dispose(); strapGeo.dispose(); buckleGeo.dispose(); ringGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders (keeping under-bar traversal tunnel open)
  addSocket('front_entry', animGroup, [0, 0, L.matD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, headerY + headerH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-usableSpan * 0.5, L.railY - 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [usableSpan * 0.5, L.railY - 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_floor_mat',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.matH * 0.5, 0],
    halfExtents: [L.matW * 0.5, L.matH * 0.5, L.matD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_frame_left',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.footX + L.topX) * 0.5, (L.matH + L.railY) * 0.5, 0],
    halfExtents: [0.16 * S, (L.railY - L.matH) * 0.5, L.footZ + 0.08 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_frame_right',
    type: 'box',
    parentNode: animGroup,
    center: [(L.footX + L.topX) * 0.5, (L.matH + L.railY) * 0.5, 0],
    halfExtents: [0.16 * S, (L.railY - L.matH) * 0.5, L.footZ + 0.08 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_overhead_ladder',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.railY + 0.08 * S, 0],
    halfExtents: [railLen * 0.5, 0.22 * S, L.topZ + 0.06 * S],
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