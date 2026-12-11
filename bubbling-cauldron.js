// Asset: bubbling_cauldron | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bubbling_cauldron',
  name: 'Bubbling Alchemy Cauldron',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'emissive_light_source', 'customizable_colorway'],
  sceneTags: ['alchemy', 'cauldron', 'potion', 'magic', 'crafting', 'fantasy', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the bubbling brew surface for floating ingredients or potion VFX',
    top_stack: 'Above the cauldron rim for rising steam plumes or floating arcane runes',
    slot_1: 'Beside the hearth base for placing reagent bottles or ingredient pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'witch_emerald',
      options: ['witch_emerald', 'arcane_violet', 'crimson_alchemist', 'gilded_elixir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasHearthFire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLadle: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: "Witch's Brew Cauldron",
      values: { colorway: 'witch_emerald', accentColor: '', cauldronWidth: 0.96, hasHearthFire: true, hasLadle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Iron Pot',
      values: { colorway: 'crimson_alchemist', accentColor: '', cauldronWidth: 0.72, hasHearthFire: false, hasLadle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Master Vat',
      values: { colorway: 'gilded_elixir', accentColor: '', cauldronWidth: 1.24, hasHearthFire: true, hasLadle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Brew',
      values: { colorway: 'arcane_violet', accentColor: '#00E5FF', cauldronWidth: 1.00, hasHearthFire: true, hasLadle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hearthless Alchemy Kettle',
      values: { colorway: 'arcane_violet', accentColor: '#FF9E2C', cauldronWidth: 0.88, hasHearthFire: false, hasLadle: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'apothecary_mortar_pestle',
    'glowing_crystal_flask',
    'herb_drying_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['witch_emerald', 'arcane_violet', 'crimson_alchemist', 'gilded_elixir'], 'witch_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronWidth = clamp(options.cauldronWidth, 0.72, 1.24, 0.96);
  const hasHearthFire = options.hasHearthFire !== undefined ? Boolean(options.hasHearthFire) : true;
  const hasLadle = options.hasLadle !== undefined ? Boolean(options.hasLadle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronWidth, hasHearthFire, hasLadle, nightMode, scale: scaleVal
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
    witch_emerald:     { iron: '#343B44', brass: '#D4A24C', wood: '#8C5B34', stone: '#757E8A', brew: '#3BE362', bubble: '#9CFFAE', ember: '#FF9E2C' },
    arcane_violet:     { iron: '#303444', brass: '#C7A05C', wood: '#6E4A36', stone: '#686D7C', brew: '#B24DFF', bubble: '#DFB3FF', ember: '#FF7A3D' },
    crimson_alchemist: { iron: '#3B363A', brass: '#DC9F46', wood: '#7D4B28', stone: '#7D7672', brew: '#FF3B64', bubble: '#FFA3B8', ember: '#FF9E2C' },
    gilded_elixir:     { iron: '#3A4048', brass: '#E8BC52', wood: '#9C6B3F', stone: '#868C94', brew: '#FFB732', bubble: '#FFE49E', ember: '#FF8424' }
  };
  const pal = PALETTES[colorway] || PALETTES.witch_emerald;
  const brewHex = resolveHex(accentColor, pal.brew);
  const bubbleHex = resolveHex(accentColor, pal.bubble);

  const S = scaleVal;
  const rBelly = (cauldronWidth * 0.45) * S;
  const rNeck = rBelly * 0.76;
  const rRim = rBelly * 0.87;
  const potH = (0.58 + (cauldronWidth - 0.96) * 0.14) * S;
  const potBottomY = 0.15 * S;
  const brewY = potBottomY + potH * 0.83;
  const rHearth = rBelly * 1.16;
  const L = strictLayout({
    S, rBelly, rNeck, rRim, potH, potBottomY, brewY, rHearth,
    hasHearthFire, hasLadle
  });

  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cauldron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#464B52', roughness: 0.91, metalness: 0.02
  });
  const matBrew = makeMat('mat_potion_brew', 'emissive_core', {
    color: brewHex, roughness: 0.14, metalness: 0.08,
    emissive: brewHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.38,
    nightEmissive: brewHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_potion_bubble', 'glass_clear', {
    color: bubbleHex, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.72, depthWrite: false,
    emissive: brewHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.22,
    nightEmissive: brewHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.42, metalness: 0.02,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.55,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.55,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45
  });

  const matRuneDecal = makeCanvasDecal('mat_cauldron_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#262B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8BC52';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9CFFAE';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.62, 0.35, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.56);
    ctx2d.lineTo(cx + r * 0.16, cy - r * 0.14);
    ctx2d.lineTo(cx + r * 0.54, cy);
    ctx2d.lineTo(cx + r * 0.16, cy + r * 0.14);
    ctx2d.lineTo(cx, cy + r * 0.56);
    ctx2d.lineTo(cx - r * 0.16, cy + r * 0.14);
    ctx2d.lineTo(cx - r * 0.54, cy);
    ctx2d.lineTo(cx - r * 0.16, cy - r * 0.14);
    ctx2d.closePath();
    ctx2d.fillStyle = '#F6F0D8';
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.28, metalness: 0.22,
    emissive: brewHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: brewHex, dayEmissiveIntensity: 0.18,
    nightEmissive: brewHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.witch_emerald;
    const bHex = rHex(applied.accentColor, p.brew);
    const bubHex = rHex(applied.accentColor, p.bubble);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_brass) matByName.mat_cauldron_brass.color.set(p.brass);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_potion_brew) {
      matByName.mat_potion_brew.color.set(bHex);
      setDayEmissive(matByName.mat_potion_brew, bHex, 0.38);
      setNightEmissive(matByName.mat_potion_brew, bHex, 1.25);
    }
    if (matByName.mat_potion_bubble) {
      matByName.mat_potion_bubble.color.set(bubHex);
      setDayEmissive(matByName.mat_potion_bubble, bHex, 0.22);
      setNightEmissive(matByName.mat_potion_bubble, bHex, 0.85);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_hearth_ember, p.ember, 0.55);
      setNightEmissive(matByName.mat_hearth_ember, p.ember, 1.45);
    }
    if (matByName.mat_cauldron_rune_decal) {
      setDayEmissive(matByName.mat_cauldron_rune_decal, bHex, 0.18);
      setNightEmissive(matByName.mat_cauldron_rune_decal, bHex, 0.95);
    }
  });

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.44, 0.016 * S],
    [L.rBelly * 0.78, L.potH * 0.14],
    [L.rBelly * 0.97, L.potH * 0.34],
    [L.rBelly, L.potH * 0.50],
    [L.rBelly * 0.92, L.potH * 0.68],
    [L.rNeck, L.potH * 0.84],
    [L.rRim * 0.98, L.potH * 0.91],
    [L.rRim, L.potH * 0.96],
    [L.rRim * 0.94, L.potH],
    [L.rNeck * 0.93, L.potH * 0.97],
    [L.rNeck * 0.88, L.potH * 0.83],
    [L.rBelly * 0.78, L.potH * 0.66],
    [0, L.potH * 0.64]
  ], 28);
  const potMesh = markNamedPart(makeMesh('cauldron_pot', potGeo, matIron));
  potMesh.position.set(0, L.potBottomY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.985, -0.032 * S],
    [L.rBelly + 0.018 * S, -0.026 * S],
    [L.rBelly + 0.022 * S, 0],
    [L.rBelly + 0.018 * S, 0.026 * S],
    [L.rBelly * 0.985, 0.032 * S]
  ], 28));
  const bandMesh = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matIron));
  bandMesh.position.set(0, L.potBottomY + L.potH * 0.50, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const rivet = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      Math.sin(a) * (L.rBelly + 0.018 * S),
      L.potBottomY + L.potH * 0.50,
      Math.cos(a) * (L.rBelly + 0.018 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.072 * S, 0.016 * S],
    [0.054 * S, 0.040 * S],
    [0, 0.044 * S]
  ], 12));
  const legAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const rTop = L.rBelly * 0.68;
    const rMid = L.rBelly * 0.84;
    const rBot = L.rBelly * 0.78;
    const legGeo = makeTaperedTube([
      [sx * rTop, L.potBottomY + L.potH * 0.24, sz * rTop],
      [sx * rMid, L.potBottomY * 0.78, sz * rMid],
      [sx * rBot, 0.024 * S, sz * rBot]
    ], [0.056 * S, 0.042 * S, 0.036 * S], 10, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const pad = makeMesh(`cauldron_foot_pad_${i + 1}`, footPadGeo, matIron);
    pad.position.set(sx * rBot, 0, sz * rBot);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.076 * S, 0.072 * S, 0.014 * S, 2, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.078 * S, 0.015 * S, 8, 18);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`cauldron_lug_${tag}`, lugGeo, matIron));
    lug.position.set(sx * (L.rBelly * 0.91), L.potBottomY + L.potH * 0.68, 0);
    lug.rotation.z = -sx * 0.24;
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_handle_${tag}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.28;
    ring.position.set(sx * (L.rBelly * 0.96 + 0.030 * S), L.potBottomY + L.potH * 0.62, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.175 * S, 0.038 * S, 0.032 * S, 2, 2.3));
  const crestPlate = markNamedPart(makeMesh('cauldron_front_crest', crestPlateGeo, matBrass));
  crestPlate.position.set(0, L.potBottomY + L.potH * 0.50, L.rBelly + 0.012 * S);
  animGroup.add(crestPlate);
  crestPlateGeo.dispose();

  mountSurfaceDecal('cauldron_rune_sigil', crestPlate, matRuneDecal, [0.138 * S, 0.138 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.brewY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
  }));

  const rBrew = L.rNeck * 0.90;
  const brewGeo = makeLatheProfile([
    [0, -0.04 * S],
    [rBrew, -0.04 * S],
    [rBrew, 0],
    [rBrew * 0.72, 0.014 * S],
    [rBrew * 0.38, 0.006 * S],
    [0, 0.022 * S]
  ], 24);
  const brewMesh = markNamedPart(makeMesh('potion_brew_surface', brewGeo, matBrew, false));
  corePivot.add(brewMesh);
  brewGeo.dispose();

  const foamRingGeo = new THREE.TorusGeometry(rBrew * 0.76, 0.016 * S, 8, 22);
  const foamRing = makeMesh('potion_swirl_ring', foamRingGeo, matBubble, false);
  foamRing.rotation.x = Math.PI * 0.5;
  foamRing.position.set(0, 0.012 * S, 0);
  corePivot.add(foamRing);
  foamRingGeo.dispose();

  const bubbleSpecs = [
    [-0.14, 0.020, 0.09, 0.052, false],
    [0.11, 0.024, 0.13, 0.044, false],
    [0.02, 0.028, -0.11, 0.060, false],
    [-0.18, 0.016, -0.07, 0.036, false],
    [0.19, 0.018, -0.04, 0.038, false],
    [-0.04, 0.022, 0.18, 0.034, false],
    [0.08, 0.018, 0.01, 0.030, false],
    [-0.09, 0.018, -0.15, 0.028, false],
    [0.06, 0.115, 0.06, 0.036, true],
    [-0.08, 0.175, -0.03, 0.026, true],
    [0.01, 0.235, 0.02, 0.020, true]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, by, bz, rBub, isFloat] = bubbleSpecs[i];
    const bGeo = new THREE.SphereGeometry(rBub * S, 12, 10);
    const bMesh = makeMesh(`potion_bubble_${i + 1}`, bGeo, matBubble, false);
    bMesh.position.set(bx * (cauldronWidth / 0.96) * S, by * S, bz * (cauldronWidth / 0.96) * S);
    if (isFloat) bMesh.userData.allowFloat = true;
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  if (L.hasLadle) {
    const ladlePivot = markNamedPart(mountPivotAtLocal('ladle_pivot', animGroup, [L.rNeck * 0.42, L.brewY + 0.04 * S, -L.rNeck * 0.34], {
      role: 'stir_ladle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const ladleOffset = makeOffsetGroup(ladlePivot, 'ladle_rest_offset', { rot: [-0.24, 0.35, -0.42] });

    const shaftGeo = makeTaperedTube([
      [0, -0.16 * S, 0],
      [0.010 * S, 0.08 * S, 0.008 * S],
      [-0.006 * S, 0.30 * S, -0.006 * S],
      [0, 0.44 * S, 0]
    ], [0.020 * S, 0.024 * S, 0.028 * S, 0.018 * S], 12, 10, { capEnds: true });
    const shaftMesh = markNamedPart(makeMesh('ladle_handle', shaftGeo, matWood));
    ladleOffset.add(shaftMesh);
    shaftGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.058 * S, -0.045 * S],
      [0.072 * S, 0.012 * S],
      [0.062 * S, 0.018 * S],
      [0.048 * S, -0.028 * S],
      [0, -0.036 * S]
    ], 14);
    const cupMesh = makeMesh('ladle_scoop', cupGeo, matWood);
    cupMesh.position.set(0, -0.16 * S, 0);
    ladleOffset.add(cupMesh);
    cupGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.030 * S, 0.028 * S, 0.032 * S, 10);
    const ferrule = makeMesh('ladle_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(-0.003 * S, 0.35 * S, -0.003 * S);
    ladleOffset.add(ferrule);
    ferruleGeo.dispose();

    const pommelGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const pommel = makeMesh('ladle_pommel', pommelGeo, matBrass);
    pommel.position.set(0, 0.45 * S, 0);
    ladleOffset.add(pommel);
    pommelGeo.dispose();

    const drip1Geo = makeTaperedTube([
      [-L.rRim * 0.40, L.potBottomY + L.potH * 0.96, L.rRim * 0.84],
      [-L.rBelly * 0.44, L.potBottomY + L.potH * 0.80, L.rBelly * 0.86],
      [-L.rBelly * 0.46, L.potBottomY + L.potH * 0.63, L.rBelly * 0.89]
    ], [0.024 * S, 0.016 * S, 0.012 * S], 10, 8, { capEnds: true });
    animGroup.add(makeMesh('potion_drip_main', drip1Geo, matBrew, false));
    drip1Geo.dispose();

    const drip2Geo = makeTaperedTube([
      [-L.rRim * 0.28, L.potBottomY + L.potH * 0.96, L.rRim * 0.90],
      [-L.rBelly * 0.30, L.potBottomY + L.potH * 0.84, L.rBelly * 0.92]
    ], [0.018 * S, 0.011 * S], 8, 8, { capEnds: true });
    animGroup.add(makeMesh('potion_drip_side', drip2Geo, matBrew, false));
    drip2Geo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const charm = markNamedPart(makeMesh('cauldron_hanging_charm', charmGeo, matBrass));
    charm.scale.set(0.75, 1.35, 0.45);
    charm.position.set(L.rBelly * 0.99 + 0.032 * S, L.potBottomY + L.potH * 0.49, 0.012 * S);
    charm.rotation.set(0.08, 0.35, 0.12);
    animGroup.add(charm);
    charmGeo.dispose();
  }

  if (L.hasHearthFire) {
    const ashGeo = makeLatheProfile([
      [0, 0],
      [L.rHearth * 0.98, 0],
      [L.rHearth * 0.88, 0.028 * S],
      [L.rHearth * 0.46, 0.048 * S],
      [0, 0.056 * S]
    ], 20);
    const ashMound = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
    animGroup.add(ashMound);
    ashGeo.dispose();

    const stoneCount = 10;
    for (let i = 0; i < stoneCount; i++) {
      const a = (i / stoneCount) * Math.PI * 2 + 0.18;
      const rSt = (0.082 + (rand() - 0.5) * 0.022) * S;
      const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSt, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 21 + i
      })));
      const stMesh = makeMesh(`hearth_stone_${i + 1}`, stGeo, matStone);
      const dist = L.rHearth + (rand() - 0.5) * 0.025 * S;
      stMesh.position.set(Math.sin(a) * dist, rSt * 0.44, Math.cos(a) * dist);
      stMesh.rotation.set((rand() - 0.5) * 0.14, a + rand() * 0.6, (rand() - 0.5) * 0.14);
      animGroup.add(stMesh);
      stGeo.dispose();
    }

    const logGeo = makeLatheProfile([
      [0, -0.24 * S],
      [0.036 * S, -0.23 * S],
      [0.044 * S, -0.06 * S],
      [0.042 * S, 0.12 * S],
      [0.034 * S, 0.23 * S],
      [0, 0.24 * S]
    ], 10);
    const logAngles = [0.25, 1.38, 2.42, 3.65];
    for (let i = 0; i < logAngles.length; i++) {
      const a = logAngles[i];
      const log = makeMesh(`hearth_log_${i + 1}`, logGeo, matWood);
      log.position.set(Math.sin(a) * 0.10 * S, 0.056 * S + (i % 2) * 0.018 * S, Math.cos(a) * 0.10 * S);
      log.rotation.set(Math.PI * 0.5 - 0.18, a + 0.4, 0.14 * (i % 2 === 0 ? 1 : -1));
      animGroup.add(log);
    }
    logGeo.dispose();

    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const coalCoords = [
      [0, 0.058, 0.04],
      [-0.08, 0.052, 0.07],
      [0.09, 0.054, 0.05],
      [-0.05, 0.054, -0.08],
      [0.06, 0.052, -0.06]
    ];
    for (let i = 0; i < coalCoords.length; i++) {
      const [cx, cy, cz] = coalCoords[i];
      const coal = makeMesh(`hearth_ember_${i + 1}`, coalGeo, matEmber, false);
      coal.position.set(cx * S, cy * S, cz * S);
      coal.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    const flameSpecs = [
      [0.0, 0.055, 0.06, 0.12, 0.036],
      [-0.08, 0.055, 0.04, 0.10, 0.028],
      [0.08, 0.055, 0.02, 0.105, 0.030],
      [0.01, 0.055, -0.06, 0.095, 0.028]
    ];
    for (let i = 0; i < flameSpecs.length; i++) {
      const [fx, fy, fz, fh, fr] = flameSpecs[i];
      const fGeo = makeTaperedTube([
        [fx * S, fy * S, fz * S],
        [(fx + 0.012 * (i % 2 === 0 ? 1 : -1)) * S, (fy + fh * 0.55) * S, (fz + 0.01) * S],
        [fx * S, (fy + fh) * S, fz * S]
      ], [fr * S, fr * 0.65 * S, 0.004 * S], 8, 8, { capEnds: true });
      animGroup.add(makeMesh(`hearth_flame_${i + 1}`, fGeo, matEmber, false));
      fGeo.dispose();
    }
  }

  addSocket('interior_socket', corePivot, [0, 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.potBottomY + L.potH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rHearth + 0.12 * S, 0, 0.16 * S], [0, 0, 0], {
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