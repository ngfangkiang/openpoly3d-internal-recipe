// Asset: dumbbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dumbbell_rack',
  name: 'Commercial Dumbbell Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_storage', 'weight_rack', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'rack', 'weights', 'equipment', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top header rail center for placing a gym towel, chalk bowl, or water bottle',
    shelf_slot_1: 'Upper-left dumbbell cradle slot',
    shelf_slot_2: 'Upper-right dumbbell cradle slot',
    shelf_slot_3: 'Lower-left dumbbell cradle slot',
    shelf_slot_4: 'Lower-right dumbbell cradle slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'iron_crimson', 'studio_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.18,
      max: 1.94,
      step: 0.19
    },
    tierCount: {
      type: 'select',
      group: 'structure',
      default: '3_tier',
      options: ['2_tier', '3_tier']
    },
    hasDumbbells: {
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
      label: '3-Tier Pro Obsidian Rack',
      values: { colorway: 'pro_obsidian', accentColor: '', rackWidth: 1.56, tierCount: '3_tier', hasDumbbells: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Studio Rack',
      values: { colorway: 'studio_cobalt', accentColor: '', rackWidth: 1.18, tierCount: '2_tier', hasDumbbells: true, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Crimson Rack',
      values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.94, tierCount: '3_tier', hasDumbbells: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Gym Accent Rack',
      values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', rackWidth: 1.56, tierCount: '3_tier', hasDumbbells: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty 2-Tier Frame',
      values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', rackWidth: 1.56, tierCount: '2_tier', hasDumbbells: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'kettlebell_set',
    'olympic_barbell_stand',
    'gym_rubber_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'iron_crimson', 'studio_cobalt'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.18, 1.94, 1.56);
  const tierCount = pick(options.tierCount, ['2_tier', '3_tier'], '3_tier');
  const hasDumbbells = options.hasDumbbells !== undefined ? Boolean(options.hasDumbbells) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, rackWidth, tierCount, hasDumbbells, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pro_obsidian:  { frame: '#2E343E', accent: '#E07A2F', rubber: '#22262C', chrome: '#C4CFD9', led: '#00E5FF' },
    iron_crimson:  { frame: '#363C47', accent: '#C93B4B', rubber: '#1F2329', chrome: '#B8C4D0', led: '#FF9E2C' },
    studio_cobalt: { frame: '#444E5E', accent: '#2F6FD6', rubber: '#262B33', chrome: '#CFD9E3', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const is3Tier = tierCount === '3_tier';
  const numTiers = is3Tier ? 3 : 2;
  const rackW = rackWidth * S;
  const rackD = 0.68 * S;
  const footH = 0.028 * S;
  const skidH = 0.056 * S;
  const postW = 0.058 * S;
  const topY = (is3Tier ? 0.98 : 0.70) * S;
  const sideX = rackW * 0.5 - postW * 0.5 - 0.02 * S;
  const innerSpan = rackW - postW * 2 - 0.08 * S;
  const railSpanZ = 0.18 * S;
  const railH = 0.038 * S;
  const padH = 0.014 * S;
  const railTopY = railH * 0.5 + padH;
  const shelfTilt = 0.175;
  const rawSlots = clampInt(Math.floor(innerSpan / (0.215 * S)), 4, 8, 6);
  const slotCount = rawSlots % 2 === 0 ? rawSlots : rawSlots - 1;
  const hasCenterPost = rackWidth >= 1.72;

  const L = strictLayout({
    S, numTiers, rackW, rackD, footH, skidH, postW, topY,
    sideX, innerSpan, railSpanZ, railH, padH, railTopY, shelfTilt, slotCount
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
    microKind: 'metal', weathering: 'subtle'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.48
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(aHex);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.16);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.45);
    }
  });

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, L.skidH, L.rackD - 0.06 * S, 0.010 * S, 2, smooth));
  const footGeo = makeRoundedBox(L.postW * 1.56, L.footH, 0.125 * S, 0.008 * S, 2, 2.4);
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.16, 0.044 * S, 0.22 * S, 0.009 * S, 2, smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0], [0.085 * S, 0], [0.025 * S, 0.13 * S], [-0.045 * S, 0.13 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 6);

  const sideXs = hasCenterPost ? [-L.sideX, 0, L.sideX] : [-L.sideX, L.sideX];
  const baseMidY = L.footH + L.skidH * 0.5;
  const frontBotZ = L.rackD * 0.34;
  const frontTopZ = -L.rackD * 0.16;
  const rearBotZ = -L.rackD * 0.34;
  const rearTopZ = -L.rackD * 0.29;

  for (const [idx, sx] of sideXs.entries()) {
    const tag = sx < -0.01 ? 'r' : sx > 0.01 ? 'l' : 'c';
    const isOuter = tag !== 'c';

    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx, baseMidY, 0);
    animGroup.add(skid);

    for (const fz of [-1, 1]) {
      const fTag = fz > 0 ? 'f' : 'b';
      const foot = makeMesh(`rack_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(sx, L.footH * 0.5, fz * (L.rackD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }

    makeStrutBetween(
      `rack_upright_front_${tag}`,
      [sx, baseMidY, frontBotZ],
      [sx, L.topY - 0.015 * S, frontTopZ],
      0.032 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_upright_rear_${tag}`,
      [sx, baseMidY, rearBotZ],
      [sx, L.topY - 0.015 * S, rearTopZ],
      0.030 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );

    const cap = makeMesh(`rack_top_cap_${tag}`, topCapGeo, matAccent);
    cap.position.set(sx, L.topY, (frontTopZ + rearTopZ) * 0.5);
    animGroup.add(cap);

    if (isOuter) {
      const outSign = sx > 0 ? 1 : -1;
      const gusF = makeMesh(`rack_gusset_f_${tag}`, gussetGeo, matAccent);
      gusF.position.set(sx + outSign * (L.postW * 0.5 + 0.008 * S), baseMidY + 0.012 * S, frontBotZ - 0.05 * S);
      animGroup.add(gusF);

      const gusB = makeMesh(`rack_gusset_b_${tag}`, gussetGeo, matAccent);
      gusB.position.set(sx + outSign * (L.postW * 0.5 + 0.008 * S), baseMidY + 0.012 * S, rearBotZ + 0.05 * S);
      animGroup.add(gusB);

      for (const [bIdx, by, bz] of [[1, baseMidY + 0.055 * S, frontBotZ - 0.05 * S], [2, baseMidY + 0.055 * S, rearBotZ + 0.05 * S], [3, L.topY, frontTopZ]]) {
        const bolt = makeMesh(`rack_bolt_${tag}_${bIdx}`, boltGeo, matChrome);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(sx + outSign * (L.postW * 0.62 + 0.006 * S), by, bz);
        animGroup.add(bolt);
      }
    }
    if (idx === 0) {
      makeStrutBetween('rack_lower_crossbar_f', [-L.sideX, baseMidY, frontBotZ - 0.06 * S], [L.sideX, baseMidY, frontBotZ - 0.06 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
      makeStrutBetween('rack_lower_crossbar_b', [-L.sideX, baseMidY, rearBotZ + 0.04 * S], [L.sideX, baseMidY, rearBotZ + 0.04 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    }
  }
  skidGeo.dispose(); footGeo.dispose(); topCapGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const rearSpineH = (is3Tier ? 0.34 : 0.24) * S;
  const rearSpineY = L.topY * 0.54;
  const rearSpine = markNamedPart(makeMesh(
    'rack_rear_spine_panel',
    makeRecessedPanel(L.innerSpan + 0.04 * S, rearSpineH, 0.036 * S, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearSpine.position.set(0, rearSpineY, rearTopZ - 0.024 * S);
  animGroup.add(rearSpine);

  makeStrutBetween('rack_rear_diag_l', [-L.sideX + 0.02 * S, baseMidY + 0.04 * S, rearBotZ + 0.02 * S], [0, rearSpineY - rearSpineH * 0.35, rearTopZ - 0.01 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('rack_rear_diag_r', [L.sideX - 0.02 * S, baseMidY + 0.04 * S, rearBotZ + 0.02 * S], [0, rearSpineY - rearSpineH * 0.35, rearTopZ - 0.01 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.014 * S });

  const headerW = L.rackW - 0.08 * S;
  const headerH = 0.095 * S;
  const headerY = L.topY + 0.056 * S;
  const headerZ = rearTopZ + 0.035 * S;
  const headerFrame = markNamedPart(makeMesh(
    'rack_header_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.034 * S, 0.008 * S, 2, smooth)),
    matFrame
  ));
  headerFrame.position.set(0, headerY, headerZ);
  animGroup.add(headerFrame);

  const headerTrimL = makeMesh('rack_header_trim_l', makeRoundedBox(0.06 * S, headerH * 0.72, 0.040 * S, 0.005 * S, 1, 2.5), matAccent);
  headerTrimL.position.set(headerW * 0.5 - 0.05 * S, headerY, headerZ);
  const headerTrimR = makeMesh('rack_header_trim_r', makeRoundedBox(0.06 * S, headerH * 0.72, 0.040 * S, 0.005 * S, 1, 2.5), matAccent);
  headerTrimR.position.set(-(headerW * 0.5 - 0.05 * S), headerY, headerZ);
  animGroup.add(headerTrimL, headerTrimR);

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E07A2F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-FIT // 5–45 KG', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.18, transparent: false });

  mountSurfaceDecal('rack_header_brand_decal', headerFrame, matBrandDecal, [headerW * 0.68, headerH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tierSpecs = is3Tier
    ? [
      { idx: 1, y: 0.24 * S, z: 0.14 * S, rHead: 0.080 * S, headThick: 0.064 * S, handleLen: 0.130 * S },
      { idx: 2, y: 0.56 * S, z: 0.01 * S, rHead: 0.068 * S, headThick: 0.054 * S, handleLen: 0.126 * S },
      { idx: 3, y: 0.87 * S, z: -0.11 * S, rHead: 0.055 * S, headThick: 0.044 * S, handleLen: 0.122 * S }
    ]
    : [
      { idx: 1, y: 0.25 * S, z: 0.12 * S, rHead: 0.078 * S, headThick: 0.062 * S, handleLen: 0.130 * S },
      { idx: 2, y: 0.58 * S, z: -0.04 * S, rHead: 0.062 * S, headThick: 0.048 * S, handleLen: 0.124 * S }
    ];

  const railLen = L.sideX * 2 + 0.012 * S;
  const steelRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, 0.046 * S, 0.007 * S, 2, smooth));
  const rubberPadGeo = makeRoundedBox(L.innerSpan + 0.01 * S, L.padH, 0.036 * S, 0.004 * S, 1, 2.4);
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.02 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, smooth));
  const bracketGeo = makeRoundedBox(0.028 * S, L.railH * 1.45, L.railSpanZ + 0.09 * S, 0.005 * S, 1, 2.5);

  for (const tier of tierSpecs) {
    const tierGrp = makeGroup(`rack_tier_${tier.idx}_group`);
    tierGrp.position.set(0, tier.y, tier.z);
    tierGrp.rotation.x = L.shelfTilt;
    animGroup.add(tierGrp);

    for (const rz of [-1, 1]) {
      const rTag = rz > 0 ? 'f' : 'b';
      const zPos = rz * (L.railSpanZ * 0.5);
      const rail = markNamedPart(makeMesh(`rack_tier_${tier.idx}_rail_${rTag}`, steelRailGeo, matFrame));
      rail.position.set(0, 0, zPos);
      const pad = makeMesh(`rack_tier_${tier.idx}_pad_${rTag}`, rubberPadGeo, matRubber);
      pad.position.set(0, L.railH * 0.5 + L.padH * 0.5 - 0.002 * S, zPos);
      tierGrp.add(rail, pad);
    }

    const lip = makeMesh(`rack_tier_${tier.idx}_lip`, frontLipGeo, matAccent);
    lip.position.set(0, L.railH * 0.35 + 0.010 * S, L.railSpanZ * 0.5 + 0.031 * S);
    tierGrp.add(lip);

    if (tier.idx === L.numTiers) {
      const ledStrip = makeMesh('rack_top_led_strip', makeRoundedBox(L.innerSpan * 0.84, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4), matLed, false);
      ledStrip.position.set(0, -L.railH * 0.48, L.railSpanZ * 0.5 + 0.024 * S);
      tierGrp.add(ledStrip);
    }

    for (const bx of [-1, 1]) {
      const brk = makeMesh(`rack_tier_${tier.idx}_bracket_${bx > 0 ? 'l' : 'r'}`, bracketGeo, matFrame);
      brk.position.set(bx * (L.sideX - L.postW * 0.45), -0.006 * S, 0);
      tierGrp.add(brk);
    }

    if (hasDumbbells) {
      const rH = tier.rHead;
      const hT = tier.headThick;
      const hLen = tier.handleLen;
      const rHandle = 0.017 * S;
      const headGeo = makeLatheProfile([
        [0, -hT * 0.5],
        [rH * 0.84, -hT * 0.5],
        [rH, -hT * 0.34],
        [rH, hT * 0.34],
        [rH * 0.84, hT * 0.5],
        [0, hT * 0.5]
      ], 6);
      const handleGeo = makeLatheProfile([
        [0, -hLen * 0.5 - 0.012 * S],
        [rHandle * 1.42, -hLen * 0.5 - 0.012 * S],
        [rHandle * 1.42, -hLen * 0.44],
        [rHandle * 0.96, -hLen * 0.36],
        [rHandle * 1.12, 0],
        [rHandle * 0.96, hLen * 0.36],
        [rHandle * 1.42, hLen * 0.44],
        [rHandle * 1.42, hLen * 0.5 + 0.012 * S],
        [0, hLen * 0.5 + 0.012 * S]
      ], 8);

      const pitch = L.innerSpan / L.slotCount;
      const startX = -L.innerSpan * 0.5 + pitch * 0.5;
      const dbY = L.railTopY + rH * 0.866 - 0.008 * S;
      const headOffZ = hLen * 0.5 + hT * 0.5 - 0.004 * S;

      for (let i = 0; i < L.slotCount; i++) {
        const dbGrp = makeGroup(`dumbbell_t${tier.idx}_s${i + 1}`);
        dbGrp.position.set(startX + i * pitch, dbY, 0);
        dbGrp.rotation.y = (rand() - 0.5) * 0.05;
        tierGrp.add(dbGrp);

        const handle = makeMesh(`db_handle_t${tier.idx}_s${i + 1}`, handleGeo, matChrome);
        handle.rotation.x = Math.PI * 0.5;
        dbGrp.add(handle);

        const headF = makeMesh(`db_head_f_t${tier.idx}_s${i + 1}`, headGeo, matRubber);
        headF.position.set(0, 0, headOffZ);
        headF.rotation.set(Math.PI * 0.5, 0, Math.PI / 6);
        const headB = makeMesh(`db_head_b_t${tier.idx}_s${i + 1}`, headGeo, matRubber);
        headB.position.set(0, 0, -headOffZ);
        headB.rotation.set(Math.PI * 0.5, 0, Math.PI / 6);
        dbGrp.add(headF, headB);
      }
      headGeo.dispose();
      handleGeo.dispose();
    }
  }
  steelRailGeo.dispose(); rubberPadGeo.dispose(); frontLipGeo.dispose(); bracketGeo.dispose();

  const topTier = tierSpecs[tierSpecs.length - 1];
  const lowTier = tierSpecs[0];
  addSocket('top_stack', animGroup, [0, headerY + headerH * 0.5, headerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('shelf_slot_1', animGroup, [-L.innerSpan * 0.28, topTier.y + L.railTopY + 0.05 * S, topTier.z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('shelf_slot_2', animGroup, [L.innerSpan * 0.28, topTier.y + L.railTopY + 0.05 * S, topTier.z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('shelf_slot_3', animGroup, [-L.innerSpan * 0.28, lowTier.y + L.railTopY + 0.07 * S, lowTier.z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('shelf_slot_4', animGroup, [L.innerSpan * 0.28, lowTier.y + L.railTopY + 0.07 * S, lowTier.z], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_dumbbell_rack_body',
    type: 'box',
    parentNode: animGroup,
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