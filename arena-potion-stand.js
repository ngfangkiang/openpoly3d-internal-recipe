// Asset: arena_potion_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Interactive arena alchemist booth with articulated under-counter doors, tiered glowing potions, optional canopy & hanging signboard.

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
  affordances: ['placeable_floor', 'openable_container', 'vendor_stall', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['arena', 'potion', 'stand', 'alchemy', 'vendor', 'dungeon', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left countertop potion display slot for pickups or small flasks',
    slot_2: 'Center countertop service slot for featured elixir or goblet',
    slot_3: 'Right countertop display slot for potion bottles or coin pouch',
    interior_socket: 'Inside recessed under-counter supply cabinet behind articulated doors',
    top_stack: 'Upper service deck anchor for small tabletop props or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_crimson',
      options: ['champion_crimson', 'arcane_indigo', 'emerald_glade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Champion Arena Booth',
      values: { colorway: 'champion_crimson', accentColor: '', standWidth: 1.48, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Bar',
      values: { colorway: 'emerald_glade', accentColor: '', standWidth: 1.15, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Colosseum Apothecary',
      values: { colorway: 'champion_crimson', accentColor: '#FF9E2C', standWidth: 1.80, hasCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tournament Elixir Stand',
      values: { colorway: 'arcane_indigo', accentColor: '#00E5FF', standWidth: 1.50, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Arcane Counter',
      values: { colorway: 'arcane_indigo', accentColor: '#FF3B6B', standWidth: 1.60, hasCanopy: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_health_elixir',
    'alchemist_brewing_cauldron',
    'colosseum_weapon_rack',
    'arena_brazier_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champion_crimson', 'arcane_indigo', 'emerald_glade'], 'champion_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 1.15, 1.85, 1.48);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    champion_crimson: {
      wood: '#946239', darkWood: '#643E21', stone: '#7C838E',
      iron: '#3A414B', brass: '#D4A24C',
      cloth: '#C93B4B', clothTrim: '#F6E8CF',
      leather: '#5A3A22', cork: '#B88D5E',
      potionA: '#FF3B6B', potionB: '#00E5FF', lantern: '#FF9E2C'
    },
    arcane_indigo: {
      wood: '#6D5242', darkWood: '#48342A', stone: '#6E7484',
      iron: '#323846', brass: '#CFA65E',
      cloth: '#2F5FD6', clothTrim: '#E7EEF9',
      leather: '#4B352A', cork: '#AD865C',
      potionA: '#B84DFF', potionB: '#00E5FF', lantern: '#5EE7FF'
    },
    emerald_glade: {
      wood: '#8E643B', darkWood: '#5D3E22', stone: '#7A827D',
      iron: '#3E4544', brass: '#D6A852',
      cloth: '#348854', clothTrim: '#F5EBD6',
      leather: '#5C3C24', cork: '#BD9262',
      potionA: '#FF5468', potionB: '#3CE68A', lantern: '#FFB240'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_crimson;
  const lanternHex = resolveHex(accentColor, pal.lantern);
  const potionAHex = resolveHex(accentColor, pal.potionA);

  const S = scaleVal;
  const counterW = standWidth * S;
  const counterH = 0.84 * S;
  const counterD = 0.72 * S;
  const plinthH = 0.08 * S;
  const slabH = 0.075 * S;
  const counterTopY = plinthH + counterH + slabH;
  const wallBorder = 0.085 * S;
  const recessDepth = 0.34 * S;
  const recessW = counterW - wallBorder * 2;
  const recessH = counterH - wallBorder * 2;
  const doorW = recessW * 0.5 - 0.012 * S;
  const doorH = recessH - 0.018 * S;
  const doorCenterY = plinthH + counterH * 0.5;
  const counterFrontZ = counterD * 0.5;
  const postSize = 0.082 * S;
  const canopyH = 1.18 * S;
  const canopyEaveY = counterTopY + canopyH;
  const canopyW = counterW + 0.32 * S;
  const canopyD = counterD + 0.42 * S;
  const canopyPitchH = 0.36 * S;
  const rKeg = 0.145 * S;
  const kegH = 0.38 * S;

  const L = strictLayout({
    S, counterW, counterH, counterD, plinthH, slabH, counterTopY,
    wallBorder, recessDepth, recessW, recessH, doorW, doorH, doorCenterY,
    counterFrontZ, hasCanopy, postSize, canopyH, canopyEaveY,
    canopyW, canopyD, canopyPitchH, rKeg, kegH
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_stand_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
  const matClothTrim = makeMat('mat_stand_cloth_trim', 'cloth_accent', { color: pal.clothTrim, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_stand_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
  const matCork = makeMat('mat_stand_cork', 'secondary_trim', { color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork' });
  const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
  });
  const matPotionA = makeMat('mat_potion_red', 'emissive_core', {
    color: potionAHex, roughness: 0.14, metalness: 0.08,
    emissive: potionAHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: potionAHex, dayEmissiveIntensity: 0.22,
    nightEmissive: potionAHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matPotionB = makeMat('mat_potion_blue', 'emissive_core', {
    color: pal.potionB, roughness: 0.14, metalness: 0.08,
    emissive: pal.potionB, emissiveIntensity: nightMode ? 1.20 : 0.20,
    dayEmissive: pal.potionB, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.potionB, nightEmissiveIntensity: 1.20
  });
  const matLantern = makeMat('mat_lantern_glow', 'emissive_core', {
    color: lanternHex, roughness: 0.12, metalness: 0.05,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.24,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_crimson;
    const lHex = rHex(applied.accentColor, p.lantern);
    const pAHex = rHex(applied.accentColor, p.potionA);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
    if (matByName.mat_stand_cloth_trim) matByName.mat_stand_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_potion_red) {
      matByName.mat_potion_red.color.set(pAHex);
      setDayEmissive(matByName.mat_potion_red, pAHex, 0.22);
      setNightEmissive(matByName.mat_potion_red, pAHex, 1.25);
    }
    if (matByName.mat_potion_blue) {
      matByName.mat_potion_blue.color.set(p.potionB);
      setDayEmissive(matByName.mat_potion_blue, p.potionB, 0.20);
      setNightEmissive(matByName.mat_potion_blue, p.potionB, 1.20);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_glow, lHex, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, lHex, 1.55);
    }
  });

  // 1. Primary Plinth, Recessed Counter Body & Overhanging Countertop Slab
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.12 * S, L.plinthH, L.counterD + 0.12 * S, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const counterGeo = makeRecessedPanel(L.counterW, L.counterH, L.counterD, L.wallBorder, L.recessDepth, 0.015 * S, { upAxis: '+z' });
  const counterMesh = markNamedPart(makeMesh('stand_counter_body', counterGeo, matWood));
  counterMesh.position.set(0, L.plinthH + L.counterH * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const innerShelfGeo = makeRoundedBox(L.recessW - 0.016 * S, 0.032 * S, L.recessDepth - 0.04 * S, 0.008 * S, 1, smooth);
  const innerShelf = makeMesh('stand_inner_shelf', innerShelfGeo, matDarkWood);
  innerShelf.position.set(0, L.plinthH + L.counterH * 0.44, L.counterFrontZ - L.recessDepth * 0.5 - 0.01 * S);
  animGroup.add(innerShelf);
  innerShelfGeo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.16 * S, L.slabH, L.counterD + 0.16 * S, 0.020 * S, { segments: 2, smoothness: smooth, taper: 1.02 }));
  const slabMesh = markNamedPart(makeMesh('stand_countertop_slab', slabGeo, matDarkWood));
  slabMesh.position.set(0, L.plinthH + L.counterH + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // Corner iron brackets & rear wainscoting detail
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.counterH + 0.012 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.slabH + 0.014 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPost = makeMesh(`stand_corner_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matIron);
      cPost.position.set(sx * (L.counterW * 0.5 - 0.014 * S), L.plinthH + L.counterH * 0.5, sz * (L.counterD * 0.5 - 0.014 * S));
      animGroup.add(cPost);

      const cCap = makeMesh(`stand_slab_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cCap.position.set(sx * (L.counterW * 0.5 + 0.044 * S), L.plinthH + L.counterH + L.slabH * 0.5, sz * (L.counterD * 0.5 + 0.044 * S));
      animGroup.add(cCap);

      const rv = makeMesh(`stand_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.counterW * 0.5 - 0.010 * S), L.plinthH + L.counterH * 0.84, sz * (L.counterD * 0.5 + 0.016 * S));
      animGroup.add(rv);
    }
  }
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();

  // Rear structural X-bracing & vertical slats (Back-3/4 visual richness)
  const backZ = -L.counterD * 0.5 - 0.010 * S;
  const slatGeo = makeRoundedBox(0.042 * S, L.counterH - 0.08 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  for (const [si, fx] of [-0.32, 0, 0.32].entries()) {
    const slat = makeMesh(`stand_back_slat_${si + 1}`, slatGeo, matDarkWood);
    slat.position.set(fx * L.counterW, L.plinthH + L.counterH * 0.5, backZ);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  makeStrutBetween(
    'stand_back_brace_1',
    [-L.counterW * 0.44, L.plinthH + 0.08 * S, backZ - 0.006 * S],
    [L.counterW * 0.44, L.plinthH + L.counterH - 0.08 * S, backZ - 0.006 * S],
    0.016 * S, matIron, { parent: animGroup }
  );
  makeStrutBetween(
    'stand_back_brace_2',
    [L.counterW * 0.44, L.plinthH + 0.08 * S, backZ - 0.018 * S],
    [-L.counterW * 0.44, L.plinthH + L.counterH - 0.08 * S, backZ - 0.018 * S],
    0.016 * S, matIron, { parent: animGroup }
  );

  // Asymmetric Rear-Left Leather Apothecary Satchel
  const satchelGeo = makeRoundedBox(0.22 * S, 0.24 * S, 0.095 * S, 0.024 * S, { segments: 2, smoothness: 2.2, taper: 0.92 });
  const satchel = markNamedPart(makeMesh('stand_rear_satchel', satchelGeo, matLeather));
  satchel.position.set(L.counterW * 0.34, L.plinthH + L.counterH * 0.56, -L.counterD * 0.5 - 0.052 * S);
  satchel.rotation.z = 0.05;
  animGroup.add(satchel);
  satchelGeo.dispose();

  const satchelFlapGeo = makeRoundedBox(0.23 * S, 0.09 * S, 0.03 * S, 0.012 * S, 1, 2.2);
  const satchelFlap = makeMesh('stand_satchel_flap', satchelFlapGeo, matLeather);
  satchelFlap.position.set(L.counterW * 0.34, L.plinthH + L.counterH * 0.63, -L.counterD * 0.5 - 0.096 * S);
  animGroup.add(satchelFlap);
  satchelFlapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const satchelBuckle = makeMesh('stand_satchel_buckle', buckleGeo, matBrass);
  satchelBuckle.position.set(L.counterW * 0.34, L.plinthH + L.counterH * 0.59, -L.counterD * 0.5 - 0.112 * S);
  animGroup.add(satchelBuckle);
  buckleGeo.dispose();

  // 2. Articulated Under-Counter Supply Doors (Zeroed Rest Pose + Outward Swing)
  const doorPanelGeo = makeRoundedBox(L.doorW, L.doorH, 0.036 * S, 0.010 * S, 2, smooth);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.68, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
  const openRad = openAmount * 1.48;

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hingeX = sx * (L.recessW * 0.5 - 0.006 * S);
    const pivotName = `door_${side}_pivot`;
    const limits = side === 'l' ? { y: [0, 110] } : { y: [-110, 0] };
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.doorCenterY, L.counterFrontZ - 0.014 * S], {
      role: 'cabinet_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: limits,
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, sx * openRad, 0] });

    const localCenterX = -sx * (L.doorW * 0.5);
    const panel = markNamedPart(makeMesh(`stand_door_${side}`, doorPanelGeo, matDarkWood));
    panel.position.set(localCenterX, 0, 0);
    doorOffset.add(panel);

    for (const [hi, fy] of [-0.30, 0.30].entries()) {
      const strap = makeMesh(`stand_door_${side}_strap_${hi + 1}`, strapGeo, matIron);
      strap.position.set(-sx * (L.doorW * 0.34), fy * L.doorH, 0.020 * S);
      doorOffset.add(strap);
    }

    const pull = makeMesh(`stand_door_${side}_pull`, ringGeo, matBrass);
    pull.position.set(-sx * (L.doorW * 0.80), 0.02 * S, 0.032 * S);
    doorOffset.add(pull);
  }
  doorPanelGeo.dispose();
  strapGeo.dispose();
  ringGeo.dispose();

  // 3. Helper: Sculpted Watertight Potion Flasks (Glass Shell + Glowing Inner Core + Cork)
  const buildPotionFlask = (name, parent, pos, style, liquidMat, fScale) => {
    const g = new THREE.Group();
    g.name = name;
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.y = (rand() - 0.5) * 0.5;
    parent.add(g);

    const k = S * fScale;
    let bodyPts;
    let corePts;
    let neckY;
    if (style === 'bulb') {
      bodyPts = [[0, 0], [0.056 * k, 0], [0.072 * k, 0.036 * k], [0.068 * k, 0.082 * k], [0.030 * k, 0.120 * k], [0.024 * k, 0.155 * k], [0.032 * k, 0.168 * k], [0, 0.168 * k]];
      corePts = [[0, 0.008 * k], [0.048 * k, 0.008 * k], [0.060 * k, 0.038 * k], [0.056 * k, 0.076 * k], [0.024 * k, 0.104 * k], [0, 0.104 * k]];
      neckY = 0.145 * k;
    } else if (style === 'amphora') {
      bodyPts = [[0, 0], [0.042 * k, 0], [0.062 * k, 0.068 * k], [0.052 * k, 0.122 * k], [0.024 * k, 0.152 * k], [0.032 * k, 0.186 * k], [0, 0.186 * k]];
      corePts = [[0, 0.008 * k], [0.036 * k, 0.008 * k], [0.052 * k, 0.066 * k], [0.044 * k, 0.112 * k], [0, 0.112 * k]];
      neckY = 0.160 * k;
    } else {
      bodyPts = [[0, 0], [0.044 * k, 0], [0.048 * k, 0.028 * k], [0.046 * k, 0.128 * k], [0.024 * k, 0.148 * k], [0.030 * k, 0.172 * k], [0, 0.172 * k]];
      corePts = [[0, 0.008 * k], [0.038 * k, 0.008 * k], [0.039 * k, 0.116 * k], [0, 0.116 * k]];
      neckY = 0.150 * k;
    }

    const coreGeo = makeLatheProfile(corePts, 12);
    const coreMesh = makeMesh(`${name}_core`, coreGeo, liquidMat, false);
    g.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile(bodyPts, 14);
    const glassMesh = makeMesh(`${name}_glass`, glassGeo, matGlass, false);
    g.add(glassMesh);
    glassGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.027 * k, 0.006 * k, 6, 12);
    const collar = makeMesh(`${name}_collar`, collarGeo, matBrass, false);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = neckY;
    g.add(collar);
    collarGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0], [0.017 * k, 0], [0.022 * k, 0.032 * k], [0, 0.034 * k]], 10);
    const cork = makeMesh(`${name}_cork`, corkGeo, matCork, false);
    cork.position.y = neckY + 0.014 * k;
    g.add(cork);
    corkGeo.dispose();
  };

  // Interior spare flasks resting on the inner shelf
  const innerShelfTopY = L.plinthH + L.counterH * 0.44 + 0.015 * S;
  buildPotionFlask('spare_potion_1', animGroup, [-0.14 * S, innerShelfTopY, L.counterFrontZ - 0.18 * S], 'bulb', matPotionA, 0.92);
  buildPotionFlask('spare_potion_2', animGroup, [0.02 * S, innerShelfTopY, L.counterFrontZ - 0.20 * S], 'amphora', matPotionB, 0.95);
  buildPotionFlask('spare_potion_3', animGroup, [0.16 * S, innerShelfTopY, L.counterFrontZ - 0.17 * S], 'vial', matLantern, 0.90);

  // 4. Countertop Stepped Potion Rack, Hero Potions & Brass Mortar
  const rackW = L.counterW * 0.56;
  const rackStepH = 0.068 * S;
  const rackD = 0.24 * S;
  const rackZ = -L.counterD * 0.14;
  const rackStep1Geo = makeRoundedBox(rackW, rackStepH, rackD, 0.012 * S, 1, smooth);
  const rackStep1 = markNamedPart(makeMesh('potion_rack_tier1', rackStep1Geo, matWood));
  rackStep1.position.set(-L.counterW * 0.10, L.counterTopY + rackStepH * 0.5 - 0.006 * S, rackZ);
  animGroup.add(rackStep1);
  rackStep1Geo.dispose();

  const rackStep2Geo = makeRoundedBox(rackW - 0.03 * S, rackStepH, rackD * 0.52, 0.010 * S, 1, smooth);
  const rackStep2 = markNamedPart(makeMesh('potion_rack_tier2', rackStep2Geo, matDarkWood));
  rackStep2.position.set(-L.counterW * 0.10, L.counterTopY + rackStepH * 1.46 - 0.006 * S, rackZ - rackD * 0.24);
  animGroup.add(rackStep2);
  rackStep2Geo.dispose();

  const tier1Y = L.counterTopY + rackStepH - 0.008 * S;
  const tier2Y = L.counterTopY + rackStepH * 1.94 - 0.008 * S;
  const rackX = -L.counterW * 0.10;
  const frontRowCount = 4;
  for (let i = 0; i < frontRowCount; i++) {
    const fx = rackX + (-0.38 + (i / (frontRowCount - 1)) * 0.76) * rackW;
    const matChoice = i % 2 === 0 ? matPotionA : matPotionB;
    const styleChoice = i % 2 === 0 ? 'bulb' : 'amphora';
    buildPotionFlask(`hero_potion_front_${i + 1}`, animGroup, [fx, tier1Y, rackZ + rackD * 0.24], styleChoice, matChoice, 1.05);
  }
  const backRowCount = 3;
  for (let i = 0; i < backRowCount; i++) {
    const fx = rackX + (-0.32 + (i / (backRowCount - 1)) * 0.64) * rackW;
    const matChoice = i === 1 ? matLantern : (i === 0 ? matPotionB : matPotionA);
    buildPotionFlask(`hero_potion_back_${i + 1}`, animGroup, [fx, tier2Y, rackZ - rackD * 0.24], 'vial', matChoice, 1.15);
  }

  // Featured Arena Champion Elixir on Brass Pedestal (Right-Front Focal Asymmetry)
  const pedX = L.counterW * 0.30;
  const pedZ = L.counterD * 0.14;
  const pedGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.088 * S, 0.022 * S], [0.062 * S, 0.044 * S], [0.082 * S, 0.062 * S], [0, 0.062 * S]], 14);
  const pedMesh = markNamedPart(makeMesh('featured_elixir_pedestal', pedGeo, matBrass));
  pedMesh.position.set(pedX, L.counterTopY - 0.006 * S, pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();
  buildPotionFlask('featured_champion_elixir', animGroup, [pedX, L.counterTopY + 0.054 * S, pedZ], 'bulb', matPotionA, 1.32);

  // Brass Mortar & Pestle on Right-Rear Counter
  const mortarX = L.counterW * 0.28;
  const mortarZ = -L.counterD * 0.18;
  const mortarGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.072 * S, 0.045 * S], [0.082 * S, 0.102 * S], [0.066 * S, 0.102 * S], [0.052 * S, 0.032 * S], [0, 0.032 * S]], 14);
  const mortar = markNamedPart(makeMesh('alchemist_mortar', mortarGeo, matBrass));
  mortar.position.set(mortarX, L.counterTopY - 0.006 * S, mortarZ);
  animGroup.add(mortar);
  mortarGeo.dispose();

  const pestleGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.006 * S], [0.013 * S, 0.085 * S], [0.020 * S, 0.155 * S], [0, 0.162 * S]], 10);
  const pestle = makeMesh('alchemist_pestle', pestleGeo, matStone);
  pestle.position.set(mortarX + 0.010 * S, L.counterTopY + 0.024 * S, mortarZ);
  pestle.rotation.set(0.22, 0.4, -0.32);
  animGroup.add(pestle);
  pestleGeo.dispose();

  // Side Elixir Refill Keg (Sum-of-Radii Spaced on Right Flank, Resting Flat at y = 0)
  const kegX = L.counterW * 0.5 + 0.06 * S + L.rKeg + 0.020 * S;
  const kegZ = -L.counterD * 0.08;
  const kegPts = [
    [0, 0], [L.rKeg * 0.82, 0], [L.rKeg, L.kegH * 0.28], [L.rKeg * 1.03, L.kegH * 0.5],
    [L.rKeg, L.kegH * 0.72], [L.rKeg * 0.82, L.kegH], [0, L.kegH]
  ];
  const kegGeo = makeLatheProfile(kegPts, 16);
  const kegMesh = markNamedPart(makeMesh('side_refill_keg', kegGeo, matWood));
  kegMesh.position.set(kegX, 0, kegZ);
  animGroup.add(kegMesh);
  kegGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.99, 0.011 * S, 8, 16);
  for (const [hi, fy] of [0.22, 0.78].entries()) {
    const hoop = makeMesh(`side_keg_hoop_${hi + 1}`, hoopGeo, matIron);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(kegX, L.kegH * fy, kegZ);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const spigotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5));
  const spigot = makeMesh('side_keg_spigot', spigotGeo, matBrass);
  spigot.position.set(kegX, L.kegH * 0.34, kegZ + L.rKeg + 0.022 * S);
  animGroup.add(spigot);
  spigotGeo.dispose();

  // 5. Conditional Canopy, Flared Awning, Hanging Signboard & Brass Lanterns
  const signDecalMat = makeCanvasDecal('mat_arena_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#8F6334';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    // Flask icon on left
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(76, h * 0.56, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(66, h * 0.25, 20, 18);
    // Crisp title with explicit maxWidth
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA POTIONS', w * 0.56, h * 0.44, w * 0.68);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HP  •  MANA  •  ELIXIRS', w * 0.56, h * 0.72, w * 0.66);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.15 });

  let canopyGroup = null;
  if (L.hasCanopy) {
    canopyGroup = new THREE.Group();
    canopyGroup.name = 'stand_canopy_assembly';
    animGroup.add(canopyGroup);

    const postX = L.counterW * 0.46;
    const postZ = L.counterD * 0.40;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.canopyH + 0.08 * S, L.postSize, 0.014 * S, 1, 2.5));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.024 * S, 0.055 * S, L.postSize + 0.024 * S, 0.010 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const p = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
        p.position.set(sx * postX, L.counterTopY + L.canopyH * 0.5, sz * postZ);
        canopyGroup.add(p);

        const colBot = makeMesh(`canopy_post_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postCollarGeo, matIron);
        colBot.position.set(sx * postX, L.counterTopY + 0.022 * S, sz * postZ);
        canopyGroup.add(colBot);
      }
      // Side beam connecting front & rear posts
      makeStrutBetween(
        `canopy_side_beam_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, L.canopyEaveY - 0.02 * S, -postZ],
        [sx * postX, L.canopyEaveY - 0.02 * S, postZ],
        0.032 * S, matDarkWood, { parent: canopyGroup }
      );
    }
    postGeo.dispose();
    postCollarGeo.dispose();

    // Front & rear header beams
    const headerGeo = makeRoundedBox(postX * 2 + L.postSize * 1.4, 0.072 * S, 0.072 * S, 0.012 * S, 1, 2.5);
    for (const [hi, sz] of [1, -1].entries()) {
      const hdr = makeMesh(`canopy_header_${hi === 0 ? 'front' : 'back'}`, headerGeo, matDarkWood);
      hdr.position.set(0, L.canopyEaveY - 0.015 * S, sz * postZ);
      canopyGroup.add(hdr);
    }
    headerGeo.dispose();

    // Flared striped cloth canopy roof
    const roofGeo = makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.048 * S, 0.055 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_awning_roof', roofGeo, matCloth));
    roofMesh.position.set(0, L.canopyEaveY + 0.01 * S, 0);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    // Alternating cream awning accent ribs seated cleanly above the roof slope
    const stripeCount = 5;
    for (let i = 0; i < stripeCount; i++) {
      const sx = (-0.40 + (i / (stripeCount - 1)) * 0.80) * L.canopyW;
      const yRidge = L.canopyEaveY + 0.01 * S + evalFlaredRoofY(sx, 0, L.canopyW, L.canopyPitchH, L.canopyD, 0.055 * S, 'x') + 0.024 * S;
      const yEave = L.canopyEaveY + 0.01 * S + evalFlaredRoofY(sx, L.canopyD * 0.46, L.canopyW, L.canopyPitchH, L.canopyD, 0.055 * S, 'x') + 0.024 * S;
      makeStrutBetween(`canopy_stripe_f_${i + 1}`, [sx, yRidge, 0], [sx, yEave, L.canopyD * 0.46], 0.022 * S, matClothTrim, { parent: canopyGroup });
      makeStrutBetween(`canopy_stripe_b_${i + 1}`, [sx, yRidge, 0], [sx, yEave, -L.canopyD * 0.46], 0.022 * S, matClothTrim, { parent: canopyGroup });
    }

    // Ridge beam & decorative brass finials
    const ridgeTopY = L.canopyEaveY + 0.01 * S + L.canopyPitchH + 0.030 * S;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.06 * S, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.6));
    const ridgeMesh = makeMesh('canopy_ridge_beam', ridgeGeo, matBrass);
    ridgeMesh.position.set(0, ridgeTopY, 0);
    canopyGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * (L.canopyW * 0.5 + 0.02 * S), ridgeTopY + 0.035 * S, 0);
      canopyGroup.add(fin);
    }
    finialGeo.dispose();

    // Scalloped Front & Rear Valance Drapes
    const scallopCount = 6;
    const scallopW = (L.canopyW - 0.08 * S) / scallopCount;
    const scallopGeo = makeBeveledExtrude(
      [[-scallopW * 0.46, 0.06 * S], [scallopW * 0.46, 0.06 * S], [scallopW * 0.44, -0.02 * S], [0, -0.075 * S], [-scallopW * 0.44, -0.02 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    );
    for (const sz of [1, -1]) {
      for (let i = 0; i < scallopCount; i++) {
        const scX = -L.canopyW * 0.5 + 0.04 * S + scallopW * (i + 0.5);
        const sc = makeMesh(`canopy_valance_${sz > 0 ? 'f' : 'b'}_${i + 1}`, scallopGeo, i % 2 === 0 ? matCloth : matClothTrim);
        sc.position.set(scX, L.canopyEaveY - 0.032 * S, sz * (L.canopyD * 0.5 - 0.018 * S));
        canopyGroup.add(sc);
      }
    }
    scallopGeo.dispose();

    // Hanging Arena Potion Signboard bridged with twin iron chains
    const signW = Math.min(L.counterW * 0.62, 0.92 * S);
    const signH = 0.28 * S;
    const signY = L.canopyEaveY - 0.26 * S;
    const signZ = postZ + 0.025 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.042 * S, 0.010 * S, 1, 2.5));
    const signBoard = markNamedPart(makeMesh('arena_sign_board', signGeo, matDarkWood));
    signBoard.position.set(0, signY, signZ);
    canopyGroup.add(signBoard);
    signGeo.dispose();

    mountSurfaceDecal('arena_sign_front_decal', signBoard, signDecalMat, [signW * 0.90, signH * 0.86], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: canopyGroup
    });
    mountSurfaceDecal('arena_sign_back_decal', signBoard, signDecalMat, [signW * 0.90, signH * 0.86], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: canopyGroup
    });

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sign_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * signW * 0.36, L.canopyEaveY - 0.02 * S, signZ],
        [sx * signW * 0.36, signY + signH * 0.45, signZ],
        0.011 * S, matIron, { parent: canopyGroup }
      );
    }

    // Twin Hanging Brass Lanterns on Front Posts
    const lanCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.032 * S], [0.018 * S, 0.062 * S], [0, 0.066 * S]], 10);
    const lanCoreGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.012 * S], [0.046 * S, 0.058 * S], [0.034 * S, 0.105 * S], [0, 0.112 * S]], 10);
    const lanBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0.010 * S], [0.064 * S, 0.026 * S], [0, 0.026 * S]], 10);

    for (const sx of [-1, 1]) {
      const hookX = sx * (postX + 0.14 * S);
      const hookY = L.canopyEaveY - 0.18 * S;
      makeStrutBetween(
        `lantern_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * postX, hookY + 0.02 * S, postZ],
        [hookX, hookY + 0.02 * S, postZ],
        0.013 * S, matIron, { parent: canopyGroup }
      );
      makeStrutBetween(
        `lantern_chain_${sx > 0 ? 'l' : 'r'}`,
        [hookX, hookY + 0.02 * S, postZ],
        [hookX, hookY - 0.09 * S, postZ],
        0.008 * S, matIron, { parent: canopyGroup }
      );
      const lanY = hookY - 0.21 * S;
      const cap = makeMesh(`lantern_cap_${sx > 0 ? 'l' : 'r'}`, lanCapGeo, matBrass);
      cap.position.set(hookX, lanY + 0.105 * S, postZ);
      canopyGroup.add(cap);

      const glow = markNamedPart(makeMesh(`lantern_bulb_${sx > 0 ? 'l' : 'r'}`, lanCoreGeo, matLantern, false));
      glow.position.set(hookX, lanY + 0.012 * S, postZ);
      canopyGroup.add(glow);

      const base = makeMesh(`lantern_base_${sx > 0 ? 'l' : 'r'}`, lanBaseGeo, matBrass);
      base.position.set(hookX, lanY - 0.006 * S, postZ);
      canopyGroup.add(base);
    }
    lanCapGeo.dispose();
    lanCoreGeo.dispose();
    lanBaseGeo.dispose();
  } else {
    // Open-air configuration: Rear low display backsplash & front counter signboard plaque
    const backBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW * 0.92, 0.24 * S, 0.055 * S, 0.012 * S, 1, smooth));
    const backBoard = markNamedPart(makeMesh('open_counter_backboard', backBoardGeo, matDarkWood));
    backBoard.position.set(0, L.counterTopY + 0.11 * S, -L.counterD * 0.44);
    animGroup.add(backBoard);
    backBoardGeo.dispose();

    const plaqueW = Math.min(L.counterW * 0.56, 0.82 * S);
    const plaqueH = 0.20 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.032 * S, 0.008 * S, 1, 2.5));
    const plaque = markNamedPart(makeMesh('open_counter_plaque', plaqueGeo, matDarkWood));
    plaque.position.set(0, L.counterTopY + 0.10 * S, -L.counterD * 0.44 + 0.032 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    mountSurfaceDecal('open_plaque_front_decal', plaque, signDecalMat, [plaqueW * 0.90, plaqueH * 0.86], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tabletop brass corner lantern on left-rear corner so nightMode stays vibrant without canopy
    const lanX = -L.counterW * 0.42;
    const lanZ = -L.counterD * 0.28;
    const tBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.060 * S, 0.028 * S], [0, 0.028 * S]], 10);
    const tCoreGeo = makeLatheProfile([[0, 0], [0.044 * S, 0.012 * S], [0.046 * S, 0.068 * S], [0.032 * S, 0.115 * S], [0, 0.120 * S]], 10);
    const tCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.045 * S, 0.042 * S], [0, 0.064 * S]], 10);
    const tBase = makeMesh('table_lantern_base', tBaseGeo, matBrass);
    tBase.position.set(lanX, L.counterTopY - 0.006 * S, lanZ);
    animGroup.add(tBase);
    const tCore = markNamedPart(makeMesh('table_lantern_bulb', tCoreGeo, matLantern, false));
    tCore.position.set(lanX, L.counterTopY + 0.020 * S, lanZ);
    animGroup.add(tCore);
    const tCap = makeMesh('table_lantern_cap', tCapGeo, matBrass);
    tCap.position.set(lanX, L.counterTopY + 0.132 * S, lanZ);
    animGroup.add(tCap);
    tBaseGeo.dispose();
    tCoreGeo.dispose();
    tCapGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [-L.counterW * 0.34, L.counterTopY, L.counterD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.counterTopY, L.counterD * 0.26], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.counterW * 0.30, L.counterTopY + 0.062 * S, L.counterD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, innerShelfTopY, L.counterFrontZ - 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.counterTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, counterMesh, slabMesh, kegMesh], {
    name: 'col_stand_counter',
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