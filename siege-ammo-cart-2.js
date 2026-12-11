// Asset: siege_ammo_cart | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ammo_resupply', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'cart', 'ammo', 'ordnance', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside covered rear magazine bay for powder kegs or volatile pickups',
    top_stack: 'Top center of vaulted magazine lid for stacking crates, lanterns, or small props',
    slot_1: 'Front open ordnance rack for cannonballs, siege bolts, or supply bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironclad_oak',
      options: ['ironclad_oak', 'crimson_siege', 'obsidian_forge']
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
      min: 1.32,
      max: 1.84,
      step: 0.13
    },
    hasAmmoLoad: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironclad Siege Cart',
      values: { colorway: 'ironclad_oak', accentColor: '', cartLength: 1.56, hasAmmoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cart',
      values: { colorway: 'obsidian_forge', accentColor: '', cartLength: 1.32, hasAmmoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Caisson',
      values: { colorway: 'crimson_siege', accentColor: '', cartLength: 1.84, hasAmmoLoad: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Bombard Cart',
      values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', cartLength: 1.56, hasAmmoLoad: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Empty Supply Wagon',
      values: { colorway: 'crimson_siege', accentColor: '#00E5FF', cartLength: 1.70, hasAmmoLoad: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_cannonball_stack',
    'ironbound_powder_keg',
    'siege_battering_ram',
    'wooden_palisade_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironclad_oak', 'crimson_siege', 'obsidian_forge'], 'ironclad_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.32, 1.84, 1.56);
  const hasAmmoLoad = options.hasAmmoLoad !== undefined ? Boolean(options.hasAmmoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasAmmoLoad, openAmount, nightMode, scale: scaleVal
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
    ironclad_oak: {
      wood: '#8F5E36', darkWood: '#633F23', iron: '#3A424D', brass: '#D4A24C',
      cloth: '#A63A3A', kegWood: '#7A4B28', ember: '#FF9E2C'
    },
    crimson_siege: {
      wood: '#7A302B', darkWood: '#4E221F', iron: '#323842', brass: '#E2B352',
      cloth: '#C93B4B', kegWood: '#6E4526', ember: '#FF6B2B'
    },
    obsidian_forge: {
      wood: '#5A4A3E', darkWood: '#3A312B', iron: '#2A3039', brass: '#B89552',
      cloth: '#3D5A80', kegWood: '#523B2B', ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const bedW = 1.04 * S;
  const bedL = cartLength * S;
  const bedH = 0.42 * S;
  const rWheel = 0.44 * S;
  const tireW = 0.11 * S;
  const axleY = rWheel;
  const axleZ = -0.10 * S;
  const wheelTrackHalfW = bedW * 0.5 + 0.115 * S;
  const bedBotY = axleY + 0.08 * S;
  const bedTopY = bedBotY + bedH;
  const bedInnerFloorY = bedBotY + bedH * 0.22;
  const lidD = bedL * 0.50;
  const lidH = 0.12 * S;
  const archH = 0.11 * S;
  const lidHingeY = bedTopY;
  const lidHingeZ = -bedL * 0.5;
  const drawbarLen = 0.64 * S;
  const rBall = 0.095 * S;
  const rKeg = 0.132 * S;
  const kegH = 0.29 * S;

  const L = strictLayout({
    S, bedW, bedL, bedH, rWheel, tireW, axleY, axleZ, wheelTrackHalfW,
    bedBotY, bedTopY, bedInnerFloorY, lidD, lidH, archH, lidHingeY, lidHingeZ,
    drawbarLen, rBall, rKeg, kegH
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.82, metalness: 0.02, weathering: 'subtle'
  });
  const matKegWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.kegWood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, aoAxis: 'radial_x'
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_cart_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_cart_rope', 'secondary_trim', {
    color: '#C7A675', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
  });
  const matEmber = makeMat('mat_cart_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.26,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.kegWood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_cart_cloth) matByName.mat_cart_cloth.color.set(p.cloth);
    if (matByName.mat_cart_ember) {
      matByName.mat_cart_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cart_ember, eHex, 0.26);
      setNightEmissive(matByName.mat_cart_ember, eHex, 1.55);
    }
  });

  // --- Primary Chassis & Hollow Cart Bed ---
  const bedGeo = makeRecessedPanel(L.bedW, L.bedH, L.bedL, 0.068 * S, L.bedH * 0.78, 0.016 * S, { upAxis: '+y' });
  const bedMesh = markNamedPart(makeMesh('cart_bed', bedGeo, matWood));
  bedMesh.position.set(0, L.bedBotY + L.bedH * 0.5, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.144 * S, L.bedH * 0.70, 0.046 * S, 0.008 * S, 1, 2.8));
  const divider = makeMesh('cart_bay_divider', dividerGeo, matDarkWood);
  divider.position.set(0, L.bedInnerFloorY + L.bedH * 0.34, 0.015 * S);
  animGroup.add(divider);
  dividerGeo.dispose();

  // Undercarriage timber rails, axle bolsters, front drawbar shafts & resting prop-legs
  const railLen = L.bedL + L.drawbarLen;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, railLen, 0.014 * S, 2, 2.5));
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.105 * S, 0.18 * S, 0.014 * S, 1, 2.6));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.bedBotY - 0.04 * S, 0.072 * S, 0.012 * S, 1, 2.6));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.048 * S, 0.125 * S, 0.010 * S, 1, 2.8));
  const gripWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, 0.096 * S, 0.12 * S, 0.014 * S, 1, 2.6));

  const railX = L.bedW * 0.34;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`chassis_rail_${tag}`, railGeo, matDarkWood));
    rail.position.set(sgn * railX, L.bedBotY - 0.036 * S, L.drawbarLen * 0.5 - 0.02 * S);
    animGroup.add(rail);

    const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matIron);
    bolster.position.set(sgn * railX, L.axleY + 0.015 * S, L.axleZ);
    animGroup.add(bolster);

    const legZ = L.bedL * 0.38;
    const leg = makeMesh(`front_prop_leg_${tag}`, legGeo, matDarkWood);
    leg.position.set(sgn * railX, (L.bedBotY - 0.04 * S) * 0.5 + 0.022 * S, legZ);
    animGroup.add(leg);

    const shoe = makeMesh(`front_prop_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(sgn * railX, 0.024 * S, legZ);
    animGroup.add(shoe);

    makeStrutBetween(`prop_leg_brace_${tag}`, [sgn * railX, L.bedBotY - 0.04 * S, legZ - 0.24 * S], [sgn * railX, L.bedBotY * 0.42, legZ], 0.024 * S, matIron, { embed: 0.018 * S, parent: animGroup });

    const cap = makeMesh(`drawbar_tip_${tag}`, gripWrapGeo, matIron);
    cap.position.set(sgn * railX, L.bedBotY - 0.036 * S, L.bedL * 0.5 + L.drawbarLen - 0.07 * S);
    animGroup.add(cap);
  }
  railGeo.dispose(); bolsterGeo.dispose(); legGeo.dispose(); shoeGeo.dispose(); gripWrapGeo.dispose();

  const crossbarZ = L.bedL * 0.5 + L.drawbarLen - 0.08 * S;
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(railX * 2 + 0.22 * S, 0.064 * S, 0.068 * S, 0.016 * S, 2, 2.4));
  const crossbar = markNamedPart(makeMesh('drawbar_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.bedBotY - 0.036 * S, crossbarZ);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const towRing = makeMesh('drawbar_tow_ring', new THREE.TorusGeometry(0.058 * S, 0.014 * S, 8, 16), matBrass);
  towRing.rotation.x = Math.PI * 0.5;
  towRing.position.set(0, L.bedBotY - 0.036 * S, crossbarZ + 0.065 * S);
  animGroup.add(towRing);

  // Heavy forged-iron cross-axle connecting both wheel hubs
  makeStrutBetween('cart_main_axle', [-L.wheelTrackHalfW, L.axleY, L.axleZ], [L.wheelTrackHalfW, L.axleY, L.axleZ], 0.044 * S, matIron, { embed: 0.024 * S, radialSeg: 10, parent: animGroup });

  // --- Secondary Structural Hardware: Corner L-Posts, Side Ribs, Iron Straps & Rivets ---
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.bedH + 0.018 * S, 0.064 * S, 0.010 * S, 1, 3.0));
  const sideStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, L.bedL + 0.012 * S, 0.005 * S, 1, 3.0));
  const endStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.016 * S, 0.052 * S, 0.022 * S, 0.005 * S, 1, 3.0));
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bedH + 0.024 * S, 0.064 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = makeMesh(`bed_corner_${xTag}_${zTag}`, cornerGeo, matIron);
      post.position.set(sx * (L.bedW * 0.5 - 0.014 * S), L.bedBotY + L.bedH * 0.5, sz * (L.bedL * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const yOff of [0.14, 0.86]) {
        const riv = makeMesh(`corner_rivet_${xTag}_${zTag}_${yOff > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.bedW * 0.5 + 0.014 * S), L.bedBotY + L.bedH * yOff, sz * (L.bedL * 0.5 - 0.014 * S));
        animGroup.add(riv);
      }
    }

    for (const [si, yFrac] of [[1, 0.20], [2, 0.84]]) {
      const strap = makeMesh(`side_iron_strap_${xTag}_${si}`, sideStrapGeo, matIron);
      strap.position.set(sx * (L.bedW * 0.5 + 0.009 * S), L.bedBotY + L.bedH * yFrac, 0);
      animGroup.add(strap);
    }

    for (const [ri, zFrac] of [[1, -0.26], [2, 0.02], [3, 0.28]]) {
      const st = makeMesh(`side_stanchion_${xTag}_${ri}`, stanchionGeo, matDarkWood);
      st.position.set(sx * (L.bedW * 0.5 + 0.016 * S), L.bedBotY + L.bedH * 0.5, L.bedL * zFrac);
      st.rotation.z = (rand() - 0.5) * 0.03;
      animGroup.add(st);

      const stRiv = makeMesh(`stanchion_rivet_${xTag}_${ri}`, rivetGeo, matBrass);
      stRiv.position.set(sx * (L.bedW * 0.5 + 0.038 * S), L.bedBotY + L.bedH * 0.84, L.bedL * zFrac);
      animGroup.add(stRiv);
    }
  }
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    for (const [ei, yFrac] of [[1, 0.18], [2, 0.86]]) {
      const strap = makeMesh(`end_iron_strap_${zTag}_${ei}`, endStrapGeo, matIron);
      strap.position.set(0, L.bedBotY + L.bedH * yFrac, sz * (L.bedL * 0.5 + 0.009 * S));
      animGroup.add(strap);
    }
  }
  cornerGeo.dispose(); sideStrapGeo.dispose(); endStrapGeo.dispose(); stanchionGeo.dispose(); rivetGeo.dispose();

  // Front & rear 256px ordnance crest decals
  const matOrdnanceDecal = makeCanvasDecal('mat_ordnance_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B221A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 6, h * 0.33, 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0CC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE IV', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('cart_front_crest', bedMesh, matOrdnanceDecal, [0.36 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('cart_rear_crest', bedMesh, matOrdnanceDecal, [0.36 * S, 0.17 * S], {
    face: '-z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // --- Articulated Iron-Rimmed Spoked Wheels (radial_x AO, centered at local [0,0,0]) ---
  const tireRimGeo = makeLatheProfile([
    [L.rWheel - 0.032 * S, -L.tireW * 0.5],
    [L.rWheel, -L.tireW * 0.46],
    [L.rWheel, L.tireW * 0.46],
    [L.rWheel - 0.032 * S, L.tireW * 0.5],
    [L.rWheel - 0.032 * S, -L.tireW * 0.5]
  ], 20);
  tireRimGeo.rotateZ(Math.PI * 0.5);

  const felloeGeo = makeLatheProfile([
    [L.rWheel - 0.105 * S, -L.tireW * 0.44],
    [L.rWheel - 0.028 * S, -L.tireW * 0.44],
    [L.rWheel - 0.028 * S, L.tireW * 0.44],
    [L.rWheel - 0.105 * S, L.tireW * 0.44],
    [L.rWheel - 0.105 * S, -L.tireW * 0.44]
  ], 20);
  felloeGeo.rotateZ(Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -L.tireW * 0.78],
    [0.095 * S, -L.tireW * 0.76],
    [0.115 * S, -L.tireW * 0.35],
    [0.115 * S, L.tireW * 0.35],
    [0.095 * S, L.tireW * 0.76],
    [0, L.tireW * 0.78]
  ], 14);
  hubGeo.rotateZ(Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.062 * S, -0.020 * S],
    [0.052 * S, 0.028 * S],
    [0, 0.038 * S]
  ], 12);
  hubCapGeo.rotateZ(Math.PI * 0.5);

  const spokeLen = L.rWheel - 0.14 * S;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, spokeLen, 0.048 * S, 0.008 * S, 1, 2.6));
  const spokeCount = 8;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelTrackHalfW, L.axleY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    wPivot.add(makeMesh(`wheel_tire_${tag}`, tireRimGeo, matWheelIron));
    wPivot.add(makeMesh(`wheel_felloe_${tag}`, felloeGeo, matWheelWood));
    wPivot.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelIron));

    const cap = makeMesh(`wheel_hub_cap_${tag}`, hubCapGeo, matWheelBrass);
    cap.position.set(sgn * (L.tireW * 0.78), 0, 0);
    if (sgn < 0) cap.rotation.y = Math.PI;
    wPivot.add(cap);

    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const spoke = makeMesh(`wheel_spoke_${tag}_${si + 1}`, spokeGeo, matWheelWood);
      const midR = 0.08 * S + spokeLen * 0.5;
      spoke.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
      spoke.rotation.x = ang;
      wPivot.add(spoke);
    }
  }
  tireRimGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose();

  // --- Hinged Rear Armored Magazine Lid (lid_pivot, hollow vaulted lid) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bedW, L.bedW * 1.02, L.lidH, L.lidD, L.lidD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_magazine_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.lidD + 0.024 * S, L.lidD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.bedW * 0.30], [2, L.bedW * 0.30]]) {
    const band = makeMesh(`lid_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.045 * S], [0.048 * S, 0.045 * S], [0.036 * S, -0.055 * S], [0, -0.078 * S], [-0.036 * S, -0.055 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('lid_lock_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.006 * S, L.lidD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const sealGem = makeMesh('lid_lock_seal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matEmber, false);
  sealGem.position.set(0, -0.016 * S, L.lidD + 0.030 * S);
  lidOffset.add(sealGem);

  const knuckleGeo = makeLatheProfile([
    [0, -0.038 * S], [0.022 * S, -0.036 * S], [0.022 * S, 0.036 * S], [0, 0.038 * S]
  ], 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [ki, kx] of [[1, -L.bedW * 0.30], [2, L.bedW * 0.30]]) {
    const kn = makeMesh(`lid_hinge_knuckle_${ki}`, knuckleGeo, matBrass);
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // --- Structure Knob: Siege Ammo Load (Cannonball Pyramid + Banded Powder Kegs + Siege Bolts) ---
  if (hasAmmoLoad) {
    // Front open rack: 2x2 + 1 cast-iron cannonball pyramid (analytically spaced, zero overlap)
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.025, freq: 4.2, seed: 19 });
    const frontBayZ = L.bedL * 0.25;
    const ballPitch = L.rBall + 0.008 * S;
    const row1Y = L.bedInnerFloorY + L.rBall - 0.006 * S;
    const row2Y = L.bedInnerFloorY + L.rBall + L.rBall * Math.SQRT2 - 0.008 * S;

    const ballCoords = [
      [-ballPitch, row1Y, frontBayZ - ballPitch],
      [ballPitch, row1Y, frontBayZ - ballPitch],
      [-ballPitch, row1Y, frontBayZ + ballPitch],
      [ballPitch, row1Y, frontBayZ + ballPitch],
      [0, row2Y, frontBayZ]
    ];
    for (let bi = 0; bi < ballCoords.length; bi++) {
      const [bx, by, bz] = ballCoords[bi];
      const ball = makeMesh(`siege_cannonball_${bi + 1}`, ballGeo, matIron);
      ball.position.set(bx, by, bz);
      ball.rotation.set(rand() * 2.0, rand() * 2.0, rand() * 2.0);
      animGroup.add(ball);
    }
    ballGeo.dispose();

    // Red cloth tarp rolled along front inner lip
    const tarpGeo = makeTaperedTube(
      [[-L.bedW * 0.36, L.bedInnerFloorY + 0.045 * S, L.bedL * 0.42], [0, L.bedInnerFloorY + 0.050 * S, L.bedL * 0.43], [L.bedW * 0.36, L.bedInnerFloorY + 0.045 * S, L.bedL * 0.42]],
      [0.042 * S, 0.048 * S, 0.042 * S],
      10, 10, { capEnds: true }
    );
    animGroup.add(makeMesh('front_cloth_tarp', tarpGeo, matCloth));
    tarpGeo.dispose();

    // Rear magazine bay: twin iron-banded powder kegs (spaced by sum of radii + clearance)
    const kegGeo = makeLatheProfile([
      [0, -L.kegH * 0.5],
      [L.rKeg * 0.80, -L.kegH * 0.5],
      [L.rKeg * 0.96, -L.kegH * 0.22],
      [L.rKeg, 0],
      [L.rKeg * 0.96, L.kegH * 0.22],
      [L.rKeg * 0.80, L.kegH * 0.5],
      [0, L.kegH * 0.5]
    ], 14);
    const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.965, 0.011 * S, 6, 16);
    hoopGeo.rotateX(Math.PI * 0.5);

    const kegZ = -L.bedL * 0.25;
    const kegY = L.bedInnerFloorY + L.kegH * 0.5 - 0.005 * S;
    for (const [ki, kx] of [[1, -(L.rKeg + 0.032 * S)], [2, L.rKeg + 0.032 * S]]) {
      const keg = markNamedPart(makeMesh(`powder_keg_${ki}`, kegGeo, matKegWood));
      keg.position.set(kx, kegY, kegZ);
      keg.rotation.y = ki * 0.9;
      animGroup.add(keg);

      for (const [hi, hy] of [[1, -L.kegH * 0.24], [2, L.kegH * 0.24]]) {
        const hoop = makeMesh(`powder_keg_hoop_${ki}_${hi}`, hoopGeo, matIron);
        hoop.position.set(kx, kegY + hy, kegZ);
        animGroup.add(hoop);
      }

      const fuseGeo = makeTaperedTube(
        [[0, 0, 0], [0.015 * S, 0.038 * S, 0.012 * S], [0.032 * S, 0.056 * S, 0.004 * S]],
        [0.008 * S, 0.006 * S, 0.005 * S],
        6, 6, { capEnds: true }
      );
      const fuse = makeMesh(`powder_keg_fuse_${ki}`, fuseGeo, matRope);
      fuse.position.set(kx, kegY + L.kegH * 0.5 - 0.004 * S, kegZ);
      animGroup.add(fuse);
      fuseGeo.dispose();
    }
    kegGeo.dispose(); hoopGeo.dispose();
  }

  // --- Hero Asymmetry: Front-Left Wrought-Iron Hanging Siege Lantern (+X, +Z) ---
  const postBaseX = L.bedW * 0.5 - 0.014 * S;
  const postBaseZ = L.bedL * 0.5 - 0.014 * S;
  const craneGeo = makeTaperedTube([
    [postBaseX, L.bedTopY - 0.02 * S, postBaseZ],
    [postBaseX + 0.02 * S, L.bedTopY + 0.34 * S, postBaseZ + 0.02 * S],
    [postBaseX + 0.08 * S, L.bedTopY + 0.50 * S, postBaseZ + 0.14 * S],
    [postBaseX + 0.10 * S, L.bedTopY + 0.44 * S, postBaseZ + 0.24 * S]
  ], [0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S], 14, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('siege_lantern_crane', craneGeo, matIron)));
  craneGeo.dispose();

  const lantX = postBaseX + 0.10 * S;
  const lantTopY = L.bedTopY + 0.43 * S;
  const lantZ = postBaseZ + 0.24 * S;

  const lantRing = makeMesh('siege_lantern_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12), matBrass);
  lantRing.position.set(lantX, lantTopY - 0.02 * S, lantZ);
  animGroup.add(lantRing);

  const lantCapGeo = makeLatheProfile([
    [0, 0.072 * S], [0.032 * S, 0.062 * S], [0.082 * S, 0.012 * S], [0.076 * S, 0], [0, 0]
  ], 6);
  const lantCap = makeMesh('siege_lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantX, lantTopY - 0.11 * S, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, -0.072 * S], [0.056 * S, -0.070 * S], [0.068 * S, 0.068 * S], [0, 0.070 * S]
  ], 6);
  const lantGlass = makeMesh('siege_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantTopY - 0.18 * S, lantZ);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantEmber = markNamedPart(makeMesh('siege_lantern_ember', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matEmber, false));
  lantEmber.position.set(lantX, lantTopY - 0.18 * S, lantZ);
  animGroup.add(lantEmber);

  const lantBaseGeo = makeLatheProfile([
    [0, -0.034 * S], [0.044 * S, -0.030 * S], [0.072 * S, 0.012 * S], [0, 0.014 * S]
  ], 6);
  const lantBase = makeMesh('siege_lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantX, lantTopY - 0.26 * S, lantZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  // --- Counter-Asymmetry: Right-Side Strapped Ramrod & Coiled Rope (-X) ---
  const toolX = -(L.bedW * 0.5 + 0.048 * S);
  const toolY = L.bedTopY - 0.09 * S;
  const ramrodZ0 = L.bedL * 0.08;
  const ramrodZ1 = L.bedL * 0.46;
  makeStrutBetween('side_ramrod_shaft', [toolX, toolY, ramrodZ0], [toolX, toolY, ramrodZ1], 0.016 * S, matWood, { parent: animGroup });

  const ramHeadGeo = makeLatheProfile([
    [0, -0.055 * S], [0.036 * S, -0.050 * S], [0.036 * S, 0.050 * S], [0, 0.055 * S]
  ], 10);
  ramHeadGeo.rotateX(Math.PI * 0.5);
  const ramHead = makeMesh('side_ramrod_head', ramHeadGeo, matBrass);
  ramHead.position.set(toolX, toolY, ramrodZ1 + 0.04 * S);
  animGroup.add(ramHead);
  ramHeadGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hz] of [[1, ramrodZ0 + 0.06 * S], [2, ramrodZ1 - 0.06 * S]]) {
    const hk = makeMesh(`side_tool_hook_${hi}`, hookGeo, matIron);
    hk.position.set(toolX + 0.020 * S, toolY - 0.012 * S, hz);
    animGroup.add(hk);
  }
  hookGeo.dispose();

  const ropeCoil = makeMesh('side_coiled_rope', new THREE.TorusGeometry(0.082 * S, 0.022 * S, 8, 16), matRope);
  ropeCoil.rotation.y = Math.PI * 0.5;
  ropeCoil.position.set(-(L.bedW * 0.5 + 0.032 * S), L.bedBotY + L.bedH * 0.62, -L.bedL * 0.34);
  animGroup.add(ropeCoil);

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bedInnerFloorY + 0.14 * S, -L.bedL * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bedInnerFloorY + 0.22 * S, L.bedL * 0.25], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small']
  });

  addAutoCollider(bedMesh, { name: 'col_cart_body', type: 'box', parentNode: animGroup, pad: 0.08 * S, layer: 'prop' });
  addCollider({
    name: 'col_cart_drawbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.bedBotY * 0.5, L.bedL * 0.5 + L.drawbarLen * 0.45],
    halfExtents: [railX + 0.08 * S, L.bedBotY * 0.5, L.drawbarLen * 0.52],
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