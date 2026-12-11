// Asset: siege_ammo_cart | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Ironbound medieval siege ordnance cart with spoked wheels, hollow timber bed,
// hinged rear vaulted powder coffer (lid_pivot), analytical cannonball/keg loadouts & brass lantern.

export const meta = {
  id: 'siege_ammo_cart',
  name: 'Siege Ammo Cart',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'cart', 'ammo', 'cannonball', 'powder_keg', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow ordnance bed for extra ammo crates, barrels, or loot drops',
    top_stack: 'Top center of rear powder coffer lid for stacking small props or lanterns',
    slot_1: 'Front pull-shaft yoke tow ring for hitching mounts or siege crew props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'imperial_siege', 'charred_bastion']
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
      min: 1.12,
      max: 1.68,
      step: 0.08
    },
    ammoLoadout: {
      type: 'select',
      group: 'structure',
      default: 'mixed_ordnance',
      options: ['mixed_ordnance', 'cannonball_pyramid', 'empty_bed']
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
      label: 'Ironbound Siege Cart',
      values: { colorway: 'ironbound_oak', accentColor: '', cartLength: 1.38, ammoLoadout: 'mixed_ordnance', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Supply Handcart',
      values: { colorway: 'charred_bastion', accentColor: '', cartLength: 1.12, ammoLoadout: 'empty_bed', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Imperial Ordnance Wagon',
      values: { colorway: 'imperial_siege', accentColor: '', cartLength: 1.68, ammoLoadout: 'mixed_ordnance', openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Bombard Cart',
      values: { colorway: 'charred_bastion', accentColor: '#FF9E2C', cartLength: 1.44, ammoLoadout: 'mixed_ordnance', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Cannonball Carrier',
      values: { colorway: 'imperial_siege', accentColor: '#FF3B6B', cartLength: 1.28, ammoLoadout: 'cannonball_pyramid', openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_trebuchet_catapult',
    'ironbound_gunpowder_keg',
    'wooden_siege_barricade',
    'cast_iron_cannonball_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'imperial_siege', 'charred_bastion'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.12, 1.68, 1.38);
  const ammoLoadout = pick(options.ammoLoadout, ['mixed_ordnance', 'cannonball_pyramid', 'empty_bed'], 'mixed_ordnance');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, ammoLoadout, openAmount, nightMode, scale: scaleVal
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
    ironbound_oak:   { wood: '#8D5B34', darkWood: '#5E3A1E', iron: '#3A414B', brass: '#D4A24C', cloth: '#7A332A', flame: '#FF9E2C', keg: '#9C6B3F' },
    imperial_siege:  { wood: '#7C4B2A', darkWood: '#4E2E1A', iron: '#343C48', brass: '#E2B34D', cloth: '#A82E3A', flame: '#FF5E3A', keg: '#875732' },
    charred_bastion: { wood: '#574336', darkWood: '#3A2C24', iron: '#2C313A', brass: '#B68A45', cloth: '#4C3D34', flame: '#FF8A2B', keg: '#694F3E' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rWheel = 0.34 * S;
  const wheelThick = 0.082 * S;
  const bedW = 0.92 * S;
  const bedL = cartLength * S;
  const bedH = 0.32 * S;
  const bedWall = 0.056 * S;
  const axleY = rWheel;
  const wheelZ = -0.06 * S;
  const wheelX = bedW * 0.5 + wheelThick * 0.5 + 0.062 * S;
  const bedBotY = axleY + 0.075 * S;
  const bedCenterY = bedBotY + bedH * 0.5;
  const bedTopY = bedBotY + bedH;
  const bedRecessDepth = bedH * 0.76;
  const bedFloorY = bedTopY - bedRecessDepth;
  const shaftLen = 0.62 * S;
  const cofferW = bedW - bedWall * 2 - 0.024 * S;
  const cofferD = 0.36 * S;
  const cofferBaseH = 0.30 * S;
  const cofferLidH = 0.11 * S;
  const cofferArchH = 0.095 * S;
  const cofferRearZ = -bedL * 0.5 + bedWall + 0.014 * S;
  const cofferCenterZ = cofferRearZ + cofferD * 0.5;
  const cofferFrontZ = cofferRearZ + cofferD;
  const cofferHingeY = bedFloorY + cofferBaseH;
  const rBall = 0.084 * S;
  const rKeg = 0.112 * S;
  const kegH = 0.34 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, bedW, bedL, bedH, bedWall,
    axleY, wheelZ, wheelX, bedBotY, bedCenterY, bedTopY, bedRecessDepth, bedFloorY,
    shaftLen, cofferW, cofferD, cofferBaseH, cofferLidH, cofferArchH,
    cofferRearZ, cofferCenterZ, cofferFrontZ, cofferHingeY, rBall, rKeg, kegH
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matKegWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.keg, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_cart_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, aoAxis: 'radial_x', microTexture: true, microKind: 'wood'
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matFlame = makeMat('mat_siege_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.keg);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_cloth) matByName.mat_cart_cloth.color.set(p.cloth);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_siege_flame) {
      matByName.mat_siege_flame.color.set(fHex);
      setDayEmissive(matByName.mat_siege_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_siege_flame, fHex, 1.45);
    }
  });

  // 1. Primary Hollow Timber Cart Bed + Undercarriage Rails
  const bedGeo = makeRecessedPanel(L.bedW, L.bedH, L.bedL, L.bedWall, L.bedRecessDepth, 0.015 * S, { upAxis: '+y' });
  const bedMesh = markNamedPart(makeMesh('cart_timber_bed', bedGeo, matWood));
  bedMesh.position.set(0, L.bedCenterY, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const railGeo = makeRoundedBox(0.072 * S, 0.076 * S, L.bedL * 0.94, 0.012 * S, 1, smoothVal);
  const bolsterGeo = makeRoundedBox(0.11 * S, 0.095 * S, 0.16 * S, 0.014 * S, 1, smoothVal);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`chassis_rail_${sideTag}`, railGeo, matDarkWood);
    rail.position.set(sx * (L.bedW * 0.34), L.bedBotY - 0.022 * S, 0);
    animGroup.add(rail);

    const bolster = makeMesh(`axle_bolster_${sideTag}`, bolsterGeo, matIron);
    bolster.position.set(sx * (L.bedW * 0.34), L.axleY + 0.032 * S, L.wheelZ);
    animGroup.add(bolster);
  }
  railGeo.dispose();
  bolsterGeo.dispose();

  // Iron Corner Brackets, Side Ribs & Chunky 1.5x Brass Rivets
  const cornerBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bedH + 0.014 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`bed_corner_bracket_${tag}`, cornerBrkGeo, matIron);
      brk.position.set(sx * (L.bedW * 0.5 - 0.014 * S), L.bedCenterY, sz * (L.bedL * 0.5 - 0.014 * S));
      animGroup.add(brk);

      for (const [ri, ry] of [[1, L.bedBotY + 0.065 * S], [2, L.bedTopY - 0.055 * S]]) {
        const riv = makeMesh(`bed_corner_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.bedW * 0.5 + 0.013 * S), ry, sz * (L.bedL * 0.5 - 0.014 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerBrkGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bedH + 0.016 * S, 0.055 * S, 0.007 * S, 1, 2.8));
  for (const [sIdx, rz] of [[1, -L.bedL * 0.16], [2, L.bedL * 0.18]]) {
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const rib = makeMesh(`bed_side_rib_${sideTag}_${sIdx}`, sideRibGeo, matIron);
      rib.position.set(sx * (L.bedW * 0.5 + 0.004 * S), L.bedCenterY, rz);
      animGroup.add(rib);

      const riv = makeMesh(`bed_rib_rivet_${sideTag}_${sIdx}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.bedW * 0.5 + 0.017 * S), L.bedTopY - 0.05 * S, rz);
      animGroup.add(riv);
    }
  }
  sideRibGeo.dispose();

  // Rear Timber Cross-Bumper & Iron Tie-Down Rings (Back-3/4 Polish)
  const rearBumperGeo = makeRoundedBox(L.bedW + 0.05 * S, 0.068 * S, 0.065 * S, 0.012 * S, 1, smoothVal);
  const rearBumper = makeMesh('cart_rear_bumper', rearBumperGeo, matDarkWood);
  rearBumper.position.set(0, L.bedBotY - 0.015 * S, -L.bedL * 0.5 - 0.018 * S);
  animGroup.add(rearBumper);
  rearBumperGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 6, 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rearRing = makeMesh(`rear_tie_ring_${sideTag}`, ringGeo, matIron);
    rearRing.position.set(sx * (L.bedW * 0.30), L.bedCenterY - 0.02 * S, -L.bedL * 0.5 - 0.018 * S);
    animGroup.add(rearRing);
  }

  // 2. Axle Shaft & Spoked Siege Wheels (wheel_l_pivot / wheel_r_pivot with radial_x AO)
  const axleShaft = markNamedPart(makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX - 0.055 * S, L.axleY, L.wheelZ],
    [L.wheelX + 0.055 * S, L.axleY, L.wheelZ],
    [0.036 * S, 0.036 * S],
    matIron,
    { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
  ));
  void axleShaft;

  const rRimOuter = L.rWheel;
  const rRimInner = L.rWheel - 0.062 * S;
  const rHub = 0.088 * S;
  const halfT = L.wheelThick * 0.5;
  const woodFelloeGeo = makeLatheProfile([
    [rRimInner, -halfT * 0.88],
    [rRimOuter - 0.016 * S, -halfT * 0.88],
    [rRimOuter - 0.016 * S, halfT * 0.88],
    [rRimInner, halfT * 0.88],
    [rRimInner, -halfT * 0.88]
  ], 24, null, 35);
  woodFelloeGeo.rotateZ(Math.PI * 0.5);

  const ironTireGeo = makeLatheProfile([
    [rRimOuter - 0.019 * S, -halfT],
    [rRimOuter, -halfT * 0.92],
    [rRimOuter, halfT * 0.92],
    [rRimOuter - 0.019 * S, halfT],
    [rRimOuter - 0.019 * S, -halfT]
  ], 24, null, 35);
  ironTireGeo.rotateZ(Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -halfT * 1.45],
    [rHub * 0.72, -halfT * 1.45],
    [rHub, -halfT * 0.65],
    [rHub, halfT * 0.65],
    [rHub * 0.72, halfT * 1.45],
    [0, halfT * 1.45]
  ], 16, null, 35);
  hubGeo.rotateZ(Math.PI * 0.5);

  const spokeGeo = makeRoundedBox(L.wheelThick * 0.52, (rRimInner - rHub * 0.7) + 0.04 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  const capGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.045 * S, 8);
  capGeo.rotateZ(Math.PI * 0.5);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelX, L.axleY, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    wheelPivot.add(makeMesh(`wheel_${sideTag}_felloe`, woodFelloeGeo, matWheelWood));
    wheelPivot.add(makeMesh(`wheel_${sideTag}_tire`, ironTireGeo, matWheelIron));
    wheelPivot.add(makeMesh(`wheel_${sideTag}_hub`, hubGeo, matWheelIron));

    const cap = makeMesh(`wheel_${sideTag}_linchcap`, capGeo, matBrass);
    cap.position.set(sx * (halfT * 1.42), 0, 0);
    wheelPivot.add(cap);

    const spokeCount = 8;
    const midR = (rHub * 0.75 + rRimInner) * 0.5;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const spoke = makeMesh(`wheel_${sideTag}_spoke_${si + 1}`, spokeGeo, matWheelWood);
      spoke.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
      spoke.rotation.x = ang;
      wheelPivot.add(spoke);
    }
  }
  woodFelloeGeo.dispose();
  ironTireGeo.dispose();
  hubGeo.dispose();
  spokeGeo.dispose();
  capGeo.dispose();

  // 3. Front Pull Shafts, Crossbar Yoke & Ground-Contact Prop Legs (y = 0)
  const legShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.11 * S, 0.010 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const shaftX = sx * (L.bedW * 0.33);
    const shaftStartZ = L.bedL * 0.5 - 0.16 * S;
    const shaftEndZ = L.bedL * 0.5 + L.shaftLen;
    const shaftMesh = makeMesh(
      `pull_shaft_${sideTag}`,
      makeTaperedTube(
        [[shaftX, L.bedBotY + 0.01 * S, shaftStartZ], [shaftX * 0.96, L.bedBotY + 0.06 * S, shaftEndZ - 0.24 * S], [shaftX * 0.92, L.bedBotY + 0.11 * S, shaftEndZ]],
        [0.038 * S, 0.032 * S, 0.025 * S],
        12, 8, { profile: 'rect', squareness: 0.75, capEnds: true }
      ),
      matDarkWood
    );
    animGroup.add(shaftMesh);

    const shaftCap = makeMesh(`pull_shaft_cap_${sideTag}`, new THREE.CylinderGeometry(0.028 * S, 0.030 * S, 0.06 * S, 8), matBrass);
    shaftCap.rotation.x = Math.PI * 0.5;
    shaftCap.position.set(shaftX * 0.92, L.bedBotY + 0.11 * S, shaftEndZ + 0.01 * S);
    animGroup.add(shaftCap);

    // Grounded front support leg resting cleanly at y = 0.0
    const legTopZ = L.bedL * 0.5 - 0.10 * S;
    const legFootZ = L.bedL * 0.5 + 0.04 * S;
    makeStrutBetween(
      `front_prop_leg_${sideTag}`,
      [shaftX, L.bedBotY + 0.03 * S, legTopZ],
      [shaftX, 0.026 * S, legFootZ],
      [0.030 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const shoe = makeMesh(`front_leg_shoe_${sideTag}`, legShoeGeo, matIron);
    shoe.position.set(shaftX, 0.021 * S, legFootZ);
    animGroup.add(shoe);
  }
  legShoeGeo.dispose();

  const yokeZ = L.bedL * 0.5 + 0.24 * S;
  const yokeY = L.bedBotY + 0.062 * S;
  const yokeGeo = makeRoundedBox(L.bedW * 0.72, 0.048 * S, 0.056 * S, 0.010 * S, 1, smoothVal);
  const yokeBar = markNamedPart(makeMesh('front_yoke_bar', yokeGeo, matDarkWood));
  yokeBar.position.set(0, yokeY, yokeZ);
  animGroup.add(yokeBar);
  yokeGeo.dispose();

  const towRing = makeMesh('front_tow_ring', ringGeo, matBrass);
  towRing.rotation.x = Math.PI * 0.5;
  towRing.position.set(0, yokeY, yokeZ + 0.044 * S);
  animGroup.add(towRing);
  ringGeo.dispose();

  // 4. Built-in Rear Armored Powder Coffer + Hinged Hollow Vaulted Lid (lid_pivot)
  const cofferBaseGeo = makeRecessedPanel(L.cofferW, L.cofferBaseH, L.cofferD, 0.038 * S, L.cofferBaseH * 0.72, 0.012 * S, { upAxis: '+y' });
  const cofferBase = markNamedPart(makeMesh('powder_coffer_base', cofferBaseGeo, matDarkWood));
  cofferBase.position.set(0, L.bedFloorY + L.cofferBaseH * 0.5, L.cofferCenterZ);
  animGroup.add(cofferBase);
  cofferBaseGeo.dispose();

  // Glowing incendiary pitch-flask charges seated inside the hollow coffer cavity
  const flaskGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.056 * S, 0.05 * S],
    [0.048 * S, 0.11 * S],
    [0.022 * S, 0.145 * S],
    [0.026 * S, 0.175 * S],
    [0, 0.175 * S]
  ], 12, null, 35);
  const cofferFloorY = L.bedFloorY + L.cofferBaseH * 0.28;
  for (const [fi, fx] of [[1, -0.20 * S], [2, 0], [3, 0.20 * S]]) {
    const flask = makeMesh(`coffer_pitch_flask_${fi}`, flaskGeo, fi === 2 ? matFlame : matBrass, fi !== 2);
    flask.position.set(fx, cofferFloorY, L.cofferCenterZ + (fi === 2 ? 0.015 * S : -0.015 * S));
    flask.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(flask);
  }
  flaskGeo.dispose();

  // Lock plate & glowing rune lock gem on front of coffer
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, 0.048 * S], [0.058 * S, 0.048 * S], [0.046 * S, -0.052 * S], [0, -0.078 * S], [-0.046 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffer_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.cofferHingeY - 0.038 * S, L.cofferFrontZ + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('coffer_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matFlame, false);
  lockGem.position.set(0, L.cofferHingeY - 0.036 * S, L.cofferFrontZ + 0.022 * S);
  animGroup.add(lockGem);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.cofferHingeY, L.cofferRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.cofferW, L.cofferW * 1.02, L.cofferLidH, L.cofferD, L.cofferD * 1.02, L.cofferArchH, {
    hollow: true, wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('powder_coffer_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.cofferLidH * 0.5, L.cofferD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.062 * S, L.cofferLidH + 0.014 * S, L.cofferD + 0.020 * S, L.cofferD + 0.024 * S, L.cofferArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.cofferW * 0.30], [2, L.cofferW * 0.30]]) {
    const band = makeMesh(`coffer_lid_band_${bIdx}`, lidBandGeo, matIron);
    band.position.set(bx, L.cofferLidH * 0.5, L.cofferD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.082 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const hasp = makeMesh('coffer_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.cofferD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 5. Modular Ordnance Loadout (Structure Knob: mixed_ordnance | cannonball_pyramid | empty_bed)
  const bayMinZ = L.cofferFrontZ + 0.04 * S;
  const bayMaxZ = L.bedL * 0.5 - L.bedWall - 0.03 * S;
  const bayCenterZ = (bayMinZ + bayMaxZ) * 0.5;

  if (ammoLoadout === 'mixed_ordnance') {
    // Left side: Analytical 2-layer cast-iron Cannonball Pyramid (2x2 base + 1 apex)
    const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
    const pyrCx = -0.18 * S;
    const pyrCz = bayCenterZ;
    const halfStep = L.rBall + 0.004 * S;
    const yRow1 = L.bedFloorY + L.rBall;
    const yRow2 = L.bedFloorY + L.rBall + L.rBall * Math.SQRT2;
    let bCount = 0;
    for (const dx of [-halfStep, halfStep]) {
      for (const dz of [-halfStep, halfStep]) {
        bCount++;
        const ball = makeMesh(`cannonball_base_${bCount}`, ballGeo, matIron);
        ball.position.set(pyrCx + dx, yRow1, pyrCz + dz);
        animGroup.add(ball);
      }
    }
    const apexBall = markNamedPart(makeMesh('cannonball_apex', ballGeo, matIron));
    apexBall.position.set(pyrCx, yRow2, pyrCz);
    animGroup.add(apexBall);
    ballGeo.dispose();

    // Right side: Twin Bulged Oak Gunpowder Kegs with Iron Hoops & Fuse Cords (sum-of-radii spaced)
    const kegGeo = makeLatheProfile([
      [0, 0],
      [L.rKeg * 0.80, 0],
      [L.rKeg * 0.94, L.kegH * 0.25],
      [L.rKeg, L.kegH * 0.50],
      [L.rKeg * 0.94, L.kegH * 0.75],
      [L.rKeg * 0.80, L.kegH],
      [0, L.kegH]
    ], 16, null, 35);
    const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.96, 0.011 * S, 6, 16);
    hoopGeo.rotateX(Math.PI * 0.5);

    const kegX = 0.21 * S;
    const kegSpanZ = Math.max(L.rKeg * 2 + 0.022 * S, (bayMaxZ - bayMinZ) * 0.44);
    const kegZList = (bayMaxZ - bayMinZ) >= L.rKeg * 4.2 ? [bayCenterZ - kegSpanZ * 0.5, bayCenterZ + kegSpanZ * 0.5] : [bayCenterZ];
    kegZList.forEach((kz, ki) => {
      const keg = markNamedPart(makeMesh(`powder_keg_${ki + 1}`, kegGeo, matKegWood));
      keg.position.set(kegX, L.bedFloorY, kz);
      animGroup.add(keg);

      for (const [hi, hy] of [[1, L.kegH * 0.24], [2, L.kegH * 0.76]]) {
        const hoop = makeMesh(`powder_keg_${ki + 1}_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(kegX, L.bedFloorY + hy, kz);
        animGroup.add(hoop);
      }

      const fuseGeo = makeTaperedTube(
        [[kegX, L.bedFloorY + L.kegH - 0.01 * S, kz], [kegX + 0.02 * S, L.bedFloorY + L.kegH + 0.045 * S, kz + 0.015 * S], [kegX + 0.048 * S, L.bedFloorY + L.kegH + 0.032 * S, kz + 0.035 * S]],
        [0.010 * S, 0.008 * S, 0.007 * S], 8, 6, { capEnds: true }
      );
      animGroup.add(makeMesh(`powder_keg_${ki + 1}_fuse`, fuseGeo, matCloth));
      fuseGeo.dispose();
    });
    kegGeo.dispose();
    hoopGeo.dispose();
  } else if (ammoLoadout === 'cannonball_pyramid') {
    // Full 3x2 base + 2x1 mid + 1 top Hero Cannonball Stack with timber chock rails
    const rHeroBall = 0.090 * S;
    const ballGeo = new THREE.SphereGeometry(rHeroBall, 14, 10);
    const step = rHeroBall * 2 + 0.006 * S;
    const yRow1 = L.bedFloorY + rHeroBall;
    const yRow2 = L.bedFloorY + rHeroBall + rHeroBall * Math.SQRT2;
    const yRow3 = L.bedFloorY + rHeroBall + rHeroBall * Math.SQRT2 * 2;
    let bi = 0;
    for (const bx of [-step, 0, step]) {
      for (const bz of [-step * 0.5, step * 0.5]) {
        bi++;
        const b = makeMesh(`hero_ball_row1_${bi}`, ballGeo, matIron);
        b.position.set(bx, yRow1, bayCenterZ + bz);
        animGroup.add(b);
      }
    }
    for (const [mi, mx] of [[1, -step * 0.5], [2, step * 0.5]]) {
      const b = makeMesh(`hero_ball_row2_${mi}`, ballGeo, matIron);
      b.position.set(mx, yRow2, bayCenterZ);
      animGroup.add(b);
    }
    const topBall = markNamedPart(makeMesh('hero_ball_apex', ballGeo, matBrass));
    topBall.position.set(0, yRow3, bayCenterZ);
    animGroup.add(topBall);
    ballGeo.dispose();

    const chockGeo = makeRoundedBox(step * 2.8, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.6);
    for (const [ci, cz] of [[1, bayCenterZ - step - 0.025 * S], [2, bayCenterZ + step + 0.025 * S]]) {
      const chock = makeMesh(`ammo_chock_${ci}`, chockGeo, matDarkWood);
      chock.position.set(0, L.bedFloorY + 0.021 * S, cz);
      animGroup.add(chock);
    }
    chockGeo.dispose();
  } else {
    // Empty bed: recessed floor deck cross-slats & tie-down rings for top-down richness
    const slatGeo = makeRoundedBox(L.bedW - L.bedWall * 2 - 0.03 * S, 0.018 * S, 0.075 * S, 0.005 * S, 1, 2.4);
    for (let si = 0; si < 3; si++) {
      const sz = bayMinZ + ((si + 0.5) / 3) * (bayMaxZ - bayMinZ);
      const slat = makeMesh(`bed_floor_slat_${si + 1}`, slatGeo, matDarkWood);
      slat.position.set(0, L.bedFloorY + 0.009 * S, sz);
      animGroup.add(slat);
    }
    slatGeo.dispose();
  }

  // 6. Hero Asymmetry: Left-Front Brass Siege Lantern Post + Right-Side Rolled Leather Tarp
  const postX = L.bedW * 0.5 - 0.02 * S;
  const postZ = L.bedL * 0.5 - 0.08 * S;
  const postGeo = makeTaperedTube(
    [
      [postX, L.bedTopY - 0.08 * S, postZ],
      [postX + 0.01 * S, L.bedTopY + 0.36 * S, postZ],
      [postX + 0.07 * S, L.bedTopY + 0.54 * S, postZ + 0.06 * S],
      [postX + 0.16 * S, L.bedTopY + 0.50 * S, postZ + 0.12 * S]
    ],
    [0.020 * S, 0.016 * S, 0.014 * S, 0.012 * S],
    14, 8, { capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('siege_lantern_post', postGeo, matIron)));
  postGeo.dispose();

  const lx = postX + 0.16 * S;
  const ly = L.bedTopY + 0.38 * S;
  const lz = postZ + 0.12 * S;
  makeStrutBetween('lantern_hang_link', [lx, L.bedTopY + 0.50 * S, lz], [lx, ly + 0.078 * S, lz], [0.008 * S, 0.008 * S], matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, 0.095 * S], [0.032 * S, 0.078 * S], [0.072 * S, 0.045 * S], [0.078 * S, 0.032 * S], [0, 0.032 * S]
  ], 6, null, 30);
  const lanternCap = markNamedPart(makeMesh('siege_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lx, ly + 0.025 * S, lz);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.075 * S], [0.068 * S, -0.075 * S], [0.074 * S, -0.055 * S], [0, -0.055 * S]
  ], 6, null, 30);
  const lanternBase = makeMesh('siege_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lx, ly, lz);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.058 * S, 0.052 * S, 0.115 * S, 6);
  const lanternGlass = makeMesh('siege_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lx, ly, lz);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
  const flameCore = makeMesh('siege_lantern_flame', flameCoreGeo, matFlame, false);
  flameCore.position.set(lx, ly - 0.005 * S, lz);
  flameCore.scale.set(0.85, 1.35, 0.85);
  animGroup.add(flameCore);
  flameCoreGeo.dispose();

  // Right-side asymmetric rolled canvas/leather tarp strapped to outer rail
  const rTarp = 0.052 * S;
  const tarpLen = 0.42 * S;
  const tarpGeo = makeLatheProfile([
    [0, -tarpLen * 0.5], [rTarp * 0.92, -tarpLen * 0.5], [rTarp, -tarpLen * 0.35],
    [rTarp * 0.96, 0], [rTarp, tarpLen * 0.35], [rTarp * 0.92, tarpLen * 0.5], [0, tarpLen * 0.5]
  ], 12, null, 35);
  tarpGeo.rotateX(Math.PI * 0.5);
  const tarpX = -(L.bedW * 0.5 + rTarp * 0.72);
  const tarpY = L.bedTopY - 0.055 * S;
  const tarpZ = 0.16 * S;
  const tarpMesh = markNamedPart(makeMesh('side_rolled_tarp', tarpGeo, matCloth));
  tarpMesh.position.set(tarpX, tarpY, tarpZ);
  animGroup.add(tarpMesh);
  tarpGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(rTarp + 0.006 * S, 0.009 * S, 6, 14);
  for (const [si, sz] of [[1, tarpZ - 0.12 * S], [2, tarpZ + 0.12 * S]]) {
    const strap = makeMesh(`tarp_strap_${si}`, strapGeo, matBrass);
    strap.position.set(tarpX, tarpY, sz);
    animGroup.add(strap);
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // 7. 512px Heraldic Siege Crest & Warning Stencil Decals
  const matFrontDecal = makeCanvasDecal('mat_cart_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(24, 24, w - 48, 34);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE ORDNANCE IV', w * 0.5, 42, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 32, h * 0.66, 22, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 32, h * 0.66, 22, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5, h * 0.50, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('cart_front_crest', bedMesh, matFrontDecal, [0.46 * S, 0.20 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSideDecal = makeCanvasDecal('mat_cart_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E251E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B68A45';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY AMMO', w * 0.5, h * 0.5, w - 56);
  }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('cart_side_stencil_l', bedMesh, matSideDecal, [0.42 * S, 0.15 * S], {
    face: '+x',
    offsetUV: [0.02 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bedFloorY + 0.06 * S, bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.cofferLidH + L.cofferArchH, L.cofferD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, yokeY, yokeZ + 0.06 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });

  addAutoCollider([bedMesh, cofferBase], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addCollider({
    name: 'col_cart_shafts',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bedBotY * 0.55, L.bedL * 0.5 + L.shaftLen * 0.48],
    halfExtents: [L.bedW * 0.38, L.bedBotY * 0.55, L.shaftLen * 0.52],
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