// Asset: rts_ore_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi RTS mining ore cart with 4 rolling flanged wheels, hinged rear dump tailgate,
// heaped glowing mineral crystals, embedded pickaxe, side shovel, hanging lantern, and faction pennant.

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
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'resource_transport', 'customizable_colorway'],
  sceneTags: ['rts', 'ore_cart', 'mining', 'resource', 'cart', 'crafting', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the ore cart bed for mineral heaps, ore crates, or resource pickups',
    top_stack: 'Upper rim of the hinged tailgate for stacking small mining gear or markers',
    hitch_front: 'Front tow clevis for coupling draft mounts, workers, or linked minecarts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_gold',
      options: ['iron_gold', 'dwarven_crystal', 'ember_coal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.04,
      max: 1.52,
      step: 0.08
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gold Vein Ore Cart',
      values: { colorway: 'iron_gold', accentColor: '', cartLength: 1.28, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cart',
      values: { colorway: 'ember_coal', accentColor: '', cartLength: 1.04, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Crystal Hauler',
      values: { colorway: 'dwarven_crystal', accentColor: '', cartLength: 1.52, hasOreLoad: true, openAmount: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Crystal Cart',
      values: { colorway: 'dwarven_crystal', accentColor: '#00E5FF', cartLength: 1.36, hasOreLoad: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dumped Coal Hopper',
      values: { colorway: 'ember_coal', accentColor: '#FF9E2C', cartLength: 1.20, hasOreLoad: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rts_gold_mine_depot',
    'mining_pickaxe_rack',
    'glowing_crystal_vein',
    'wooden_rail_buffer_stop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_gold', 'dwarven_crystal', 'ember_coal'], 'iron_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.04, 1.52, 1.28);
  const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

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
    iron_gold: {
      wood: '#946237',
      woodDark: '#654022',
      iron: '#3B424D',
      brass: '#D8A648',
      stone: '#646B75',
      oreMetal: '#F2BC3C',
      banner: '#C93B4B',
      glow: '#FFAE34'
    },
    dwarven_crystal: {
      wood: '#6D4B36',
      woodDark: '#483024',
      iron: '#45505E',
      brass: '#C9A86A',
      stone: '#575E6B',
      oreMetal: '#8BD3E6',
      banner: '#2F6FD6',
      glow: '#00E5FF'
    },
    ember_coal: {
      wood: '#5E4230',
      woodDark: '#3E2A1E',
      iron: '#2F343D',
      brass: '#C88442',
      stone: '#3D4148',
      oreMetal: '#4C525C',
      banner: '#D4522A',
      glow: '#FF6A24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.21 * S;
  const wheelW = 0.082 * S;
  const bedW = 0.84 * S;
  const bedH = 0.48 * S;
  const bedD = cartLength * S;
  const wallT = 0.062 * S;
  const axleY = rWheel;
  const axleHalfZ = bedD * 0.30;
  const wheelTrackHalfX = bedW * 0.5 + 0.035 * S;
  const railY = axleY + 0.115 * S;
  const bedBaseY = railY + 0.055 * S;
  const bedTopY = bedBaseY + bedH;
  const sideTilt = 0.13;
  const frontTilt = 0.09;
  const tailgateHingeZ = -bedD * 0.5 + 0.025 * S;

  const L = strictLayout({
    S, rWheel, wheelW, bedW, bedH, bedD, wallT,
    axleY, axleHalfZ, wheelTrackHalfX, railY, bedBaseY, bedTopY,
    sideTilt, frontTilt, tailgateHingeZ, hasOreLoad
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_cart_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matOreMetal = makeMat('mat_cart_ore_metal', 'metal_hardware', {
    color: pal.oreMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBanner = makeMat('mat_cart_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_cart_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_ore_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_stone) matByName.mat_cart_stone.color.set(p.stone);
    if (matByName.mat_cart_ore_metal) matByName.mat_cart_ore_metal.color.set(p.oreMetal);
    if (matByName.mat_cart_banner) matByName.mat_cart_banner.color.set(p.banner);
    if (matByName.mat_cart_ore_glow) {
      matByName.mat_cart_ore_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_ore_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_cart_ore_glow, gHex, 1.55);
    }
  });

  // ---- 1. Underframe Chassis, Axles & Journal Blocks ----
  const railGeo = makeRoundedBox(0.105 * S, 0.105 * S, L.bedD + 0.14 * S, 0.018 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`chassis_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWoodDark));
    rail.position.set(sx * (L.bedW * 0.34), L.railY, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.bedW * 0.84, 0.088 * S, 0.115 * S, 0.016 * S, 2, smooth);
  const journalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.155 * S, 0.095 * S, 0.014 * S, 2, smooth));
  for (const sz of [-1, 1]) {
    const tagZ = sz > 0 ? 'f' : 'r';
    const az = sz * L.axleHalfZ;
    const bolster = makeMesh(`chassis_bolster_${tagZ}`, bolsterGeo, matWoodDark);
    bolster.position.set(0, L.railY - 0.008 * S, az);
    animGroup.add(bolster);

    makeStrutBetween(
      `axle_shaft_${tagZ}`,
      [-L.wheelTrackHalfX, L.axleY, az],
      [L.wheelTrackHalfX, L.axleY, az],
      0.032 * S,
      matIron,
      { parent: animGroup, embed: 0.025 * S, radialSeg: 10 }
    );

    for (const sx of [-1, 1]) {
      const journal = makeMesh(`axle_journal_${tagZ}_${sx > 0 ? 'l' : 'r'}`, journalGeo, matIron);
      journal.position.set(sx * (L.bedW * 0.34), (L.railY + L.axleY) * 0.5, az);
      animGroup.add(journal);
    }
  }
  bolsterGeo.dispose();
  journalGeo.dispose();

  // ---- 2. Four Rolling Flanged Minecart Wheels ----
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.82, -L.wheelW * 0.5],
    [L.rWheel * 1.0, -L.wheelW * 0.44],
    [L.rWheel * 1.0, -L.wheelW * 0.22],
    [L.rWheel * 0.90, -L.wheelW * 0.16],
    [L.rWheel * 0.90, L.wheelW * 0.42],
    [L.rWheel * 0.82, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelRimGeo = makeLatheProfile(wheelProfile, 20, null, 28);
  const wheelDiscGeo = new THREE.CylinderGeometry(L.rWheel * 0.68, L.rWheel * 0.68, L.wheelW * 0.72, 16);
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.96, L.rWheel * 1.48, 0.034 * S, 0.008 * S, 1, 2.6));
  const hubGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, L.wheelW * 1.28, 8);
  const hubCapGeo = new THREE.CylinderGeometry(0.030 * S, 0.034 * S, L.wheelW * 1.48, 6);

  for (const [wName, sx, sz] of [
    ['wheel_fl_pivot', 1, 1],
    ['wheel_fr_pivot', -1, 1],
    ['wheel_rl_pivot', 1, -1],
    ['wheel_rr_pivot', -1, -1]
  ]) {
    const wPivot = markNamedPart(mountPivotAtLocal(wName, animGroup, [sx * L.wheelTrackHalfX, L.axleY, sz * L.axleHalfZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const rim = makeMesh(`${wName}_rim`, wheelRimGeo, matWheelIron);
    rim.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    wPivot.add(rim);

    const disc = makeMesh(`${wName}_disc`, wheelDiscGeo, matWoodDark);
    disc.rotation.z = Math.PI * 0.5;
    wPivot.add(disc);

    for (let k = 0; k < 2; k++) {
      const spoke = makeMesh(`${wName}_spoke_${k + 1}`, spokeGeo, matIron);
      spoke.rotation.x = k * (Math.PI * 0.5) + 0.35;
      wPivot.add(spoke);
    }

    const hub = makeMesh(`${wName}_hub`, hubGeo, matIron);
    hub.rotation.z = Math.PI * 0.5;
    wPivot.add(hub);

    const cap = makeMesh(`${wName}_cap`, hubCapGeo, matBrass);
    cap.rotation.z = Math.PI * 0.5;
    wPivot.add(cap);
  }
  wheelRimGeo.dispose();
  wheelDiscGeo.dispose();
  spokeGeo.dispose();
  hubGeo.dispose();
  hubCapGeo.dispose();

  // ---- 3. Hollow Flared Ore Bed, Iron Straps & Front Hitch ----
  const bedFloor = markNamedPart(makeMesh(
    'cart_bed_floor',
    makeRoundedBox(L.bedW - 0.02 * S, 0.072 * S, L.bedD - 0.02 * S, 0.016 * S, 2, smooth),
    matWoodDark
  ));
  bedFloor.position.set(0, L.bedBaseY + 0.022 * S, 0);
  bedFloor.userData.aoOccluder = false;
  animGroup.add(bedFloor);

  const sideWallGeo = makeRoundedBox(L.wallT, L.bedH, L.bedD, 0.016 * S, 2, smooth);
  const topRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.024 * S, 0.056 * S, L.bedD + 0.04 * S, 0.014 * S, 2, smooth));
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.bedH + 0.02 * S, 0.058 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const sideMidX = sx * (L.bedW * 0.5 - L.wallT * 0.35 + Math.sin(L.sideTilt) * L.bedH * 0.5);
    const sideWall = markNamedPart(makeMesh(`cart_wall_${tagX}`, sideWallGeo, matWood));
    sideWall.position.set(sideMidX, L.bedBaseY + L.bedH * 0.5, 0);
    sideWall.rotation.z = -sx * L.sideTilt;
    sideWall.userData.aoOccluder = false;
    animGroup.add(sideWall);

    const topRimX = sx * (L.bedW * 0.5 - L.wallT * 0.35 + Math.sin(L.sideTilt) * L.bedH);
    const topRim = makeMesh(`cart_rim_${tagX}`, topRimGeo, matIron);
    topRim.position.set(topRimX, L.bedTopY + 0.012 * S, 0);
    topRim.rotation.z = -sx * L.sideTilt;
    animGroup.add(topRim);

    for (const [ri, rz] of [[-1, -L.bedD * 0.34], [0, 0], [1, L.bedD * 0.34]]) {
      const rib = makeMesh(`cart_rib_${tagX}_${ri + 2}`, sideRibGeo, matIron);
      rib.position.set(sideMidX + sx * (L.wallT * 0.5 + 0.008 * S), L.bedBaseY + L.bedH * 0.5, rz);
      rib.rotation.z = -sx * L.sideTilt;
      animGroup.add(rib);

      for (const ryFrac of [0.22, 0.78]) {
        const dy = (ryFrac - 0.5) * L.bedH;
        const rv = makeMesh(`cart_rivet_${tagX}_${ri + 2}_${ryFrac > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(
          sideMidX + sx * (L.wallT * 0.5 + 0.022 * S + Math.sin(L.sideTilt) * dy),
          L.bedBaseY + L.bedH * ryFrac,
          rz
        );
        animGroup.add(rv);
      }
    }
  }
  sideWallGeo.dispose();
  topRimGeo.dispose();
  sideRibGeo.dispose();

  const frontWallW = L.bedW + 0.09 * S;
  const frontWallZ = L.bedD * 0.5 - L.wallT * 0.35 + Math.sin(L.frontTilt) * L.bedH * 0.5;
  const frontWall = markNamedPart(makeMesh(
    'cart_wall_front',
    makeRoundedBox(frontWallW, L.bedH, L.wallT, 0.016 * S, 2, smooth, 1.12),
    matWood
  ));
  frontWall.position.set(0, L.bedBaseY + L.bedH * 0.5, frontWallZ);
  frontWall.rotation.x = L.frontTilt;
  frontWall.userData.aoOccluder = false;
  animGroup.add(frontWall);

  const frontRim = makeMesh(
    'cart_rim_front',
    bakeConvexEdgeHighlight(makeRoundedBox(frontWallW + 0.06 * S, 0.060 * S, L.wallT + 0.026 * S, 0.014 * S, 2, smooth)),
    matIron
  );
  frontRim.position.set(0, L.bedTopY + 0.014 * S, L.bedD * 0.5 - L.wallT * 0.35 + Math.sin(L.frontTilt) * L.bedH);
  frontRim.rotation.x = L.frontTilt;
  animGroup.add(frontRim);

  // Front Bumper, Buffers & Tow Hitch Clevis
  const bumperZ = L.bedD * 0.5 + 0.075 * S;
  const bumper = markNamedPart(makeMesh(
    'cart_front_bumper',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, 0.115 * S, 0.105 * S, 0.020 * S, 2, smooth)),
    matIron
  ));
  bumper.position.set(0, L.railY + 0.01 * S, bumperZ);
  animGroup.add(bumper);

  const bufferPadGeo = new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.055 * S, 10);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`cart_buffer_${sx > 0 ? 'l' : 'r'}`, bufferPadGeo, matBrass);
    pad.rotation.x = Math.PI * 0.5;
    pad.position.set(sx * (L.bedW * 0.34), L.railY + 0.01 * S, bumperZ + 0.062 * S);
    animGroup.add(pad);
  }
  bufferPadGeo.dispose();

  const hitchLoopGeo = makeTaperedTube(
    [
      [-0.065 * S, L.railY, bumperZ + 0.02 * S],
      [-0.072 * S, L.railY, bumperZ + 0.14 * S],
      [0, L.railY, bumperZ + 0.195 * S],
      [0.072 * S, L.railY, bumperZ + 0.14 * S],
      [0.065 * S, L.railY, bumperZ + 0.02 * S]
    ],
    0.020 * S,
    14,
    8
  );
  const hitchLoop = markNamedPart(makeMesh('cart_tow_hitch', hitchLoopGeo, matIron));
  animGroup.add(hitchLoop);
  hitchLoopGeo.dispose();

  const hitchPin = makeMesh('cart_hitch_pin', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.11 * S, 8), matBrass);
  hitchPin.position.set(0, L.railY + 0.012 * S, bumperZ + 0.155 * S);
  animGroup.add(hitchPin);

  // Front RTS Mining Guild Crest Decal
  const matGuildCrest = makeCanvasDecal('mat_cart_guild_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.12, h * 0.10);
    ctx2d.lineTo(w * 0.88, h * 0.10);
    ctx2d.lineTo(w * 0.82, h * 0.68);
    ctx2d.lineTo(w * 0.50, h * 0.92);
    ctx2d.lineTo(w * 0.18, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFAE34';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.24);
    ctx2d.lineTo(w * 0.68, h * 0.48);
    ctx2d.lineTo(w * 0.50, h * 0.74);
    ctx2d.lineTo(w * 0.32, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ORE-01', w * 0.5, h * 0.54, w * 0.54);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('cart_front_crest', frontWall, matGuildCrest, [0.30 * S, 0.30 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 4. Hinged Rear Dump Tailgate (lid_pivot — Zeroed Rest Pose, Swings +X Outward) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bedTopY, L.tailgateHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openAmount * 1.35, 0, 0] });

  const gateW = L.bedW - 0.03 * S;
  const gateH = L.bedH * 0.90;
  const gateMesh = markNamedPart(makeMesh(
    'cart_rear_tailgate',
    makeRoundedBox(gateW, gateH, L.wallT * 0.92, 0.014 * S, 2, smooth),
    matWood
  ));
  gateMesh.position.set(0, -gateH * 0.5 - 0.015 * S, 0);
  lidOffset.add(gateMesh);

  const gateTopBar = makeMesh(
    'cart_tailgate_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.06 * S, 0.056 * S, 0.072 * S, 0.014 * S, 2, smooth)),
    matIron
  );
  gateTopBar.position.set(0, 0, 0);
  lidOffset.add(gateTopBar);

  const gateStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, gateH + 0.02 * S, L.wallT + 0.022 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`cart_tailgate_strap_${sx > 0 ? 'l' : 'r'}`, gateStrapGeo, matIron);
    strap.position.set(sx * (gateW * 0.32), -gateH * 0.5 - 0.015 * S, 0);
    lidOffset.add(strap);

    const hingeBolt = makeMesh(`cart_tailgate_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    hingeBolt.position.set(sx * (gateW * 0.32), -gateH * 0.82, -L.wallT * 0.58);
    lidOffset.add(hingeBolt);
  }
  gateStrapGeo.dispose();

  const matRearHazard = makeCanvasDecal('mat_cart_rear_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - h + 18, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#242830';
    ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DUMP', w * 0.5, h * 0.60, w * 0.60);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('cart_rear_hazard_decal', gateMesh, matRearHazard, [0.40 * S, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- 5. Heaped Ore Load, Glowing Crystals & Pickaxe (hasOreLoad Structure Knob) ----
  if (hasOreLoad) {
    const moundGeo = makeSmoothBlob(L.bedW * 0.42, {
      wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.8,
      scaleX: 0.96, scaleY: 0.56, scaleZ: (L.bedD / L.bedW) * 0.86, seed: 19
    });
    const rubbleMound = markNamedPart(makeMesh('cart_ore_rubble', moundGeo, matStone));
    rubbleMound.position.set(0, L.bedBaseY + L.bedH * 0.66, 0.03 * S);
    animGroup.add(rubbleMound);
    moundGeo.dispose();

    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115 * S, 0)));
    const nuggetSpecs = [
      [-0.18, 0.12, 0.22, 1.15],
      [0.20, 0.10, 0.14, 1.05],
      [-0.08, 0.18, -0.06, 1.25],
      [0.14, 0.15, -0.20, 0.95],
      [-0.22, 0.08, -0.22, 0.90]
    ];
    for (const [idx, [nx, ny, nz, sc]] of nuggetSpecs.entries()) {
      const nug = makeMesh(`cart_ore_nugget_${idx + 1}`, nuggetGeo, matOreMetal);
      nug.position.set(nx * S, L.bedTopY - 0.02 * S + ny * S, nz * (L.bedD / 1.28));
      nug.scale.set(sc, sc * 0.86, sc * 1.08);
      nug.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
      animGroup.add(nug);
    }
    nuggetGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.055 * S, 0.03 * S],
      [0.072 * S, 0.16 * S],
      [0.045 * S, 0.27 * S],
      [0, 0.34 * S]
    ], 6)));
    const crystalSpecs = [
      [0.02, 0.04, 0.04, 1.08, 0.10, -0.08],
      [-0.16, 0.01, 0.16, 0.86, 0.24, 0.28],
      [0.19, 0.02, -0.08, 0.92, -0.18, -0.26],
      [-0.04, 0.02, -0.22, 0.78, -0.26, 0.14]
    ];
    for (const [idx, [cx, cy, cz, sc, rx, rz]] of crystalSpecs.entries()) {
      const shard = markNamedPart(makeMesh(`cart_crystal_${idx + 1}`, crystalGeo, matGlow));
      shard.position.set(cx * S, L.bedTopY - 0.03 * S + cy * S, cz * (L.bedD / 1.28));
      shard.scale.set(sc, sc, sc);
      shard.rotation.set(rx, idx * 1.1, rz);
      animGroup.add(shard);
    }
    crystalGeo.dispose();

    // Stylized Miner's Pickaxe Wedged in Ore Mound
    const pickGroup = makeOffsetGroup(animGroup, 'cart_pickaxe_anchor', {
      pos: [-0.20 * S, L.bedTopY + 0.16 * S, 0.16 * S],
      rot: [0.32, 0.48, 0.56]
    });
    const haftGeo = makeTaperedTube(
      [[0, -0.22 * S, 0], [0, 0.05 * S, 0], [0, 0.30 * S, 0]],
      [0.022 * S, 0.020 * S, 0.025 * S],
      10,
      8
    );
    pickGroup.add(markNamedPart(makeMesh('cart_pickaxe_haft', haftGeo, matWood)));
    haftGeo.dispose();

    const pickHeadPts = [
      [-0.22 * S, -0.045 * S],
      [-0.10 * S, 0.028 * S],
      [0, 0.042 * S],
      [0.10 * S, 0.028 * S],
      [0.22 * S, -0.045 * S],
      [0.12 * S, -0.012 * S],
      [0, -0.026 * S],
      [-0.12 * S, -0.012 * S]
    ];
    const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S }));
    const pickHead = makeMesh('cart_pickaxe_head', pickHeadGeo, matIron);
    pickHead.position.set(0, 0.24 * S, 0);
    pickGroup.add(pickHead);
    pickHeadGeo.dispose();

    const pickCollar = makeMesh('cart_pickaxe_collar', makeRoundedBox(0.068 * S, 0.072 * S, 0.062 * S, 0.012 * S, 1, 2.6), matBrass);
    pickCollar.position.set(0, 0.24 * S, 0);
    pickGroup.add(pickCollar);
  }

  // ---- 6. Hero Asymmetric Accents: Hanging Lantern (Front-Left), Pennant (Rear-Right), Side Shovel (Left) ----
  const lanternPostX = L.bedW * 0.5 + 0.08 * S;
  const lanternPostZ = L.bedD * 0.42;
  const jibGeo = makeTaperedTube(
    [
      [lanternPostX - 0.06 * S, L.bedBaseY + 0.16 * S, lanternPostZ],
      [lanternPostX + 0.01 * S, L.bedTopY + 0.04 * S, lanternPostZ + 0.04 * S],
      [lanternPostX + 0.04 * S, L.bedTopY + 0.22 * S, lanternPostZ + 0.14 * S],
      [lanternPostX + 0.04 * S, L.bedTopY + 0.19 * S, lanternPostZ + 0.24 * S]
    ],
    0.018 * S,
    14,
    8
  );
  animGroup.add(makeMesh('cart_lantern_jib', jibGeo, matIron));
  jibGeo.dispose();

  const lantX = lanternPostX + 0.04 * S;
  const lantY = L.bedTopY + 0.05 * S;
  const lantZ = lanternPostZ + 0.24 * S;
  makeStrutBetween('cart_lantern_link', [lantX, L.bedTopY + 0.19 * S, lantZ], [lantX, lantY + 0.08 * S, lantZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

  const lantCapGeo = makeLatheProfile([
    [0, 0],
    [0.078 * S, 0.01 * S],
    [0.052 * S, 0.052 * S],
    [0.022 * S, 0.078 * S],
    [0, 0.085 * S]
  ], 10);
  const lantCap = markNamedPart(makeMesh('cart_lantern_cap', lantCapGeo, matBrass));
  lantCap.position.set(lantX, lantY + 0.03 * S, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBase = makeMesh('cart_lantern_base', new THREE.CylinderGeometry(0.064 * S, 0.074 * S, 0.038 * S, 10), matBrass);
  lantBase.position.set(lantX, lantY - 0.095 * S, lantZ);
  animGroup.add(lantBase);

  const lantGlass = makeMesh('cart_lantern_glass', new THREE.CylinderGeometry(0.054 * S, 0.050 * S, 0.115 * S, 10), matGlass, false);
  lantGlass.position.set(lantX, lantY - 0.025 * S, lantZ);
  animGroup.add(lantGlass);

  const lantCore = makeMesh('cart_lantern_wick', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matGlow, false);
  lantCore.position.set(lantX, lantY - 0.028 * S, lantZ);
  animGroup.add(lantCore);

  // Rear-Right RTS Faction Pennant Pole (strictly outside tailgate sweep)
  const poleX = -(L.bedW * 0.5 + 0.085 * S);
  const poleZ = -L.bedD * 0.26;
  const poleBotY = L.bedBaseY + 0.08 * S;
  const poleTopY = L.bedTopY + 0.68 * S;

  const poleSocket = makeMesh('cart_pole_socket', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.18 * S, 0.075 * S, 0.014 * S, 1, 2.6)), matIron);
  poleSocket.position.set(poleX + 0.02 * S, poleBotY + 0.09 * S, poleZ);
  animGroup.add(poleSocket);

  makeStrutBetween('cart_banner_pole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
  const finial = makeMesh('cart_banner_finial', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
  finial.position.set(poleX, poleTopY + 0.02 * S, poleZ);
  animGroup.add(finial);

  const pennantGeo = makeSubdividedSheet(0.38 * S, 0.22 * S, 0.012 * S, {
    segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.85,
    curveZ: 0.045 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: true
  });
  const pennant = markNamedPart(makeMesh('cart_faction_pennant', pennantGeo, matBanner));
  pennant.rotation.y = Math.PI * 0.5;
  pennant.position.set(poleX, poleTopY - 0.16 * S, poleZ - 0.19 * S);
  animGroup.add(pennant);
  pennantGeo.dispose();

  // Left-Side Mounted Shovel
  const shovX = L.bedW * 0.5 + 0.075 * S;
  const shovY = L.bedBaseY + L.bedH * 0.44;
  makeStrutBetween('cart_shovel_haft', [shovX, shovY, -L.bedD * 0.28], [shovX, shovY + 0.03 * S, L.bedD * 0.18], 0.016 * S, matWoodDark, { parent: animGroup, embed: 0.01 * S, radialSeg: 8 });
  const shovBlade = makeMesh('cart_shovel_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.135 * S, 0.165 * S, 0.008 * S, 1, 2.5, 0.82)), matIron);
  shovBlade.position.set(shovX + 0.006 * S, shovY, -L.bedD * 0.34);
  animGroup.add(shovBlade);

  const clipGeo = makeRoundedBox(0.055 * S, 0.052 * S, 0.034 * S, 0.008 * S, 1, 2.5);
  for (const cz of [-L.bedD * 0.16, L.bedD * 0.10]) {
    const clip = makeMesh(`cart_shovel_clip_${cz > 0 ? 'f' : 'r'}`, clipGeo, matBrass);
    clip.position.set(shovX - 0.025 * S, shovY + 0.01 * S, cz);
    animGroup.add(clip);
  }
  clipGeo.dispose();
  rivetGeo.dispose();

  // ---- 7. Sockets & Analytical Physics Collider ----
  addSocket('interior_socket', animGroup, [0, L.bedBaseY + L.bedH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hitch_front', animGroup, [0, L.railY, bumperZ + 0.18 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ore_cart_body',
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