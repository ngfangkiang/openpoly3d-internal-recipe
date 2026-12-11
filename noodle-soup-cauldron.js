// Asset: noodle_soup_cauldron | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy cast-iron/copper noodle soup cauldron over river-stone hearth with glowing embers,
// hinged slatted cedar lid, simmering broth with noodles & toppings, and optional side prep rack.

export const meta = {
  id: 'noodle_soup_cauldron',
  name: 'Noodle Soup Cauldron',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'cauldron', 'noodle', 'soup', 'food', 'prop', 'hearth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cauldron broth surface for steam VFX, ladles, or ingredient pickups',
    top_stack: 'Top center of hinged wooden lid for resting serving bowls or condiments',
    slot_1: 'Side prep station surface for bowls, spice jars, or cooking utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tonkotsu_iron',
      options: ['tonkotsu_iron', 'miso_copper', 'spicy_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    hasSidePrepRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      label: 'Tonkotsu Camp Cauldron',
      values: { colorway: 'tonkotsu_iron', accentColor: '', cauldronRadius: 0.40, hasSidePrepRack: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Copper Kettle',
      values: { colorway: 'miso_copper', accentColor: '', cauldronRadius: 0.32, hasSidePrepRack: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Spicy Feast Cauldron',
      values: { colorway: 'spicy_lacquer', accentColor: '', cauldronRadius: 0.48, hasSidePrepRack: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Market Simmer',
      values: { colorway: 'tonkotsu_iron', accentColor: '#FF6B2B', cauldronRadius: 0.42, hasSidePrepRack: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solo Miso Pot',
      values: { colorway: 'miso_copper', accentColor: '#FFB830', cauldronRadius: 0.46, hasSidePrepRack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ramen_serving_bowl',
    'bamboo_soup_ladle',
    'camp_spice_rack',
    'paper_noodle_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tonkotsu_iron', 'miso_copper', 'spicy_lacquer'], 'tonkotsu_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.32, 0.48, 0.40);
  const hasSidePrepRack = options.hasSidePrepRack !== undefined ? Boolean(options.hasSidePrepRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasSidePrepRack, openAmount, nightMode, scale: scaleVal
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
    tonkotsu_iron: {
      pot: '#343A42', trim: '#D4A24C', wood: '#9C6B3F', woodDark: '#6E4726',
      broth: '#EED7A1', bowl: '#C93B4B', ember: '#FF8C24', stone: '#78808A'
    },
    miso_copper: {
      pot: '#9E5434', trim: '#E4B75A', wood: '#A87648', woodDark: '#694426',
      broth: '#D8963E', bowl: '#2F6FD6', ember: '#FF9E2C', stone: '#847E76'
    },
    spicy_lacquer: {
      pot: '#4B282A', trim: '#E6B24C', wood: '#875432', woodDark: '#54321D',
      broth: '#C83E26', bowl: '#2E343D', ember: '#FF5522', stone: '#6E737D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tonkotsu_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = cauldronRadius * S;
  const potH = rBelly * 1.18;
  const potBotY = 0.22 * S;
  const rimY = potBotY + potH;
  const rRim = rBelly * 0.86;
  const rInnerRim = rRim * 0.88;
  const brothY = rimY - 0.068 * S;
  const rBroth = rInnerRim - 0.008 * S;
  const rHearth = rBelly * 0.96;
  const lidThick = 0.036 * S;
  const rLid = rRim * 0.98;
  const rackW = 0.34 * S;
  const rackD = 0.44 * S;
  const rackH = 0.48 * S;
  const rackX = rBelly + rackW * 0.5 + 0.14 * S;
  const rackZ = 0.02 * S;

  const L = strictLayout({
    S, rBelly, potH, potBotY, rimY, rRim, rInnerRim, brothY, rBroth,
    rHearth, lidThick, rLid, rackW, rackD, rackH, rackX, rackZ,
    hasSidePrepRack
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matPot = makeMat('mat_cauldron_pot', 'metal_hardware', {
    color: pal.pot, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: '#2F353D', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_dark_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#3A3D42', roughness: 0.92, metalness: 0.0
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBroth = makeMat('mat_soup_broth', 'primary_surface', {
    color: pal.broth, roughness: 0.14, metalness: 0.04,
    emissive: pal.broth, emissiveIntensity: nightMode ? 0.28 : 0.04,
    dayEmissive: pal.broth, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.broth, nightEmissiveIntensity: 0.28
  });
  const matNoodle = makeMat('mat_noodle_strand', 'organic_skin', {
    color: '#F6DE9B', roughness: 0.42, metalness: 0.02
  });
  const matEggWhite = makeMat('mat_egg_white', 'secondary_trim', {
    color: '#FFF8EB', roughness: 0.34, metalness: 0.02
  });
  const matEggYolk = makeMat('mat_egg_yolk', 'primary_surface', {
    color: '#FF9B26', roughness: 0.16, metalness: 0.04
  });
  const matChashu = makeMat('mat_chashu_meat', 'organic_skin', {
    color: '#A95C3A', roughness: 0.56, metalness: 0.02
  });
  const matScallion = makeMat('mat_scallion_green', 'cloth_accent', {
    color: '#4CA648', roughness: 0.48, metalness: 0.02
  });
  const matBowl = makeMat('mat_ceramic_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.38, metalness: 0.04
  });
  const matCork = makeMat('mat_spice_cork', 'wood_natural', {
    color: '#B8895A', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF2CC', roughness: 0.22, metalness: 0.04,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tonkotsu_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cauldron_pot) matByName.mat_cauldron_pot.color.set(p.pot);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.woodDark);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_ceramic_bowl) matByName.mat_ceramic_bowl.color.set(p.bowl);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.55);
    }
    if (matByName.mat_soup_broth) {
      matByName.mat_soup_broth.color.set(p.broth);
      setDayEmissive(matByName.mat_soup_broth, p.broth, 0.04);
      setNightEmissive(matByName.mat_soup_broth, p.broth, 0.28);
    }
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, '#FF9E2C', 0.14);
      setNightEmissive(matByName.mat_lantern_glow, '#FF9E2C', 1.45);
    }
  });

  // 1. River-stone hearth ring, ash bed, firewood logs & glowing embers
  const ashGeo = makeLatheProfile([
    [0, 0], [L.rHearth * 0.88, 0], [L.rHearth * 0.84, 0.032 * S],
    [L.rHearth * 0.45, 0.052 * S], [0, 0.058 * S]
  ], 18);
  const ashBed = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  animGroup.add(ashBed);
  ashGeo.dispose();

  const stoneCount = 8;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + 0.18;
    const rStone = (0.072 + rand() * 0.018) * S;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11 + i
    })));
    const stone = makeMesh(`hearth_stone_${i + 1}`, stoneGeo, matStone);
    stone.position.set(Math.cos(ang) * L.rHearth, rStone * 0.56, Math.sin(ang) * L.rHearth);
    stone.rotation.set((rand() - 0.5) * 0.12, -ang + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.12);
    animGroup.add(stone);
    stoneGeo.dispose();
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI + 0.35;
    const logLen = L.rHearth * 0.68;
    const logGeo = makeTaperedTube([
      [-Math.cos(ang) * logLen, 0.058 * S, -Math.sin(ang) * logLen],
      [0, 0.088 * S + (i % 2) * 0.022 * S, 0],
      [Math.cos(ang) * logLen, 0.054 * S, Math.sin(ang) * logLen]
    ], [0.028 * S, 0.032 * S, 0.026 * S], 8, 8);
    const logMesh = makeMesh(`hearth_log_${i + 1}`, logGeo, matWoodDark);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = makeFaceted(makeSmoothBlob(L.rHearth * 0.32, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.08, seed: 42
  }));
  const emberCore = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberCore.position.set(0, 0.082 * S, 0);
  animGroup.add(emberCore);
  emberGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0.02 * S], [0.044 * S, 0.055 * S], [0.022 * S, 0.105 * S], [0, 0.145 * S]
  ], 10);
  for (const [fi, fx, fz, fScale] of [[1, -0.055, 0.045, 1.0], [2, 0.062, -0.032, 0.85], [3, 0.01, 0.015, 1.12]]) {
    const flame = makeMesh(`hearth_flame_${fi}`, flameGeo, matEmber, false);
    flame.position.set(fx * S, 0.095 * S, fz * S);
    flame.scale.set(fScale, fScale, fScale);
    animGroup.add(flame);
  }
  flameGeo.dispose();

  // 2. Forged iron tripod stand (3 curved legs + support hoop)
  const standRingGeo = new THREE.TorusGeometry(L.rBelly * 0.90, 0.020 * S, 10, 24);
  const standRing = markNamedPart(makeMesh('cauldron_stand_ring', standRingGeo, matIron));
  standRing.rotation.x = Math.PI / 2;
  standRing.position.set(0, L.potBotY + L.potH * 0.24, 0);
  animGroup.add(standRing);
  standRingGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.064 * S, 0.008 * S, 1, 2.8));
  for (const [li, deg] of [[1, 30], [2, 150], [3, 270]]) {
    const rad = (deg * Math.PI) / 180;
    const cx = Math.cos(rad);
    const cz = Math.sin(rad);
    const legGeo = makeTaperedTube([
      [cx * L.rBelly * 1.06, 0.018 * S, cz * L.rBelly * 1.06],
      [cx * L.rBelly * 1.02, L.potBotY * 0.65, cz * L.rBelly * 1.02],
      [cx * L.rBelly * 0.92, L.potBotY + L.potH * 0.24, cz * L.rBelly * 0.92],
      [cx * L.rBelly * 0.94, L.potBotY + L.potH * 0.50, cz * L.rBelly * 0.94]
    ], [0.022 * S, 0.024 * S, 0.026 * S, 0.020 * S], 12, 8);
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${li}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const pad = makeMesh(`cauldron_foot_pad_${li}`, footPadGeo, matIron);
    pad.position.set(cx * L.rBelly * 1.06, 0.012 * S, cz * L.rBelly * 1.06);
    pad.rotation.y = -rad;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // 3. Double-walled hollow hero cauldron vessel + brass band, rivets, handles & front medallion
  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.54, 0.012 * S],
    [L.rBelly * 0.88, L.potH * 0.22],
    [L.rBelly, L.potH * 0.48],
    [L.rBelly * 0.96, L.potH * 0.72],
    [L.rRim * 0.94, L.potH * 0.87],
    [L.rRim * 1.05, L.potH * 0.96],
    [L.rRim * 1.02, L.potH],
    [L.rInnerRim, L.potH * 0.98],
    [L.rInnerRim * 0.98, L.potH * 0.82],
    [L.rBelly * 0.88, L.potH * 0.48],
    [L.rBelly * 0.50, 0.052 * S],
    [0, 0.044 * S]
  ], 24);
  const cauldronBody = markNamedPart(makeMesh('cauldron_body', potGeo, matPot));
  cauldronBody.position.set(0, L.potBotY, 0);
  animGroup.add(cauldronBody);
  potGeo.dispose();

  const bandY = L.potBotY + L.potH * 0.56;
  const bandGeo = new THREE.TorusGeometry(L.rBelly * 0.99, 0.016 * S, 10, 26);
  const bellyBand = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matTrim));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, bandY, 0);
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.cos(ang) * (L.rBelly * 1.005), bandY, Math.sin(ang) * (L.rBelly * 1.005));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.068 * S, 0.010 * S, 1, smoothVal));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`cauldron_lug_${sideTag}`, lugGeo, matTrim);
    lug.position.set(sx * (L.rBelly * 0.96), L.potBotY + L.potH * 0.68, 0);
    animGroup.add(lug);

    const handle = markNamedPart(makeMesh(`cauldron_handle_${sideTag}`, ringGeo, matIron));
    handle.rotation.y = Math.PI / 2;
    handle.position.set(sx * (L.rBelly * 1.02), L.potBotY + L.potH * 0.62, 0);
    animGroup.add(handle);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // Front circular brass crest plaque + circular decal
  const rPlaque = 0.068 * S;
  const plaquePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    plaquePts.push([Math.cos(a) * rPlaque, Math.sin(a) * rPlaque]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.022 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const frontPlaque = markNamedPart(makeMesh('cauldron_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, bandY, L.rBelly * 0.985);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cauldron_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F6DE9B';
    ctx2d.lineWidth = 7;
    for (let row = 0; row < 3; row++) {
      const yy = h * (0.36 + row * 0.14);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, yy);
      ctx2d.bezierCurveTo(w * 0.38, yy - 14, w * 0.62, yy + 14, w * 0.76, yy);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOUP', w * 0.5, h * 0.26, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('cauldron_front_crest', frontPlaque, matCrestDecal, [rPlaque * 1.78, rPlaque * 1.78], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 4. Simmering broth surface, wavy noodles, narutomaki, soft-boiled eggs, chashu & scallions
  const brothGeo = makeLatheProfile([
    [0, 0], [L.rBroth * 0.96, 0], [L.rBroth, 0.014 * S],
    [L.rBroth * 0.72, 0.022 * S], [0, 0.026 * S]
  ], 24);
  const brothMesh = markNamedPart(makeMesh('cauldron_soup_broth', brothGeo, matBroth));
  brothMesh.position.set(0, L.brothY - 0.016 * S, 0);
  animGroup.add(brothMesh);
  brothGeo.dispose();

  for (let ni = 0; ni < 5; ni++) {
    const a0 = (ni / 5) * Math.PI * 2 + 0.25;
    const rN = L.rBroth * (0.30 + (ni % 2) * 0.22);
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const a = a0 + t * 1.45;
      const rad = rN + Math.sin(t * Math.PI * 2.5) * 0.032 * S;
      const yLift = L.brothY + 0.004 * S + Math.sin(t * Math.PI) * 0.018 * S;
      pts.push([Math.cos(a) * rad, yLift, Math.sin(a) * rad]);
    }
    const noodleGeo = makeTaperedTube(pts, 0.010 * S, 12, 6);
    const noodle = makeMesh(`soup_noodle_${ni + 1}`, noodleGeo, matNoodle);
    animGroup.add(noodle);
    noodleGeo.dispose();
  }

  const rNaruto = 0.044 * S;
  const narutoGeo = new THREE.CylinderGeometry(rNaruto, rNaruto, 0.016 * S, 16);
  const matNarutoDecal = makeCanvasDecal('mat_narutomaki_swirl', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF7A9A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    for (let t = 0; t < 56; t++) {
      const ang = t * 0.28;
      const rr = (t / 56) * w * 0.36;
      const x = w * 0.5 + Math.cos(ang) * rr;
      const y = h * 0.5 + Math.sin(ang) * rr;
      if (t === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.02 });

  for (const [idx, nx, nz] of [[1, -L.rBroth * 0.38, L.rBroth * 0.26], [2, L.rBroth * 0.34, -L.rBroth * 0.28]]) {
    const naruto = makeMesh(`soup_narutomaki_${idx}`, narutoGeo, matEggWhite);
    naruto.position.set(nx, L.brothY + 0.008 * S, nz);
    animGroup.add(naruto);
    mountSurfaceDecal(`soup_naruto_swirl_${idx}`, naruto, matNarutoDecal, [rNaruto * 1.80, rNaruto * 1.80], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }
  narutoGeo.dispose();

  const eggWhiteGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.45, scaleZ: 0.92, seed: 3 });
  const eggYolkGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  for (const [ei, ex, ez, rotY] of [[1, L.rBroth * 0.30, L.rBroth * 0.34, 0.5], [2, -L.rBroth * 0.30, -L.rBroth * 0.30, -0.7]]) {
    const ew = makeMesh(`soup_egg_white_${ei}`, eggWhiteGeo, matEggWhite);
    ew.position.set(ex, L.brothY + 0.007 * S, ez);
    ew.rotation.y = rotY;
    animGroup.add(ew);

    const ey = makeMesh(`soup_egg_yolk_${ei}`, eggYolkGeo, matEggYolk);
    ey.scale.set(1.0, 0.55, 1.0);
    ey.position.set(ex, L.brothY + 0.017 * S, ez);
    animGroup.add(ey);
  }
  eggWhiteGeo.dispose();
  eggYolkGeo.dispose();

  const chashuGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 6, amp: 0.08, freq: 2.6, scaleX: 1.18, scaleY: 0.30, scaleZ: 0.95, seed: 19 });
  for (const [ci, cx, cz] of [[1, -L.rBroth * 0.06, -L.rBroth * 0.38], [2, L.rBroth * 0.04, L.rBroth * 0.42]]) {
    const chashu = makeMesh(`soup_chashu_${ci}`, chashuGeo, matChashu);
    chashu.position.set(cx, L.brothY + 0.006 * S, cz);
    chashu.rotation.y = ci * 0.9;
    animGroup.add(chashu);
  }
  chashuGeo.dispose();

  const scallionGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 10);
  const scallionCoords = [
    [0.02, 0.05], [-0.14, 0.02], [0.16, -0.04], [-0.04, -0.15], [0.09, 0.14], [-0.16, -0.12]
  ];
  for (const [si, [sx, sz]] of scallionCoords.entries()) {
    const sc = makeMesh(`soup_scallion_${si + 1}`, scallionGeo, matScallion);
    sc.rotation.x = Math.PI / 2;
    sc.position.set(sx * S, L.brothY + 0.012 * S, sz * S);
    animGroup.add(sc);
  }
  scallionGeo.dispose();

  // 5. Rear iron hinge bracket + Zeroed Rest Pose hinged slatted wooden lid
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('cauldron_hinge_bracket', hingeBaseGeo, matIron));
  hingeBase.position.set(0, L.rimY - 0.018 * S, -L.rRim - 0.008 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + 0.006 * S, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.135 * S, 10);
  const hingePin = makeMesh('lid_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI / 2;
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const lidDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 0.94, 0],
    [L.rLid, L.lidThick * 0.35],
    [L.rLid * 0.98, L.lidThick * 0.85],
    [L.rLid * 0.92, L.lidThick],
    [0, L.lidThick]
  ], 24);
  const lidDisc = markNamedPart(makeMesh('cauldron_lid_disc', lidDiscGeo, matWood));
  lidDisc.position.set(0, 0, L.rRim);
  lidOffset.add(lidDisc);
  lidDiscGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.48, 0.028 * S, 0.052 * S, 0.008 * S, 1, smoothVal));
  for (const [bi, bz] of [[1, L.rRim - L.rLid * 0.36], [2, L.rRim + L.rLid * 0.36]]) {
    const batten = makeMesh(`lid_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(0, L.lidThick + 0.010 * S, bz);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, L.rLid * 0.62, 0.004 * S, 1, 2.8));
  for (const [si, sx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const strap = makeMesh(`lid_hinge_strap_${si}`, lidStrapGeo, matIron);
    strap.position.set(sx, L.lidThick + 0.005 * S, L.rLid * 0.31);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.085 * S, L.lidThick, L.rRim],
    [-0.072 * S, L.lidThick + 0.075 * S, L.rRim],
    [0, L.lidThick + 0.092 * S, L.rRim],
    [0.072 * S, L.lidThick + 0.075 * S, L.rRim],
    [0.085 * S, L.lidThick, L.rRim]
  ], [0.017 * S, 0.019 * S, 0.022 * S, 0.019 * S, 0.017 * S], 12, 8);
  const lidHandle = markNamedPart(makeMesh('cauldron_lid_handle', lidHandleGeo, matWoodDark));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 6. Optional rustic side prep rack with serving bowl, chopsticks, spice jar, ladle & camp lantern
  let prepGroup = null;
  if (L.hasSidePrepRack) {
    prepGroup = markNamedPart(K.makeGroup('prep_rack_group'));
    prepGroup.position.set(L.rackX, 0, L.rackZ);
    animGroup.add(prepGroup);

    const topPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, 0.038 * S, L.rackD, 0.010 * S, 1, smoothVal));
    const topPlank = markNamedPart(makeMesh('prep_rack_top', topPlankGeo, matWood));
    topPlank.position.set(0, L.rackH - 0.019 * S, 0);
    prepGroup.add(topPlank);
    topPlankGeo.dispose();

    const lowerShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.05 * S, 0.026 * S, L.rackD - 0.05 * S, 0.008 * S, 1, smoothVal));
    const lowerShelf = makeMesh('prep_rack_shelf', lowerShelfGeo, matWoodDark);
    lowerShelf.position.set(0, L.rackH * 0.34, 0);
    prepGroup.add(lowerShelf);
    lowerShelfGeo.dispose();

    const rackLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.rackH - 0.02 * S, 0.038 * S, 0.008 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = makeMesh(`prep_rack_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rackLegGeo, matWoodDark);
        leg.position.set(sx * (L.rackW * 0.5 - 0.036 * S), (L.rackH - 0.02 * S) * 0.5, sz * (L.rackD * 0.5 - 0.036 * S));
        prepGroup.add(leg);
      }
    }
    rackLegGeo.dispose();

    // Ceramic noodle bowl + bamboo chopsticks on front of prep rack
    const rBowl = 0.088 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.46, 0], [rBowl * 0.50, 0.014 * S],
      [rBowl * 0.92, 0.055 * S], [rBowl, 0.088 * S],
      [rBowl * 0.90, 0.088 * S], [rBowl * 0.78, 0.048 * S],
      [rBowl * 0.42, 0.018 * S], [0, 0.016 * S]
    ], 18);
    const bowlMesh = markNamedPart(makeMesh('prep_serving_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(-0.02 * S, L.rackH - 0.002 * S, 0.095 * S);
    prepGroup.add(bowlMesh);
    bowlGeo.dispose();

    const chopGeo = makeTaperedTube([
      [-0.105 * S, 0, 0], [0.105 * S, 0, 0]
    ], [0.0045 * S, 0.0028 * S], 6, 6);
    for (const [chi, chz] of [[1, 0.078 * S], [2, 0.112 * S]]) {
      const chop = makeMesh(`prep_chopstick_${chi}`, chopGeo, matWood);
      chop.position.set(-0.015 * S, L.rackH + 0.088 * S, chz);
      chop.rotation.y = chi === 1 ? 0.12 : 0.04;
      prepGroup.add(chop);
    }
    chopGeo.dispose();

    // Glazed spice jar + cork stopper
    const rJar = 0.038 * S;
    const jarGeo = makeLatheProfile([
      [0, 0], [rJar * 0.88, 0], [rJar, 0.032 * S], [rJar * 0.96, 0.072 * S],
      [rJar * 0.62, 0.092 * S], [rJar * 0.68, 0.106 * S], [0, 0.106 * S]
    ], 14);
    const jarMesh = makeMesh('prep_spice_jar', jarGeo, matEggWhite);
    jarMesh.position.set(-0.072 * S, L.rackH - 0.002 * S, -0.095 * S);
    prepGroup.add(jarMesh);
    jarGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [rJar * 0.48, 0], [rJar * 0.56, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const corkMesh = makeMesh('prep_spice_cork', corkGeo, matCork);
    corkMesh.position.set(-0.072 * S, L.rackH + 0.098 * S, -0.095 * S);
    prepGroup.add(corkMesh);
    corkGeo.dispose();

    // Wooden soup ladle resting on prep rack edge
    const ladleBowlGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0.008 * S], [0.046 * S, 0.032 * S],
      [0.038 * S, 0.032 * S], [0.028 * S, 0.014 * S], [0, 0.010 * S]
    ], 14);
    const ladleBowl = markNamedPart(makeMesh('prep_soup_ladle_bowl', ladleBowlGeo, matWood));
    ladleBowl.position.set(0.085 * S, L.rackH - 0.001 * S, 0.115 * S);
    prepGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    const ladleHandleGeo = makeTaperedTube([
      [0.085 * S, L.rackH + 0.024 * S, 0.075 * S],
      [0.092 * S, L.rackH + 0.042 * S, -0.02 * S],
      [0.098 * S, L.rackH + 0.014 * S, -0.155 * S]
    ], [0.010 * S, 0.011 * S, 0.013 * S], 10, 6);
    const ladleHandle = makeMesh('prep_soup_ladle_handle', ladleHandleGeo, matWoodDark);
    prepGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    // Cozy brass camp lantern at rear-right corner of prep rack
    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const lanternBase = makeMesh('prep_lantern_base', lanternBaseGeo, matTrim);
    lanternBase.position.set(0.068 * S, L.rackH - 0.002 * S, -0.125 * S);
    prepGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCoreGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.076 * S, 12);
    const lanternCore = markNamedPart(makeMesh('prep_lantern_core', lanternCoreGeo, matLanternGlow, false));
    lanternCore.position.set(0.068 * S, L.rackH + 0.060 * S, -0.125 * S);
    prepGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.032 * S, 0.032 * S], [0.014 * S, 0.044 * S], [0, 0.046 * S]
    ], 12);
    const lanternCap = makeMesh('prep_lantern_cap', lanternCapGeo, matTrim);
    lanternCap.position.set(0.068 * S, L.rackH + 0.096 * S, -0.125 * S);
    prepGroup.add(lanternCap);
    lanternCapGeo.dispose();
  }

  // 7. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.brothY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.095 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, L.hasSidePrepRack
    ? [L.rackX, L.rackH, L.rackZ]
    : [L.rBelly * 1.04, L.potBotY + L.potH * 0.62, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([cauldronBody, ashBed, standRing], {
    name: 'col_cauldron_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (prepGroup) {
    addAutoCollider(prepGroup, {
      name: 'col_prep_rack',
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