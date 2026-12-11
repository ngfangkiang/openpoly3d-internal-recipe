// Asset: tiered_weight_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// 2- or 3-tier commercial gym weight rack with graduated hex dumbbells, side plate horn, and rear X-brace.
export const meta = {
  id: 'tiered_weight_rack',
  name: 'Tiered Weight Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weight_storage', 'gym_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'weights', 'rack', 'industrial', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    shelf_slot_1: 'Bottom tier center cradle for heavy dumbbells or kettlebells',
    shelf_slot_2: 'Upper or middle tier center cradle for medium dumbbells',
    shelf_slot_3: 'Top tier center cradle for light dumbbells (3-tier mode)',
    top_stack: 'Top header rail mount for gym timer, chalk bowl, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'iron_crimson', 'studio_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.15,
      max: 1.85,
      step: 0.10
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasWeightSet: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Obsidian 3-Tier',
      values: { colorway: 'pro_obsidian', accentColor: '', widthSpan: 1.50, tierCount: 3, hasWeightSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty 2-Tier',
      values: { colorway: 'studio_titanium', accentColor: '', widthSpan: 1.15, tierCount: 2, hasWeightSet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Pro Rack',
      values: { colorway: 'iron_crimson', accentColor: '', widthSpan: 1.85, tierCount: 3, hasWeightSet: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Night Gym Rack',
      values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', widthSpan: 1.60, tierCount: 3, hasWeightSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loaded 2-Tier Compact',
      values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', widthSpan: 1.35, tierCount: 2, hasWeightSet: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'kettlebell_set_stand',
    'olympic_barbell_tree',
    'gym_power_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'iron_crimson', 'studio_titanium'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasWeightSet = options.hasWeightSet !== undefined ? Boolean(options.hasWeightSet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, tierCount, hasWeightSet, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_obsidian:    { frame: '#2E343E', steel: '#C2CDD8', rubber: '#22262C', accent: '#E07A2F', glow: '#00E5FF' },
    iron_crimson:    { frame: '#343942', steel: '#B8C4D0', rubber: '#1F2329', accent: '#C93B4B', glow: '#FF9E2C' },
    studio_titanium: { frame: '#5A6472', steel: '#D4DEE8', rubber: '#2A2F37', accent: '#2F6FD6', glow: '#4DE6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const rackW = widthSpan * S;
  const rackD = 0.66 * S;
  const rackH = (tierCount === 3 ? 1.06 : 0.78) * S;
  const footH = 0.036 * S;
  const runnerH = 0.056 * S;
  const runnerY = footH + runnerH * 0.5 - 0.006 * S;
  const postX = rackW * 0.5 - 0.075 * S;
  const trayW = rackW - 0.19 * S;
  const trayD = 0.30 * S;
  const trayThick = 0.026 * S;
  const rearBotZ = -rackD * 0.5 + 0.095 * S;
  const rearTopZ = -rackD * 0.5 + 0.145 * S;
  const frontBotZ = rackD * 0.5 - 0.095 * S;
  const frontTopZ = -0.02 * S;
  const tiltX = 0.14;
  const pairCount = widthSpan >= 1.70 ? 4 : (widthSpan <= 1.25 ? 2 : 3);

  const L = strictLayout({
    S, rackW, rackD, rackH, footH, runnerH, runnerY,
    postX, trayW, trayD, trayThick,
    rearBotZ, rearTopZ, frontBotZ, frontTopZ, tiltX,
    tierCount, pairCount
  });

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(aHex);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  const footGeo = makeRoundedBox(0.115 * S, L.footH, 0.135 * S, 0.010 * S, 2, 2.55);
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.runnerH, L.rackD, 0.012 * S, 2, 2.55));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.11 * S, 0], [-0.08 * S, 0.15 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, (L.frontTopZ - L.rearTopZ) + 0.11 * S, 0.010 * S, 2, 2.55));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const footF = makeMesh(`rack_foot_${tag}_f`, footGeo, matRubber);
    footF.position.set(px, L.footH * 0.5, L.rackD * 0.5 - 0.075 * S);
    const footB = makeMesh(`rack_foot_${tag}_b`, footGeo, matRubber);
    footB.position.set(px, L.footH * 0.5, -L.rackD * 0.5 + 0.075 * S);
    animGroup.add(footF, footB);

    const runner = markNamedPart(makeMesh(`rack_runner_${tag}`, runnerGeo, matFrame));
    runner.position.set(px, L.runnerY, 0);
    animGroup.add(runner);

    makeStrutBetween(
      `rack_post_rear_${tag}`,
      [px, L.runnerY + 0.015 * S, L.rearBotZ],
      [px, L.rackH - 0.025 * S, L.rearTopZ],
      [0.034 * S, 0.030 * S], matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `rack_post_front_${tag}`,
      [px, L.runnerY + 0.015 * S, L.frontBotZ],
      [px, L.rackH - 0.025 * S, L.frontTopZ],
      [0.032 * S, 0.028 * S], matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );

    const braceY = L.rackH * 0.44;
    const braceFZ = L.frontBotZ + (L.frontTopZ - L.frontBotZ) * 0.44;
    const braceRZ = L.rearBotZ + (L.rearTopZ - L.rearBotZ) * 0.44;
    makeStrutBetween(
      `rack_side_brace_${tag}`,
      [px, braceY, braceRZ], [px, braceY, braceFZ],
      0.020 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );

    const gusset = makeMesh(`rack_gusset_${tag}`, gussetGeo, matAccent);
    gusset.position.set(px, L.runnerY + L.runnerH * 0.5 - 0.008 * S, L.rearBotZ + 0.065 * S);
    animGroup.add(gusset);

    const topCap = markNamedPart(makeMesh(`rack_top_cap_${tag}`, topCapGeo, matFrame));
    topCap.position.set(px, L.rackH - 0.020 * S, (L.frontTopZ + L.rearTopZ) * 0.5);
    animGroup.add(topCap);

    for (const [bi, by, bz] of [[1, L.runnerY + 0.05 * S, L.rearBotZ + 0.02 * S], [2, L.rackH - 0.02 * S, L.rearTopZ]]) {
      const bolt = makeMesh(`rack_bolt_${tag}_${bi}`, boltGeo, matSteel);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(px + sgn * 0.036 * S, by, bz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); runnerGeo.dispose(); gussetGeo.dispose(); topCapGeo.dispose(); boltGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.14 * S, 0.050 * S, 0.050 * S, 0.010 * S, 2, 2.55));
  const rearBotBeam = markNamedPart(makeMesh('rack_rear_beam_bot', crossBarGeo, matFrame));
  rearBotBeam.position.set(0, L.runnerY + 0.06 * S, L.rearBotZ);
  const rearTopBeam = markNamedPart(makeMesh('rack_rear_beam_top', crossBarGeo, matFrame));
  rearTopBeam.position.set(0, L.rackH - 0.065 * S, L.rearTopZ);
  animGroup.add(rearBotBeam, rearTopBeam);
  crossBarGeo.dispose();

  makeStrutBetween(
    'rack_xbrace_a',
    [-L.postX + 0.02 * S, L.runnerY + 0.07 * S, L.rearBotZ - 0.016 * S],
    [L.postX - 0.02 * S, L.rackH - 0.075 * S, L.rearTopZ - 0.016 * S],
    0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
  );
  makeStrutBetween(
    'rack_xbrace_b',
    [L.postX - 0.02 * S, L.runnerY + 0.07 * S, L.rearBotZ - 0.032 * S],
    [-L.postX + 0.02 * S, L.rackH - 0.075 * S, L.rearTopZ - 0.032 * S],
    0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
  );
  const xHub = markNamedPart(makeMesh(
    'rack_rear_x_hub',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.036 * S, 0.012 * S, 2, 2.5)),
    matAccent
  ));
  xHub.position.set(0, (L.runnerY + L.rackH) * 0.5, (L.rearBotZ + L.rearTopZ) * 0.5 - 0.024 * S);
  animGroup.add(xHub);

  const headerW = Math.min(0.62 * S, L.trayW * 0.58);
  const headerH = 0.095 * S;
  const headerY = L.rackH + 0.062 * S;
  const headerZ = L.rearTopZ + 0.015 * S;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `rack_header_riser_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * headerW * 0.34, L.rackH - 0.055 * S, L.rearTopZ],
      [sgn * headerW * 0.34, headerY - 0.01 * S, headerZ],
      0.016 * S, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
  }
  const headerBezel = markNamedPart(makeMesh(
    'rack_header_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.036 * S, 0.010 * S, 2, 2.55)),
    matFrame
  ));
  headerBezel.position.set(0, headerY, headerZ);
  animGroup.add(headerBezel);

  const headerLed = makeMesh(
    'rack_header_led',
    makeRoundedBox(headerW * 0.86, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5),
    matGlow, false
  );
  headerLed.position.set(0, headerY - headerH * 0.5 - 0.004 * S, headerZ + 0.008 * S);
  animGroup.add(headerLed);

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(24, 24, 18, h - 48);
    ctx2d.fillRect(w - 42, 24, 18, h - 48);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONPRO · RACK', w * 0.5, h * 0.46, w - 120);
    ctx2d.fillStyle = '#9AA8B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COMMERCIAL SERIES · KG', w * 0.5, h * 0.78, w - 120);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('rack_header_decal', headerBezel, matBrandDecal, [headerW * 0.88, headerH * 0.76], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const tierSpecs = L.tierCount === 3
    ? [
        { y: 0.25 * S, z: 0.12 * S, rHead: 0.072 * S, headThick: 0.062 * S },
        { y: 0.57 * S, z: 0.03 * S, rHead: 0.062 * S, headThick: 0.054 * S },
        { y: 0.89 * S, z: -0.05 * S, rHead: 0.052 * S, headThick: 0.044 * S }
      ]
    : [
        { y: 0.28 * S, z: 0.09 * S, rHead: 0.070 * S, headThick: 0.060 * S },
        { y: 0.63 * S, z: -0.02 * S, rHead: 0.056 * S, headThick: 0.048 * S }
      ];

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayThick, L.trayD, 0.008 * S, 2, 2.55));
  const linerGeo = makeRoundedBox(L.trayW - 0.024 * S, 0.010 * S, L.trayD - 0.048 * S, 0.004 * S, 1, 2.5);
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.038 * S, 0.024 * S, 0.007 * S, 2, 2.55));
  const rearLipGeo = makeRoundedBox(L.trayW, 0.030 * S, 0.020 * S, 0.006 * S, 1, 2.55);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, L.trayD + 0.02 * S, 0.008 * S, 1, 2.55));
  const ledStripGeo = makeRoundedBox(L.trayW * 0.88, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);

  const handleLen = 0.126 * S;
  const rHandle = 0.017 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleLen * 0.5],
    [rHandle * 1.18, -handleLen * 0.5],
    [rHandle * 1.18, -handleLen * 0.42],
    [rHandle * 0.96, -handleLen * 0.36],
    [rHandle * 1.10, 0],
    [rHandle * 0.96, handleLen * 0.36],
    [rHandle * 1.18, handleLen * 0.42],
    [rHandle * 1.18, handleLen * 0.5],
    [0, handleLen * 0.5]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0], [rHandle * 1.48, 0], [rHandle * 1.48, 0.012 * S], [0, 0.012 * S]
  ], 10);

  for (let ti = 0; ti < tierSpecs.length; ti++) {
    const spec = tierSpecs[ti];
    const tierGrp = makeGroup(`rack_tier_${ti + 1}`);
    tierGrp.position.set(0, spec.y, spec.z);
    tierGrp.rotation.x = L.tiltX;
    animGroup.add(tierGrp);

    const deck = markNamedPart(makeMesh(`rack_shelf_deck_${ti + 1}`, deckGeo, matFrame));
    const liner = makeMesh(`rack_shelf_liner_${ti + 1}`, linerGeo, matRubber);
    liner.position.set(0, L.trayThick * 0.5 + 0.004 * S, 0);
    const fLip = makeMesh(`rack_shelf_front_lip_${ti + 1}`, frontLipGeo, matFrame);
    fLip.position.set(0, 0.012 * S, L.trayD * 0.5 - 0.010 * S);
    const rLip = makeMesh(`rack_shelf_rear_lip_${ti + 1}`, rearLipGeo, matFrame);
    rLip.position.set(0, 0.008 * S, -L.trayD * 0.5 + 0.009 * S);
    const ledStrip = makeMesh(`rack_shelf_led_${ti + 1}`, ledStripGeo, matGlow, false);
    ledStrip.position.set(0, -L.trayThick * 0.5 - 0.004 * S, L.trayD * 0.5 - 0.018 * S);
    tierGrp.add(deck, liner, fLip, rLip, ledStrip);

    for (const sgn of [-1, 1]) {
      const brk = makeMesh(`rack_shelf_bracket_${ti + 1}_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matAccent);
      brk.position.set(sgn * (L.trayW * 0.5 + 0.016 * S), -0.010 * S, 0);
      tierGrp.add(brk);
    }

    if (hasWeightSet) {
      const rH = spec.rHead;
      const hT = spec.headThick;
      const hexHeadGeo = makeLatheProfile([
        [0, -hT * 0.5],
        [rH * 0.78, -hT * 0.5],
        [rH, -hT * 0.34],
        [rH, hT * 0.34],
        [rH * 0.78, hT * 0.5],
        [0, hT * 0.5]
      ], 6);

      const slotCount = L.pairCount * 2;
      const usableW = L.trayW - 0.14 * S;
      const stepX = usableW / slotCount;
      const dbY = L.trayThick * 0.5 + 0.008 * S + rH * Math.cos(Math.PI / 6) - 0.004 * S;

      for (let si = 0; si < slotCount; si++) {
        const dx = -usableW * 0.5 + (si + 0.5) * stepX;
        const dbGrp = makeGroup(`dumbbell_t${ti + 1}_s${si + 1}`);
        dbGrp.position.set(dx, dbY, 0);

        const handle = makeMesh(`db_handle_t${ti + 1}_s${si + 1}`, handleGeo, matSteel);
        handle.rotation.x = Math.PI * 0.5;
        dbGrp.add(handle);

        for (const sz of [-1, 1]) {
          const zTag = sz > 0 ? 'f' : 'b';
          const head = makeMesh(`db_head_t${ti + 1}_s${si + 1}_${zTag}`, hexHeadGeo, matRubber);
          head.rotation.set(Math.PI * 0.5, 0, Math.PI / 6);
          head.position.set(0, 0, sz * (handleLen * 0.5 + hT * 0.5 - 0.006 * S));
          dbGrp.add(head);

          const collar = makeMesh(`db_collar_t${ti + 1}_s${si + 1}_${zTag}`, collarGeo, matAccent);
          collar.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
          collar.position.set(0, 0, sz * (handleLen * 0.5 - 0.004 * S));
          dbGrp.add(collar);
        }
        tierGrp.add(dbGrp);
      }
      hexHeadGeo.dispose();
    }

    addSocket(`shelf_slot_${ti + 1}`, tierGrp, [0, L.trayThick * 0.5 + 0.010 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  deckGeo.dispose(); linerGeo.dispose(); frontLipGeo.dispose();
  rearLipGeo.dispose(); bracketGeo.dispose(); ledStripGeo.dispose();
  handleGeo.dispose(); collarGeo.dispose();

  const hornY = L.runnerY + 0.24 * S;
  const hornZ = L.rearBotZ + 0.02 * S;
  const hornLen = 0.20 * S;
  const hornGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S],
    [0.022 * S, 0.028 * S], [0.022 * S, hornLen - 0.012 * S],
    [0.016 * S, hornLen], [0, hornLen]
  ], 10);
  const hornMesh = markNamedPart(makeMesh('rack_side_plate_horn', hornGeo, matSteel));
  hornMesh.rotation.z = Math.PI * 0.5;
  hornMesh.position.set(-L.postX - 0.018 * S, hornY, hornZ);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  if (hasWeightSet) {
    const plateRadii = [0.155 * S, 0.125 * S];
    const plateThicks = [0.036 * S, 0.030 * S];
    let plateOffset = 0.048 * S;
    for (let pi = 0; pi < plateRadii.length; pi++) {
      const rP = plateRadii[pi];
      const tP = plateThicks[pi];
      const pGeo = makeLatheProfile([
        [0, -tP * 0.5], [rP * 0.88, -tP * 0.5], [rP, -tP * 0.35],
        [rP, tP * 0.35], [rP * 0.88, tP * 0.5], [0, tP * 0.5]
      ], 14);
      const plate = markNamedPart(makeMesh(`rack_bumper_plate_${pi + 1}`, pGeo, matRubber));
      plate.rotation.z = Math.PI * 0.5;
      plate.position.set(-L.postX - 0.018 * S - plateOffset, hornY, hornZ);
      animGroup.add(plate);
      pGeo.dispose();

      const rimGeo = new THREE.TorusGeometry(rP * 0.72, 0.008 * S, 6, 14);
      const rim = makeMesh(`rack_plate_ring_${pi + 1}`, rimGeo, matAccent);
      rim.rotation.y = Math.PI * 0.5;
      rim.position.set(-L.postX - 0.018 * S - plateOffset - tP * 0.5 - 0.002 * S, hornY, hornZ);
      animGroup.add(rim);
      rimGeo.dispose();

      plateOffset += tP + 0.010 * S;
    }
  }

  const hookPts = [
    [L.postX + 0.015 * S, L.rackH - 0.14 * S, L.rearTopZ],
    [L.postX + 0.085 * S, L.rackH - 0.14 * S, L.rearTopZ],
    [L.postX + 0.105 * S, L.rackH - 0.10 * S, L.rearTopZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.011 * S, 10, 8, { capEnds: true });
  const utilityHook = markNamedPart(makeMesh('rack_side_utility_hook', hookGeo, matSteel));
  animGroup.add(utilityHook);
  hookGeo.dispose();

  addSocket('top_stack', animGroup, [0, headerY + headerH * 0.5, headerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_weight_rack_main',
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