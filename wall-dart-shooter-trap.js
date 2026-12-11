// Asset: wall_dart_shooter_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted kinetic dungeon dart trap with hinged armored shutters, prismatic dart carriage, and arcane trigger rune.

export const meta = {
  id: 'wall_dart_shooter_trap',
  name: 'Wall Dart Shooter Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'kinetic_trap', 'projectile_launcher', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'dart', 'wall', 'mechanism', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed firing bay center for status VFX or trap core upgrades',
    top_stack: 'Top crown ledge for small candles, moss clumps, or dungeon props',
    muzzle_fx: 'Front center of the dart barrel cluster for firing muzzle flash and projectile spawn'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_slate',
      options: ['crypt_slate', 'obsidian_gilded', 'sandstone_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    barrelCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Slate Triple-Dart',
      values: { colorway: 'crypt_slate', accentColor: '', plateWidth: 0.88, barrelCount: 3, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Relic Single-Port',
      values: { colorway: 'sandstone_relic', accentColor: '', plateWidth: 0.68, barrelCount: 1, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Volley',
      values: { colorway: 'obsidian_gilded', accentColor: '', plateWidth: 1.12, barrelCount: 3, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Arcane Ambush',
      values: { colorway: 'obsidian_gilded', accentColor: '#FF3B6B', plateWidth: 0.92, barrelCount: 3, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Barrel Sandstone',
      values: { colorway: 'sandstone_relic', accentColor: '#00E5FF', plateWidth: 1.04, barrelCount: 2, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_mounted_torch',
    'poison_dart_bundle',
    'spiked_dungeon_portcullis'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_gilded', 'sandstone_relic'], 'crypt_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.68, 1.12, 0.88);
  const barrelCount = clampInt(options.barrelCount, 1, 3, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateWidth, barrelCount, openAmount, nightMode, scale: scaleVal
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
    crypt_slate:     { stone: '#737B88', stoneDark: '#4D5460', iron: '#3A414A', brass: '#D4A24C', wood: '#8B5A32', fletch: '#C93B4B', gem: '#FF9E2C' },
    obsidian_gilded: { stone: '#464B58', stoneDark: '#2E333E', iron: '#2A2F38', brass: '#E2B44B', wood: '#6E4726', fletch: '#7C3AED', gem: '#FF3B6B' },
    sandstone_relic: { stone: '#C4A476', stoneDark: '#96774E', iron: '#4A433D', brass: '#C8923C', wood: '#7D4E28', fletch: '#2F6FD6', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_slate;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const backW = plateWidth * S;
  const backH = 0.86 * S;
  const backD = 0.08 * S;
  const housingW = backW - 0.12 * S;
  const housingH = 0.56 * S;
  const housingD = 0.18 * S;
  const frameBorder = 0.075 * S;
  const recessDepth = 0.135 * S;
  const centerY = 0.44 * S;
  const housingCenterZ = backD + housingD * 0.5 - 0.012 * S;
  const housingFrontZ = housingCenterZ + housingD * 0.5;
  const bayFloorZ = housingFrontZ - recessDepth;
  const bayInnerW = housingW - frameBorder * 2;
  const bayInnerH = housingH - frameBorder * 2;
  const doorHingeX = bayInnerW * 0.5 + 0.012 * S;
  const doorHingeZ = housingFrontZ + 0.008 * S;
  const doorW = doorHingeX - 0.004 * S;
  const doorH = bayInnerH + 0.022 * S;
  const doorThick = 0.024 * S;
  const slideTravel = 0.115 * S;
  const rBarrel = 0.036 * S;
  const rDart = 0.011 * S;
  const rRivet = 0.013 * S;
  const rHinge = 0.016 * S;
  const rGem = 0.032 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, backW, backH, backD, housingW, housingH, housingD, frameBorder, recessDepth,
    centerY, housingCenterZ, housingFrontZ, bayFloorZ, bayInnerW, bayInnerH,
    doorHingeX, doorHingeZ, doorW, doorH, doorThick, slideTravel,
    rBarrel, rDart, rRivet, rHinge, rGem, smooth
  });

  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_trap_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matFletch = makeMat('mat_trap_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_trap_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_stone_dark) matByName.mat_trap_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_fletch) matByName.mat_trap_fletch.color.set(p.fletch);
    if (matByName.mat_trap_gem) {
      matByName.mat_trap_gem.color.set(gHex);
      setDayEmissive(matByName.mat_trap_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_trap_gem, gHex, 1.45);
    }
  });

  // 1. Primary Stone Backplate & Deep Recessed Firing Housing
  const backGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.022 * S, 2, L.smooth));
  const backMesh = markNamedPart(makeMesh('trap_backplate', backGeo, matStoneDark));
  backMesh.position.set(0, L.centerY, L.backD * 0.5);
  animGroup.add(backMesh);
  backGeo.dispose();

  const housingGeo = makeRecessedPanel(L.housingW, L.housingH, L.housingD, L.frameBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('trap_housing', housingGeo, matStone));
  housingMesh.position.set(0, L.centerY, L.housingCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Rear masonry anchor lugs for back-3/4 and top-down polish
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const lug = makeMesh(`trap_wall_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matIron);
      lug.position.set(sx * (L.backW * 0.5 + 0.008 * S), L.centerY + sy * (L.backH * 0.36), 0.024 * S);
      animGroup.add(lug);
    }
  }
  lugGeo.dispose();

  // 2. Crown Pediment, Sculpted Keystone & Lower Apron Sill
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.07 * S, 0.075 * S, L.housingD + 0.036 * S, 0.016 * S, 2, L.smooth, 0.94));
  const crownMesh = markNamedPart(makeMesh('trap_crown_ledge', crownGeo, matStone));
  crownMesh.position.set(0, L.centerY + L.housingH * 0.5 + 0.028 * S, L.housingCenterZ + 0.008 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const keyPts = [
    [-0.12 * S, 0.095 * S], [0.12 * S, 0.095 * S],
    [0.088 * S, -0.075 * S], [0, -0.105 * S], [-0.088 * S, -0.075 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyPts, 0.085 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const keystoneMesh = markNamedPart(makeMesh('trap_keystone', keystoneGeo, matStoneDark));
  keystoneMesh.position.set(0, L.centerY + L.housingH * 0.5 + 0.042 * S, L.housingFrontZ - 0.006 * S);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.04 * S, 0.115 * S, L.housingD + 0.024 * S, 0.016 * S, 2, L.smooth));
  const sillMesh = markNamedPart(makeMesh('trap_sill_apron', sillGeo, matStone));
  sillMesh.position.set(0, L.centerY - L.housingH * 0.5 - 0.048 * S, L.housingCenterZ + 0.004 * S);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const corbelPts = [[-0.04 * S, 0.055 * S], [0.045 * S, 0.055 * S], [0.035 * S, -0.02 * S], [-0.04 * S, -0.065 * S]];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.062 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`trap_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matStoneDark);
    corbel.position.set(sx * (L.housingW * 0.34), L.centerY - L.housingH * 0.5 - 0.112 * S, L.housingCenterZ + 0.025 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 3. Forged Corner Clamps & Oversized Brass Rivets
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, L.housingD + 0.024 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const clampMesh = makeMesh(`trap_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.housingW * 0.5 - 0.018 * S), L.centerY + sy * (L.housingH * 0.5 - 0.022 * S), L.housingCenterZ + 0.004 * S);
      animGroup.add(clampMesh);

      const rivet = makeMesh(`trap_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.housingW * 0.5 - 0.018 * S), L.centerY + sy * (L.housingH * 0.5 - 0.022 * S), L.housingFrontZ + 0.016 * S);
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();

  // 4. Recessed Bay Mechanism Plate & Internal Spring Gear
  const bayPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW - 0.028 * S, L.bayInnerH - 0.028 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const bayPlate = markNamedPart(makeMesh('trap_bay_plate', bayPlateGeo, matIron));
  bayPlate.position.set(0, L.centerY, L.bayFloorZ + 0.014 * S);
  animGroup.add(bayPlate);
  bayPlateGeo.dispose();

  const gearPts = makeCogPoints(10, 0.095 * S, 0.074 * S, 0.48);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const gearMesh = markNamedPart(makeMesh('trap_tension_gear', gearGeo, matBrass));
  gearMesh.position.set(0, L.centerY, L.bayFloorZ + 0.032 * S);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  // 5. Arcane Trigger Sensor Crystal (core_pivot) & Tripwire Ring
  const bezelGeo = new THREE.TorusGeometry(L.rGem + 0.012 * S, 0.012 * S, 8, 16);
  const bezelMesh = makeMesh('trap_sensor_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.centerY + L.housingH * 0.5 + 0.042 * S, L.housingFrontZ + 0.044 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY + L.housingH * 0.5 + 0.042 * S, L.housingFrontZ + 0.052 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('trap_trigger_crystal', gemGeo, matGem, false));
  gemMesh.scale.set(0.92, 1.18, 0.72);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  const tripRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);
  const tripRing = markNamedPart(makeMesh('trap_tripwire_ring', tripRingGeo, matBrass));
  tripRing.position.set(0, L.centerY - L.housingH * 0.5 - 0.118 * S, L.housingFrontZ - 0.012 * S);
  animGroup.add(tripRing);
  tripRingGeo.dispose();

  // Front Warning Rune Plaque Decal on Sill Apron
  const matPlaqueDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B84C';
    for (const cx of [w * 0.28, w * 0.50, w * 0.72]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.22);
      ctx2d.lineTo(cx + 14, h * 0.74);
      ctx2d.lineTo(cx, h * 0.62);
      ctx2d.lineTo(cx - 14, h * 0.74);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('trap_sill_warning_plaque', sillMesh, matPlaqueDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Prismatic Dart Carriage & Loaded Barrels (1..3)
  const dartSlidePivot = markNamedPart(mountPivotAtLocal('dart_slide_pivot', animGroup, [0, L.centerY, L.bayFloorZ + 0.042 * S], {
    role: 'dart_carriage_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.slideTravel] },
    defaultOpenRatio: openAmount
  }));
  const dartSlideOffset = makeOffsetGroup(dartSlidePivot, 'dart_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.slideTravel] });

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayInnerW * 0.76, L.bayInnerH * 0.66, 0.028 * S, 0.008 * S, 1, 2.8));
  const carriageMesh = markNamedPart(makeMesh('trap_dart_carriage', carriageGeo, matIron));
  carriageMesh.position.set(0, 0, 0.012 * S);
  dartSlideOffset.add(carriageMesh);
  carriageGeo.dispose();

  const barrelOffsets = barrelCount === 1
    ? [[0, 0]]
    : barrelCount === 2
      ? [[-L.bayInnerW * 0.22, 0], [L.bayInnerW * 0.22, 0]]
      : [[-L.bayInnerW * 0.24, -L.bayInnerH * 0.16], [L.bayInnerW * 0.24, -L.bayInnerH * 0.16], [0, L.bayInnerH * 0.18]];

  const barrelLen = 0.068 * S;
  const barrelProfile = [
    [0, 0],
    [L.rBarrel * 1.16, 0],
    [L.rBarrel * 1.16, 0.014 * S],
    [L.rBarrel * 0.96, 0.018 * S],
    [L.rBarrel * 0.96, barrelLen - 0.016 * S],
    [L.rBarrel * 1.18, barrelLen - 0.012 * S],
    [L.rBarrel * 1.18, barrelLen],
    [L.rBarrel * 0.62, barrelLen],
    [L.rBarrel * 0.56, barrelLen - 0.014 * S],
    [0, barrelLen - 0.014 * S]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 14);

  const shaftLen = 0.044 * S;
  const shaftProfile = [
    [0, 0],
    [L.rDart, 0],
    [L.rDart * 0.92, shaftLen],
    [0, shaftLen]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 10);

  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rDart * 1.65, 0.036 * S, 4)));
  const finGeo = makeRoundedBox(0.004 * S, 0.022 * S, 0.024 * S, 0.0015 * S, 1, 2.4);

  for (const [idx, [bx, by]] of barrelOffsets.entries()) {
    const n = idx + 1;
    const barrel = markNamedPart(makeMesh(`trap_barrel_${n}`, barrelGeo, matBrass));
    barrel.rotation.x = Math.PI * 0.5;
    barrel.position.set(bx, by, 0.016 * S);
    dartSlideOffset.add(barrel);

    const shaft = makeMesh(`trap_dart_shaft_${n}`, shaftGeo, matWood);
    shaft.rotation.x = Math.PI * 0.5;
    shaft.position.set(bx, by, 0.020 * S);
    dartSlideOffset.add(shaft);

    const tip = makeMesh(`trap_dart_tip_${n}`, tipGeo, matIron);
    tip.rotation.x = Math.PI * 0.5;
    tip.position.set(bx, by, 0.020 * S + shaftLen + 0.016 * S);
    dartSlideOffset.add(tip);

    for (const [fIdx, ang] of [0, Math.PI * 0.5].entries()) {
      const fin = makeMesh(`trap_dart_fletch_${n}_${fIdx + 1}`, finGeo, matFletch);
      fin.position.set(bx, by, 0.036 * S);
      fin.rotation.z = ang;
      dartSlideOffset.add(fin);
    }
  }
  barrelGeo.dispose();
  shaftGeo.dispose();
  tipGeo.dispose();
  finGeo.dispose();

  // 7. Twin Articulated Armored Shutter Doors (Zeroed Rest Pose)
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.008 * S, 1, 2.8));
  const shutterBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.88, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.056 * S, 10);

  const shutterSwingRad = openAmount * 1.68;
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * L.doorHingeX, L.centerY, L.doorHingeZ], {
      role: `shutter_${side}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * shutterSwingRad, 0] });

    const leaf = markNamedPart(makeMesh(`trap_shutter_${side}`, shutterGeo, matIron));
    leaf.position.set(-sgn * (L.doorW * 0.5), 0, L.doorThick * 0.5);
    doorOffset.add(leaf);

    for (const [bIdx, by] of [-L.doorH * 0.28, L.doorH * 0.28].entries()) {
      const bar = makeMesh(`trap_shutter_bar_${side}_${bIdx + 1}`, shutterBarGeo, matBrass);
      bar.position.set(-sgn * (L.doorW * 0.5), by, L.doorThick + 0.004 * S);
      doorOffset.add(bar);

      const knuckle = makeMesh(`trap_hinge_knuckle_${side}_${bIdx + 1}`, knuckleGeo, matBrass);
      knuckle.position.set(0, by, 0);
      animGroup.add(knuckle);

      const stud = makeMesh(`trap_shutter_rivet_${side}_${bIdx + 1}`, rivetGeo, matBrass);
      stud.position.set(-sgn * (L.doorW * 0.82), by, L.doorThick + 0.010 * S);
      doorOffset.add(stud);
    }
  }
  shutterGeo.dispose();
  shutterBarGeo.dispose();
  knuckleGeo.dispose();
  rivetGeo.dispose();

  // 8. Asymmetric Side Tension / Reset Lever (-X flank)
  const leverMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.088 * S, 0.010 * S, 1, 2.8));
  const leverMount = makeMesh('trap_lever_housing', leverMountGeo, matIron);
  leverMount.position.set(-(L.housingW * 0.5 + 0.016 * S), L.centerY + 0.04 * S, L.housingCenterZ);
  animGroup.add(leverMount);
  leverMountGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.housingW * 0.5 + 0.036 * S), L.centerY + 0.04 * S, L.housingCenterZ + 0.01 * S], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-0.35 + openAmount * 0.65, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.16 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const leverArm = makeMesh('trap_lever_arm', leverArmGeo, matIron);
  leverArm.position.set(-0.008 * S, 0.072 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const leverKnob = makeMesh('trap_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(-0.008 * S, 0.158 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.centerY, L.bayFloorZ + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.housingH * 0.5 + 0.072 * S, L.housingCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('muzzle_fx', dartSlideOffset, [0, 0, 0.095 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'projectile']
  });

  addAutoCollider(animGroup, {
    name: 'col_trap_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}