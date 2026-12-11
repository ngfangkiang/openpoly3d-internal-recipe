// Asset: siege_oil_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Boiling siege oil cauldron on a stone hearth & timber A-frame trunnion stand with tilting pour lever.

export const meta = {
  id: 'siege_oil_cauldron',
  name: 'Siege Oil Cauldron',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'tilting_pour_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'cauldron', 'oil', 'trap', 'medieval', 'fire', 'battlement'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Boiling oil surface inside cauldron cavity for steam, bubbles, or flame VFX',
    top_stack: 'Upper rim center of the cauldron for lid or status VFX attachments',
    slot_1: 'Firebox ember bed center beneath the cauldron for roaring fire VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fortress_iron',
      options: ['fortress_iron', 'royal_brass', 'volcanic_obsidian']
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
      max: 0.46,
      step: 0.02
    },
    hasSplashShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pourTilt: {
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
      label: 'Fortress Battlement Cauldron',
      values: { colorway: 'fortress_iron', accentColor: '', cauldronRadius: 0.36, hasSplashShield: true, pourTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Watchtower Pot',
      values: { colorway: 'fortress_iron', accentColor: '', cauldronRadius: 0.28, hasSplashShield: false, pourTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Citadel Boiler',
      values: { colorway: 'royal_brass', accentColor: '', cauldronRadius: 0.46, hasSplashShield: true, pourTilt: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Siege Pour',
      values: { colorway: 'volcanic_obsidian', accentColor: '#FF6A1A', cauldronRadius: 0.38, hasSplashShield: true, pourTilt: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Hearth Alchemical Vat',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', cauldronRadius: 0.42, hasSplashShield: false, pourTilt: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'castle_pitch_barrel',
    'wall_mounted_brazier',
    'iron_portcullis_lever',
    'wooden_siege_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fortress_iron', 'royal_brass', 'volcanic_obsidian'], 'fortress_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.28, 0.46, 0.36);
  const hasSplashShield = options.hasSplashShield !== undefined ? Boolean(options.hasSplashShield) : true;
  const pourTilt = clamp(options.pourTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasSplashShield, pourTilt, nightMode, scale: scaleVal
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
    fortress_iron:     { stone: '#6E7580', wood: '#7E522E', iron: '#383F49', brass: '#D4A24C', oil: '#2B1B0E', ember: '#FF7A1A', grip: '#B83A3A' },
    royal_brass:       { stone: '#7C7A74', wood: '#6B3F22', iron: '#434954', brass: '#E3B448', oil: '#36200D', ember: '#FF9E2C', grip: '#2F6FD6' },
    volcanic_obsidian: { stone: '#4B4E57', wood: '#533827', iron: '#2B2F38', brass: '#C48A45', oil: '#24140B', ember: '#FF5722', grip: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.fortress_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rCauldron = cauldronRadius * S;
  const cauldronH = rCauldron * 1.42;
  const wallT = 0.036 * S;
  const plinthW = Math.max(1.24 * S, rCauldron * 3.10);
  const plinthD = Math.max(1.02 * S, rCauldron * 2.55);
  const plinthH = 0.14 * S;
  const rFirebox = rCauldron * 0.86;
  const fireboxH = 0.23 * S;
  const fireboxTopY = plinthH + fireboxH - 0.014 * S;
  const cauldronBotClear = 0.115 * S;
  const cauldronBotY = fireboxTopY + cauldronBotClear;
  const trunnionY = cauldronBotY + cauldronH * 0.56;
  const cauldronLocalBotY = -cauldronH * 0.56;
  const cauldronLocalTopY = cauldronH * 0.44;
  const oilLocalY = cauldronLocalTopY - 0.095 * S;
  const rOil = rCauldron * 0.86;
  const stanchionX = rCauldron + 0.115 * S;
  const stanchionFootZ = plinthD * 0.35;
  const rBucket = 0.115 * S;
  const bucketH = 0.24 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, rCauldron, cauldronH, wallT, plinthW, plinthD, plinthH,
    rFirebox, fireboxH, fireboxTopY, cauldronBotClear, cauldronBotY,
    trunnionY, cauldronLocalBotY, cauldronLocalTopY, oilLocalY, rOil,
    stanchionX, stanchionFootZ, rBucket, bucketH, smoothVal
  });

  const matStone = makeMat('mat_cauldron_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_cauldron_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.68, metalness: 0.02, microKind: 'leather'
  });
  const matOil = makeMat('mat_boiling_oil', 'primary_surface', {
    color: pal.oil, roughness: 0.11, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.42 : 0.06,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.06,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_firebox_ember', 'emissive_core', {
    color: emberHex, roughness: 0.26, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fortress_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cauldron_stone) matByName.mat_cauldron_stone.color.set(p.stone);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_cauldron_grip) matByName.mat_cauldron_grip.color.set(p.grip);
    if (matByName.mat_boiling_oil) {
      matByName.mat_boiling_oil.color.set(p.oil);
      setDayEmissive(matByName.mat_boiling_oil, eHex, 0.06);
      setNightEmissive(matByName.mat_boiling_oil, eHex, 0.42);
    }
    if (matByName.mat_firebox_ember) {
      matByName.mat_firebox_ember.color.set(eHex);
      setDayEmissive(matByName.mat_firebox_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_firebox_ember, eHex, 1.55);
    }
  });

  // 1. Stone Hearth Plinth & Forged Corner Anchor Shoes
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothVal, 0.95));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, 0.024 * S, L.plinthD - 0.14 * S, 0.008 * S, 1, 2.4));
  const stoneTrim = makeMesh('hearth_inner_pad', stoneTrimGeo, matIron);
  stoneTrim.position.set(0, L.plinthH + 0.006 * S, 0);
  animGroup.add(stoneTrim);
  stoneTrimGeo.dispose();

  const cornerShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.78, 0.11 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`hearth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerShoeGeo, matIron);
      shoe.position.set(sx * (L.plinthW * 0.5 - 0.044 * S), L.plinthH * 0.42, sz * (L.plinthD * 0.5 - 0.044 * S));
      animGroup.add(shoe);
    }
  }
  cornerShoeGeo.dispose();

  // 2. Iron Firebox Brazier, Vented Grate Ribs, Charred Logs & Glowing Ember Bed
  const fireboxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFirebox * 0.88, 0],
    [L.rFirebox * 0.94, L.fireboxH * 0.25],
    [L.rFirebox * 1.00, L.fireboxH * 0.86],
    [L.rFirebox * 1.06, L.fireboxH],
    [L.rFirebox * 0.92, L.fireboxH],
    [L.rFirebox * 0.86, L.fireboxH * 0.35],
    [0, L.fireboxH * 0.35]
  ], 18));
  const fireboxMesh = markNamedPart(makeMesh('firebox_brazier', fireboxGeo, matIron));
  fireboxMesh.position.set(0, L.plinthH - 0.014 * S, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.fireboxH * 0.88, 0.036 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`firebox_rib_${i + 1}`, ribGeo, matBrass);
    rib.position.set(Math.sin(ang) * L.rFirebox * 0.98, L.plinthH + L.fireboxH * 0.44, Math.cos(ang) * L.rFirebox * 0.98);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const emberMoundGeo = makeFaceted(makeSmoothBlob(L.rFirebox * 0.72, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 13
  }));
  const emberMound = markNamedPart(makeMesh('firebox_ember_bed', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, L.fireboxTopY - 0.038 * S, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const logGeo = makeRoundedBox(L.rFirebox * 1.25, 0.052 * S, 0.056 * S, 0.016 * S, 1, 2.2);
  for (const [li, ang, dy] of [[1, 0.35, 0.012], [2, -0.82, 0.024], [3, 1.42, 0.018]]) {
    const log = makeMesh(`firebox_log_${li}`, logGeo, matWood);
    log.position.set(0, L.fireboxTopY - 0.016 * S + dy * S, 0);
    log.rotation.set(0.08 * (li - 2), ang, 0.06 * (li - 2));
    animGroup.add(log);
  }
  logGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (const [ci, cx, cy, cz] of [[1, -0.10, 0.02, 0.08], [2, 0.11, 0.025, 0.05], [3, 0.0, 0.035, -0.09], [4, -0.06, 0.03, -0.04]]) {
    const coal = makeMesh(`firebox_coal_${ci}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, L.fireboxTopY - 0.008 * S + cy * S, cz * S);
    coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 3. Twin A-Frame Timber Stanchions, Iron Pillow-Block Bearings & Rear Cross-Brace
  const footAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.115 * S, 0.010 * S, 1, 2.6));
  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.105 * S, 0.145 * S, 0.016 * S, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.stanchionX;
    makeStrutBetween(
      `aframe_leg_${side}_front`,
      [xPos, L.plinthH - 0.012 * S, L.stanchionFootZ],
      [xPos, L.trunnionY + 0.006 * S, 0],
      [0.042 * S, 0.034 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `aframe_leg_${side}_rear`,
      [xPos, L.plinthH - 0.012 * S, -L.stanchionFootZ],
      [xPos, L.trunnionY + 0.006 * S, 0],
      [0.042 * S, 0.034 * S],
      matWood,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const midFrac = 0.40;
    const midY = L.plinthH + (L.trunnionY - L.plinthH) * midFrac;
    const midZ = L.stanchionFootZ * (1 - midFrac);
    makeStrutBetween(
      `aframe_brace_${side}`,
      [xPos, midY, -midZ],
      [xPos, midY, midZ],
      0.026 * S,
      matWood,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );

    for (const sz of [-1, 1]) {
      const fAnchor = makeMesh(`aframe_shoe_${side}_${sz > 0 ? 'f' : 'b'}`, footAnchorGeo, matIron);
      fAnchor.position.set(xPos, L.plinthH + 0.018 * S, sz * L.stanchionFootZ);
      animGroup.add(fAnchor);
    }

    const pillow = markNamedPart(makeMesh(`trunnion_bearing_${side}`, pillowGeo, matIron));
    pillow.position.set(xPos, L.trunnionY, 0);
    animGroup.add(pillow);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`trunnion_bolt_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(xPos, L.trunnionY + 0.052 * S, sz * 0.044 * S);
      animGroup.add(bolt);
    }
  }
  footAnchorGeo.dispose(); pillowGeo.dispose();

  // Rear Cross-Beam (Low & Clear of Tilting Cauldron Arc, Adds Back-3/4 Polish)
  const rearBeamY = L.plinthH + 0.145 * S;
  const rearBeamZ = -L.stanchionFootZ * 0.78;
  makeStrutBetween(
    'rear_cross_beam',
    [-L.stanchionX, rearBeamY, rearBeamZ],
    [L.stanchionX, rearBeamY, rearBeamZ],
    0.032 * S,
    matWood,
    { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  const rearGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.082 * S, 0.012 * S, 1, 2.5));
  const rearGusset = makeMesh('rear_beam_gusset', rearGussetGeo, matIron);
  rearGusset.position.set(0, rearBeamY, rearBeamZ);
  animGroup.add(rearGusset);
  rearGussetGeo.dispose();

  // 4. Right-Side Pouring Lever & Ratchet Cog (hinge_mechanism baseline: lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.stanchionX - 0.056 * S, L.trunnionY, 0], {
    role: 'pour_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 65] },
    defaultOpenRatio: pourTilt
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [pourTilt * 0.92, 0, 0] });

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.095 * S, 0.070 * S, 0.46),
    0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const cogMesh = markNamedPart(makeMesh('pour_ratchet_wheel', cogGeo, matBrass));
  leverOffset.add(cogMesh);
  cogGeo.dispose();

  makeStrutBetween(
    'pour_lever_arm',
    [-0.012 * S, 0, 0],
    [-0.038 * S, 0.31 * S, -0.075 * S],
    [0.022 * S, 0.016 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: leverOffset }
  );
  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.028 * S, 0.035 * S],
    [0.026 * S, 0.115 * S],
    [0.032 * S, 0.145 * S],
    [0, 0.155 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('pour_lever_grip', handleGeo, matGrip));
  leverGrip.position.set(-0.034 * S, 0.31 * S, -0.075 * S);
  leverGrip.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverGrip);
  handleGeo.dispose();

  // 5. Tilting Cast-Iron Cauldron, Pouring Spout, Boiling Oil & Riveted Band (cauldron_pivot)
  const cauldronPivot = markNamedPart(mountPivotAtLocal('cauldron_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'cauldron_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 70] },
    defaultOpenRatio: pourTilt
  }));
  const cauldronOffset = makeOffsetGroup(cauldronPivot, 'cauldron_tilt_offset', { rot: [pourTilt * 1.05, 0, 0] });

  const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cauldronLocalBotY],
    [L.rCauldron * 0.52, L.cauldronLocalBotY],
    [L.rCauldron * 0.86, L.cauldronLocalBotY + L.cauldronH * 0.16],
    [L.rCauldron * 1.00, L.cauldronLocalBotY + L.cauldronH * 0.44],
    [L.rCauldron * 0.94, L.cauldronLocalBotY + L.cauldronH * 0.80],
    [L.rCauldron * 1.05, L.cauldronLocalTopY - 0.028 * S],
    [L.rCauldron * 1.05, L.cauldronLocalTopY],
    [L.rCauldron * 0.90, L.cauldronLocalTopY],
    [L.rCauldron * 0.87, L.cauldronLocalTopY - 0.042 * S],
    [L.rCauldron * 0.90 - L.wallT, L.cauldronLocalBotY + L.cauldronH * 0.44],
    [L.rCauldron * 0.48, L.cauldronLocalBotY + L.wallT * 1.5],
    [0, L.cauldronLocalBotY + L.wallT * 1.5]
  ], 24));
  const potMesh = markNamedPart(makeMesh('cauldron_vessel', potGeo, matIron));
  cauldronOffset.add(potMesh);
  potGeo.dispose();

  // Equatorial Forged-Iron Band, Rivets & Trunnion Axles Bridging Into Bearings
  const hoopGeo = new THREE.TorusGeometry(L.rCauldron * 0.99, 0.022 * S, 8, 24);
  const hoopMesh = makeMesh('cauldron_belly_hoop', hoopGeo, matBrass);
  hoopMesh.rotation.x = Math.PI * 0.5;
  hoopMesh.position.set(0, -0.015 * S, 0);
  cauldronOffset.add(hoopMesh);
  hoopGeo.dispose();

  for (let ri = 0; ri < 8; ri++) {
    const ang = (ri / 8) * Math.PI * 2;
    if (Math.abs(Math.abs(Math.sin(ang)) - 1.0) < 0.15) continue;
    const riv = makeMesh(`cauldron_rivet_${ri + 1}`, boltGeo, matBrass);
    riv.position.set(Math.sin(ang) * (L.rCauldron * 1.01), -0.015 * S, Math.cos(ang) * (L.rCauldron * 1.01));
    cauldronOffset.add(riv);
  }

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `cauldron_trunnion_axle_${side}`,
      [sx * L.rCauldron * 0.84, 0, 0],
      [sx * (L.stanchionX + 0.055 * S), 0, 0],
      0.032 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 10, parent: cauldronOffset }
    );
  }

  // Front Pouring Spout (+Z)
  const spoutBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const spoutBase = markNamedPart(makeMesh('cauldron_pour_spout', spoutBaseGeo, matIron));
  spoutBase.position.set(0, L.cauldronLocalTopY - 0.030 * S, L.rCauldron * 0.98);
  spoutBase.rotation.x = 0.22;
  cauldronOffset.add(spoutBase);
  spoutBaseGeo.dispose();

  const spoutCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.15 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`cauldron_spout_cheek_${sx > 0 ? 'l' : 'r'}`, spoutCheekGeo, matBrass);
    cheek.position.set(sx * 0.062 * S, L.cauldronLocalTopY - 0.006 * S, L.rCauldron * 0.97);
    cheek.rotation.set(0.22, sx * -0.14, 0);
    cauldronOffset.add(cheek);
  }
  spoutCheekGeo.dispose();

  // Boiling Oil Surface & Bubbles (Top-Down Hero Focal)
  const oilGeo = makeLatheProfile([
    [0, L.oilLocalY - 0.03 * S],
    [L.rOil, L.oilLocalY - 0.02 * S],
    [L.rOil, L.oilLocalY],
    [L.rOil * 0.62, L.oilLocalY + 0.009 * S],
    [L.rOil * 0.28, L.oilLocalY + 0.003 * S],
    [0, L.oilLocalY + 0.010 * S]
  ], 20);
  const oilMesh = markNamedPart(makeMesh('cauldron_boiling_oil', oilGeo, matOil, false));
  cauldronOffset.add(oilMesh);
  oilGeo.dispose();

  for (const [bi, bx, bz, br] of [
    [1, -0.34, 0.22, 0.036],
    [2, 0.28, -0.26, 0.042],
    [3, 0.06, 0.36, 0.028],
    [4, -0.22, -0.30, 0.032],
    [5, 0.38, 0.12, 0.026],
    [6, -0.05, -0.04, 0.044]
  ]) {
    const bubGeo = new THREE.SphereGeometry(br * S, 10, 8);
    const bub = makeMesh(`oil_bubble_${bi}`, bubGeo, matOil, false);
    bub.position.set(bx * L.rOil, L.oilLocalY + br * 0.28 * S, bz * L.rOil);
    bub.scale.set(1.0, 0.72, 1.0);
    cauldronOffset.add(bub);
    bubGeo.dispose();
  }

  // 6. Optional Structure Knob: Front Heat/Splash Shield & Rear Counterweight
  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF7A1A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.52, w * 0.5, h - 22);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.52, w * 0.5, 22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOIL', w * 0.5, h * 0.54, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  if (hasSplashShield) {
    const shieldW = L.stanchionX * 1.56;
    const shieldH = 0.26 * S;
    const shieldY = L.plinthH + 0.19 * S;
    const shieldZ = L.stanchionFootZ + 0.036 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.032 * S, 0.010 * S, 2, 2.5));
    const shieldMesh = markNamedPart(makeMesh('front_splash_shield', shieldGeo, matIron));
    shieldMesh.position.set(0, shieldY, shieldZ);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.018 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.5));
    const shieldRim = makeMesh('front_splash_shield_rim', shieldRimGeo, matBrass);
    shieldRim.position.set(0, shieldY + shieldH * 0.5 - 0.006 * S, shieldZ);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `shield_bracket_${side}`,
        [sx * (shieldW * 0.44), shieldY, shieldZ - 0.01 * S],
        [sx * L.stanchionX, shieldY, L.stanchionFootZ * 0.68],
        0.016 * S,
        matIron,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      const stud = makeMesh(`shield_stud_${side}`, boltGeo, matBrass);
      stud.position.set(sx * (shieldW * 0.42), shieldY, shieldZ + 0.018 * S);
      animGroup.add(stud);
    }

    mountSurfaceDecal('siege_shield_crest', shieldMesh, matCrestDecal, [0.24 * S, 0.12 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    // Rear Counterweight Bar on Cauldron (-Z)
    const cwZ = -L.rCauldron - 0.085 * S;
    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.072 * S, 0.076 * S, 0.016 * S, 2, 2.5));
    const cwMesh = markNamedPart(makeMesh('cauldron_counterweight', cwGeo, matIron));
    cwMesh.position.set(0, -0.055 * S, cwZ);
    cauldronOffset.add(cwMesh);
    cwGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `counterweight_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.095 * S, -0.045 * S, -L.rCauldron * 0.88],
        [sx * 0.095 * S, -0.055 * S, cwZ],
        0.018 * S,
        matBrass,
        { embed: 0.016 * S, radialSeg: 8, parent: cauldronOffset }
      );
    }
  } else {
    mountSurfaceDecal('hearth_front_crest', plinthMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  boltGeo.dispose();

  // 7. Asymmetric Hero Accent: Pitch Supply Bucket & Iron Ladle (Sum-of-Radii Spaced on Hearth)
  const bucketX = L.stanchionX - 0.14 * S;
  const bucketZ = L.stanchionFootZ - 0.02 * S;
  const bucketGeo = makeLatheProfile([
    [0, 0],
    [L.rBucket * 0.78, 0],
    [L.rBucket, L.bucketH],
    [L.rBucket * 0.86, L.bucketH],
    [L.rBucket * 0.68, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const bucketMesh = markNamedPart(makeMesh('pitch_supply_bucket', bucketGeo, matWood));
  bucketMesh.position.set(bucketX, L.plinthH - 0.006 * S, bucketZ);
  bucketMesh.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  const bHoopGeo = new THREE.TorusGeometry(L.rBucket * 0.94, 0.009 * S, 6, 16);
  const bHoop = makeMesh('pitch_bucket_hoop', bHoopGeo, matIron);
  bHoop.rotation.x = Math.PI * 0.5;
  bHoop.position.set(bucketX, L.plinthH + L.bucketH * 0.72, bucketZ);
  animGroup.add(bHoop);
  bHoopGeo.dispose();

  const bPitchGeo = makeLatheProfile([
    [0, 0],
    [L.rBucket * 0.82, 0],
    [L.rBucket * 0.82, 0.016 * S],
    [0, 0.018 * S]
  ], 12);
  const bPitch = makeMesh('pitch_bucket_fill', bPitchGeo, matOil, false);
  bPitch.position.set(bucketX, L.plinthH + L.bucketH * 0.76, bucketZ);
  animGroup.add(bPitch);
  bPitchGeo.dispose();

  makeStrutBetween(
    'pitch_iron_ladle',
    [bucketX - 0.02 * S, L.plinthH + 0.05 * S, bucketZ],
    [bucketX + 0.075 * S, L.plinthH + L.bucketH + 0.16 * S, bucketZ + 0.03 * S],
    0.011 * S,
    matIron,
    { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', cauldronOffset, [0, L.oilLocalY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', cauldronOffset, [0, L.cauldronLocalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.fireboxTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_cauldron_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cauldronPivot, {
    name: 'col_siege_cauldron_pot',
    type: 'sphere',
    parentNode: cauldronPivot,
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