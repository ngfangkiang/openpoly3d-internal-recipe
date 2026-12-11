// Asset: card_pliers_prop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized desktop card-punch pliers with articulated lever jaw, brass anvil, return spring & optional punched card.

export const meta = {
  id: 'card_pliers_prop',
  name: 'Card Pliers Prop',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_lever', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'pliers', 'card', 'punch', 'tool', 'prop', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Brass anvil bed inside jaw throat for inserting cards, tickets, or small craft pickups',
    top_stack: 'Upper jaw ridge anchor for attaching gauges, status markers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_crimson',
      options: ['artisan_crimson', 'workshop_cobalt', 'gilded_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawLength: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasCardInsert: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Crimson Card Pliers',
      values: { colorway: 'artisan_crimson', accentColor: '', jawLength: 1.0, hasCardInsert: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Punch',
      values: { colorway: 'workshop_cobalt', accentColor: '', jawLength: 0.80, hasCardInsert: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Gilded Long-Reach Pliers',
      values: { colorway: 'gilded_brass', accentColor: '', jawLength: 1.25, hasCardInsert: true, openAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Workshop Laser-Guide Pliers',
      values: { colorway: 'workshop_cobalt', accentColor: '#00E5FF', jawLength: 1.05, hasCardInsert: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Jaw Brass Tool (No Card)',
      values: { colorway: 'gilded_brass', accentColor: '#FF9E2C', jawLength: 1.15, hasCardInsert: false, openAmount: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stamped_card_stack',
    'brass_eyelet_tray',
    'craft_cutting_mat',
    'workshop_utility_knife'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_crimson', 'workshop_cobalt', 'gilded_brass'], 'artisan_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawLength = clamp(options.jawLength, 0.80, 1.25, 1.0);
  const hasCardInsert = options.hasCardInsert !== undefined ? Boolean(options.hasCardInsert) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawLength, hasCardInsert, openAmount, nightMode, scale: scaleVal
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
    artisan_crimson: { grip: '#C93B4B', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', rubber: '#2E333B', card: '#FFF6E5', led: '#FF9E2C' },
    workshop_cobalt: { grip: '#2F6FD6', steel: '#C2CDD8', iron: '#343C46', brass: '#C9A86A', rubber: '#282D34', card: '#F2F6FA', led: '#00E5FF' },
    gilded_brass:    { grip: '#3B8C5A', steel: '#AEB9C4', iron: '#3B342E', brass: '#E2B44F', rubber: '#2C2926', card: '#FBF0D9', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const fulcrumY = 0.145 * S;
  const fulcrumZ = 0.040 * S;
  const handleLen = 0.280 * S;
  const jawLen = 0.180 * jawLength * S;
  const jawW = 0.036 * S;
  const rFulcrum = 0.036 * S;
  const rBolt = 0.017 * S;
  const rGrip = 0.019 * S;
  const rSteelCore = 0.013 * S;
  const rPunch = 0.013 * S;
  const rDie = 0.018 * S;
  const anvilTopY = fulcrumY + 0.004 * S;
  const openRad = openAmount * 0.30;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, fulcrumY, fulcrumZ, handleLen, jawLen, jawW,
    rFulcrum, rBolt, rGrip, rSteelCore, rPunch, rDie,
    anvilTopY, openRad, smooth, hasCard: hasCardInsert
  });

  const matSteel = makeMat('mat_pliers_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_pliers_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pliers_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_pliers_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_pliers_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCard = makeMat('mat_card_paper', 'cloth_accent', {
    color: pal.card, roughness: 0.82, metalness: 0.0
  });
  const matLed = makeMat('mat_pliers_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_crimson;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pliers_grip) matByName.mat_pliers_grip.color.set(p.grip);
    if (matByName.mat_pliers_steel) matByName.mat_pliers_steel.color.set(p.steel);
    if (matByName.mat_pliers_iron) matByName.mat_pliers_iron.color.set(p.iron);
    if (matByName.mat_pliers_brass) matByName.mat_pliers_brass.color.set(p.brass);
    if (matByName.mat_pliers_rubber) matByName.mat_pliers_rubber.color.set(p.rubber);
    if (matByName.mat_card_paper) matByName.mat_card_paper.color.set(p.card);
    if (matByName.mat_pliers_led) {
      matByName.mat_pliers_led.color.set(lHex);
      setDayEmissive(matByName.mat_pliers_led, lHex, 0.18);
      setNightEmissive(matByName.mat_pliers_led, lHex, 1.35);
    }
  });

  // ---- Lower Stationary Assembly (animGroup) ----
  const rearFootGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.008 * S, 2, L.smooth, 0.92);
  const rearFoot = markNamedPart(makeMesh('pliers_rear_foot', rearFootGeo, matRubber));
  rearFoot.position.set(0, 0.014 * S, L.fulcrumZ - L.handleLen + 0.018 * S);
  animGroup.add(rearFoot);
  rearFootGeo.dispose();

  const frontFootGeo = makeRoundedBox(0.068 * S, 0.032 * S, 0.084 * S, 0.009 * S, 2, L.smooth, 0.90);
  const frontFoot = markNamedPart(makeMesh('pliers_front_foot', frontFootGeo, matRubber));
  frontFoot.position.set(0, 0.016 * S, L.fulcrumZ - 0.024 * S);
  animGroup.add(frontFoot);
  frontFootGeo.dispose();

  const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.098 * S, 0.044 * S, 0.007 * S, 2, L.smooth, 0.88));
  const pedestal = markNamedPart(makeMesh('pliers_base_pedestal', pedestalGeo, matIron));
  pedestal.position.set(0, 0.068 * S, L.fulcrumZ - 0.022 * S);
  animGroup.add(pedestal);
  pedestalGeo.dispose();

  const lowerSpinePts = [
    [0, 0.028 * S, L.fulcrumZ - L.handleLen],
    [0, 0.040 * S, L.fulcrumZ - L.handleLen * 0.62],
    [0, 0.078 * S, L.fulcrumZ - L.handleLen * 0.28],
    [0, L.fulcrumY - 0.006 * S, L.fulcrumZ]
  ];
  const lowerSpineGeo = makeTaperedTube(lowerSpinePts, [L.rSteelCore * 0.85, L.rSteelCore, L.rSteelCore * 1.08, L.rSteelCore * 1.15], 16, 10, {
    profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
  });
  const lowerSpine = markNamedPart(makeMesh('pliers_lower_spine', lowerSpineGeo, matSteel));
  animGroup.add(lowerSpine);
  lowerSpineGeo.dispose();

  const lowerGripPts = [
    [0, 0.028 * S, L.fulcrumZ - L.handleLen - 0.006 * S],
    [0, 0.036 * S, L.fulcrumZ - L.handleLen * 0.72],
    [0, 0.056 * S, L.fulcrumZ - L.handleLen * 0.44],
    [0, 0.072 * S, L.fulcrumZ - L.handleLen * 0.30]
  ];
  const lowerGripGeo = makeTaperedTube(lowerGripPts, [L.rGrip * 0.90, L.rGrip * 1.05, L.rGrip * 0.98, L.rGrip * 0.92], 14, 12, {
    profile: 'round', aspect: 1.12, normalHint: [0, 1, 0], capEnds: true
  });
  const lowerGrip = markNamedPart(makeMesh('pliers_lower_grip', lowerGripGeo, matGrip));
  animGroup.add(lowerGrip);
  lowerGripGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, L.smooth));
  const lowerGuard = makeMesh('pliers_lower_guard', guardGeo, matIron);
  lowerGuard.position.set(0, 0.074 * S, L.fulcrumZ - L.handleLen * 0.29);
  lowerGuard.rotation.x = -0.32;
  animGroup.add(lowerGuard);

  // Lower Anvil Jaw (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u -> +Z, v -> +Y)
  const lowerJawPts = [
    [-0.024 * S, -0.028 * S],
    [L.jawLen * 0.62, -0.034 * S],
    [L.jawLen, -0.018 * S],
    [L.jawLen, -0.004 * S],
    [0.022 * S, -0.004 * S],
    [-0.024 * S, 0.014 * S]
  ];
  const lowerJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerJawPts, L.jawW, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const lowerJaw = markNamedPart(makeMesh('pliers_lower_jaw', lowerJawGeo, matSteel));
  lowerJaw.position.set(0, L.fulcrumY, L.fulcrumZ);
  animGroup.add(lowerJaw);
  lowerJawGeo.dispose();

  const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jawW + 0.014 * S, 0.010 * S, L.jawLen * 0.70, 0.003 * S, 2, L.smooth));
  const anvilPlate = markNamedPart(makeMesh('pliers_anvil_plate', anvilGeo, matBrass));
  anvilPlate.position.set(0, L.anvilTopY - 0.005 * S, L.fulcrumZ + L.jawLen * 0.56);
  animGroup.add(anvilPlate);
  anvilGeo.dispose();

  const dieRingGeo = makeLatheProfile([
    [0, 0], [L.rDie, 0], [L.rDie, 0.005 * S], [L.rDie * 0.62, 0.007 * S], [L.rDie * 0.45, 0.003 * S], [0, 0.003 * S]
  ], 16);
  const dieRing = makeMesh('pliers_anvil_die_ring', dieRingGeo, matIron);
  dieRing.position.set(0, L.anvilTopY - 0.001 * S, L.fulcrumZ + L.jawLen * 0.66);
  animGroup.add(dieRing);
  dieRingGeo.dispose();

  const chipTrayGeo = makeRecessedPanel(L.jawW * 1.24, 0.032 * S, L.jawLen * 0.56, 0.006 * S, 0.022 * S, 0.003 * S, { upAxis: '+y' });
  const chipTray = markNamedPart(makeMesh('pliers_chip_tray', chipTrayGeo, matIron));
  chipTray.position.set(0, L.fulcrumY - 0.044 * S, L.fulcrumZ + L.jawLen * 0.52);
  animGroup.add(chipTray);
  chipTrayGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, L.jawLen * 0.54, 0.0025 * S, 1, L.smooth));
  const depthRail = makeMesh('pliers_depth_rail', railGeo, matBrass);
  depthRail.position.set(-L.jawW * 0.5 - 0.008 * S, L.anvilTopY + 0.002 * S, L.fulcrumZ + L.jawLen * 0.50);
  animGroup.add(depthRail);
  railGeo.dispose();

  const thumbscrewGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.012 * S], [0.011 * S, 0.013 * S], [0.011 * S, 0.021 * S], [0.008 * S, 0.023 * S], [0, 0.023 * S]
  ], 12);
  const thumbscrew = makeMesh('pliers_depth_thumbscrew', thumbscrewGeo, matBrass);
  thumbscrew.rotation.z = Math.PI * 0.5;
  thumbscrew.position.set(-L.jawW * 0.5 - 0.008 * S, L.anvilTopY + 0.002 * S, L.fulcrumZ + L.jawLen * 0.44);
  animGroup.add(thumbscrew);
  thumbscrewGeo.dispose();

  // Central Fulcrum Cheek Bosses & Chunky Brass Pivot Bolt
  const cheekGeo = makeLatheProfile([
    [0, 0], [L.rFulcrum, 0], [L.rFulcrum, 0.008 * S], [L.rFulcrum * 0.86, 0.012 * S], [0, 0.012 * S]
  ], 18);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`pliers_fulcrum_cheek_${sideTag}`, cheekGeo, matIron);
    cheek.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cheek.position.set(sx * (L.jawW * 0.5 - 0.002 * S), L.fulcrumY, L.fulcrumZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const boltSpan = L.jawW + 0.032 * S;
  const boltGeo = makeLatheProfile([
    [0, -boltSpan * 0.5], [L.rBolt * 0.82, -boltSpan * 0.5], [L.rBolt, -boltSpan * 0.5 + 0.005 * S],
    [L.rBolt, boltSpan * 0.5 - 0.005 * S], [L.rBolt * 0.82, boltSpan * 0.5], [0, boltSpan * 0.5]
  ], 14);
  const pivotBolt = markNamedPart(makeMesh('pliers_pivot_bolt', boltGeo, matBrass));
  pivotBolt.rotation.z = Math.PI * 0.5;
  pivotBolt.position.set(0, L.fulcrumY, L.fulcrumZ);
  animGroup.add(pivotBolt);
  boltGeo.dispose();

  const slotCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.006 * S, L.rBolt * 1.5, 0.0015 * S, 1, L.smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`pliers_pivot_slot_${sideTag}`, slotCapGeo, matIron);
    cap.position.set(sx * (boltSpan * 0.5 + 0.001 * S), L.fulcrumY, L.fulcrumZ);
    animGroup.add(cap);
  }
  slotCapGeo.dispose();

  // Internal Curved Return Leaf Spring
  const springPts = [
    [0, 0.070 * S, L.fulcrumZ - L.handleLen * 0.34],
    [0, 0.095 * S, L.fulcrumZ - L.handleLen * 0.44],
    [0, 0.122 * S, L.fulcrumZ - L.handleLen * 0.36],
    [0, 0.136 * S, L.fulcrumZ - L.handleLen * 0.24]
  ];
  const springGeo = makeTaperedTube(springPts, [0.0045 * S, 0.004 * S, 0.004 * S, 0.0035 * S], 12, 8, {
    profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0], capEnds: true
  });
  const returnSpring = markNamedPart(makeMesh('pliers_return_spring', springGeo, matBrass));
  animGroup.add(returnSpring);
  springGeo.dispose();

  // Ruler / Gauge Spec Decal on Lower Jaw Side
  const matRulerDecal = makeCanvasDecal('mat_pliers_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2C96B';
    for (let i = 0; i <= 8; i++) {
      const tx = 20 + i * 26;
      const th = i % 2 === 0 ? 24 : 14;
      ctx2d.fillRect(tx, 6, 3, th);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MM · CARD DIE', w * 0.5, h - 14, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('pliers_ruler_decal', lowerJaw, matRulerDecal, [L.jawLen * 0.62, 0.022 * S], {
    face: '+x',
    offsetUV: [L.jawLen * 0.08, -0.004 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // ---- Optional Punched Card Insert (Structure Knob) ----
  if (L.hasCard) {
    const cardW = 0.132 * S;
    const cardH = 0.0045 * S;
    const cardD = 0.092 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, cardD, 0.0018 * S, 1, L.smooth);
    const cardMesh = markNamedPart(makeMesh('pliers_card_body', cardGeo, matCard));
    cardMesh.position.set(0.026 * S, L.anvilTopY + cardH * 0.5 + 0.0015 * S, L.fulcrumZ + L.jawLen * 0.72);
    cardMesh.rotation.y = 0.08;
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_card_art_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(22, 22, w - 44, 28);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CRAFT PASS #042', w * 0.5, 42, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.24, h * 0.68, 16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#3A414A';
      ctx2d.fillRect(w * 0.40, h * 0.58, w * 0.44, 6);
      ctx2d.fillRect(w * 0.40, h * 0.72, w * 0.34, 6);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('pliers_card_art_decal', cardMesh, matCardDecal, [cardW * 0.90, cardD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const chadGeo = makeLatheProfile([
      [0, 0], [L.rPunch * 0.75, 0], [L.rPunch * 0.75, 0.003 * S], [0, 0.003 * S]
    ], 12);
    const chadMesh = makeMesh('pliers_card_chad', chadGeo, matCard);
    chadMesh.position.set(0.004 * S, L.fulcrumY - 0.052 * S, L.fulcrumZ + L.jawLen * 0.54);
    animGroup.add(chadMesh);
    chadGeo.dispose();
  }

  // ---- Articulated Upper Lever & Punch Jaw (lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, L.fulcrumZ], {
    role: 'pliers_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-L.openRad, 0, 0] });

  const upperJawPts = [
    [-0.024 * S, -0.010 * S],
    [0.026 * S, 0.014 * S],
    [L.jawLen * 0.48, 0.024 * S],
    [L.jawLen, 0.022 * S],
    [L.jawLen, 0.054 * S],
    [L.jawLen * 0.55, 0.064 * S],
    [-0.024 * S, 0.036 * S]
  ];
  const upperJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperJawPts, L.jawW * 0.92, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const upperJaw = markNamedPart(makeMesh('pliers_upper_jaw', upperJawGeo, matSteel));
  leverOffset.add(upperJaw);
  upperJawGeo.dispose();

  const punchHousingGeo = makeLatheProfile([
    [0, 0], [L.rPunch * 1.45, 0], [L.rPunch * 1.45, 0.016 * S], [L.rPunch * 1.15, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const punchHousing = markNamedPart(makeMesh('pliers_punch_housing', punchHousingGeo, matIron));
  punchHousing.position.set(0, 0.050 * S, L.jawLen * 0.66);
  leverOffset.add(punchHousing);
  punchHousingGeo.dispose();

  const punchPinGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rPunch * 0.72, -0.014 * S], [L.rPunch * 0.85, -0.004 * S], [L.rPunch, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const punchPin = markNamedPart(makeMesh('pliers_punch_pin', punchPinGeo, matBrass));
  punchPin.position.set(0, 0.024 * S, L.jawLen * 0.66);
  leverOffset.add(punchPin);
  punchPinGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, L.smooth);
  const ledBezel = makeMesh('pliers_led_bezel', ledBezelGeo, matIron);
  ledBezel.position.set(0, 0.062 * S, L.jawLen * 0.34);
  leverOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  const alignmentLed = markNamedPart(makeMesh('pliers_alignment_led', ledGemGeo, matLed, false));
  alignmentLed.position.set(0, 0.069 * S, L.jawLen * 0.34);
  leverOffset.add(alignmentLed);
  ledGemGeo.dispose();

  const upperSpinePts = [
    [0, 0.014 * S, 0],
    [0, 0.032 * S, -L.handleLen * 0.26],
    [0, 0.042 * S, -L.handleLen * 0.60],
    [0, 0.016 * S, -L.handleLen]
  ];
  const upperSpineGeo = makeTaperedTube(upperSpinePts, [L.rSteelCore * 1.12, L.rSteelCore * 1.04, L.rSteelCore * 0.96, L.rSteelCore * 0.84], 16, 10, {
    profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
  });
  const upperSpine = markNamedPart(makeMesh('pliers_upper_spine', upperSpineGeo, matSteel));
  leverOffset.add(upperSpine);
  upperSpineGeo.dispose();

  const upperGripPts = [
    [0, 0.034 * S, -L.handleLen * 0.30],
    [0, 0.042 * S, -L.handleLen * 0.56],
    [0, 0.030 * S, -L.handleLen * 0.82],
    [0, 0.014 * S, -L.handleLen - 0.006 * S]
  ];
  const upperGripGeo = makeTaperedTube(upperGripPts, [L.rGrip * 0.92, L.rGrip * 1.04, L.rGrip * 0.98, L.rGrip * 0.88], 14, 12, {
    profile: 'round', aspect: 1.12, normalHint: [0, 1, 0], capEnds: true
  });
  const upperGrip = markNamedPart(makeMesh('pliers_upper_grip', upperGripGeo, matGrip));
  leverOffset.add(upperGrip);
  upperGripGeo.dispose();

  const upperGuard = makeMesh('pliers_upper_guard', guardGeo, matIron);
  upperGuard.position.set(0, 0.034 * S, -L.handleLen * 0.29);
  upperGuard.rotation.x = 0.22;
  leverOffset.add(upperGuard);
  guardGeo.dispose();

  const lanyardLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14);
  const lanyardLoop = makeMesh('pliers_lanyard_loop', lanyardLoopGeo, matBrass);
  lanyardLoop.rotation.y = Math.PI * 0.5;
  lanyardLoop.position.set(0, 0.012 * S, -L.handleLen - 0.018 * S);
  leverOffset.add(lanyardLoop);
  lanyardLoopGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.anvilTopY + 0.004 * S, L.fulcrumZ + L.jawLen * 0.64], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, 0.072 * S, L.jawLen * 0.66], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pliers_body',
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