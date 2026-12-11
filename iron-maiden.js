// Asset: iron_maiden | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'iron_maiden',
  name: 'Dungeon Iron Maiden',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'dungeon_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'iron_maiden', 'sarcophagus', 'gothic', 'trap', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hollow iron chamber for relics, status VFX, or dungeon props',
    slot_1: 'Interior floor deck anchor for upright artifacts or loot pickups',
    top_stack: 'Crown apex above the gothic finial for floating runes or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'gilded_inquisitor', 'verdigris_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.65,
      max: 2.30,
      step: 0.05
    },
    hasInteriorSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.30,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Iron Maiden',
      values: { colorway: 'crypt_iron', accentColor: '', bodyHeight: 1.95, hasInteriorSpikes: true, hasSideSconces: true, openAmount: 0.30, nightMode: false }
    },
    compact_min: {
      label: 'Sealed Verdigris Casket',
      values: { colorway: 'verdigris_relic', accentColor: '', bodyHeight: 1.65, hasInteriorSpikes: false, hasSideSconces: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Inquisitor',
      values: { colorway: 'gilded_inquisitor', accentColor: '', bodyHeight: 2.30, hasInteriorSpikes: true, hasSideSconces: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Arcane Maiden',
      values: { colorway: 'crypt_iron', accentColor: '#FF3B6B', bodyHeight: 2.00, hasInteriorSpikes: true, hasSideSconces: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Reliquary Chamber',
      values: { colorway: 'verdigris_relic', accentColor: '#00E5FF', bodyHeight: 1.85, hasInteriorSpikes: false, hasSideSconces: true, openAmount: 0.70, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_shackle_chains',
    'gothic_wall_brazier',
    'iron_dungeon_cage',
    'stone_crypt_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'gilded_inquisitor', 'verdigris_relic'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 1.65, 2.30, 1.95);
  const hasInteriorSpikes = options.hasInteriorSpikes !== undefined ? Boolean(options.hasInteriorSpikes) : true;
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasInteriorSpikes, hasSideSconces, openAmount, nightMode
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
    crypt_iron:        { iron: '#3A414A', trim: '#8E99A8', steel: '#B8C4D0', stone: '#525964', velvet: '#6B2230', rune: '#FF9E2C' },
    gilded_inquisitor: { iron: '#2F333B', trim: '#D4A24C', steel: '#C6CED8', stone: '#686E78', velvet: '#7D1E2E', rune: '#FF3B6B' },
    verdigris_relic:   { iron: '#3B5450', trim: '#B89B64', steel: '#9FB3B0', stone: '#626B6A', velvet: '#4A2C40', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = bodyHeight / 1.95;
  const plinthH = 0.14 * S;
  const plinthW = 0.88 * S;
  const plinthD = 0.68 * S;
  const chamberH = 1.63 * S;
  const shoulderY = chamberH * 0.74;
  const halfW = 0.33 * S;
  const halfWTop = 0.19 * S;
  const cavityD = 0.36 * S;
  const wallT = 0.048 * S;
  const doorT = 0.044 * S;
  const crownH = 0.18 * S;
  const hingeZ = cavityD * 0.5;
  const doorMidY = plinthH + chamberH * 0.5;
  const rSpike = 0.017 * S;
  const spikeLen = 0.112 * S;
  const rHinge = 0.019 * S;
  const rRing = 0.042 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, chamberH, shoulderY, halfW, halfWTop,
    cavityD, wallT, doorT, crownH, hingeZ, doorMidY, rSpike, spikeLen, rHinge, rRing,
    hasInteriorSpikes, hasSideSconces
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matIron = makeMat('mat_maiden_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_maiden_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_maiden_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_maiden_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_maiden_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_maiden_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_maiden_iron) matByName.mat_maiden_iron.color.set(p.iron);
    if (matByName.mat_maiden_trim) matByName.mat_maiden_trim.color.set(p.trim);
    if (matByName.mat_maiden_steel) matByName.mat_maiden_steel.color.set(p.steel);
    if (matByName.mat_maiden_stone) matByName.mat_maiden_stone.color.set(p.stone);
    if (matByName.mat_maiden_velvet) matByName.mat_maiden_velvet.color.set(p.velvet);
    if (matByName.mat_maiden_rune) {
      matByName.mat_maiden_rune.color.set(gHex);
      setDayEmissive(matByName.mat_maiden_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_maiden_rune, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Iron Anchor Clamps
  const plinthLowH = L.plinthH * 0.62;
  const plinthUpH = L.plinthH - plinthLowH;
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, plinthLowH, L.plinthD, 0.018 * S, 2, smoothVal));
  const plinthLowMesh = markNamedPart(makeMesh('maiden_plinth_base', plinthLowGeo, matStone));
  plinthLowMesh.position.set(0, plinthLowH * 0.5, 0);
  animGroup.add(plinthLowMesh);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.08 * S, plinthUpH, L.plinthD - 0.08 * S, 0.014 * S, 2, smoothVal));
  const plinthUpMesh = markNamedPart(makeMesh('maiden_plinth_cap', plinthUpGeo, matStone));
  plinthUpMesh.position.set(0, plinthLowH + plinthUpH * 0.5, 0);
  animGroup.add(plinthUpMesh);
  plinthUpGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, plinthLowH + 0.012 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`plinth_clamp_${tag}`, clampGeo, matTrim);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), plinthLowH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(clampMesh);
      const boltMesh = makeMesh(`plinth_bolt_${tag}`, boltGeo, matSteel);
      boltMesh.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), plinthLowH + 0.012 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(boltMesh);
    }
  }
  clampGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_maiden_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E8D5A3';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON MAIDEN', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthLowMesh, matPlaqueDecal, [0.34 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hollow Sarcophagus Back Shell & Interior Cavity (aoOccluder = false)
  const backProfile = [
    [-L.halfW, 0],
    [L.halfW, 0],
    [L.halfW, L.shoulderY],
    [L.halfWTop, L.chamberH],
    [-L.halfWTop, L.chamberH],
    [-L.halfW, L.shoulderY]
  ];
  const backWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backProfile, L.wallT, 0.010 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const backWallMesh = markNamedPart(makeMesh('maiden_back_wall', backWallGeo, matIron));
  backWallMesh.position.set(0, L.plinthH, -L.cavityD * 0.5 - L.wallT * 0.5);
  backWallMesh.userData.aoOccluder = false;
  animGroup.add(backWallMesh);
  backWallGeo.dispose();

  const floorDeckGeo = makeRoundedBox(L.halfW * 2 - L.wallT * 1.6, 0.028 * S, L.cavityD - 0.012 * S, 0.006 * S, 1, 2.4);
  const floorDeckMesh = makeMesh('maiden_interior_floor', floorDeckGeo, matIron);
  floorDeckMesh.position.set(0, L.plinthH + 0.014 * S, 0);
  floorDeckMesh.userData.aoOccluder = false;
  animGroup.add(floorDeckMesh);
  floorDeckGeo.dispose();

  const velvetProfile = [
    [-(L.halfW - L.wallT - 0.016 * S), 0.028 * S],
    [L.halfW - L.wallT - 0.016 * S, 0.028 * S],
    [L.halfW - L.wallT - 0.016 * S, L.shoulderY - 0.018 * S],
    [L.halfWTop - 0.024 * S, L.chamberH - 0.028 * S],
    [-(L.halfWTop - 0.024 * S), L.chamberH - 0.028 * S],
    [-(L.halfW - L.wallT - 0.016 * S), L.shoulderY - 0.018 * S]
  ];
  const velvetGeo = makeBeveledExtrude(velvetProfile, 0.018 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
  });
  const velvetMesh = markNamedPart(makeMesh('maiden_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.plinthH, -L.cavityD * 0.5 + 0.012 * S);
  velvetMesh.userData.aoOccluder = false;
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.shoulderY, L.cavityD + 0.016 * S, 0.008 * S, 1, 2.4));
  const cheekDx = L.halfW - L.halfWTop;
  const cheekDy = L.chamberH - L.shoulderY;
  const cheekLen = Math.hypot(cheekDx, cheekDy) + 0.022 * S;
  const cheekAng = Math.atan2(cheekDx, cheekDy);
  const cheekWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, cheekLen, L.cavityD + 0.016 * S, 0.008 * S, 1, 2.4));
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, L.cavityD * 0.72, 0.012 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideWall = markNamedPart(makeMesh(`maiden_side_wall_${sideTag}`, sideWallGeo, matIron));
    sideWall.position.set(sx * (L.halfW - L.wallT * 0.5), L.plinthH + L.shoulderY * 0.5, -0.008 * S);
    sideWall.userData.aoOccluder = false;
    animGroup.add(sideWall);

    const cheekWall = makeMesh(`maiden_crown_cheek_${sideTag}`, cheekWallGeo, matIron);
    cheekWall.position.set(
      sx * ((L.halfW + L.halfWTop) * 0.5 - L.wallT * 0.35),
      L.plinthH + (L.shoulderY + L.chamberH) * 0.5,
      -0.008 * S
    );
    cheekWall.rotation.z = sx * cheekAng;
    cheekWall.userData.aoOccluder = false;
    animGroup.add(cheekWall);

    const buttress = makeMesh(`maiden_shoulder_buttress_${sideTag}`, buttressGeo, matTrim);
    buttress.position.set(sx * (L.halfW + 0.014 * S), L.plinthH + L.shoulderY - 0.05 * S, -0.04 * S);
    animGroup.add(buttress);
  }
  sideWallGeo.dispose();
  cheekWallGeo.dispose();
  buttressGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfWTop * 2 + 0.048 * S, 0.058 * S, L.cavityD + L.wallT + 0.04 * S, 0.012 * S, 2, smoothVal));
  const crownCapMesh = markNamedPart(makeMesh('maiden_crown_cap', crownCapGeo, matTrim));
  crownCapMesh.position.set(0, L.plinthH + L.chamberH + 0.014 * S, -0.014 * S);
  animGroup.add(crownCapMesh);
  crownCapGeo.dispose();

  // Gothic Crown Finial Spire (Top-Down & Hero Silhouette Accent)
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.085 * S, 0],
    [0.072 * S, 0.032 * S],
    [0.036 * S, 0.058 * S],
    [0.052 * S, 0.095 * S],
    [0.024 * S, 0.135 * S],
    [0.006 * S, L.crownH],
    [0, L.crownH]
  ], lodSeg(12, 8)));
  const finialMesh = markNamedPart(makeMesh('maiden_crown_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.plinthH + L.chamberH + 0.036 * S, -0.014 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // Back-3/4 Polish: Vertical Spine Rib, Straps & Rear Shackle Rings
  const rearZ = -L.cavityD * 0.5 - L.wallT;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.chamberH - 0.08 * S, 0.038 * S, 0.010 * S, 1, 2.5));
  const spineMesh = markNamedPart(makeMesh('maiden_rear_spine', spineGeo, matTrim));
  spineMesh.position.set(0, L.plinthH + L.chamberH * 0.5, rearZ - 0.012 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2 + 0.028 * S, 0.062 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  for (const [idx, yFrac] of [0.18, 0.48, 0.72].entries()) {
    const strap = makeMesh(`maiden_rear_strap_${idx + 1}`, rearStrapGeo, matTrim);
    strap.position.set(0, L.plinthH + L.chamberH * yFrac, rearZ - 0.008 * S);
    animGroup.add(strap);
  }
  rearStrapGeo.dispose();

  const shackleBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.032 * S, 0.010 * S, 1, 2.4));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`maiden_rear_boss_${sideTag}`, shackleBossGeo, matIron);
    boss.position.set(sx * (L.halfW * 0.55), L.plinthH + L.chamberH * 0.60, rearZ - 0.010 * S);
    animGroup.add(boss);
    const shackleRing = makeMesh(`maiden_rear_ring_${sideTag}`, ringGeo, matSteel);
    shackleRing.position.set(sx * (L.halfW * 0.55), L.plinthH + L.chamberH * 0.60 - 0.028 * S, rearZ - 0.032 * S);
    shackleRing.rotation.x = 0.22;
    animGroup.add(shackleRing);
  }
  shackleBossGeo.dispose();

  // Rear Interior Spikes (when enabled)
  const spikeGeo = makeLatheProfile([
    [0, 0],
    [L.rSpike * 1.15, 0],
    [L.rSpike, 0.016 * S],
    [L.rSpike * 0.58, L.spikeLen * 0.52],
    [0.003 * S, L.spikeLen],
    [0, L.spikeLen]
  ], lodSeg(10, 6));

  if (L.hasInteriorSpikes) {
    const backBarGeo = makeRoundedBox(0.036 * S, L.chamberH * 0.72, 0.018 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bar = makeMesh(`maiden_back_spike_bar_${sideTag}`, backBarGeo, matIron);
      bar.position.set(sx * (L.halfW * 0.42), L.plinthH + L.chamberH * 0.48, -L.cavityD * 0.5 + 0.022 * S);
      animGroup.add(bar);
      for (const [si, yFrac] of [0.22, 0.40, 0.58, 0.74].entries()) {
        const sp = makeMesh(`maiden_back_spike_${sideTag}_${si + 1}`, spikeGeo, matSteel);
        sp.rotation.x = Math.PI * 0.5;
        sp.position.set(sx * (L.halfW * 0.42), L.plinthH + L.chamberH * yFrac, -L.cavityD * 0.5 + 0.020 * S);
        animGroup.add(sp);
      }
    }
    backBarGeo.dispose();
  }

  // 3. Articulated Double Hinged Doors (Zeroed Rest Pose)
  const openAng = openAmount * 1.65;
  const seamGap = 0.005 * S;
  const doorH = L.chamberH - 0.016 * S;
  const doorHalfH = doorH * 0.5;
  const doorShoulderLocalY = L.shoulderY - doorHalfH;
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.072 * S, lodSeg(10, 8));
  const eyeSlitGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW - 0.024 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const visageCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.58, 0.19 * S, 0.032 * S, 0.010 * S, 2, smoothVal));
  const visageBrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.66, 0.052 * S, 0.036 * S, 0.009 * S, 1, 2.6));
  const pullBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.5));

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const limitsY = side === 'l' ? [0, 105] : [-105, 0];
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.halfW, L.doorMidY, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * openAng, 0]
    });

    const inward = -sgn;
    const xSeam = inward * (L.halfW - seamGap);
    const xTopOuter = inward * (L.halfW - L.halfWTop);
    const doorPts = side === 'l'
      ? [
          [xSeam, -doorHalfH],
          [0, -doorHalfH],
          [0, doorShoulderLocalY],
          [xTopOuter, doorHalfH],
          [xSeam, doorHalfH]
        ]
      : [
          [0, -doorHalfH],
          [xSeam, -doorHalfH],
          [xSeam, doorHalfH],
          [xTopOuter, doorHalfH],
          [0, doorShoulderLocalY]
        ];
    const doorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doorPts, L.doorT, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const doorMesh = markNamedPart(makeMesh(`maiden_door_${side}`, doorGeo, matIron));
    doorMesh.position.set(0, 0, L.doorT * 0.5);
    animGroup.updateMatrixWorld(false);
    doorOffset.add(doorMesh);
    doorGeo.dispose();

    // 3 Forged Hinge Barrels & Cross-Straps
    for (const [hi, yFrac] of [-0.36, 0.02, 0.34].entries()) {
      const hy = yFrac * doorH;
      const barrel = makeMesh(`door_${side}_hinge_${hi + 1}`, hingeBarrelGeo, matTrim);
      barrel.position.set(0, hy, 0);
      doorOffset.add(barrel);

      const strap = makeMesh(`door_${side}_strap_${hi + 1}`, doorStrapGeo, matTrim);
      strap.position.set(inward * (L.halfW * 0.5), hy, L.doorT + 0.006 * S);
      doorOffset.add(strap);

      const rivet = makeMesh(`door_${side}_rivet_${hi + 1}`, boltGeo, matSteel);
      rivet.position.set(inward * (L.halfW * 0.80), hy, L.doorT + 0.018 * S);
      doorOffset.add(rivet);
    }

    // Stylized Iron Visage Relief & Glowing Eye Slit on Upper Door
    const visageY = doorShoulderLocalY + (doorHalfH - doorShoulderLocalY) * 0.42;
    const cheek = makeMesh(`door_${side}_visage_cheek`, visageCheekGeo, matTrim);
    cheek.position.set(inward * (L.halfW * 0.62), visageY - 0.03 * S, L.doorT + 0.010 * S);
    doorOffset.add(cheek);

    const brow = makeMesh(`door_${side}_visage_brow`, visageBrowGeo, matIron);
    brow.position.set(inward * (L.halfW * 0.60), visageY + 0.072 * S, L.doorT + 0.016 * S);
    brow.rotation.z = sgn * 0.14;
    doorOffset.add(brow);

    const eyeSlit = makeMesh(`door_${side}_eye_rune`, eyeSlitGeo, matRune, false);
    eyeSlit.scale.set(1.35, 0.52, 0.65);
    eyeSlit.position.set(inward * (L.halfW * 0.62), visageY + 0.022 * S, L.doorT + 0.026 * S);
    doorOffset.add(eyeSlit);

    // Pull Ring Handle & Escutcheon Boss
    const boss = makeMesh(`door_${side}_pull_boss`, pullBossGeo, matTrim);
    boss.position.set(inward * (L.halfW * 0.76), -0.08 * S, L.doorT + 0.008 * S);
    doorOffset.add(boss);

    const pullRing = makeMesh(`door_${side}_pull_ring`, ringGeo, matSteel);
    pullRing.position.set(inward * (L.halfW * 0.76), -0.115 * S, L.doorT + 0.032 * S);
    pullRing.rotation.x = 0.28;
    doorOffset.add(pullRing);

    // Center Lock Hasp & Gem on Left Door
    if (side === 'l') {
      const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.078 * S, 0.028 * S, 0.008 * S, 1, 2.6));
      const hasp = markNamedPart(makeMesh('maiden_lock_hasp', haspGeo, matTrim));
      hasp.position.set(inward * (L.halfW - 0.010 * S), 0.02 * S, L.doorT + 0.016 * S);
      doorOffset.add(hasp);
      haspGeo.dispose();

      const lockGem = markNamedPart(makeMesh('maiden_lock_gem', eyeSlitGeo, matRune, false));
      lockGem.scale.set(1.15, 1.35, 0.85);
      lockGem.position.set(inward * (L.halfW - 0.010 * S), 0.02 * S, L.doorT + 0.034 * S);
      doorOffset.add(lockGem);
    }

    // Interior Door Spikes (when enabled)
    if (L.hasInteriorSpikes) {
      const doorBarGeo = makeRoundedBox(0.032 * S, doorH * 0.68, 0.016 * S, 0.004 * S, 1, 2.4);
      const bar = makeMesh(`door_${side}_spike_bar`, doorBarGeo, matIron);
      bar.position.set(inward * (L.halfW * 0.52), -0.02 * S, 0.002 * S);
      doorOffset.add(bar);
      doorBarGeo.dispose();

      for (const [si, yFrac] of [-0.30, -0.14, 0.02, 0.18, 0.34].entries()) {
        const sp = makeMesh(`door_${side}_spike_${si + 1}`, spikeGeo, matSteel);
        sp.rotation.x = -Math.PI * 0.5;
        sp.position.set(inward * (L.halfW * 0.52), yFrac * doorH, 0.004 * S);
        doorOffset.add(sp);
      }
    }
  }

  hingeBarrelGeo.dispose();
  eyeSlitGeo.dispose();
  doorStrapGeo.dispose();
  visageCheekGeo.dispose();
  visageBrowGeo.dispose();
  pullBossGeo.dispose();
  spikeGeo.dispose();
  boltGeo.dispose();
  ringGeo.dispose();

  // 4. Optional Wrought-Iron Side Sconces (Positioned Safely Aft of Hinge Plane)
  if (L.hasSideSconces) {
    const sconceY = L.plinthH + L.shoulderY * 0.82;
    const sconceZ = -0.06 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.14 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.048 * S, 0.045 * S],
      [0.056 * S, 0.072 * S],
      [0.042 * S, 0.072 * S],
      [0.028 * S, 0.035 * S],
      [0, 0.035 * S]
    ], lodSeg(12, 8)));
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bracket = makeMesh(`sconce_bracket_${sideTag}`, bracketGeo, matTrim);
      bracket.position.set(sx * (L.halfW + 0.008 * S), sconceY, sconceZ);
      animGroup.add(bracket);

      const armGeo = makeTaperedTube([
        [sx * (L.halfW + 0.006 * S), sconceY - 0.03 * S, sconceZ],
        [sx * (L.halfW + 0.10 * S), sconceY - 0.015 * S, sconceZ],
        [sx * (L.halfW + 0.145 * S), sconceY + 0.055 * S, sconceZ]
      ], [0.015 * S, 0.013 * S, 0.016 * S], 10, 8);
      const armMesh = makeMesh(`sconce_arm_${sideTag}`, armGeo, matIron);
      animGroup.add(armMesh);
      armGeo.dispose();

      const brace = makeStrutBetween(
        `sconce_brace_${sideTag}`,
        [sx * (L.halfW + 0.006 * S), sconceY + 0.045 * S, sconceZ],
        [sx * (L.halfW + 0.115 * S), sconceY + 0.022 * S, sconceZ],
        0.009 * S, matTrim, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
      brace.visible = true;

      const cup = markNamedPart(makeMesh(`sconce_cup_${sideTag}`, cupGeo, matTrim));
      cup.position.set(sx * (L.halfW + 0.145 * S), sconceY + 0.045 * S, sconceZ);
      animGroup.add(cup);

      const flame = markNamedPart(makeMesh(`sconce_flame_${sideTag}`, flameGeo, matRune, false));
      flame.scale.set(0.78, 1.55, 0.78);
      flame.position.set(sx * (L.halfW + 0.145 * S), sconceY + 0.135 * S, sconceZ);
      animGroup.add(flame);
    }
    bracketGeo.dispose();
    cupGeo.dispose();
    flameGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.chamberH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH + L.chamberH + L.crownH + 0.04 * S, -0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_iron_maiden_body',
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