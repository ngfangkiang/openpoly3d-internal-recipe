// Asset: boiling_oil_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'boiling_oil_cauldron',
  name: 'Boiling Oil Cauldron',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'interactive_trap', 'tilting_mechanism', 'fire_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'cauldron', 'boiling_oil', 'trap', 'castle', 'medieval', 'fire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling oil surface inside cauldron for steam, bubbles, or alchemical VFX',
    top_stack: 'Front pouring spout lip for boiling oil stream or flame trail VFX',
    slot_1: 'Stone hearth firepit center beneath cauldron for fire and ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_siege',
      options: ['castle_siege', 'dungeon_alchemist', 'dwarven_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasSideAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Castle Siege Cauldron',
      values: { colorway: 'castle_siege', accentColor: '', cauldronRadius: 0.36, hasSideAccessories: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Battlement Pot',
      values: { colorway: 'castle_siege', accentColor: '', cauldronRadius: 0.28, hasSideAccessories: false, tiltAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Dwarven Vat',
      values: { colorway: 'dwarven_forge', accentColor: '', cauldronRadius: 0.44, hasSideAccessories: true, tiltAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alchemist Brew',
      values: { colorway: 'dungeon_alchemist', accentColor: '#39FF88', cauldronRadius: 0.38, hasSideAccessories: true, tiltAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pouring Rampart Kettle',
      values: { colorway: 'dwarven_forge', accentColor: '#FF9E2C', cauldronRadius: 0.34, hasSideAccessories: false, tiltAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'castle_brazier_stand',
    'iron_oil_barrel',
    'siege_fire_arrows_rack',
    'dungeon_floor_spike_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_siege', 'dungeon_alchemist', 'dwarven_forge'], 'castle_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.28, 0.44, 0.36);
  const hasSideAccessories = options.hasSideAccessories !== undefined ? Boolean(options.hasSideAccessories) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasSideAccessories, tiltAmount, nightMode, scale: scaleVal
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
    castle_siege: {
      iron: '#363D46',
      trim: '#C99642',
      stone: '#727882',
      wood: '#8A5B34',
      oil: '#2A190C',
      oilGlow: '#D96518',
      ember: '#FF761A'
    },
    dungeon_alchemist: {
      iron: '#2C323D',
      trim: '#9BA6B5',
      stone: '#58606A',
      wood: '#68462B',
      oil: '#183D24',
      oilGlow: '#2EE878',
      ember: '#39FF88'
    },
    dwarven_forge: {
      iron: '#424954',
      trim: '#E3B24C',
      stone: '#4C5058',
      wood: '#7A4926',
      oil: '#331E0C',
      oilGlow: '#F08A24',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_siege;
  const emberHex = resolveHex(accentColor, pal.ember);
  const oilGlowHex = resolveHex(accentColor, pal.oilGlow);

  const S = scaleVal;
  const rBelly = cauldronRadius * S;
  const rRim = rBelly * 0.90;
  const cauldronH = rBelly * 1.42;
  const hearthH = 0.22 * S;
  const rHearthOuter = rBelly + 0.20 * S;
  const rHearthInner = rBelly * 0.88;
  const trunnionY = hearthH + 0.56 * S + rBelly * 0.16;
  const standHalfX = rBelly + 0.085 * S;
  const standFootZ = 0.27 * S;
  const rimLocalY = cauldronH * 0.34;
  const botLocalY = -cauldronH * 0.66;
  const oilLocalY = rimLocalY - 0.058 * S;
  const kegRBelly = 0.155 * S;
  const kegH = 0.42 * S;
  const kegX = -(rHearthOuter + kegRBelly + 0.045 * S);
  const kegZ = -0.06 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, rBelly, rRim, cauldronH, hearthH, rHearthOuter, rHearthInner,
    trunnionY, standHalfX, standFootZ, rimLocalY, botLocalY, oilLocalY,
    kegRBelly, kegH, kegX, kegZ, smooth
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matCharred = makeMat('mat_hearth_charred', 'wood_natural', {
    color: '#2F2520', roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matOil = makeMat('mat_boiling_oil', 'secondary_trim', {
    color: pal.oil, roughness: 0.10, metalness: 0.12,
    emissive: oilGlowHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: oilGlowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: oilGlowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.26, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_siege;
    const eHex = rHex(applied.accentColor, p.ember);
    const oHex = rHex(applied.accentColor, p.oilGlow);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_boiling_oil) {
      matByName.mat_boiling_oil.color.set(p.oil);
      setDayEmissive(matByName.mat_boiling_oil, oHex, 0.20);
      setNightEmissive(matByName.mat_boiling_oil, oHex, 0.85);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
  });

  // 1. Octagonal Stone Hearth Plinth & Recessed Firepit Bowl
  const hearthPairs = [
    [0, 0],
    [L.rHearthOuter, 0],
    [L.rHearthOuter, L.hearthH * 0.42],
    [L.rHearthOuter - 0.024 * S, L.hearthH * 0.50],
    [L.rHearthOuter - 0.024 * S, L.hearthH * 0.92],
    [L.rHearthOuter - 0.042 * S, L.hearthH],
    [L.rHearthInner + 0.015 * S, L.hearthH],
    [L.rHearthInner, L.hearthH * 0.88],
    [L.rHearthInner * 0.92, L.hearthH * 0.36],
    [0, L.hearthH * 0.36]
  ];
  const hearthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(hearthPairs, 8)));
  const hearthMesh = markNamedPart(makeMesh('hearth_stone_plinth', hearthGeo, matStone));
  hearthMesh.rotation.y = Math.PI / 8;
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  // Iron hearth retaining band with chunky rivets
  const hearthBandPairs = [
    [L.rHearthOuter - 0.014 * S, L.hearthH * 0.56],
    [L.rHearthOuter - 0.002 * S, L.hearthH * 0.58],
    [L.rHearthOuter - 0.002 * S, L.hearthH * 0.82],
    [L.rHearthOuter - 0.014 * S, L.hearthH * 0.84],
    [L.rHearthOuter - 0.026 * S, L.hearthH * 0.82],
    [L.rHearthOuter - 0.026 * S, L.hearthH * 0.58],
    [L.rHearthOuter - 0.014 * S, L.hearthH * 0.56]
  ];
  const hearthBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(hearthBandPairs, 8)));
  const hearthBand = markNamedPart(makeMesh('hearth_iron_band', hearthBandGeo, matIron));
  hearthBand.rotation.y = Math.PI / 8;
  animGroup.add(hearthBand);
  hearthBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rPos = (L.rHearthOuter - 0.008 * S) * Math.cos(Math.PI / 8);
    const rv = makeMesh(`hearth_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(ang) * rPos, L.hearthH * 0.70, Math.cos(ang) * rPos);
    animGroup.add(rv);
  }

  // Front riveted siege heat-baffle shield & heraldic decal
  const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.19 * S, 0.028 * S, 0.010 * S, 2, L.smooth, 0.90));
  const shieldMesh = markNamedPart(makeMesh('hearth_front_shield', shieldGeo, matIron));
  const shieldZ = (L.rHearthOuter - 0.012 * S) * Math.cos(Math.PI / 8) + 0.010 * S;
  shieldMesh.position.set(0, L.hearthH * 0.58, shieldZ);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const matSiegeDecal = makeCanvasDecal('mat_siege_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF7A1A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.74, h * 0.44, w * 0.64, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.80, w * 0.36, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.26, h * 0.44, w * 0.5, h * 0.16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.62, h * 0.52, w * 0.56, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.72, w * 0.44, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.38, h * 0.52, w * 0.5, h * 0.34);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOT OIL', w * 0.5, h * 0.88, w - 36);
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.18 });
  mountSurfaceDecal('hearth_shield_emblem', shieldMesh, matSiegeDecal, [0.17 * S, 0.135 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Burning Coal Bed, Charred Logs & Glowing Ember Chunks
  const emberBedGeo = makeSmoothBlob(L.rHearthInner * 0.78, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.12, freq: 3.4,
    scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 13
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.hearthH * 0.52, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const logAng = (i / 4) * Math.PI + 0.35;
    const logLen = L.rHearthInner * 0.86;
    const logPts = [
      [-Math.cos(logAng) * logLen, L.hearthH * 0.46, -Math.sin(logAng) * logLen],
      [0, L.hearthH * 0.64 + (i % 2) * 0.032 * S, 0],
      [Math.cos(logAng) * logLen, L.hearthH * 0.48, Math.sin(logAng) * logLen]
    ];
    const logGeo = makeTaperedTube(logPts, [0.034 * S, 0.038 * S, 0.030 * S], 8, 7, { capEnds: true });
    const logMesh = makeMesh(`hearth_firelog_${i + 1}`, logGeo, matCharred);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const coalOffsets = [
    [-0.12, 0.06, 0.08], [0.11, 0.07, 0.09], [0.0, 0.09, -0.02],
    [-0.08, 0.05, -0.11], [0.13, 0.05, -0.08], [0.02, 0.06, 0.13]
  ];
  for (const [idx, [cx, cy, cz]] of coalOffsets.entries()) {
    const coal = makeMesh(`hearth_coal_${idx + 1}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, L.hearthH * 0.56 + cy * S, cz * S);
    coal.rotation.set(rand() * 2.2, rand() * 2.2, rand() * 2.2);
    coal.scale.set(1.0 + rand() * 0.3, 0.7 + rand() * 0.3, 1.0 + rand() * 0.3);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 3. Heavy Forged-Iron A-Frame Trunnion Stand (Left +X, Right -X) & Rear Cross-Brace
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const bearingGeo = new THREE.TorusGeometry(0.052 * S, 0.018 * S, 10, lodSeg(16, 10));
  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.028 * S, 0.038 * S], [0, 0.038 * S]
  ], 12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.standHalfX + 0.032 * S);
    const xTop = sx * L.standHalfX;

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const zFoot = sz * L.standFootZ;
      const fp = makeMesh(`stand_foot_${tag}_${zTag}`, footPlateGeo, matIron);
      fp.position.set(xBase, L.hearthH + 0.012 * S, zFoot);
      animGroup.add(fp);

      const bolt = makeMesh(`stand_foot_bolt_${tag}_${zTag}`, rivetGeo, matTrim);
      bolt.position.set(xBase, L.hearthH + 0.030 * S, zFoot);
      animGroup.add(bolt);

      makeStrutBetween(
        `stand_leg_${tag}_${zTag}`,
        [xBase, L.hearthH + 0.016 * S, zFoot],
        [xTop, L.trunnionY - 0.024 * S, sz * 0.030 * S],
        [0.028 * S, 0.022 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Horizontal A-frame crossbar
    makeStrutBetween(
      `stand_tie_${tag}`,
      [xBase - sx * 0.014 * S, L.hearthH + (L.trunnionY - L.hearthH) * 0.44, -L.standFootZ * 0.56],
      [xBase - sx * 0.014 * S, L.hearthH + (L.trunnionY - L.hearthH) * 0.44, L.standFootZ * 0.56],
      0.018 * S,
      matIron,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );

    // Trunnion bearing ring
    const bearing = markNamedPart(makeMesh(`stand_bearing_${tag}`, bearingGeo, matIron));
    bearing.rotation.y = Math.PI / 2;
    bearing.position.set(xTop, L.trunnionY, 0);
    animGroup.add(bearing);

    // Outer brass cap on left/right bearing
    if (sx < 0) {
      const cap = makeMesh('stand_bearing_cap_r', hubCapGeo, matTrim);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(xTop - 0.018 * S, L.trunnionY, 0);
      animGroup.add(cap);
    }
  }
  footPlateGeo.dispose();
  bearingGeo.dispose();
  hubCapGeo.dispose();

  // Rear architectural curved iron stabilizer brace (-Z) for rich back_34 view
  const rearBraceY = L.hearthH + (L.trunnionY - L.hearthH) * 0.44;
  const rearBraceZ = -(L.rBelly + 0.095 * S);
  const rearArchPts = [
    [-L.standHalfX - 0.015 * S, rearBraceY, -L.standFootZ * 0.52],
    [-L.standHalfX * 0.55, rearBraceY + 0.04 * S, rearBraceZ],
    [0, rearBraceY + 0.06 * S, rearBraceZ - 0.02 * S],
    [L.standHalfX * 0.55, rearBraceY + 0.04 * S, rearBraceZ],
    [L.standHalfX + 0.015 * S, rearBraceY, -L.standFootZ * 0.52]
  ];
  const rearArchGeo = makeTaperedTube(rearArchPts, 0.019 * S, 16, 8, { capEnds: true });
  const rearArch = markNamedPart(makeMesh('stand_rear_brace', rearArchGeo, matIron));
  animGroup.add(rearArch);
  rearArchGeo.dispose();

  // Rear iron fire-poker hanging from the back brace
  const pokerX = 0.14 * S;
  const pokerTopY = rearBraceY + 0.05 * S;
  const pokerBotY = L.hearthH + 0.04 * S;
  makeStrutBetween(
    'rear_fire_poker_shaft',
    [pokerX, pokerTopY, rearBraceZ - 0.015 * S],
    [pokerX, pokerBotY, rearBraceZ - 0.030 * S],
    0.009 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 7, parent: animGroup }
  );
  const pokerRing = makeMesh('rear_fire_poker_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matTrim);
  pokerRing.position.set(pokerX, pokerTopY + 0.018 * S, rearBraceZ - 0.012 * S);
  animGroup.add(pokerRing);

  // 4. Hinged Trunnion & Cauldron Pouring Assembly (`lever_pivot` -> `lever_tilt_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'pour_lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [tiltAmount * 0.72, 0, 0] });

  // Thick-walled cast-iron cauldron vessel (closed watertight lathe with hollow interior basin)
  const vesselPairs = [
    [0, L.botLocalY],
    [L.rBelly * 0.44, L.botLocalY + 0.024 * S],
    [L.rBelly * 0.84, L.botLocalY + L.cauldronH * 0.24],
    [L.rBelly, L.botLocalY + L.cauldronH * 0.52],
    [L.rBelly * 0.94, L.botLocalY + L.cauldronH * 0.78],
    [L.rRim * 0.95, L.rimLocalY - 0.045 * S],
    [L.rRim * 1.07, L.rimLocalY - 0.022 * S],
    [L.rRim * 1.07, L.rimLocalY],
    [L.rRim * 0.92, L.rimLocalY],
    [L.rRim * 0.86, L.rimLocalY - 0.032 * S],
    [L.rBelly * 0.84, L.oilLocalY - 0.045 * S],
    [0, L.oilLocalY - 0.050 * S]
  ];
  const vesselGeo = makeLatheProfile(vesselPairs, lodSeg(24, 16));
  const cauldronBody = markNamedPart(makeMesh('cauldron_vessel', vesselGeo, matIron));
  leverOffset.add(cauldronBody);
  vesselGeo.dispose();

  // Circumferential forged-iron reinforcement hoops + rivets on cauldron belly
  for (const [bIdx, by, br] of [[1, 0.0, L.rBelly + 0.010 * S], [2, L.rimLocalY - 0.085 * S, L.rRim * 0.97 + 0.008 * S]]) {
    const hoopGeo = new THREE.TorusGeometry(br, 0.015 * S, 8, lodSeg(24, 14));
    const hoop = makeMesh(`cauldron_hoop_${bIdx}`, hoopGeo, matTrim);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = by;
    leverOffset.add(hoop);
    hoopGeo.dispose();

    const rivCount = 8;
    for (let r = 0; r < rivCount; r++) {
      const a = (r / rivCount) * Math.PI * 2 + 0.39;
      const rv = makeMesh(`cauldron_hoop_rivet_${bIdx}_${r + 1}`, rivetGeo, matIron);
      rv.position.set(Math.cos(a) * (br + 0.010 * S), by, Math.sin(a) * (br + 0.010 * S));
      leverOffset.add(rv);
    }
  }

  // Front Pouring Spout (+Z lip)
  const spoutPts2D = [
    [-0.085 * S, 0.042 * S],
    [-0.055 * S, -0.026 * S],
    [0, -0.038 * S],
    [0.055 * S, -0.026 * S],
    [0.085 * S, 0.042 * S],
    [0.062 * S, 0.042 * S],
    [0.038 * S, -0.012 * S],
    [0, -0.020 * S],
    [-0.038 * S, -0.012 * S],
    [-0.062 * S, 0.042 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts2D, 0.145 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const spoutMesh = markNamedPart(makeMesh('cauldron_pour_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.rimLocalY - 0.022 * S, L.rRim + 0.036 * S);
  spoutMesh.rotation.x = 0.22;
  leverOffset.add(spoutMesh);
  spoutGeo.dispose();

  // Trunnion Axles bridging cauldron belly through both A-frame bearings
  makeStrutBetween(
    'cauldron_trunnion_shaft',
    [-(L.standHalfX + 0.025 * S), 0, 0],
    [L.standHalfX + 0.075 * S, 0, 0],
    0.026 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 10, parent: leverOffset }
  );

  // Side Tilting Ratchet Cog & Wooden Pouring Lever on +X side
  const cogPts = makeCogPoints(10, 0.095 * S, 0.068 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.024 * S, 0.005 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const cogMesh = markNamedPart(makeMesh('lever_ratchet_cog', cogGeo, matTrim));
  cogMesh.position.set(L.standHalfX + 0.048 * S, 0, 0);
  leverOffset.add(cogMesh);
  cogGeo.dispose();

  const leverX = L.standHalfX + 0.072 * S;
  const leverArmEnd = [leverX, 0.24 * S, -0.26 * S];
  makeStrutBetween(
    'pour_lever_arm',
    [leverX, 0, 0],
    leverArmEnd,
    [0.018 * S, 0.014 * S],
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: leverOffset }
  );

  const gripPairs = [
    [0, 0],
    [0.020 * S, 0],
    [0.026 * S, 0.04 * S],
    [0.024 * S, 0.12 * S],
    [0.028 * S, 0.16 * S],
    [0.018 * S, 0.18 * S],
    [0, 0.18 * S]
  ];
  const gripGeo = makeLatheProfile(gripPairs, 12);
  const leverGrip = markNamedPart(makeMesh('pour_lever_grip', gripGeo, matWood));
  leverGrip.rotation.z = -Math.PI / 2;
  leverGrip.position.set(leverArmEnd[0] - 0.012 * S, leverArmEnd[1], leverArmEnd[2]);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // Boiling Oil Surface & Glossy Bubbles (recessed inside cauldron rim)
  const rOil = L.rRim * 0.87;
  const oilPairs = [
    [0, 0.014 * S],
    [rOil * 0.26, 0.006 * S],
    [rOil * 0.52, 0.012 * S],
    [rOil * 0.78, 0.004 * S],
    [rOil, 0.008 * S],
    [rOil, -0.028 * S],
    [0, -0.028 * S]
  ];
  const oilGeo = makeLatheProfile(oilPairs, lodSeg(20, 14));
  const oilSurface = markNamedPart(makeMesh('boiling_oil_surface', oilGeo, matOil, false));
  oilSurface.position.set(0, L.oilLocalY, 0);
  leverOffset.add(oilSurface);
  oilGeo.dispose();

  const bubbleSpecs = [
    [0.04, 0.03, 0.046], [-0.11, 0.08, 0.038], [0.13, -0.06, 0.042],
    [-0.08, -0.11, 0.034], [0.02, 0.14, 0.030], [-0.16, -0.02, 0.026],
    [0.10, 0.10, 0.024]
  ];
  for (const [bIdx, [bx, bz, br]] of bubbleSpecs.entries()) {
    const scaledX = bx * (cauldronRadius / 0.36) * S;
    const scaledZ = bz * (cauldronRadius / 0.36) * S;
    const bGeo = new THREE.SphereGeometry(br * S, 10, 8);
    const bubble = makeMesh(`oil_bubble_${bIdx + 1}`, bGeo, matOil, false);
    bubble.scale.set(1.0, 0.72, 1.0);
    bubble.position.set(scaledX, L.oilLocalY + br * 0.22 * S, scaledZ);
    leverOffset.add(bubble);
    bGeo.dispose();
  }

  // 5. Optional Side Accessories (Reserve Oil Keg & Hooked Iron Skimming Ladle)
  if (hasSideAccessories) {
    const kegPairs = [
      [0, 0],
      [L.kegRBelly * 0.80, 0],
      [L.kegRBelly * 0.94, L.kegH * 0.25],
      [L.kegRBelly, L.kegH * 0.50],
      [L.kegRBelly * 0.94, L.kegH * 0.75],
      [L.kegRBelly * 0.80, L.kegH],
      [L.kegRBelly * 0.72, L.kegH],
      [L.kegRBelly * 0.72, L.kegH - 0.026 * S],
      [0, L.kegH - 0.026 * S]
    ];
    const kegGeo = makeLatheProfile(kegPairs, lodSeg(16, 12));
    const kegMesh = markNamedPart(makeMesh('reserve_oil_keg', kegGeo, matWood));
    kegMesh.position.set(L.kegX, 0, L.kegZ);
    animGroup.add(kegMesh);
    kegGeo.dispose();

    for (const [hIdx, hy, hr] of [[1, L.kegH * 0.18, L.kegRBelly * 0.90], [2, L.kegH * 0.82, L.kegRBelly * 0.90]]) {
      const kHoop = makeMesh(`oil_keg_hoop_${hIdx}`, new THREE.TorusGeometry(hr, 0.011 * S, 8, 16), matIron);
      kHoop.rotation.x = Math.PI / 2;
      kHoop.position.set(L.kegX, hy, L.kegZ);
      animGroup.add(kHoop);
    }

    const bungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const bung = makeMesh('oil_keg_bung', bungGeo, matTrim);
    bung.position.set(L.kegX + 0.03 * S, L.kegH - 0.014 * S, L.kegZ + 0.02 * S);
    animGroup.add(bung);
    bungGeo.dispose();

    // Iron skimming ladle hooked onto the -X A-frame crossbar
    const hookX = -(L.standHalfX + 0.048 * S);
    const hookY = L.hearthH + (L.trunnionY - L.hearthH) * 0.44;
    const hookZ = 0.09 * S;
    makeStrutBetween(
      'ladle_hang_bracket',
      [-(L.standHalfX + 0.012 * S), hookY, hookZ],
      [hookX, hookY + 0.018 * S, hookZ],
      0.010 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 7, parent: animGroup }
    );
    makeStrutBetween(
      'iron_ladle_handle',
      [hookX, hookY + 0.018 * S, hookZ],
      [hookX - 0.02 * S, L.hearthH + 0.09 * S, hookZ + 0.01 * S],
      0.009 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 7, parent: animGroup }
    );
    const ladleCupPairs = [
      [0, -0.042 * S],
      [0.036 * S, -0.032 * S],
      [0.052 * S, 0],
      [0.044 * S, 0],
      [0.030 * S, -0.026 * S],
      [0, -0.032 * S]
    ];
    const ladleCupGeo = makeLatheProfile(ladleCupPairs, 12);
    const ladleCup = markNamedPart(makeMesh('iron_ladle_cup', ladleCupGeo, matIron));
    ladleCup.position.set(hookX - 0.02 * S, L.hearthH + 0.09 * S, hookZ + 0.048 * S);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', leverOffset, [0, L.oilLocalY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, L.rimLocalY, L.rRim + 0.09 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.hearthH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cauldron_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cauldronBody, {
    name: 'col_cauldron_vessel',
    type: 'sphere',
    parentNode: leverOffset,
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