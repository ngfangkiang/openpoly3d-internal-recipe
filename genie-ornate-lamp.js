// Asset: genie_ornate_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted hollow-chamber Arabian genie lamp with S-curve spout, scroll handle, hinged onion-dome lid & glowing core.

export const meta = {
  id: 'genie_ornate_lamp',
  name: 'Genie Ornate Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'magic_relic', 'customizable_colorway'],
  sceneTags: ['genie', 'lamp', 'arabian', 'ornate', 'magic', 'relic', 'lighting', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow lamp chamber beneath the hinged dome lid for glowing genie essence or relic pickups',
    top_stack: 'Apex of the hinged onion-dome lid finial for small floating wisps or magical sigils',
    custom_spout_fx: 'Forward upturned spout mouth for genie smoke plumes, sparks, or magic breath VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_brass',
      options: ['imperial_brass', 'sultan_gold', 'moonlit_silver', 'verdigris_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoutLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.70,
      max: 1.40,
      step: 0.05
    },
    hasFiligreeAndGems: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Brass Genie Lamp',
      values: {
        colorway: 'imperial_brass',
        accentColor: '',
        spoutLength: 0.36,
        scale: 1.0,
        hasFiligreeAndGems: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Ancient Bronze Lamp',
      values: {
        colorway: 'verdigris_bronze',
        accentColor: '',
        spoutLength: 0.26,
        scale: 0.75,
        hasFiligreeAndGems: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Sultan Ceremonial Lamp',
      values: {
        colorway: 'sultan_gold',
        accentColor: '',
        spoutLength: 0.48,
        scale: 1.35,
        hasFiligreeAndGems: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Moonlit Awakened Genie Lamp',
      values: {
        colorway: 'moonlit_silver',
        accentColor: '#00E5FF',
        spoutLength: 0.40,
        scale: 1.05,
        hasFiligreeAndGems: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Long-Spout Merchant Lamp',
      values: {
        colorway: 'verdigris_bronze',
        accentColor: '#FF9E2C',
        spoutLength: 0.44,
        scale: 0.95,
        hasFiligreeAndGems: false,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arabian_hanging_lantern',
    'ornate_incense_censer',
    'jeweled_treasure_coffer',
    'brass_astrological_astrolabe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['imperial_brass', 'sultan_gold', 'moonlit_silver', 'verdigris_bronze'],
    'imperial_brass'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoutLength = clamp(options.spoutLength, 0.26, 0.48, 0.36);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);
  const hasFiligreeAndGems = options.hasFiligreeAndGems !== undefined ? Boolean(options.hasFiligreeAndGems) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    spoutLength,
    scale: scaleVal,
    hasFiligreeAndGems,
    openAmount,
    nightMode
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
    imperial_brass: {
      brass: '#D4A24C',
      bronze: '#6E4B26',
      enamel: '#1D5E7A',
      velvet: '#7B2038',
      gem: '#00E5FF'
    },
    sultan_gold: {
      brass: '#E8BC4A',
      bronze: '#8A5A24',
      enamel: '#8C1F38',
      velvet: '#2A4078',
      gem: '#FF3B6B'
    },
    moonlit_silver: {
      brass: '#B8C4D0',
      bronze: '#525C6B',
      enamel: '#2F4F8F',
      velvet: '#4B286D',
      gem: '#00E5FF'
    },
    verdigris_bronze: {
      brass: '#9E7B44',
      bronze: '#485A52',
      enamel: '#2F7A6A',
      velvet: '#5A3A22',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rFoot = 0.128 * S;
  const pedestalH = 0.118 * S;
  const rBellyX = 0.148 * S;
  const bellyStretchZ = 1.32;
  const rBellyZ = rBellyX * bellyStretchZ;
  const bellyBotY = pedestalH - 0.014 * S;
  const bellyH = 0.172 * S;
  const bellyMidY = bellyBotY + bellyH * 0.48;
  const neckY = bellyBotY + bellyH;
  const rNeck = 0.086 * S;
  const chamberFloorY = bellyBotY + 0.036 * S;
  const lidHingeY = neckY + 0.008 * S;
  const lidHingeZ = -rNeck * 1.04;
  const lidDomeH = 0.082 * S;
  const lidFinialH = 0.044 * S;
  const spoutLen = spoutLength * S;
  const spoutTipZ = rBellyZ * 0.72 + spoutLen;
  const spoutTipY = neckY + 0.056 * S;
  const handleBackZ = -rBellyZ - 0.155 * S;
  const handleTopY = neckY + 0.132 * S;

  const L = strictLayout({
    S,
    rFoot,
    pedestalH,
    rBellyX,
    bellyStretchZ,
    rBellyZ,
    bellyBotY,
    bellyH,
    bellyMidY,
    neckY,
    rNeck,
    chamberFloorY,
    lidHingeY,
    lidHingeZ,
    lidDomeH,
    lidFinialH,
    spoutLen,
    spoutTipZ,
    spoutTipY,
    handleBackZ,
    handleTopY,
    hasFiligreeAndGems
  });

  const matBrass = makeMat('mat_lamp_brass', 'primary_surface', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_lamp_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matEnamel = makeMat('mat_lamp_enamel', 'secondary_trim', {
    color: pal.enamel,
    roughness: 0.42,
    metalness: 0.08
  });
  const matVelvet = makeMat('mat_lamp_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_lamp_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFiligreeDecal = makeCanvasDecal('mat_lamp_filigree_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.enamel,
      primaryColor: pal.brass,
      accentColor: gemHex,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.32,
    clipCircle: true,
    transparent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_bronze) matByName.mat_lamp_bronze.color.set(p.bronze);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_velvet) matByName.mat_lamp_velvet.color.set(p.velvet);
    if (matByName.mat_lamp_gem) {
      matByName.mat_lamp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_gem, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segRing = lodSeg(16, 10);

  // 1. Ornate Flared Pedestal Foot & Velvet Base Pad
  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot * 0.90, 0.008 * S],
    [0, 0.008 * S]
  ], segLathe);
  const basePad = makeMesh('lamp_base_velvet_pad', basePadGeo, matVelvet);
  animGroup.add(basePad);
  basePadGeo.dispose();

  const pedestalGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rFoot, 0.005 * S],
    [L.rFoot * 1.02, 0.018 * S],
    [L.rFoot * 0.92, 0.032 * S],
    [L.rFoot * 0.72, 0.048 * S],
    [L.rFoot * 0.42, 0.068 * S],
    [L.rFoot * 0.36, 0.082 * S],
    [L.rFoot * 0.48, 0.098 * S],
    [L.rFoot * 0.76, L.pedestalH],
    [0, L.pedestalH]
  ], segLathe);
  const pedestalMesh = markNamedPart(makeMesh('lamp_pedestal_foot', pedestalGeo, matBrass));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const footRimGeo = new THREE.TorusGeometry(L.rFoot * 0.96, 0.010 * S, 8, segLathe);
  footRimGeo.rotateX(Math.PI / 2);
  const footRim = makeMesh('lamp_foot_rim', footRimGeo, matBronze);
  footRim.position.set(0, 0.018 * S, 0);
  animGroup.add(footRim);
  footRimGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rFoot * 0.40, 0.009 * S, 8, segRing);
  waistRingGeo.rotateX(Math.PI / 2);
  const waistRing = makeMesh('lamp_pedestal_waist_ring', waistRingGeo, matBronze);
  waistRing.position.set(0, 0.080 * S, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 2. Watertight Hollow-Chamber Lamp Belly (elongated along Z)
  const rInnerMouth = L.rNeck - 0.016 * S;
  const bellyGeo = makeLatheProfile([
    [0, L.bellyBotY],
    [L.rBellyX * 0.62, L.bellyBotY + 0.006 * S],
    [L.rBellyX * 0.92, L.bellyBotY + L.bellyH * 0.24],
    [L.rBellyX, L.bellyMidY],
    [L.rBellyX * 0.95, L.bellyBotY + L.bellyH * 0.70],
    [L.rBellyX * 0.74, L.bellyBotY + L.bellyH * 0.88],
    [L.rNeck * 0.98, L.neckY],
    [rInnerMouth, L.neckY],
    [rInnerMouth * 0.92, L.bellyMidY],
    [rInnerMouth * 0.72, L.chamberFloorY],
    [0, L.chamberFloorY]
  ], segLathe, [1.0, 1.0, L.bellyStretchZ]);
  const bellyMesh = markNamedPart(makeMesh('lamp_belly', bellyGeo, matBrass));
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Interior Velvet Chamber Liner
  const chamberVelvetGeo = makeLatheProfile([
    [0, L.chamberFloorY - 0.002 * S],
    [rInnerMouth * 0.70, L.chamberFloorY - 0.002 * S],
    [rInnerMouth * 0.74, L.chamberFloorY + 0.010 * S],
    [0, L.chamberFloorY + 0.008 * S]
  ], segRing, [1.0, 1.0, L.bellyStretchZ]);
  const chamberVelvet = makeMesh('lamp_chamber_velvet', chamberVelvetGeo, matVelvet);
  animGroup.add(chamberVelvet);
  chamberVelvetGeo.dispose();

  // Equatorial Cloisonne Enamel Band & Raised Framing Bead Rings (+0.006 * S clearance)
  const enamelBandGeo = makeLatheProfile([
    [L.rBellyX * 0.96, L.bellyMidY - 0.024 * S],
    [L.rBellyX + 0.006 * S, L.bellyMidY - 0.018 * S],
    [L.rBellyX + 0.007 * S, L.bellyMidY + 0.018 * S],
    [L.rBellyX * 0.96, L.bellyMidY + 0.024 * S]
  ], segLathe, [1.0, 1.0, L.bellyStretchZ]);
  const enamelBand = markNamedPart(makeMesh('lamp_belly_enamel_band', enamelBandGeo, matEnamel));
  animGroup.add(enamelBand);
  enamelBandGeo.dispose();

  const beadRingGeo = new THREE.TorusGeometry(L.rBellyX + 0.007 * S, 0.0065 * S, 8, segLathe);
  beadRingGeo.rotateX(Math.PI / 2);
  beadRingGeo.scale(1.0, 1.0, L.bellyStretchZ);
  for (const [bTag, bOffY] of [['lower', -0.021 * S], ['upper', 0.021 * S]]) {
    const bead = makeMesh(`lamp_belly_bead_${bTag}`, beadRingGeo, matBronze);
    bead.position.set(0, L.bellyMidY + bOffY, 0);
    animGroup.add(bead);
  }
  beadRingGeo.dispose();

  // Neck Gallery Collar (round lip framing the hinged dome lid)
  const collarGeo = makeLatheProfile([
    [L.rNeck * 0.94, L.neckY - 0.012 * S],
    [L.rNeck * 1.12, L.neckY - 0.006 * S],
    [L.rNeck * 1.15, L.neckY + 0.008 * S],
    [L.rNeck * 1.04, L.neckY + 0.014 * S],
    [rInnerMouth * 0.98, L.neckY + 0.010 * S],
    [rInnerMouth * 0.98, L.neckY - 0.012 * S]
  ], segLathe);
  const collarMesh = markNamedPart(makeMesh('lamp_neck_collar', collarGeo, matBronze));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Side Arabesque Sunburst Medallions (Circular Decals)
  for (const [sTag, faceName] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`lamp_flank_medallion_${sTag}`, bellyMesh, matFiligreeDecal, [0.092 * S, 0.092 * S], {
      face: faceName,
      shape: 'circle',
      offsetUV: [0, -0.006 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 3. Floating Arcane Genie Core inside the Hollow Chamber (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberFloorY + 0.044 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('lamp_genie_core_crystal', coreCrystalGeo, matGem, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.042 * S, 0.0045 * S, 6, 16);
  const coreRing = makeMesh('lamp_genie_core_ring', coreRingGeo, matBrass, false);
  coreRing.rotation.set(0.45, 0.25, 0.15);
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // 4. Sweeping S-Curve Ornate Spout (+Z Front)
  const spoutStartZ = L.rBellyZ * 0.56;
  const spoutPath = [
    [0, L.bellyMidY - 0.008 * S, spoutStartZ],
    [0, L.bellyMidY - 0.016 * S, spoutStartZ + L.spoutLen * 0.28],
    [0, L.bellyMidY + 0.008 * S, spoutStartZ + L.spoutLen * 0.58],
    [0, L.neckY + 0.016 * S, spoutStartZ + L.spoutLen * 0.84],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.056 * S },
    { t: 0.28, profile: 'circle', scaleX: 0.050 * S, scaleY: 0.042 * S },
    { t: 0.62, profile: 'circle', scaleX: 0.031 * S, scaleY: 0.026 * S },
    { t: 0.88, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.019 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.022 * S }
  ];
  const spoutGeo = makeLoftSurface(spoutPath, spoutStations, {
    tubularSeg: lodSeg(20, 12),
    radialSeg: lodSeg(14, 10),
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const spoutMesh = markNamedPart(makeMesh('lamp_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Spout Root Collar
  const spoutCollarGeo = new THREE.TorusGeometry(0.062 * S, 0.011 * S, 8, segRing);
  const spoutCollar = makeMesh('lamp_spout_collar', spoutCollarGeo, matBronze);
  spoutCollar.position.set(0, L.bellyMidY - 0.010 * S, L.rBellyZ * 0.86);
  spoutCollar.scale.set(1.06, 0.88, 1.0);
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  // Spout Glowing Arcane Orifice at Mouth
  const orificeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const orificeMesh = makeMesh('lamp_spout_ember', orificeGeo, matGem, false);
  orificeMesh.position.set(0, L.spoutTipY + 0.004 * S, L.spoutTipZ + 0.003 * S);
  orificeMesh.scale.set(0.95, 0.72, 1.15);
  animGroup.add(orificeMesh);
  orificeGeo.dispose();

  // Spout Lower Chin Scroll Bracket
  const chinScrollPts = [
    [0, L.bellyBotY + 0.022 * S, L.rBellyZ * 0.74],
    [0, L.bellyBotY + 0.010 * S, L.rBellyZ * 0.96],
    [0, L.bellyMidY - 0.032 * S, spoutStartZ + L.spoutLen * 0.42],
    [0, L.bellyMidY - 0.012 * S, spoutStartZ + L.spoutLen * 0.54]
  ];
  const chinScrollGeo = makeTaperedTube(chinScrollPts, [0.014 * S, 0.011 * S, 0.009 * S, 0.007 * S], 14, 8, {
    profile: 'd_trim',
    aspect: 1.25,
    normalHint: [1, 0, 0]
  });
  const chinScroll = makeMesh('lamp_spout_chin_scroll', chinScrollGeo, matBronze);
  animGroup.add(chinScroll);
  chinScrollGeo.dispose();

  // 5. Grand Rear S-Scroll Handle (-Z Back, shaped to clear 85-deg open lid arc)
  const handlePts = [
    [0, L.neckY - 0.024 * S, -L.rBellyZ * 0.78],
    [0, L.neckY - 0.010 * S, -L.rBellyZ - 0.055 * S],
    [0, L.handleTopY - 0.018 * S, L.handleBackZ + 0.025 * S],
    [0, L.handleTopY, L.handleBackZ - 0.028 * S],
    [0, L.neckY + 0.042 * S, L.handleBackZ - 0.052 * S],
    [0, L.bellyMidY + 0.012 * S, L.handleBackZ - 0.012 * S],
    [0, L.bellyMidY - 0.036 * S, -L.rBellyZ - 0.020 * S],
    [0, L.bellyBotY + 0.036 * S, -L.rBellyZ * 0.72]
  ];
  const handleRadii = [
    0.016 * S, 0.015 * S, 0.016 * S, 0.015 * S,
    0.013 * S, 0.012 * S, 0.013 * S, 0.016 * S
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(26, 16), 10, {
    profile: 'd_trim',
    aspect: 1.35,
    normalHint: [1, 0, 0]
  });
  const handleMesh = markNamedPart(makeMesh('lamp_scroll_handle', handleGeo, matBrass));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Inner Decorative Scroll Volute inside Handle Loop (Back-3/4 Focal Detail)
  const volutePts = [
    [0, L.neckY + 0.036 * S, L.handleBackZ - 0.042 * S],
    [0, L.neckY + 0.052 * S, L.handleBackZ + 0.008 * S],
    [0, L.neckY + 0.024 * S, L.handleBackZ + 0.022 * S],
    [0, L.neckY + 0.008 * S, L.handleBackZ - 0.006 * S]
  ];
  const voluteGeo = makeTaperedTube(volutePts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 14, 8, {
    profile: 'round'
  });
  const voluteMesh = makeMesh('lamp_handle_volute', voluteGeo, matBronze);
  animGroup.add(voluteMesh);
  voluteGeo.dispose();

  // Sculpted Leaf Thumb-Rest Crest atop Handle
  const leafPts = [
    [-0.020 * S, -0.008 * S],
    [0.020 * S, -0.008 * S],
    [0.028 * S, 0.022 * S],
    [0, 0.052 * S],
    [-0.028 * S, 0.022 * S]
  ];
  const thumbCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.014 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  const thumbCrest = makeMesh('lamp_handle_thumb_crest', thumbCrestGeo, matBronze);
  thumbCrest.position.set(0, L.handleTopY + 0.006 * S, L.handleBackZ - 0.024 * S);
  thumbCrest.rotation.x = -0.35;
  animGroup.add(thumbCrest);
  thumbCrestGeo.dispose();

  // Rear Handle Mounting Rosette Boss
  const rearBossGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, 0.012 * S],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  rearBossGeo.rotateX(-Math.PI / 2);
  const rearBoss = makeMesh('lamp_handle_rear_boss', rearBossGeo, matBronze);
  rearBoss.position.set(0, L.bellyBotY + 0.036 * S, -L.rBellyZ * 0.88);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // 6. Visible Hinge Knuckle Barrel & Articulated Onion-Dome Lid (lid_pivot)
  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.011 * S, -0.024 * S],
    [0.013 * S, -0.018 * S],
    [0.013 * S, 0.018 * S],
    [0.011 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  knuckleGeo.rotateZ(Math.PI / 2);
  const knuckleMesh = makeMesh('lamp_hinge_knuckle', knuckleGeo, matBronze);
  knuckleMesh.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;

  // Onion-Dome Lid Shell (watertight stepped flange + ogee Moorish dome)
  const lidDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rNeck * 0.90, -0.004 * S],
    [L.rNeck * 1.06, 0.004 * S],
    [L.rNeck * 1.08, 0.014 * S],
    [L.rNeck * 0.96, 0.024 * S],
    [L.rNeck * 0.98, 0.042 * S],
    [L.rNeck * 0.78, 0.062 * S],
    [L.rNeck * 0.42, 0.074 * S],
    [L.rNeck * 0.18, L.lidDomeH],
    [0, L.lidDomeH]
  ], segLathe);
  const lidDome = markNamedPart(makeMesh('lamp_lid_dome', lidDomeGeo, matBrass));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  // Enamel Accent Ring on Lid Dome
  const lidEnamelGeo = new THREE.TorusGeometry(L.rNeck * 0.95, 0.0075 * S, 8, segLathe);
  lidEnamelGeo.rotateX(Math.PI / 2);
  const lidEnamel = makeMesh('lamp_lid_enamel_ring', lidEnamelGeo, matEnamel);
  lidEnamel.position.set(0, 0.036 * S, lidCenterZ);
  lidOffset.add(lidEnamel);
  lidEnamelGeo.dispose();

  // Turned Spire Finial atop Lid
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.012 * S, 0.010 * S],
    [0.020 * S, 0.024 * S],
    [0.010 * S, L.lidFinialH],
    [0, L.lidFinialH]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('lamp_lid_finial', finialGeo, matBronze));
  finialMesh.position.set(0, L.lidDomeH - 0.004 * S, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  // Glowing Faceted Finial Gem
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const finialGem = makeMesh('lamp_lid_finial_gem', finialGemGeo, matGem, false);
  finialGem.position.set(0, L.lidDomeH + L.lidFinialH + 0.006 * S, lidCenterZ);
  lidOffset.add(finialGem);
  finialGemGeo.dispose();

  // Front Lid Thumb-Latch Tab (+Z Affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.006 * S], [0.018 * S, -0.006 * S], [0.012 * S, 0.018 * S], [-0.012 * S, 0.018 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latchMesh = makeMesh('lamp_lid_front_latch', latchGeo, matBronze);
  latchMesh.position.set(0, 0.008 * S, lidCenterZ + L.rNeck * 1.07);
  latchMesh.rotation.x = 0.25;
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 7. Structure Knob: Ornate Filigree Ribs, Cabochon Gems, Foot Rosettes & Silk Tassel
  if (hasFiligreeAndGems) {
    // 6 Sculpted Melon-Flute Filigree Ribs hugging Belly
    const ribAngles = [-2.35, -1.57, -0.78, 0.78, 1.57, 2.35];
    for (const [rIdx, ang] of ribAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rPts = [
        [sa * (L.rBellyX * 0.66), L.bellyBotY + 0.014 * S, ca * (L.rBellyZ * 0.66)],
        [sa * (L.rBellyX * 0.96), L.bellyBotY + L.bellyH * 0.26, ca * (L.rBellyZ * 0.96)],
        [sa * (L.rBellyX + 0.009 * S), L.bellyMidY, ca * (L.rBellyZ + 0.009 * S)],
        [sa * (L.rBellyX * 0.97), L.bellyBotY + L.bellyH * 0.72, ca * (L.rBellyZ * 0.97)],
        [sa * (L.rNeck * 1.02), L.neckY - 0.008 * S, ca * (L.rNeck * 1.02)]
      ];
      const ribGeo = makeTaperedTube(rPts, [0.006 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.006 * S], 12, 6, {
        profile: 'round'
      });
      const rib = makeMesh(`lamp_belly_rib_${rIdx + 1}`, ribGeo, matBronze);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    // 6 Inlaid Cabochon Gems with Raised Bronze Bezels around Enamel Band
    const gemBezelGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const gemStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const gemAngles = [-2.55, -1.57, -0.58, 0.58, 1.57, 2.55];
    for (const [gIdx, ang] of gemAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const gx = sa * (L.rBellyX + 0.008 * S);
      const gz = ca * (L.rBellyZ + 0.008 * S);
      const yaw = Math.atan2(gx, gz);

      const bezel = makeMesh(`lamp_gem_bezel_${gIdx + 1}`, gemBezelGeo, matBronze);
      bezel.position.set(gx, L.bellyMidY, gz);
      bezel.rotation.y = yaw;
      animGroup.add(bezel);

      const stone = makeMesh(`lamp_gem_stone_${gIdx + 1}`, gemStoneGeo, matGem, false);
      stone.position.set(gx + Math.sin(yaw) * 0.004 * S, L.bellyMidY, gz + Math.cos(yaw) * 0.004 * S);
      stone.rotation.y = yaw;
      stone.scale.set(1.0, 1.15, 0.65);
      animGroup.add(stone);
    }
    gemBezelGeo.dispose();
    gemStoneGeo.dispose();

    // 4 Pedestal Lotus Rosette Bosses
    const rosetteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.SphereGeometry(0.014 * S, 8, 6)));
    for (const [fIdx, ang] of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].entries()) {
      const ros = makeMesh(`lamp_foot_rosette_${fIdx + 1}`, rosetteGeo, matBronze);
      ros.position.set(Math.sin(ang) * L.rFoot * 0.84, 0.036 * S, Math.cos(ang) * L.rFoot * 0.84);
      ros.scale.set(1.0, 0.72, 1.0);
      animGroup.add(ros);
    }
    rosetteGeo.dispose();

    // Silk Velvet Handle Pendant Tassel (Hanging from lower-rear handle arch, clear of floor & lid)
    const tasselTopY = L.bellyMidY - 0.020 * S;
    const tasselZ = L.handleBackZ - 0.016 * S;
    const cordGeo = makeTaperedTube([
      [0, tasselTopY + 0.022 * S, tasselZ],
      [0, tasselTopY - 0.018 * S, tasselZ]
    ], [0.0045 * S, 0.0045 * S], 6, 6);
    const cordMesh = makeMesh('lamp_tassel_cord', cordGeo, matBronze);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.011 * S, 0.014 * S],
      [0.006 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 10);
    const bellMesh = makeMesh('lamp_tassel_bell', bellGeo, matBrass);
    bellMesh.position.set(0, tasselTopY - 0.034 * S, tasselZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const fringeGeo = makeLatheProfile([
      [0, 0],
      [0.017 * S, 0.004 * S],
      [0.014 * S, 0.034 * S],
      [0.011 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const fringeMesh = makeMesh('lamp_tassel_fringe', fringeGeo, matVelvet);
    fringeMesh.position.set(0, tasselTopY - 0.080 * S, tasselZ);
    animGroup.add(fringeMesh);
    fringeGeo.dispose();
  }

  // 8. Standard Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chamberFloorY + 0.044 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.lidFinialH + 0.022 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('custom_spout_fx', animGroup, [0, L.spoutTipY + 0.006 * S, L.spoutTipZ + 0.010 * S], [-0.35, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_lamp_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_lamp_lid',
    type: 'sphere',
    parentNode: lidOffset,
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