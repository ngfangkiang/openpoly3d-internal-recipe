// Asset: bbq_grill_cart | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Unified Vinyl Chibi
// Outdoor BBQ grill cart with hollow firebox, hinged vaulted hood, smokestack, wheels & prep shelves.

export const meta = {
  id: 'bbq_grill_cart',
  name: 'Outdoor BBQ Grill Cart',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bbq', 'grill', 'cart', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the cast-iron cooking grate for steaks, skewers, or sizzle VFX',
    slot_1: 'Side prep shelf surface for plates, spices, or utensils',
    slot_2: 'Lower slatted storage shelf for charcoal bags or coolers',
    top_stack: 'Crown of the grill hood when closed for small props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_enamel',
      options: ['crimson_enamel', 'matte_charcoal', 'sage_camper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.12,
      step: 0.04
    },
    hasSideShelves: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Backyard Grill',
      values: { colorway: 'crimson_enamel', accentColor: '', cartWidth: 0.86, hasSideShelves: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charcoal Cart',
      values: { colorway: 'matte_charcoal', accentColor: '', cartWidth: 0.66, hasSideShelves: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Campfire Pitmaster',
      values: { colorway: 'sage_camper', accentColor: '', cartWidth: 1.10, hasSideShelves: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Glowing Embers',
      values: { colorway: 'crimson_enamel', accentColor: '#FF6B1A', cartWidth: 0.90, hasSideShelves: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Trailhead Smoker',
      values: { colorway: 'sage_camper', accentColor: '#FF9E2C', cartWidth: 1.02, hasSideShelves: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_propane_tank',
    'bbq_tongs_spatula_set',
    'wooden_picnic_table',
    'camp_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_enamel', 'matte_charcoal', 'sage_camper'], 'crimson_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.66, 1.12, 0.86);
  const hasSideShelves = options.hasSideShelves !== undefined ? Boolean(options.hasSideShelves) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasSideShelves, openAmount, nightMode, scale: scaleVal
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
    crimson_enamel: { enamel: '#C93B4B', enamelRough: 0.28, frame: '#2E343E', wood: '#9C6B3F', steel: '#C2CDD8', brass: '#D4A24C', ember: '#FF6B1A', tank: '#E8EDF2' },
    matte_charcoal: { enamel: '#3A414A', enamelRough: 0.44, frame: '#242930', wood: '#8A5B34', steel: '#B8C4D0', brass: '#D4A24C', ember: '#FF7B24', tank: '#D6DEE6' },
    sage_camper:    { enamel: '#3B8C5A', enamelRough: 0.32, frame: '#2E343E', wood: '#A47448', steel: '#C6D0DA', brass: '#DFB054', ember: '#FF9E2C', tank: '#EFE8D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_enamel;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const fireboxW = cartWidth * S;
  const fireboxD = 0.52 * S;
  const fireboxH = 0.25 * S;
  const grateY = 0.84 * S;
  const fireboxBotY = grateY - fireboxH;
  const fireboxMidY = fireboxBotY + fireboxH * 0.5;
  const lidH = 0.13 * S;
  const lidArchH = 0.13 * S;
  const lidHingeY = grateY;
  const lidHingeZ = -fireboxD * 0.5;
  const rWheel = 0.115 * S;
  const wheelThick = 0.052 * S;
  const rLeg = 0.020 * S;
  const footH = 0.036 * S;
  const legX = fireboxW * 0.43;
  const legZ = fireboxD * 0.41;
  const wheelX = legX + rLeg + wheelThick * 0.5 + 0.014 * S;
  const lowerShelfY = 0.23 * S;
  const shelfW = 0.28 * S;
  const shelfY = grateY - 0.048 * S;
  const rChimney = 0.036 * S;
  const rTank = 0.125 * S;
  const tankH = 0.30 * S;
  const rGauge = 0.044 * S;
  const rKnob = 0.025 * S;
  const rBottle = 0.028 * S;
  const smooth = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, fireboxW, fireboxD, fireboxH, grateY, fireboxBotY, fireboxMidY,
    lidH, lidArchH, lidHingeY, lidHingeZ, rWheel, wheelThick, rLeg, footH,
    legX, legZ, wheelX, lowerShelfY, shelfW, shelfY, rChimney, rTank, tankH,
    rGauge, rKnob, rBottle, smooth, hasSideShelves
  });

  const matEnamel = makeMat('mat_grill_enamel', 'primary_surface', {
    color: pal.enamel, roughness: pal.enamelRough, metalness: 0.16,
    clearcoat: 0.42, clearcoatRoughness: 0.18, hdrMetalness: 0.30
  });
  const matFrame = makeMat('mat_grill_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_grill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_grill_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matTank = makeMat('mat_grill_tank', 'secondary_trim', {
    color: pal.tank, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.45
  });
  const matCharcoal = makeMat('mat_grill_charcoal', 'stone_mineral', {
    color: '#28262A', roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: emberHex, roughness: 0.26, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_grill_glass', 'glass_clear', {
    color: '#D4EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matFood = makeMat('mat_grill_food', 'organic_skin', {
    color: '#7A3E24', roughness: 0.62, metalness: 0.02
  });
  const matSauceRed = makeMat('mat_grill_sauce_red', 'cloth_accent', {
    color: '#D63838', roughness: 0.38, metalness: 0.04
  });
  const matSauceGold = makeMat('mat_grill_sauce_gold', 'cloth_accent', {
    color: '#EAB32E', roughness: 0.38, metalness: 0.04
  });

  const matGaugeDecal = makeCanvasDecal('mat_grill_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.32, Math.PI * 0.18);
    ctx2d.stroke();

    for (let i = 0; i <= 8; i++) {
      const ang = -Math.PI * 1.18 + (i / 8) * Math.PI * 1.36;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E343E';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.62, cy + Math.sin(ang) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2E343E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BBQ °F', cx, cy + rad * 0.48, w * 0.55);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2E343E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFCF87', nightEmissiveIntensity: 0.65
  });

  const matBadgeDecal = makeCanvasDecal('mat_grill_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAME PRO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_enamel;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grill_enamel) {
      matByName.mat_grill_enamel.color.set(p.enamel);
      matByName.mat_grill_enamel.roughness = p.enamelRough;
    }
    if (matByName.mat_grill_frame) matByName.mat_grill_frame.color.set(p.frame);
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_steel) matByName.mat_grill_steel.color.set(p.steel);
    if (matByName.mat_grill_brass) matByName.mat_grill_brass.color.set(p.brass);
    if (matByName.mat_grill_tank) matByName.mat_grill_tank.color.set(p.tank);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grill_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_grill_ember, eHex, 1.50);
    }
    if (matByName.mat_grill_gauge_decal) {
      setDayEmissive(matByName.mat_grill_gauge_decal, '#FFF6E5', 0.04);
      setNightEmissive(matByName.mat_grill_gauge_decal, '#FFCF87', 0.65);
    }
  });

  // 1. Tubular Cart Frame, Rubber Feet & Rear Axle
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, L.footH * 0.5], [0.026 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.legX;

    // Front leg resting on rubber foot at y = 0
    const foot = makeMesh(`cart_foot_f_${tag}`, footGeo, matRubber);
    foot.position.set(xPos, 0, L.legZ);
    animGroup.add(foot);

    makeStrutBetween(`cart_leg_f_${tag}`, [xPos, L.footH * 0.7, L.legZ], [xPos, L.fireboxBotY + 0.025 * S, L.legZ], L.rLeg, matFrame, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
    // Rear leg ending at rear axle hub y = rWheel
    makeStrutBetween(`cart_leg_b_${tag}`, [xPos, L.rWheel, -L.legZ], [xPos, L.fireboxBotY + 0.025 * S, -L.legZ], L.rLeg, matFrame, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });

    // Side rails at lower shelf & upper firebox collar
    makeStrutBetween(`cart_rail_low_${tag}`, [xPos, L.lowerShelfY, -L.legZ], [xPos, L.lowerShelfY, L.legZ], L.rLeg * 0.82, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`cart_rail_top_${tag}`, [xPos, L.fireboxBotY - 0.012 * S, -L.legZ], [xPos, L.fireboxBotY - 0.012 * S, L.legZ], L.rLeg * 0.82, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  }
  footGeo.dispose();

  // Cross rails (front & rear) + solid rear steel axle shaft
  makeStrutBetween('cart_rail_low_f', [-L.legX, L.lowerShelfY, L.legZ], [L.legX, L.lowerShelfY, L.legZ], L.rLeg * 0.82, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cart_rail_low_b', [-L.legX, L.lowerShelfY, -L.legZ], [L.legX, L.lowerShelfY, -L.legZ], L.rLeg * 0.82, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cart_rail_top_f', [-L.legX, L.fireboxBotY - 0.012 * S, L.legZ], [L.legX, L.fireboxBotY - 0.012 * S, L.legZ], L.rLeg * 0.82, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cart_rail_top_b', [-L.legX, L.fireboxBotY - 0.012 * S, -L.legZ], [L.legX, L.fireboxBotY - 0.012 * S, -L.legZ], L.rLeg * 0.82, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
  markNamedPart(makeStrutBetween('rear_axle_shaft', [-L.wheelX, L.rWheel, -L.legZ], [L.wheelX, L.rWheel, -L.legZ], 0.015 * S, matSteel, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }));

  // Lower slatted wooden shelf
  const lowSlatCount = 5;
  const lowSlatW = L.legX * 2 - 0.024 * S;
  const lowSlatSpanD = L.legZ * 2 - 0.02 * S;
  const lowSlatD = (lowSlatSpanD / lowSlatCount) - 0.010 * S;
  const lowSlatGeo = makeRoundedBox(lowSlatW, 0.022 * S, lowSlatD, 0.006 * S, 2, L.smooth);
  for (let i = 0; i < lowSlatCount; i++) {
    const zOff = -lowSlatSpanD * 0.5 + (i + 0.5) * (lowSlatSpanD / lowSlatCount);
    const slat = makeMesh(`lower_shelf_slat_${i + 1}`, lowSlatGeo, matWood);
    slat.position.set(0, L.lowerShelfY + L.rLeg * 0.82 + 0.008 * S, zOff);
    animGroup.add(slat);
  }
  lowSlatGeo.dispose();
  const lowShelfTopY = L.lowerShelfY + L.rLeg * 0.82 + 0.019 * S;

  // 2. Articulated Rear Wheels (Zeroed Pivots, Axle along X)
  const tireGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.5],
    [L.rWheel * 0.72, -L.wheelThick * 0.5],
    [L.rWheel * 0.94, -L.wheelThick * 0.44],
    [L.rWheel, -L.wheelThick * 0.24],
    [L.rWheel, L.wheelThick * 0.24],
    [L.rWheel * 0.94, L.wheelThick * 0.44],
    [L.rWheel * 0.72, L.wheelThick * 0.5],
    [0, L.wheelThick * 0.5]
  ], 18);
  const rimGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.54],
    [L.rWheel * 0.62, -L.wheelThick * 0.54],
    [L.rWheel * 0.66, -L.wheelThick * 0.42],
    [L.rWheel * 0.66, L.wheelThick * 0.42],
    [L.rWheel * 0.62, L.wheelThick * 0.54],
    [0, L.wheelThick * 0.54]
  ], 14);
  const hubCapGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.024 * S, 0.016 * S], [0, 0.020 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, -L.legZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const tire = makeMesh(`wheel_tire_${tag}`, tireGeo, matRubber);
    tire.rotation.z = Math.PI * 0.5;
    wPivot.add(tire);

    const rim = makeMesh(`wheel_rim_${tag}`, rimGeo, matSteel);
    rim.rotation.z = Math.PI * 0.5;
    wPivot.add(rim);

    const cap = makeMesh(`wheel_cap_${tag}`, hubCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * L.wheelThick * 0.52, 0, 0);
    wPivot.add(cap);
  }
  tireGeo.dispose(); rimGeo.dispose(); hubCapGeo.dispose();

  // 3. Asymmetric Lower Shelf Props: Propane Tank (-X) + Braided Gas Line + Charcoal Tin (+X)
  const tankX = -L.legX * 0.42;
  const tankZ = -0.02 * S;
  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.78, 0],
    [L.rTank * 0.84, 0.024 * S],
    [L.rTank, 0.065 * S],
    [L.rTank, L.tankH * 0.74],
    [L.rTank * 0.86, L.tankH * 0.90],
    [L.rTank * 0.36, L.tankH],
    [0, L.tankH]
  ], 18);
  const tankMesh = markNamedPart(makeMesh('propane_tank', tankGeo, matTank));
  tankMesh.position.set(tankX, lowShelfTopY - 0.004 * S, tankZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const tankCollar = makeMesh('propane_collar', new THREE.TorusGeometry(L.rTank * 0.48, 0.011 * S, 8, 16), matSteel);
  tankCollar.rotation.x = Math.PI * 0.5;
  tankCollar.position.set(tankX, lowShelfTopY + L.tankH + 0.022 * S, tankZ);
  animGroup.add(tankCollar);

  const valveGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0.032 * S, 0.044 * S], [0.032 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const valveMesh = makeMesh('propane_valve', valveGeo, matBrass);
  valveMesh.position.set(tankX, lowShelfTopY + L.tankH - 0.004 * S, tankZ);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const hoseGeo = makeTaperedTube([
    [tankX + 0.016 * S, lowShelfTopY + L.tankH + 0.030 * S, tankZ],
    [tankX + 0.075 * S, lowShelfTopY + L.tankH + 0.045 * S, tankZ - 0.04 * S],
    [tankX + 0.065 * S, L.fireboxBotY - 0.04 * S, tankZ - 0.02 * S],
    [tankX + 0.040 * S, L.fireboxBotY + 0.018 * S, tankZ]
  ], 0.010 * S, 14, 8);
  const hoseMesh = makeMesh('propane_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // Counter-balance charcoal / wood-chip tin on +X side of lower shelf
  const tinX = L.legX * 0.48;
  const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.016 * S, 2, L.smooth));
  const tinMesh = makeMesh('charcoal_caddy_tin', tinGeo, matFrame);
  tinMesh.position.set(tinX, lowShelfTopY + 0.066 * S, 0.03 * S);
  tinMesh.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(tinMesh);
  tinGeo.dispose();

  // 4. Hollow Firebox Basin, Control Fascia, Glowing Embers, Grate & Food
  const fireboxGeo = makeRecessedPanel(L.fireboxW, L.fireboxH, L.fireboxD, 0.036 * S, L.fireboxH * 0.74, 0.018 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matEnamel));
  fireboxMesh.position.set(0, L.fireboxMidY, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  // Front stainless control fascia
  const fasciaW = L.fireboxW * 0.88;
  const fasciaH = L.fireboxH * 0.56;
  const fasciaD = 0.030 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.010 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('control_fascia', fasciaGeo, matSteel));
  fasciaMesh.position.set(0, L.fireboxMidY + 0.012 * S, L.fireboxD * 0.5 + fasciaD * 0.35);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  mountSurfaceDecal('grill_brand_badge', fireboxMesh, matBadgeDecal, [0.22 * S, 0.064 * S], {
    face: '+z',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3 Control Knobs + Indicator LEDs + Piezo Igniter
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.05, 0.010 * S], [L.rKnob * 0.88, 0.014 * S],
    [L.rKnob * 0.84, 0.032 * S], [0, 0.034 * S]
  ], 12);
  const knobPointerGeo = makeRoundedBox(0.008 * S, L.rKnob * 1.35, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const knobZ = L.fireboxD * 0.5 + fasciaD * 0.82;
  const knobSpread = fasciaW * 0.24;

  for (const [kIdx, kx] of [-knobSpread, 0, knobSpread].entries()) {
    const knob = makeMesh(`burner_knob_${kIdx + 1}`, knobGeo, matSteel);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.fireboxMidY + 0.006 * S, knobZ);
    animGroup.add(knob);

    const ptr = makeMesh(`burner_knob_ptr_${kIdx + 1}`, knobPointerGeo, matBrass);
    ptr.position.set(kx, L.fireboxMidY + 0.006 * S, knobZ + 0.030 * S);
    ptr.rotation.z = (kIdx - 1) * 0.45;
    animGroup.add(ptr);

    const led = makeMesh(`burner_led_${kIdx + 1}`, ledGeo, matEmber, false);
    led.position.set(kx, L.fireboxMidY + fasciaH * 0.34, knobZ + 0.004 * S);
    animGroup.add(led);
  }
  knobGeo.dispose(); knobPointerGeo.dispose(); ledGeo.dispose();

  const igniterGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.022 * S], [0, 0.024 * S]], 10);
  const igniter = makeMesh('piezo_igniter', igniterGeo, matSauceRed);
  igniter.rotation.x = Math.PI * 0.5;
  igniter.position.set(fasciaW * 0.40, L.fireboxMidY + 0.006 * S, knobZ);
  animGroup.add(igniter);
  igniterGeo.dispose();

  // Rear vent louver bar (back_34 detail)
  const rearVentGeo = makeRecessedPanel(L.fireboxW * 0.56, 0.068 * S, 0.022 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = makeMesh('firebox_rear_vent', rearVentGeo, matFrame);
  rearVent.position.set(0, L.fireboxMidY, -L.fireboxD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // Charcoal mound + glowing ember coals inside hollow firebox
  const coalMoundGeo = makeSmoothBlob(L.fireboxW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.72, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('charcoal_bed', coalMoundGeo, matCharcoal));
  coalMound.position.set(0, L.fireboxBotY + 0.072 * S, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const emberSpots = [
    [-0.22, 0.02, -0.05], [-0.11, 0.03, 0.06], [0.0, 0.035, -0.02],
    [0.12, 0.028, 0.05], [0.22, 0.022, -0.04], [-0.05, 0.025, -0.08], [0.08, 0.026, -0.07]
  ];
  for (const [ei, [ex, ey, ez]] of emberSpots.entries()) {
    const emb = makeMesh(`ember_coal_${ei + 1}`, emberGeo, matEmber, false);
    emb.position.set(ex * L.fireboxW, L.fireboxBotY + 0.095 * S + ey * S, ez * S);
    emb.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  // Cast-iron cooking grate bars
  const innerW = L.fireboxW - 0.088 * S;
  const innerD = L.fireboxD - 0.088 * S;
  const grateBarCount = 9;
  const grateBarGeo = makeRoundedBox(0.014 * S, 0.012 * S, innerD, 0.004 * S, 1, 2.4);
  for (let i = 0; i < grateBarCount; i++) {
    const gx = -innerW * 0.46 + (i / (grateBarCount - 1)) * innerW * 0.92;
    const bar = makeMesh(`grill_grate_bar_${i + 1}`, grateBarGeo, matFrame);
    bar.position.set(gx, L.grateY - 0.014 * S, 0);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const grateCrossGeo = makeRoundedBox(innerW, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const cross = makeMesh(`grill_grate_cross_${sz > 0 ? 'f' : 'b'}`, grateCrossGeo, matFrame);
    cross.position.set(0, L.grateY - 0.018 * S, sz * innerD * 0.44);
    animGroup.add(cross);
  }
  grateCrossGeo.dispose();

  // Sizzling patties & corn on the grate
  const pattyGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.012 * S], [0.056 * S, 0.024 * S], [0, 0.026 * S]
  ], 14);
  for (const [pi, [px, pz]] of [[-0.14 * L.fireboxW, 0.04 * S], [0.04 * L.fireboxW, -0.04 * S]].entries()) {
    const patty = makeMesh(`grill_patty_${pi + 1}`, pattyGeo, matFood);
    patty.position.set(px, L.grateY - 0.008 * S, pz);
    animGroup.add(patty);
  }
  pattyGeo.dispose();

  const cornGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.008 * S], [0.024 * S, 0.04 * S], [0.024 * S, 0.10 * S], [0.016 * S, 0.13 * S], [0, 0.136 * S]
  ], 10);
  const corn = makeMesh('grill_corn_cob', cornGeo, matSauceGold);
  corn.rotation.z = Math.PI * 0.5;
  corn.rotation.y = 0.28;
  corn.position.set(0.24 * L.fireboxW, L.grateY + 0.012 * S, 0.04 * S);
  animGroup.add(corn);
  cornGeo.dispose();

  // 5. Hinged Vaulted Grill Hood (Zeroed Rest Pose lid_pivot + Hollow Shell + Thermometer + Chimney)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.fireboxW, L.fireboxW * 0.96, L.lidH, L.fireboxD, L.fireboxD * 0.92, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('grill_hood_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.fireboxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin brushed steel edge bands (hollow so zero interior clipping)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.042 * S, 0.044 * S, L.lidH + 0.012 * S,
    L.fireboxD + 0.016 * S, L.fireboxD * 0.92 + 0.016 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const sx of [-1, 1]) {
    const band = makeMesh(`hood_band_${sx > 0 ? 'l' : 'r'}`, lidBandGeo, matSteel);
    band.position.set(sx * (L.fireboxW * 0.5 - 0.022 * S), L.lidH * 0.5, L.fireboxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Twin rear brass hinge knuckles
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    knuckle.position.set(sx * L.fireboxW * 0.30, 0, -0.008 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Cool-touch front oak lid handle + curved standoffs
  const handleSpan = L.fireboxW * 0.56;
  const handleZ = L.fireboxD + 0.068 * S;
  const handleY = L.lidH * 0.42;
  for (const sx of [-1, 1]) {
    makeStrutBetween(`lid_handle_arm_${sx > 0 ? 'l' : 'r'}`, [sx * handleSpan * 0.46, handleY, L.fireboxD - 0.012 * S], [sx * handleSpan * 0.46, handleY, handleZ], 0.012 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: lidOffset });
  }
  const handleGripGeo = makeLatheProfile([
    [0, -handleSpan * 0.52],
    [0.016 * S, -handleSpan * 0.52],
    [0.022 * S, -handleSpan * 0.44],
    [0.022 * S, handleSpan * 0.44],
    [0.016 * S, handleSpan * 0.52],
    [0, handleSpan * 0.52]
  ], 12);
  const handleGrip = markNamedPart(makeMesh('lid_handle_grip', handleGripGeo, matWood));
  handleGrip.rotation.z = Math.PI * 0.5;
  handleGrip.position.set(0, handleY, handleZ);
  lidOffset.add(handleGrip);
  handleGripGeo.dispose();

  // Center front round thermometer gauge + circular decal + glass lens
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge * 1.04, 0.012 * S], [L.rGauge * 0.94, 0.024 * S], [0, 0.024 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('hood_thermometer', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5 - 0.22;
  gaugeBezel.position.set(0, L.lidH + L.lidArchH * 0.46, L.fireboxD * 0.93);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('hood_thermometer_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBezel
  });

  const gaugeGlassGeo = makeLatheProfile([[0, 0], [L.rGauge * 0.86, 0], [L.rGauge * 0.82, 0.008 * S], [0, 0.011 * S]], 14);
  const gaugeGlass = makeMesh('hood_thermometer_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(0, 0.024 * S, 0);
  gaugeBezel.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // Asymmetric Smokestack Chimney on -X hood crown (rotates cleanly with hood)
  const chimX = -L.fireboxW * 0.34;
  const chimBaseY = L.lidH + L.lidArchH * 0.62;
  const chimZ = L.fireboxD * 0.36;
  const chimGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rChimney * 1.32, -0.02 * S],
    [L.rChimney * 1.32, 0.022 * S],
    [L.rChimney, 0.032 * S],
    [L.rChimney, 0.20 * S],
    [L.rChimney * 1.12, 0.21 * S],
    [0, 0.21 * S]
  ], 14);
  const chimMesh = markNamedPart(makeMesh('grill_smokestack', chimGeo, matSteel));
  chimMesh.position.set(chimX, chimBaseY, chimZ);
  lidOffset.add(chimMesh);
  chimGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rChimney * 1.65, 0], [L.rChimney * 1.55, 0.016 * S], [0.014 * S, 0.056 * S], [0, 0.058 * S]
  ], 14);
  const chimCap = makeMesh('smokestack_cap', capGeo, matFrame);
  chimCap.position.set(chimX, chimBaseY + 0.235 * S, chimZ);
  lidOffset.add(chimCap);
  capGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`smokestack_post_${sx > 0 ? 'l' : 'r'}`, [chimX + sx * L.rChimney * 0.72, chimBaseY + 0.195 * S, chimZ], [chimX + sx * L.rChimney * 0.72, chimBaseY + 0.242 * S, chimZ], 0.006 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: lidOffset });
  }

  // 6. Side Prep Shelves, Utensils & Condiments (Structure Toggle) or Compact Push Handle
  if (L.hasSideShelves) {
    const slatCount = 4;
    const shelfD = L.fireboxD * 0.84;
    const slatD = (shelfD / slatCount) - 0.009 * S;
    const sideSlatGeo = makeRoundedBox(L.shelfW - 0.02 * S, 0.020 * S, slatD, 0.005 * S, 2, L.smooth);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const innerX = sx * (L.fireboxW * 0.5 - 0.008 * S);
      const outerX = sx * (L.fireboxW * 0.5 + L.shelfW);
      const midX = sx * (L.fireboxW * 0.5 + L.shelfW * 0.5);

      for (const sz of [-1, 1]) {
        const zBar = sz * shelfD * 0.44;
        makeStrutBetween(`shelf_arm_${tag}_${sz > 0 ? 'f' : 'b'}`, [innerX, L.shelfY, zBar], [outerX, L.shelfY, zBar], 0.013 * S, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`shelf_brace_${tag}_${sz > 0 ? 'f' : 'b'}`, [sx * L.legX, L.fireboxBotY - 0.14 * S, sz * L.legZ], [outerX - sx * 0.04 * S, L.shelfY, zBar], 0.011 * S, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
      }
      makeStrutBetween(`shelf_outer_rail_${tag}`, [outerX, L.shelfY, -shelfD * 0.44], [outerX, L.shelfY, shelfD * 0.44], 0.013 * S, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

      for (let i = 0; i < slatCount; i++) {
        const zOff = -shelfD * 0.5 + (i + 0.5) * (shelfD / slatCount);
        const slat = makeMesh(`side_shelf_${tag}_slat_${i + 1}`, sideSlatGeo, matWood);
        slat.position.set(midX, L.shelfY + 0.018 * S, zOff);
        animGroup.add(slat);
      }
    }
    sideSlatGeo.dispose();

    const shelfTopY = L.shelfY + 0.028 * S;

    // Right (-X) Shelf Props: Condiment Squeeze Bottles + Cutting Board
    const rightMidX = -(L.fireboxW * 0.5 + L.shelfW * 0.5);
    const boardGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.22 * S, 0.006 * S, 2, L.smooth);
    const boardMesh = makeMesh('prep_cutting_board', boardGeo, matWood);
    boardMesh.position.set(rightMidX, shelfTopY + 0.007 * S, 0.05 * S);
    boardMesh.rotation.y = 0.08;
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle, 0], [L.rBottle * 1.04, 0.085 * S], [L.rBottle * 0.72, 0.112 * S],
      [L.rBottle * 0.45, 0.120 * S], [L.rBottle * 0.16, 0.152 * S], [0, 0.154 * S]
    ], 12);
    const bbqBottle = makeMesh('bottle_bbq_sauce', bottleGeo, matSauceRed);
    bbqBottle.position.set(rightMidX - 0.042 * S, shelfTopY - 0.002 * S, -0.12 * S);
    animGroup.add(bbqBottle);

    const mustardBottle = makeMesh('bottle_mustard', bottleGeo, matSauceGold);
    mustardBottle.position.set(rightMidX + 0.042 * S, shelfTopY - 0.002 * S, -0.10 * S);
    animGroup.add(mustardBottle);
    bottleGeo.dispose();

    // Left (+X) Shelf Front Utensil Rail + Hanging Spatula & Tongs
    const leftInnerX = L.fireboxW * 0.5 + 0.02 * S;
    const leftOuterX = L.fireboxW * 0.5 + L.shelfW - 0.02 * S;
    const railZ = shelfD * 0.44 + 0.036 * S;
    makeStrutBetween('utensil_rail_bar', [leftInnerX, L.shelfY, railZ], [leftOuterX, L.shelfY, railZ], 0.009 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('utensil_rail_post_1', [leftInnerX + 0.02 * S, L.shelfY, shelfD * 0.44], [leftInnerX + 0.02 * S, L.shelfY, railZ], 0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('utensil_rail_post_2', [leftOuterX - 0.02 * S, L.shelfY, shelfD * 0.44], [leftOuterX - 0.02 * S, L.shelfY, railZ], 0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });

    const spatX = (leftInnerX + leftOuterX) * 0.5 - 0.045 * S;
    const spatHandle = makeMesh('bbq_spatula_handle', makeRoundedBox(0.022 * S, 0.11 * S, 0.016 * S, 0.006 * S, 1, 2.4), matWood);
    spatHandle.position.set(spatX, L.shelfY - 0.06 * S, railZ + 0.012 * S);
    animGroup.add(spatHandle);
    makeStrutBetween('bbq_spatula_neck', [spatX, L.shelfY - 0.10 * S, railZ + 0.012 * S], [spatX, L.shelfY - 0.21 * S, railZ + 0.012 * S], 0.006 * S, matSteel, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
    const spatBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.028 * S, 0.042 * S], [0.028 * S, 0.042 * S], [0.034 * S, -0.042 * S], [-0.034 * S, -0.042 * S]],
      0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const spatBlade = makeMesh('bbq_spatula_blade', spatBladeGeo, matSteel);
    spatBlade.position.set(spatX, L.shelfY - 0.24 * S, railZ + 0.012 * S);
    animGroup.add(spatBlade);
    spatBladeGeo.dispose();

    const tongX = (leftInnerX + leftOuterX) * 0.5 + 0.045 * S;
    const tongGeo = makeTaperedTube([
      [tongX - 0.020 * S, L.shelfY - 0.24 * S, railZ + 0.012 * S],
      [tongX - 0.012 * S, L.shelfY - 0.11 * S, railZ + 0.012 * S],
      [tongX, L.shelfY - 0.015 * S, railZ + 0.012 * S],
      [tongX + 0.012 * S, L.shelfY - 0.11 * S, railZ + 0.012 * S],
      [tongX + 0.020 * S, L.shelfY - 0.24 * S, railZ + 0.012 * S]
    ], 0.007 * S, 16, 6);
    const tongMesh = makeMesh('bbq_tongs', tongGeo, matSteel);
    animGroup.add(tongMesh);
    tongGeo.dispose();
  } else {
    // Compact side push-handle bar on +X when side shelves are omitted
    const pushGeo = makeTaperedTube([
      [L.fireboxW * 0.5 - 0.012 * S, L.shelfY, -L.fireboxD * 0.30],
      [L.fireboxW * 0.5 + 0.075 * S, L.shelfY, -L.fireboxD * 0.30],
      [L.fireboxW * 0.5 + 0.075 * S, L.shelfY, L.fireboxD * 0.30],
      [L.fireboxW * 0.5 - 0.012 * S, L.shelfY, L.fireboxD * 0.30]
    ], 0.013 * S, 16, 8);
    const pushHandle = markNamedPart(makeMesh('cart_push_handle', pushGeo, matSteel));
    animGroup.add(pushHandle);
    pushGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.grateY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    L.hasSideShelves ? (L.fireboxW * 0.5 + L.shelfW * 0.5) : 0,
    L.hasSideShelves ? (L.shelfY + 0.028 * S) : (lowShelfTopY + 0.01 * S),
    0
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, lowShelfTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.fireboxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_grill_cart_body',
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