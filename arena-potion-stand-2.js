// Asset: arena_potion_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized arena potion vendor stand with articulated cabinet doors, sliding supply drawer,
// tiered glowing potion bottles, side elixir keg, and toggleable arena banner canopy + lantern.

export const meta = {
  id: 'arena_potion_stand',
  name: 'Arena Potion Stand',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'vendor_counter', 'refill_station', 'customizable_colorway'],
  sceneTags: ['arena', 'potion', 'stand', 'booth', 'alchemy', 'dungeon', 'fantasy', 'vendor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower cabinet bay for reserve potion crates or alchemical relics',
    slot_1: 'Left front tasting counter slot for hero potion pickups or mugs',
    slot_2: 'Center front tasting counter slot for featured arena elixir',
    slot_3: 'Right front tasting counter slot for coin pouch or ledger',
    top_stack: 'Upper display shelf center for small props or glowing flasks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_crimson',
      options: ['gladiator_crimson', 'arcane_cobalt', 'champion_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.15,
      max: 1.75,
      step: 0.05
    },
    hasCanopy: {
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
      label: 'Gladiator Crimson Stand',
      values: { colorway: 'gladiator_crimson', accentColor: '', standWidth: 1.40, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Potion Bar',
      values: { colorway: 'arcane_cobalt', accentColor: '', standWidth: 1.15, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Pavilion',
      values: { colorway: 'champion_emerald', accentColor: '', standWidth: 1.75, hasCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Arena Apothecary',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', standWidth: 1.45, hasCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Uncovered Elixir Counter',
      values: { colorway: 'champion_emerald', accentColor: '#FF9E2C', standWidth: 1.55, hasCanopy: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_health_elixir_flask',
    'gladiator_weapon_rack',
    'arena_brazier_torch',
    'alchemist_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_crimson', 'arcane_cobalt', 'champion_emerald'], 'gladiator_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 1.15, 1.75, 1.40);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    gladiator_crimson: {
      wood: '#8E5B34', darkWood: '#5C3920', stone: '#80796E', cloth: '#B8323E',
      clothTrim: '#F2E5C8', iron: '#3A414A', brass: '#D4A24C',
      potionA: '#FF3B6B', potionB: '#00D8FF', lantern: '#FF9E2C'
    },
    arcane_cobalt: {
      wood: '#7A5438', darkWood: '#4B3222', stone: '#727A86', cloth: '#2B5EB8',
      clothTrim: '#E6EDF8', iron: '#343C48', brass: '#C9B26B',
      potionA: '#00E5FF', potionB: '#C25BFF', lantern: '#4FE3FF'
    },
    champion_emerald: {
      wood: '#8A6136', darkWood: '#543A1F', stone: '#7C7A70', cloth: '#2F7D4E',
      clothTrim: '#F5E8C7', iron: '#3E4246', brass: '#E0AE42',
      potionA: '#42E67B', potionB: '#FF9E2C', lantern: '#FFB340'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_crimson;
  const primaryPotionHex = resolveHex(accentColor, pal.potionA);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const counterW = standWidth * S;
  const counterD = 0.70 * S;
  const plinthH = 0.08 * S;
  const bodyH = 0.80 * S;
  const topThick = 0.068 * S;
  const counterTopY = plinthH + bodyH + topThick;
  const cabBayW = counterW * 0.62;
  const cabBayH = 0.44 * S;
  const cabBayCenterY = plinthH + 0.055 * S + cabBayH * 0.5;
  const drawerW = counterW * 0.62;
  const drawerH = 0.16 * S;
  const drawerCenterY = plinthH + bodyH - 0.055 * S - drawerH * 0.5;
  const postH = 1.06 * S;
  const roofBaseY = counterTopY + postH;
  const roofPitchH = 0.34 * S;
  const roofW = counterW + 0.24 * S;
  const roofD = counterD + 0.28 * S;
  const kegRBelly = 0.165 * S;
  const kegLen = 0.34 * S;
  const kegX = counterW * 0.5 + kegRBelly + 0.085 * S;

  const L = strictLayout({
    S, counterW, counterD, plinthH, bodyH, topThick, counterTopY,
    cabBayW, cabBayH, cabBayCenterY, drawerW, drawerH, drawerCenterY,
    postH, roofBaseY, roofPitchH, roofW, roofD, kegRBelly, kegLen, kegX
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_stand_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matClothTrim = makeMat('mat_stand_cloth_trim', 'secondary_trim', {
    color: pal.clothTrim, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.57, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_stand_cork', 'wood_natural', {
    color: '#C49664', roughness: 0.85, metalness: 0.01, microKind: 'cork'
  });
  const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
    color: '#A8DCF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matPotionA = makeMat('mat_potion_primary', 'emissive_core', {
    color: primaryPotionHex, roughness: 0.14, metalness: 0.10,
    emissive: primaryPotionHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: primaryPotionHex, dayEmissiveIntensity: 0.32,
    nightEmissive: primaryPotionHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPotionB = makeMat('mat_potion_secondary', 'emissive_core', {
    color: pal.potionB, roughness: 0.14, metalness: 0.10,
    emissive: pal.potionB, emissiveIntensity: nightMode ? 1.40 : 0.30,
    dayEmissive: pal.potionB, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.potionB, nightEmissiveIntensity: 1.40
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: lanternHex, roughness: 0.12, metalness: 0.08,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.26,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_crimson;
    const pAHex = rHex(applied.accentColor, p.potionA);
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
    if (matByName.mat_stand_cloth_trim) matByName.mat_stand_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_potion_primary) {
      matByName.mat_potion_primary.color.set(pAHex);
      setDayEmissive(matByName.mat_potion_primary, pAHex, 0.32);
      setNightEmissive(matByName.mat_potion_primary, pAHex, 1.45);
    }
    if (matByName.mat_potion_secondary) {
      matByName.mat_potion_secondary.color.set(p.potionB);
      setDayEmissive(matByName.mat_potion_secondary, p.potionB, 0.30);
      setNightEmissive(matByName.mat_potion_secondary, p.potionB, 1.40);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_glow, lHex, 0.26);
      setNightEmissive(matByName.mat_lantern_glow, lHex, 1.65);
    }
  });

  // ---- 1. Grounded Arena Stone Plinth & Timber Counter Frame ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.08 * S, L.plinthH, L.counterD + 0.06 * S, 0.016 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('stand_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sidePierW = (L.counterW - L.cabBayW) * 0.5;
  const sidePierGeo = makeRoundedBox(sidePierW, L.bodyH, L.counterD, 0.014 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    const pier = makeMesh(`stand_side_pier_${sx > 0 ? 'l' : 'r'}`, sidePierGeo, matWood);
    pier.position.set(sx * (L.cabBayW * 0.5 + sidePierW * 0.5), L.plinthH + L.bodyH * 0.5, 0);
    animGroup.add(pier);
  }
  sidePierGeo.dispose();

  // Hollow lower cabinet alcove (+z open) & upper drawer bay (+z open)
  const cabAlcoveGeo = makeRecessedPanel(L.cabBayW, L.cabBayH + 0.07 * S, L.counterD - 0.02 * S, 0.036 * S, L.counterD * 0.62, 0.010 * S, { upAxis: '+z' });
  const cabAlcove = markNamedPart(makeMesh('stand_cabinet_alcove', cabAlcoveGeo, matDarkWood));
  cabAlcove.position.set(0, L.cabBayCenterY, -0.008 * S);
  cabAlcove.userData.aoOccluder = false;
  animGroup.add(cabAlcove);
  cabAlcoveGeo.dispose();

  const drawerBayH = L.bodyH - (L.cabBayH + 0.07 * S) + 0.012 * S;
  const drawerBayGeo = makeRecessedPanel(L.drawerW, drawerBayH, L.counterD - 0.02 * S, 0.032 * S, L.counterD * 0.58, 0.010 * S, { upAxis: '+z' });
  const drawerBay = makeMesh('stand_drawer_bay', drawerBayGeo, matDarkWood);
  drawerBay.position.set(0, L.plinthH + L.bodyH - drawerBayH * 0.5, -0.008 * S);
  drawerBay.userData.aoOccluder = false;
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  // Rear timber backing & cross-bracing for rich back_34 view
  const rearKickGeo = makeRoundedBox(L.counterW - 0.06 * S, L.bodyH - 0.04 * S, 0.032 * S, 0.008 * S, 1, smooth);
  const rearKick = makeMesh('stand_rear_panel', rearKickGeo, matWood);
  rearKick.position.set(0, L.plinthH + L.bodyH * 0.5, -L.counterD * 0.5 + 0.004 * S);
  animGroup.add(rearKick);
  rearKickGeo.dispose();

  const rearZ = -L.counterD * 0.5 - 0.012 * S;
  makeStrutBetween('stand_rear_brace_a', [-L.counterW * 0.42, L.plinthH + 0.06 * S, rearZ], [L.counterW * 0.42, L.plinthH + L.bodyH - 0.06 * S, rearZ], 0.018 * S, matDarkWood, { embed: 0.01 * S, parent: animGroup });
  makeStrutBetween('stand_rear_brace_b', [L.counterW * 0.42, L.plinthH + 0.06 * S, rearZ], [-L.counterW * 0.42, L.plinthH + L.bodyH - 0.06 * S, rearZ], 0.018 * S, matDarkWood, { embed: 0.01 * S, parent: animGroup });

  const rearShelfGeo = makeRoundedBox(L.counterW * 0.58, 0.034 * S, 0.16 * S, 0.008 * S, 1, smooth);
  const rearShelf = makeMesh('stand_rear_ledger_shelf', rearShelfGeo, matDarkWood);
  rearShelf.position.set(0, L.plinthH + L.bodyH * 0.55, -L.counterD * 0.5 - 0.075 * S);
  animGroup.add(rearShelf);
  rearShelfGeo.dispose();

  // Corner forged iron trim brackets & rivets on counter body
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.bodyH + 0.016 * S, 0.058 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`stand_corner_iron_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.counterW * 0.5 - 0.014 * S), L.plinthH + L.bodyH * 0.5, sz * (L.counterD * 0.5 - 0.014 * S));
      animGroup.add(brk);

      for (const ry of [0.18, 0.50, 0.82]) {
        const rv = makeMesh(`stand_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round(ry * 10)}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.counterW * 0.5 - 0.012 * S), L.plinthH + L.bodyH * ry, sz * (L.counterD * 0.5 + 0.014 * S));
        animGroup.add(rv);
      }
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Interior Reserve Jugs inside Lower Cabinet Bay ----
  const reserveJugGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.074 * S, 0.06 * S], [0.070 * S, 0.14 * S],
    [0.032 * S, 0.19 * S], [0.036 * S, 0.22 * S], [0, 0.22 * S]
  ], 12);
  const reserveCorkGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.036 * S], [0, 0.036 * S]], 10);
  const cabFloorY = L.cabBayCenterY - L.cabBayH * 0.5 + 0.022 * S;
  for (const [ji, jx, jz, jMat] of [
    [1, -L.cabBayW * 0.24, -0.02 * S, matPotionA],
    [2, L.cabBayW * 0.22, -0.04 * S, matPotionB]
  ]) {
    const jug = makeMesh(`cabinet_reserve_jug_${ji}`, reserveJugGeo, jMat);
    jug.position.set(jx, cabFloorY, jz);
    animGroup.add(jug);
    const jCork = makeMesh(`cabinet_reserve_cork_${ji}`, reserveCorkGeo, matCork);
    jCork.position.set(jx, cabFloorY + 0.212 * S, jz);
    animGroup.add(jCork);
  }
  reserveJugGeo.dispose();
  reserveCorkGeo.dispose();

  // ---- 3. Articulated Twin Cabinet Doors (door_l_pivot, door_r_pivot) ----
  const doorW = L.cabBayW * 0.46;
  const doorH = L.cabBayH - 0.02 * S;
  const doorThick = 0.030 * S;
  const doorFrontZ = L.counterD * 0.5 - 0.010 * S;
  const doorPanelGeo = makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, smooth);
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.62, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const doorRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const hingeX = sgn * (L.cabBayW * 0.48);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.cabBayCenterY, doorFrontZ], {
      role: 'cabinet_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * openAmount * 1.38, 0]
    });
    const leafCenterX = -sgn * (doorW * 0.5);
    const leaf = makeMesh(`stand_door_${side}_panel`, doorPanelGeo, matWood);
    leaf.position.set(leafCenterX, 0, doorThick * 0.5);
    doorOffset.add(leaf);

    for (const sy of [-doorH * 0.30, doorH * 0.30]) {
      const strap = makeMesh(`stand_door_${side}_strap_${sy > 0 ? 'top' : 'bot'}`, doorStrapGeo, matIron);
      strap.position.set(-sgn * (doorW * 0.32), sy, doorThick + 0.004 * S);
      doorOffset.add(strap);
    }
    const handle = makeMesh(`stand_door_${side}_ring`, doorRingGeo, matBrass);
    handle.position.set(-sgn * (doorW * 0.80), 0.02 * S, doorThick + 0.016 * S);
    doorOffset.add(handle);
  }
  doorPanelGeo.dispose();
  doorStrapGeo.dispose();
  doorRingGeo.dispose();

  // ---- 4. Prismatic Sliding Alchemical Supply Drawer (drawer_supply_pivot) ----
  const drawerSlideMax = 0.24 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerCenterY, L.counterD * 0.5 - 0.015 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, drawerSlideMax] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * drawerSlideMax * 0.90]
  });

  const drawerBoxD = L.counterD * 0.54;
  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.07 * S, L.drawerH - 0.016 * S, drawerBoxD, 0.024 * S, L.drawerH * 0.68, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('stand_supply_drawer', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -drawerBoxD * 0.5 + 0.016 * S);
  drawerBox.userData.aoOccluder = false;
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW - 0.04 * S, L.drawerH, 0.026 * S, 0.008 * S, 2, smooth);
  const drawerFace = makeMesh('stand_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.016 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const drawerPull = makeMesh('stand_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.036 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Mini glowing vials nestled inside the sliding drawer
  const miniVialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.068 * S], [0.012 * S, 0.088 * S], [0, 0.088 * S]], 10);
  for (let vi = 0; vi < 4; vi++) {
    const vx = (-0.15 + vi * 0.10) * S;
    const vial = makeMesh(`drawer_vial_${vi + 1}`, miniVialGeo, vi % 2 === 0 ? matPotionA : matPotionB);
    vial.position.set(vx, -L.drawerH * 0.14, -0.07 * S);
    vial.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.08;
    drawerOffset.add(vial);
  }
  miniVialGeo.dispose();

  // ---- 5. Chunky Overhanging Countertop & Stepped Potion Display Rack ----
  const topSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.12 * S, L.topThick, L.counterD + 0.10 * S, 0.016 * S, 2, smooth));
  const topSlab = markNamedPart(makeMesh('stand_countertop', topSlabGeo, matWood));
  topSlab.position.set(0, L.counterTopY - L.topThick * 0.5, 0);
  animGroup.add(topSlab);
  topSlabGeo.dispose();

  // Front runner banner cloth draped across upper counter lip (cleanly proud of front face)
  const matRunnerDecal = makeCanvasDecal('mat_counter_runner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ELIXIRS', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.78, metalness: 0.04 });

  const runnerGeo = makeRoundedBox(L.counterW * 0.34, 0.012 * S, L.counterD + 0.112 * S, 0.004 * S, 1, 2.4);
  const runnerMesh = makeMesh('stand_counter_runner', runnerGeo, matCloth);
  runnerMesh.position.set(0, L.counterTopY + 0.004 * S, 0);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const runnerFlapGeo = makeBeveledExtrude(
    [[-L.counterW * 0.17, 0], [L.counterW * 0.17, 0], [L.counterW * 0.15, -0.11 * S], [0, -0.15 * S], [-L.counterW * 0.15, -0.11 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const runnerFlap = makeMesh('stand_front_pennant', runnerFlapGeo, matCloth);
  runnerFlap.position.set(0, L.counterTopY - 0.004 * S, L.counterD * 0.5 + 0.056 * S);
  animGroup.add(runnerFlap);
  runnerFlapGeo.dispose();

  mountSurfaceDecal('stand_counter_decal', topSlab, matRunnerDecal, [L.counterW * 0.28, 0.11 * S], {
    face: '+y',
    offsetUV: [0, -L.counterD * 0.26],
    surfaceOffset: 0.014 * S,
    parent: animGroup
  });

  // Stepped 2-tier potion display riser on rear half of countertop
  const rackW = L.counterW * 0.74;
  const tier1H = 0.072 * S;
  const tier2H = 0.076 * S;
  const tier1D = 0.26 * S;
  const tier2D = 0.14 * S;
  const rackZ = -L.counterD * 0.16;

  const tier1Geo = makeRoundedBox(rackW, tier1H, tier1D, 0.010 * S, 2, smooth);
  const tier1 = markNamedPart(makeMesh('potion_rack_tier_1', tier1Geo, matDarkWood));
  tier1.position.set(0, L.counterTopY + tier1H * 0.5 - 0.006 * S, rackZ);
  animGroup.add(tier1);
  tier1Geo.dispose();

  const tier2Geo = makeRoundedBox(rackW - 0.024 * S, tier2H, tier2D, 0.010 * S, 2, smooth);
  const tier2 = markNamedPart(makeMesh('potion_rack_tier_2', tier2Geo, matDarkWood));
  tier2.position.set(0, L.counterTopY + tier1H + tier2H * 0.5 - 0.010 * S, rackZ - (tier1D - tier2D) * 0.5 - 0.004 * S);
  animGroup.add(tier2);
  tier2Geo.dispose();

  // Brass guard rail along tier 2
  const railY = L.counterTopY + tier1H + tier2H + 0.032 * S;
  const railZ = rackZ - (tier1D - tier2D) * 0.5 + tier2D * 0.44;
  makeStrutBetween('potion_rack_rail', [-rackW * 0.44, railY, railZ], [rackW * 0.44, railY, railZ], 0.007 * S, matBrass, { embed: 0.006 * S, parent: animGroup });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`potion_rack_post_${sx > 0 ? 'l' : 'r'}`, [sx * rackW * 0.44, L.counterTopY + tier1H + tier2H - 0.015 * S, railZ], [sx * rackW * 0.44, railY + 0.004 * S, railZ], 0.008 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  }

  // ---- 6. Hero Sculpted Potion Bottles (Opaque Glowing Liquid + Outer Glass + Cork) ----
  const makePotionBottle = (namePrefix, posXYZ, liquidMat, bScale, styleKind) => {
    const bGroup = makeGroup(namePrefix);
    const bs = bScale * S;
    const outerPts = styleKind === 'round'
      ? [[0, 0], [0.038 * bs, 0], [0.062 * bs, 0.042 * bs], [0.060 * bs, 0.095 * bs], [0.022 * bs, 0.132 * bs], [0.026 * bs, 0.168 * bs], [0.030 * bs, 0.178 * bs], [0, 0.178 * bs]]
      : [[0, 0], [0.048 * bs, 0], [0.052 * bs, 0.032 * bs], [0.038 * bs, 0.118 * bs], [0.020 * bs, 0.145 * bs], [0.025 * bs, 0.184 * bs], [0, 0.184 * bs]];
    const innerPts = styleKind === 'round'
      ? [[0, 0.010 * bs], [0.032 * bs, 0.010 * bs], [0.052 * bs, 0.042 * bs], [0.050 * bs, 0.088 * bs], [0.024 * bs, 0.104 * bs], [0, 0.104 * bs]]
      : [[0, 0.010 * bs], [0.040 * bs, 0.010 * bs], [0.043 * bs, 0.034 * bs], [0.032 * bs, 0.102 * bs], [0, 0.102 * bs]];

    const liqGeo = makeLatheProfile(innerPts, 12);
    const liqMesh = makeMesh(`${namePrefix}_liquid`, liqGeo, liquidMat, false);
    bGroup.add(liqMesh);
    liqGeo.dispose();

    const glassGeo = makeLatheProfile(outerPts, 14);
    const glassMesh = makeMesh(`${namePrefix}_glass`, glassGeo, matGlass, false);
    glassMesh.renderOrder = 4;
    bGroup.add(glassMesh);
    glassGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.023 * bs, 0.0055 * bs, 8, 12);
    const collar = makeMesh(`${namePrefix}_collar`, collarGeo, matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.y = (styleKind === 'round' ? 0.142 : 0.152) * bs;
    bGroup.add(collar);
    collarGeo.dispose();

    const corkH = 0.034 * bs;
    const corkGeo = makeLatheProfile([[0, 0], [0.015 * bs, 0], [0.020 * bs, corkH], [0, corkH]], 10);
    const cork = makeMesh(`${namePrefix}_cork`, corkGeo, matCork);
    cork.position.y = (styleKind === 'round' ? 0.168 : 0.174) * bs;
    bGroup.add(cork);
    corkGeo.dispose();

    bGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    bGroup.rotation.y = (rand() - 0.5) * 0.35;
    animGroup.add(bGroup);
    return bGroup;
  };

  const t2TopY = L.counterTopY + tier1H + tier2H - 0.012 * S;
  const t1TopY = L.counterTopY + tier1H - 0.008 * S;
  const t2Z = rackZ - (tier1D - tier2D) * 0.5 - 0.004 * S;
  const t1Z = rackZ + tier1D * 0.28;
  const bottleCountTop = standWidth >= 1.50 ? 6 : 5;
  for (let i = 0; i < bottleCountTop; i++) {
    const frac = bottleCountTop === 1 ? 0 : (i / (bottleCountTop - 1)) - 0.5;
    const bx = frac * (rackW - 0.16 * S);
    const isPrimary = i % 2 === 0;
    makePotionBottle(
      `potion_top_${i + 1}`,
      [bx, t2TopY, t2Z],
      isPrimary ? matPotionA : matPotionB,
      isPrimary ? 1.05 : 0.96,
      isPrimary ? 'round' : 'taper'
    );
  }
  const bottleCountFront = 4;
  for (let i = 0; i < bottleCountFront; i++) {
    const frac = (i / (bottleCountFront - 1)) - 0.5;
    const bx = frac * (rackW - 0.22 * S);
    const isPrimary = i % 2 === 1;
    makePotionBottle(
      `potion_front_${i + 1}`,
      [bx, t1TopY, t1Z],
      isPrimary ? matPotionA : matPotionB,
      0.88,
      isPrimary ? 'taper' : 'round'
    );
  }

  // Hero featured large arena potion flask on the front-left counter
  makePotionBottle('hero_elixir_flask', [L.counterW * 0.34, L.counterTopY - 0.004 * S, L.counterD * 0.24], matPotionA, 1.32, 'round');

  // Brass apothecary mortar & pestle on front-right counter
  const mortarGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.068 * S, 0.055 * S], [0.072 * S, 0.088 * S],
    [0.058 * S, 0.088 * S], [0.046 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const mortar = markNamedPart(makeMesh('arena_mortar_bowl', mortarGeo, matStone));
  mortar.position.set(-L.counterW * 0.34, L.counterTopY - 0.004 * S, L.counterD * 0.22);
  animGroup.add(mortar);
  mortarGeo.dispose();

  makeStrutBetween(
    'arena_pestle',
    [-L.counterW * 0.34, L.counterTopY + 0.025 * S, L.counterD * 0.22],
    [-L.counterW * 0.30, L.counterTopY + 0.145 * S, L.counterD * 0.19],
    [0.015 * S, 0.010 * S],
    matBrass,
    { embed: 0.004 * S, parent: animGroup }
  );

  // ---- 7. Side Stamina Elixir Keg Assembly (Asymmetric +X Focal Accent) ----
  const kegGroup = markNamedPart(makeGroup('side_elixir_keg_assembly'));
  const cradleH = 0.22 * S;
  const cradleLegGeo = makeRoundedBox(0.048 * S, cradleH, 0.26 * S, 0.008 * S, 1, smooth);
  for (const kz of [-0.11 * S, 0.11 * S]) {
    const leg = makeMesh(`keg_cradle_${kz > 0 ? 'f' : 'b'}`, cradleLegGeo, matDarkWood);
    leg.position.set(L.kegX, cradleH * 0.5, kz);
    kegGroup.add(leg);
  }
  cradleLegGeo.dispose();

  const kegCenterY = cradleH + L.kegRBelly * 0.88;
  const kegGeo = makeLatheProfile([
    [0, -L.kegLen * 0.5], [L.kegRBelly * 0.78, -L.kegLen * 0.5],
    [L.kegRBelly, -L.kegLen * 0.18], [L.kegRBelly, L.kegLen * 0.18],
    [L.kegRBelly * 0.78, L.kegLen * 0.5], [0, L.kegLen * 0.5]
  ], 16);
  const kegMesh = markNamedPart(makeMesh('side_elixir_keg', kegGeo, matWood));
  kegMesh.rotation.x = Math.PI * 0.5;
  kegMesh.position.set(L.kegX, kegCenterY, 0);
  kegGroup.add(kegMesh);
  kegGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.kegRBelly * 0.94, 0.011 * S, 8, 16);
  for (const hz of [-L.kegLen * 0.30, L.kegLen * 0.30]) {
    const hoop = makeMesh(`keg_hoop_${hz > 0 ? 'f' : 'b'}`, hoopGeo, matIron);
    hoop.position.set(L.kegX, kegCenterY, hz);
    kegGroup.add(hoop);
  }
  hoopGeo.dispose();

  // Brass spigot & glowing tap gem on front of keg
  makeStrutBetween('keg_spigot_pipe', [L.kegX, kegCenterY - 0.04 * S, L.kegLen * 0.45], [L.kegX, kegCenterY - 0.04 * S, L.kegLen * 0.5 + 0.075 * S], 0.014 * S, matBrass, { embed: 0.015 * S, parent: kegGroup });
  makeStrutBetween('keg_spigot_nozzle', [L.kegX, kegCenterY - 0.036 * S, L.kegLen * 0.5 + 0.068 * S], [L.kegX, kegCenterY - 0.088 * S, L.kegLen * 0.5 + 0.068 * S], 0.011 * S, matBrass, { embed: 0.008 * S, parent: kegGroup });
  // Tie keg cradle structurally to counter plinth
  makeStrutBetween('keg_tie_bar', [L.counterW * 0.5 - 0.02 * S, 0.06 * S, 0], [L.kegX, 0.06 * S, 0], 0.018 * S, matIron, { embed: 0.015 * S, parent: kegGroup });
  animGroup.add(kegGroup);

  // ---- 8. Optional Overhead Arena Banner Canopy, Sign Plaque & Hanging Lantern ----
  let canopyGroup = null;
  if (hasCanopy) {
    canopyGroup = markNamedPart(makeGroup('stand_canopy_assembly'));
    const postW = 0.066 * S;
    const postX = L.counterW * 0.5 - 0.042 * S;
    const postZ = L.counterD * 0.5 - 0.042 * S;
    const postGeo = makeRoundedBox(postW, L.postH + 0.04 * S, postW, 0.012 * S, 2, smooth);
    const postBaseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.022 * S, 0.044 * S, postW + 0.022 * S, 0.008 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * postX;
        const pz = sz * postZ;
        const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
        post.position.set(px, L.counterTopY + L.postH * 0.5 - 0.01 * S, pz);
        canopyGroup.add(post);

        const collar = makeMesh(`canopy_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postBaseCollarGeo, matIron);
        collar.position.set(px, L.counterTopY + 0.018 * S, pz);
        canopyGroup.add(collar);

        // Diagonal knee braces into upper eaves
        makeStrutBetween(
          `canopy_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, L.roofBaseY - 0.24 * S, pz],
          [px - sx * 0.18 * S, L.roofBaseY - 0.02 * S, pz],
          0.018 * S,
          matDarkWood,
          { embed: 0.015 * S, parent: canopyGroup }
        );
      }
    }
    postGeo.dispose();
    postBaseCollarGeo.dispose();

    // Eave tie beams
    const eaveBeamXGeo = makeRoundedBox(L.counterW + 0.04 * S, 0.056 * S, 0.058 * S, 0.010 * S, 1, smooth);
    for (const sz of [-1, 1]) {
      const beam = makeMesh(`canopy_eave_beam_${sz > 0 ? 'f' : 'b'}`, eaveBeamXGeo, matDarkWood);
      beam.position.set(0, L.roofBaseY - 0.018 * S, sz * postZ);
      canopyGroup.add(beam);
    }
    eaveBeamXGeo.dispose();

    // Flared pitched arena awning roof (ridge along X)
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.048 * S, 0.055 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_awning_roof', roofGeo, matCloth));
    roofMesh.position.set(0, L.roofBaseY, 0);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    // Alternating cream awning ribs along the roof slope (stepped proud for zero Z-fighting)
    const ribCount = 5;
    for (let ri = 0; ri < ribCount; ri++) {
      const rx = ((ri / (ribCount - 1)) - 0.5) * (L.roofW - 0.18 * S);
      const yRidge = L.roofBaseY + evalFlaredRoofY(rx, 0, L.roofW, L.roofPitchH, L.roofD, 0.055 * S, 'x') + 0.030 * S;
      const yEave = L.roofBaseY + evalFlaredRoofY(rx, L.roofD * 0.46, L.roofW, L.roofPitchH, L.roofD, 0.055 * S, 'x') + 0.030 * S;
      makeStrutBetween(`canopy_stripe_f_${ri + 1}`, [rx, yRidge, 0], [rx, yEave, L.roofD * 0.46], 0.014 * S, matClothTrim, { embed: 0.012 * S, parent: canopyGroup });
      makeStrutBetween(`canopy_stripe_b_${ri + 1}`, [rx, yRidge, 0], [rx, yEave, -L.roofD * 0.46], 0.014 * S, matClothTrim, { embed: 0.012 * S, parent: canopyGroup });
    }

    // Timber ridgepole & brass arena spear finials at both ridge ends
    const ridgeY = L.roofBaseY + L.roofPitchH + 0.026 * S;
    const ridgeGeo = makeRoundedBox(L.roofW + 0.06 * S, 0.052 * S, 0.056 * S, 0.012 * S, 1, smooth);
    const ridgeMesh = makeMesh('canopy_ridge_beam', ridgeGeo, matBrass);
    ridgeMesh.position.set(0, ridgeY, 0);
    canopyGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.position.set(sx * (L.roofW * 0.5 + 0.035 * S), ridgeY + 0.02 * S, 0);
      finial.scale.set(1.25, 0.9, 0.9);
      canopyGroup.add(finial);
    }
    finialGeo.dispose();

    // Front Arena Potion Signboard Plaque + 512x192 Canvas Decal
    const signW = L.counterW * 0.62;
    const signH = 0.24 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.038 * S, 0.010 * S, 2, smooth));
    const signMesh = markNamedPart(makeMesh('canopy_sign_board', signGeo, matDarkWood));
    signMesh.position.set(0, L.roofBaseY - 0.02 * S, L.roofD * 0.5 + 0.014 * S);
    canopyGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_arena_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2314';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B44C';
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#FFF2D2';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARENA POTIONS', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.14 });

    mountSurfaceDecal('canopy_sign_decal', signMesh, matSignDecal, [signW * 0.90, signH * 0.80], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: canopyGroup
    });

    // Hanging Brass Arena Lantern on Right (-X) Front Post (Asymmetric Night Hero)
    const lPostX = -postX;
    const lPostZ = postZ;
    const lArmTipX = lPostX - 0.24 * S;
    const lArmY = L.roofBaseY - 0.12 * S;
    makeStrutBetween('lantern_arm_main', [lPostX + 0.01 * S, lArmY, lPostZ], [lArmTipX, lArmY, lPostZ], 0.014 * S, matIron, { embed: 0.015 * S, parent: canopyGroup });
    makeStrutBetween('lantern_arm_brace', [lPostX + 0.01 * S, lArmY - 0.16 * S, lPostZ], [lArmTipX + 0.07 * S, lArmY, lPostZ], 0.011 * S, matIron, { embed: 0.012 * S, parent: canopyGroup });
    makeStrutBetween('lantern_chain', [lArmTipX, lArmY, lPostZ], [lArmTipX, lArmY - 0.09 * S, lPostZ], 0.008 * S, matBrass, { embed: 0.008 * S, parent: canopyGroup });

    const lanternY = lArmY - 0.19 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.056 * S, 0.055 * S], [0.018 * S, 0.085 * S], [0, 0.085 * S]], 8);
    const lanternCap = makeMesh('hanging_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lArmTipX, lanternY + 0.058 * S, lPostZ);
    canopyGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.078 * S, 0.032 * S], [0, 0.032 * S]], 8);
    const lanternBase = makeMesh('hanging_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lArmTipX, lanternY - 0.090 * S, lPostZ);
    canopyGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('hanging_lantern_core', lanternCoreGeo, matLanternGlow, false));
    lanternCore.position.set(lArmTipX, lanternY - 0.002 * S, lPostZ);
    lanternCore.scale.set(0.95, 1.25, 0.95);
    canopyGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = lArmTipX + Math.cos(ang) * 0.068 * S;
      const cz = lPostZ + Math.sin(ang) * 0.068 * S;
      makeStrutBetween(`lantern_rib_${ci + 1}`, [cx, lanternY - 0.068 * S, cz], [cx, lanternY + 0.062 * S, cz], 0.006 * S, matIron, { embed: 0.008 * S, parent: canopyGroup });
    }

    animGroup.add(canopyGroup);
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.cabBayCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.counterW * 0.22, L.counterTopY, L.counterD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.counterTopY + 0.010 * S, L.counterD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.counterW * 0.22, L.counterTopY, L.counterD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, t2TopY, t2Z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, topSlab, cabAlcove], {
    name: 'col_stand_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(kegGroup, {
    name: 'col_side_elixir_keg',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_stand_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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