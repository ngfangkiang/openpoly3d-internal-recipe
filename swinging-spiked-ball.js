// Asset: swinging_spiked_ball | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Dungeon pendulum trap gantry with zeroed swinging spiked ball, forged chain, and release lever.
export const meta = {
  id: 'swinging_spiked_ball',
  name: 'Swinging Spiked Ball',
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
  affordances: ['placeable_floor', 'hazard_trap', 'kinetic_pendulum', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pendulum', 'spiked_ball', 'hazard', 'fantasy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Floor center beneath pendulum sweep for pressure plates, bait loot, or floor VFX',
    top_stack: 'Top center of overhead crossbeam for torches, banners, or warning runes',
    slot_1: 'Front face of spiked ball for impact sparks or motion trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'infernal_forge', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 2.00,
      max: 3.00,
      step: 0.10
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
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
      label: 'Crypt Iron Pendulum',
      values: { colorway: 'crypt_iron', accentColor: '', frameHeight: 2.45, hasGuardRails: true, swingAngle: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Corridor Trap',
      values: { colorway: 'crypt_iron', accentColor: '', frameHeight: 2.00, hasGuardRails: false, swingAngle: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Infernal Wrecker',
      values: { colorway: 'infernal_forge', accentColor: '#FF5A1F', frameHeight: 3.00, hasGuardRails: true, swingAngle: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Armed Trap',
      values: { colorway: 'infernal_forge', accentColor: '#00E5FF', frameHeight: 2.55, hasGuardRails: true, swingAngle: -0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sanctum Tall Gallows',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', frameHeight: 2.70, hasGuardRails: false, swingAngle: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_mounted_dart_trap',
    'spiked_floor_grate',
    'dungeon_iron_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'infernal_forge', 'gilded_sanctum'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.00, 3.00, 2.45);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasGuardRails, swingAngle, nightMode, scale: scaleVal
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
    crypt_iron:     { stone: '#737B87', timber: '#6E4A2D', iron: '#3A414C', steel: '#B4C0CC', brass: '#CFA049', rune: '#FF9E2C' },
    infernal_forge: { stone: '#4D4B52', timber: '#4B3228', iron: '#2A2E36', steel: '#A8B2BE', brass: '#C77D3E', rune: '#FF4B2B' },
    gilded_sanctum: { stone: '#8E8B82', timber: '#865A35', iron: '#434B57', steel: '#C4CED8', brass: '#E2B44B', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = frameHeight * S;
  const spanHalfX = 0.88 * S;
  const plinthW = 0.44 * S;
  const plinthD = 0.56 * S;
  const plinthH = 0.26 * S;
  const colW = 0.22 * S;
  const colD = 0.24 * S;
  const beamH = 0.24 * S;
  const beamD = 0.28 * S;
  const beamW = (spanHalfX * 2) + 0.58 * S;
  const beamY = totalH - beamH * 0.5;
  const beamTopY = totalH;
  const colH = beamY - plinthH + 0.04 * S;
  const axleY = beamY - beamH * 0.5 - 0.055 * S;
  const rBall = 0.27 * S;
  const spikeLen = 0.145 * S;
  const pendulumLen = Math.max(0.86 * S, axleY - (0.42 * S + rBall + spikeLen));
  const chainTopY = -0.10 * S;
  const chainBotY = -(pendulumLen - rBall - 0.065 * S);
  const leverY = plinthH + colH * 0.44;
  const rAxle = 0.052 * S;
  const rRivet = 0.015 * S;
  const rLinkTube = 0.019 * S;
  const rLeverGrip = 0.046 * S;

  const L = strictLayout({
    S, totalH, spanHalfX, plinthW, plinthD, plinthH,
    colW, colD, colH, beamH, beamD, beamW, beamY, beamTopY,
    axleY, rBall, spikeLen, pendulumLen, chainTopY, chainBotY,
    leverY, rAxle, rRivet, rLinkTube, rLeverGrip, hasGuardRails
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTimber = makeMat('mat_trap_timber', 'wood_natural', {
    color: pal.timber,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_timber) matByName.mat_trap_timber.color.set(p.timber);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(gHex);
      setDayEmissive(matByName.mat_trap_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_trap_rune, gHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 1, 2.35, 0.88)
  ));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(L.plinthW * 0.84, 0.075 * S, L.plinthD * 0.84, 0.018 * S, 1, 2.4, 0.90)
  ));
  const colGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.colW, L.colH, L.colD, 0.024 * S, 2, 2.35, 0.93)
  );
  const colBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.colW + 0.036 * S, 0.072 * S, L.colD + 0.036 * S, 0.012 * S, 1, 2.6)
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const pillarMeshes = { l: [], r: [] };
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.spanHalfX;
    const plinth = markNamedPart(makeMesh(`gantry_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    pillarMeshes[sideTag].push(plinth);

    const plinthCap = makeMesh(`gantry_plinth_cap_${sideTag}`, plinthCapGeo, matStone);
    plinthCap.position.set(px, L.plinthH + 0.032 * S, 0);
    animGroup.add(plinthCap);

    const col = markNamedPart(makeMesh(`gantry_pillar_${sideTag}`, colGeo, matTimber));
    col.position.set(px, L.plinthH + L.colH * 0.5 - 0.015 * S, 0);
    col.rotation.z = sx * (rand() - 0.5) * 0.012;
    animGroup.add(col);
    pillarMeshes[sideTag].push(col);

    for (const [bIdx, frac] of [[1, 0.16], [2, 0.54], [3, 0.86]]) {
      const bandY = L.plinthH + L.colH * frac;
      const band = makeMesh(`pillar_band_${sideTag}_${bIdx}`, colBandGeo, matIron);
      band.position.set(px, bandY, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`pillar_rivet_${sideTag}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px, bandY, sz * (L.colD * 0.5 + 0.020 * S));
        animGroup.add(riv);
      }
    }

    makeStrutBetween(
      `knee_brace_${sideTag}`,
      [px - sx * (L.colW * 0.35), L.beamY - L.beamH * 0.5 - 0.36 * S, 0],
      [px - sx * (0.42 * S), L.beamY - L.beamH * 0.35, 0],
      [0.038 * S, 0.034 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose();
  plinthCapGeo.dispose();
  colGeo.dispose();
  colBandGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.026 * S, 2, 2.35)
  );
  const beamMesh = markNamedPart(makeMesh('gantry_crossbeam', beamGeo, matTimber));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const endCapPts = [
    [-L.beamD * 0.54, -L.beamH * 0.56],
    [L.beamD * 0.54, -L.beamH * 0.56],
    [L.beamD * 0.48, L.beamH * 0.56],
    [-L.beamD * 0.48, L.beamH * 0.56]
  ];
  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endCapPts, 0.11 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const topStrapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.085 * S, L.beamH + 0.032 * S, L.beamD + 0.032 * S, 0.012 * S, 1, 2.5)
  );
  const shackleGeo = new THREE.TorusGeometry(0.052 * S, 0.014 * S, 8, 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`beam_endcap_${sideTag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.beamW * 0.5 - 0.035 * S), L.beamY, 0);
    animGroup.add(cap);

    const strap = makeMesh(`beam_strap_${sideTag}`, topStrapGeo, matIron);
    strap.position.set(sx * L.spanHalfX, L.beamY, 0);
    animGroup.add(strap);

    const ring = makeMesh(`beam_top_ring_${sideTag}`, shackleGeo, matBrass);
    ring.position.set(sx * L.spanHalfX, L.beamTopY + 0.036 * S, 0);
    animGroup.add(ring);
  }
  endCapGeo.dispose();
  topStrapGeo.dispose();
  shackleGeo.dispose();

  const bearingHousingGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.38 * S, L.beamH + 0.065 * S, L.beamD + 0.065 * S, 0.020 * S, 2, 2.45)
  );
  const bearingHousing = markNamedPart(makeMesh('bearing_housing', bearingHousingGeo, matIron));
  bearingHousing.position.set(0, L.beamY, 0);
  animGroup.add(bearingHousing);
  bearingHousingGeo.dispose();

  const topCrestGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.24 * S, 0.055 * S, 0.18 * S, 0.014 * S, 1, 2.5, 0.85)
  );
  const topCrest = makeMesh('bearing_top_crest', topCrestGeo, matBrass);
  topCrest.position.set(0, L.beamTopY + 0.045 * S, 0);
  animGroup.add(topCrest);
  topCrestGeo.dispose();

  const cheekPts = [
    [-0.105 * S, 0.08 * S],
    [0.105 * S, 0.08 * S],
    [0.085 * S, -0.105 * S],
    [0, -0.135 * S],
    [-0.085 * S, -0.105 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.042 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`trunnion_cheek_${tag}`, cheekGeo, matIron);
    cheek.position.set(sx * 0.125 * S, L.axleY + 0.045 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleSpan = 0.44 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [L.rAxle * 1.18, -axleSpan * 0.5],
    [L.rAxle * 1.18, -axleSpan * 0.42],
    [L.rAxle, -axleSpan * 0.40],
    [L.rAxle, axleSpan * 0.40],
    [L.rAxle * 1.18, axleSpan * 0.42],
    [L.rAxle * 1.18, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('pendulum_axle_shaft', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_trap_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = -2; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 48, h - 14);
      ctx2d.lineTo(i * 48 + 24, h - 14);
      ctx2d.lineTo(i * 48 + 46, 14);
      ctx2d.lineTo(i * 48 + 22, 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
    ctx2d.fillStyle = '#FFF0D6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAP', w * 0.5, h * 0.52, w * 0.50);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });

  for (const [tag, face] of [['f', '+z'], ['b', '-z']]) {
    mountSurfaceDecal(`bearing_emblem_${tag}`, bearingHousing, matHazardDecal, [0.28 * S, 0.105 * S], {
      face,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  if (L.hasGuardRails) {
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `side_buttress_${sideTag}`,
        [sx * (L.spanHalfX + L.plinthW * 0.36), L.plinthH * 0.55, 0],
        [sx * (L.spanHalfX + L.colW * 0.38), L.plinthH + L.colH * 0.42, 0],
        [0.036 * S, 0.028 * S],
        matIron,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, 0.145 * S, 0.105 * S, 0.52),
      0.042 * S, 0.008 * S,
      { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const ratchetWheel = markNamedPart(makeMesh('trap_ratchet_gear', cogGeo, matSteel));
    ratchetWheel.position.set(0.24 * S, L.axleY, 0);
    animGroup.add(ratchetWheel);
    cogGeo.dispose();

    const threshGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeRoundedBox(L.spanHalfX * 2 - L.plinthW * 0.72, 0.048 * S, 0.34 * S, 0.012 * S, 1, 2.5)
    ));
    const threshold = markNamedPart(makeMesh('floor_rune_threshold', threshGeo, matStone));
    threshold.position.set(0, 0.024 * S, 0);
    animGroup.add(threshold);
    threshGeo.dispose();

    const runeBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.spanHalfX * 1.15, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.6)
    );
    const runeBar = markNamedPart(makeMesh('floor_trigger_rune', runeBarGeo, matRune, false));
    runeBar.position.set(0, 0.049 * S, 0);
    animGroup.add(runeBar);
    runeBarGeo.dispose();
  }

  const leverBoxGeo = makeRecessedPanel(0.085 * S, 0.28 * S, 0.22 * S, 0.032 * S, 0.052 * S, 0.012 * S, { upAxis: '-x' });
  const leverBox = markNamedPart(makeMesh('lever_housing', leverBoxGeo, matIron));
  leverBox.position.set(-L.spanHalfX - L.colW * 0.5 - 0.032 * S, L.leverY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.spanHalfX - L.colW * 0.5 - 0.055 * S, L.leverY, 0], {
    role: 'trap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: (swingAngle + 1) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [swingAngle * 0.55, 0, 0] });

  makeStrutBetween('lever_arm', [0, 0, 0], [-0.075 * S, 0.34 * S, 0], [0.020 * S, 0.016 * S], matSteel, {
    embed: 0.018 * S, radialSeg: 8, parent: leverOffset
  });
  const leverCollarGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.032 * S], [0.022 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  const leverCollar = makeMesh('lever_grip_collar', leverCollarGeo, matBrass);
  leverCollar.position.set(-0.072 * S, 0.305 * S, 0);
  leverCollar.rotation.z = 0.21;
  leverOffset.add(leverCollar);
  leverCollarGeo.dispose();

  const leverGripGeo = makeSmoothBlob(L.rLeverGrip, { wSeg: 12, hSeg: 10, amp: 0.015, freq: 2.0, seed: 3 });
  const leverGrip = markNamedPart(makeMesh('lever_grip_orb', leverGripGeo, matRune, false));
  leverGrip.position.set(-0.080 * S, 0.365 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: (swingAngle + 1) * 0.5,
    idleMotion: { swayAmpDeg: 42, swayHz: 0.55 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [swingAngle * 0.85, 0, 0] });

  const yokeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.145 * S, 0.165 * S, 0.155 * S, 0.022 * S, 2, 2.4)
  );
  const yoke = markNamedPart(makeMesh('pendulum_axle_yoke', yokeGeo, matIron));
  yoke.position.set(0, -0.015 * S, 0);
  pendulumOffset.add(yoke);
  yokeGeo.dispose();

  const linkHalfH = 0.056 * S;
  const linkHalfW = 0.036 * S;
  const linkPts = [
    [-linkHalfW, -linkHalfH * 0.55, 0],
    [-linkHalfW, linkHalfH * 0.55, 0],
    [0, linkHalfH, 0],
    [linkHalfW, linkHalfH * 0.55, 0],
    [linkHalfW, -linkHalfH * 0.55, 0],
    [0, -linkHalfH, 0]
  ];
  const chainLinkGeo = makeTaperedTube(linkPts, L.rLinkTube, {
    closed: true, tubularSeg: 16, radialSeg: 7, profile: 'round'
  });

  const chainSpan = Math.abs(L.chainBotY - L.chainTopY);
  const linkPitch = 0.082 * S;
  const linkCount = Math.max(4, Math.round(chainSpan / linkPitch));
  const actualPitch = chainSpan / linkCount;
  for (let i = 0; i <= linkCount; i++) {
    const ly = L.chainTopY - i * actualPitch;
    const link = makeMesh(`chain_link_${i + 1}`, chainLinkGeo, i % 2 === 0 ? matIron : matSteel);
    link.position.set(0, ly, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    pendulumOffset.add(link);
  }
  chainLinkGeo.dispose();

  const ballY = -L.pendulumLen;
  const swivelGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.112 * S, 0.028 * S],
    [0.072 * S, 0.068 * S],
    [0.044 * S, 0.095 * S],
    [0, 0.105 * S]
  ], 12);
  const swivelCap = markNamedPart(makeMesh('ball_swivel_cap', swivelGeo, matBrass));
  swivelCap.position.set(0, ballY + L.rBall - 0.028 * S, 0);
  pendulumOffset.add(swivelCap);
  swivelGeo.dispose();

  const ballGeo = makeSmoothBlob(L.rBall, {
    wSeg: 18, hSeg: 14, amp: 0.018, freq: 2.6, seed: 11
  });
  const ballMesh = markNamedPart(makeMesh('spiked_ball_core', ballGeo, matIron));
  ballMesh.position.set(0, ballY, 0);
  pendulumOffset.add(ballMesh);
  ballGeo.dispose();

  const bandTorusGeo = new THREE.TorusGeometry(L.rBall + 0.008 * S, 0.022 * S, 8, 22);
  const eqBand = makeMesh('ball_band_equator', bandTorusGeo, matBrass);
  eqBand.rotation.x = Math.PI * 0.5;
  eqBand.position.set(0, ballY, 0);
  pendulumOffset.add(eqBand);

  const merBand = makeMesh('ball_band_meridian', bandTorusGeo, matBrass);
  merBand.rotation.y = Math.PI * 0.5;
  merBand.position.set(0, ballY, 0);
  pendulumOffset.add(merBand);
  bandTorusGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.064 * S, 0.018 * S],
    [0.044 * S, 0.032 * S],
    [0.022 * S, L.spikeLen * 0.62],
    [0.004 * S, L.spikeLen],
    [0, L.spikeLen]
  ], 6)));

  const upVec = new THREE.Vector3(0, 1, 0);
  const dirVec = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const spikeDirs = [[0, -1, 0]];
  for (let i = 0; i < 6; i++) {
    const az = (i * Math.PI * 2) / 6 + Math.PI / 6;
    spikeDirs.push([Math.cos(az), 0, Math.sin(az)]);
  }
  for (let i = 0; i < 6; i++) {
    const az = (i * Math.PI * 2) / 6;
    const elUp = 0.72;
    const cUp = Math.cos(elUp);
    spikeDirs.push([Math.cos(az) * cUp, Math.sin(elUp), Math.sin(az) * cUp]);
    spikeDirs.push([Math.cos(az) * cUp, -Math.sin(elUp), Math.sin(az) * cUp]);
  }

  for (const [sIdx, [dx, dy, dz]] of spikeDirs.entries()) {
    dirVec.set(dx, dy, dz).normalize();
    quat.setFromUnitVectors(upVec, dirVec);
    const spike = makeMesh(`ball_spike_${sIdx + 1}`, spikeGeo, matSteel);
    const mountR = L.rBall - 0.022 * S;
    spike.position.set(dirVec.x * mountR, ballY + dirVec.y * mountR, dirVec.z * mountR);
    spike.quaternion.copy(quat);
    pendulumOffset.add(spike);
  }
  spikeGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, 12);
  const studGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const [mIdx, [nx, nz, ry]] of [[1, [0, 1, 0]], [2, [0, -1, Math.PI]], [3, [1, 0, Math.PI * 0.5]], [4, [-1, 0, -Math.PI * 0.5]]]) {
    const bezel = makeMesh(`ball_rune_bezel_${mIdx}`, bezelGeo, matBrass);
    bezel.position.set(nx * (L.rBall + 0.008 * S), ballY, nz * (L.rBall + 0.008 * S));
    bezel.rotation.y = ry;
    pendulumOffset.add(bezel);

    const gem = makeMesh(`ball_rune_gem_${mIdx}`, studGemGeo, matRune, false);
    gem.position.set(nx * (L.rBall + 0.016 * S), ballY, nz * (L.rBall + 0.016 * S));
    pendulumOffset.add(gem);
  }
  bezelGeo.dispose();
  studGemGeo.dispose();
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.hasGuardRails ? 0.052 * S : 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamTopY + 0.072 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', pendulumOffset, [0, ballY, L.rBall + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });

  addAutoCollider(pillarMeshes.l, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarMeshes.r, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider([beamMesh, bearingHousing], { name: 'col_crossbeam', type: 'box', parentNode: animGroup, layer: 'prop' });
  addCollider({
    name: 'col_spiked_ball',
    type: 'sphere',
    parentNode: pendulumOffset,
    center: [0, ballY, 0],
    radius: L.rBall + L.spikeLen * 0.78,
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