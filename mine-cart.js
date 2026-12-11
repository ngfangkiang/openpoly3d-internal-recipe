// Asset: mine_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized Ore Mine Cart — Hollow timber-and-iron hopper, 4 flanged rail wheels,
// articulated brake lever & rear dump tailgate, asymmetric brass lantern, and crystal ore load.

export const meta = {
  id: 'mine_cart',
  name: 'Stylized Ore Mine Cart',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['mining', 'mine_cart', 'ore', 'crafting', 'industrial', 'underground', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the mine cart hopper cavity for ore piles, crystals, or mining loot',
    top_stack: 'Top center above the hopper for stacking lanterns, tools, or small crates',
    slot_1: 'Front iron coupling hook for attaching tow chains or linked mine carts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_timber',
      options: ['iron_timber', 'gilded_quarry', 'crystal_delve']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.70,
      step: 0.06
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Loaded Iron & Timber Cart',
      values: { colorway: 'iron_timber', accentColor: '', cartLength: 1.38, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ore Cart',
      values: { colorway: 'iron_timber', accentColor: '', cartLength: 1.10, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Quarry Hauler',
      values: { colorway: 'gilded_quarry', accentColor: '', cartLength: 1.64, hasOreLoad: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Crystal Delve Night Shift',
      values: { colorway: 'crystal_delve', accentColor: '#00E5FF', cartLength: 1.44, hasOreLoad: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Dumping Hopper',
      values: { colorway: 'gilded_quarry', accentColor: '#FF9E2C', cartLength: 1.52, hasOreLoad: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mining_pickaxe_rack',
    'wooden_rail_buffer_stop',
    'glowing_ore_vein_cluster',
    'miner_brass_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_timber', 'gilded_quarry', 'crystal_delve'], 'iron_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.10, 1.70, 1.38);
  const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    iron_timber: {
      wood: '#8F5E36',
      iron: '#3A414A',
      wheel: '#48505B',
      brass: '#D4A24C',
      accent: '#C93B4B',
      stone: '#5B626D',
      oreMetal: '#F2B83B',
      crystal: '#FF9E2C'
    },
    gilded_quarry: {
      wood: '#6E4528',
      iron: '#343A42',
      wheel: '#4A515C',
      brass: '#E6B84C',
      accent: '#D97B29',
      stone: '#6B665E',
      oreMetal: '#FFCA3A',
      crystal: '#FF5E3A'
    },
    crystal_delve: {
      wood: '#5A483A',
      iron: '#2E3540',
      wheel: '#414B59',
      brass: '#B8C4D0',
      accent: '#2F6FD6',
      stone: '#4B5260',
      oreMetal: '#9AD4F5',
      crystal: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_timber;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const rTread = 0.148 * S;
  const rFlange = 0.174 * S;
  const wheelW = 0.058 * S;
  const axleY = rFlange;
  const trackHalfW = 0.305 * S;
  const chassisL = cartLength * S;
  const axleHalfZ = chassisL * 0.29;
  const frameH = 0.072 * S;
  const frameY = axleY + rTread * 0.62 + frameH * 0.5;
  const frameTopY = frameY + frameH * 0.5;
  const tubW = 0.78 * S;
  const tubD = chassisL * 0.86;
  const tubH = 0.52 * S;
  const tubWallT = 0.052 * S;
  const tubBotY = frameTopY - 0.012 * S;
  const tubCenterY = tubBotY + tubH * 0.5;
  const tubTopY = tubBotY + tubH;
  const tubFloorY = tubBotY + tubH * 0.16;
  const rimH = 0.048 * S;
  const rimOut = 0.032 * S;
  const leverX = -(tubW * 0.5 + 0.044 * S);
  const leverY = frameTopY + 0.045 * S;
  const leverZ = tubD * 0.14;
  const tailgateHingeY = tubTopY - 0.038 * S;
  const tailgateHingeZ = -(tubD * 0.5 + 0.014 * S);

  const L = strictLayout({
    S, smooth, rTread, rFlange, wheelW, axleY, trackHalfW,
    chassisL, axleHalfZ, frameH, frameY, frameTopY,
    tubW, tubD, tubH, tubWallT, tubBotY, tubCenterY, tubTopY, tubFloorY,
    rimH, rimOut, leverX, leverY, leverZ, tailgateHingeY, tailgateHingeZ
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matWheel = makeMat('mat_cart_wheel', 'metal_hardware', {
    color: pal.wheel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_cart_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.08
  });
  const matStone = makeMat('mat_cart_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matOreMetal = makeMat('mat_cart_ore_metal', 'metal_hardware', {
    color: pal.oreMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matCrystal = makeMat('mat_cart_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.12, metalness: 0.15,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matLampCore = makeMat('mat_cart_lamp_core', 'emissive_core', {
    color: '#FFCE73', roughness: 0.14, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_timber;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel) matByName.mat_cart_wheel.color.set(p.wheel);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_accent) matByName.mat_cart_accent.color.set(p.accent);
    if (matByName.mat_cart_stone) matByName.mat_cart_stone.color.set(p.stone);
    if (matByName.mat_cart_ore_metal) matByName.mat_cart_ore_metal.color.set(p.oreMetal);
    if (matByName.mat_cart_crystal) {
      matByName.mat_cart_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_cart_crystal, cHex, 0.22);
      setNightEmissive(matByName.mat_cart_crystal, cHex, 1.40);
    }
    if (matByName.mat_cart_lamp_core) {
      setDayEmissive(matByName.mat_cart_lamp_core, '#FF9E2C', 0.28);
      setNightEmissive(matByName.mat_cart_lamp_core, '#FF9E2C', 1.65);
    }
  });

  // 1. Undercarriage Frame, Bumpers, Couplers & Axles
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.frameH, L.chassisL, 0.012 * S, 2, L.smooth));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rail = markNamedPart(makeMesh(`chassis_rail_${side}`, railGeo, matIron));
    rail.position.set(sx * (L.trackHalfW - 0.065 * S), L.frameY, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW * 0.96, L.frameH * 1.18, 0.095 * S, 0.014 * S, 2, L.smooth));
  const couplerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.022 * S], [0.042 * S, 0.022 * S], [0.052 * S, -0.026 * S], [0, -0.056 * S], [-0.052 * S, -0.026 * S]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 14);
  for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
    const bumper = markNamedPart(makeMesh(`chassis_bumper_${endTag}`, bumperGeo, matWood));
    bumper.position.set(0, L.frameY, sz * (L.chassisL * 0.5 - 0.012 * S));
    animGroup.add(bumper);

    const coupler = makeMesh(`chassis_coupler_${endTag}`, couplerGeo, matIron);
    coupler.position.set(0, L.frameY - 0.004 * S, sz * (L.chassisL * 0.5 + 0.042 * S));
    animGroup.add(coupler);

    const link = makeMesh(`chassis_link_${endTag}`, ringGeo, matBrass);
    link.rotation.x = Math.PI * 0.5;
    link.position.set(0, L.frameY - 0.018 * S, sz * (L.chassisL * 0.5 + 0.088 * S));
    animGroup.add(link);
  }
  bumperGeo.dispose(); couplerGeo.dispose(); ringGeo.dispose();

  const axleShaftGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, L.trackHalfW * 2 + L.wheelW * 0.85, 10);
  const journalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.115 * S, 0.105 * S, 0.012 * S, 2, L.smooth));
  for (const [axTag, sz] of [['f', 1], ['r', -1]]) {
    const axleZ = sz * L.axleHalfZ;
    const shaft = makeMesh(`axle_shaft_${axTag}`, axleShaftGeo, matIron);
    shaft.rotation.z = Math.PI * 0.5;
    shaft.position.set(0, L.axleY, axleZ);
    animGroup.add(shaft);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const box = makeMesh(`axle_journal_${axTag}_${sTag}`, journalGeo, matIron);
      box.position.set(sx * (L.trackHalfW - 0.065 * S), L.axleY + 0.045 * S, axleZ);
      animGroup.add(box);
    }
  }
  axleShaftGeo.dispose(); journalGeo.dispose();

  // 2. Four Flanged Iron Rail Wheels (Watertight Lathe + Radial Y AO)
  const wheelProfile = [
    [0, -L.wheelW * 0.52],
    [0.052 * S, -L.wheelW * 0.52],
    [0.056 * S, -L.wheelW * 0.34],
    [L.rTread * 0.72, -L.wheelW * 0.24],
    [L.rTread * 0.76, -L.wheelW * 0.44],
    [L.rTread, -L.wheelW * 0.44],
    [L.rTread, L.wheelW * 0.26],
    [L.rFlange, L.wheelW * 0.34],
    [L.rFlange, L.wheelW * 0.50],
    [L.rTread * 0.78, L.wheelW * 0.50],
    [L.rTread * 0.72, L.wheelW * 0.24],
    [0.054 * S, L.wheelW * 0.34],
    [0.048 * S, L.wheelW * 0.52],
    [0, L.wheelW * 0.52]
  ];
  const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile(wheelProfile, 20));
  const spokeGeo = makeRoundedBox(0.026 * S, L.rTread * 1.48, 0.022 * S, 0.005 * S, 1, 2.4);
  const hubCapGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.026 * S, 10);

  for (const [axTag, sz] of [['f', 1], ['r', -1]]) {
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const wPivot = markNamedPart(mountPivotAtLocal(
        `wheel_${axTag}${sTag}_pivot`,
        animGroup,
        [sx * L.trackHalfW, L.axleY, sz * L.axleHalfZ],
        { role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }
      ));
      const wheelMesh = makeMesh(`wheel_${axTag}${sTag}_rim`, wheelGeo, matWheel);
      wheelMesh.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      wPivot.add(wheelMesh);

      for (let k = 0; k < 3; k++) {
        const spoke = makeMesh(`wheel_${axTag}${sTag}_spoke_${k}`, spokeGeo, matWheel);
        spoke.rotation.x = (k * Math.PI) / 3;
        wPivot.add(spoke);
      }

      const cap = makeMesh(`wheel_${axTag}${sTag}_cap`, hubCapGeo, matBrass);
      cap.rotation.z = Math.PI * 0.5;
      cap.position.set(sx * (L.wheelW * 0.52), 0, 0);
      wPivot.add(cap);
    }
  }
  wheelGeo.dispose(); spokeGeo.dispose(); hubCapGeo.dispose();

  // 3. Hollow Hopper Body, Flared Rolled-Steel Rim, Ribs, Planks & Rivets
  const tubGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubD, L.tubWallT, L.tubH * 0.84, 0.014 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('hopper_tub', tubGeo, matWood));
  tubMesh.position.set(0, L.tubCenterY, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubWallT + L.rimOut * 1.4, L.rimH, L.tubD + L.rimOut * 2.0, 0.011 * S, 2, L.smooth));
  const rimEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW + L.rimOut * 1.8, L.rimH, L.tubWallT + L.rimOut * 1.4, 0.011 * S, 2, L.smooth));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const rSide = markNamedPart(makeMesh(`hopper_rim_${sTag}`, rimSideGeo, matIron));
    rSide.position.set(sx * (L.tubW * 0.5 - L.tubWallT * 0.32 + L.rimOut * 0.45), L.tubTopY + L.rimH * 0.25, 0);
    animGroup.add(rSide);
  }
  for (const [eTag, sz] of [['f', 1], ['b', -1]]) {
    const rEnd = markNamedPart(makeMesh(`hopper_rim_${eTag}`, rimEndGeo, matIron));
    rEnd.position.set(0, L.tubTopY + L.rimH * 0.25, sz * (L.tubD * 0.5 - L.tubWallT * 0.32 + L.rimOut * 0.45));
    animGroup.add(rEnd);
  }
  rimSideGeo.dispose(); rimEndGeo.dispose();

  const beltSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, L.tubD + 0.024 * S, 0.006 * S, 1, L.smooth));
  const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.tubH - 0.02 * S, 0.056 * S, 0.007 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const ribZs = [-L.tubD * 0.34, 0, L.tubD * 0.34];

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const beltLow = makeMesh(`hopper_belt_low_${sTag}`, beltSideGeo, matIron);
    beltLow.position.set(sx * (L.tubW * 0.5 + 0.005 * S), L.tubBotY + 0.075 * S, 0);
    animGroup.add(beltLow);

    for (const [rIdx, rz] of ribZs.entries()) {
      const rib = makeMesh(`hopper_rib_${sTag}_${rIdx}`, ribSideGeo, matIron);
      rib.position.set(sx * (L.tubW * 0.5 + 0.008 * S), L.tubCenterY, rz);
      animGroup.add(rib);

      for (const [vIdx, ry] of [L.tubBotY + 0.08 * S, L.tubTopY - 0.055 * S].entries()) {
        const riv = makeMesh(`hopper_rivet_${sTag}_${rIdx}_${vIdx}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.tubW * 0.5 + 0.022 * S), ry, rz);
        animGroup.add(riv);
      }
    }
  }
  beltSideGeo.dispose(); ribSideGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.tubH + 0.016 * S, 0.054 * S, 0.010 * S, 2, L.smooth));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [eTag, sz] of [['f', 1], ['b', -1]]) {
      const corner = makeMesh(`hopper_corner_${sTag}_${eTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.tubW * 0.5 - 0.010 * S), L.tubCenterY, sz * (L.tubD * 0.5 - 0.010 * S));
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  // Front Stencil Plate & Decals
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW * 0.66, L.tubH * 0.44, 0.018 * S, 0.006 * S, 1, L.smooth));
  const frontPlate = markNamedPart(makeMesh('hopper_front_plate', frontPlateGeo, matIron));
  frontPlate.position.set(0, L.tubCenterY + 0.02 * S, L.tubD * 0.5 + 0.009 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_cart_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORE-07', w * 0.5, h * 0.42, w - 40);
    ctx2d.fillStyle = '#E2C285';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DEEP QUARRY CO.', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('hopper_front_stencil', frontPlate, matStencilDecal, [L.tubW * 0.56, L.tubH * 0.34], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Rear Push Handle Bar (Back-3/4 Polish)
  const pushY = L.tubTopY + 0.045 * S;
  const pushZ = -(L.tubD * 0.5 + 0.125 * S);
  const pushBarGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, L.tubW * 0.74, 10);
  const pushBar = markNamedPart(makeMesh('rear_push_bar', pushBarGeo, matWood));
  pushBar.rotation.z = Math.PI * 0.5;
  pushBar.position.set(0, pushY, pushZ);
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * (L.tubW * 0.34);
    makeStrutBetween(
      `rear_push_arm_${sTag}`,
      [px, L.tubTopY - 0.01 * S, -(L.tubD * 0.5 - 0.01 * S)],
      [px, pushY, pushZ],
      0.015 * S,
      matIron,
      { embed: 0.016 * S, parent: animGroup }
    );
  }

  // 4. Articulated Rear Dump Tailgate (Hinged at Upper-Rear Rim)
  const tailgatePivot = markNamedPart(mountPivotAtLocal(
    'tailgate_pivot',
    animGroup,
    [0, L.tailgateHingeY, L.tailgateHingeZ],
    { role: 'tailgate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 68] }, defaultOpenRatio: openAmount }
  ));
  const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_open_offset', { rot: [openAmount * 0.85, 0, 0] });

  const gateH = L.tubH * 0.72;
  const gateW = L.tubW * 0.72;
  const gateGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW, gateH, 0.026 * S, 0.008 * S, 2, L.smooth));
  const gateMesh = markNamedPart(makeMesh('tailgate_panel', gateGeo, matIron));
  gateMesh.position.set(0, -gateH * 0.5, -0.010 * S);
  tailgateOffset.add(gateMesh);
  gateGeo.dispose();

  const gateStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW * 0.94, 0.036 * S, 0.036 * S, 0.006 * S, 1, L.smooth));
  const gateStrap = makeMesh('tailgate_strap', gateStrapGeo, matBrass);
  gateStrap.position.set(0, -gateH * 0.74, -0.012 * S);
  tailgateOffset.add(gateStrap);
  gateStrapGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 10);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const kn = makeMesh(`tailgate_hinge_${sTag}`, hingeKnuckleGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (gateW * 0.34), 0, 0);
    tailgateOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 5. Articulated Side Brake / Release Lever (Mandatory hinge_mechanism Baseline)
  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0], [0.08 * S, 0], [0.11 * S, 0.095 * S], [0, 0.135 * S], [-0.11 * S, 0.095 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const quadrant = markNamedPart(makeMesh('brake_quadrant', quadrantGeo, matIron));
  quadrant.position.set(L.leverX + 0.018 * S, L.leverY, L.leverZ);
  animGroup.add(quadrant);
  quadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.leverX, L.leverY, L.leverZ],
    { role: 'brake_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 42] }, defaultOpenRatio: openAmount }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(-0.22 + openAmount * 0.72), 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.044 * S, 10);
  const leverHub = makeMesh('brake_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.34 * S, 0.028 * S, 0.006 * S, 1, L.smooth));
  const leverRod = markNamedPart(makeMesh('brake_lever_arm', leverRodGeo, matIron));
  leverRod.position.set(-0.014 * S, 0.16 * S, 0);
  leverOffset.add(leverRod);
  leverRodGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.028 * S, 0.03 * S], [0.026 * S, 0.11 * S], [0.016 * S, 0.135 * S], [0, 0.14 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('brake_lever_grip', leverGripGeo, matAccent));
  leverGrip.position.set(-0.014 * S, 0.31 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Hero Asymmetric Focal Accent #1: Front-Left Brass Miner's Lantern
  const lampX = L.tubW * 0.5 + 0.072 * S;
  const lampTopY = L.tubTopY + 0.11 * S;
  const lampZ = L.tubD * 0.5 + 0.055 * S;
  const hookGeo = makeTaperedTube(
    [
      [L.tubW * 0.5 - 0.015 * S, L.tubTopY - 0.02 * S, L.tubD * 0.5 - 0.02 * S],
      [L.tubW * 0.5 + 0.035 * S, L.tubTopY + 0.14 * S, L.tubD * 0.5 + 0.02 * S],
      [lampX, lampTopY + 0.055 * S, lampZ],
      [lampX, lampTopY, lampZ]
    ],
    [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S],
    14, 8
  );
  const lampHook = markNamedPart(makeMesh('lantern_hook', hookGeo, matIron));
  animGroup.add(lampHook);
  hookGeo.dispose();

  const lampCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.054 * S, 0.038 * S], [0.024 * S, 0.056 * S], [0, 0.062 * S]
  ], 12);
  const lampCap = markNamedPart(makeMesh('lantern_cap', lampCapGeo, matBrass));
  lampCap.position.set(lampX, lampTopY - 0.060 * S, lampZ);
  animGroup.add(lampCap);
  lampCapGeo.dispose();

  const lampBaseGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.070 * S, 0.018 * S], [0.058 * S, 0.044 * S], [0, 0.046 * S]
  ], 12);
  const lampBase = makeMesh('lantern_base', lampBaseGeo, matBrass);
  lampBase.position.set(lampX, lampTopY - 0.215 * S, lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampGlassGeo = new THREE.CylinderGeometry(0.046 * S, 0.042 * S, 0.115 * S, 12);
  const lampGlass = makeMesh('lantern_glass', lampGlassGeo, matGlass, false);
  lampGlass.position.set(lampX, lampTopY - 0.114 * S, lampZ);
  animGroup.add(lampGlass);
  lampGlassGeo.dispose();

  const lampBulbGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
  const lampBulb = markNamedPart(makeMesh('lantern_flame_core', lampBulbGeo, matLampCore, false));
  lampBulb.position.set(lampX, lampTopY - 0.118 * S, lampZ);
  animGroup.add(lampBulb);
  lampBulbGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const gx = lampX + Math.cos(ang) * 0.054 * S;
    const gz = lampZ + Math.sin(ang) * 0.054 * S;
    makeStrutBetween(
      `lantern_guard_${i}`,
      [gx, lampTopY - 0.175 * S, gz],
      [gx, lampTopY - 0.055 * S, gz],
      0.0055 * S,
      matBrass,
      { embed: 0.008 * S, parent: animGroup }
    );
  }

  // 7. Hero Asymmetric Focal Accent #2: Holstered Pickaxe on Left Flank
  const pickX = L.tubW * 0.5 + 0.042 * S;
  const pickY = L.tubCenterY + 0.04 * S;
  const pickHandleGeo = new THREE.CylinderGeometry(0.016 * S, 0.019 * S, 0.66 * S, 8);
  const pickHandle = markNamedPart(makeMesh('side_pickaxe_handle', pickHandleGeo, matWood));
  pickHandle.rotation.x = Math.PI * 0.5 - 0.16;
  pickHandle.position.set(pickX, pickY, -0.02 * S);
  animGroup.add(pickHandle);
  pickHandleGeo.dispose();

  const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.19 * S], [0.024 * S, 0.19 * S], [0.034 * S, 0.02 * S], [0.022 * S, -0.18 * S], [-0.018 * S, -0.18 * S], [-0.030 * S, 0.02 * S]],
    0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const pickHead = makeMesh('side_pickaxe_head', pickHeadGeo, matIron);
  pickHead.position.set(pickX + 0.004 * S, pickY + 0.042 * S, 0.24 * S);
  pickHead.rotation.x = -0.16;
  animGroup.add(pickHead);
  pickHeadGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.032 * S, 0.006 * S, 1, L.smooth));
  for (const [cIdx, cz] of [-0.14 * S, 0.10 * S].entries()) {
    const cl = makeMesh(`pickaxe_clamp_${cIdx}`, clampGeo, matBrass);
    cl.position.set(L.tubW * 0.5 + 0.022 * S, pickY + cz * 0.16, cz);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  // 8. Brimming Faceted Ore & Glowing Crystal Load (Structure Knob)
  if (hasOreLoad) {
    const innerW = L.tubW - L.tubWallT * 2.15;
    const innerD = L.tubD - L.tubWallT * 2.15;
    const moundGeo = makeFaceted(makeSmoothBlob(innerW * 0.48, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.8,
      scaleX: 0.96, scaleY: 0.52, scaleZ: (innerD / innerW) * 0.88, seed: 19
    }));
    const moundMesh = markNamedPart(makeMesh('ore_rubble_mound', moundGeo, matStone));
    moundMesh.position.set(0, L.tubTopY - 0.14 * S, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const rockSeeds = [
      { id: 1, x: -0.16, y: 0.03, z: 0.24, r: 0.125, mat: matStone },
      { id: 2, x: 0.14, y: 0.04, z: 0.20, r: 0.118, mat: matOreMetal },
      { id: 3, x: -0.02, y: 0.11, z: 0.04, r: 0.145, mat: matStone },
      { id: 4, x: 0.16, y: 0.05, z: -0.18, r: 0.122, mat: matStone },
      { id: 5, x: -0.15, y: 0.04, z: -0.22, r: 0.115, mat: matOreMetal },
      { id: 6, x: 0.02, y: 0.06, z: -0.32, r: 0.105, mat: matStone },
      { id: 7, x: -0.04, y: 0.05, z: 0.34, r: 0.102, mat: matOreMetal }
    ];
    for (const rk of rockSeeds) {
      const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r * S, {
        wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: 1.08, scaleY: 0.84, scaleZ: 1.12, seed: 30 + rk.id
      })));
      const rock = makeMesh(`ore_chunk_${rk.id}`, rockGeo, rk.mat);
      rock.position.set(
        rk.x * (innerW / (0.66 * S)) * S,
        L.tubTopY + rk.y * S,
        rk.z * (innerD / (1.06 * S)) * S
      );
      rock.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
      animGroup.add(rock);
      rockGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crystalSpecs = [
      { id: 1, x: 0.05, y: 0.16, z: 0.12, sx: 0.62, sy: 1.55, sz: 0.62, rx: 0.24, rz: -0.22 },
      { id: 2, x: -0.11, y: 0.13, z: 0.02, sx: 0.54, sy: 1.32, sz: 0.54, rx: -0.18, rz: 0.34 },
      { id: 3, x: 0.09, y: 0.12, z: -0.14, sx: 0.52, sy: 1.25, sz: 0.52, rx: -0.28, rz: -0.18 },
      { id: 4, x: -0.02, y: 0.19, z: -0.04, sx: 0.58, sy: 1.48, sz: 0.58, rx: 0.12, rz: 0.15 }
    ];
    for (const cr of crystalSpecs) {
      const shard = markNamedPart(makeMesh(`ore_crystal_${cr.id}`, shardGeo, matCrystal, false));
      shard.scale.set(cr.sx, cr.sy, cr.sz);
      shard.position.set(cr.x * S, L.tubTopY + cr.y * S, cr.z * S);
      shard.rotation.set(cr.rx, cr.id * 0.9, cr.rz);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.tubFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasOreLoad ? L.tubTopY + 0.22 * S : L.tubTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [0, L.frameY - 0.018 * S, L.chassisL * 0.5 + 0.11 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mine_cart_body',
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