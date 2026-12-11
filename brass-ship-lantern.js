// Asset: brass_ship_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'brass_ship_lantern',
  name: 'Brass Ship Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['nautical', 'lantern', 'brass', 'ship', 'lamp', 'lighting', 'maritime'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass globe burner chamber for flame VFX or glowing relic pickups',
    top_stack: 'Top crown finial of hinged lantern hood for hanging chain or small prop attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'verdigris_copper', 'iron_storm']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.66,
      step: 0.04
    },
    guardBars: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasGimbalRing: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Polished Brass Deck Lantern',
      values: { colorway: 'polished_brass', accentColor: '', lanternHeight: 0.52, guardBars: 4, hasGimbalRing: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cabin Iron Lamp',
      values: { colorway: 'iron_storm', accentColor: '', lanternHeight: 0.42, guardBars: 0, hasGimbalRing: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gimbaled Storm Lantern',
      values: { colorway: 'polished_brass', accentColor: '', lanternHeight: 0.66, guardBars: 6, hasGimbalRing: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Verdigris Beacon',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', lanternHeight: 0.54, guardBars: 4, hasGimbalRing: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Spectral Signal Lantern',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', lanternHeight: 0.58, guardBars: 6, hasGimbalRing: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_ship_compass',
    'nautical_deck_bollard',
    'hanging_galley_lantern',
    'weathered_rope_coil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCogPoints, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'verdigris_copper', 'iron_storm'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.42, 0.66, 0.52);
  const guardBars = Math.round(clampInt(options.guardBars, 0, 6, 4) / 2) * 2;
  const hasGimbalRing = Boolean(options.hasGimbalRing);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, guardBars, hasGimbalRing, openAmount, nightMode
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
    polished_brass:   { brass: '#D4A24C', trim: '#7A542B', wood: '#7A4E2D', leather: '#5A3A22', glass: '#CBE9F6', flame: '#FF9E2C' },
    verdigris_copper: { brass: '#7E9D8A', trim: '#5E4B3C', wood: '#66432A', leather: '#4D3322', glass: '#C2F0E8', flame: '#FFAE42' },
    iron_storm:       { brass: '#545D6A', trim: '#2E343D', wood: '#583A26', leather: '#3F2A1E', glass: '#D2E4F4', flame: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = lanternHeight / 0.52;
  const footH = 0.028 * S;
  const reservoirTopY = 0.132 * S;
  const burnerTopY = 0.170 * S;
  const flameBaseY = 0.176 * S;
  const glassBotY = 0.146 * S;
  const glassTopY = 0.348 * S;
  const hoodHingeY = 0.376 * S;
  const hoodH = 0.118 * S;
  const rBase = 0.156 * S;
  const rBelly = 0.142 * S;
  const rRim = 0.118 * S;
  const rGlass = 0.104 * S;
  const rCage = 0.124 * S;
  const rUpperRim = 0.124 * S;
  const rGimbal = 0.168 * S;
  const gimbalY = 0.246 * S;
  const bailY = 0.072 * S;
  const rBailSpan = 0.070 * S;

  const L = strictLayout({
    S, footH, reservoirTopY, burnerTopY, flameBaseY, glassBotY, glassTopY,
    hoodHingeY, hoodH, rBase, rBelly, rRim, rGlass, rCage, rUpperRim,
    rGimbal, gimbalY, bailY, rBailSpan, guardBars, hasGimbalRing
  });

  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  registerMaterialEffect(matFlame, {
    pulseHz: 2.2,
    pulseAmpRange: [0.86, 1.14]
  });

  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B458';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F5D587';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S.S. MARINER', w * 0.5, h * 0.40, w - 28);
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('PORT · 1894', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
  });

  const radialSeg = lodSeg(24, 14);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.008 * S],
    [L.rBase * 0.98, L.footH * 0.78],
    [L.rBase * 0.90, L.footH],
    [0, L.footH]
  ], radialSeg, null, 38);
  const footMesh = markNamedPart(makeMesh('lantern_deck_foot', footGeo, matWood));
  animGroup.add(footMesh);
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH - 0.006 * S],
    [L.rBase * 0.93, L.footH - 0.006 * S],
    [L.rBase * 0.95, L.footH + 0.012 * S],
    [L.rBelly * 0.98, L.footH + 0.022 * S],
    [L.rBelly, L.footH + 0.048 * S],
    [L.rBelly * 0.96, L.footH + 0.074 * S],
    [L.rRim * 1.06, L.reservoirTopY - 0.014 * S],
    [L.rRim * 1.04, L.reservoirTopY],
    [L.rRim * 0.88, L.reservoirTopY + 0.006 * S],
    [0, L.reservoirTopY + 0.006 * S]
  ], radialSeg, null, 40));
  const plinthMesh = markNamedPart(makeMesh('lantern_brass_plinth', plinthGeo, matBrass));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.014 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`lantern_base_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(
      Math.cos(ang) * (L.rBase * 0.88),
      L.footH + 0.015 * S,
      Math.sin(ang) * (L.rBase * 0.88)
    );
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.042 * S, 0.016 * S, 0.004 * S, 2, 2.5));
  const plaquePlate = markNamedPart(makeMesh('lantern_nameplate', plaquePlateGeo, matTrim));
  plaquePlate.position.set(0, L.footH + 0.052 * S, L.rBelly + 0.003 * S);
  animGroup.add(plaquePlate);
  plaquePlateGeo.dispose();

  mountSurfaceDecal('lantern_nameplate_decal', plaquePlate, matPlaqueDecal, [0.084 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const fillerGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.018 * S],
    [0.024 * S, 0.020 * S],
    [0.024 * S, 0.032 * S],
    [0.018 * S, 0.038 * S],
    [0, 0.040 * S]
  ], lodSeg(14, 10), null, 35);
  const fillerCap = markNamedPart(makeMesh('lantern_oil_filler_cap', fillerGeo, matTrim));
  fillerCap.position.set(L.rBelly * 0.72, L.footH + 0.078 * S, L.rBelly * 0.56);
  fillerCap.rotation.set(0.32, 0, -0.42);
  animGroup.add(fillerCap);
  fillerGeo.dispose();

  const wickStem = makeStrutBetween(
    'lantern_wick_stem',
    [-L.rRim * 0.78, L.reservoirTopY - 0.016 * S, L.rRim * 0.34],
    [-L.rBelly - 0.028 * S, L.reservoirTopY - 0.016 * S, L.rRim * 0.44],
    0.007 * S,
    matTrim,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(wickStem);

  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.021 * S, 0.016 * S, 0.52),
    0.010 * S,
    0.003 * S,
    { axis: 'x', bevelSegments: 1 }
  ));
  const wickKnob = markNamedPart(makeMesh('lantern_wick_knob', knobGeo, matBrass));
  wickKnob.position.set(-L.rBelly - 0.028 * S, L.reservoirTopY - 0.016 * S, L.rRim * 0.44);
  animGroup.add(wickKnob);
  knobGeo.dispose();

  const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.reservoirTopY - 0.006 * S],
    [L.rRim * 0.78, L.reservoirTopY - 0.006 * S],
    [L.rRim * 0.80, L.reservoirTopY + 0.014 * S],
    [L.rRim * 0.58, L.burnerTopY - 0.010 * S],
    [L.rRim * 0.44, L.burnerTopY],
    [0, L.burnerTopY]
  ], lodSeg(18, 12), null, 36));
  const burnerMesh = markNamedPart(makeMesh('lantern_burner_collar', burnerGeo, matTrim));
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 1.8 }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.014 * S, 0.004 * S],
    [0.028 * S, 0.026 * S],
    [0.024 * S, 0.056 * S],
    [0.012 * S, 0.084 * S],
    [0, 0.104 * S]
  ], lodSeg(14, 10), null, 60);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const innerFlameGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 0.9, scaleY: 1.55, scaleZ: 0.9, seed: 11
  });
  const innerFlame = makeMesh('lantern_flame_inner', innerFlameGeo, matFlame, false);
  innerFlame.position.set(0, 0.036 * S, 0);
  corePivot.add(innerFlame);
  innerFlameGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.glassBotY],
    [L.rGlass * 0.86, L.glassBotY],
    [L.rGlass * 0.94, L.glassBotY + 0.018 * S],
    [L.rGlass * 1.00, L.glassBotY + 0.044 * S],
    [L.rGlass * 0.95, L.glassBotY + 0.058 * S],
    [L.rGlass * 1.03, L.glassBotY + 0.078 * S],
    [L.rGlass * 0.96, L.glassBotY + 0.094 * S],
    [L.rGlass * 1.05, L.glassBotY + 0.114 * S],
    [L.rGlass * 0.96, L.glassBotY + 0.132 * S],
    [L.rGlass * 1.02, L.glassBotY + 0.152 * S],
    [L.rGlass * 0.94, L.glassTopY - 0.022 * S],
    [L.rGlass * 0.88, L.glassTopY],
    [0, L.glassTopY]
  ], radialSeg, null, 45);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const upperGalleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.glassTopY - 0.010 * S],
    [L.rGlass * 0.88, L.glassTopY - 0.010 * S],
    [L.rUpperRim * 1.02, L.glassTopY + 0.002 * S],
    [L.rUpperRim * 1.04, L.hoodHingeY - 0.008 * S],
    [L.rUpperRim * 0.98, L.hoodHingeY],
    [L.rGlass * 0.82, L.hoodHingeY],
    [L.rGlass * 0.82, L.glassTopY - 0.006 * S],
    [0, L.glassTopY - 0.006 * S]
  ], radialSeg, null, 38));
  const upperGallery = markNamedPart(makeMesh('lantern_upper_gallery', upperGalleryGeo, matBrass));
  animGroup.add(upperGallery);
  upperGalleryGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 8, 12);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const pillarPts = [
      [sx * (L.rRim * 0.98), L.reservoirTopY - 0.010 * S, 0],
      [sx * (L.rCage + 0.008 * S), (L.glassBotY + L.glassTopY) * 0.5, 0],
      [sx * (L.rUpperRim * 0.96), L.hoodHingeY - 0.006 * S, 0]
    ];
    const pillarGeo = makeTaperedTube(pillarPts, [0.013 * S, 0.011 * S, 0.013 * S], lodSeg(12, 8), 10);
    const pillar = markNamedPart(makeMesh(`lantern_pillar_${sTag}`, pillarGeo, matTrim));
    animGroup.add(pillar);
    pillarGeo.dispose();

    const botCollar = makeMesh(`lantern_pillar_collar_bot_${sTag}`, collarRingGeo, matBrass);
    botCollar.rotation.x = Math.PI / 2;
    botCollar.position.set(sx * (L.rRim * 0.98), L.reservoirTopY + 0.006 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`lantern_pillar_collar_top_${sTag}`, collarRingGeo, matBrass);
    topCollar.rotation.x = Math.PI / 2;
    topCollar.position.set(sx * (L.rUpperRim * 0.96), L.hoodHingeY - 0.016 * S, 0);
    animGroup.add(topCollar);
  }
  collarRingGeo.dispose();

  if (L.guardBars > 0) {
    const midHoopGeo = new THREE.TorusGeometry(L.rCage, 0.0065 * S, 8, lodSeg(26, 16));
    const midHoop = markNamedPart(makeMesh('lantern_guard_ring_mid', midHoopGeo, matBrass));
    midHoop.rotation.x = Math.PI / 2;
    midHoop.position.set(0, (L.glassBotY + L.glassTopY) * 0.5, 0);
    animGroup.add(midHoop);
    midHoopGeo.dispose();

    const barAngles = L.guardBars === 4
      ? [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25]
      : [Math.PI * 0.17, Math.PI * 0.5, Math.PI * 0.83, -Math.PI * 0.83, -Math.PI * 0.5, -Math.PI * 0.17];

    for (let i = 0; i < barAngles.length; i++) {
      const ang = barAngles[i];
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribPts = [
        [cx * (L.rRim * 0.94), L.reservoirTopY - 0.008 * S, cz * (L.rRim * 0.94)],
        [cx * L.rCage, (L.glassBotY + L.glassTopY) * 0.5, cz * L.rCage],
        [cx * (L.rUpperRim * 0.94), L.hoodHingeY - 0.008 * S, cz * (L.rUpperRim * 0.94)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, lodSeg(10, 6), 8);
      const rib = makeMesh(`lantern_guard_bar_${i + 1}`, ribGeo, matBrass);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  if (L.hasGimbalRing) {
    const gimbalGeo = new THREE.TorusGeometry(L.rGimbal, 0.011 * S, 10, lodSeg(28, 18));
    const gimbalMesh = markNamedPart(makeMesh('lantern_gimbal_ring', gimbalGeo, matBrass));
    gimbalMesh.rotation.x = Math.PI / 2;
    gimbalMesh.position.set(0, L.gimbalY, 0);
    animGroup.add(gimbalMesh);
    gimbalGeo.dispose();

    const eyeGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 12);
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `lantern_gimbal_trunnion_${sTag}`,
        [sx * (L.rCage + 0.004 * S), L.gimbalY, 0],
        [sx * L.rGimbal, L.gimbalY, 0],
        0.008 * S,
        matTrim,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      const eye = makeMesh(`lantern_gimbal_cleat_${sTag}`, eyeGeo, matTrim);
      eye.rotation.y = Math.PI / 2;
      eye.position.set(0, L.gimbalY, sx * (L.rGimbal + 0.016 * S));
      animGroup.add(eye);
    }
    eyeGeo.dispose();
  }

  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const claspBase = markNamedPart(makeMesh('lantern_front_clasp', claspBaseGeo, matTrim));
  claspBase.position.set(0, L.hoodHingeY - 0.014 * S, L.rUpperRim + 0.006 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.046 * S, 10);
  const hingeKnuckle = markNamedPart(makeMesh('lantern_rear_hinge', hingeKnuckleGeo, matTrim));
  hingeKnuckle.rotation.z = Math.PI / 2;
  hingeKnuckle.position.set(0, L.hoodHingeY, -L.rUpperRim);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hoodHingeY, -L.rUpperRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [L.rUpperRim * 0.98, -0.006 * S],
    [L.rUpperRim * 1.05, 0.008 * S],
    [L.rUpperRim * 0.92, 0.034 * S],
    [L.rUpperRim * 0.64, 0.056 * S],
    [L.rUpperRim * 0.56, 0.072 * S],
    [L.rUpperRim * 0.64, 0.088 * S],
    [L.rUpperRim * 0.42, L.hoodH - 0.012 * S],
    [L.rUpperRim * 0.24, L.hoodH],
    [0, L.hoodH]
  ], radialSeg, null, 38));
  const hoodMesh = markNamedPart(makeMesh('lantern_hood_dome', hoodGeo, matBrass));
  hoodMesh.position.set(0, 0, L.rUpperRim);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.028 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`lantern_vent_baffle_${i + 1}`, ventFinGeo, matTrim);
    fin.position.set(
      Math.cos(ang) * (L.rUpperRim * 0.58),
      0.068 * S,
      L.rUpperRim + Math.sin(ang) * (L.rUpperRim * 0.58)
    );
    fin.rotation.y = -ang + Math.PI / 2;
    lidOffset.add(fin);
  }
  ventFinGeo.dispose();

  const latchLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const latchLip = makeMesh('lantern_hood_clasp_tongue', latchLipGeo, matTrim);
  latchLip.position.set(0, 0.006 * S, L.rUpperRim * 2 + 0.006 * S);
  lidOffset.add(latchLip);
  latchLipGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.hoodH - 0.006 * S],
    [0.026 * S, L.hoodH - 0.006 * S],
    [0.018 * S, L.hoodH + 0.010 * S],
    [0.022 * S, L.hoodH + 0.020 * S],
    [0.010 * S, L.hoodH + 0.032 * S],
    [0, L.hoodH + 0.036 * S]
  ], lodSeg(14, 10), null, 36);
  const finialMesh = markNamedPart(makeMesh('lantern_finial_crown', finialGeo, matTrim));
  finialMesh.position.set(0, 0, L.rUpperRim);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
  const crownRing = markNamedPart(makeMesh('lantern_crown_ring', crownRingGeo, matBrass));
  crownRing.position.set(0, L.hoodH + 0.048 * S, L.rUpperRim);
  lidOffset.add(crownRing);
  crownRingGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`lantern_bail_ear_${sTag}`, earGeo, matTrim);
    ear.position.set(sx * L.rBailSpan, L.bailY, L.rUpperRim);
    lidOffset.add(ear);
  }
  earGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', lidOffset, [0, L.bailY, L.rUpperRim], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 110] }
  }));

  const bailArchH = L.hoodH - L.bailY + 0.088 * S;
  const bailPts = [
    [-L.rBailSpan, 0, 0],
    [-L.rBailSpan * 1.18, bailArchH * 0.48, 0],
    [-L.rBailSpan * 0.64, bailArchH * 0.94, 0],
    [0, bailArchH, 0],
    [L.rBailSpan * 0.64, bailArchH * 0.94, 0],
    [L.rBailSpan * 1.18, bailArchH * 0.48, 0],
    [L.rBailSpan, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, lodSeg(18, 12), 8);
  const bailMesh = markNamedPart(makeMesh('lantern_bail_arch', bailGeo, matBrass));
  bailPivot.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.011 * S, -0.044 * S],
    [0.015 * S, -0.032 * S],
    [0.017 * S, 0],
    [0.015 * S, 0.032 * S],
    [0.011 * S, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(14, 10), null, 40);
  const gripMesh = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matLeather));
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(0, bailArchH, 0);
  bailPivot.add(gripMesh);
  gripGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.flameBaseY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + 0.068 * S, L.rUpperRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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