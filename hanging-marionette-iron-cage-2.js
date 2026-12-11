// Asset: hanging_marionette_iron_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hanging wrought-iron dungeon cage with hinged arched door, asymmetric side lantern, and suspended wooden marionette.
// Hierarchy: anim_root -> cage_swing_pivot -> (door_l_pivot, core_pivot, marionette_bar_pivot).

export const meta = {
  id: 'hanging_marionette_iron_cage',
  name: 'Hanging Marionette Iron Cage',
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
  affordances: ['placeable_floor', 'openable_container', 'hanging_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'marionette', 'puppet', 'iron', 'gothic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor inside the iron cage for loot, relics, or captured props',
    top_stack: 'Top ceiling anchor ring for mounting to beams, chains, or rafters',
    slot_1: 'Crown finial socket for status VFX or arcane sigils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'gilded_theater', 'verdigris_dungeon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasMarionette: {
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
      label: 'Crypt Marionette Cage',
      values: { colorway: 'crypt_iron', accentColor: '', cageRadius: 0.48, hasMarionette: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Gibbet',
      values: { colorway: 'verdigris_dungeon', accentColor: '', cageRadius: 0.38, hasMarionette: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Theater Cage',
      values: { colorway: 'gilded_theater', accentColor: '', cageRadius: 0.60, hasMarionette: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Haunted Midnight Cage',
      values: { colorway: 'crypt_iron', accentColor: '#00E5FF', cageRadius: 0.50, hasMarionette: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary Cage',
      values: { colorway: 'gilded_theater', accentColor: '#FF9E2C', cageRadius: 0.56, hasMarionette: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackle',
    'wooden_marionette_stand',
    'gothic_wall_sconce',
    'forged_warden_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'gilded_theater', 'verdigris_dungeon'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageRadius = clamp(options.cageRadius, 0.38, 0.62, 0.48);
  const hasMarionette = options.hasMarionette !== undefined ? Boolean(options.hasMarionette) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageRadius, hasMarionette, openAmount, nightMode, scale: scaleVal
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
    crypt_iron:        { iron: '#3A414A', ironDark: '#262B33', trim: '#C89B4B', wood: '#8B5A32', cloth: '#8E2838', skin: '#EFE2D0', glow: '#FF9E2C' },
    gilded_theater:    { iron: '#34313D', ironDark: '#23202A', trim: '#E0B24C', wood: '#9C6B3F', cloth: '#5B2C6F', skin: '#F5E8D8', glow: '#FF3B6B' },
    verdigris_dungeon: { iron: '#3B4D4B', ironDark: '#283635', trim: '#B38E52', wood: '#6E4C30', cloth: '#2E5B4E', skin: '#E6DCC8', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCage = cageRadius * S;
  const finialH = 0.16 * S;
  const floorY = finialH;
  const floorThick = 0.055 * S;
  const cageH = 1.24 * S;
  const topRingY = floorY + cageH;
  const domeH = 0.30 * S;
  const crownTopY = topRingY + domeH;
  const chainLen = 0.48 * S;
  const shackleY = crownTopY + chainLen;
  const ceilingPlateH = 0.055 * S;
  const totalH = shackleY + ceilingPlateH;
  const doorHalfAng = Math.PI * 0.20;
  const hingeX = -rCage * Math.sin(doorHalfAng);
  const hingeZ = rCage * Math.cos(doorHalfAng);
  const rBar = 0.014 * S;
  const rRing = 0.024 * S;
  const localCrownTopY = -chainLen;
  const localTopRingY = localCrownTopY - domeH;
  const localFloorY = localTopRingY - cageH;
  const localFinialBotY = localFloorY - finialH;

  const L = strictLayout({
    S, rCage, finialH, floorY, floorThick, cageH, topRingY, domeH, crownTopY,
    chainLen, shackleY, ceilingPlateH, totalH, doorHalfAng, hingeX, hingeZ,
    rBar, rRing, localCrownTopY, localTopRingY, localFloorY, localFinialBotY,
    hasMarionette
  });

  const matIron = makeMat('mat_cage_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIronDark = makeMat('mat_cage_iron_dark', 'metal_hardware', {
    color: pal.ironDark, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_cage_brass', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_marionette_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matCloth = makeMat('mat_marionette_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matSkin = makeMat('mat_marionette_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matCore = makeMat('mat_cage_glow_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_iron_dark) matByName.mat_cage_iron_dark.color.set(p.ironDark);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.trim);
    if (matByName.mat_marionette_wood) matByName.mat_marionette_wood.color.set(p.wood);
    if (matByName.mat_marionette_cloth) matByName.mat_marionette_cloth.color.set(p.cloth);
    if (matByName.mat_marionette_skin) matByName.mat_marionette_skin.color.set(p.skin);
    if (matByName.mat_cage_glow_core) {
      matByName.mat_cage_glow_core.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow_core, gHex, 0.22);
      setNightEmissive(matByName.mat_cage_glow_core, gHex, 1.45);
    }
  });

  const ceilingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.125 * S, 0.018 * S], [0.095 * S, 0.042 * S], [0.055 * S, L.ceilingPlateH], [0, L.ceilingPlateH]
  ], 16));
  const ceilingPlate = markNamedPart(makeMesh('ceiling_anchor_plate', ceilingGeo, matIronDark));
  ceilingPlate.position.set(0, L.shackleY, 0);
  animGroup.add(ceilingPlate);
  ceilingGeo.dispose();

  const ceilingEye = makeMesh('ceiling_anchor_eye', new THREE.TorusGeometry(0.036 * S, 0.012 * S, 8, 14), matTrim);
  ceilingEye.position.set(0, L.shackleY - 0.014 * S, 0);
  animGroup.add(ceilingEye);

  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`ceiling_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * 0.088 * S, L.shackleY + 0.008 * S, Math.sin(ang) * 0.088 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const cageSwingPivot = markNamedPart(mountPivotAtLocal('cage_swing_pivot', animGroup, [0, L.shackleY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-20, 20] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));

  const linkCount = 6;
  const linkStep = L.chainLen / linkCount;
  const linkGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(linkStep * 0.52, 0.013 * S, 8, 14));
  for (let i = 0; i < linkCount; i++) {
    const link = makeMesh(`chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIron : matIronDark);
    link.scale.set(0.76, 1.18, 1.0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    link.position.set(0, -linkStep * (i + 0.5), 0);
    cageSwingPivot.add(link);
  }
  linkGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.082 * S, 0.025 * S], [0.056 * S, 0.072 * S], [0.032 * S, 0.105 * S], [0, 0.115 * S]
  ], 16));
  const crownCap = markNamedPart(makeMesh('cage_crown_cap', crownCapGeo, matTrim));
  crownCap.position.set(0, L.localCrownTopY - 0.075 * S, 0);
  cageSwingPivot.add(crownCap);
  crownCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cageSwingPivot, [0, L.localCrownTopY - 0.115 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));
  const crownCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const crownCrystal = makeMesh('cage_crown_crystal', crownCrystalGeo, matCore, false);
  crownCrystal.scale.set(0.88, 1.32, 0.88);
  corePivot.add(crownCrystal);
  crownCrystalGeo.dispose();

  const ringMajorGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCage, L.rRing, 10, 28));
  const topRing = markNamedPart(makeMesh('cage_top_ring', ringMajorGeo, matIron));
  topRing.rotation.x = Math.PI * 0.5;
  topRing.position.set(0, L.localTopRingY, 0);
  cageSwingPivot.add(topRing);

  const botRing = markNamedPart(makeMesh('cage_bottom_ring', ringMajorGeo, matIron));
  botRing.rotation.x = Math.PI * 0.5;
  botRing.position.set(0, L.localFloorY + 0.015 * S, 0);
  cageSwingPivot.add(botRing);
  ringMajorGeo.dispose();

  const midBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCage + 0.012 * S, 0.016 * S, 8, 28, Math.PI * 2 - L.doorHalfAng * 2));
  const midBand = markNamedPart(makeMesh('cage_mid_band', midBandGeo, matTrim));
  midBand.rotation.x = Math.PI * 0.5;
  midBand.rotation.z = Math.PI * 0.5 + L.doorHalfAng;
  midBand.position.set(0, L.localFloorY + L.cageH * 0.50, 0);
  cageSwingPivot.add(midBand);
  midBandGeo.dispose();

  const floorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S], [L.rCage * 0.62, -0.025 * S], [L.rCage * 0.94, -0.008 * S],
    [L.rCage + 0.012 * S, 0.015 * S], [L.rCage * 0.96, 0.032 * S], [L.rCage * 0.88, 0.018 * S], [0, 0.018 * S]
  ], 24));
  const floorPan = markNamedPart(makeMesh('cage_floor_pan', floorGeo, matIronDark));
  floorPan.position.set(0, L.localFloorY, 0);
  cageSwingPivot.add(floorPan);
  floorGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0.032 * S], [0.018 * S, 0.068 * S], [0.056 * S, 0.112 * S], [0.095 * S, L.finialH + 0.018 * S], [0, L.finialH + 0.018 * S]
  ], 14));
  const botFinial = markNamedPart(makeMesh('cage_bottom_finial', finialGeo, matTrim));
  botFinial.position.set(0, L.localFinialBotY, 0);
  cageSwingPivot.add(botFinial);
  finialGeo.dispose();

  const barCount = 10;
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 1; i < barCount; i++) {
    const ang = (i / barCount) * Math.PI * 2;
    const bx = Math.sin(ang) * L.rCage;
    const bz = Math.cos(ang) * L.rCage;
    const isJamb = i === 1 || i === barCount - 1;
    const rad = isJamb ? L.rBar * 1.28 : L.rBar;
    makeStrutBetween(
      `cage_bar_${i}`,
      [bx, L.localFloorY + 0.012 * S, bz],
      [bx, L.localTopRingY, bz],
      rad,
      isJamb ? matIronDark : matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: cageSwingPivot }
    );

    const rivetTop = makeMesh(`cage_rivet_top_${i}`, rivetGeo, matTrim);
    rivetTop.position.set(bx * 1.035, L.localTopRingY, bz * 1.035);
    cageSwingPivot.add(rivetTop);

    if (i % 2 === 1) {
      const ribPts = [
        [bx, L.localTopRingY - 0.008 * S, bz],
        [bx * 0.78, L.localTopRingY + L.domeH * 0.56, bz * 0.78],
        [bx * 0.34, L.localCrownTopY - 0.048 * S, bz * 0.34],
        [bx * 0.10, L.localCrownTopY - 0.035 * S, bz * 0.10]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.014 * S, 0.012 * S, 0.010 * S], 10, 7, { capEnds: true });
      const ribMesh = makeMesh(`cage_dome_rib_${i}`, ribGeo, matIron);
      cageSwingPivot.add(ribMesh);
      ribGeo.dispose();
    }
  }
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.032 * S, 0.010 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('cage_front_plaque', plaqueGeo, matIronDark));
  frontPlaque.position.set(0, L.localTopRingY + 0.012 * S, L.rCage + 0.016 * S);
  cageSwingPivot.add(frontPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#231D19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACT IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('cage_front_crest', frontPlaque, matPlaqueDecal, [0.20 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cageSwingPivot
  });

  const sconcePts = [
    [L.rCage - 0.012 * S, L.localTopRingY - 0.02 * S, 0],
    [L.rCage + 0.12 * S, L.localTopRingY + 0.07 * S, 0],
    [L.rCage + 0.20 * S, L.localTopRingY + 0.03 * S, 0]
  ];
  const sconceArmGeo = makeTaperedTube(sconcePts, [0.014 * S, 0.011 * S, 0.009 * S], 10, 7, { capEnds: true });
  const sconceArm = markNamedPart(makeMesh('side_lantern_bracket', sconceArmGeo, matIron));
  cageSwingPivot.add(sconceArm);
  sconceArmGeo.dispose();

  const lanX = L.rCage + 0.20 * S;
  const lanTopY = L.localTopRingY + 0.02 * S;
  const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S], [0.068 * S, -0.02 * S], [0.056 * S, 0.016 * S], [0.022 * S, 0.048 * S], [0, 0.054 * S]
  ], 10));
  const lanCap = makeMesh('side_lantern_cap', lanCapGeo, matTrim);
  lanCap.position.set(lanX, lanTopY - 0.045 * S, 0);
  cageSwingPivot.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [0.036 * S, -0.012 * S], [0.062 * S, 0.012 * S], [0, 0.012 * S]
  ], 10));
  const lanBase = makeMesh('side_lantern_base', lanBaseGeo, matIronDark);
  lanBase.position.set(lanX, lanTopY - 0.19 * S, 0);
  cageSwingPivot.add(lanBase);
  lanBaseGeo.dispose();

  makeStrutBetween('side_lantern_hanger', [lanX, lanTopY + 0.015 * S, 0], [lanX, lanTopY - 0.012 * S, 0], 0.007 * S, matTrim, { embed: 0.010 * S, radialSeg: 6, parent: cageSwingPivot });
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    const lx = lanX + Math.cos(a) * 0.050 * S;
    const lz = Math.sin(a) * 0.050 * S;
    makeStrutBetween(`side_lantern_post_${i + 1}`, [lx, lanTopY - 0.18 * S, lz], [lx, lanTopY - 0.062 * S, lz], 0.006 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: cageSwingPivot });
  }
  const lanGlassGeo = new THREE.CylinderGeometry(0.042 * S, 0.038 * S, 0.115 * S, 10, 1, false);
  const lanGlass = makeMesh('side_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanTopY - 0.122 * S, 0);
  cageSwingPivot.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lanFlame = makeMesh('side_lantern_flame', lanFlameGeo, matCore, false);
  lanFlame.scale.set(0.8, 1.45, 0.8);
  lanFlame.position.set(lanX, lanTopY - 0.125 * S, 0);
  cageSwingPivot.add(lanFlame);
  lanFlameGeo.dispose();

  const bellChain = makeStrutBetween(
    'counter_bell_stem',
    [-L.rCage - 0.012 * S, L.localTopRingY, 0],
    [-L.rCage - 0.065 * S, L.localTopRingY - 0.08 * S, 0],
    0.008 * S,
    matIronDark,
    { embed: 0.014 * S, radialSeg: 6, parent: cageSwingPivot }
  );
  bellChain.castShadow = true;
  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.032 * S, 0.026 * S], [0.024 * S, 0.058 * S], [0, 0.068 * S]
  ], 12));
  const counterBell = makeMesh('counter_brass_bell', bellGeo, matTrim);
  counterBell.position.set(-L.rCage - 0.065 * S, L.localTopRingY - 0.135 * S, 0);
  cageSwingPivot.add(counterBell);
  bellGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', cageSwingPivot, [L.hingeX, L.localFloorY + L.cageH * 0.5, L.hingeZ], {
    role: 'cage_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorHalfH = L.cageH * 0.43;
  const arcPts = (yVal) => {
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const a = -L.doorHalfAng + t * (L.doorHalfAng * 2);
      pts.push([L.rCage * Math.sin(a) - L.hingeX, yVal, L.rCage * Math.cos(a) - L.hingeZ]);
    }
    return pts;
  };
  for (const [rName, rY] of [['door_top_rail', doorHalfH], ['door_mid_rail', 0], ['door_bot_rail', -doorHalfH]]) {
    const railGeo = makeTaperedTube(arcPts(rY), 0.015 * S, 12, 8, { capEnds: true });
    const railMesh = makeMesh(rName, railGeo, matIronDark);
    doorOffset.add(railMesh);
    railGeo.dispose();
  }

  for (let b = 0; b <= 4; b++) {
    const t = b / 4;
    const a = -L.doorHalfAng + t * (L.doorHalfAng * 2);
    const dx = L.rCage * Math.sin(a) - L.hingeX;
    const dz = L.rCage * Math.cos(a) - L.hingeZ;
    makeStrutBetween(`door_bar_${b + 1}`, [dx, -doorHalfH, dz], [dx, doorHalfH, dz], b === 0 || b === 4 ? L.rBar * 1.05 : L.rBar * 0.85, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: doorOffset
    });
  }

  const hingeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const [hIdx, hy] of [[1, doorHalfH * 0.72], [2, -doorHalfH * 0.72]]) {
    const hc = makeMesh(`door_hinge_knuckle_${hIdx}`, hingeCollarGeo, matTrim);
    hc.position.set(0.014 * S, hy, 0);
    doorOffset.add(hc);
  }
  hingeCollarGeo.dispose();

  const latchX = L.rCage * Math.sin(L.doorHalfAng) - L.hingeX;
  const latchZ = L.rCage * Math.cos(L.doorHalfAng) - L.hingeZ;
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.044 * S], [0.048 * S, 0.044 * S], [0.038 * S, -0.052 * S], [0, -0.072 * S], [-0.038 * S, -0.052 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockBody = markNamedPart(makeMesh('door_padlock_plate', lockGeo, matTrim));
  lockBody.position.set(latchX - 0.028 * S, -0.015 * S, latchZ + 0.022 * S);
  lockBody.rotation.y = L.doorHalfAng;
  doorOffset.add(lockBody);
  lockGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const lockGem = makeMesh('door_padlock_gem', lockGemGeo, matCore, false);
  lockGem.position.set(latchX - 0.022 * S, -0.015 * S, latchZ + 0.038 * S);
  doorOffset.add(lockGem);
  lockGemGeo.dispose();

  if (L.hasMarionette) {
    const marionettePivot = markNamedPart(mountPivotAtLocal('marionette_bar_pivot', cageSwingPivot, [0, L.localTopRingY - 0.035 * S, 0], {
      role: 'marionette_control',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 5.5, swayHz: 0.65 }
    }));

    makeStrutBetween('marionette_hanger_rod', [0, 0.055 * S, 0], [0, -0.095 * S, 0], 0.009 * S, matIronDark, {
      embed: 0.016 * S, radialSeg: 8, parent: marionettePivot
    });

    const crossY = -0.095 * S;
    const crossLen = Math.min(L.rCage * 0.92, 0.44 * S);
    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossLen, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6));
    const crossA = markNamedPart(makeMesh('marionette_cross_x', crossBarGeo, matWood));
    crossA.position.set(0, crossY, 0);
    marionettePivot.add(crossA);

    const crossB = makeMesh('marionette_cross_z', crossBarGeo, matWood);
    crossB.rotation.y = Math.PI * 0.5;
    crossB.position.set(0, crossY - 0.018 * S, 0);
    marionettePivot.add(crossB);
    crossBarGeo.dispose();

    const crossPin = makeMesh('marionette_cross_pin', new THREE.SphereGeometry(0.018 * S, 8, 6), matTrim);
    crossPin.position.set(0, crossY + 0.012 * S, 0);
    marionettePivot.add(crossPin);

    const headY = -0.43 * S;
    const headGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.0, scaleX: 0.96, scaleY: 1.08, scaleZ: 0.94, seed: 3 });
    const headMesh = markNamedPart(makeMesh('marionette_head', headGeo, matSkin));
    headMesh.position.set(0, headY, 0.008 * S);
    headMesh.rotation.set(0.12, 0.10, -0.14);
    marionettePivot.add(headMesh);
    headGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const [eTag, ex] of [['l', 0.032 * S], ['r', -0.032 * S]]) {
      const eye = makeMesh(`marionette_eye_${eTag}`, eyeGeo, matCore, false);
      eye.position.set(ex, headY - 0.006 * S, 0.086 * S);
      marionettePivot.add(eye);
    }
    eyeGeo.dispose();

    const hatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.068 * S, 0.022 * S], [0.042 * S, 0.085 * S], [0.014 * S, 0.145 * S], [0, 0.155 * S]
    ], 12));
    const hatMesh = makeMesh('marionette_hat', hatGeo, matCloth);
    hatMesh.position.set(-0.018 * S, headY + 0.072 * S, 0.002 * S);
    hatMesh.rotation.set(-0.10, 0, 0.24);
    marionettePivot.add(hatMesh);
    hatGeo.dispose();

    const hatBell = makeMesh('marionette_hat_bell', new THREE.SphereGeometry(0.016 * S, 8, 6), matTrim);
    hatBell.position.set(-0.056 * S, headY + 0.215 * S, -0.012 * S);
    marionettePivot.add(hatBell);

    const ruffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.098 * S, 0.008 * S], [0.112 * S, 0.024 * S], [0.072 * S, 0.042 * S], [0, 0.042 * S]
    ], 14));
    const ruffMesh = makeMesh('marionette_collar_ruff', ruffGeo, matTrim);
    ruffMesh.position.set(0, headY - 0.112 * S, 0);
    marionettePivot.add(ruffMesh);
    ruffGeo.dispose();

    const torsoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.078 * S, 0], [0.096 * S, 0.045 * S], [0.068 * S, 0.115 * S], [0.092 * S, 0.195 * S], [0.055 * S, 0.228 * S], [0, 0.228 * S]
    ], 14));
    const torsoMesh = markNamedPart(makeMesh('marionette_torso', torsoGeo, matCloth));
    torsoMesh.position.set(0, headY - 0.325 * S, 0);
    marionettePivot.add(torsoMesh);
    torsoGeo.dispose();

    const hipY = headY - 0.33 * S;
    const shY = headY - 0.135 * S;
    const jointBallGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

    const lWrist = [0.18 * S, shY - 0.09 * S, 0.08 * S];
    const rWrist = [-0.17 * S, shY - 0.17 * S, 0.05 * S];
    const lElbow = [0.125 * S, shY - 0.08 * S, 0.015 * S];
    const rElbow = [-0.125 * S, shY - 0.10 * S, 0.01 * S];
    const lKnee = [0.062 * S, hipY - 0.15 * S, 0.085 * S];
    const rKnee = [-0.058 * S, hipY - 0.17 * S, 0.035 * S];
    const lFoot = [0.068 * S, hipY - 0.31 * S, 0.025 * S];
    const rFoot = [-0.062 * S, hipY - 0.34 * S, -0.015 * S];

    const limbJoints = [
      ['sh_l', [0.088 * S, shY, 0]], ['sh_r', [-0.088 * S, shY, 0]],
      ['el_l', lElbow], ['el_r', rElbow],
      ['kn_l', lKnee], ['kn_r', rKnee]
    ];
    for (const [jTag, jPos] of limbJoints) {
      const jb = makeMesh(`marionette_joint_${jTag}`, jointBallGeo, matWood);
      jb.position.set(jPos[0], jPos[1], jPos[2]);
      marionettePivot.add(jb);
    }
    jointBallGeo.dispose();

    const segDefs = [
      ['arm_u_l', [0.088 * S, shY, 0], lElbow, 0.019 * S],
      ['arm_f_l', lElbow, lWrist, 0.016 * S],
      ['arm_u_r', [-0.088 * S, shY, 0], rElbow, 0.019 * S],
      ['arm_f_r', rElbow, rWrist, 0.016 * S],
      ['leg_u_l', [0.052 * S, hipY, 0], lKnee, 0.022 * S],
      ['leg_s_l', lKnee, lFoot, 0.018 * S],
      ['leg_u_r', [-0.052 * S, hipY, 0], rKnee, 0.022 * S],
      ['leg_s_r', rKnee, rFoot, 0.018 * S]
    ];
    for (const [sName, pA, pB, rad] of segDefs) {
      makeStrutBetween(`marionette_${sName}`, pA, pB, rad, matWood, { embed: 0.012 * S, radialSeg: 8, parent: marionettePivot });
    }

    const handGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const [hTag, hPos] of [['l', lWrist], ['r', rWrist]]) {
      const hm = makeMesh(`marionette_hand_${hTag}`, handGeo, matSkin);
      hm.position.set(hPos[0], hPos[1], hPos[2]);
      marionettePivot.add(hm);
    }
    handGeo.dispose();

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.082 * S, 0.010 * S, 1, 2.4));
    for (const [fTag, fPos] of [['l', lFoot], ['r', rFoot]]) {
      const sm = makeMesh(`marionette_shoe_${fTag}`, shoeGeo, matIronDark);
      sm.position.set(fPos[0], fPos[1] - 0.012 * S, fPos[2] + 0.018 * S);
      sm.rotation.x = 0.25;
      marionettePivot.add(sm);
    }
    shoeGeo.dispose();

    const armSpan = crossLen * 0.44;
    const stringPairs = [
      ['head', [0, crossY - 0.012 * S, 0], [0, headY + 0.072 * S, 0.006 * S]],
      ['hand_l', [armSpan, crossY - 0.008 * S, 0], lWrist],
      ['hand_r', [-armSpan, crossY - 0.008 * S, 0], rWrist],
      ['knee_l', [0, crossY - 0.024 * S, armSpan * 0.82], lKnee],
      ['knee_r', [0, crossY - 0.024 * S, -armSpan * 0.82], rKnee]
    ];
    for (const [stTag, pTop, pBot] of stringPairs) {
      makeStrutBetween(`marionette_string_${stTag}`, pTop, pBot, 0.0042 * S, matTrim, {
        embed: 0.010 * S, radialSeg: 6, shadow: false, parent: marionettePivot
      });
    }
  }

  addSocket('interior_socket', cageSwingPivot, [0, L.localFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', cageSwingPivot, [0, L.localCrownTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(cageSwingPivot, {
    name: 'col_cage_body',
    type: 'box',
    parentNode: cageSwingPivot,
    layer: 'prop'
  });
  addAutoCollider(ceilingPlate, {
    name: 'col_ceiling_anchor',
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