// Asset: arena_cooking_pot | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron arena feast cauldron on a stone ember hearth with hinged domed lid, stew interior, and optional side prep rack.

export const meta = {
  id: 'arena_cooking_pot',
  name: 'Arena Cooking Pot',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['arena', 'cooking', 'pot', 'cauldron', 'campfire', 'hearth', 'crafting', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cauldron broth cavity for stew ingredients, ladles, or steam VFX',
    top_stack: 'Top center of the hinged cauldron lid finial for small props or steam vents',
    slot_1: 'Side prep shelf or hearth rim slot for spice jars, bowls, or meat rations'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_iron',
      options: ['gladiator_iron', 'bronze_colosseum', 'obsidian_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasPrepTray: {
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
      step: 0.05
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
      label: 'Gladiator Feast Pot',
      values: { colorway: 'gladiator_iron', accentColor: '', potRadius: 0.44, hasPrepTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Campfire Ration Pot',
      values: { colorway: 'gladiator_iron', accentColor: '', potRadius: 0.34, hasPrepTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Colosseum Banquet Cauldron',
      values: { colorway: 'bronze_colosseum', accentColor: '', potRadius: 0.54, hasPrepTray: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember Pit Night Cauldron',
      values: { colorway: 'obsidian_ember', accentColor: '#FF6B2B', potRadius: 0.46, hasPrepTray: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Kettle',
      values: { colorway: 'bronze_colosseum', accentColor: '#00E5FF', potRadius: 0.50, hasPrepTray: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_wooden_ladle',
    'gladiator_ration_crate',
    'iron_firepit_brazier',
    'hanging_meat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_iron', 'bronze_colosseum', 'obsidian_ember'], 'gladiator_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.34, 0.54, 0.44);
  const hasPrepTray = options.hasPrepTray !== undefined ? Boolean(options.hasPrepTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasPrepTray, openAmount, nightMode, scale: scaleVal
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
    gladiator_iron:   { iron: '#3A414A', brass: '#D4A24C', stone: '#767D87', wood: '#8E5B32', stew: '#C86428', ember: '#FF8C24', ceramic: '#C85A3A' },
    bronze_colosseum: { iron: '#4D3D30', brass: '#E2B456', stone: '#9B8F7E', wood: '#7D4E2B', stew: '#D47B2A', ember: '#FF9E2C', ceramic: '#3A7D6B' },
    obsidian_ember:   { iron: '#2A2E38', brass: '#9CA6B8', stone: '#4B515C', wood: '#5A3C26', stew: '#B84A24', ember: '#FF5A2B', ceramic: '#8B3A4A' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBelly = potRadius * S;
  const rRim = rBelly * 0.86;
  const rBot = rBelly * 0.58;
  const rHearth = rBelly * 1.24;
  const hearthH = 0.14 * S;
  const potBaseY = hearthH + 0.15 * S;
  const potH = 0.48 * S;
  const wallT = 0.032 * S;
  const lipW = 0.036 * S;
  const rimY = potBaseY + potH;
  const rLid = rRim + lipW * 0.82;
  const lidFlangeH = 0.028 * S;
  const lidArchH = 0.16 * S;
  const lidHingeY = rimY + 0.004 * S;
  const lidHingeZ = -(rRim + lipW * 0.85);
  const stewY = potBaseY + potH * 0.76;
  const rStew = rBelly * 0.82;
  const trayW = 0.34 * S;
  const trayD = 0.42 * S;
  const trayY = potBaseY + potH * 0.46;
  const trayX = -(rBelly + trayW * 0.5 + 0.055 * S);

  const L = strictLayout({
    S, rBelly, rRim, rBot, rHearth, hearthH, potBaseY, potH, wallT, lipW,
    rimY, rLid, lidFlangeH, lidArchH, lidHingeY, lidHingeZ,
    stewY, rStew, trayW, trayD, trayY, trayX
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#34363A', roughness: 0.92, metalness: 0.0
  });
  const matWood = makeMat('mat_prep_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matCharWood = makeMat('mat_char_wood', 'wood_natural', {
    color: '#3A281E', roughness: 0.84, metalness: 0.01, microKind: 'bark'
  });
  const matStew = makeMat('mat_stew_broth', 'primary_surface', {
    color: pal.stew, roughness: 0.15, metalness: 0.04,
    emissive: pal.stew, emissiveIntensity: nightMode ? 0.26 : 0.04,
    dayEmissive: pal.stew, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.stew, nightEmissiveIntensity: 0.26
  });
  const matMeat = makeMat('mat_stew_meat', 'organic_skin', {
    color: '#7A351E', roughness: 0.44, metalness: 0.02
  });
  const matBone = makeMat('mat_stew_bone', 'secondary_trim', {
    color: '#EDE2CE', roughness: 0.52, metalness: 0.02, microKind: 'horn_bone'
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#3B8C4A', roughness: 0.64, metalness: 0.01
  });
  const matCeramic = makeMat('mat_spice_jar', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.38, metalness: 0.06
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_prep_wood) matByName.mat_prep_wood.color.set(p.wood);
    if (matByName.mat_spice_jar) matByName.mat_spice_jar.color.set(p.ceramic);
    if (matByName.mat_stew_broth) {
      matByName.mat_stew_broth.color.set(p.stew);
      setDayEmissive(matByName.mat_stew_broth, p.stew, 0.04);
      setNightEmissive(matByName.mat_stew_broth, p.stew, 0.26);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.38);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
  });

  // 1. Stone Arena Hearth Plinth & Ember Pit
  const hearthPairs = [
    [0, 0],
    [L.rHearth, 0],
    [L.rHearth * 1.02, L.hearthH * 0.35],
    [L.rHearth * 0.96, L.hearthH],
    [L.rHearth * 0.72, L.hearthH],
    [L.rHearth * 0.66, L.hearthH * 0.42],
    [0, L.hearthH * 0.40]
  ];
  const hearthGeo = makeLatheProfile(hearthPairs, lodSeg(20, 12), null, 38);
  const hearthBase = markNamedPart(makeMesh('hearth_stone_base', hearthGeo, matStone));
  animGroup.add(hearthBase);
  hearthGeo.dispose();

  const stoneCount = 10;
  const stoneW = (2 * Math.PI * L.rHearth * 0.86) / stoneCount;
  const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(stoneW * 0.92, L.hearthH * 0.76, 0.14 * S, 0.022 * S, 1, 2.2)));
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + 0.12;
    const st = makeMesh(`hearth_coping_stone_${i + 1}`, stoneGeo, matStone);
    const rRing = L.rHearth * 0.86;
    st.position.set(Math.sin(ang) * rRing, L.hearthH * 0.82, Math.cos(ang) * rRing);
    st.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.05);
    animGroup.add(st);
  }
  stoneGeo.dispose();

  const ashMoundGeo = makeSmoothBlob(L.rHearth * 0.64, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const ashMound = makeMesh('hearth_ash_bed', ashMoundGeo, matAsh);
  ashMound.position.set(0, L.hearthH * 0.42, 0);
  animGroup.add(ashMound);
  ashMoundGeo.dispose();

  const emberMoundGeo = makeSmoothBlob(L.rHearth * 0.46, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 4.0, scaleX: 1.0, scaleY: 0.30, scaleZ: 1.0, seed: 23
  });
  const emberBed = markNamedPart(makeMesh('hearth_ember_core', emberMoundGeo, matEmber, false));
  emberBed.position.set(0, L.hearthH * 0.58, 0);
  animGroup.add(emberBed);
  emberMoundGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.38;
    const logLen = L.rHearth * 0.58;
    const logGeo = makeTaperedTube(
      [
        [Math.sin(ang) * logLen, L.hearthH * 0.52, Math.cos(ang) * logLen],
        [Math.sin(ang) * logLen * 0.38, L.hearthH * 0.82, Math.cos(ang) * logLen * 0.38],
        [-Math.sin(ang) * logLen * 0.14, L.hearthH * 0.98, -Math.cos(ang) * logLen * 0.14]
      ],
      [0.036 * S, 0.030 * S, 0.022 * S],
      8, 7
    );
    const logMesh = makeMesh(`hearth_firelog_${i + 1}`, logGeo, matCharWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // 2. Forged Iron Cauldron Legs (4 curved legs bridging hearth stone to cauldron belly)
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const rFoot = L.rHearth * 0.84;
    const rKnee = L.rBelly * 0.96;
    const rGrip = L.rBelly * 0.86;
    const legGeo = makeTaperedTube(
      [
        [sx * rFoot, L.hearthH * 0.78, sz * rFoot],
        [sx * rKnee, L.potBaseY + 0.04 * S, sz * rKnee],
        [sx * rGrip, L.potBaseY + L.potH * 0.36, sz * rGrip]
      ],
      [0.042 * S, 0.034 * S, 0.028 * S],
      10, 8, { profile: 'rect', aspect: 1.2 }
    );
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.085 * S, 0.012 * S, 1, 2.6));
    const footPad = makeMesh(`cauldron_leg_pad_${i + 1}`, footPadGeo, matBrass);
    footPad.position.set(sx * rFoot, L.hearthH * 0.94, sz * rFoot);
    footPad.rotation.y = a;
    animGroup.add(footPad);
    footPadGeo.dispose();
  }

  // 3. Watertight Hollow Cast-Iron Cauldron Belly
  const potPairs = [
    [0, 0],
    [L.rBot, 0],
    [L.rBelly * 0.86, L.potH * 0.18],
    [L.rBelly, L.potH * 0.46],
    [L.rBelly * 0.96, L.potH * 0.70],
    [L.rRim * 0.94, L.potH * 0.86],
    [L.rRim + L.lipW, L.potH * 0.94],
    [L.rRim + L.lipW * 0.65, L.potH],
    [L.rRim - L.wallT, L.potH],
    [L.rRim - L.wallT * 1.15, L.potH * 0.84],
    [L.rBelly - L.wallT, L.potH * 0.46],
    [L.rBot * 0.82, L.wallT * 1.35],
    [0, L.wallT * 1.25]
  ];
  const potGeo = makeLatheProfile(potPairs, lodSeg(26, 16), null, 45);
  const potMesh = markNamedPart(makeMesh('cauldron_body', potGeo, matIron));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  // Reinforced Brass Belly Band & 1.5x Domed Rivets
  const bandY = L.potBaseY + L.potH * 0.56;
  const bandPts = [];
  const bandSegs = 24;
  for (let i = 0; i < bandSegs; i++) {
    const a = (i / bandSegs) * Math.PI * 2;
    bandPts.push([Math.sin(a) * (L.rBelly * 0.995), bandY, Math.cos(a) * (L.rBelly * 0.995)]);
  }
  const bandGeo = makeTaperedTube(bandPts, 0.024 * S, 24, 6, { profile: 'strap', aspect: 2.2, closed: true });
  const bellyBand = markNamedPart(makeMesh('cauldron_brass_band', bandGeo, matBrass));
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(a) * (L.rBelly + 0.012 * S), bandY, Math.cos(a) * (L.rBelly + 0.012 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Twin Forged Side Ring Handles (+X and -X)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.064 * S, 0.012 * S, 1, 2.5));
  const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`cauldron_handle_lug_${tag}`, lugGeo, matBrass);
    lug.position.set(sx * (L.rBelly * 0.98), bandY + 0.025 * S, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`cauldron_handle_ring_${tag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.18;
    ring.position.set(sx * (L.rBelly + 0.036 * S), bandY - 0.018 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // Front Arena Crest Shield Plaque & Circular Canvas Decal (+Z)
  const plaqueR = 0.095 * S;
  const plaqueGeo = makeLatheProfile(
    [[0, 0], [plaqueR, 0], [plaqueR, 0.016 * S], [plaqueR * 0.88, 0.026 * S], [0, 0.028 * S]],
    16, null, 35
  );
  const plaqueMesh = markNamedPart(makeMesh('arena_crest_plaque', plaqueGeo, matBrass));
  plaqueMesh.rotation.x = Math.PI * 0.5;
  plaqueMesh.position.set(0, bandY, L.rBelly * 0.985);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2318';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B456';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.70);
    ctx2d.lineTo(w * 0.70, h * 0.30);
    ctx2d.moveTo(w * 0.70, h * 0.70);
    ctx2d.lineTo(w * 0.30, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.52, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('arena_crest_emblem', plaqueMesh, matCrestDecal, [plaqueR * 1.62, plaqueR * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Simmering Arena Stew Interior
  const stewGeo = makeLatheProfile(
    [[0, 0], [L.rStew, 0], [L.rStew * 0.96, 0.022 * S], [L.rStew * 0.5, 0.030 * S], [0, 0.032 * S]],
    lodSeg(22, 14)
  );
  const stewMesh = markNamedPart(makeMesh('cauldron_stew_broth', stewGeo, matStew));
  stewMesh.position.set(0, L.stewY - 0.018 * S, 0);
  animGroup.add(stewMesh);
  stewGeo.dispose();

  const shankGeo = makeLatheProfile(
    [[0, -0.07 * S], [0.048 * S, -0.04 * S], [0.062 * S, 0.01 * S], [0.038 * S, 0.06 * S], [0, 0.075 * S]],
    12
  );
  const shank = makeMesh('stew_meat_shank', shankGeo, matMeat);
  shank.position.set(-0.08 * S, L.stewY + 0.012 * S, 0.06 * S);
  shank.rotation.set(0.45, 0.35, -0.55);
  animGroup.add(shank);
  shankGeo.dispose();

  const boneGeo = makeTaperedTube([[0, 0, 0], [0.085 * S, 0.045 * S, 0.02 * S]], [0.014 * S, 0.018 * S], 6, 7);
  const shankBone = makeMesh('stew_shank_bone', boneGeo, matBone);
  shankBone.position.set(-0.05 * S, L.stewY + 0.018 * S, 0.06 * S);
  animGroup.add(shankBone);
  boneGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [[1, 0.11, 0.08, 1.0], [2, 0.04, -0.11, 0.78], [3, -0.13, -0.07, 0.88], [4, 0.15, -0.03, 0.65]]) {
    const bub = makeMesh(`stew_bubble_${bi}`, bubbleGeo, matStew, false);
    bub.position.set(bx * S, L.stewY + 0.010 * S, bz * S);
    bub.scale.set(bs, bs * 0.72, bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  const herbGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.3, scaleY: 0.25, scaleZ: 0.8, seed: 5 });
  for (const [hi, hx, hz] of [[1, 0.08, -0.06], [2, -0.02, 0.14]]) {
    const hb = makeMesh(`stew_herb_${hi}`, herbGeo, matHerb);
    hb.position.set(hx * S, L.stewY + 0.014 * S, hz * S);
    hb.rotation.y = hi * 1.4;
    animGroup.add(hb);
  }
  herbGeo.dispose();

  // 5. Rear Hinge Knuckle & Hinged Hollow Domed Cast-Iron Lid (Zeroed Rest Pose)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.056 * S, 0.012 * S, 1, 2.6));
  const rearKnuckle = markNamedPart(makeMesh('lid_hinge_knuckle', knuckleGeo, matBrass));
  rearKnuckle.position.set(0, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.010 * S);
  animGroup.add(rearKnuckle);
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidWall = 0.024 * S;
  const lidPairs = [
    [0, L.lidFlangeH + L.lidArchH - lidWall],
    [L.rLid * 0.56, L.lidFlangeH + L.lidArchH * 0.72 - lidWall],
    [L.rLid - lidWall, 0],
    [L.rLid, 0],
    [L.rLid, L.lidFlangeH],
    [L.rLid * 0.88, L.lidFlangeH + L.lidArchH * 0.36],
    [L.rLid * 0.54, L.lidFlangeH + L.lidArchH * 0.78],
    [0, L.lidFlangeH + L.lidArchH]
  ];
  const lidGeo = makeLatheProfile(lidPairs, lodSeg(24, 16), null, 42);
  const lidMesh = markNamedPart(makeMesh('cauldron_lid_dome', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // 4 Radial Brass Reinforcement Ribs on Lid
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const ribGeo = makeTaperedTube(
      [
        [sx * L.rLid * 0.14, L.lidFlangeH + L.lidArchH * 0.94, lidCenterZ + sz * L.rLid * 0.14],
        [sx * L.rLid * 0.56, L.lidFlangeH + L.lidArchH * 0.76, lidCenterZ + sz * L.rLid * 0.56],
        [sx * L.rLid * 0.94, L.lidFlangeH + L.lidArchH * 0.14, lidCenterZ + sz * L.rLid * 0.94]
      ],
      [0.015 * S, 0.014 * S, 0.013 * S],
      8, 6, { profile: 'strap', aspect: 1.6 }
    );
    const rib = makeMesh(`lid_brass_rib_${i + 1}`, ribGeo, matBrass);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  // Lid Crown Finial & Lifting Ring
  const finialGeo = makeLatheProfile(
    [[0, 0], [0.056 * S, 0], [0.048 * S, 0.022 * S], [0.024 * S, 0.044 * S], [0.032 * S, 0.068 * S], [0, 0.078 * S]],
    14
  );
  const finial = markNamedPart(makeMesh('lid_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.lidFlangeH + L.lidArchH - 0.008 * S, lidCenterZ);
  lidOffset.add(finial);
  finialGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 16);
  const lidRing = markNamedPart(makeMesh('lid_pull_ring', lidRingGeo, matIron));
  lidRing.position.set(0, L.lidFlangeH + L.lidArchH + 0.076 * S, lidCenterZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  // 6. Optional Structure Toggle: Side-Mounted Oak & Iron Prep Shelf with Spice Jar & Ladle
  if (hasPrepTray) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.038 * S, L.trayD, 0.010 * S, 2, smoothVal));
    const shelf = markNamedPart(makeMesh('prep_side_shelf', shelfGeo, matWood));
    shelf.position.set(L.trayX, L.trayY, 0);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.022 * S, 0.026 * S, L.trayD + 0.022 * S, 0.008 * S, 1, 2.6));
    const shelfRim = makeMesh('prep_shelf_iron_rim', frameGeo, matIron);
    shelfRim.position.set(L.trayX, L.trayY - 0.012 * S, 0);
    animGroup.add(shelfRim);
    frameGeo.dispose();

    for (const sz of [-1, 1]) {
      const zOff = sz * (L.trayD * 0.34);
      makeStrutBetween(
        `prep_shelf_strut_${sz > 0 ? 'f' : 'b'}`,
        [-(L.rHearth * 0.82), L.hearthH * 0.85, zOff * 0.72],
        [L.trayX - L.trayW * 0.25, L.trayY - 0.015 * S, zOff],
        [0.020 * S, 0.016 * S],
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `prep_shelf_tie_${sz > 0 ? 'f' : 'b'}`,
        [-(L.rBelly * 0.90), L.trayY - 0.010 * S, zOff * 0.65],
        [L.trayX + L.trayW * 0.38, L.trayY - 0.010 * S, zOff],
        [0.016 * S, 0.016 * S],
        matBrass,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Ceramic Spice Jar on Back-Left of Prep Shelf
    const jarGeo = makeLatheProfile(
      [[0, 0], [0.056 * S, 0], [0.072 * S, 0.055 * S], [0.068 * S, 0.115 * S], [0.044 * S, 0.145 * S], [0.052 * S, 0.165 * S], [0, 0.165 * S]],
      14
    );
    const spiceJar = markNamedPart(makeMesh('prep_spice_jar', jarGeo, matCeramic));
    spiceJar.position.set(L.trayX - 0.04 * S, L.trayY + 0.016 * S, -0.095 * S);
    animGroup.add(spiceJar);
    jarGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.032 * S], [0, 0.034 * S]], 10);
    const jarCork = makeMesh('prep_spice_cork', corkGeo, matWood);
    jarCork.position.set(L.trayX - 0.04 * S, L.trayY + 0.175 * S, -0.095 * S);
    animGroup.add(jarCork);
    corkGeo.dispose();

    // Resting Soup Ladle on Front of Prep Shelf
    const ladleHandleGeo = makeTaperedTube(
      [
        [L.trayX + 0.05 * S, L.trayY + 0.036 * S, -0.02 * S],
        [L.trayX + 0.04 * S, L.trayY + 0.042 * S, 0.12 * S],
        [L.trayX + 0.02 * S, L.trayY + 0.056 * S, 0.24 * S]
      ],
      [0.012 * S, 0.010 * S, 0.013 * S],
      8, 7
    );
    const ladleHandle = markNamedPart(makeMesh('prep_ladle_handle', ladleHandleGeo, matWood));
    animGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    const ladleCupGeo = makeLatheProfile(
      [[0, 0], [0.046 * S, 0.008 * S], [0.056 * S, 0.036 * S], [0.048 * S, 0.038 * S], [0.036 * S, 0.014 * S], [0, 0.008 * S]],
      12
    );
    const ladleCup = makeMesh('prep_ladle_cup', ladleCupGeo, matBrass);
    ladleCup.position.set(L.trayX + 0.05 * S, L.trayY + 0.018 * S, -0.02 * S);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.stewY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidFlangeH + L.lidArchH + 0.13 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    hasPrepTray ? [L.trayX + 0.02 * S, L.trayY + 0.020 * S, 0.08 * S] : [L.rHearth * 0.82, L.hearthH * 1.18, 0.18 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_arena_cooking_pot',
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