// Asset: rts_ore_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized RTS wheeled mining ore cart with hollow hopper, interactive brake/dump lever, rolling flanged wheels, lantern, and faceted ore load.

export const meta = {
  id: 'rts_ore_cart',
  name: 'RTS Ore Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'resource_hauler', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['rts', 'ore_cart', 'minecart', 'mining', 'resource', 'crafting', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow ore hopper cavity for resource pickups or glowing crystal cores',
    top_stack: 'Top center of the ore heap or hopper rim for stacking crates, satchels, or status signifiers',
    slot_1: 'Front tow clevis hitch point for linking minecart convoys or pulling props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gold_rush',
      options: ['gold_rush', 'iron_foundry', 'crystal_vein']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.26,
      max: 1.86,
      step: 0.15
    },
    hasOreLoad: {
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
      step: 0.2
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
      label: 'Gold Rush Ore Cart',
      values: { colorway: 'gold_rush', accentColor: '', cartLength: 1.56, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cart',
      values: { colorway: 'iron_foundry', accentColor: '', cartLength: 1.26, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Foundry Hauler',
      values: { colorway: 'iron_foundry', accentColor: '#FF9E2C', cartLength: 1.86, hasOreLoad: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Crystal Vein Cart',
      values: { colorway: 'crystal_vein', accentColor: '#00E5FF', cartLength: 1.56, hasOreLoad: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Empty Release Cart',
      values: { colorway: 'gold_rush', accentColor: '#FF3B6B', cartLength: 1.71, hasOreLoad: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rts_gold_ore_node',
    'mining_pickaxe_rack',
    'wooden_mine_track_straight',
    'refinery_smelter_furnace'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gold_rush', 'iron_foundry', 'crystal_vein'], 'gold_rush');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.26, 1.86, 1.56);
  const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasOreLoad, openAmount, nightMode, scale: scaleVal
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
    gold_rush: {
      wood: '#9C6B3F',
      iron: '#3A414A',
      brass: '#D4A24C',
      rubble: '#525964',
      ore: '#F2B83B',
      glow: '#FF9E2C',
      grip: '#C93B4B',
      badgeBg: '#3A281A',
      badgeLabel: 'ORE-01'
    },
    iron_foundry: {
      wood: '#6E4726',
      iron: '#333942',
      brass: '#B89352',
      rubble: '#3E434C',
      ore: '#FF7B29',
      glow: '#FF9E2C',
      grip: '#D4A24C',
      badgeBg: '#252B34',
      badgeLabel: 'FE-04'
    },
    crystal_vein: {
      wood: '#624A38',
      iron: '#363E4A',
      brass: '#B8C4D0',
      rubble: '#454D5A',
      ore: '#00E5FF',
      glow: '#00E5FF',
      grip: '#2F6FD6',
      badgeBg: '#1E293B',
      badgeLabel: 'CR-09'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gold_rush;
  const glowHex = resolveHex(accentColor, pal.glow);
  const oreHex = colorway === 'crystal_vein' ? glowHex : pal.ore;

  const S = scaleVal;
  const cartLen = cartLength * S;
  const rWheel = 0.22 * S;
  const wheelW = 0.082 * S;
  const trackHalfW = 0.42 * S;
  const axleZ = cartLen * 0.29;
  const railX = 0.27 * S;
  const railW = 0.072 * S;
  const railH = 0.082 * S;
  const railY = rWheel + 0.065 * S;
  const tubBotY = rWheel * 2 + 0.045 * S;
  const tubW = 0.96 * S;
  const tubH = 0.46 * S;
  const tubD = cartLen * 0.84;
  const tubTopY = tubBotY + tubH;
  const wallThick = 0.066 * S;
  const L = strictLayout({
    S, cartLen, rWheel, wheelW, trackHalfW, axleZ,
    railX, railW, railH, railY,
    tubBotY, tubW, tubH, tubD, tubTopY, wallThick,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matWheel = makeMat('mat_cart_wheel', 'metal_hardware', {
    color: '#464F5B', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubble = makeMat('mat_cart_rubble', 'stone_mineral', {
    color: pal.rubble, roughness: 0.88, metalness: 0.04
  });
  const matGrip = makeMat('mat_cart_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.06, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
  });
  const matOre = makeMat('mat_cart_ore', 'emissive_core', {
    color: oreHex, roughness: 0.16, metalness: 0.42, hdrMetalness: 0.78,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matLanternCore = makeMat('mat_cart_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gold_rush;
    const gHex = rHex(applied.accentColor, p.glow);
    const oHex = applied.colorway === 'crystal_vein' ? gHex : p.ore;
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_rubble) matByName.mat_cart_rubble.color.set(p.rubble);
    if (matByName.mat_cart_grip) matByName.mat_cart_grip.color.set(p.grip);
    if (matByName.mat_cart_ore) {
      matByName.mat_cart_ore.color.set(oHex);
      setDayEmissive(matByName.mat_cart_ore, gHex, 0.12);
      setNightEmissive(matByName.mat_cart_ore, gHex, 0.85);
    }
    if (matByName.mat_cart_lantern_core) {
      matByName.mat_cart_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_cart_lantern_core, gHex, 0.28);
      setNightEmissive(matByName.mat_cart_lantern_core, gHex, 1.65);
    }
  });

  // 1. Undercarriage Frame, Bolsters, Buffers & Tow Hitch
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.cartLen * 0.96, 0.012 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matIron);
    rail.position.set(sgn * L.railX, L.railY, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bolsterH = L.tubBotY - (L.railY + L.railH * 0.5) + 0.025 * S;
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW * 0.86, bolsterH, 0.095 * S, 0.014 * S, 2, L.smooth));
  for (const [bTag, bz] of [['f', L.axleZ * 0.72], ['m', 0], ['r', -L.axleZ * 0.72]]) {
    const bolster = makeMesh(`chassis_bolster_${bTag}`, bolsterGeo, matIron);
    bolster.position.set(0, L.railY + L.railH * 0.5 + bolsterH * 0.5 - 0.012 * S, bz);
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 + L.railW * 1.4, 0.10 * S, 0.075 * S, 0.014 * S, 2, L.smooth));
  const bufferCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0.056 * S, 0.055 * S], [0.056 * S, 0.082 * S], [0, 0.088 * S]
  ], 12);
  for (const [eTag, zSign] of [['front', 1], ['rear', -1]]) {
    const bumper = makeMesh(`chassis_bumper_${eTag}`, bumperGeo, matIron);
    bumper.position.set(0, L.railY + 0.005 * S, zSign * (L.cartLen * 0.49));
    animGroup.add(bumper);

    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`buffer_head_${eTag}_${sgn > 0 ? 'l' : 'r'}`, bufferCapGeo, matBrass);
      cap.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      cap.position.set(sgn * (L.railX - 0.02 * S), L.railY + 0.005 * S, zSign * (L.cartLen * 0.51));
      animGroup.add(cap);
    }
  }
  bumperGeo.dispose();
  bufferCapGeo.dispose();

  const hitchClevis = makeMesh('front_tow_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.095 * S, 0.012 * S, 1, 2.6)), matIron);
  hitchClevis.position.set(0, L.railY, L.cartLen * 0.525);
  const hitchRing = makeMesh('front_tow_ring', new THREE.TorusGeometry(0.055 * S, 0.014 * S, 8, 16), matBrass);
  hitchRing.rotation.x = Math.PI * 0.5;
  hitchRing.position.set(0, L.railY, L.cartLen * 0.585);
  animGroup.add(hitchClevis, hitchRing);

  // 2. Dual Axles, Pillow Blocks & 4 Rolling Flanged Minecart Wheels
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.11 * S, 0.014 * S, 1, 2.6));
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.42, -L.wheelW * 0.5],
    [L.rWheel * 0.42, -L.wheelW * 0.36],
    [L.rWheel * 0.80, -L.wheelW * 0.34],
    [L.rWheel * 0.84, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.24],
    [L.rWheel * 0.94, -L.wheelW * 0.22],
    [L.rWheel * 0.94, L.wheelW * 0.46],
    [L.rWheel * 0.80, L.wheelW * 0.46],
    [L.rWheel * 0.78, L.wheelW * 0.26],
    [L.rWheel * 0.36, L.wheelW * 0.28],
    [L.rWheel * 0.34, L.wheelW * 0.54],
    [0, L.wheelW * 0.54]
  ];
  const wheelRimGeoL = makeLatheProfile(wheelProfile, 20);
  wheelRimGeoL.rotateZ(-Math.PI * 0.5);
  const wheelRimGeoR = makeLatheProfile(wheelProfile, 20);
  wheelRimGeoR.rotateZ(Math.PI * 0.5);

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.52, L.rWheel * 1.48, 0.032 * S, 0.006 * S, 1, 2.6));
  const hubCapGeo = new THREE.CylinderGeometry(0.042 * S, 0.048 * S, 0.036 * S, 10);
  hubCapGeo.rotateZ(Math.PI * 0.5);

  for (const [aTag, zPos] of [['f', L.axleZ], ['r', -L.axleZ]]) {
    makeStrutBetween(`axle_shaft_${aTag}`, [-L.trackHalfW - 0.02 * S, L.rWheel, zPos], [L.trackHalfW + 0.02 * S, L.rWheel, zPos], 0.032 * S, matIron, { parent: animGroup });
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const bearing = makeMesh(`axle_bearing_${aTag}${side}`, bearingGeo, matIron);
      bearing.position.set(sgn * L.railX, L.rWheel + 0.02 * S, zPos);
      animGroup.add(bearing);

      const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, animGroup, [sgn * L.trackHalfW, L.rWheel, zPos], {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      }));
      const rim = makeMesh(`wheel_rim_${aTag}${side}`, sgn > 0 ? wheelRimGeoL : wheelRimGeoR, matWheel);
      wPivot.add(rim);

      for (let si = 0; si < 3; si++) {
        const spoke = makeMesh(`wheel_spoke_${aTag}${side}_${si}`, spokeGeo, matWheel);
        spoke.rotation.x = (si * Math.PI) / 3;
        wPivot.add(spoke);
      }

      const hub = makeMesh(`wheel_hub_${aTag}${side}`, hubCapGeo, matBrass);
      hub.position.set(sgn * (L.wheelW * 0.48), 0, 0);
      wPivot.add(hub);
    }
  }
  bearingGeo.dispose();
  wheelRimGeoL.dispose();
  wheelRimGeoR.dispose();
  spokeGeo.dispose();
  hubCapGeo.dispose();

  // 3. Hollow Reinforced Ore Hopper Tub, Top Rim Collar, Iron Ribs & Rivets
  const tubGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubD, L.wallThick, L.tubH * 0.78, 0.018 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('cart_hopper_tub', tubGeo, matWood));
  tubMesh.position.set(0, L.tubBotY + L.tubH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const rimH = 0.044 * S;
  const rimThick = 0.082 * S;
  const rimEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW + 0.044 * S, rimH, rimThick, 0.012 * S, 2, L.smooth));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.tubD - rimThick + 0.012 * S, 0.012 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const endBar = makeMesh(`hopper_rim_${sgn > 0 ? 'f' : 'b'}`, rimEndGeo, matIron);
    endBar.position.set(0, L.tubTopY + rimH * 0.42, sgn * (L.tubD * 0.5 - rimThick * 0.34));
    const sideBar = makeMesh(`hopper_rim_${sgn > 0 ? 'l' : 'r'}`, rimSideGeo, matIron);
    sideBar.position.set(sgn * (L.tubW * 0.5 - rimThick * 0.34), L.tubTopY + rimH * 0.42, 0);
    animGroup.add(endBar, sideBar);
  }
  rimEndGeo.dispose();
  rimSideGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.tubH - 0.032 * S, 0.062 * S, 0.008 * S, 1, 2.8));
  const endRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.tubH - 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (const [rIdx, rz] of [[1, -L.tubD * 0.34], [2, 0], [3, L.tubD * 0.34]]) {
      const rib = makeMesh(`hopper_rib_${tag}_${rIdx}`, sideRibGeo, matIron);
      rib.position.set(sgn * (L.tubW * 0.5 + 0.010 * S), L.tubBotY + L.tubH * 0.5, rz);
      animGroup.add(rib);

      for (const ry of [L.tubBotY + L.tubH * 0.22, L.tubBotY + L.tubH * 0.78]) {
        const riv = makeMesh(`hopper_rivet_${tag}_${rIdx}_${ry > L.tubBotY + L.tubH * 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sgn * (L.tubW * 0.5 + 0.025 * S), ry, rz);
        animGroup.add(riv);
      }
    }

    const endTag = sgn > 0 ? 'f' : 'b';
    for (const [eIdx, ex] of [[1, -L.tubW * 0.30], [2, L.tubW * 0.30]]) {
      const eRib = makeMesh(`hopper_end_rib_${endTag}_${eIdx}`, endRibGeo, matIron);
      eRib.position.set(ex, L.tubBotY + L.tubH * 0.5, sgn * (L.tubD * 0.5 + 0.010 * S));
      animGroup.add(eRib);

      const eRiv = makeMesh(`hopper_end_rivet_${endTag}_${eIdx}`, rivetGeo, matBrass);
      eRiv.position.set(ex, L.tubBotY + L.tubH * 0.76, sgn * (L.tubD * 0.5 + 0.025 * S));
      animGroup.add(eRiv);
    }
  }
  sideRibGeo.dispose();
  endRibGeo.dispose();
  rivetGeo.dispose();

  // Front Faction / Ore Grade Plate Decal
  const matBadge = makeCanvasDecal('mat_cart_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.ore;
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.5 - 22);
    ctx2d.lineTo(68, h * 0.5);
    ctx2d.lineTo(46, h * 0.5 + 22);
    ctx2d.lineTo(24, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.badgeLabel, 84, h * 0.5 + 2, w - 104);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('cart_front_badge', tubMesh, matBadge, [0.34 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Heaped Ore Rubble Mound & Faceted Hero Ore Chunks (Structure Knob)
  if (hasOreLoad) {
    const moundGeo = makeSmoothBlob(0.42 * S, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2,
      scaleX: (L.tubW - 0.16 * S) / (0.84 * S),
      scaleY: 0.48,
      scaleZ: (L.tubD - 0.18 * S) / (0.84 * S),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('cart_ore_rubble_mound', moundGeo, matRubble));
    mound.position.set(0, L.tubBotY + L.tubH * 0.78, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const oreSpecs = [
      [0.00, 0.21, 0.04, 0.145],
      [-0.20, 0.14, 0.24, 0.115],
      [0.21, 0.13, 0.20, 0.110],
      [-0.22, 0.12, -0.22, 0.115],
      [0.19, 0.14, -0.24, 0.120],
      [0.02, 0.11, 0.34, 0.095],
      [-0.04, 0.12, -0.35, 0.100],
      [0.25, 0.09, -0.02, 0.092],
      [-0.26, 0.09, 0.02, 0.090]
    ];
    for (let oi = 0; oi < oreSpecs.length; oi++) {
      const [ox, oy, oz, rOre] = oreSpecs[oi];
      const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rOre * S, 0)));
      const chunk = makeMesh(`cart_ore_chunk_${oi + 1}`, chunkGeo, matOre);
      chunk.position.set(ox * S, L.tubTopY + oy * S - 0.06 * S, oz * (L.tubD / (1.31 * S)) * S);
      chunk.rotation.set(0.35 * oi + (rand() - 0.5) * 0.4, 0.8 * oi, 0.25 * oi);
      chunk.scale.set(1.0 + (oi % 2) * 0.18, 0.85 + (oi % 3) * 0.15, 0.92 + ((oi + 1) % 2) * 0.18);
      animGroup.add(chunk);
      chunkGeo.dispose();
    }
  }

  // 5. Interactive Brake / Dump Release Lever (hinge_mechanism Primary Joint)
  const leverX = L.tubW * 0.5 + 0.062 * S;
  const leverY = L.tubBotY + 0.04 * S;
  const leverZ = 0.10 * S;

  const quadrantPts = [
    [-0.14 * S, 0], [0.14 * S, 0], [0.12 * S, 0.12 * S],
    [0.05 * S, 0.17 * S], [-0.05 * S, 0.17 * S], [-0.12 * S, 0.12 * S]
  ];
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(quadrantPts, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const quadrant = markNamedPart(makeMesh('lever_quadrant_plate', quadrantGeo, matBrass));
  quadrant.position.set(L.tubW * 0.5 + 0.026 * S, leverY + 0.01 * S, leverZ);
  animGroup.add(quadrant);
  quadrantGeo.dispose();

  makeStrutBetween('lever_mount_pin', [L.tubW * 0.5 - 0.02 * S, leverY, leverZ], [leverX + 0.015 * S, leverY, leverZ], 0.022 * S, matIron, { parent: animGroup });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ], {
    role: 'lever_pull',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-50, 10] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.72, 0, 0] });

  const leverArm = makeMesh('lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.42 * S, 0.030 * S, 0.006 * S, 1, 2.8)), matIron);
  leverArm.position.set(0, 0.21 * S, 0);
  const leverCollar = makeMesh('lever_collar', new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.036 * S, 10), matBrass);
  leverCollar.position.set(0, 0.39 * S, 0);
  const leverGrip = makeMesh('lever_grip_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.044 * S, 0.016 * S, 2, 2.4)), matGrip);
  leverGrip.position.set(0.030 * S, 0.425 * S, 0);
  leverOffset.add(leverArm, leverCollar, leverGrip);

  // 6. Rear Worker Push-Bar, Front-Left Brass Mining Lantern & Right-Side Holstered Pickaxe (4-View Polish & Asymmetry)
  const pushZ = -L.tubD * 0.5 - 0.17 * S;
  const pushY = L.tubTopY + 0.11 * S;
  for (const sgn of [-1, 1]) {
    const px = sgn * (L.tubW * 0.36);
    makeStrutBetween(`push_bar_strut_${sgn > 0 ? 'l' : 'r'}`, [px, L.tubTopY - 0.06 * S, -L.tubD * 0.5 + 0.01 * S], [px, pushY, pushZ], 0.020 * S, matIron, { parent: animGroup });
  }
  const pushHandleGeo = new THREE.CylinderGeometry(0.025 * S, 0.025 * S, L.tubW * 0.80, 12);
  pushHandleGeo.rotateZ(Math.PI * 0.5);
  const pushHandle = markNamedPart(makeMesh('cart_push_handlebar', pushHandleGeo, matWood));
  pushHandle.position.set(0, pushY, pushZ);
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.029 * S, 0.029 * S, 0.042 * S, 10);
  ferruleGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const fer = makeMesh(`push_bar_ferrule_${sgn > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    fer.position.set(sgn * (L.tubW * 0.40), pushY, pushZ);
    animGroup.add(fer);
  }
  ferruleGeo.dispose();

  // Front-Left (+X, +Z) Brass Mining Lantern
  const lx = L.tubW * 0.48;
  const lz = L.tubD * 0.52;
  const hookGeo = makeTaperedTube([
    [L.tubW * 0.44, L.tubTopY - 0.08 * S, L.tubD * 0.44],
    [L.tubW * 0.48, L.tubTopY + 0.16 * S, L.tubD * 0.48],
    [lx, L.tubTopY + 0.25 * S, lz],
    [lx, L.tubTopY + 0.20 * S, lz]
  ], 0.015 * S, 12, 8);
  const lanternHook = makeMesh('lantern_gooseneck', hookGeo, matIron);
  animGroup.add(lanternHook);
  hookGeo.dispose();

  const lanY = L.tubTopY + 0.10 * S;
  const lanCapGeo = makeLatheProfile([[0, 0.068 * S], [0.028 * S, 0.062 * S], [0.072 * S, 0.012 * S], [0.072 * S, 0], [0, 0]], 12);
  const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
  lanCap.position.set(lx, lanY + 0.046 * S, lz);
  const lanBase = makeMesh('lantern_base', new THREE.CylinderGeometry(0.064 * S, 0.072 * S, 0.032 * S, 12), matBrass);
  lanBase.position.set(lx, lanY - 0.062 * S, lz);
  const lanGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(0.052 * S, 0.048 * S, 0.098 * S, 12), matGlass, false);
  lanGlass.position.set(lx, lanY, lz);
  const lanCore = makeMesh('lantern_flame_core', new THREE.OctahedronGeometry(0.030 * S, 1), matLanternCore, false);
  lanCore.position.set(lx, lanY - 0.005 * S, lz);
  animGroup.add(lanCap, lanBase, lanGlass, lanCore);
  lanCapGeo.dispose();

  // Right-Side (-X) Holstered Mining Pickaxe
  const pickX = -L.tubW * 0.5 - 0.052 * S;
  const pickY = L.tubBotY + L.tubH * 0.56;
  const pickHandleGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.68 * S, 10);
  pickHandleGeo.rotateX(Math.PI * 0.5);
  const pickHandle = markNamedPart(makeMesh('holstered_pickaxe_handle', pickHandleGeo, matWood));
  pickHandle.position.set(pickX, pickY, -0.02 * S);
  const pickHeadGeo = makeTaperedTube([
    [0, -0.18 * S, -0.04 * S],
    [0, -0.07 * S, 0.01 * S],
    [0, 0, 0.02 * S],
    [0, 0.07 * S, 0.01 * S],
    [0, 0.18 * S, -0.04 * S]
  ], [0.007 * S, 0.024 * S, 0.030 * S, 0.024 * S, 0.007 * S], 10, 6);
  const pickHead = makeMesh('holstered_pickaxe_head', pickHeadGeo, matIron);
  pickHead.position.set(pickX, pickY, 0.28 * S);
  animGroup.add(pickHandle, pickHead);
  pickHandleGeo.dispose();
  pickHeadGeo.dispose();

  for (const [cIdx, cz] of [[1, -0.20 * S], [2, 0.16 * S]]) {
    makeStrutBetween(`pickaxe_clasp_${cIdx}`, [-L.tubW * 0.5 + 0.01 * S, pickY, cz], [pickX, pickY, cz], 0.014 * S, matBrass, { parent: animGroup });
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.tubBotY + L.tubH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.tubTopY + (hasOreLoad ? 0.18 * S : 0.04 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.railY, L.cartLen * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_rts_ore_cart',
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