// Asset: ships_lantern_gimbal | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Maritime brass oil lantern suspended in a dual-axis gimbal yoke with weighted keel and Fresnel globe.

export const meta = {
  id: 'ships_lantern_gimbal',
  name: 'Ships Lantern Gimbal',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'gimbal_stabilized', 'customizable_colorway'],
  sceneTags: ['nautical', 'ship', 'lantern', 'gimbal', 'brass', 'lamp', 'maritime', 'pirate'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of Fresnel glass chamber for flame or magic ember VFX',
    top_stack: 'Top bail ring and smoke-cap exhaust point for heat shimmer or hanging chains',
    slot_1: 'Front teak plinth rim beside the compass medallion for small nautical items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'admiral_brass',
      options: ['admiral_brass', 'verdigris_iron', 'copper_galley']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    gimbalTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Admiral Brass Gimbal Lantern',
      values: { colorway: 'admiral_brass', accentColor: '', lanternHeight: 0.62, hasGuardCage: true, gimbalTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galley Cabin Lamp',
      values: { colorway: 'copper_galley', accentColor: '', lanternHeight: 0.48, hasGuardCage: false, gimbalTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Quarterdeck Storm Lantern',
      values: { colorway: 'admiral_brass', accentColor: '', lanternHeight: 0.80, hasGuardCage: true, gimbalTilt: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Watch Beacon',
      values: { colorway: 'verdigris_iron', accentColor: '#FF9E2C', lanternHeight: 0.64, hasGuardCage: true, gimbalTilt: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Spectral Compass Lantern',
      values: { colorway: 'verdigris_iron', accentColor: '#00E5FF', lanternHeight: 0.70, hasGuardCage: false, gimbalTilt: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_ship_compass_binnacle',
    'wall_mounted_bulkhead_sconce',
    'captains_chart_table_lamp',
    'nautical_rope_lantern_hook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['admiral_brass', 'verdigris_iron', 'copper_galley'], 'admiral_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.48, 0.82, 0.62);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const gimbalTilt = clamp(options.gimbalTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasGuardCage, gimbalTilt, nightMode, scale: scaleVal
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
    admiral_brass:  { wood: '#6E4124', brass: '#D8A648', bronze: '#9C7234', iron: '#383F49', glass: '#B8E4F9', flame: '#FF9E2C' },
    verdigris_iron: { wood: '#4D3B30', brass: '#6D9E8E', bronze: '#47595A', iron: '#2C333B', glass: '#A4DCEB', flame: '#FFB347' },
    copper_galley:  { wood: '#7D4B2A', brass: '#CF7B4E', bronze: '#8C4E32', iron: '#3A3638', glass: '#CBE8F6', flame: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.admiral_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const plinthH = 0.056 * S;
  const rBaseOuter = 0.162 * S;
  const rBaseTop = 0.128 * S;
  const rOuterRing = 0.146 * S;
  const rInnerRing = 0.120 * S;
  const yokeHalfW = rOuterRing + 0.032 * S;
  const gimbalCenterY = plinthH + totalH * 0.43;
  const lanternDropY = totalH * 0.24;
  const rReservoir = 0.086 * S;
  const rGlass = 0.068 * S;
  const glassBotY = 0.018 * S;
  const glassH = totalH * 0.24;
  const glassTopY = glassBotY + glassH;
  const galleryH = 0.036 * S;
  const hoodTopY = glassTopY + galleryH + totalH * 0.13;
  const smokeCapY = hoodTopY + 0.026 * S;
  const bailTopY = smokeCapY + 0.056 * S;
  const flameY = glassBotY + glassH * 0.42;

  const L = strictLayout({
    S, totalH, plinthH, rBaseOuter, rBaseTop, rOuterRing, rInnerRing,
    yokeHalfW, gimbalCenterY, lanternDropY, rReservoir, rGlass,
    glassBotY, glassH, glassTopY, galleryH, hoodTopY, smokeCapY, bailTopY, flameY,
    hasGuardCage
  });

  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_lantern_bronze', 'primary_surface', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.80,
    microTexture: true, microKind: 'metal'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.1 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.1,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.admiral_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_bronze) matByName.mat_lantern_bronze.color.set(p.bronze);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 2.1);
    }
  });

  const latheSeg = lodSeg(22, 12);
  const tubeSeg = lodSeg(24, 12);
  const ringRadSeg = lodSeg(8, 6);

  // 1. Weighted Teak Deck Plinth & Brass Flange Collar
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseOuter, 0],
    [L.rBaseOuter, 0.014 * S],
    [L.rBaseOuter * 0.93, 0.024 * S],
    [L.rBaseTop * 1.06, 0.036 * S],
    [L.rBaseTop, L.plinthH],
    [0, L.plinthH]
  ], latheSeg);
  const plinthMesh = markNamedPart(makeMesh('deck_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.004 * S],
    [L.rBaseTop * 0.88, L.plinthH - 0.004 * S],
    [L.rBaseTop * 0.88, L.plinthH + 0.012 * S],
    [L.rBaseTop * 0.74, L.plinthH + 0.018 * S],
    [0, L.plinthH + 0.018 * S]
  ], latheSeg));
  const flangeMesh = markNamedPart(makeMesh('plinth_brass_collar', flangeGeo, matBrass));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // 4 Deck Mounting Bolt Lugs
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang) * (L.rBaseOuter - 0.008 * S);
    const cz = Math.sin(ang) * (L.rBaseOuter - 0.008 * S);
    const lug = makeMesh(`deck_lug_${i + 1}`, lugGeo, matIron);
    lug.position.set(cx, 0.011 * S, cz);
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);

    const bolt = makeMesh(`deck_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(cx, 0.024 * S, cz);
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // Front Compass Medallion & Rear Builder Serial Plate (4-View Polish)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.034 * S, 0.010 * S],
    [0.029 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 16));
  const frontBezel = markNamedPart(makeMesh('front_compass_bezel', bezelGeo, matBrass));
  frontBezel.rotation.x = Math.PI * 0.5 - 0.35;
  frontBezel.position.set(0, L.plinthH * 0.52, L.rBaseTop + 0.010 * S);
  animGroup.add(frontBezel);

  const matCompassDecal = makeCanvasDecal('mat_compass_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#222831',
      primaryColor: '#E6B84C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('front_compass_decal', frontBezel, matCompassDecal, [0.052 * S, 0.052 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: frontBezel
  });
  bezelGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('rear_serial_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.plinthH * 0.50, -(L.rBaseTop + 0.010 * S));
  rearPlate.rotation.x = 0.28;
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_serial_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2C1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1842', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('rear_serial_decal', rearPlate, matSerialDecal, [0.062 * S, 0.020 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: rearPlate
  });

  // 2. Twin Sweeping U-Yoke Arms & Trunnion Bearing Bosses
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.024 * S, -0.018 * S],
    [0.028 * S, -0.008 * S],
    [0.028 * S, 0.008 * S],
    [0.022 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16));
  const yokeCapGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [sgn * L.rBaseTop * 0.62, L.plinthH - 0.006 * S, 0],
      [sgn * L.rBaseTop * 0.92, L.plinthH + (L.gimbalCenterY - L.plinthH) * 0.16, 0],
      [sgn * (L.yokeHalfW + 0.014 * S), L.plinthH + (L.gimbalCenterY - L.plinthH) * 0.55, 0],
      [sgn * L.yokeHalfW, L.gimbalCenterY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.014 * S], lodSeg(16, 10), 8, {
      profile: 'rect', aspect: 0.62, normalHint: [0, 0, 1]
    });
    const armMesh = markNamedPart(makeMesh(`yoke_arm_${side}`, armGeo, matBronze));
    animGroup.add(armMesh);
    armGeo.dispose();

    const bearing = markNamedPart(makeMesh(`yoke_bearing_${side}`, bearingGeo, matBrass));
    bearing.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bearing.position.set(sgn * L.yokeHalfW, L.gimbalCenterY, 0);
    animGroup.add(bearing);

    const cap = makeMesh(`yoke_end_cap_${side}`, yokeCapGeo, matIron);
    cap.position.set(sgn * (L.yokeHalfW + 0.018 * S), L.gimbalCenterY, 0);
    animGroup.add(cap);
  }
  bearingGeo.dispose();
  yokeCapGeo.dispose();

  // Rear Stabilizer Arch Rib between Plinth & Yoke Base
  const rearGusset = makeStrutBetween(
    'rear_yoke_gusset',
    [0, L.plinthH + 0.004 * S, -L.rBaseTop * 0.72],
    [0, L.plinthH + 0.012 * S, L.rBaseTop * 0.72],
    0.010 * S, matBronze, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearGusset);

  // 3. Gimbal Friction-Lock Thumb Lever (hinge_mechanism lever_pivot on Right Yoke)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.yokeHalfW + 0.022 * S), L.gimbalCenterY, 0], {
    role: 'gimbal_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: 0
  }));
  const leverHub = makeMesh('lock_lever_hub', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 10), matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverPivot.add(leverHub);
  makeStrutBetween('lock_lever_arm', [0, 0, 0], [-0.014 * S, 0.048 * S, 0.022 * S], [0.006 * S, 0.005 * S], matIron, {
    embed: 0.008 * S, radialSeg: 8, parent: leverPivot
  });
  const leverGripGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0.004 * S], [0.012 * S, 0.016 * S], [0.008 * S, 0.026 * S], [0, 0.028 * S]
  ], 10);
  const leverGrip = makeMesh('lock_lever_grip', leverGripGeo, matWood);
  leverGrip.position.set(-0.014 * S, 0.048 * S, 0.022 * S);
  leverGrip.rotation.x = 0.42;
  leverPivot.add(leverGrip);
  leverGripGeo.dispose();

  // 4. Outer Gimbal Ring Pivot (Pitch around X)
  const gimbalOuterPivot = markNamedPart(mountPivotAtLocal('gimbal_outer_pivot', animGroup, [0, L.gimbalCenterY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: 0
  }));
  const gimbalOuterOffset = makeOffsetGroup(gimbalOuterPivot, 'gimbal_outer_offset', {
    rot: [gimbalTilt * 0.42, 0, 0]
  });

  const outerRingPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
  }
  const outerRingGeo = makeTaperedTube(outerRingPts, 0.009 * S, tubeSeg, ringRadSeg, {
    closed: true, profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0]
  });
  const outerRingMesh = markNamedPart(makeMesh('gimbal_outer_ring', outerRingGeo, matBronze));
  gimbalOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  // X-axis Trunnion Pins connecting Outer Ring to Yoke Bearings
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `outer_trunnion_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rOuterRing - 0.006 * S), 0, 0],
      [sgn * (L.yokeHalfW + 0.006 * S), 0, 0],
      0.008 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: gimbalOuterOffset }
    );
  }

  // Z-axis Bearing Bosses on Outer Ring
  const zBossGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.022 * S, 12);
  for (const sz of [-1, 1]) {
    const zBoss = makeMesh(`outer_z_boss_${sz > 0 ? 'f' : 'b'}`, zBossGeo, matBrass);
    zBoss.rotation.x = Math.PI * 0.5;
    zBoss.position.set(0, 0, sz * L.rOuterRing);
    gimbalOuterOffset.add(zBoss);
  }
  zBossGeo.dispose();

  // 5. Inner Gimbal Ring & Suspended Ship's Lantern (Roll around Z)
  const gimbalInnerPivot = markNamedPart(mountPivotAtLocal('gimbal_inner_pivot', gimbalOuterOffset, [0, 0, 0], {
    role: 'gimbal_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] },
    defaultOpenRatio: 0
  }));
  const gimbalInnerOffset = makeOffsetGroup(gimbalInnerPivot, 'gimbal_inner_offset', {
    rot: [0, 0, gimbalTilt * 0.34]
  });

  const innerRingPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
  }
  const innerRingGeo = makeTaperedTube(innerRingPts, 0.0075 * S, tubeSeg, ringRadSeg, {
    closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0]
  });
  const innerRingMesh = markNamedPart(makeMesh('gimbal_inner_ring', innerRingGeo, matBrass));
  gimbalInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  // Z-axis Trunnion Pins connecting Inner Ring to Outer Ring
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `inner_trunnion_${sz > 0 ? 'f' : 'b'}`,
      [0, 0, sz * (L.rInnerRing - 0.006 * S)],
      [0, 0, sz * (L.rOuterRing + 0.008 * S)],
      0.007 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: gimbalInnerOffset }
    );
  }

  // 4 Radial Cradle Struts locking Inner Ring to Lantern Collar
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    makeStrutBetween(
      `cradle_strut_${i + 1}`,
      [Math.cos(a) * (L.rReservoir - 0.008 * S), 0, Math.sin(a) * (L.rReservoir - 0.008 * S)],
      [Math.cos(a) * (L.rInnerRing + 0.004 * S), 0, Math.sin(a) * (L.rInnerRing + 0.004 * S)],
      0.0065 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: gimbalInnerOffset }
    );
  }

  // 6. Weighted Brass Oil Reservoir & Counterweight Keel Finial
  const reservoirGeo = makeLatheProfile([
    [0, -L.lanternDropY],
    [0.016 * S, -L.lanternDropY + 0.014 * S],
    [0.022 * S, -L.lanternDropY * 0.72],
    [0.015 * S, -L.lanternDropY * 0.58],
    [L.rReservoir * 0.72, -L.lanternDropY * 0.44],
    [L.rReservoir, -L.lanternDropY * 0.20],
    [L.rReservoir * 1.04, 0],
    [L.rReservoir * 0.94, L.glassBotY + 0.004 * S],
    [L.rGlass * 1.06, L.glassBotY + 0.010 * S],
    [0, L.glassBotY + 0.010 * S]
  ], latheSeg);
  const reservoirMesh = markNamedPart(makeMesh('lantern_oil_reservoir', reservoirGeo, matBrass));
  gimbalInnerOffset.add(reservoirMesh);
  reservoirGeo.dispose();

  // Wick Adjuster Thumbwheel (+X Asymmetric Nautical Detail)
  makeStrutBetween(
    'wick_adjuster_shaft',
    [L.rReservoir * 0.65, -0.006 * S, 0],
    [L.rReservoir + 0.024 * S, -0.006 * S, 0],
    0.005 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: gimbalInnerOffset }
  );
  const thumbWheelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.007 * S, 12));
  const thumbWheel = markNamedPart(makeMesh('wick_thumbwheel', thumbWheelGeo, matBronze));
  thumbWheel.rotation.z = Math.PI * 0.5;
  thumbWheel.position.set(L.rReservoir + 0.024 * S, -0.006 * S, 0);
  gimbalInnerOffset.add(thumbWheel);
  thumbWheelGeo.dispose();

  // Oil Filler Cap (+Z/-X Shoulder Asymmetric Accent)
  const fillerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.014 * S, 0.012 * S], [0.011 * S, 0.017 * S], [0, 0.017 * S]
  ], 12));
  const fillerCap = makeMesh('oil_filler_cap', fillerCapGeo, matBronze);
  fillerCap.position.set(-L.rReservoir * 0.52, L.glassBotY - 0.004 * S, L.rReservoir * 0.52);
  fillerCap.rotation.set(0.32, 0, 0.32);
  gimbalInnerOffset.add(fillerCap);
  fillerCapGeo.dispose();

  // 7. Inner Burner Cone, Glowing Flame Core (`core_pivot`), & Ribbed Fresnel Glass Globe
  const burnerGeo = makeLatheProfile([
    [0, L.glassBotY],
    [0.032 * S, L.glassBotY],
    [0.028 * S, L.glassBotY + 0.022 * S],
    [0.016 * S, L.glassBotY + 0.038 * S],
    [0, L.glassBotY + 0.040 * S]
  ], 14);
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_cone', burnerGeo, matBronze));
  gimbalInnerOffset.add(burnerMesh);
  burnerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', gimbalInnerOffset, [0, L.flameY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.4 }
  }));
  const flameGeo = makeSmoothBlob(0.019 * S, {
    wSeg: 10, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 0.72, scaleY: 1.75, scaleZ: 0.72, seed: 11
  });
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // Fresnel Ribbed Glass Globe
  const g0 = L.glassBotY + 0.004 * S;
  const gH = L.glassH;
  const glassGeo = makeLatheProfile([
    [0, g0],
    [L.rGlass * 0.94, g0],
    [L.rGlass * 1.02, g0 + gH * 0.16],
    [L.rGlass * 0.96, g0 + gH * 0.28],
    [L.rGlass * 1.05, g0 + gH * 0.44],
    [L.rGlass * 0.98, g0 + gH * 0.56],
    [L.rGlass * 1.05, g0 + gH * 0.72],
    [L.rGlass * 0.96, g0 + gH * 0.86],
    [L.rGlass * 0.92, g0 + gH],
    [0, g0 + gH]
  ], latheSeg);
  const glassMesh = markNamedPart(makeMesh('fresnel_glass_globe', glassGeo, matGlass, false));
  gimbalInnerOffset.add(glassMesh);
  glassGeo.dispose();

  // 8. Upper Crown Gallery, Vent Louvers, Tiered Chimney Hood, Smoke Cap & Bail Ring
  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.glassTopY - 0.006 * S],
    [L.rGlass * 1.18, L.glassTopY - 0.006 * S],
    [L.rGlass * 1.22, L.glassTopY + 0.008 * S],
    [L.rGlass * 1.06, L.glassTopY + L.galleryH],
    [0, L.glassTopY + L.galleryH]
  ], latheSeg));
  const galleryMesh = markNamedPart(makeMesh('crown_gallery_collar', galleryGeo, matBrass));
  gimbalInnerOffset.add(galleryMesh);
  galleryGeo.dispose();

  const ventGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const vent = makeMesh(`chimney_vent_${i + 1}`, ventGeo, matIron);
    vent.position.set(Math.cos(a) * L.rGlass * 1.02, L.glassTopY + L.galleryH * 0.62, Math.sin(a) * L.rGlass * 1.02);
    vent.rotation.y = -a + Math.PI * 0.5;
    gimbalInnerOffset.add(vent);
  }
  ventGeo.dispose();

  const hoodBaseY = L.glassTopY + L.galleryH - 0.004 * S;
  const hoodGeo = makeLatheProfile([
    [0, hoodBaseY],
    [L.rGlass * 1.10, hoodBaseY],
    [L.rGlass * 0.98, hoodBaseY + (L.hoodTopY - hoodBaseY) * 0.38],
    [L.rGlass * 0.62, hoodBaseY + (L.hoodTopY - hoodBaseY) * 0.78],
    [L.rGlass * 0.56, L.hoodTopY],
    [0, L.hoodTopY]
  ], latheSeg);
  const hoodMesh = markNamedPart(makeMesh('lantern_chimney_hood', hoodGeo, matBronze));
  gimbalInnerOffset.add(hoodMesh);
  hoodGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rStandoff = L.rGlass * 0.44;
    makeStrutBetween(
      `smoke_cap_standoff_${i + 1}`,
      [Math.cos(a) * rStandoff, L.hoodTopY - 0.006 * S, Math.sin(a) * rStandoff],
      [Math.cos(a) * rStandoff, L.smokeCapY + 0.004 * S, Math.sin(a) * rStandoff],
      0.0045 * S, matIron, { embed: 0.005 * S, radialSeg: 6, parent: gimbalInnerOffset }
    );
  }

  const smokeCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.smokeCapY - 0.004 * S],
    [L.rGlass * 0.76, L.smokeCapY - 0.004 * S],
    [L.rGlass * 0.80, L.smokeCapY + 0.004 * S],
    [L.rGlass * 0.48, L.smokeCapY + 0.018 * S],
    [0.016 * S, L.smokeCapY + 0.028 * S],
    [0, L.smokeCapY + 0.030 * S]
  ], latheSeg));
  const smokeCapMesh = markNamedPart(makeMesh('lantern_smoke_cap', smokeCapGeo, matBrass));
  gimbalInnerOffset.add(smokeCapMesh);
  smokeCapGeo.dispose();

  const bailPts = [
    [-0.026 * S, L.smokeCapY + 0.018 * S, 0],
    [-0.032 * S, L.smokeCapY + 0.042 * S, 0],
    [0, L.bailTopY, 0],
    [0.032 * S, L.smokeCapY + 0.042 * S, 0],
    [0.026 * S, L.smokeCapY + 0.018 * S, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, 14, 8, { profile: 'round' });
  const bailMesh = markNamedPart(makeMesh('top_bail_ring', bailGeo, matBrass));
  gimbalInnerOffset.add(bailMesh);
  bailGeo.dispose();

  // 9. Optional Protective Brass Guard Cage (Structure Knob)
  if (L.hasGuardCage) {
    const rCage = L.rGlass + 0.018 * S;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ribPts = [
        [ca * (L.rReservoir * 0.90), L.glassBotY - 0.008 * S, sa * (L.rReservoir * 0.90)],
        [ca * rCage, L.glassBotY + L.glassH * 0.25, sa * rCage],
        [ca * (rCage + 0.005 * S), L.glassBotY + L.glassH * 0.55, sa * (rCage + 0.005 * S)],
        [ca * (L.rGlass * 1.12), L.glassTopY + 0.006 * S, sa * (L.rGlass * 1.12)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, 12, 6, { profile: 'round' });
      const ribMesh = makeMesh(`guard_cage_rib_${i + 1}`, ribGeo, matBrass);
      gimbalInnerOffset.add(ribMesh);
      ribGeo.dispose();
    }

    const hoopPts = [];
    const rHoop = rCage + 0.004 * S;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      hoopPts.push([Math.cos(a) * rHoop, L.glassBotY + L.glassH * 0.52, Math.sin(a) * rHoop]);
    }
    const hoopGeo = makeTaperedTube(hoopPts, 0.0048 * S, 20, 6, { closed: true, profile: 'round' });
    const hoopMesh = markNamedPart(makeMesh('guard_cage_hoop', hoopGeo, matBrass));
    gimbalInnerOffset.add(hoopMesh);
    hoopGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', gimbalInnerOffset, [0, L.flameY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', gimbalInnerOffset, [0, L.bailTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rBaseTop * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, flangeMesh], {
    name: 'col_lantern_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(gimbalInnerOffset, {
    name: 'col_lantern_gimbal',
    type: 'sphere',
    parentNode: gimbalInnerOffset,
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