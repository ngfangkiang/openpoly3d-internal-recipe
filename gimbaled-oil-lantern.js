// Asset: gimbaled_oil_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Maritime 2-axis gimbaled brass oil lantern with counterweight fount, hurricane globe, guard cage, and wick lever.
// Rig: hinge_mechanism (gimbal_outer_pivot -> gimbal_inner_pivot -> lever_pivot & core_pivot) · Zeroed Rest Pose.

export const meta = {
  id: 'gimbaled_oil_lantern',
  name: 'Gimbaled Oil Lantern',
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
  affordances: ['placeable_floor', 'light_source', 'articulated_gimbal', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'gimbal', 'maritime', 'nautical', 'brass', 'oil_lamp', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the burner flame inside the hurricane glass for fire or glow VFX',
    top_stack: 'Top carry bail eye-ring for overhead chain hanging or small charm attachments',
    slot_1: 'Adjacent deck spot beside the pedestal for an oil can or matchbox'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_brass',
      options: ['maritime_brass', 'oxidized_copper', 'ironclad_storm']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Maritime Brass Hero',
      values: {
        colorway: 'maritime_brass',
        accentColor: '',
        lanternHeight: 0.68,
        hasGuardCage: true,
        gimbalTilt: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Storm Lamp',
      values: {
        colorway: 'ironclad_storm',
        accentColor: '',
        lanternHeight: 0.56,
        hasGuardCage: false,
        gimbalTilt: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Verdigris Beacon',
      values: {
        colorway: 'oxidized_copper',
        accentColor: '',
        lanternHeight: 0.84,
        hasGuardCage: true,
        gimbalTilt: 0.5,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Watch Warm Glow',
      values: {
        colorway: 'maritime_brass',
        accentColor: '#FF9E2C',
        lanternHeight: 0.72,
        hasGuardCage: true,
        gimbalTilt: -0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Globe Arcane Watch',
      values: {
        colorway: 'oxidized_copper',
        accentColor: '#00E5FF',
        lanternHeight: 0.64,
        hasGuardCage: false,
        gimbalTilt: 0.6,
        nightMode: true,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_oil_filler_can',
    'ship_deck_wall_sconce',
    'nautical_compass_box',
    'storm_hurricane_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maritime_brass', 'oxidized_copper', 'ironclad_storm'], 'maritime_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.56, 0.84, 0.68);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const gimbalTilt = clamp(options.gimbalTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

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
    maritime_brass: {
      primary: '#D4A24C',
      secondary: '#B57B3A',
      iron: '#3A414A',
      wood: '#7A4E2D',
      glass: '#D6EEF8',
      flame: '#FF9E2C',
      plaqueBg: '#2C2217'
    },
    oxidized_copper: {
      primary: '#B86E4B',
      secondary: '#5D9B8B',
      iron: '#343D44',
      wood: '#5E3D28',
      glass: '#CBEFE8',
      flame: '#FFAE42',
      plaqueBg: '#213330'
    },
    ironclad_storm: {
      primary: '#525C68',
      secondary: '#C89B4B',
      iron: '#2B3038',
      wood: '#4E3828',
      glass: '#C9E2F5',
      flame: '#FF8C32',
      plaqueBg: '#1F252E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const hScale = lanternHeight / 0.68;
  const baseH = 0.082 * S;
  const rBaseOuter = 0.146 * S;
  const rBaseTop = 0.092 * S;
  const rOuterRing = 0.138 * S;
  const rInnerRing = 0.114 * S;
  const yokeHalfW = rOuterRing + 0.026 * S;
  const gimbalY = baseH + 0.218 * S * hScale;
  const fountBotY = -0.162 * S * hScale;
  const fountShoulderY = 0.034 * S * hScale;
  const galleryBotY = 0.030 * S * hScale;
  const galleryTopY = 0.074 * S * hScale;
  const globeBotY = 0.068 * S * hScale;
  const globeTopY = 0.212 * S * hScale;
  const rGlobeBelly = 0.085 * S;
  const hoodBotY = globeTopY - 0.008 * S;
  const hoodTopY = 0.316 * S * hScale;
  const bailTopY = 0.376 * S * hScale;

  const L = strictLayout({
    S,
    hScale,
    baseH,
    rBaseOuter,
    rBaseTop,
    rOuterRing,
    rInnerRing,
    yokeHalfW,
    gimbalY,
    fountBotY,
    fountShoulderY,
    galleryBotY,
    galleryTopY,
    globeBotY,
    globeTopY,
    rGlobeBelly,
    hoodBotY,
    hoodTopY,
    bailTopY,
    hasGuardCage
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matBrass = makeMat('mat_lantern_brass', 'primary_surface', {
    color: pal.primary,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCopper = makeMat('mat_lantern_copper', 'secondary_trim', {
    color: pal.secondary,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWick = makeMat('mat_lantern_wick', 'cloth_accent', {
    color: '#3A322C',
    roughness: 0.88,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 3
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: '#FFF4D2',
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.60,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.60,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_lantern_halo', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.48 : 0.22,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.40 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.primary);
    if (matByName.mat_lantern_copper) matByName.mat_lantern_copper.color.set(p.secondary);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.60);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
    if (matByName.mat_lantern_halo) {
      matByName.mat_lantern_halo.color.set(fHex);
      matByName.mat_lantern_halo.opacity = isNight ? 0.48 : 0.22;
      setDayEmissive(matByName.mat_lantern_halo, fHex, 0.35);
      setNightEmissive(matByName.mat_lantern_halo, fHex, 1.40);
    }
  });

  // ---- 1. Weighted Maritime Pedestal Base & Teak Inlay ----
  const segRadial = lodSeg(24, 14);
  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBaseOuter, 0],
    [L.rBaseOuter, 0.016 * S],
    [L.rBaseOuter * 0.94, 0.026 * S],
    [L.rBaseOuter * 0.82, 0.036 * S],
    [L.rBaseTop * 1.14, 0.056 * S],
    [L.rBaseTop * 1.04, 0.072 * S],
    [L.rBaseTop, L.baseH],
    [0, L.baseH]
  ], segRadial, null, 38));
  const pedestalMesh = markNamedPart(makeMesh('lantern_pedestal', pedestalGeo, matBrass));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const woodRingGeo = makeLatheProfile([
    [0, 0.026 * S],
    [L.rBaseOuter * 0.90, 0.026 * S],
    [L.rBaseOuter * 0.88, 0.044 * S],
    [L.rBaseTop * 1.10, 0.054 * S],
    [0, 0.054 * S]
  ], segRadial, null, 35);
  const woodRingMesh = markNamedPart(makeMesh('lantern_wood_inlay', woodRingGeo, matWood));
  animGroup.add(woodRingMesh);
  woodRingGeo.dispose();

  const centerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.004 * S],
    [L.rBaseTop * 0.62, L.baseH - 0.004 * S],
    [L.rBaseTop * 0.56, L.baseH + 0.014 * S],
    [L.rBaseTop * 0.34, L.baseH + 0.022 * S],
    [0, L.baseH + 0.024 * S]
  ], lodSeg(18, 12), null, 35));
  const centerCapMesh = makeMesh('pedestal_center_boss', centerCapGeo, matIron);
  animGroup.add(centerCapMesh);
  centerCapGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`base_deck_bolt_${i + 1}`, boltGeo, matIron);
    bolt.position.set(Math.cos(ang) * L.rBaseOuter * 0.89, 0.026 * S, Math.sin(ang) * L.rBaseOuter * 0.89);
    bolt.scale.set(1, 0.65, 1);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Front compass medallion housing + circular decal
  const rMedallion = 0.028 * S;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rMedallion, 0],
    [rMedallion * 0.96, 0.012 * S],
    [rMedallion * 0.88, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(16, 12), null, 35));
  medGeo.rotateX(Math.PI * 0.5);
  const frontMedallion = markNamedPart(makeMesh('pedestal_compass_medallion', medGeo, matCopper));
  frontMedallion.position.set(0, 0.044 * S, L.rBaseOuter * 0.82);
  frontMedallion.rotation.x = -0.22;
  animGroup.add(frontMedallion);
  medGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_compass_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.plaqueBg,
      primaryColor: '#F3D287',
      accentColor: '#FF9E2C'
    });
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('pedestal_compass_face', frontMedallion, matCompassDecal, [rMedallion * 1.62, rMedallion * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: frontMedallion
  });

  // Back-3/4 maker's brass serial plaque
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, smooth));
  const backPlaque = makeMesh('pedestal_rear_plaque', backPlaqueGeo, matCopper);
  backPlaque.position.set(0, 0.043 * S, -L.rBaseOuter * 0.84);
  backPlaque.rotation.x = 0.20;
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_rear_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08A';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 1884 · MK-IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('pedestal_rear_serial', backPlaque, matRearPlateDecal, [0.056 * S, 0.022 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: backPlaque
  });

  // ---- 2. Twin Sculpted U-Yoke Cradle Arms & Trunnion Bearings ----
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.046 * S, 0.005 * S, 1, smooth));
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.022 * S, -0.014 * S],
    [0.024 * S, 0.0],
    [0.020 * S, 0.016 * S],
    [0.014 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10), null, 35));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.008 * S],
    [0.016 * S, 0.012 * S],
    [0.016 * S, 0.022 * S],
    [0.011 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8), null, 32));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * L.rBaseTop * 0.72, L.baseH - 0.010 * S, 0],
      [sx * (L.yokeHalfW * 0.78), L.baseH + 0.032 * S * hScale, 0],
      [sx * (L.yokeHalfW * 0.99), L.baseH + 0.110 * S * hScale, 0],
      [sx * L.yokeHalfW, L.gimbalY - 0.022 * S, 0],
      [sx * L.yokeHalfW, L.gimbalY + 0.012 * S, 0]
    ];
    const armGeo = makeTaperedTube(
      armPts,
      [0.015 * S, 0.013 * S, 0.012 * S, 0.013 * S, 0.011 * S],
      lodSeg(18, 12),
      lodSeg(10, 6),
      { profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1], capEnds: true }
    );
    const armMesh = markNamedPart(makeMesh(`yoke_arm_${tag}`, armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const flange = makeMesh(`yoke_flange_${tag}`, flangeGeo, matIron);
    flange.position.set(sx * L.rBaseTop * 0.74, L.baseH + 0.004 * S, 0);
    animGroup.add(flange);

    makeStrutBetween(
      `yoke_brace_${tag}`,
      [sx * L.rBaseOuter * 0.76, 0.044 * S, 0],
      [sx * (L.yokeHalfW * 0.92), L.baseH + 0.088 * S * hScale, 0],
      [0.0075 * S, 0.0065 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const bearing = makeMesh(`yoke_bearing_${tag}`, bearingGeo, matCopper);
    bearing.position.set(sx * L.yokeHalfW, L.gimbalY, 0);
    bearing.rotation.z = -sx * Math.PI * 0.5;
    animGroup.add(bearing);

    const knob = makeMesh(`yoke_thumbscrew_${tag}`, knobGeo, matBrass);
    knob.position.set(sx * (L.yokeHalfW + 0.016 * S), L.gimbalY, 0);
    knob.rotation.z = -sx * Math.PI * 0.5;
    animGroup.add(knob);
  }
  flangeGeo.dispose();
  bearingGeo.dispose();
  knobGeo.dispose();

  // ---- 3. Outer Gimbal Ring (Pitch Axis X) ----
  const gimbalOuterPivot = markNamedPart(mountPivotAtLocal('gimbal_outer_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const gimbalOuterOffset = makeOffsetGroup(gimbalOuterPivot, 'gimbal_outer_offset', {
    rot: [gimbalTilt * 0.42, 0, 0]
  });

  const outerRingPts = [];
  const outerRingSegs = lodSeg(28, 18);
  for (let i = 0; i < outerRingSegs; i++) {
    const a = (i / outerRingSegs) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
  }
  const outerRingGeo = makeTaperedTube(outerRingPts, 0.0105 * S, outerRingSegs, 8, {
    profile: 'rect',
    aspect: 1.65,
    normalHint: [0, 1, 0],
    closed: true
  });
  const outerRingMesh = markNamedPart(makeMesh('gimbal_outer_ring', outerRingGeo, matBrass));
  gimbalOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `outer_trunnion_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.rOuterRing - 0.004 * S), 0, 0],
      [sx * (L.yokeHalfW + 0.006 * S), 0, 0],
      0.0075 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 8, parent: gimbalOuterOffset }
    );
  }
  for (const sz of [-1, 1]) {
    const zBoss = makeMesh(`outer_z_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matCopper);
    zBoss.position.set(0, 0, sz * L.rOuterRing);
    gimbalOuterOffset.add(zBoss);
  }
  bossGeo.dispose();

  // ---- 4. Inner Gimbal Ring & Suspended Lantern Assembly (Roll Axis Z) ----
  const gimbalInnerPivot = markNamedPart(mountPivotAtLocal('gimbal_inner_pivot', gimbalOuterOffset, [0, 0, 0], {
    role: 'gimbal_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-40, 40] }
  }));
  const gimbalInnerOffset = makeOffsetGroup(gimbalInnerPivot, 'gimbal_inner_offset', {
    rot: [0, 0, -gimbalTilt * 0.34]
  });

  const innerRingPts = [];
  const innerRingSegs = lodSeg(24, 16);
  for (let i = 0; i < innerRingSegs; i++) {
    const a = (i / innerRingSegs) * Math.PI * 2;
    innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
  }
  const innerRingGeo = makeTaperedTube(innerRingPts, 0.009 * S, innerRingSegs, 8, {
    profile: 'rect',
    aspect: 1.45,
    normalHint: [0, 1, 0],
    closed: true
  });
  const innerRingMesh = markNamedPart(makeMesh('gimbal_inner_ring', innerRingGeo, matCopper));
  gimbalInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `inner_trunnion_${sz > 0 ? 'f' : 'b'}`,
      [0, 0, sz * (L.rInnerRing - 0.004 * S)],
      [0, 0, sz * (L.rOuterRing + 0.004 * S)],
      0.0065 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 8, parent: gimbalInnerOffset }
    );
  }

  // 4 radial clamp lugs bridging inner gimbal ring to oil fount collar
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    makeStrutBetween(
      `fount_clamp_lug_${i + 1}`,
      [Math.cos(ang) * (L.rInnerRing - 0.003 * S), 0, Math.sin(ang) * (L.rInnerRing - 0.003 * S)],
      [Math.cos(ang) * 0.086 * S, -0.008 * S * hScale, Math.sin(ang) * 0.086 * S],
      0.007 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: gimbalInnerOffset }
    );
  }

  // Weighted Oil Reservoir Fount & Counterweight Bowl
  const fountGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.fountBotY],
    [0.016 * S, L.fountBotY + 0.012 * S * hScale],
    [0.048 * S, L.fountBotY + 0.028 * S * hScale],
    [0.068 * S, L.fountBotY + 0.056 * S * hScale],
    [0.094 * S, -0.068 * S * hScale],
    [0.098 * S, -0.026 * S * hScale],
    [0.092 * S, 0.0],
    [0.086 * S, 0.018 * S * hScale],
    [0.068 * S, L.fountShoulderY],
    [0, L.fountShoulderY]
  ], segRadial, null, 36));
  const fountMesh = markNamedPart(makeMesh('oil_reservoir', fountGeo, matBrass));
  gimbalInnerOffset.add(fountMesh);
  fountGeo.dispose();

  // Molded waist band on fount
  const fountBandGeo = makeLatheProfile([
    [0.091 * S, -0.038 * S * hScale],
    [0.102 * S, -0.032 * S * hScale],
    [0.102 * S, -0.014 * S * hScale],
    [0.091 * S, -0.008 * S * hScale]
  ], segRadial, null, 30);
  const fountBandMesh = makeMesh('oil_reservoir_rib', fountBandGeo, matCopper);
  gimbalInnerOffset.add(fountBandMesh);
  fountBandGeo.dispose();

  // Asymmetric Fuel Filler Cap + safety tether chain on front-left shoulder
  const fillerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [0.016 * S, -0.006 * S],
    [0.016 * S, 0.010 * S],
    [0.020 * S, 0.013 * S],
    [0.020 * S, 0.022 * S],
    [0.015 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10), null, 32));
  const fillerCap = markNamedPart(makeMesh('fuel_filler_cap', fillerGeo, matCopper));
  fillerCap.position.set(0.056 * S, 0.018 * S * hScale, 0.042 * S);
  fillerCap.rotation.set(0.28, 0, -0.36);
  gimbalInnerOffset.add(fillerCap);
  fillerGeo.dispose();

  makeStrutBetween(
    'filler_safety_tether',
    [0.048 * S, 0.026 * S * hScale, 0.034 * S],
    [0.052 * S, L.galleryBotY + 0.012 * S * hScale, 0.016 * S],
    0.0028 * S,
    matIron,
    { embed: 0.006 * S, radialSeg: 6, parent: gimbalInnerOffset }
  );

  // Burner Gallery Crown
  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.galleryBotY],
    [0.064 * S, L.galleryBotY],
    [0.072 * S, L.galleryBotY + 0.014 * S * hScale],
    [0.068 * S, L.galleryTopY - 0.008 * S * hScale],
    [0.062 * S, L.galleryTopY],
    [0, L.galleryTopY]
  ], segRadial, null, 34));
  const galleryMesh = markNamedPart(makeMesh('burner_gallery', galleryGeo, matCopper));
  gimbalInnerOffset.add(galleryMesh);
  galleryGeo.dispose();

  // ---- 5. Articulated Wick-Adjuster Lever & Thumbwheel (Right Side -X) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', gimbalInnerOffset, [-0.064 * S, (L.galleryBotY + L.galleryTopY) * 0.52, 0], {
    role: 'wick_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));

  makeStrutBetween(
    'wick_adjust_shaft',
    [0.014 * S, 0, 0],
    [-0.038 * S, 0, 0],
    0.0055 * S,
    matIron,
    { embed: 0.006 * S, radialSeg: 8, parent: leverPivot }
  );

  const thumbWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [0.018 * S, -0.005 * S],
    [0.020 * S, 0],
    [0.018 * S, 0.005 * S],
    [0, 0.005 * S]
  ], lodSeg(14, 10), null, 30));
  const thumbWheel = markNamedPart(makeMesh('wick_thumbwheel', thumbWheelGeo, matBrass));
  thumbWheel.position.set(-0.040 * S, 0, 0);
  thumbWheel.rotation.z = Math.PI * 0.5;
  leverPivot.add(thumbWheel);
  thumbWheelGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.006 * S, -0.006 * S], [0.006 * S, -0.006 * S], [0.005 * S, 0.036 * S], [0, 0.044 * S], [-0.005 * S, 0.036 * S]],
    0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const leverArm = makeMesh('wick_snuffer_tab', leverArmGeo, matCopper);
  leverArm.position.set(-0.024 * S, 0, 0);
  leverArm.rotation.x = 0.25;
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  // ---- 6. Glowing Flame Core (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', gimbalInnerOffset, [0, L.galleryTopY - 0.002 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 2.2 }
  }));

  const wickNozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, smooth));
  const wickNozzle = makeMesh('burner_wick_nozzle', wickNozzleGeo, matBrass);
  wickNozzle.position.set(0, 0.008 * S, 0);
  corePivot.add(wickNozzle);
  wickNozzleGeo.dispose();

  const wickTipGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, smooth);
  const wickTip = makeMesh('burner_wick_tip', wickTipGeo, matWick);
  wickTip.position.set(0, 0.020 * S, 0);
  corePivot.add(wickTip);
  wickTipGeo.dispose();

  const flameCoreGeo = makeLatheProfile([
    [0, 0.018 * S],
    [0.013 * S, 0.026 * S],
    [0.018 * S, 0.042 * S * hScale],
    [0.012 * S, 0.062 * S * hScale],
    [0.004 * S, 0.078 * S * hScale],
    [0, 0.086 * S * hScale]
  ], lodSeg(14, 10), [1.0, 1.0, 0.85], 45);
  const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameCoreGeo, matFlame, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, 0.014 * S],
    [0.022 * S, 0.026 * S],
    [0.030 * S, 0.046 * S * hScale],
    [0.020 * S, 0.072 * S * hScale],
    [0.007 * S, 0.092 * S * hScale],
    [0, 0.102 * S * hScale]
  ], lodSeg(14, 10), [1.0, 1.0, 0.90], 45);
  const flameHalo = makeMesh('lantern_flame_halo', flameHaloGeo, matHalo, false);
  corePivot.add(flameHalo);
  flameHaloGeo.dispose();

  // ---- 7. Bulged Hurricane Glass Globe ----
  const globeH = L.globeTopY - L.globeBotY;
  const glassGeo = makeLatheProfile([
    [0.056 * S, L.globeBotY],
    [0.064 * S, L.globeBotY + globeH * 0.14],
    [L.rGlobeBelly, L.globeBotY + globeH * 0.44],
    [L.rGlobeBelly * 0.96, L.globeBotY + globeH * 0.68],
    [0.064 * S, L.globeBotY + globeH * 0.88],
    [0.054 * S, L.globeTopY]
  ], segRadial, null, 50);
  const glassMesh = markNamedPart(makeMesh('hurricane_glass', glassGeo, matGlass, false));
  gimbalInnerOffset.add(glassMesh);
  glassGeo.dispose();

  // ---- 8. Optional 4-Bar Brass Hurricane Guard Cage (Structure Knob) ----
  if (hasGuardCage) {
    const rCage = L.rGlobeBelly + 0.011 * S;
    const cageMidY = L.globeBotY + globeH * 0.48;
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * 0.064 * S, L.galleryTopY - 0.008 * S, sa * 0.064 * S],
        [ca * (rCage * 0.92), L.globeBotY + globeH * 0.18, sa * (rCage * 0.92)],
        [ca * rCage, cageMidY, sa * rCage],
        [ca * (rCage * 0.88), L.globeBotY + globeH * 0.80, sa * (rCage * 0.88)],
        [ca * 0.060 * S, L.hoodBotY + 0.012 * S, sa * 0.060 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0046 * S, lodSeg(14, 10), 6, { capEnds: true });
      const ribMesh = makeMesh(`guard_cage_rib_${i + 1}`, ribGeo, matBrass);
      gimbalInnerOffset.add(ribMesh);
      ribGeo.dispose();
    }

    const hoopPts = [];
    const hoopSegs = lodSeg(24, 16);
    for (let i = 0; i < hoopSegs; i++) {
      const a = (i / hoopSegs) * Math.PI * 2;
      hoopPts.push([Math.cos(a) * rCage, cageMidY, Math.sin(a) * rCage]);
    }
    const hoopGeo = makeTaperedTube(hoopPts, 0.0042 * S, hoopSegs, 6, { closed: true });
    const hoopMesh = markNamedPart(makeMesh('guard_cage_hoop', hoopGeo, matBrass));
    gimbalInnerOffset.add(hoopMesh);
    hoopGeo.dispose();
  }

  // ---- 9. Stepped Vented Smoke-Bell Chimney & Top Carry Bail ----
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hoodBotY],
    [0.062 * S, L.hoodBotY],
    [0.068 * S, L.hoodBotY + 0.012 * S * hScale],
    [0.092 * S, L.hoodBotY + 0.022 * S * hScale],
    [0.088 * S, L.hoodBotY + 0.032 * S * hScale],
    [0.056 * S, L.hoodBotY + 0.044 * S * hScale],
    [0.052 * S, L.hoodBotY + 0.074 * S * hScale],
    [0.064 * S, L.hoodBotY + 0.082 * S * hScale],
    [0.046 * S, L.hoodBotY + 0.096 * S * hScale],
    [0.016 * S, L.hoodTopY - 0.006 * S],
    [0.018 * S, L.hoodTopY],
    [0, L.hoodTopY + 0.008 * S]
  ], segRadial, null, 36));
  const hoodMesh = markNamedPart(makeMesh('chimney_hood', hoodGeo, matBrass));
  gimbalInnerOffset.add(hoodMesh);
  hoodGeo.dispose();

  const ventSlotGeo = makeRoundedBox(0.014 * S, 0.022 * S * hScale, 0.008 * S, 0.002 * S, 1, smooth);
  const rimRivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const vent = makeMesh(`chimney_vent_${i + 1}`, ventSlotGeo, matIron);
    vent.position.set(Math.sin(ang) * 0.052 * S, L.hoodBotY + 0.058 * S * hScale, Math.cos(ang) * 0.052 * S);
    vent.rotation.y = ang;
    gimbalInnerOffset.add(vent);

    const rivet = makeMesh(`hood_rim_rivet_${i + 1}`, rimRivetGeo, matCopper);
    rivet.position.set(Math.sin(ang + Math.PI / 6) * 0.088 * S, L.hoodBotY + 0.027 * S * hScale, Math.cos(ang + Math.PI / 6) * 0.088 * S);
    gimbalInnerOffset.add(rivet);
  }
  ventSlotGeo.dispose();
  rimRivetGeo.dispose();

  // Arched Carry Bail & Overhead Hanging Eye-Ring
  const bailPts = [
    [-0.056 * S, L.hoodBotY + 0.042 * S * hScale, 0],
    [-0.072 * S, L.hoodTopY - 0.012 * S * hScale, 0],
    [-0.036 * S, L.bailTopY - 0.018 * S, 0],
    [0, L.bailTopY - 0.012 * S, 0],
    [0.036 * S, L.bailTopY - 0.018 * S, 0],
    [0.072 * S, L.hoodTopY - 0.012 * S * hScale, 0],
    [0.056 * S, L.hoodBotY + 0.042 * S * hScale, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, lodSeg(18, 12), 8, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('carry_bail', bailGeo, matCopper));
  gimbalInnerOffset.add(bailMesh);
  bailGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, lodSeg(16, 10));
  const eyeRing = makeMesh('hanging_eye_ring', eyeRingGeo, matIron);
  eyeRing.position.set(0, L.bailTopY + 0.002 * S, 0);
  gimbalInnerOffset.add(eyeRing);
  eyeRingGeo.dispose();

  // ---- 10. Sockets & Analytical Colliders ----
  addSocket('interior_socket', corePivot, [0, 0.042 * S * hScale, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', gimbalInnerOffset, [0, L.bailTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBaseOuter + 0.045 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([pedestalMesh, woodRingMesh], {
    name: 'col_lantern_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([fountMesh, glassMesh, hoodMesh], {
    name: 'col_lantern_body',
    type: 'capsule',
    parentNode: gimbalInnerOffset,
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