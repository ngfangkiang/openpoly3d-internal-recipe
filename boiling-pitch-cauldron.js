// Asset: boiling_pitch_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Boiling siege pitch cauldron on an octagonal stone hearth with forged trunnion cradle, hinged lid, tipping lever, and side ladle rack.

export const meta = {
  id: 'boiling_pitch_cauldron',
  name: 'Boiling Pitch Cauldron',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'siege_hazard', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'cauldron', 'pitch', 'fire', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling pitch surface for steam, smoke, or bubbling VFX emitters',
    top_stack: 'Top crown of hinged cauldron lid for small props when closed',
    slot_1: 'Front pouring spout lip for pouring pitch stream or drip VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_iron',
      options: ['siege_iron', 'royal_bronze', 'arcane_brimstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasSideRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Siege Iron Cauldron',
      values: { colorway: 'siege_iron', accentColor: '', cauldronRadius: 0.42, hasSideRack: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Vat',
      values: { colorway: 'siege_iron', accentColor: '', cauldronRadius: 0.34, hasSideRack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Bronze Vat',
      values: { colorway: 'royal_bronze', accentColor: '', cauldronRadius: 0.52, hasSideRack: true, openAmount: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Brimstone Boil',
      values: { colorway: 'arcane_brimstone', accentColor: '#FF6D00', cauldronRadius: 0.44, hasSideRack: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Broad Hearth Kettle',
      values: { colorway: 'royal_bronze', accentColor: '#00E5FF', cauldronRadius: 0.48, hasSideRack: false, openAmount: 0.30, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'medieval_pitch_barrel',
    'iron_fire_brazier',
    'castle_battlement_crenel',
    'forged_siege_ladle_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_iron', 'royal_bronze', 'arcane_brimstone'], 'siege_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.34, 0.52, 0.42);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasSideRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    siege_iron: {
      stone: '#6D747E', iron: '#343A42', trim: '#B88940', wood: '#7D4F2A',
      charWood: '#3A2A22', pitch: '#16181F', ember: '#FF6B1A', flame: '#FF9E2C'
    },
    royal_bronze: {
      stone: '#7B776F', iron: '#4B3E33', trim: '#D6A44B', wood: '#8B5830',
      charWood: '#3E2C20', pitch: '#1A1718', ember: '#FF7A24', flame: '#FFB340'
    },
    arcane_brimstone: {
      stone: '#525766', iron: '#2A2F3A', trim: '#9DA7B8', wood: '#644432',
      charWood: '#2E2528', pitch: '#141720', ember: '#FF5500', flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rBelly = cauldronRadius * S;
  const rHearth = rBelly * 1.46;
  const rBowlInner = rBelly * 0.90;
  const hearthH = 0.22 * S;
  const bowlFloorY = 0.065 * S;
  const cauldronBotY = hearthH + 0.145 * S;
  const cauldronH = rBelly * 1.36;
  const rimY = cauldronBotY + cauldronH;
  const trunnionY = cauldronBotY + cauldronH * 0.62;
  const stanchionX = rBelly * 1.18;
  const rRim = rBelly * 0.96;
  const rPitch = rBelly * 0.85;
  const pitchY = rimY - 0.065 * S;
  const rLid = rBelly * 0.94;
  const lidDomeH = 0.14 * S;
  const lidHingeZ = -rRim * 0.96;
  const rBucket = 0.135 * S;
  const bucketH = 0.26 * S;

  const L = strictLayout({
    S, rBelly, rHearth, rBowlInner, hearthH, bowlFloorY,
    cauldronBotY, cauldronH, rimY, trunnionY, stanchionX,
    rRim, rPitch, pitchY, rLid, lidDomeH, lidHingeZ,
    rBucket, bucketH, hasSideRack
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.57, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matCharWood = makeMat('mat_char_wood', 'wood_natural', {
    color: pal.charWood, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark'
  });
  const matPitch = makeMat('mat_boiling_pitch', 'primary_surface', {
    color: pal.pitch, roughness: 0.10, metalness: 0.14,
    clearcoat: 0.85, clearcoatRoughness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.18 : 0.04,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.04,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.18,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.28, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_flame_accent', 'emissive_core', {
    color: flameHex, roughness: 0.18, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_char_wood) matByName.mat_char_wood.color.set(p.charWood);
    if (matByName.mat_boiling_pitch) {
      matByName.mat_boiling_pitch.color.set(p.pitch);
      setDayEmissive(matByName.mat_boiling_pitch, eHex, 0.04);
      setNightEmissive(matByName.mat_boiling_pitch, eHex, 0.18);
    }
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.55);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
    if (matByName.mat_flame_accent) {
      matByName.mat_flame_accent.color.set(fHex);
      setDayEmissive(matByName.mat_flame_accent, fHex, 0.48);
      setNightEmissive(matByName.mat_flame_accent, fHex, 1.55);
    }
  });

  // 1. Octagonal Chiseled Stone Hearth Plinth (watertight recessed fire pit)
  const hearthProfile = [
    [0, 0],
    [L.rHearth * 1.04, 0],
    [L.rHearth * 1.04, 0.045 * S],
    [L.rHearth * 0.98, 0.065 * S],
    [L.rHearth * 0.95, L.hearthH - 0.025 * S],
    [L.rHearth * 0.90, L.hearthH],
    [L.rBowlInner * 1.05, L.hearthH],
    [L.rBowlInner, L.hearthH - 0.02 * S],
    [L.rBowlInner * 0.88, L.bowlFloorY],
    [0, L.bowlFloorY]
  ];
  const hearthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(hearthProfile, 8)));
  const hearthMesh = markNamedPart(makeMesh('hearth_stone_base', hearthGeo, matStone));
  hearthMesh.rotation.y = Math.PI / 8;
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  // Iron tension collar around stone plinth + 8 chunky rivets
  const collarProfile = [
    [L.rHearth * 0.96, L.hearthH * 0.42],
    [L.rHearth * 0.995, L.hearthH * 0.45],
    [L.rHearth * 0.995, L.hearthH * 0.72],
    [L.rHearth * 0.96, L.hearthH * 0.75]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(collarProfile, 8)));
  const collarMesh = makeMesh('hearth_iron_collar', collarGeo, matIron);
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rv = makeMesh(`hearth_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(ang) * L.rHearth * 0.92, L.hearthH * 0.585, Math.cos(ang) * L.rHearth * 0.92);
    animGroup.add(rv);
  }

  // Front hearth foundry plaque (+Z) with 256x128 canvas warning decal
  const frontFlatZ = L.rHearth * 0.95 * Math.cos(Math.PI / 8);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('hearth_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.hearthH * 0.56, frontFlatZ + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_foundry_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A44B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF7A24';
    ctx2d.beginPath();
    ctx2d.moveTo(44, h - 24);
    ctx2d.quadraticCurveTo(26, h * 0.52, 44, 22);
    ctx2d.quadraticCurveTo(62, h * 0.52, 44, h - 24);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT PITCH', w * 0.61, h * 0.52, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('hearth_plaque_decal', plaqueMesh, matFoundryDecal, [0.21 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Ember Bed, Crossed Firewood Logs & Flame Licks
  const emberGeo = makeSmoothBlob(L.rBowlInner * 0.72, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const emberMesh = markNamedPart(makeMesh('hearth_ember_bed', emberGeo, matEmber, false));
  emberMesh.position.set(0, L.bowlFloorY + 0.025 * S, 0);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + 0.35 + (rand() - 0.5) * 0.14;
    const rOut = L.rBowlInner * 0.76;
    const pA = [Math.cos(ang) * rOut, L.bowlFloorY + 0.032 * S, Math.sin(ang) * rOut];
    const pB = [Math.cos(ang + 2.4) * rOut * 0.42, L.bowlFloorY + 0.105 * S, Math.sin(ang + 2.4) * rOut * 0.42];
    const logGeo = makeTaperedTube([pA, pB], [0.034 * S, 0.028 * S], 6, 7, { capEnds: true });
    const logMesh = makeMesh(`hearth_firelog_${i + 1}`, logGeo, matCharWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const flameProfile = [
    [0, 0], [0.048 * S, 0.025 * S], [0.052 * S, 0.065 * S],
    [0.028 * S, 0.125 * S], [0, 0.175 * S]
  ];
  const flameGeo = makeFaceted(makeLatheProfile(flameProfile, 7));
  const flameCoords = [
    [0, L.bowlFloorY + 0.055 * S, 0, 1.15],
    [-0.11 * S, L.bowlFloorY + 0.05 * S, 0.09 * S, 0.85],
    [0.12 * S, L.bowlFloorY + 0.05 * S, -0.07 * S, 0.88]
  ];
  for (const [idx, [fx, fy, fz, fs]] of flameCoords.entries()) {
    const fl = makeMesh(`hearth_flame_${idx + 1}`, flameGeo, matFlame, false);
    fl.position.set(fx, fy, fz);
    fl.scale.set(fs, fs, fs);
    fl.rotation.y = idx * 1.1;
    animGroup.add(fl);
  }
  flameGeo.dispose();

  // 3. Forged Iron Trunnion A-Frame Cradle
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.44 * S, 0.008 * S, 2, 2.4));
  const bearingGeo = new THREE.TorusGeometry(0.056 * S, 0.018 * S, 8, 16);
  const legSpreadZ = 0.185 * S;

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.stanchionX;

    const footPad = makeMesh(`cradle_foot_${tag}`, footPadGeo, matIron);
    footPad.position.set(xPos, L.hearthH + 0.006 * S, 0);
    animGroup.add(footPad);

    makeStrutBetween(`cradle_leg_f_${tag}`, [xPos, L.hearthH, legSpreadZ], [xPos, L.trunnionY - 0.035 * S, 0.025 * S], [0.026 * S, 0.022 * S], matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`cradle_leg_b_${tag}`, [xPos, L.hearthH, -legSpreadZ], [xPos, L.trunnionY - 0.035 * S, -0.025 * S], [0.026 * S, 0.022 * S], matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`cradle_mid_tie_${tag}`, [xPos, L.hearthH + (L.trunnionY - L.hearthH) * 0.42, legSpreadZ * 0.62], [xPos, L.hearthH + (L.trunnionY - L.hearthH) * 0.42, -legSpreadZ * 0.62], 0.016 * S, matTrim, { embed: 0.012 * S, radialSeg: 7, parent: animGroup });

    const bearing = markNamedPart(makeMesh(`cradle_bearing_${tag}`, bearingGeo, matTrim));
    bearing.rotation.y = Math.PI / 2;
    bearing.position.set(xPos, L.trunnionY, 0);
    animGroup.add(bearing);

    // Side tie bolts on foot pad
    for (const bz of [-0.15 * S, 0.15 * S]) {
      const bolt = makeMesh(`cradle_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      bolt.position.set(xPos, L.hearthH + 0.026 * S, bz);
      animGroup.add(bolt);
    }

    // Trunnion axle pin bridging cauldron belly band to cradle bearing
    makeStrutBetween(
      `cauldron_trunnion_${tag}`,
      [sx * (L.rBelly * 0.90), L.trunnionY, 0],
      [sx * (L.stanchionX + (sideIdx === 1 ? 0.065 : 0.048) * S), L.trunnionY, 0],
      0.032 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }
  footPadGeo.dispose();
  bearingGeo.dispose();

  // Rear structural stabilizer cross-beam (-Z) for back_34 engineering detail
  const rearBarZ = -L.rBelly * 1.06;
  const rearBarY = L.hearthH + 0.19 * S;
  makeStrutBetween('cradle_rear_brace', [-L.stanchionX, rearBarY, -legSpreadZ * 0.68], [L.stanchionX, rearBarY, -legSpreadZ * 0.68], 0.018 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
  const rearHook = makeMesh('cradle_rear_ring', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12), matTrim);
  rearHook.position.set(0, rearBarY - 0.032 * S, -legSpreadZ * 0.68);
  animGroup.add(rearHook);
  void rearBarZ;

  // 4. Heavy Cast-Iron Boiling Cauldron Body (hollow watertight lathe)
  const cauldronSegs = lodSeg(24, 16);
  const cauldronProfile = [
    [0, 0],
    [L.rBelly * 0.56, 0.015 * S],
    [L.rBelly * 0.88, L.cauldronH * 0.18],
    [L.rBelly * 1.00, L.cauldronH * 0.44],
    [L.rBelly * 0.97, L.cauldronH * 0.70],
    [L.rBelly * 0.88, L.cauldronH * 0.86],
    [L.rRim * 1.02, L.cauldronH * 0.95],
    [L.rRim * 1.02, L.cauldronH],
    [L.rRim * 0.89, L.cauldronH],
    [L.rBelly * 0.82, L.cauldronH * 0.84],
    [L.rBelly * 0.84, L.cauldronH * 0.42],
    [0, L.cauldronH * 0.36]
  ];
  const cauldronGeo = bakeConvexEdgeHighlight(makeLatheProfile(cauldronProfile, cauldronSegs));
  const cauldronMesh = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
  cauldronMesh.position.set(0, L.cauldronBotY, 0);
  animGroup.add(cauldronMesh);
  cauldronGeo.dispose();

  // Riveted belly reinforcement band around trunnion equator
  const bellyBandProfile = [
    [L.rBelly * 0.97, -0.034 * S],
    [L.rBelly * 1.025, -0.028 * S],
    [L.rBelly * 1.025, 0.028 * S],
    [L.rBelly * 0.97, 0.034 * S]
  ];
  const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellyBandProfile, cauldronSegs));
  const bellyBand = markNamedPart(makeMesh('cauldron_belly_band', bellyBandGeo, matTrim));
  bellyBand.position.set(0, L.trunnionY, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI * 2) / 10;
    if (Math.abs(Math.cos(ang)) > 0.92) continue;
    const br = makeMesh(`cauldron_band_rivet_${i + 1}`, rivetGeo, matTrim);
    br.position.set(Math.cos(ang) * (L.rBelly * 1.026), L.trunnionY, Math.sin(ang) * (L.rBelly * 1.026));
    animGroup.add(br);
  }

  // Front pouring spout (+Z) + solidified pitch drip
  const spoutPts = [
    [-0.082 * S, 0.048 * S], [-0.056 * S, 0.048 * S],
    [-0.044 * S, 0.008 * S], [0.044 * S, 0.008 * S],
    [0.056 * S, 0.048 * S], [0.082 * S, 0.048 * S],
    [0.068 * S, -0.024 * S], [-0.068 * S, -0.024 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.16 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('cauldron_pour_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.rimY - 0.048 * S, L.rRim * 0.96);
  spoutMesh.rotation.x = 0.18;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const dripGeo = makeTaperedTube(
    [[0, L.rimY - 0.068 * S, L.rRim * 1.09], [0, L.rimY - 0.125 * S, L.rRim * 1.11], [0, L.rimY - 0.165 * S, L.rRim * 1.10]],
    [0.024 * S, 0.015 * S, 0.008 * S],
    8, 8, { capEnds: true }
  );
  const dripMesh = makeMesh('cauldron_pitch_drip', dripGeo, matPitch);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  // 5. Boiling Pitch Surface, Blister Bubbles & Glowing Heat Ripples
  const pitchProfile = [
    [0, -0.03 * S],
    [L.rPitch, -0.03 * S],
    [L.rPitch, 0.0],
    [L.rPitch * 0.55, 0.016 * S],
    [0, 0.022 * S]
  ];
  const pitchGeo = makeLatheProfile(pitchProfile, lodSeg(20, 14));
  const pitchMesh = markNamedPart(makeMesh('cauldron_pitch_pool', pitchGeo, matPitch));
  pitchMesh.position.set(0, L.pitchY, 0);
  animGroup.add(pitchMesh);
  pitchGeo.dispose();

  const bubbleLayout = [
    [-0.14, 0.08, 0.064, true],
    [0.13, -0.06, 0.056, false],
    [-0.03, -0.14, 0.048, true],
    [0.09, 0.12, 0.042, false],
    [-0.17, -0.09, 0.038, false],
    [0.02, 0.02, 0.052, true]
  ];
  const rippleGeo = new THREE.TorusGeometry(0.068 * S, 0.008 * S, 6, 14);
  for (const [bIdx, [bx, bz, br, hasGlow]] of bubbleLayout.entries()) {
    const bGeo = makeSmoothBlob(br * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 20 + bIdx
    });
    const bubble = makeMesh(`pitch_bubble_${bIdx + 1}`, bGeo, matPitch);
    bubble.position.set(bx * (L.rPitch / (0.36 * S)) * S, L.pitchY + 0.012 * S, bz * (L.rPitch / (0.36 * S)) * S);
    animGroup.add(bubble);
    bGeo.dispose();

    if (hasGlow) {
      const rp = makeMesh(`pitch_heat_ripple_${bIdx + 1}`, rippleGeo, matEmber, false);
      rp.rotation.x = Math.PI / 2;
      rp.position.set(bubble.position.x, L.pitchY + 0.014 * S, bubble.position.z);
      rp.scale.set(br / 0.06, br / 0.06, 1.0);
      animGroup.add(rp);
    }
  }
  rippleGeo.dispose();

  // 6. Articulated Hinged Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + 0.010 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidProfile = [
    [0, L.lidDomeH - 0.022 * S],
    [L.rLid * 0.55, L.lidDomeH * 0.72],
    [L.rLid * 0.90, 0.026 * S],
    [L.rLid, 0.008 * S],
    [L.rLid, 0.028 * S],
    [L.rLid * 0.92, 0.048 * S],
    [L.rLid * 0.56, L.lidDomeH * 0.90],
    [0, L.lidDomeH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, lodSeg(20, 14)));
  const lidMesh = markNamedPart(makeMesh('cauldron_lid_dome', lidGeo, matIron));
  lidMesh.position.set(0, 0, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid reinforcement cross straps & top grab handle
  const strapArcPts = [
    [-L.rLid * 0.92, 0.036 * S, -L.lidHingeZ],
    [-L.rLid * 0.48, L.lidDomeH * 0.88, -L.lidHingeZ],
    [0, L.lidDomeH + 0.010 * S, -L.lidHingeZ],
    [L.rLid * 0.48, L.lidDomeH * 0.88, -L.lidHingeZ],
    [L.rLid * 0.92, 0.036 * S, -L.lidHingeZ]
  ];
  const strapXGeo = makeTaperedTube(strapArcPts, 0.022 * S, 12, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
  const strapX = makeMesh('lid_strap_x', strapXGeo, matTrim);
  lidOffset.add(strapX);
  strapXGeo.dispose();

  const strapZPts = [
    [0, 0.036 * S, -L.lidHingeZ - L.rLid * 0.92],
    [0, L.lidDomeH * 0.88, -L.lidHingeZ - L.rLid * 0.48],
    [0, L.lidDomeH + 0.012 * S, -L.lidHingeZ],
    [0, L.lidDomeH * 0.88, -L.lidHingeZ + L.rLid * 0.48],
    [0, 0.036 * S, -L.lidHingeZ + L.rLid * 0.92]
  ];
  const strapZGeo = makeTaperedTube(strapZPts, 0.022 * S, 12, 6, { profile: 'strap', aspect: 0.42, capEnds: true });
  const strapZ = makeMesh('lid_strap_z', strapZGeo, matTrim);
  lidOffset.add(strapZ);
  strapZGeo.dispose();

  const handleArcPts = [
    [-0.085 * S, L.lidDomeH - 0.008 * S, -L.lidHingeZ],
    [-0.068 * S, L.lidDomeH + 0.068 * S, -L.lidHingeZ],
    [0.068 * S, L.lidDomeH + 0.068 * S, -L.lidHingeZ],
    [0.085 * S, L.lidDomeH - 0.008 * S, -L.lidHingeZ]
  ];
  const lidHandleGeo = makeTaperedTube(handleArcPts, 0.015 * S, 10, 8, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('lid_grab_handle', lidHandleGeo, matTrim));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Twin hinge knuckles at lid_pivot
  const knuckleGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.5);
  for (const hx of [-0.09 * S, 0.09 * S]) {
    const kn = makeMesh(`lid_hinge_knuckle_${hx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    kn.position.set(hx, 0, 0);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 7. Articulated Side Tipping Crank Lever (lever_pivot on +X trunnion)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.stanchionX + 0.058 * S, L.trunnionY, 0], {
    role: 'tipping_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.42, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.088 * S, 0.088 * S, 0.014 * S, 2, 2.4));
  const leverHub = makeMesh('lever_trunnion_hub', leverHubGeo, matTrim);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmPts = [
    [0.006 * S, 0, 0],
    [0.022 * S, 0.16 * S, -0.06 * S],
    [0.032 * S, 0.34 * S, -0.09 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverArmPts, [0.020 * S, 0.016 * S, 0.014 * S], 10, 8, { capEnds: true });
  const leverArm = markNamedPart(makeMesh('lever_crank_arm', leverArmGeo, matIron));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  // Turned hardwood lever grip (+X outward) for high-contrast affordance
  const gripProfile = [
    [0, 0], [0.022 * S, 0], [0.027 * S, 0.04 * S],
    [0.025 * S, 0.11 * S], [0.029 * S, 0.145 * S], [0, 0.155 * S]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 12);
  const leverGrip = markNamedPart(makeMesh('lever_wood_grip', gripGeo, matWood));
  leverGrip.rotation.z = -Math.PI / 2;
  leverGrip.position.set(0.025 * S, 0.34 * S, -0.09 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 8. Optional Asymmetric Siege Ladle Rack & Grounded Spare Pitch Bucket (-X)
  if (hasSideRack) {
    const rackArmX = -L.stanchionX - 0.13 * S;
    const rackArmY = L.trunnionY + 0.06 * S;
    const hookPts = [
      [-L.stanchionX, L.trunnionY - 0.02 * S, 0.04 * S],
      [rackArmX + 0.02 * S, rackArmY, 0.05 * S],
      [rackArmX - 0.02 * S, rackArmY - 0.02 * S, 0.05 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.014 * S, 8, 7, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('side_ladle_hook', hookGeo, matTrim));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // Hanging long-handled iron siege ladle
    const ladleTopY = rackArmY - 0.025 * S;
    const ladleBotY = L.hearthH + 0.08 * S;
    makeStrutBetween('siege_ladle_shaft', [rackArmX, ladleTopY, 0.05 * S], [rackArmX, ladleBotY, 0.05 * S], 0.011 * S, matWood, { embed: 0.008 * S, radialSeg: 8, parent: animGroup });
    const cupProfile = [
      [0, 0], [0.042 * S, 0.008 * S], [0.068 * S, 0.042 * S],
      [0.072 * S, 0.068 * S], [0.060 * S, 0.068 * S], [0.054 * S, 0.036 * S], [0, 0.018 * S]
    ];
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, 12));
    const ladleCup = markNamedPart(makeMesh('siege_ladle_cup', cupGeo, matIron));
    ladleCup.position.set(rackArmX - 0.035 * S, ladleBotY - 0.032 * S, 0.05 * S);
    animGroup.add(ladleCup);
    cupGeo.dispose();

    // Grounded spare iron pitch bucket (Sum-of-Radii spaced cleanly outside hearth!)
    const bucketX = -(L.rHearth + L.rBucket + 0.028 * S);
    const bucketZ = 0.14 * S;
    const bucketProfile = [
      [0, 0], [L.rBucket * 0.80, 0], [L.rBucket, L.bucketH],
      [L.rBucket * 0.88, L.bucketH], [L.rBucket * 0.74, L.bucketH * 0.72], [0, L.bucketH * 0.72]
    ];
    const bucketGeo = bakeConvexEdgeHighlight(makeLatheProfile(bucketProfile, 14));
    const bucketMesh = markNamedPart(makeMesh('spare_pitch_bucket', bucketGeo, matIron));
    bucketMesh.position.set(bucketX, 0, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const bucketPitchGeo = makeLatheProfile([[0, 0], [L.rBucket * 0.84, 0], [L.rBucket * 0.84, 0.012 * S], [0, 0.016 * S]], 12);
    const bucketPitch = makeMesh('spare_bucket_pitch', bucketPitchGeo, matPitch);
    bucketPitch.position.set(bucketX, L.bucketH * 0.78, bucketZ);
    animGroup.add(bucketPitch);
    bucketPitchGeo.dispose();

    const bailPts = [
      [bucketX - L.rBucket * 0.96, L.bucketH * 0.92, bucketZ],
      [bucketX - L.rBucket * 0.72, L.bucketH + 0.11 * S, bucketZ],
      [bucketX + L.rBucket * 0.72, L.bucketH + 0.11 * S, bucketZ],
      [bucketX + L.rBucket * 0.96, L.bucketH * 0.92, bucketZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 10, 6, { capEnds: true });
    const bailMesh = makeMesh('spare_bucket_bail', bailGeo, matTrim);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.pitchY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.072 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.rimY - 0.04 * S, L.rRim * 1.12], [0, 0, 0], {
    accepts: ['vfx_status', 'projectile']
  });

  addAutoCollider(animGroup, {
    name: 'col_boiling_pitch_cauldron',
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