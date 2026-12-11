// Asset: sunken_brass_cannon | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Sunken 18th-century brass naval cannon on stepped timber carriage over a coral seabed diorama.
// Rig: static_diorama (bottom-only alignment) | Sockets: muzzle_fx, top_stack, tile_center.

export const meta = {
  id: 'sunken_brass_cannon',
  name: 'Sunken Brass Cannon',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'underwater_landmark', 'customizable_colorway', 'night_bioluminescence'],
  sceneTags: ['underwater', 'cannon', 'brass', 'shipwreck', 'pirate', 'coral', 'reef', 'maritime', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    muzzle_fx: 'Center of cannon muzzle bore for bubble streams or arcane underwater VFX',
    top_stack: 'Upper breech crown of the brass cannon for small props or pickups',
    tile_center: 'Seabed diorama center anchor for ambient underwater status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_brass',
      options: ['verdigris_brass', 'gilded_galleon', 'abyssal_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.65,
      step: 0.10
    },
    hasCoralAndKelp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cannonballCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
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
      label: 'Verdigris Sunken Cannon',
      values: { colorway: 'verdigris_brass', accentColor: '', barrelLength: 1.35, hasCoralAndKelp: true, cannonballCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Deck Swivel Cannon',
      values: { colorway: 'abyssal_bronze', accentColor: '', barrelLength: 1.05, hasCoralAndKelp: false, cannonballCount: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Galleon Reef Cannon',
      values: { colorway: 'gilded_galleon', accentColor: '', barrelLength: 1.65, hasCoralAndKelp: true, cannonballCount: 6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyssal Cannon',
      values: { colorway: 'abyssal_bronze', accentColor: '#00E5FF', barrelLength: 1.45, hasCoralAndKelp: true, cannonballCount: 3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Salvaged Broadside Cannon',
      values: { colorway: 'gilded_galleon', accentColor: '#FF9E2C', barrelLength: 1.55, hasCoralAndKelp: false, cannonballCount: 4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sunken_ship_anchor',
    'coral_encrusted_chest',
    'abyssal_kelp_cluster',
    'barnacle_ship_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_brass', 'gilded_galleon', 'abyssal_bronze'], 'verdigris_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 1.05, 1.65, 1.35);
  const hasCoralAndKelp = options.hasCoralAndKelp !== undefined ? Boolean(options.hasCoralAndKelp) : true;
  const cannonballCount = clampInt(options.cannonballCount, 0, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasCoralAndKelp, cannonballCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    verdigris_brass: {
      brass: '#C99B42', verdigris: '#4C9A8A', wood: '#5E4330', iron: '#3A424D',
      sand: '#D9BC84', rock: '#5C6773', coral: '#E86A58', kelp: '#2F7D57', glow: '#00E5FF'
    },
    gilded_galleon: {
      brass: '#E2B44C', verdigris: '#58A892', wood: '#70492B', iron: '#443E3B',
      sand: '#E4C992', rock: '#69727A', coral: '#F07D5A', kelp: '#3B8C5A', glow: '#FF9E2C'
    },
    abyssal_bronze: {
      brass: '#9E7438', verdigris: '#3A7F78', wood: '#46362C', iron: '#2F3640',
      sand: '#B8A682', rock: '#475361', coral: '#C85278', kelp: '#246652', glow: '#40F0FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    plinthW: 1.56 * S,
    plinthH: 0.22 * S,
    plinthD: (barrelLength + 0.56) * S,
    barrelLen: barrelLength * S,
    rBreech: 0.165 * S,
    rMuzzle: 0.115 * S,
    rTrunnion: 0.044 * S,
    carriageW: 0.56 * S,
    cheekThick: 0.088 * S,
    cheekH: 0.44 * S,
    cheekLen: Math.min(barrelLength * 0.72, 1.05) * S,
    rWheel: 0.125 * S,
    wheelThick: 0.072 * S,
    barrelY: 0.47 * S,
    barrelPitchRad: 0.18,
    rBall: 0.072 * S,
    rBarnacle: 0.026 * S,
    rPearl: 0.028 * S,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matSand = makeMat('mat_seabed_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, aoBottom: 0.58 });
  const matRock = makeMat('mat_seabed_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.03, aoBottom: 0.52 });
  const matWood = makeMat('mat_carriage_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matVerdigris = makeMat('mat_brass_verdigris', 'secondary_trim', { color: pal.verdigris, roughness: 0.72, metalness: 0.14, microKind: 'stone' });
  const matCoral = makeMat('mat_reef_coral', 'organic_skin', { color: pal.coral, roughness: 0.66, metalness: 0.02, microKind: 'scales' });
  const matKelp = makeMat('mat_sea_kelp', 'cloth_accent', { color: pal.kelp, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold' });
  const matIron = makeMat('mat_cannon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle' });
  const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle' });
  const matBioGlow = makeMat('mat_bio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
    if (matByName.mat_seabed_rock) matByName.mat_seabed_rock.color.set(p.rock);
    if (matByName.mat_carriage_wood) matByName.mat_carriage_wood.color.set(p.wood);
    if (matByName.mat_brass_verdigris) matByName.mat_brass_verdigris.color.set(p.verdigris);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
    if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
    if (matByName.mat_bio_glow) {
      matByName.mat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bio_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bio_glow, gHex, 1.45);
    }
  });

  // 1. Seabed Diorama Plinth & Sand Mounds (flat floor-resting base at y >= 0)
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.075 * S, 2, L.smoothness, 0.90);
  const plinthMesh = markNamedPart(makeMesh('seabed_plinth', plinthGeo, matSand));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sandDriftGeo = makeSmoothBlob(0.36 * S, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.4, scaleX: 1.45, scaleY: 0.34, scaleZ: 1.25, seed: 11 });
  const driftA = makeMesh('seabed_sand_drift_l', sandDriftGeo, matSand);
  driftA.position.set(-0.24 * S, L.plinthH * 0.84, -0.14 * S);
  const driftB = makeMesh('seabed_sand_drift_r', sandDriftGeo, matSand);
  driftB.position.set(0.26 * S, L.plinthH * 0.78, 0.16 * S);
  driftB.rotation.y = 0.85;
  animGroup.add(driftA, driftB);
  sandDriftGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 19 })));
  for (const [ri, rx, ry, rz, rs, rotY] of [
    [1, -L.plinthW * 0.34, L.plinthH * 0.82, -L.plinthD * 0.28, 1.15, 0.4],
    [2, L.plinthW * 0.32, L.plinthH * 0.76, -L.plinthD * 0.32, 0.92, 1.7],
    [3, -L.plinthW * 0.30, L.plinthH * 0.74, L.plinthD * 0.26, 0.78, 2.6]
  ]) {
    const rk = makeMesh(`seabed_rock_${ri}`, rockGeo, matRock);
    rk.position.set(rx, ry, rz);
    rk.scale.setScalar(rs);
    rk.rotation.set(0.08 * ri, rotY, -0.06 * ri);
    animGroup.add(rk);
  }
  rockGeo.dispose();

  // 2. Sunken Naval Timber Carriage (partially listed into the sand mound)
  const carriageOffset = makeOffsetGroup(animGroup, 'carriage_sunken_offset', {
    rot: [0.035, 0.06, -0.055],
    pos: [0, L.plinthH * 0.72, -0.04 * S]
  });

  const halfCL = L.cheekLen * 0.5;
  const cheekPts = [
    [-halfCL, 0],
    [halfCL, 0],
    [halfCL, L.cheekH],
    [halfCL * 0.30, L.cheekH],
    [halfCL * 0.24, L.cheekH * 0.80],
    [-halfCL * 0.16, L.cheekH * 0.80],
    [-halfCL * 0.22, L.cheekH * 0.62],
    [-halfCL * 0.58, L.cheekH * 0.62],
    [-halfCL * 0.64, L.cheekH * 0.42],
    [-halfCL, L.cheekH * 0.42]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const cheekX = L.carriageW * 0.5 - L.cheekThick * 0.5;
  for (const sgn of [-1, 1]) {
    const ch = markNamedPart(makeMesh(`carriage_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    ch.position.set(sgn * cheekX, L.rWheel * 0.72, 0);
    carriageOffset.add(ch);
  }
  cheekGeo.dispose();

  const innerSpan = L.carriageW - L.cheekThick * 1.4;
  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, L.cheekH * 0.56, 0.11 * S, 0.014 * S, 2, 2.5));
  const frontTransom = markNamedPart(makeMesh('carriage_front_transom', transomGeo, matWood));
  frontTransom.position.set(0, L.rWheel * 0.72 + L.cheekH * 0.34, halfCL - 0.09 * S);
  carriageOffset.add(frontTransom);
  transomGeo.dispose();

  const rearStoolGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, 0.085 * S, L.cheekLen * 0.66, 0.012 * S, 2, 2.5));
  const rearStool = makeMesh('carriage_stool_bed', rearStoolGeo, matWood);
  rearStool.position.set(0, L.rWheel * 0.72 + 0.095 * S, -halfCL * 0.16);
  carriageOffset.add(rearStool);
  rearStoolGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.14 * S, 0], [0.14 * S, 0.032 * S], [-0.14 * S, 0.105 * S]],
    innerSpan * 0.52, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const quoinMesh = makeMesh('carriage_elevation_quoin', quoinGeo, matWood);
  quoinMesh.position.set(0, L.rWheel * 0.72 + 0.132 * S, -halfCL * 0.42);
  carriageOffset.add(quoinMesh);
  quoinGeo.dispose();

  // Maritime Anchor Crest Decal on Front Transom
  const matAnchorCrest = makeCanvasDecal('mat_cannon_anchor_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#3A281A',
      primaryColor: '#E2B44C',
      accentColor: '#4C9A8A'
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.24, clipCircle: true });
  mountSurfaceDecal('carriage_transom_crest', frontTransom, matAnchorCrest, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: carriageOffset
  });

  // 4 Chunky Naval Truck Wheels & Axles
  const halfWT = L.wheelThick * 0.5;
  const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfWT],
    [L.rWheel * 0.34, -halfWT],
    [L.rWheel * 0.42, -halfWT * 0.78],
    [L.rWheel * 0.88, -halfWT * 0.82],
    [L.rWheel, -halfWT * 0.65],
    [L.rWheel, halfWT * 0.65],
    [L.rWheel * 0.88, halfWT * 0.82],
    [L.rWheel * 0.42, halfWT * 0.78],
    [L.rWheel * 0.34, halfWT],
    [0, halfWT]
  ], 18));
  const hubCapGeo = makeRoundedBox(0.032 * S, 0.052 * S, 0.052 * S, 0.008 * S, 1, 2.8);
  const axleZFront = halfCL * 0.62;
  const axleZRear = -halfCL * 0.58;
  const wheelTrackX = L.carriageW * 0.5 + L.wheelThick * 0.42;

  for (const [aTag, az] of [['front', axleZFront], ['rear', axleZRear]]) {
    makeStrutBetween(
      `carriage_axle_${aTag}`,
      [-wheelTrackX - 0.02 * S, L.rWheel * 0.92, az],
      [wheelTrackX + 0.02 * S, L.rWheel * 0.92, az],
      0.042 * S,
      matWood,
      { parent: carriageOffset, embed: 0.015 * S, radialSeg: 10 }
    );
    for (const sgn of [-1, 1]) {
      const wMesh = makeMesh(`carriage_wheel_${aTag}_${sgn > 0 ? 'l' : 'r'}`, wheelGeo, matWood);
      wMesh.rotation.z = Math.PI * 0.5;
      wMesh.position.set(sgn * wheelTrackX, L.rWheel * 0.92, az);
      carriageOffset.add(wMesh);

      const hub = makeMesh(`carriage_linchpin_${aTag}_${sgn > 0 ? 'l' : 'r'}`, hubCapGeo, matIron);
      hub.position.set(sgn * (wheelTrackX + halfWT + 0.012 * S), L.rWheel * 0.92, az);
      carriageOffset.add(hub);
    }
  }
  wheelGeo.dispose();
  hubCapGeo.dispose();

  // Iron Ring-Bolts & Side Straps (detailing both sides and back_34)
  const ringGeo = new THREE.TorusGeometry(0.038 * S, 0.010 * S, 8, 14);
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const sideRing = makeMesh(`carriage_breech_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(sgn * (L.carriageW * 0.5 + 0.012 * S), L.rWheel * 0.72 + L.cheekH * 0.44, -halfCL * 0.44);
    carriageOffset.add(sideRing);

    const rearBolt = makeMesh(`carriage_rear_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron);
    rearBolt.position.set(sgn * cheekX, L.rWheel * 0.72 + L.cheekH * 0.26, -halfCL - 0.008 * S);
    carriageOffset.add(rearBolt);

    const capSquare = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick + 0.018 * S, 0.042 * S, 0.14 * S, 0.008 * S, 1, 2.8)), matIron);
    capSquare.position.set(sgn * cheekX, L.rWheel * 0.72 + L.cheekH + 0.018 * S, halfCL * 0.48);
    carriageOffset.add(capSquare);
  }
  ringGeo.dispose();
  boltGeo.dispose();

  // 3. Hero Sculpted Brass Cannon Barrel (Watertight Lathe with Hollowed Bore)
  const barrelGroup = makeOffsetGroup(carriageOffset, 'cannon_barrel_offset', {
    rot: [-L.barrelPitchRad, 0, 0],
    pos: [0, L.barrelY, halfCL * 0.48]
  });

  const bLen = L.barrelLen;
  const rB = L.rBreech;
  const rM = L.rMuzzle;
  const barrelProfile = [
    [0, -bLen * 0.56],
    [rB * 0.34, -bLen * 0.55],
    [rB * 0.42, -bLen * 0.51],
    [rB * 0.24, -bLen * 0.47],
    [rB * 0.68, -bLen * 0.44],
    [rB * 1.06, -bLen * 0.42],
    [rB * 1.12, -bLen * 0.39],
    [rB * 1.00, -bLen * 0.37],
    [rB * 0.96, -bLen * 0.14],
    [rB * 1.02, -bLen * 0.11],
    [rB * 0.90, -bLen * 0.09],
    [rB * 0.85, bLen * 0.14],
    [rB * 0.91, bLen * 0.16],
    [rB * 0.80, bLen * 0.18],
    [rM * 0.96, bLen * 0.40],
    [rM * 1.08, bLen * 0.42],
    [rM * 1.24, bLen * 0.47],
    [rM * 1.16, bLen * 0.50],
    [rM * 0.56, bLen * 0.50],
    [rM * 0.52, bLen * 0.18],
    [0, bLen * 0.18]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 24);
  const barrelMesh = markNamedPart(makeMesh('cannon_brass_barrel', barrelGeo, matBrass));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Trunnions & Verdigris Patina Collars
  makeStrutBetween(
    'cannon_trunnion_shaft',
    [-cheekX - 0.03 * S, 0, 0],
    [cheekX + 0.03 * S, 0, 0],
    L.rTrunnion,
    matBrass,
    { parent: barrelGroup, embed: 0.01 * S, radialSeg: 12 }
  );

  const patinaBandGeo = new THREE.TorusGeometry(rB * 0.95, 0.016 * S, 8, 20);
  const patinaRear = makeMesh('cannon_verdigris_band_rear', patinaBandGeo, matVerdigris);
  patinaRear.position.set(0, 0, -bLen * 0.38);
  const patinaMid = makeMesh('cannon_verdigris_band_mid', new THREE.TorusGeometry(rB * 0.84, 0.014 * S, 8, 20), matVerdigris);
  patinaMid.position.set(0, 0, bLen * 0.15);
  barrelGroup.add(patinaRear, patinaMid);
  patinaBandGeo.dispose();

  const ventApron = makeMesh('cannon_touchhole_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.092 * S, 0.006 * S, 1, 2.8)), matVerdigris);
  ventApron.position.set(0, rB * 0.98, -bLen * 0.31);
  barrelGroup.add(ventApron);

  // 4. Optional Coral Reef, Kelp, Barnacles, Anchor Chain & Bioluminescent Polyps
  if (hasCoralAndKelp) {
    const coralMainGeo = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [0.02 * S, 0.28 * S, 0.02 * S], r: [0.095 * S, 0.062 * S] },
      { op: 'add', a: [0, 0.10 * S, 0], b: [-0.15 * S, 0.29 * S, 0.08 * S], r: [0.068 * S, 0.046 * S] },
      { op: 'add', a: [0, 0.12 * S, 0], b: [0.14 * S, 0.25 * S, -0.07 * S], r: [0.064 * S, 0.044 * S] },
      { op: 'add', a: [-0.08 * S, 0.18 * S, 0.04 * S], b: [-0.12 * S, 0.35 * S, -0.05 * S], r: [0.048 * S, 0.034 * S] },
      { op: 'sub', pos: [-0.04 * S, 0.18 * S, 0.08 * S], r: 0.036 * S }
    ], { resolution: 18, blend: 0.05 * S, noiseAmp: 0.012 * S, seed: 23 });
    const coralMain = markNamedPart(makeMesh('seabed_coral_cluster_l', coralMainGeo, matCoral));
    coralMain.position.set(-L.plinthW * 0.32, L.plinthH * 0.78, L.plinthD * 0.08);
    animGroup.add(coralMain);
    coralMainGeo.dispose();

    const coralRearGeo = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [0.06 * S, 0.22 * S, -0.04 * S], r: [0.078 * S, 0.048 * S] },
      { op: 'add', a: [0.02 * S, 0.08 * S, 0], b: [-0.09 * S, 0.24 * S, 0.06 * S], r: [0.055 * S, 0.038 * S] }
    ], { resolution: 16, blend: 0.04 * S, noiseAmp: 0.010 * S, seed: 31 });
    const coralRear = makeMesh('seabed_coral_cluster_r', coralRearGeo, matCoral);
    coralRear.position.set(L.plinthW * 0.28, L.plinthH * 0.78, -L.plinthD * 0.24);
    coralRear.rotation.y = -0.65;
    animGroup.add(coralRear);
    coralRearGeo.dispose();

    // Swaying Kelp Fronds framing back-right silhouette
    const kelpDefs = [
      { id: '1', base: [L.plinthW * 0.26, L.plinthH * 0.76, -L.plinthD * 0.28], h: 0.68 * S, dx: 0.09 * S, dz: -0.05 * S },
      { id: '2', base: [L.plinthW * 0.34, L.plinthH * 0.76, -L.plinthD * 0.16], h: 0.54 * S, dx: -0.07 * S, dz: 0.06 * S },
      { id: '3', base: [-L.plinthW * 0.34, L.plinthH * 0.76, -L.plinthD * 0.22], h: 0.50 * S, dx: -0.06 * S, dz: -0.04 * S }
    ];
    for (const kd of kelpDefs) {
      const [bx, by, bz] = kd.base;
      const kGeo = makeTaperedTube(
        [
          [bx, by, bz],
          [bx + kd.dx * 0.4, by + kd.h * 0.36, bz + kd.dz * 0.5],
          [bx - kd.dx * 0.3, by + kd.h * 0.72, bz - kd.dz * 0.3],
          [bx + kd.dx * 0.6, by + kd.h, bz + kd.dz * 0.6]
        ],
        [0.036 * S, 0.052 * S, 0.040 * S, 0.008 * S],
        10, 6, { profile: 'ribbon', aspect: 0.26, normalHint: [0, 0, 1] }
      );
      animGroup.add(makeMesh(`seabed_kelp_${kd.id}`, kGeo, matKelp));
      kGeo.dispose();
    }

    // Barnacle Clusters embedded on lower brass barrel and front cheek
    const barnacleGeo = makeLatheProfile([
      [0, 0],
      [L.rBarnacle, 0],
      [L.rBarnacle * 0.68, L.rBarnacle * 0.95],
      [L.rBarnacle * 0.32, L.rBarnacle * 0.95],
      [0, L.rBarnacle * 0.45]
    ], 8);
    const barnacleSpots = [
      [1, -rB * 0.86, 0.02 * S, -bLen * 0.22, 0, 0, Math.PI * 0.52, 1.0],
      [2, -rB * 0.78, 0.08 * S, bLen * 0.06, 0, 0, Math.PI * 0.38, 0.85],
      [3, rB * 0.72, -0.04 * S, bLen * 0.26, 0, 0, -Math.PI * 0.58, 0.92],
      [4, -rB * 0.64, 0.06 * S, bLen * 0.32, 0, 0, Math.PI * 0.42, 0.75]
    ];
    for (const [bi, bx, by, bz, rx, ry, rz, bs] of barnacleSpots) {
      const bm = makeMesh(`barrel_barnacle_${bi}`, barnacleGeo, matVerdigris);
      bm.position.set(bx, by, bz);
      bm.rotation.set(rx, ry, rz);
      bm.scale.setScalar(bs);
      barrelGroup.add(bm);
    }
    barnacleGeo.dispose();

    // Draped Rusted Anchor Chain from Rear Breech to Seabed
    const chainGeo = makeTaperedTube([
      [0, L.barrelY - 0.04 * S, -bLen * 0.44],
      [-0.14 * S, L.plinthH + 0.18 * S, -L.plinthD * 0.26],
      [-0.24 * S, L.plinthH * 0.94, -L.plinthD * 0.36],
      [-0.08 * S, L.plinthH * 0.90, -L.plinthD * 0.41]
    ], 0.022 * S, 12, 6, { profile: 'round' });
    const chainMesh = markNamedPart(makeMesh('sunken_anchor_chain', chainGeo, matIron));
    animGroup.add(chainMesh);
    chainGeo.dispose();

    // Bioluminescent Sea Anemone Polyps (localized <= 10% accent for nightMode)
    const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPearl, 1)));
    const pearlCoords = [
      [1, -L.plinthW * 0.34, L.plinthH + 0.14 * S, L.plinthD * 0.14, 1.0],
      [2, -L.plinthW * 0.24, L.plinthH + 0.08 * S, L.plinthD * 0.18, 0.78],
      [3, L.plinthW * 0.26, L.plinthH + 0.12 * S, -L.plinthD * 0.20, 0.88],
      [4, -L.plinthW * 0.22, L.plinthH + 0.09 * S, -L.plinthD * 0.26, 0.72]
    ];
    for (const [pi, px, py, pz, ps] of pearlCoords) {
      const pm = makeMesh(`bio_polyp_${pi}`, pearlGeo, matBioGlow, false);
      pm.position.set(px, py, pz);
      pm.scale.setScalar(ps);
      pm.rotation.set(0.3 * pi, 0.8 * pi, 0.2 * pi);
      animGroup.add(pm);
    }
    pearlGeo.dispose();
  }

  // 5. Optional Corroded Iron Cannonball Pyramid Stack (Analytical Sum-of-Radii Packing)
  if (cannonballCount > 0) {
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 12, hSeg: 8, amp: 0.025, freq: 3.2, seed: 41 });
    const stackCx = L.plinthW * 0.27;
    const stackCz = L.plinthD * 0.24;
    const yBase = L.plinthH * 0.88 + L.rBall * 0.78;
    const sp = L.rBall * 2.04;
    const triH = sp * Math.sqrt(3) * 0.5;
    const layer2Y = yBase + L.rBall * Math.sqrt(8 / 3);

    const ballPositions = [
      [stackCx - sp * 0.5, yBase, stackCz + triH * 0.33],
      [stackCx + sp * 0.5, yBase, stackCz + triH * 0.33],
      [stackCx, yBase, stackCz - triH * 0.67],
      [stackCx, layer2Y, stackCz],
      [stackCx - sp * 1.02, yBase - 0.01 * S, stackCz - triH * 0.42],
      [stackCx + sp * 0.96, yBase - 0.01 * S, stackCz - triH * 0.52]
    ];
    for (let i = 0; i < cannonballCount; i++) {
      const [bx, by, bz] = ballPositions[i];
      const ball = makeMesh(`cannonball_${i + 1}`, ballGeo, matIron);
      ball.position.set(bx, by, bz);
      ball.rotation.set(rand() * 1.5, rand() * 3.1, rand() * 1.5);
      animGroup.add(ball);
    }
    ballGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Colliders
  addSocket('muzzle_fx', barrelGroup, [0, 0, bLen * 0.51], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', barrelGroup, [0, rB * 1.02, -bLen * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_seabed_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_cannon_assembly',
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