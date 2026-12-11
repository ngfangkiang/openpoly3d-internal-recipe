// Asset: garden_gnome_statue | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ceramic garden gnome statue on octagonal mossy stone plinth with tilted slouch hat,
// sculpted multi-lock beard, optional hanging brass garden lantern (day/night emissive) & spotted toadstools.

export const meta = {
  id: 'garden_gnome_statue',
  name: 'Garden Gnome Statue',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'garden_decor', 'customizable_colorway'],
  sceneTags: ['garden', 'gnome', 'statue', 'lantern', 'lamp', 'lawn', 'cozy', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front rim of stone plinth for small garden markers or flower offerings',
    top_stack: 'Hat crown anchor for status VFX or perched small critters',
    slot_1: 'Hanging lantern core anchor for firefly or warm glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'woodland_moss', 'weathered_stone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGardenMushrooms: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Lantern Gnome',
      values: { colorway: 'classic_red', accentColor: '', hatHeight: 0.34, hasLantern: true, hasGardenMushrooms: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Garden Gnome',
      values: { colorway: 'weathered_stone', accentColor: '', hatHeight: 0.24, hasLantern: false, hasGardenMushrooms: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tall-Hat Lawn Gnome',
      values: { colorway: 'classic_red', accentColor: '', hatHeight: 0.44, hasLantern: true, hasGardenMushrooms: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Twilight Woodland Lantern Gnome',
      values: { colorway: 'woodland_moss', accentColor: '#FF9E2C', hatHeight: 0.36, hasLantern: true, hasGardenMushrooms: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Woodland Gardener Gnome',
      values: { colorway: 'woodland_moss', accentColor: '#00E5FF', hatHeight: 0.42, hasLantern: false, hasGardenMushrooms: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'garden_stone_birdbath',
    'solar_pathway_lantern',
    'terracotta_flower_planter',
    'wooden_garden_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeVinylHead, buildStylizedEye, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'woodland_moss', 'weathered_stone'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatHeight = clamp(options.hatHeight, 0.24, 0.46, 0.34);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const hasGardenMushrooms = options.hasGardenMushrooms !== undefined ? Boolean(options.hasGardenMushrooms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatHeight, hasLantern, hasGardenMushrooms, nightMode, scale: scaleVal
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
    classic_red: {
      hat: '#C93B4B', tunic: '#2F6FD6', skin: '#F4C6A8', blush: '#F28B82',
      beard: '#F5EFE4', leather: '#5A3A22', stone: '#7A828E', brass: '#D4A24C',
      moss: '#56A846', shroomCap: '#D64545', glow: '#FF9E2C', eyeIris: '#2B5B84'
    },
    woodland_moss: {
      hat: '#3B8C5A', tunic: '#8E5A36', skin: '#F2C0A0', blush: '#EC8A7A',
      beard: '#F2EBDC', leather: '#4B3220', stone: '#6E7770', brass: '#C99642',
      moss: '#4F9E42', shroomCap: '#E07A38', glow: '#FFAE38', eyeIris: '#3A6E47'
    },
    weathered_stone: {
      hat: '#848C94', tunic: '#6E757D', skin: '#B5B8B2', blush: '#A3A7A1',
      beard: '#CFD3CC', leather: '#565C63', stone: '#666E75', brass: '#8D8468',
      moss: '#5D874B', shroomCap: '#968B78', glow: '#8CE6FF', eyeIris: '#48525C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthBaseH = 0.056 * S;
  const plinthTopH = 0.036 * S;
  const plinthH = plinthBaseH + plinthTopH;
  const rPlinthBase = 0.255 * S;
  const rPlinthTop = 0.218 * S;
  const bootH = 0.072 * S;
  const legH = 0.055 * S;
  const tunicBotY = plinthH + bootH + legH * 0.35;
  const tunicH = 0.255 * S;
  const tunicTopY = tunicBotY + tunicH;
  const beltY = tunicBotY + tunicH * 0.40;
  const rBelly = 0.142 * S;
  const rShoulder = 0.104 * S;
  const headH = 0.185 * S;
  const rHead = headH * 0.48;
  const headCenterY = tunicTopY + headH * 0.40;
  const hatBaseY = headCenterY + headH * 0.22;
  const hatH = hatHeight * S;
  const rHatBase = rHead * 1.12;
  const rLantern = 0.052 * S;
  const lanternH = 0.115 * S;
  const lanternX = -0.225 * S;
  const lanternY = tunicBotY + tunicH * 0.42;
  const lanternZ = 0.135 * S;

  const L = strictLayout({
    S, plinthBaseH, plinthTopH, plinthH, rPlinthBase, rPlinthTop,
    bootH, legH, tunicBotY, tunicH, tunicTopY, beltY, rBelly, rShoulder,
    headH, rHead, headCenterY, hatBaseY, hatH, rHatBase,
    rLantern, lanternH, lanternX, lanternY, lanternZ
  });

  const isStoneColorway = colorway === 'weathered_stone';
  const matHat = makeMat('mat_gnome_hat', 'primary_surface', {
    color: pal.hat, roughness: isStoneColorway ? 0.84 : 0.42, metalness: 0.04,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matTunic = makeMat('mat_gnome_tunic', 'cloth_accent', {
    color: pal.tunic, roughness: isStoneColorway ? 0.86 : 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matSkin = makeMat('mat_gnome_skin', 'organic_skin', {
    color: pal.skin, roughness: isStoneColorway ? 0.84 : 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matBlush = makeMat('mat_gnome_blush', 'organic_skin', {
    color: pal.blush, roughness: isStoneColorway ? 0.84 : 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matBeard = makeMat('mat_gnome_beard', 'secondary_trim', {
    color: pal.beard, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
  });
  const matLeather = makeMat('mat_gnome_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', aoMode: 'warm'
  });
  const matStone = makeMat('mat_gnome_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gnome_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_gnome_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matMoss = makeMat('mat_gnome_moss', 'secondary_trim', {
    color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
  });
  const matShroomCap = makeMat('mat_shroom_cap', 'primary_surface', {
    color: pal.shroomCap, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const stoneMode = applied.colorway === 'weathered_stone';
    if (matByName.mat_gnome_hat) {
      matByName.mat_gnome_hat.color.set(p.hat);
      matByName.mat_gnome_hat.roughness = stoneMode ? 0.84 : 0.42;
    }
    if (matByName.mat_gnome_tunic) {
      matByName.mat_gnome_tunic.color.set(p.tunic);
      matByName.mat_gnome_tunic.roughness = stoneMode ? 0.86 : 0.72;
    }
    if (matByName.mat_gnome_skin) {
      matByName.mat_gnome_skin.color.set(p.skin);
      matByName.mat_gnome_skin.roughness = stoneMode ? 0.84 : 0.44;
    }
    if (matByName.mat_gnome_blush) matByName.mat_gnome_blush.color.set(p.blush);
    if (matByName.mat_gnome_beard) matByName.mat_gnome_beard.color.set(p.beard);
    if (matByName.mat_gnome_leather) matByName.mat_gnome_leather.color.set(p.leather);
    if (matByName.mat_gnome_stone) matByName.mat_gnome_stone.color.set(p.stone);
    if (matByName.mat_gnome_brass) matByName.mat_gnome_brass.color.set(p.brass);
    if (matByName.mat_gnome_moss) matByName.mat_gnome_moss.color.set(p.moss);
    if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.shroomCap);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Garden Stone Plinth + Plaque + Mossy Pebbles
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBase, 0],
    [L.rPlinthBase, L.plinthBaseH * 0.72],
    [L.rPlinthBase * 0.93, L.plinthBaseH],
    [0, L.plinthBaseH]
  ], 8)));
  const plinthBase = markNamedPart(makeMesh('gnome_plinth_base', plinthBaseGeo, matStone));
  plinthBase.rotation.y = Math.PI / 8;
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop, 0],
    [L.rPlinthTop, L.plinthTopH * 0.72],
    [L.rPlinthTop * 0.94, L.plinthTopH],
    [0, L.plinthTopH]
  ], 8)));
  const plinthTop = markNamedPart(makeMesh('gnome_plinth_top', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBaseH - 0.004 * S, 0);
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const plaqueBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  const plaqueBlock = markNamedPart(makeMesh('gnome_plinth_plaque', plaqueBlockGeo, matBrass));
  plaqueBlock.position.set(0, L.plinthBaseH * 0.52, L.rPlinthBase * 0.91);
  animGroup.add(plaqueBlock);
  plaqueBlockGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_gnome_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B85C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF2CF';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GARDEN', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('gnome_plaque_text', plaqueBlock, matPlaqueDecal, [0.128 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pebbleGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 11 });
  for (const [pi, px, pz, ps, rotY] of [
    [1, -0.155, -0.115, 1.05, 0.4],
    [2, 0.165, -0.105, 0.92, 1.7],
    [3, -0.175, 0.065, 0.85, 2.5],
    [4, 0.045, -0.175, 1.15, 0.9]
  ]) {
    const pebble = makeMesh(`gnome_plinth_pebble_${pi}`, pebbleGeo, matStone);
    pebble.position.set(px * S, L.plinthH - 0.006 * S, pz * S);
    pebble.scale.setScalar(ps);
    pebble.rotation.y = rotY;
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  for (const [ti, tx, tz, tScale] of [
    [1, -0.135, -0.138, 0.95],
    [2, 0.142, -0.128, 1.05],
    [3, 0.158, 0.055, 0.85]
  ]) {
    const tuft = makeGroundFoliageClump(`gnome_moss_tuft_${ti}`, matMoss, {
      blades: 5, width: 0.042 * S * tScale, height: 0.045 * S * tScale, tiltDeg: 22
    });
    tuft.position.set(tx * S, L.plinthH - 0.008 * S, tz * S);
    tuft.rotation.y = ti * 1.4 + (rand() - 0.5) * 0.25;
    animGroup.add(tuft);
  }

  // 2. Chunky Gnome Boots & Short Trouser Cuffs
  const bootSoleGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.128 * S, 0.009 * S, 2, 2.4);
  const bootVampGeo = makeRoundedBox(0.078 * S, 0.052 * S, 0.114 * S, 0.022 * S, 2, 2.2);
  const bootShaftGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.042 * S, 0.052 * S], [0.046 * S, 0.064 * S], [0, 0.064 * S]
  ], 12);
  const bootBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6));

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const bootGrp = makeGroup(`gnome_boot_${side}`);
    bootGrp.position.set(sgn * 0.066 * S, L.plinthH - 0.006 * S, 0.018 * S);
    bootGrp.rotation.y = sgn * 0.22;

    const sole = makeMesh(`gnome_boot_sole_${side}`, bootSoleGeo, matLeather);
    sole.position.set(0, 0.011 * S, 0.012 * S);
    bootGrp.add(sole);

    const vamp = markNamedPart(makeMesh(`gnome_boot_vamp_${side}`, bootVampGeo, matLeather));
    vamp.position.set(0, 0.040 * S, 0.012 * S);
    bootGrp.add(vamp);

    const shaft = makeMesh(`gnome_boot_shaft_${side}`, bootShaftGeo, matTunic);
    shaft.position.set(0, 0.050 * S, -0.012 * S);
    bootGrp.add(shaft);

    const buckle = makeMesh(`gnome_boot_buckle_${side}`, bootBuckleGeo, matBrass);
    buckle.position.set(0, 0.054 * S, 0.046 * S);
    bootGrp.add(buckle);

    animGroup.add(bootGrp);
  }
  bootSoleGeo.dispose(); bootVampGeo.dispose(); bootShaftGeo.dispose(); bootBuckleGeo.dispose();

  // 3. Plump Bell-Shaped Ceramic Tunic, Belt, Buckle & Rear Belt Pouch
  const tunicGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 1.06, 0],
    [L.rBelly * 1.09, L.tunicH * 0.14],
    [L.rBelly * 1.02, L.tunicH * 0.42],
    [L.rBelly * 0.92, L.tunicH * 0.68],
    [L.rShoulder, L.tunicH * 0.90],
    [L.rShoulder * 0.72, L.tunicH],
    [0, L.tunicH]
  ], 20);
  const tunicMesh = markNamedPart(makeMesh('gnome_tunic', tunicGeo, matTunic));
  tunicMesh.position.set(0, L.tunicBotY, 0);
  animGroup.add(tunicMesh);
  tunicGeo.dispose();

  const hemTrimPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    hemTrimPts.push([Math.cos(a) * L.rBelly * 1.06, L.tunicBotY + 0.014 * S, Math.sin(a) * L.rBelly * 1.06]);
  }
  const hemTrimGeo = makeTaperedTube(hemTrimPts, 0.014 * S, 24, 8, { closed: true, profile: 'round' });
  const hemTrim = makeMesh('gnome_tunic_hem_trim', hemTrimGeo, matBeard);
  animGroup.add(hemTrim);
  hemTrimGeo.dispose();

  const beltPts = [];
  const rBelt = L.rBelly * 1.045;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    beltPts.push([Math.cos(a) * rBelt, L.beltY, Math.sin(a) * rBelt]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.022 * S, 28, 8, { closed: true, profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0] });
  const beltMesh = markNamedPart(makeMesh('gnome_belt', beltGeo, matLeather));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.028 * S], [0.036 * S, 0.028 * S], [0.036 * S, -0.028 * S], [-0.036 * S, -0.028 * S]],
    0.018 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.007 * S,
      holes: [[[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.018 * S, -0.012 * S], [-0.018 * S, -0.012 * S]]]
    }
  ));
  const beltBuckle = markNamedPart(makeMesh('gnome_belt_buckle', buckleGeo, matBrass));
  beltBuckle.position.set(0, L.beltY, rBelt + 0.006 * S);
  animGroup.add(beltBuckle);
  buckleGeo.dispose();

  const buttonGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bi, by] of [[1, L.beltY - 0.048 * S], [2, L.beltY - 0.082 * S]]) {
    const btn = makeMesh(`gnome_coat_button_${bi}`, buttonGeo, matBrass);
    btn.position.set(0, by, L.rBelly * 1.06);
    animGroup.add(btn);
  }
  buttonGeo.dispose();

  const backPouchGeo = makeRoundedBox(0.082 * S, 0.072 * S, 0.046 * S, 0.014 * S, 2, 2.3);
  const backPouch = markNamedPart(makeMesh('gnome_back_pouch', backPouchGeo, matLeather));
  backPouch.position.set(0.045 * S, L.beltY - 0.022 * S, -(rBelt + 0.012 * S));
  backPouch.rotation.y = -0.32;
  animGroup.add(backPouch);
  backPouchGeo.dispose();

  const pouchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const pouchClasp = makeMesh('gnome_back_pouch_clasp', pouchClaspGeo, matBrass);
  pouchClasp.position.set(0.052 * S, L.beltY - 0.018 * S, -(rBelt + 0.036 * S));
  pouchClasp.rotation.y = -0.32;
  animGroup.add(pouchClasp);
  pouchClaspGeo.dispose();

  // 4. Vinyl Head, Bulbous Nose, Stylized Eyes, Brows, Ears & Multi-Lock Beard
  const headGeo = makeVinylHead(L.headH, 18);
  const headMesh = markNamedPart(makeMesh('gnome_head', headGeo, matSkin));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const noseGeo = makeSmoothBlob(0.033 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.08, seed: 3 });
  const noseMesh = markNamedPart(makeMesh('gnome_nose', noseGeo, matBlush));
  noseMesh.position.set(0, L.headCenterY - 0.004 * S, L.rHead * 1.08);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const cheekGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  const earGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.72, scaleY: 1.15, scaleZ: 0.85, seed: 5 });
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const eye = buildStylizedEye(`gnome_eye_${side}`, {
      radius: 0.019 * S,
      irisColor: pal.eyeIris,
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: true,
      skinMat: matSkin
    });
    eye.group.position.set(sgn * 0.036 * S, L.headCenterY + 0.016 * S, L.rHead * 0.90);
    eye.group.rotation.y = sgn * 0.24;
    animGroup.add(eye.group);

    const browGeo = makeTaperedTube([
      [sgn * 0.016 * S, L.headCenterY + 0.038 * S, L.rHead * 0.96],
      [sgn * 0.038 * S, L.headCenterY + 0.045 * S, L.rHead * 0.94],
      [sgn * 0.060 * S, L.headCenterY + 0.036 * S, L.rHead * 0.84]
    ], [0.010 * S, 0.013 * S, 0.008 * S], 10, 8, { capEnds: true });
    const brow = makeMesh(`gnome_brow_${side}`, browGeo, matBeard);
    animGroup.add(brow);
    browGeo.dispose();

    const cheek = makeMesh(`gnome_cheek_${side}`, cheekGeo, matBlush);
    cheek.position.set(sgn * 0.052 * S, L.headCenterY - 0.008 * S, L.rHead * 0.85);
    cheek.scale.set(1.15, 0.75, 0.55);
    animGroup.add(cheek);

    const ear = makeMesh(`gnome_ear_${side}`, earGeo, matSkin);
    ear.position.set(sgn * (L.rHead * 0.98), L.headCenterY + 0.005 * S, -0.006 * S);
    animGroup.add(ear);
  }
  cheekGeo.dispose(); earGeo.dispose();

  const beardCoreGeo = makeTaperedTube([
    [0, L.headCenterY - 0.014 * S, L.rHead * 0.72],
    [0, L.headCenterY - 0.068 * S, L.rBelly * 0.92],
    [0, L.headCenterY - 0.132 * S, L.rBelly * 1.12],
    [0, L.beltY + 0.018 * S, L.rBelly * 1.16],
    [0, L.beltY - 0.025 * S, L.rBelly * 1.09]
  ], [0.068 * S, 0.095 * S, 0.088 * S, 0.056 * S, 0.014 * S], 16, 12, {
    profile: 'round', aspect: 0.68, normalHint: [0, 0, 1], capEnds: true
  });
  const beardCore = markNamedPart(makeMesh('gnome_beard_core', beardCoreGeo, matBeard));
  animGroup.add(beardCore);
  beardCoreGeo.dispose();

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const stacheGeo = makeTaperedTube([
      [sgn * 0.008 * S, L.headCenterY - 0.022 * S, L.rHead * 1.06],
      [sgn * 0.044 * S, L.headCenterY - 0.026 * S, L.rHead * 1.04],
      [sgn * 0.076 * S, L.headCenterY - 0.036 * S, L.rHead * 0.92],
      [sgn * 0.092 * S, L.headCenterY - 0.024 * S, L.rHead * 0.80]
    ], [0.017 * S, 0.021 * S, 0.016 * S, 0.007 * S], 12, 8, { capEnds: true });
    const stache = makeMesh(`gnome_mustache_${side}`, stacheGeo, matBeard);
    animGroup.add(stache);
    stacheGeo.dispose();

    const sideLockGeo = makeTaperedTube([
      [sgn * 0.064 * S, L.headCenterY - 0.018 * S, L.rHead * 0.65],
      [sgn * 0.078 * S, L.headCenterY - 0.080 * S, L.rBelly * 0.78],
      [sgn * 0.058 * S, L.beltY + 0.030 * S, L.rBelly * 0.96],
      [sgn * 0.032 * S, L.beltY - 0.005 * S, L.rBelly * 1.02]
    ], [0.026 * S, 0.034 * S, 0.024 * S, 0.008 * S], 12, 8, { capEnds: true });
    const sideLock = makeMesh(`gnome_beard_lock_${side}`, sideLockGeo, matBeard);
    animGroup.add(sideLock);
    sideLockGeo.dispose();

    const backHairGeo = makeTaperedTube([
      [sgn * 0.042 * S, L.hatBaseY + 0.006 * S, -L.rHead * 0.82],
      [sgn * 0.056 * S, L.headCenterY - 0.035 * S, -L.rHead * 0.96],
      [sgn * 0.048 * S, L.tunicTopY - 0.018 * S, -L.rShoulder * 1.05]
    ], [0.026 * S, 0.028 * S, 0.012 * S], 10, 8, { capEnds: true });
    const backHair = makeMesh(`gnome_back_hair_${side}`, backHairGeo, matBeard);
    animGroup.add(backHair);
    backHairGeo.dispose();
  }

  const backHairCenterGeo = makeTaperedTube([
    [0, L.hatBaseY + 0.008 * S, -L.rHead * 0.88],
    [0, L.headCenterY - 0.042 * S, -L.rHead * 1.02],
    [0, L.tunicTopY - 0.024 * S, -L.rShoulder * 1.10]
  ], [0.034 * S, 0.032 * S, 0.014 * S], 10, 8, { capEnds: true });
  const backHairCenter = makeMesh('gnome_back_hair_center', backHairCenterGeo, matBeard);
  animGroup.add(backHairCenter);
  backHairCenterGeo.dispose();

  // 5. Tall Pointed Slouching Gnome Hat (Hero Asymmetry) + Rolled Brim + Back Patch
  const hatPts = [
    [0, L.hatBaseY - 0.012 * S, -0.004 * S],
    [0.010 * S, L.hatBaseY + L.hatH * 0.28, -0.016 * S],
    [0.036 * S, L.hatBaseY + L.hatH * 0.58, -0.040 * S],
    [0.074 * S, L.hatBaseY + L.hatH * 0.84, -0.074 * S],
    [0.106 * S, L.hatBaseY + L.hatH * 0.96, -0.102 * S]
  ];
  const hatRadii = [L.rHatBase, L.rHatBase * 0.84, L.rHatBase * 0.56, L.rHatBase * 0.24, 0.011 * S];
  const hatGeo = makeTaperedTube(hatPts, hatRadii, 20, 16, { capEnds: true });
  const hatMesh = markNamedPart(makeMesh('gnome_pointed_hat', hatGeo, matHat));
  animGroup.add(hatMesh);
  hatGeo.dispose();

  const brimPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const yWave = Math.sin(a) * 0.006 * S;
    brimPts.push([Math.cos(a) * L.rHatBase * 0.98, L.hatBaseY + yWave, Math.sin(a) * L.rHatBase * 0.98 - 0.004 * S]);
  }
  const brimGeo = makeTaperedTube(brimPts, 0.022 * S, 24, 10, { closed: true, profile: 'round' });
  const brimMesh = markNamedPart(makeMesh('gnome_hat_brim', brimGeo, matHat));
  animGroup.add(brimMesh);
  brimGeo.dispose();

  const hatPatchGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const hatPatch = makeMesh('gnome_hat_patch', hatPatchGeo, matLeather);
  hatPatch.position.set(-0.046 * S, L.hatBaseY + L.hatH * 0.34, -L.rHatBase * 0.68);
  hatPatch.rotation.set(0.28, -0.62, -0.15);
  animGroup.add(hatPatch);
  hatPatchGeo.dispose();

  // 6. Left Arm (Hand on Hip) & Right Arm (Lantern Carrier or Garden Trowel)
  const armLGeo = makeTaperedTube([
    [L.rShoulder * 0.84, L.tunicTopY - 0.038 * S, 0.006 * S],
    [L.rBelly * 1.18, L.tunicTopY - 0.095 * S, 0.018 * S],
    [L.rBelly * 1.06, L.beltY + 0.008 * S, 0.045 * S]
  ], [0.038 * S, 0.036 * S, 0.033 * S], 14, 10, { capEnds: true });
  const armL = markNamedPart(makeMesh('gnome_arm_l', armLGeo, matTunic));
  animGroup.add(armL);
  armLGeo.dispose();

  const cuffGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const cuffL = makeMesh('gnome_cuff_l', cuffGeo, matBeard);
  cuffL.position.set(L.rBelly * 1.05, L.beltY + 0.010 * S, 0.048 * S);
  cuffL.rotation.set(0.45, 0, 0.55);
  animGroup.add(cuffL);

  const mittenGeo = makeSmoothBlob(0.031 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.12, seed: 8 });
  const mittenL = markNamedPart(makeMesh('gnome_mitten_l', mittenGeo, matLeather));
  mittenL.position.set(L.rBelly * 0.96, L.beltY + 0.004 * S, 0.062 * S);
  animGroup.add(mittenL);

  if (hasLantern) {
    const handPosR = [L.lanternX + 0.010 * S, L.lanternY + L.lanternH * 0.96, L.lanternZ - 0.005 * S];
    const armRGeo = makeTaperedTube([
      [-L.rShoulder * 0.84, L.tunicTopY - 0.038 * S, 0.008 * S],
      [-L.rBelly * 1.24, L.tunicTopY - 0.082 * S, 0.068 * S],
      handPosR
    ], [0.038 * S, 0.036 * S, 0.033 * S], 14, 10, { capEnds: true });
    const armR = markNamedPart(makeMesh('gnome_arm_r', armRGeo, matTunic));
    animGroup.add(armR);
    armRGeo.dispose();

    const cuffR = makeMesh('gnome_cuff_r', cuffGeo, matBeard);
    cuffR.position.set(handPosR[0] + 0.010 * S, handPosR[1] + 0.004 * S, handPosR[2] - 0.016 * S);
    cuffR.rotation.set(Math.PI * 0.45, 0, -0.35);
    animGroup.add(cuffR);

    const mittenR = markNamedPart(makeMesh('gnome_mitten_r', mittenGeo, matLeather));
    mittenR.position.set(handPosR[0], handPosR[1], handPosR[2] + 0.008 * S);
    animGroup.add(mittenR);

    // Brass Hanging Garden Lantern
    const bailRing = makeMesh('gnome_lantern_bail', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14), matBrass);
    bailRing.position.set(L.lanternX, L.lanternY + L.lanternH * 0.78, L.lanternZ);
    bailRing.rotation.y = Math.PI * 0.25;
    animGroup.add(bailRing);

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.14, 0],
      [L.rLantern * 1.06, 0.012 * S],
      [L.rLantern * 0.62, 0.034 * S],
      [0.012 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 6));
    const lanternCap = markNamedPart(makeMesh('gnome_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(L.lanternX, L.lanternY + L.lanternH * 0.36, L.lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.85, 0],
      [L.rLantern * 1.12, 0.018 * S],
      [L.rLantern * 1.04, 0.026 * S],
      [0, 0.026 * S]
    ], 6));
    const lanternBase = markNamedPart(makeMesh('gnome_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, L.lanternY - L.lanternH * 0.50, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = L.lanternX + Math.cos(ang) * L.rLantern * 0.92;
      const cz = L.lanternZ + Math.sin(ang) * L.rLantern * 0.92;
      makeStrutBetween(
        `gnome_lantern_strut_${ci + 1}`,
        [cx, L.lanternY - L.lanternH * 0.34, cz],
        [cx, L.lanternY + L.lanternH * 0.38, cz],
        0.0045 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.76, 0],
      [L.rLantern * 0.80, L.lanternH * 0.66],
      [0, L.lanternH * 0.66]
    ], 6);
    const lanternGlass = markNamedPart(makeMesh('gnome_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(L.lanternX, L.lanternY - L.lanternH * 0.28, L.lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lanternX, L.lanternY - L.lanternH * 0.02, L.lanternZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    const flameGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.016 * S, -0.012 * S],
      [0.018 * S, 0.006 * S],
      [0.008 * S, 0.024 * S],
      [0, 0.032 * S]
    ], 10);
    const flameMesh = makeMesh('gnome_lantern_flame', flameGeo, matFlame, false);
    corePivot.add(flameMesh);
    flameGeo.dispose();

    addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  } else {
    const handPosR = [-L.rBelly * 0.92, L.beltY + 0.025 * S, 0.098 * S];
    const armRGeo = makeTaperedTube([
      [-L.rShoulder * 0.84, L.tunicTopY - 0.038 * S, 0.008 * S],
      [-L.rBelly * 1.18, L.tunicTopY - 0.088 * S, 0.042 * S],
      handPosR
    ], [0.038 * S, 0.036 * S, 0.033 * S], 14, 10, { capEnds: true });
    const armR = markNamedPart(makeMesh('gnome_arm_r', armRGeo, matTunic));
    animGroup.add(armR);
    armRGeo.dispose();

    const cuffR = makeMesh('gnome_cuff_r', cuffGeo, matBeard);
    cuffR.position.set(handPosR[0] - 0.010 * S, handPosR[1] + 0.006 * S, handPosR[2] - 0.014 * S);
    cuffR.rotation.set(0.55, 0, -0.45);
    animGroup.add(cuffR);

    const mittenR = markNamedPart(makeMesh('gnome_mitten_r', mittenGeo, matLeather));
    mittenR.position.set(handPosR[0], handPosR[1], handPosR[2] + 0.006 * S);
    animGroup.add(mittenR);

    // Sculpted Garden Trowel held in right mitten
    const trowelGrp = makeGroup('gnome_garden_trowel');
    trowelGrp.position.set(handPosR[0], handPosR[1], handPosR[2] + 0.014 * S);
    trowelGrp.rotation.set(0.28, 0.15, 0.42);
    const handleGeo = makeLatheProfile([
      [0, -0.055 * S], [0.011 * S, -0.050 * S], [0.014 * S, 0], [0.012 * S, 0.048 * S], [0, 0.052 * S]
    ], 10);
    const trowelHandle = makeMesh('gnome_trowel_handle', handleGeo, matLeather);
    trowelGrp.add(trowelHandle);
    handleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, 0.045 * S], [0.022 * S, 0.045 * S], [0.028 * S, 0.105 * S], [0, 0.145 * S], [-0.028 * S, 0.105 * S]],
      0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S }
    ));
    const trowelBlade = markNamedPart(makeMesh('gnome_trowel_blade', bladeGeo, matSteel));
    trowelGrp.add(trowelBlade);
    bladeGeo.dispose();
    animGroup.add(trowelGrp);
  }
  cuffGeo.dispose(); mittenGeo.dispose();

  // 7. Optional Spotted Garden Toadstool Cluster on Plinth
  if (hasGardenMushrooms) {
    const shroomSpecs = [
      { id: 1, x: 0.152 * S, z: 0.095 * S, h: 0.072 * S, rCap: 0.044 * S, tiltZ: -0.14, tiltX: 0.08 },
      { id: 2, x: 0.125 * S, z: 0.148 * S, h: 0.048 * S, rCap: 0.030 * S, tiltZ: 0.18, tiltX: 0.12 },
      { id: 3, x: -0.158 * S, z: -0.035 * S, h: 0.056 * S, rCap: 0.035 * S, tiltZ: 0.15, tiltX: -0.08 }
    ];
    const spotGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const sh of shroomSpecs) {
      const shGrp = makeGroup(`gnome_toadstool_${sh.id}`);
      shGrp.position.set(sh.x, L.plinthH - 0.008 * S, sh.z);
      shGrp.rotation.set(sh.tiltX, sh.id * 1.1, sh.tiltZ);

      const stemGeo = makeLatheProfile([
        [0, 0], [sh.rCap * 0.36, 0], [sh.rCap * 0.28, sh.h * 0.60], [sh.rCap * 0.32, sh.h], [0, sh.h]
      ], 10);
      const stem = makeMesh(`gnome_toadstool_stem_${sh.id}`, stemGeo, matBeard);
      shGrp.add(stem);
      stemGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0],
        [sh.rCap, 0],
        [sh.rCap * 0.96, sh.rCap * 0.28],
        [sh.rCap * 0.65, sh.rCap * 0.62],
        [0, sh.rCap * 0.72]
      ], 14);
      const cap = markNamedPart(makeMesh(`gnome_toadstool_cap_${sh.id}`, capGeo, matShroomCap));
      cap.position.set(0, sh.h - 0.006 * S, 0);
      shGrp.add(cap);
      capGeo.dispose();

      for (let si = 0; si < 4; si++) {
        const a = (si / 4) * Math.PI * 2 + sh.id * 0.5;
        const spot = makeMesh(`gnome_toadstool_spot_${sh.id}_${si + 1}`, spotGeo, matBeard);
        spot.position.set(
          Math.cos(a) * sh.rCap * 0.66,
          sh.h + sh.rCap * 0.38,
          Math.sin(a) * sh.rCap * 0.66
        );
        spot.scale.set(1.0, 0.55, 1.0);
        shGrp.add(spot);
      }
      animGroup.add(shGrp);
    }
    spotGeo.dispose();
  }

  // 8. Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.rPlinthBase * 0.95], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0.106 * S, L.hatBaseY + L.hatH * 0.96, -0.102 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_gnome_statue',
    type: 'capsule',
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