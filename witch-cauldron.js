// Asset: witch_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted cast-iron brewing cauldron with hinged crescent-finial lid, bubbling potion, ladle, and modular hearth fire.

export const meta = {
  id: 'witch_cauldron',
  name: 'Witch Cauldron',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'witch', 'cauldron', 'alchemy', 'potion', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the bubbling brew surface for rising steam VFX or floating alchemy ingredients',
    top_stack: 'Crown of the hinged lid for stacking candles or small charms when closed',
    slot_1: 'Floor-side brewing spot next to the cauldron for potion vials or spellbooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_emerald',
      options: ['arcane_emerald', 'amethyst_hex', 'crimson_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasHearthFire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      label: 'Emerald Brew Cauldron',
      values: { colorway: 'arcane_emerald', accentColor: '', cauldronWidth: 0.86, hasHearthFire: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apothecary Pot',
      values: { colorway: 'amethyst_hex', accentColor: '', cauldronWidth: 0.68, hasHearthFire: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Coven Cauldron',
      values: { colorway: 'crimson_ember', accentColor: '', cauldronWidth: 1.12, hasHearthFire: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Hex Cauldron',
      values: { colorway: 'amethyst_hex', accentColor: '#00E5FF', cauldronWidth: 0.90, hasHearthFire: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Hearthless Kettle',
      values: { colorway: 'arcane_emerald', accentColor: '#FF9E2C', cauldronWidth: 1.04, hasHearthFire: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemist_potion_rack',
    'spellbook_lectern',
    'hanging_herb_bundle',
    'arcane_crystal_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_emerald', 'amethyst_hex', 'crimson_ember'], 'arcane_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronWidth = clamp(options.cauldronWidth, 0.68, 1.12, 0.86);
  const hasHearthFire = options.hasHearthFire !== undefined ? Boolean(options.hasHearthFire) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronWidth, hasHearthFire, openAmount, nightMode, scale: scaleVal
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
    arcane_emerald: { iron: '#353A44', brass: '#D4A24C', stone: '#6E7480', wood: '#7A4F2B', bark: '#4E3522', brew: '#2EE66B', bubble: '#86FFB0', ember: '#FF8C24' },
    amethyst_hex:   { iron: '#323042', brass: '#C49A5E', stone: '#656276', wood: '#6B4230', bark: '#432D24', brew: '#B94BFF', bubble: '#E5A8FF', ember: '#FF6E3A' },
    crimson_ember:  { iron: '#3B3438', brass: '#DF9B42', stone: '#6D686B', wood: '#703E26', bark: '#462A1E', brew: '#FF3B5C', bubble: '#FF94A8', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_emerald;
  const brewHex = resolveHex(accentColor, pal.brew);
  const bubbleHex = resolveHex(accentColor, pal.bubble);

  const S = scaleVal;
  const rBelly = cauldronWidth * 0.5 * S;
  const bellyBotY = 0.16 * S;
  const bellyMidY = 0.42 * S;
  const neckY = 0.63 * S;
  const rimY = 0.71 * S;
  const rNeck = rBelly * 0.74;
  const rRim = rBelly * 0.84;
  const wallT = 0.042 * S;
  const rInnerNeck = rNeck - wallT;
  const innerFloorY = bellyBotY + 0.055 * S;
  const brewY = rimY - 0.068 * S;
  const lidArchH = 0.135 * S;
  const rFoot = rBelly * 0.72;
  const rHearthRing = rBelly * 1.15;
  const stoneH = 0.115 * S;
  const L = strictLayout({
    S, rBelly, bellyBotY, bellyMidY, neckY, rimY, rNeck, rRim, wallT,
    rInnerNeck, innerFloorY, brewY, lidArchH, rFoot, rHearthRing, stoneH
  });

  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#3A3B40', roughness: 0.92, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBark = makeMat('mat_firewood_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matCork = makeMat('mat_vial_cork', 'secondary_trim', {
    color: '#B58454', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#CBEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matBrew = makeMat('mat_potion_brew', 'emissive_core', {
    color: brewHex, roughness: 0.12, metalness: 0.08,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.35,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_potion_bubble', 'emissive_core', {
    color: bubbleHex, roughness: 0.09, metalness: 0.12,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.25,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.18, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_emerald;
    const bHex = rHex(applied.accentColor, p.brew);
    const bubHex = rHex(applied.accentColor, p.bubble);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_firewood_bark) matByName.mat_firewood_bark.color.set(p.bark);
    if (matByName.mat_potion_brew) {
      matByName.mat_potion_brew.color.set(bHex);
      setDayEmissive(matByName.mat_potion_brew, bHex, 0.35);
      setNightEmissive(matByName.mat_potion_brew, bHex, 1.45);
    }
    if (matByName.mat_potion_bubble) {
      matByName.mat_potion_bubble.color.set(bubHex);
      setDayEmissive(matByName.mat_potion_bubble, bHex, 0.25);
      setNightEmissive(matByName.mat_potion_bubble, bHex, 1.15);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_hearth_ember, p.ember, 0.42);
      setNightEmissive(matByName.mat_hearth_ember, p.ember, 1.55);
    }
  });

  // 1. Hollow Double-Walled Cast-Iron Cauldron Pot
  const potProfile = [
    [0, L.bellyBotY],
    [L.rBelly * 0.46, L.bellyBotY + 0.015 * S],
    [L.rBelly * 0.84, L.bellyBotY + 0.085 * S],
    [L.rBelly, L.bellyMidY],
    [L.rBelly * 0.94, L.bellyMidY + 0.12 * S],
    [L.rNeck, L.neckY],
    [L.rRim * 0.98, L.rimY - 0.032 * S],
    [L.rRim * 1.03, L.rimY - 0.012 * S],
    [L.rRim * 1.01, L.rimY + 0.008 * S],
    [L.rRim * 0.91, L.rimY + 0.010 * S],
    [L.rInnerNeck, L.neckY + 0.012 * S],
    [L.rBelly - L.wallT * 1.15, L.bellyMidY],
    [L.rBelly * 0.62, L.innerFloorY + 0.03 * S],
    [0, L.innerFloorY]
  ];
  const potGeo = makeLatheProfile(potProfile, 28, null, 38);
  const potMesh = markNamedPart(makeMesh('cauldron_body', potGeo, matIron));
  animGroup.add(potMesh);
  potGeo.dispose();

  // 2. Three Sculpted Tripod Cast-Iron Feet
  const footAngles = [Math.PI * 0.18, Math.PI * 0.82, Math.PI * 1.5];
  const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.018 * S], [0.044 * S, 0.042 * S], [0, 0.044 * S]
  ], 14));
  for (const [fi, ang] of footAngles.entries()) {
    const cs = Math.cos(ang);
    const sn = Math.sin(ang);
    const footPts = [
      [cs * L.rFoot, 0.022 * S, sn * L.rFoot],
      [cs * (L.rFoot * 1.04), 0.105 * S, sn * (L.rFoot * 1.04)],
      [cs * (L.rBelly * 0.72), L.bellyBotY + 0.068 * S, sn * (L.rBelly * 0.72)]
    ];
    const legGeo = makeTaperedTube(footPts, [0.044 * S, 0.048 * S, 0.060 * S], 10, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`cauldron_foot_${fi + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const padMesh = makeMesh(`cauldron_foot_pad_${fi + 1}`, footPadGeo, matBrass);
    padMesh.position.set(cs * L.rFoot, 0, sn * L.rFoot);
    animGroup.add(padMesh);
  }
  footPadGeo.dispose();

  // 3. Riveted Forged-Brass Belly Band & Neck Collar
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly - 0.008 * S, L.bellyMidY - 0.036 * S],
    [L.rBelly + 0.016 * S, L.bellyMidY - 0.028 * S],
    [L.rBelly + 0.019 * S, L.bellyMidY],
    [L.rBelly + 0.016 * S, L.bellyMidY + 0.028 * S],
    [L.rBelly - 0.008 * S, L.bellyMidY + 0.036 * S]
  ], 28));
  const bandMesh = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matBrass));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let ri = 0; ri < 10; ri++) {
    const rAng = (ri / 10) * Math.PI * 2 + Math.PI * 0.1;
    const rivet = makeMesh(`cauldron_rivet_${ri + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.cos(rAng) * (L.rBelly + 0.018 * S),
      L.bellyMidY,
      Math.sin(rAng) * (L.rBelly + 0.018 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Twin Heavy Iron Carry Handles (L/R)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.078 * S, 0.012 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`cauldron_handle_lug_${sideTag}`, lugGeo, matBrass));
    lug.position.set(sx * (L.rBelly * 0.94 + 0.012 * S), L.bellyMidY + 0.12 * S, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_handle_ring_${sideTag}`, ringGeo, matIron));
    ring.rotation.set(0, Math.PI * 0.5, sx * -0.22);
    ring.position.set(sx * (L.rBelly * 0.94 + 0.044 * S), L.bellyMidY + 0.08 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 5. Front Arcane Crest Medallion + Rune Decal & Rear Boss (Back-3/4 Polish)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.082 * S, 0.068 * S], [0.082 * S, 0.068 * S], [0.072 * S, -0.058 * S], [0, -0.105 * S], [-0.072 * S, -0.058 * S]
  ], 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const crestMesh = markNamedPart(makeMesh('cauldron_front_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.bellyMidY + 0.005 * S, L.rBelly + 0.018 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const crestGem = makeMesh('cauldron_crest_gem', crestGemGeo, matBrew, false);
  crestGem.position.set(0, L.bellyMidY + 0.012 * S, L.rBelly + 0.036 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_cauldron_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#241B2F';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#86FFB0';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.72, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.68);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEX', w * 0.5, h * 0.62, w * 0.42);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  const rearBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.058 * S, 0.026 * S], [0, 0.028 * S]
  ], 18));
  const rearBoss = markNamedPart(makeMesh('cauldron_rear_boss', rearBossGeo, matBrass));
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.bellyMidY, -(L.rBelly + 0.008 * S));
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  mountSurfaceDecal('cauldron_rear_sigil', rearBoss, matRuneDecal, [0.102 * S, 0.102 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Asymmetric Focal Accents: Side-Hooked Wooden Ladle (+X) & Hanging Reagent Vial (-X)
  const ladleHookPtA = [L.rNeck * 0.86, L.neckY + 0.025 * S, 0.14 * S];
  const ladleHookPtB = [L.rBelly * 0.98, L.neckY + 0.025 * S, 0.22 * S];
  const ladleHook = makeStrutBetween('ladle_side_hook', ladleHookPtA, ladleHookPtB, 0.012 * S, matBrass, { embed: 0.018 * S, parent: animGroup });
  markNamedPart(ladleHook);

  const ladlePts = [
    [L.rBelly * 0.96, L.neckY + 0.055 * S, 0.22 * S],
    [L.rBelly * 1.03, L.bellyMidY + 0.06 * S, 0.24 * S],
    [L.rBelly * 1.05, L.bellyBotY + 0.09 * S, 0.25 * S]
  ];
  const ladleHandleGeo = makeTaperedTube(ladlePts, [0.014 * S, 0.017 * S, 0.018 * S], 10, 8, { capEnds: true });
  const ladleHandle = markNamedPart(makeMesh('witch_ladle_handle', ladleHandleGeo, matWood));
  animGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  const ladleCupGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0.012 * S], [0.068 * S, 0.052 * S], [0.058 * S, 0.056 * S], [0.044 * S, 0.020 * S], [0, 0.014 * S]
  ], 16);
  const ladleCup = markNamedPart(makeMesh('witch_ladle_cup', ladleCupGeo, matWood));
  ladleCup.position.set(L.rBelly * 1.05, L.bellyBotY + 0.045 * S, 0.25 * S);
  ladleCup.rotation.set(0.25, 0, -0.35);
  animGroup.add(ladleCup);
  ladleCupGeo.dispose();

  // Hanging reagent vial on opposite (-X) shoulder
  const vialX = -(L.rBelly * 0.97 + 0.022 * S);
  const vialY = L.bellyMidY + 0.04 * S;
  const vialZ = 0.19 * S;
  makeStrutBetween('vial_hanger_strap', [-(L.rNeck * 0.88), L.neckY, 0.14 * S], [vialX, vialY + 0.065 * S, vialZ], 0.008 * S, matBrass, { embed: 0.015 * S, parent: animGroup });

  const vialBulbGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0.008 * S], [0.044 * S, 0.036 * S], [0.022 * S, 0.068 * S], [0.026 * S, 0.088 * S], [0, 0.088 * S]
  ], 14);
  const vialGlass = markNamedPart(makeMesh('reagent_vial_glass', vialBulbGeo, matGlass, false));
  vialGlass.position.set(vialX, vialY - 0.02 * S, vialZ);
  animGroup.add(vialGlass);
  vialBulbGeo.dispose();

  const vialLiquidGeo = makeSmoothBlob(0.031 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.85, seed: 11 });
  const vialLiquid = makeMesh('reagent_vial_liquid', vialLiquidGeo, matBrew, false);
  vialLiquid.position.set(vialX, vialY + 0.012 * S, vialZ);
  animGroup.add(vialLiquid);
  vialLiquidGeo.dispose();

  const vialCorkGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const vialCork = makeMesh('reagent_vial_cork', vialCorkGeo, matCork);
  vialCork.position.set(vialX, vialY + 0.064 * S, vialZ);
  animGroup.add(vialCork);
  vialCorkGeo.dispose();

  // 7. Bubbling Glowing Potion Brew Inside Cavity
  const brewGeo = makeLatheProfile([
    [0, L.brewY - 0.045 * S],
    [L.rInnerNeck * 0.99, L.brewY - 0.035 * S],
    [L.rInnerNeck * 0.99, L.brewY],
    [L.rInnerNeck * 0.55, L.brewY + 0.014 * S],
    [0, L.brewY + 0.018 * S]
  ], 24);
  const brewMesh = markNamedPart(makeMesh('potion_brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const bubbleSpecs = [
    [0.05, 0.04, 0.046], [-0.11, 0.07, 0.036], [0.13, -0.06, 0.042],
    [-0.08, -0.10, 0.032], [0.01, -0.02, 0.052], [0.09, 0.11, 0.028], [-0.15, -0.01, 0.026]
  ];
  for (const [bi, [bx, bz, br]] of bubbleSpecs.entries()) {
    const rBub = br * S;
    const bGeo = new THREE.SphereGeometry(rBub, 12, 10);
    const bMesh = makeMesh(`potion_bubble_${bi + 1}`, bGeo, matBubble, false);
    bMesh.position.set(bx * (cauldronWidth / 0.86) * S, L.brewY + rBub * 0.52, bz * (cauldronWidth / 0.86) * S);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  // 8. Rear Hinge Knuckles & Articulated Hinged Cast-Iron Lid (Zeroed Rest Pose)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.position.set(sx * 0.072 * S, L.rimY - 0.012 * S, -L.rRim);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  makeStrutBetween('lid_hinge_pin', [-0.098 * S, L.rimY, -L.rRim], [0.098 * S, L.rimY, -L.rRim], 0.013 * S, matIron, { embed: 0.005 * S, parent: animGroup });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidProfile = [
    [0, L.lidArchH - 0.026 * S],
    [L.rRim * 0.56, L.lidArchH * 0.68],
    [L.rRim * 0.90, 0.010 * S],
    [L.rRim * 0.94, -0.004 * S],
    [L.rRim * 1.03, -0.004 * S],
    [L.rRim * 1.04, 0.022 * S],
    [L.rRim * 0.88, 0.056 * S],
    [L.rRim * 0.52, L.lidArchH * 0.92],
    [0, L.lidArchH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 26, null, 38);
  const lidMesh = markNamedPart(makeMesh('cauldron_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimRingGeo = new THREE.TorusGeometry(L.rRim * 1.015, 0.014 * S, 8, 26);
  const lidRimRing = makeMesh('cauldron_lid_brass_rim', lidRimRingGeo, matBrass);
  lidRimRing.rotation.x = Math.PI * 0.5;
  lidRimRing.position.set(0, 0.012 * S, L.rRim);
  lidOffset.add(lidRimRing);
  lidRimRingGeo.dispose();

  const strapPtsX = [
    [-L.rRim * 0.94, 0.028 * S, L.rRim],
    [-L.rRim * 0.48, L.lidArchH * 0.90, L.rRim],
    [0, L.lidArchH + 0.008 * S, L.rRim],
    [L.rRim * 0.48, L.lidArchH * 0.90, L.rRim],
    [L.rRim * 0.94, 0.028 * S, L.rRim]
  ];
  const strapGeoX = makeTaperedTube(strapPtsX, 0.014 * S, 14, 6, { profile: 'strap', aspect: 1.8, capEnds: true });
  lidOffset.add(makeMesh('cauldron_lid_strap_x', strapGeoX, matBrass));
  strapGeoX.dispose();

  const strapPtsZ = [
    [0, 0.028 * S, L.rRim * 0.06],
    [0, L.lidArchH * 0.92, L.rRim * 0.52],
    [0, L.lidArchH + 0.016 * S, L.rRim],
    [0, L.lidArchH * 0.92, L.rRim * 1.48],
    [0, 0.028 * S, L.rRim * 1.94]
  ];
  const strapGeoZ = makeTaperedTube(strapPtsZ, 0.014 * S, 14, 6, { profile: 'strap', aspect: 1.8, capEnds: true });
  lidOffset.add(makeMesh('cauldron_lid_strap_z', strapGeoZ, matBrass));
  strapGeoZ.dispose();

  // Crescent Moon Finial on Lid Crown
  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.036 * S, 0.028 * S], [0.022 * S, 0.048 * S], [0, 0.050 * S]
  ], 14));
  const finialBase = makeMesh('lid_finial_pedestal', finialBaseGeo, matBrass);
  finialBase.position.set(0, L.lidArchH - 0.004 * S, L.rRim);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const moonPts = [
    [0.016 * S, 0.095 * S], [-0.032 * S, 0.088 * S], [-0.062 * S, 0.052 * S],
    [-0.062 * S, -0.004 * S], [-0.028 * S, -0.042 * S], [0.022 * S, -0.046 * S],
    [-0.010 * S, -0.014 * S], [-0.022 * S, 0.024 * S], [-0.010 * S, 0.064 * S]
  ];
  const moonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(moonPts, 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const moonMesh = markNamedPart(makeMesh('lid_crescent_finial', moonGeo, matBrass));
  moonMesh.position.set(0.012 * S, L.lidArchH + 0.072 * S, L.rRim);
  lidOffset.add(moonMesh);
  moonGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const latchMesh = makeMesh('cauldron_lid_latch', latchGeo, matBrass);
  latchMesh.position.set(0, -0.014 * S, L.rRim * 2.0 + 0.014 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 9. Optional Modular Hearth Fire (Cobblestone Ring, Crossed Logs, Embers & Flame Tongues)
  if (hasHearthFire) {
    const ashGeo = makeLatheProfile([
      [0, 0], [L.rHearthRing * 0.96, 0], [L.rHearthRing * 0.88, 0.026 * S],
      [L.rBelly * 0.52, 0.044 * S], [0, 0.052 * S]
    ], 22);
    const ashMesh = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
    animGroup.add(ashMesh);
    ashGeo.dispose();

    const stoneCount = 10;
    for (let si = 0; si < stoneCount; si++) {
      const sAng = (si / stoneCount) * Math.PI * 2 + 0.14;
      const sRad = (0.082 + (rand() - 0.5) * 0.018) * S;
      const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sRad, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.96, seed: 30 + si
      })));
      const stone = makeMesh(`hearth_stone_${si + 1}`, sGeo, matStone);
      stone.position.set(
        Math.cos(sAng) * L.rHearthRing,
        sRad * 0.62,
        Math.sin(sAng) * L.rHearthRing
      );
      stone.rotation.set((rand() - 0.5) * 0.14, -sAng + Math.PI * 0.5, (rand() - 0.5) * 0.14);
      animGroup.add(stone);
      sGeo.dispose();
    }

    const logGeo = makeLatheProfile([
      [0, -0.22 * S], [0.038 * S, -0.21 * S], [0.042 * S, 0], [0.035 * S, 0.21 * S], [0, 0.22 * S]
    ], 10);
    for (let li = 0; li < 5; li++) {
      const lAng = (li / 5) * Math.PI * 2 + 0.35;
      const log = makeMesh(`hearth_firewood_${li + 1}`, logGeo, matBark);
      log.position.set(Math.cos(lAng) * 0.12 * S, 0.055 * S, Math.sin(lAng) * 0.12 * S);
      log.rotation.set(0.18, lAng, Math.PI * 0.5 - 0.18);
      animGroup.add(log);
    }
    logGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const [ci, [cx, cz]] of [[0.06, 0.05], [-0.07, 0.04], [0.03, -0.07], [-0.05, -0.05]].entries()) {
      const coal = makeMesh(`hearth_ember_coal_${ci + 1}`, coalGeo, matEmber, false);
      coal.position.set(cx * S, 0.052 * S, cz * S);
      coal.rotation.set(0.4 * ci, 0.8 * ci, 0.3 * ci);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    const flameProfile = [
      [0, 0], [0.052 * S, 0.015 * S], [0.046 * S, 0.058 * S], [0.022 * S, 0.105 * S], [0, 0.138 * S]
    ];
    const flameGeo = makeLatheProfile(flameProfile, 10);
    for (const [fi, [fx, fz, fs]] of [[0, 0, 1.05], [0.075, 0.045, 0.78], [-0.070, -0.035, 0.82]].entries()) {
      const flame = makeMesh(`hearth_flame_${fi + 1}`, flameGeo, matEmber, false);
      flame.position.set(fx * S, 0.044 * S, fz * S);
      flame.scale.set(fs, fs, fs);
      flame.rotation.set((rand() - 0.5) * 0.22, fi * 1.4, (rand() - 0.5) * 0.22);
      animGroup.add(flame);
    }
    flameGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.brewY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidArchH + 0.125 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rHearthRing + 0.18 * S, 0, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cauldron_body',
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