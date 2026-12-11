// Asset: boiling_oil_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval siege rampart boiling oil cauldron with stone hearth, tipping trunnion frame, and side reserve cask.

export const meta = {
  id: 'boiling_oil_cauldron',
  name: 'Boiling Oil Cauldron',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'tilting_cauldron', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'trap', 'cauldron', 'fire', 'oil'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling oil surface for steam, fire, or bubbling VFX attachments',
    top_stack: 'Forward pouring spout rim for molten oil pour or splash VFX emitters',
    slot_1: 'Hearth firepit center beneath cauldron for flame or ember status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_iron',
      options: ['castle_iron', 'gilded_citadel', 'volcanic_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasSplashShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOilReserveBarrel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pourTilt: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Castle Rampart Cauldron',
      values: { colorway: 'castle_iron', accentColor: '', cauldronRadius: 0.34, hasSplashShield: true, hasOilReserveBarrel: true, pourTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Guard Brazier',
      values: { colorway: 'castle_iron', accentColor: '', cauldronRadius: 0.26, hasSplashShield: false, hasOilReserveBarrel: false, pourTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Citadel Pourer',
      values: { colorway: 'gilded_citadel', accentColor: '', cauldronRadius: 0.44, hasSplashShield: true, hasOilReserveBarrel: true, pourTilt: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Blazing Night Siege',
      values: { colorway: 'volcanic_forge', accentColor: '#FF6B1A', cauldronRadius: 0.36, hasSplashShield: true, hasOilReserveBarrel: false, pourTilt: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Tilt Reserve Rig',
      values: { colorway: 'gilded_citadel', accentColor: '#FF9E2C', cauldronRadius: 0.38, hasSplashShield: false, hasOilReserveBarrel: true, pourTilt: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'castle_brazier_stand',
    'medieval_oil_barrel',
    'dungeon_floor_spike_trap',
    'iron_fire_poker_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_iron', 'gilded_citadel', 'volcanic_forge'], 'castle_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronRadius = clamp(options.cauldronRadius, 0.26, 0.44, 0.34);
  const hasSplashShield = options.hasSplashShield !== undefined ? Boolean(options.hasSplashShield) : true;
  const hasOilReserveBarrel = options.hasOilReserveBarrel !== undefined ? Boolean(options.hasOilReserveBarrel) : true;
  const pourTilt = clamp(options.pourTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cauldronRadius, hasSplashShield, hasOilReserveBarrel, pourTilt, nightMode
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
    castle_iron:    { stone: '#78808C', wood: '#7D512F', iron: '#3A414B', brass: '#D4A24C', grip: '#C93B4B', oil: '#4A2B11', ember: '#FF8C24' },
    gilded_citadel: { stone: '#8B877E', wood: '#6E4528', iron: '#434A56', brass: '#E6B84C', grip: '#2F6FD6', oil: '#5C3814', ember: '#FFA726' },
    volcanic_forge: { stone: '#525761', wood: '#573620', iron: '#2B3038', brass: '#B8843E', grip: '#D94B2B', oil: '#3E1D0C', ember: '#FF5722' }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = cauldronRadius / 0.34;
  const rBelly = cauldronRadius;
  const rRim = rBelly * 0.90;
  const cauldronH = rBelly * 1.48;
  const plinthH = 0.24 * S;
  const plinthW = rBelly * 3.15;
  const plinthD = rBelly * 2.55;
  const rHearth = rBelly * 0.92;
  const frameHalfW = rBelly + 0.13 * S;
  const trunnionY = plinthH + cauldronH * 0.86 + 0.11 * S;
  const postW = 0.088 * S;
  const postD = 0.096 * S;
  const rTrunnion = 0.032 * S;
  const rKeg = 0.165 * S;
  const kegH = 0.44 * S;
  const kegX = -(plinthW * 0.5 + rKeg + 0.08 * S);
  const kegZ = -0.06 * S;
  const maxTiltRad = 1.15;

  const L = strictLayout({
    S, rBelly, rRim, cauldronH, plinthH, plinthW, plinthD, rHearth,
    frameHalfW, trunnionY, postW, postD, rTrunnion,
    rKeg, kegH, kegX, kegZ, maxTiltRad,
    hasSplashShield, hasOilReserveBarrel
  });

  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_frame_timber', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cauldron_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matOil = makeMat('mat_boiling_oil', 'secondary_trim', {
    color: pal.oil, roughness: 0.12, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.42
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_frame_timber) matByName.mat_frame_timber.color.set(p.wood);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_boiling_oil) {
      matByName.mat_boiling_oil.color.set(p.oil);
      setDayEmissive(matByName.mat_boiling_oil, eHex, 0.08);
      setNightEmissive(matByName.mat_boiling_oil, eHex, 0.42);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
  });

  // --- 1. Stone Hearth Plinth & Glowing Firepit ---
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.42, L.plinthD, 0.022 * S, 2, 2.4, 0.96));
  const plinthBase = markNamedPart(makeMesh('hearth_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.21, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.92, L.plinthH * 0.62, L.plinthD * 0.92, 0.020 * S, 2, 2.35, 0.95));
  const plinthDeck = markNamedPart(makeMesh('hearth_plinth_deck', plinthDeckGeo, matStone));
  plinthDeck.position.set(0, L.plinthH * 0.69, 0);
  animGroup.add(plinthDeck);
  plinthDeckGeo.dispose();

  const firebowlProfile = [
    [0, 0],
    [L.rHearth * 0.96, 0],
    [L.rHearth * 1.05, 0.055 * S],
    [L.rHearth * 1.02, 0.105 * S],
    [L.rHearth * 0.88, 0.105 * S],
    [L.rHearth * 0.84, 0.032 * S],
    [0, 0.024 * S]
  ];
  const firebowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(firebowlProfile, lodSeg(20, 12)));
  const firebowlMesh = markNamedPart(makeMesh('hearth_firebowl', firebowlGeo, matIron));
  firebowlMesh.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(firebowlMesh);
  firebowlGeo.dispose();

  // Hearth stone curb blocks around the firebowl rim
  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.072 * S, 0.092 * S, 0.014 * S, 1, 2.5));
  const curbCount = 8;
  for (let i = 0; i < curbCount; i++) {
    const ang = (i / curbCount) * Math.PI * 2 + Math.PI / curbCount;
    const curb = makeMesh(`hearth_curb_${i + 1}`, curbGeo, matStone);
    const rCurb = L.rHearth * 1.04;
    curb.position.set(Math.sin(ang) * rCurb, L.plinthH + 0.022 * S, Math.cos(ang) * rCurb);
    curb.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  // Glowing coal bed + crossed charred logs + iron grate bars
  const coalBedGeo = makeSmoothBlob(L.rHearth * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 19
  });
  const coalBed = markNamedPart(makeMesh('hearth_coal_bed', coalBedGeo, matEmber, false));
  coalBed.position.set(0, L.plinthH + 0.036 * S, 0);
  animGroup.add(coalBed);
  coalBedGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.042 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const rr = L.rHearth * (0.28 + (i % 2) * 0.24);
    const chunk = makeMesh(`hearth_ember_${i + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(Math.cos(a) * rr, L.plinthH + 0.056 * S + (i % 3) * 0.012 * S, Math.sin(a) * rr);
    chunk.rotation.set(rand() * 2, rand() * 2, rand() * 2);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI + 0.25;
    const len = L.rHearth * 0.68;
    const pA = [Math.cos(a) * len, L.plinthH + 0.058 * S, Math.sin(a) * len];
    const pB = [-Math.cos(a) * len, L.plinthH + 0.088 * S, -Math.sin(a) * len];
    makeStrutBetween(`hearth_log_${i + 1}`, pA, pB, [0.026 * S, 0.022 * S], matWood, { parent: animGroup, radialSeg: 8 });
  }

  for (const gx of [-L.rHearth * 0.42, 0, L.rHearth * 0.42]) {
    const halfSpan = Math.sqrt(Math.max(0.01, L.rHearth * L.rHearth - gx * gx)) * 0.90;
    makeStrutBetween(`hearth_grate_${gx > 0 ? 'l' : gx < 0 ? 'r' : 'c'}`,
      [gx, L.plinthH + 0.095 * S, -halfSpan],
      [gx, L.plinthH + 0.095 * S, halfSpan],
      0.011 * S, matIron, { parent: animGroup, radialSeg: 6 }
    );
  }

  // Front siege hazard crest decal on stone plinth apron
  const matPlaqueDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.72);
    ctx2d.quadraticCurveTo(32, h * 0.44, 46, h * 0.24);
    ctx2d.quadraticCurveTo(60, h * 0.44, 46, h * 0.72);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT OIL', w * 0.60, h * 0.52, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('hearth_front_plaque', plinthDeck, matPlaqueDecal, [0.34 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Back-3/4 ash cleanout door & forged pull handle on rear (-Z) plinth face
  const ashDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const ashDoor = markNamedPart(makeMesh('hearth_rear_ash_door', ashDoorGeo, matIron));
  ashDoor.position.set(0, L.plinthH * 0.62, -L.plinthD * 0.46 - 0.008 * S);
  animGroup.add(ashDoor);
  ashDoorGeo.dispose();

  const ashHandle = makeMesh('hearth_rear_ash_handle', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 6, 12), matBrass);
  ashHandle.position.set(0, L.plinthH * 0.62, -L.plinthD * 0.46 - 0.024 * S);
  animGroup.add(ashHandle);

  // --- 2. Heavy Timber & Iron A-Frame Trunnion Stanchions ---
  const postH = L.trunnionY - L.plinthH * 0.65;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016 * S, 2, 2.35, 0.86));
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.068 * S, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.055 * S],
      [0.036 * S, 0.055 * S], [0.034 * S, 0.005 * S], [0, -0.018 * S],
      [-0.034 * S, 0.005 * S], [-0.036 * S, 0.055 * S], [-0.068 * S, 0.055 * S]
    ],
    L.postW + 0.026 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const postStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020 * S, 0.048 * S, L.postD + 0.020 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.frameHalfW;

    const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH * 0.65 + postH * 0.5, 0);
    animGroup.add(post);

    // Front & rear diagonal A-frame buttress struts embedded into plinth & upright
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `frame_brace_${tag}_${fTag}`,
        [px, L.plinthH * 0.72, sz * (L.plinthD * 0.36)],
        [px, L.trunnionY - 0.14 * S, sz * (L.postD * 0.25)],
        [0.036 * S, 0.030 * S],
        matWood,
        { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
      );
    }

    // Iron reinforcement straps + rivets
    for (const [si, sy] of [[1, L.plinthH + 0.09 * S], [2, L.trunnionY - 0.12 * S]]) {
      const strap = makeMesh(`frame_strap_${tag}_${si}`, postStrapGeo, matIron);
      strap.position.set(px, sy, 0);
      animGroup.add(strap);

      for (const rz of [-1, 1]) {
        const riv = makeMesh(`frame_rivet_${tag}_${si}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px + sx * (L.postW * 0.5 + 0.011 * S), sy, rz * 0.024 * S);
        animGroup.add(riv);
      }
    }

    // Forged iron U-yoke trunnion cradle at top of upright
    const yoke = markNamedPart(makeMesh(`frame_yoke_${tag}`, yokeGeo, matIron));
    yoke.position.set(px, L.trunnionY, 0);
    animGroup.add(yoke);
  }
  postGeo.dispose(); yokeGeo.dispose(); postStrapGeo.dispose();

  // Rear structural tie crossbar (low behind firepit, clear of cauldron swing arc)
  makeStrutBetween(
    'frame_rear_tie_bar',
    [-L.frameHalfW, L.plinthH + 0.14 * S, -L.plinthD * 0.34],
    [L.frameHalfW, L.plinthH + 0.14 * S, -L.plinthD * 0.34],
    0.024 * S,
    matIron,
    { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
  );

  // --- 3. Articulated Tipping Cast-Iron Cauldron (cauldron_pivot) ---
  const tiltRad = pourTilt * L.maxTiltRad;
  const cauldronPivot = markNamedPart(mountPivotAtLocal('cauldron_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'cauldron_tip_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: pourTilt
  }));
  const cauldronOffset = makeOffsetGroup(cauldronPivot, 'cauldron_tilt_offset', { rot: [tiltRad, 0, 0] });

  // Double-walled watertight cast-iron cauldron vessel centered around trunnion
  const yBot = -L.cauldronH * 0.58;
  const yTop = L.cauldronH * 0.42;
  const wallT = 0.034 * S;
  const cauldronProfile = [
    [0, yBot],
    [L.rBelly * 0.48, yBot + 0.016 * S],
    [L.rBelly * 0.84, yBot + L.cauldronH * 0.16],
    [L.rBelly * 1.00, yBot + L.cauldronH * 0.42],
    [L.rBelly * 0.96, yBot + L.cauldronH * 0.70],
    [L.rRim * 0.95, yTop - 0.055 * S],
    [L.rRim * 1.06, yTop - 0.018 * S],
    [L.rRim * 1.04, yTop],
    [L.rRim * 0.90, yTop],
    [L.rRim * 0.86, yTop - 0.055 * S],
    [L.rBelly * 0.88 - wallT, yBot + L.cauldronH * 0.42],
    [L.rBelly * 0.62 - wallT, yBot + L.cauldronH * 0.16],
    [0, yBot + wallT * 1.25]
  ];
  const cauldronGeo = bakeConvexEdgeHighlight(makeLatheProfile(cauldronProfile, lodSeg(26, 16)));
  const cauldronMesh = markNamedPart(makeMesh('cauldron_vessel', cauldronGeo, matIron));
  cauldronOffset.add(cauldronMesh);
  cauldronGeo.dispose();

  // Heavy equatorial brass-riveted iron belly band
  const bandGeo = new THREE.TorusGeometry(L.rBelly * 1.005, 0.022 * S, 8, lodSeg(24, 14));
  const bellyBand = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matBrass));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, yBot + L.cauldronH * 0.54, 0);
  cauldronOffset.add(bellyBand);
  bandGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const riv = makeMesh(`cauldron_band_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.sin(a) * (L.rBelly * 1.022), yBot + L.cauldronH * 0.54, Math.cos(a) * (L.rBelly * 1.022));
    cauldronOffset.add(riv);
  }
  rivetGeo.dispose();

  // Forward (+Z) pouring spout trough embedded into cauldron rolled rim
  const spoutPts = [
    [-0.085 * S, 0.036 * S], [-0.062 * S, -0.026 * S], [0, -0.044 * S],
    [0.062 * S, -0.026 * S], [0.085 * S, 0.036 * S], [0.062 * S, 0.036 * S],
    [0.042 * S, -0.012 * S], [0, -0.022 * S], [-0.042 * S, -0.012 * S], [-0.062 * S, 0.036 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.16 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('cauldron_pour_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, yTop - 0.018 * S, L.rRim * 0.96);
  spoutMesh.rotation.x = 0.16;
  cauldronOffset.add(spoutMesh);
  spoutGeo.dispose();

  // Trunnion axle shafts bridging cauldron sides into the U-yokes
  makeStrutBetween(
    'cauldron_trunnion_axle',
    [-L.frameHalfW - 0.035 * S, 0, 0],
    [L.frameHalfW + 0.045 * S, 0, 0],
    L.rTrunnion,
    matIron,
    { parent: cauldronOffset, embed: 0.01 * S, radialSeg: 10 }
  );

  // Glossy boiling oil pool + bubbling surface inside cauldron
  const oilY = yTop - 0.068 * S;
  const rOil = L.rRim * 0.87;
  const oilPoolGeo = makeLatheProfile([
    [0, -0.02 * S], [rOil * 0.98, -0.02 * S], [rOil, 0], [rOil * 0.65, 0.010 * S], [0, 0.014 * S]
  ], lodSeg(22, 12));
  const oilPool = markNamedPart(makeMesh('cauldron_oil_surface', oilPoolGeo, matOil));
  oilPool.position.set(0, oilY, 0);
  cauldronOffset.add(oilPool);
  oilPoolGeo.dispose();

  const bubbleSpecs = [
    [0.0, 0.0, 0.056], [-0.36, 0.24, 0.044], [0.34, 0.28, 0.038],
    [0.26, -0.32, 0.048], [-0.30, -0.26, 0.034], [0.06, 0.44, 0.030]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, bz, rRatio] = bubbleSpecs[i];
    const rBubble = rRatio * S;
    const bGeo = makeSmoothBlob(rBubble, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 40 + i });
    const bubble = makeMesh(`cauldron_oil_bubble_${i + 1}`, bGeo, matOil, false);
    bubble.position.set(bx * rOil, oilY + rBubble * 0.45, bz * rOil);
    cauldronOffset.add(bubble);
    bGeo.dispose();
  }

  // Optional rear curved iron splash/heat shield mounted on rear (-Z) rim
  if (L.hasSplashShield) {
    const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.rRim * 1.48, 0.22 * S, 0.020 * S, 1.35 / S, 0.22 / S, { segX: 12, segY: 6 }));
    const shieldMesh = markNamedPart(makeMesh('cauldron_splash_shield', shieldGeo, matIron));
    shieldMesh.position.set(0, yTop + 0.095 * S, -L.rRim * 0.94);
    shieldMesh.rotation.y = Math.PI;
    cauldronOffset.add(shieldMesh);
    shieldGeo.dispose();

    const shieldTrimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.rRim * 1.42, 0.032 * S, 0.026 * S, 1.35 / S, 0.0, { segX: 10, segY: 3 }));
    const shieldTrim = makeMesh('cauldron_splash_shield_trim', shieldTrimGeo, matBrass);
    shieldTrim.position.set(0, yTop + 0.195 * S, -L.rRim * 0.95);
    shieldTrim.rotation.y = Math.PI;
    cauldronOffset.add(shieldTrim);
    shieldTrimGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `cauldron_shield_stay_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.rRim * 0.56, yTop - 0.015 * S, -L.rRim * 0.80],
        [sx * L.rRim * 0.56, yTop + 0.15 * S, -L.rRim * 0.86],
        0.013 * S, matBrass, { parent: cauldronOffset, embed: 0.015 * S, radialSeg: 6 }
      );
    }
  }

  // --- 4. Tipping Ratchet & Lever Mechanism (lever_pivot on +X Trunnion) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.frameHalfW + 0.055 * S, L.trunnionY, 0], {
    role: 'tip_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: pourTilt
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [tiltRad, 0, 0] });

  const cogPts = makeCogPoints(10, 0.088 * S, 0.064 * S, 0.48);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetMesh = markNamedPart(makeMesh('lever_ratchet_gear', ratchetGeo, matBrass));
  leverOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  const armPts = [
    [0.018 * S, 0, 0],
    [0.042 * S, 0.10 * S, -0.14 * S],
    [0.048 * S, 0.24 * S, -0.26 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.015 * S], 12, 8);
  const leverArm = markNamedPart(makeMesh('lever_arm', armGeo, matIron));
  leverOffset.add(leverArm);
  armGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.006 * S], [0.026 * S, 0.04 * S],
    [0.024 * S, 0.12 * S], [0.028 * S, 0.155 * S], [0, 0.165 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matGrip));
  leverGrip.position.set(0.048 * S, 0.23 * S, -0.25 * S);
  leverGrip.rotation.x = -0.68;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // --- 5. Optional Side Oil Reserve Barrel & Ladle (-X Side, Ground-Resting, Sum-of-Radii Spaced) ---
  if (L.hasOilReserveBarrel) {
    const kegProfile = [
      [0, 0],
      [L.rKeg * 0.84, 0],
      [L.rKeg * 0.96, L.kegH * 0.24],
      [L.rKeg * 1.00, L.kegH * 0.50],
      [L.rKeg * 0.96, L.kegH * 0.76],
      [L.rKeg * 0.84, L.kegH],
      [L.rKeg * 0.74, L.kegH],
      [L.rKeg * 0.74, L.kegH - 0.022 * S],
      [0, L.kegH - 0.022 * S]
    ];
    const kegGeo = bakeConvexEdgeHighlight(makeLatheProfile(kegProfile, lodSeg(18, 12)));
    const kegMesh = markNamedPart(makeMesh('reserve_oil_barrel', kegGeo, matWood));
    kegMesh.position.set(L.kegX, 0, L.kegZ);
    animGroup.add(kegMesh);
    kegGeo.dispose();

    for (const [hi, hy, rHoop] of [[1, L.kegH * 0.22, L.rKeg * 0.965], [2, L.kegH * 0.78, L.rKeg * 0.965]]) {
      const hoop = makeMesh(`reserve_barrel_hoop_${hi}`, new THREE.TorusGeometry(rHoop, 0.011 * S, 6, 18), matIron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(L.kegX, hy, L.kegZ);
      animGroup.add(hoop);
    }

    const bungGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.028 * S], [0, 0.032 * S]], 10);
    const bung = makeMesh('reserve_barrel_bung', bungGeo, matBrass);
    bung.position.set(L.kegX + 0.03 * S, L.kegH - 0.022 * S, L.kegZ + 0.02 * S);
    animGroup.add(bung);
    bungGeo.dispose();

    // Long iron dipping ladle resting against the barrel rim
    makeStrutBetween(
      'reserve_oil_ladle_handle',
      [L.kegX - 0.04 * S, L.kegH - 0.015 * S, L.kegZ - 0.03 * S],
      [L.kegX - 0.11 * S, L.kegH + 0.26 * S, L.kegZ - 0.09 * S],
      0.010 * S, matIron, { parent: animGroup, radialSeg: 6 }
    );
    const ladleCupGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.012 * S], [0.048 * S, 0.044 * S], [0.038 * S, 0.044 * S], [0, 0.012 * S]], 12);
    const ladleCup = makeMesh('reserve_oil_ladle_cup', ladleCupGeo, matBrass);
    ladleCup.position.set(L.kegX - 0.04 * S, L.kegH - 0.022 * S, L.kegZ - 0.03 * S);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();
  }

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('interior_socket', cauldronOffset, [0, oilY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', cauldronOffset, [0, yTop + 0.01 * S, L.rRim * 1.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cauldron_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cauldronOffset, {
    name: 'col_cauldron_vessel',
    type: 'sphere',
    parentNode: cauldronOffset,
    layer: 'mechanism'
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