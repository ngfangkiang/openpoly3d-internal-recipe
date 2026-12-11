// Asset: grow_light_rack | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Multi-tier horticultural LED grow light rack with sliding germination tray, timer controller, and potted seedlings.

export const meta = {
  id: 'grow_light_rack',
  name: 'Grow Light Rack',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['grow_light', 'hydroponic', 'rack', 'lamp', 'botanical', 'indoor_garden', 'led'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of lower sliding germination tray for seed flats or nursery pots',
    slot_2: 'Center of upper shelf basin for potted plants or watering props',
    interior_socket: 'Top growing tier deck beneath the overhead LED fixture',
    top_stack: 'Top center of rack frame header for light storage boxes or misting bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'botanical_sage',
      options: ['botanical_sage', 'lab_arctic', 'industrial_matte']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.84,
      max: 1.44,
      step: 0.06
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasPlantTrays: {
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
      label: 'Botanical 3-Tier Rack',
      values: { colorway: 'botanical_sage', rackWidth: 1.12, tierCount: 3, hasPlantTrays: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty 2-Tier',
      values: { colorway: 'lab_arctic', rackWidth: 0.84, tierCount: 2, hasPlantTrays: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Greenhouse Nursery',
      values: { colorway: 'industrial_matte', rackWidth: 1.44, tierCount: 3, hasPlantTrays: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Full-Spectrum Bloom',
      values: { colorway: 'botanical_sage', rackWidth: 1.12, tierCount: 3, hasPlantTrays: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Lab Bench 2-Tier Open',
      values: { colorway: 'lab_arctic', rackWidth: 1.26, tierCount: 2, hasPlantTrays: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hydroponic_drip_tank',
    'ceramic_herb_planter_set',
    'brass_misting_sprayer',
    'greenhouse_potting_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['botanical_sage', 'lab_arctic', 'industrial_matte'], 'botanical_sage');
  const rackWidth = clamp(options.rackWidth, 0.84, 1.44, 1.12);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasPlantTrays = options.hasPlantTrays !== undefined ? Boolean(options.hasPlantTrays) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, tierCount, hasPlantTrays, openAmount, nightMode, scale: scaleVal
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
    botanical_sage: {
      frame: '#4E6B5C',
      trim: '#B8C4D0',
      hood: '#35453E',
      tray: '#2E363B',
      pot: '#C46D46',
      leaf: '#4EA84B',
      leafTip: '#76C95E',
      brass: '#D4A24C',
      led: '#FF4F9A',
      toggle: '#E05252'
    },
    lab_arctic: {
      frame: '#DCE4EC',
      trim: '#8E9AA8',
      hood: '#B8C4D0',
      tray: '#4A5564',
      pot: '#F2EFE9',
      leaf: '#3B9E62',
      leafTip: '#6BD48E',
      brass: '#C9A85B',
      led: '#00E5FF',
      toggle: '#2F6FD6'
    },
    industrial_matte: {
      frame: '#3A414A',
      trim: '#D4A24C',
      hood: '#2B3038',
      tray: '#252A30',
      pot: '#A85A3A',
      leaf: '#56A846',
      leafTip: '#89C953',
      brass: '#E0AE52',
      led: '#FF9E2C',
      toggle: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.botanical_sage;

  const S = scaleVal;
  const totalW = rackWidth * S;
  const totalD = 0.54 * S;
  const rPost = 0.022 * S;
  const postInsetX = totalW * 0.5 - rPost * 1.15;
  const postInsetZ = totalD * 0.5 - rPost * 1.15;
  const footH = 0.072 * S;
  const shelfThick = 0.044 * S;
  const tierPitch = 0.54 * S;
  const firstShelfY = footH + 0.11 * S;
  const topHeaderY = firstShelfY + tierCount * tierPitch + 0.04 * S;
  const totalH = topHeaderY + 0.06 * S;
  const shelfW = totalW - rPost * 1.2;
  const shelfD = totalD - rPost * 1.2;
  const maxSlideZ = 0.25 * S;
  const potCount = rackWidth >= 1.22 ? 4 : 3;

  const L = strictLayout({
    S, totalW, totalD, rPost, postInsetX, postInsetZ, footH, shelfThick,
    tierPitch, firstShelfY, topHeaderY, totalH, shelfW, shelfD,
    maxSlideZ, tierCount, potCount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.42, weathering: 'subtle'
  });
  const matHood = makeMat('mat_light_hood', 'secondary_trim', {
    color: pal.hood, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: '#2B3036', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matTray = makeMat('mat_nursery_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.58, metalness: 0.04
  });
  const matPot = makeMat('mat_terracotta_pot', 'stone_mineral', {
    color: pal.pot, roughness: 0.78, metalness: 0.02
  });
  const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
    color: '#4B3626', roughness: 0.90, metalness: 0.0
  });
  const matLeaf = makeMat('mat_plant_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.46, metalness: 0.02
  });
  const matLeafTip = makeMat('mat_plant_leaf_tip', 'organic_skin', {
    color: pal.leafTip, roughness: 0.42, metalness: 0.02
  });
  const matWoodTag = makeMat('mat_wood_tag', 'wood_natural', {
    color: '#C29561', roughness: 0.72, metalness: 0.02
  });
  const matToggle = makeMat('mat_switch_toggle', 'cloth_accent', {
    color: pal.toggle, roughness: 0.32, metalness: 0.08
  });
  const matGlass = makeMat('mat_diffuser_glass', 'glass_clear', {
    color: '#DCEFF8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matWater = makeMat('mat_nutrient_water', 'glass_clear', {
    color: '#52B8D8', roughness: 0.14, metalness: 0.08
  });
  const matLedCore = makeMat('mat_grow_led_core', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.55
  });

  const matLcdDecal = makeCanvasDecal('mat_controller_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#122026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3BD6B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#5CF2D6';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('16H ON', 18, 52, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PPFD 650', 18, 88, w - 36);
    ctx2d.fillStyle = '#A8E6CF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24C  RH 62%', 18, 114, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.1, transparent: false,
    emissive: '#3BD6B8', emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: '#3BD6B8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#3BD6B8', nightEmissiveIntensity: 0.95
  });

  const matHeaderDecal = makeCanvasDecal('mat_header_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232B2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLORA-LUX LED', w * 0.5, 42, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('FULL SPECTRUM 240W', w * 0.5, 68, w - 24);
  }, { width: 256, height: 84, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.botanical_sage;
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_light_hood) matByName.mat_light_hood.color.set(p.hood);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.trim);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_nursery_tray) matByName.mat_nursery_tray.color.set(p.tray);
    if (matByName.mat_terracotta_pot) matByName.mat_terracotta_pot.color.set(p.pot);
    if (matByName.mat_plant_leaf) matByName.mat_plant_leaf.color.set(p.leaf);
    if (matByName.mat_plant_leaf_tip) matByName.mat_plant_leaf_tip.color.set(p.leafTip);
    if (matByName.mat_switch_toggle) matByName.mat_switch_toggle.color.set(p.toggle);
    if (matByName.mat_grow_led_core) {
      matByName.mat_grow_led_core.color.set(p.led);
      setDayEmissive(matByName.mat_grow_led_core, p.led, 0.32);
      setNightEmissive(matByName.mat_grow_led_core, p.led, 1.55);
    }
    if (matByName.mat_controller_lcd) {
      setDayEmissive(matByName.mat_controller_lcd, '#3BD6B8', 0.18);
      setNightEmissive(matByName.mat_controller_lcd, '#3BD6B8', 0.95);
    }
  });

  // --- 1. Primary Frame: 4 Casters, 4 Uprights, Top Caps, Back X-Brace & Power Conduit ---
  const rWheel = 0.024 * S;
  const wheelGeo = makeLatheProfile([
    [0, -0.013 * S], [rWheel * 0.88, -0.013 * S], [rWheel, -0.008 * S],
    [rWheel, 0.008 * S], [rWheel * 0.88, 0.013 * S], [0, 0.013 * S]
  ], 14);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.007 * S, 1, smooth));
  const stemGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.24, 0.012 * S], [L.rPost * 0.95, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const postH = L.totalH - L.footH + 0.012 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, L.rPost * 0.45, 2, smooth));
  const capGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.16, 0], [L.rPost * 1.16, 0.014 * S], [L.rPost * 0.82, 0.026 * S], [0, 0.030 * S]
  ], 12);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.034 * S, L.rPost * 2.55, 0.007 * S, 1, smooth));

  for (const [ix, sx] of [[-1, -1], [1, 1]]) {
    for (const [iz, sz] of [[-1, -1], [1, 1]]) {
      const px = sx * L.postInsetX;
      const pz = sz * L.postInsetZ;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px, rWheel, pz);
      animGroup.add(wheel);

      const fork = makeMesh(`caster_fork_${tag}`, forkGeo, matSteel);
      fork.position.set(px, rWheel + 0.018 * S, pz);
      animGroup.add(fork);

      const stem = makeMesh(`caster_stem_${tag}`, stemGeo, matBrass);
      stem.position.set(px, L.footH - 0.018 * S, pz);
      animGroup.add(stem);

      const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matFrame));
      post.position.set(px, L.footH - 0.006 * S + postH * 0.5, pz);
      animGroup.add(post);

      const cap = makeMesh(`post_cap_${tag}`, capGeo, matBrass);
      cap.position.set(px, L.totalH - 0.004 * S, pz);
      animGroup.add(cap);
    }
  }
  wheelGeo.dispose(); forkGeo.dispose(); stemGeo.dispose(); postGeo.dispose(); capGeo.dispose();

  // Rear X-brace tension struts (back_34 detail)
  const braceBotY = L.firstShelfY + 0.04 * S;
  const braceTopY = L.topHeaderY - 0.04 * S;
  const braceZ = -L.postInsetZ;
  makeStrutBetween('rear_x_brace_a', [-L.postInsetX, braceBotY, braceZ], [L.postInsetX, braceTopY, braceZ], 0.009 * S, matSteel, { embed: 0.014 * S, parent: animGroup });
  makeStrutBetween('rear_x_brace_b', [L.postInsetX, braceBotY, braceZ - 0.014 * S], [-L.postInsetX, braceTopY, braceZ - 0.014 * S], 0.009 * S, matSteel, { embed: 0.014 * S, parent: animGroup });
  const braceHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.036 * S, 0.010 * S, 1, smooth));
  const braceHub = makeMesh('rear_brace_hub', braceHubGeo, matBrass);
  braceHub.position.set(0, (braceBotY + braceTopY) * 0.5, braceZ - 0.007 * S);
  animGroup.add(braceHub);
  braceHubGeo.dispose();

  // Rear vertical power cable spine along rear-left (+X, -Z) upright
  const rCable = 0.0085 * S;
  const spinePts = [
    [L.postInsetX + L.rPost * 1.1, L.firstShelfY + 0.06 * S, -L.postInsetZ - L.rPost * 0.5],
    [L.postInsetX + L.rPost * 1.35, L.firstShelfY + L.tierPitch * 0.7, -L.postInsetZ - L.rPost * 0.8],
    [L.postInsetX + L.rPost * 1.35, L.topHeaderY - 0.12 * S, -L.postInsetZ - L.rPost * 0.8],
    [L.postInsetX + L.rPost * 0.9, L.topHeaderY - 0.03 * S, -L.postInsetZ - L.rPost * 0.3]
  ];
  const spineGeo = makeTaperedTube(spinePts, rCable, 18, 8);
  const spineMesh = makeMesh('power_conduit_spine', spineGeo, matRubber);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Top perimeter frame rails (inset cleanly between posts)
  const topRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postInsetX * 2 - L.rPost * 1.4, 0.034 * S, 0.032 * S, 0.007 * S, 1, smooth));
  const topRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, L.postInsetZ * 2 - L.rPost * 1.4, 0.007 * S, 1, smooth));
  for (const sz of [-1, 1]) {
    const rX = makeMesh(`top_rail_x_${sz > 0 ? 'f' : 'b'}`, topRailXGeo, matFrame);
    rX.position.set(0, L.topHeaderY, sz * L.postInsetZ);
    animGroup.add(rX);
  }
  for (const sx of [-1, 1]) {
    const rZ = makeMesh(`top_rail_z_${sx > 0 ? 'l' : 'r'}`, topRailZGeo, matFrame);
    rZ.position.set(sx * L.postInsetX, L.topHeaderY, 0);
    animGroup.add(rZ);
  }
  topRailXGeo.dispose(); topRailZGeo.dispose();

  // --- Helper for Building a Potted Plant Cluster ---
  const rPotTop = 0.068 * S;
  const rPotBot = 0.048 * S;
  const potH = 0.105 * S;
  const potGeo = makeLatheProfile([
    [0, 0], [rPotBot, 0], [rPotTop * 0.94, potH * 0.82], [rPotTop * 1.06, potH * 0.86],
    [rPotTop * 1.06, potH], [rPotTop * 0.88, potH], [rPotTop * 0.86, potH * 0.80], [0, potH * 0.78]
  ], 14);
  const soilGeo = makeSmoothBlob(rPotTop * 0.84, { wSeg: 10, hSeg: 7, amp: 0.08, freq: 3.5, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0, seed: 11 });
  const leafGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: 1.15, scaleY: 0.36, scaleZ: 1.55, seed: 23 });
  const tagGeo = makeRoundedBox(0.018 * S, 0.068 * S, 0.005 * S, 0.002 * S, 1, 2.2);

  function mountPottedPlants(parentNode, deckY, tierIdx) {
    const spanW = L.shelfW - 0.18 * S;
    for (let p = 0; p < L.potCount; p++) {
      const u = L.potCount === 1 ? 0 : (p / (L.potCount - 1)) - 0.5;
      const px = u * spanW;
      const pz = ((p + tierIdx) % 2 === 0 ? -0.022 : 0.022) * S;
      const potGroup = makeGroup(`plant_pot_t${tierIdx}_p${p}`);
      potGroup.position.set(px, deckY - 0.004 * S, pz);
      potGroup.rotation.y = (rand() - 0.5) * 0.6;
      parentNode.add(potGroup);

      const potMesh = makeMesh(`pot_body_t${tierIdx}_p${p}`, potGeo, matPot);
      potGroup.add(potMesh);

      const soil = makeMesh(`pot_soil_t${tierIdx}_p${p}`, soilGeo, matSoil);
      soil.position.set(0, potH * 0.82, 0);
      potGroup.add(soil);

      const leafCount = 4 + ((p + tierIdx) % 2);
      for (let lf = 0; lf < leafCount; lf++) {
        const ang = (lf / leafCount) * Math.PI * 2 + tierIdx * 0.4;
        const isTop = lf === leafCount - 1;
        const leafMat = lf % 2 === 0 ? matLeaf : matLeafTip;
        const leaf = makeMesh(`plant_leaf_t${tierIdx}_p${p}_${lf}`, leafGeo, leafMat);
        const rLeaf = isTop ? 0.012 * S : 0.042 * S;
        const ly = potH + (isTop ? 0.068 * S : 0.036 * S + (lf % 2) * 0.016 * S);
        leaf.position.set(Math.cos(ang) * rLeaf, ly, Math.sin(ang) * rLeaf);
        leaf.rotation.set(isTop ? 0.18 : 0.45 + (rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
        const lScale = isTop ? 0.78 : 0.88 + (lf % 3) * 0.10;
        leaf.scale.set(lScale, lScale, lScale);
        potGroup.add(leaf);
      }

      if (p === 0) {
        const tag = makeMesh(`plant_tag_t${tierIdx}`, tagGeo, matWoodTag);
        tag.position.set(rPotTop * 0.42, potH + 0.018 * S, rPotTop * 0.35);
        tag.rotation.set(0.16, 0.35, -0.18);
        potGroup.add(tag);
      }
    }
  }

  // --- 2. Shelves, Sliding Germination Tray (Tier 0), and Overhead LED Grow Light Bars ---
  const shelfGeo = makeRecessedPanel(L.shelfW, L.shelfThick, L.shelfD, 0.034 * S, L.shelfThick * 0.58, 0.008 * S, { upAxis: '+y' });
  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.04 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, smooth));
  const hoodW = L.shelfW - 0.12 * S;
  const hoodH = 0.044 * S;
  const hoodD = 0.18 * S;
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, hoodH, hoodD, 0.012 * S, 2, smooth, 0.78));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW - 0.06 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const ledStripGeo = makeRoundedBox(hoodW - 0.08 * S, 0.012 * S, 0.064 * S, 0.004 * S, 1, 2.0);
  const glassStripGeo = makeRoundedBox(hoodW - 0.06 * S, 0.008 * S, 0.092 * S, 0.003 * S, 1, 2.0);
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, hoodH + 0.008 * S, hoodD + 0.010 * S, 0.006 * S, 1, smooth));

  let drawerTrayOffset = null;
  let topHoodMesh = null;

  for (let t = 0; t < L.tierCount; t++) {
    const shelfY = L.firstShelfY + t * L.tierPitch;
    const shelfMesh = markNamedPart(makeMesh(`rack_shelf_${t + 1}`, shelfGeo, matFrame));
    shelfMesh.position.set(0, shelfY, 0);
    animGroup.add(shelfMesh);

    const trim = makeMesh(`shelf_front_trim_${t + 1}`, frontTrimGeo, matSteel);
    trim.position.set(0, shelfY, L.shelfD * 0.5 + 0.005 * S);
    animGroup.add(trim);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const col = makeMesh(`shelf_collar_${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matSteel);
        col.position.set(sx * L.postInsetX, shelfY - 0.008 * S, sz * L.postInsetZ);
        animGroup.add(col);
      }
    }

    const deckInnerY = shelfY + L.shelfThick * 0.5 - L.shelfThick * 0.56;

    // Tier 0 hosts the interactive prismatic_slide germination tray
    if (t === 0) {
      const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, deckInnerY + 0.018 * S, 0], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.maxSlideZ] },
        defaultOpenRatio: openAmount
      }));
      drawerTrayOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', {
        rot: [0, 0, 0],
        pos: [0, 0, openAmount * L.maxSlideZ]
      });

      const trayW = L.shelfW - 0.11 * S;
      const trayH = 0.036 * S;
      const trayD = L.shelfD - 0.10 * S;
      const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, trayH * 0.65, 0.006 * S, { upAxis: '+y' });
      const trayMesh = markNamedPart(makeMesh('sliding_seed_tray', trayGeo, matTray));
      drawerTrayOffset.add(trayMesh);
      trayGeo.dispose();

      // Tray pull handle on +Z front
      const handleW = 0.18 * S;
      const handlePts = [
        [-handleW * 0.5, 0, trayD * 0.5 - 0.006 * S],
        [-handleW * 0.5, 0, trayD * 0.5 + 0.032 * S],
        [handleW * 0.5, 0, trayD * 0.5 + 0.032 * S],
        [handleW * 0.5, 0, trayD * 0.5 - 0.006 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 16, 8);
      const handleMesh = makeMesh('tray_pull_handle', handleGeo, matBrass);
      drawerTrayOffset.add(handleMesh);
      handleGeo.dispose();

      if (hasPlantTrays) {
        mountPottedPlants(drawerTrayOffset, -trayH * 0.12, t);
      }
    } else if (hasPlantTrays) {
      const linerW = L.shelfW - 0.11 * S;
      const linerD = L.shelfD - 0.10 * S;
      const linerGeo = makeRecessedPanel(linerW, 0.028 * S, linerD, 0.020 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' });
      const liner = makeMesh(`tray_liner_${t + 1}`, linerGeo, matTray);
      liner.position.set(0, deckInnerY + 0.014 * S, 0);
      animGroup.add(liner);
      linerGeo.dispose();

      mountPottedPlants(animGroup, deckInnerY + 0.012 * S, t);
    }

    // Overhead LED Grow Light Fixture suspended under next shelf (or top rail)
    const ceilingY = t < L.tierCount - 1 ? (shelfY + L.tierPitch - L.shelfThick * 0.5) : L.topHeaderY;
    const hoodY = ceilingY - 0.068 * S;
    const hoodMesh = markNamedPart(makeMesh(`grow_light_hood_${t + 1}`, hoodGeo, matHood));
    hoodMesh.position.set(0, hoodY, 0);
    animGroup.add(hoodMesh);
    if (t === L.tierCount - 1) topHoodMesh = hoodMesh;

    // Heatsink fins on top of hood (visible in top_down & back_34)
    for (const fz of [-0.038 * S, 0, 0.038 * S]) {
      const fin = makeMesh(`hood_fin_${t + 1}_${fz === 0 ? 'c' : fz > 0 ? 'f' : 'b'}`, finGeo, matSteel);
      fin.position.set(0, hoodY + hoodH * 0.5 + 0.005 * S, fz);
      animGroup.add(fin);
    }

    // End caps & hanger struts
    for (const sx of [-1, 1]) {
      const eCap = makeMesh(`hood_cap_${t + 1}_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
      eCap.position.set(sx * (hoodW * 0.5 + 0.006 * S), hoodY, 0);
      animGroup.add(eCap);

      const hX = sx * (hoodW * 0.44);
      makeStrutBetween(
        `light_hanger_${t + 1}_${sx > 0 ? 'l' : 'r'}`,
        [hX, hoodY + hoodH * 0.45, 0],
        [hX, ceilingY + 0.008 * S, 0],
        0.0065 * S, matSteel, { embed: 0.008 * S, parent: animGroup }
      );
    }

    // Glowing full-spectrum LED bar + clear acrylic diffuser lens
    const ledBar = markNamedPart(makeMesh(`grow_led_bar_${t + 1}`, ledStripGeo, matLedCore, false));
    ledBar.position.set(0, hoodY - hoodH * 0.5 - 0.002 * S, 0);
    animGroup.add(ledBar);

    const diffuser = makeMesh(`grow_led_diffuser_${t + 1}`, glassStripGeo, matGlass, false);
    diffuser.position.set(0, hoodY - hoodH * 0.5 - 0.011 * S, 0);
    animGroup.add(diffuser);

    // Power jumper cable from LED hood right/left end-cap to rear power spine
    const jmpPts = [
      [hoodW * 0.5 + 0.012 * S, hoodY, 0],
      [L.postInsetX + 0.012 * S, hoodY - 0.015 * S, -L.postInsetZ * 0.55],
      [L.postInsetX + L.rPost * 1.25, hoodY + 0.01 * S, -L.postInsetZ - L.rPost * 0.65]
    ];
    const jmpGeo = makeTaperedTube(jmpPts, 0.006 * S, 10, 6);
    const jmp = makeMesh(`led_jumper_${t + 1}`, jmpGeo, matRubber);
    animGroup.add(jmp);
    jmpGeo.dispose();
  }
  shelfGeo.dispose(); frontTrimGeo.dispose(); hoodGeo.dispose(); finGeo.dispose();
  ledStripGeo.dispose(); glassStripGeo.dispose(); endCapGeo.dispose(); collarGeo.dispose();

  // Top header nameplate decal on uppermost light hood (top_down polish)
  if (topHoodMesh) {
    mountSurfaceDecal('rack_top_nameplate', topHoodMesh, matHeaderDecal, [0.24 * S, 0.075 * S], {
      face: '+y',
      surfaceOffset: 0.015 * S,
      parent: animGroup
    });
  }

  // --- 3. Hero Asymmetry: Side Digital Timer Controller + Toggle Lever + Nutrient Reservoir ---
  const ctrlY = L.firstShelfY + L.tierPitch * 0.72;
  const ctrlX = L.postInsetX + L.rPost + 0.044 * S;
  const ctrlZ = L.postInsetZ - 0.03 * S;
  const ctrlW = 0.068 * S;
  const ctrlH = 0.19 * S;
  const ctrlD = 0.14 * S;

  // Dual mounting brackets bridging controller to front-left (+X) upright
  const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, smooth));
  for (const [bi, by] of [[1, ctrlY + 0.055 * S], [2, ctrlY - 0.055 * S]]) {
    const brk = makeMesh(`ctrl_bracket_${bi}`, brkGeo, matSteel);
    brk.position.set(L.postInsetX + L.rPost * 0.9, by, ctrlZ);
    animGroup.add(brk);
  }
  brkGeo.dispose();

  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, ctrlD, 0.014 * S, 2, smooth));
  const ctrlBox = markNamedPart(makeMesh('timer_controller_box', ctrlGeo, matHood));
  ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
  animGroup.add(ctrlBox);
  ctrlGeo.dispose();

  mountSurfaceDecal('controller_lcd_screen', ctrlBox, matLcdDecal, [ctrlD * 0.76, ctrlH * 0.42], {
    face: '+x',
    offsetUV: [0, 0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Articulated Power Toggle Lever on controller front (+Z)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlX, ctrlY - 0.052 * S, ctrlZ + ctrlD * 0.5 + 0.004 * S], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_switch_offset', {
    rot: [(nightMode ? -0.45 : 0.45) - openAmount * 0.18, 0, 0]
  });

  const bezelGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const bezel = makeMesh('switch_bezel', bezelGeo, matBrass);
  bezel.rotation.x = Math.PI * 0.5;
  leverPivot.add(bezel);
  bezelGeo.dispose();

  const stemLeverGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.2);
  const stemLever = makeMesh('switch_lever_stem', stemLeverGeo, matSteel);
  stemLever.position.set(0, 0, 0.020 * S);
  leverOffset.add(stemLever);
  stemLeverGeo.dispose();

  const knobGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0 });
  const knob = makeMesh('switch_lever_knob', knobGeo, matToggle);
  knob.position.set(0, 0, 0.040 * S);
  leverOffset.add(knob);
  knobGeo.dispose();

  // Compact Side Nutrient Reservoir Bottle on lower left-rear upright (-X, -Z) for balanced storytelling
  const resX = -L.postInsetX - L.rPost - 0.058 * S;
  const resY = L.firstShelfY + 0.12 * S;
  const resZ = -L.postInsetZ + 0.06 * S;
  const rTank = 0.052 * S;
  const tankH = 0.22 * S;
  const tankGeo = makeLatheProfile([
    [0, 0], [rTank * 0.88, 0], [rTank, 0.02 * S], [rTank, tankH * 0.78],
    [rTank * 0.65, tankH * 0.90], [rTank * 0.46, tankH], [0, tankH]
  ], 14);
  const tankMesh = markNamedPart(makeMesh('nutrient_reservoir_tank', tankGeo, matGlass, false));
  tankMesh.position.set(resX, resY, resZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0.012 * S], [rTank * 0.84, 0.012 * S], [rTank * 0.86, tankH * 0.62], [0, tankH * 0.62]
  ], 12);
  const waterMesh = makeMesh('nutrient_water_fill', waterGeo, matWater);
  waterMesh.position.set(resX, resY, resZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const tankCapGeo = makeLatheProfile([
    [0, 0], [rTank * 0.52, 0], [rTank * 0.52, 0.024 * S], [rTank * 0.42, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const tankCap = makeMesh('reservoir_cap', tankCapGeo, matBrass);
  tankCap.position.set(resX, resY + tankH - 0.004 * S, resZ);
  animGroup.add(tankCap);
  tankCapGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(rTank * 2.25, 0.020 * S, 0.032 * S, 0.005 * S, 1, smooth));
  const strap = makeMesh('reservoir_mount_strap', strapGeo, matSteel);
  strap.position.set(resX + rTank * 0.55, resY + tankH * 0.45, resZ - 0.01 * S);
  animGroup.add(strap);
  strapGeo.dispose();

  // Drip irrigation tube curving from reservoir cap to lower tier
  const dripPts = [
    [resX, resY + tankH + 0.022 * S, resZ],
    [resX + 0.02 * S, resY + tankH + 0.075 * S, resZ + 0.02 * S],
    [-L.postInsetX + 0.02 * S, L.firstShelfY + L.tierPitch - 0.04 * S, -L.postInsetZ + 0.08 * S]
  ];
  const dripGeo = makeTaperedTube(dripPts, 0.0055 * S, 12, 6);
  const dripTube = makeMesh('irrigation_drip_tube', dripGeo, matRubber);
  animGroup.add(dripTube);
  dripGeo.dispose();

  potGeo.dispose(); soilGeo.dispose(); leafGeo.dispose(); tagGeo.dispose();

  // --- 4. Sockets & Colliders ---
  addSocket('slot_1', drawerTrayOffset || animGroup, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.firstShelfY + L.tierPitch + L.shelfThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.firstShelfY + (L.tierCount - 1) * L.tierPitch + L.shelfThick * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_grow_rack_body',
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