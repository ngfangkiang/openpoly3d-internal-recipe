// Asset: deck_mooring_cleat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cast-metal marine horn cleat with open-throat stanchions, hex lag bolts, optional timber dock plinth, solar berth marker, and braided figure-eight mooring hawser.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'deck_mooring_cleat',
  name: 'Deck Mooring Cleat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'harbor_fixture', 'customizable_colorway'],
  sceneTags: ['maritime', 'dock', 'harbor', 'cleat', 'mooring', 'nautical', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    rope_tie_point: 'Center waist of the cleat horns for attaching mooring lines or dockside VFX',
    top_stack: 'Upper crown of the cleat bar for small maritime props or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_pier',
      options: ['cast_iron_pier', 'naval_bronze', 'harbor_galvanized']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cleatLength: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    hasMooringRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDeckPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Cast Iron Pier Cleat',
      values: {
        colorway: 'cast_iron_pier',
        accentColor: '',
        cleatLength: 0.76,
        hasMooringRope: true,
        hasDeckPlinth: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Deck Cleat',
      values: {
        colorway: 'harbor_galvanized',
        accentColor: '',
        cleatLength: 0.56,
        hasMooringRope: false,
        hasDeckPlinth: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Naval Bronze Cleat',
      values: {
        colorway: 'naval_bronze',
        accentColor: '',
        cleatLength: 1.04,
        hasMooringRope: true,
        hasDeckPlinth: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Harbor Night Berth Cleat',
      values: {
        colorway: 'cast_iron_pier',
        accentColor: '#FF9E2C',
        cleatLength: 0.80,
        hasMooringRope: true,
        hasDeckPlinth: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Unrigged Bronze Pier Cleat',
      values: {
        colorway: 'naval_bronze',
        accentColor: '#00E5FF',
        cleatLength: 0.92,
        hasMooringRope: false,
        hasDeckPlinth: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'coiled_mooring_hawser',
    'harbor_life_ring',
    'brass_ship_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_pier', 'naval_bronze', 'harbor_galvanized'], 'cast_iron_pier');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cleatLength = clamp(options.cleatLength, 0.56, 1.04, 0.76);
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const hasDeckPlinth = options.hasDeckPlinth !== undefined ? Boolean(options.hasDeckPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cleatLength, hasMooringRope, hasDeckPlinth, nightMode, scale: scaleVal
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
    cast_iron_pier: {
      cleat: '#3A414A',
      hardware: '#D4A24C',
      plank: '#8E623C',
      joist: '#5C3D24',
      rope: '#D9BC8C',
      whip: '#C93B4B',
      beacon: '#FF9E2C'
    },
    naval_bronze: {
      cleat: '#A67A3C',
      hardware: '#E2BA64',
      plank: '#764D2C',
      joist: '#4B2F1A',
      rope: '#E2C99A',
      whip: '#2F6FD6',
      beacon: '#FF9E2C'
    },
    harbor_galvanized: {
      cleat: '#9AA8B6',
      hardware: '#525C68',
      plank: '#7D6A56',
      joist: '#4E4338',
      rope: '#CBB48A',
      whip: '#C93B4B',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_pier;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const hornHalfL = cleatLength * 0.5 * S;
  const joistH = 0.044 * S;
  const plankH = 0.056 * S;
  const plinthTopY = hasDeckPlinth ? joistH + plankH : 0;
  const plinthW = Math.max(cleatLength * 1.38, 1.04) * S;
  const plinthD = 0.74 * S;
  const baseHalfL = hornHalfL * 0.62;
  const baseHalfD = 0.145 * S;
  const baseH = 0.038 * S;
  const riserH = 0.018 * S;
  const baseTopY = plinthTopY + baseH + riserH;
  const legSpanX = hornHalfL * 0.34;
  const legH = 0.132 * S;
  const barCenterY = baseTopY + legH;
  const hornLift = 0.038 * S;
  const rRope = 0.024 * S;
  const rBolt = 0.019 * S;
  const rWasher = 0.028 * S;
  const rBeacon = 0.022 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, hornHalfL, joistH, plankH, plinthTopY, plinthW, plinthD,
    baseHalfL, baseHalfD, baseH, riserH, baseTopY,
    legSpanX, legH, barCenterY, hornLift,
    rRope, rBolt, rWasher, rBeacon, rRivet,
    hasMooringRope, hasDeckPlinth
  });

  const matCleat = makeMat('mat_cleat_metal', 'metal_hardware', {
    color: pal.cleat,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_cleat_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPlank = makeMat('mat_dock_plank', 'wood_natural', {
    color: pal.plank,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matJoist = makeMat('mat_dock_joist', 'wood_natural', {
    color: pal.joist,
    roughness: 0.84,
    metalness: 0.02
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWhip = makeMat('mat_rope_whipping', 'cloth_accent', {
    color: pal.whip,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_cleat_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBerthDecal = makeCanvasDecal('mat_berth_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3139';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E4C8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_pier;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cleat_metal) matByName.mat_cleat_metal.color.set(p.cleat);
    if (matByName.mat_cleat_hardware) matByName.mat_cleat_hardware.color.set(p.hardware);
    if (matByName.mat_dock_plank) matByName.mat_dock_plank.color.set(p.plank);
    if (matByName.mat_dock_joist) matByName.mat_dock_joist.color.set(p.joist);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whip);
    if (matByName.mat_cleat_beacon) {
      matByName.mat_cleat_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cleat_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_cleat_beacon, bHex, 1.45);
    }
  });

  // 1. Optional Weathered Timber Dock Plinth + Solar Harbor Marker
  let frontPlankMesh = null;
  if (L.hasDeckPlinth) {
    const joistGeo = makeRoundedBox(0.11 * S, L.joistH, L.plinthD * 0.88, 0.010 * S, 2, 2.35);
    for (const [ji, sx] of [-1, 1].entries()) {
      const joist = makeMesh(`dock_joist_${ji === 0 ? 'l' : 'r'}`, joistGeo, matJoist);
      joist.position.set(sx * L.plinthW * 0.34, L.joistH * 0.5, 0);
      animGroup.add(joist);
    }
    joistGeo.dispose();

    const plankD = (L.plinthD - 0.020 * S) / 3;
    const plankGeo = makeRoundedBox(L.plinthW, L.plankH, plankD, 0.011 * S, 2, 2.30);
    const plankNames = ['dock_plank_rear', 'dock_plank_mid', 'dock_plank_front'];
    for (let i = 0; i < 3; i++) {
      const pz = (i - 1) * (plankD + 0.010 * S);
      const plank = markNamedPart(makeMesh(plankNames[i], plankGeo, matPlank));
      plank.position.set(0, L.joistH + L.plankH * 0.5 + (rand() - 0.5) * 0.002 * S, pz);
      plank.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
      if (i === 2) frontPlankMesh = plank;
    }
    plankGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plankH + 0.014 * S, L.plinthD * 0.94, 0.008 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [si, sx] of [-1, 1].entries()) {
      const strap = makeMesh(`dock_edge_strap_${si === 0 ? 'l' : 'r'}`, strapGeo, matHardware);
      strap.position.set(sx * (L.plinthW * 0.5 - 0.046 * S), L.joistH + L.plankH * 0.5, 0);
      animGroup.add(strap);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`dock_strap_rivet_${si}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
        riv.position.set(sx * (L.plinthW * 0.5 - 0.046 * S), L.plinthTopY + 0.006 * S, sz * L.plinthD * 0.36);
        animGroup.add(riv);
      }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const puckX = L.plinthW * 0.37;
    const puckZ = L.plinthD * 0.31;
    const puckBezelGeo = new THREE.CylinderGeometry(L.rBeacon * 1.55, L.rBeacon * 1.72, 0.018 * S, 14);
    const puckBezel = markNamedPart(makeMesh('dock_solar_bezel', puckBezelGeo, matHardware));
    puckBezel.position.set(puckX, L.plinthTopY + 0.006 * S, puckZ);
    animGroup.add(puckBezel);
    puckBezelGeo.dispose();

    const puckLensGeo = new THREE.SphereGeometry(L.rBeacon * 1.15, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const puckLens = markNamedPart(makeMesh('dock_solar_beacon', puckLensGeo, matBeacon, false));
    puckLens.position.set(puckX, L.plinthTopY + 0.012 * S, puckZ);
    animGroup.add(puckLens);
    puckLensGeo.dispose();
  }

  // 2. Sculpted Cast-Metal Baseplate Flange + Stepped Riser
  const bx = L.baseHalfL;
  const bz = L.baseHalfD;
  const basePts = [
    [-bx, 0],
    [-bx * 0.86, -bz * 0.78],
    [-bx * 0.42, -bz],
    [bx * 0.42, -bz],
    [bx * 0.86, -bz * 0.78],
    [bx, 0],
    [bx * 0.86, bz * 0.78],
    [bx * 0.42, bz],
    [-bx * 0.42, bz],
    [-bx * 0.86, bz * 0.78]
  ];
  const basePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.baseH, 0.009 * S, {
    axis: 'y',
    cornerRadius: 0.026 * S,
    bevelSegments: 2
  }));
  const basePlate = markNamedPart(makeMesh('cleat_baseplate', basePlateGeo, matCleat));
  basePlate.position.set(0, L.plinthTopY + L.baseH * 0.5 - (L.hasDeckPlinth ? 0.004 * S : 0), 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseHalfL * 1.44, L.riserH + 0.008 * S, L.baseHalfD * 1.32, 0.012 * S, 2, 2.35));
  const riser = markNamedPart(makeMesh('cleat_base_riser', riserGeo, matCleat));
  riser.position.set(0, L.plinthTopY + L.baseH + L.riserH * 0.5 - 0.004 * S, 0);
  animGroup.add(riser);
  riserGeo.dispose();

  // Front reflector stud on base riser (ensures localized nightMode glow even when plinth is off)
  const studBezelGeo = new THREE.CylinderGeometry(L.rBeacon * 0.72, L.rBeacon * 0.82, 0.014 * S, 12);
  const studBezel = makeMesh('cleat_riser_stud_bezel', studBezelGeo, matHardware);
  studBezel.rotation.x = Math.PI * 0.5;
  studBezel.position.set(0, L.plinthTopY + L.baseH * 0.58, L.baseHalfD + 0.006 * S);
  animGroup.add(studBezel);
  studBezelGeo.dispose();

  const studLensGeo = new THREE.SphereGeometry(L.rBeacon * 0.52, 10, 8);
  const studLens = makeMesh('cleat_riser_stud_lens', studLensGeo, matBeacon, false);
  studLens.position.set(0, L.plinthTopY + L.baseH * 0.58, L.baseHalfD + 0.012 * S);
  animGroup.add(studLens);
  studLensGeo.dispose();

  // Brass Maker's Plaque & Berth Decal
  if (frontPlankMesh) {
    mountSurfaceDecal('dock_berth_plaque', frontPlankMesh, matBerthDecal, [0.22 * S, 0.044 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('cleat_maker_plaque', plaqueGeo, matHardware));
    plaqueMesh.position.set(0, L.plinthTopY + L.baseH * 0.52, -L.baseHalfD - 0.005 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('cleat_maker_decal', plaqueMesh, matBerthDecal, [0.12 * S, 0.020 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Four Heavy Hex Lag Bolts + Chamfered Washers + Stud Caps
  const washerGeo = new THREE.CylinderGeometry(L.rWasher, L.rWasher * 1.08, 0.009 * S, 12);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6));
  const boltCapGeo = new THREE.SphereGeometry(L.rBolt * 0.52, 8, 6);
  const boltY = L.plinthTopY + L.baseH;
  const boltX = L.baseHalfL * 0.64;
  const boltZ = L.baseHalfD * 0.58;

  for (const [xi, sx] of [-1, 1].entries()) {
    for (const [zi, sz] of [-1, 1].entries()) {
      const tag = `${xi === 0 ? 'l' : 'r'}_${zi === 0 ? 'b' : 'f'}`;
      const washer = makeMesh(`cleat_washer_${tag}`, washerGeo, matHardware);
      washer.position.set(sx * boltX, boltY + 0.003 * S, sz * boltZ);
      animGroup.add(washer);

      const bolt = markNamedPart(makeMesh(`cleat_bolt_${tag}`, boltGeo, matHardware));
      bolt.position.set(sx * boltX, boltY + 0.016 * S, sz * boltZ);
      bolt.rotation.y = (xi * 0.4 + zi * 0.7);
      animGroup.add(bolt);

      const cap = makeMesh(`cleat_bolt_cap_${tag}`, boltCapGeo, matCleat);
      cap.position.set(sx * boltX, boltY + 0.028 * S, sz * boltZ);
      animGroup.add(cap);
    }
  }
  washerGeo.dispose();
  boltGeo.dispose();
  boltCapGeo.dispose();

  // 4. Twin Sculpted Open-Throat Stanchion Legs + Throat Arch Web
  for (const [li, sx] of [-1, 1].entries()) {
    const legPath = [
      [sx * (L.legSpanX * 0.92), L.baseTopY - 0.016 * S, 0],
      [sx * (L.legSpanX * 0.96), L.baseTopY + L.legH * 0.44, 0],
      [sx * (L.legSpanX * 1.06), L.barCenterY + 0.008 * S, 0]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeLoftSurface(legPath, [
      { t: 0.0, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.056 * S },
      { t: 0.48, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.038 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.046 * S }
    ], {
      tubularSeg: 10,
      radialSeg: 14,
      normalHint: [1, 0, 0],
      binormalHint: [0, 0, 1]
    }));
    const legMesh = markNamedPart(makeMesh(`cleat_stanchion_${li === 0 ? 'l' : 'r'}`, legGeo, matCleat));
    animGroup.add(legMesh);
    legGeo.dispose();
  }

  const archPath = [
    [-L.legSpanX * 0.96, L.barCenterY - 0.036 * S, 0],
    [0, L.barCenterY - 0.022 * S, 0],
    [L.legSpanX * 0.96, L.barCenterY - 0.036 * S, 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPath, [0.028 * S, 0.022 * S, 0.028 * S], 10, 10, {
    profile: 'd_trim',
    aspect: 1.15,
    normalHint: [0, 1, 0]
  }));
  const archMesh = markNamedPart(makeMesh('cleat_throat_arch', archGeo, matCleat));
  animGroup.add(archMesh);
  archGeo.dispose();

  // 5. Primary Hero Silhouette: Sculpted Double-Horn Cleat Bar + Crown Spine + Tip Bosses
  const hornPath = [
    [-L.hornHalfL, L.barCenterY + L.hornLift, 0],
    [-L.hornHalfL * 0.74, L.barCenterY + L.hornLift * 0.42, 0],
    [-L.legSpanX, L.barCenterY, 0],
    [0, L.barCenterY - 0.006 * S, 0],
    [L.legSpanX, L.barCenterY, 0],
    [L.hornHalfL * 0.74, L.barCenterY + L.hornLift * 0.42, 0],
    [L.hornHalfL, L.barCenterY + L.hornLift, 0]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeLoftSurface(hornPath, [
    { t: 0.00, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.026 * S },
    { t: 0.14, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.048 * S },
    { t: 0.34, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.064 * S },
    { t: 0.50, profile: 'd_trim', scaleX: 0.052 * S, scaleY: 0.068 * S },
    { t: 0.66, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.064 * S },
    { t: 0.86, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.048 * S },
    { t: 1.00, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.026 * S }
  ], {
    tubularSeg: 24,
    radialSeg: 14,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const hornBar = markNamedPart(makeMesh('cleat_horn_bar', hornGeo, matCleat));
  animGroup.add(hornBar);
  hornGeo.dispose();

  const crestPath = [
    [-L.hornHalfL * 0.78, L.barCenterY + L.hornLift * 0.56 + 0.036 * S, 0],
    [0, L.barCenterY + 0.042 * S, 0],
    [L.hornHalfL * 0.78, L.barCenterY + L.hornLift * 0.56 + 0.036 * S, 0]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(crestPath, [0.008 * S, 0.015 * S, 0.008 * S], 14, 8, {
    profile: 'd_trim',
    aspect: 0.75,
    normalHint: [0, 1, 0]
  }));
  const crestMesh = makeMesh('cleat_horn_crest', crestGeo, matHardware);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const tipGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
  for (const [ti, sx] of [-1, 1].entries()) {
    const tip = makeMesh(`cleat_horn_cap_${ti === 0 ? 'l' : 'r'}`, tipGeo, matCleat);
    tip.position.set(sx * (L.hornHalfL - 0.004 * S), L.barCenterY + L.hornLift + 0.004 * S, 0);
    tip.scale.set(1.15, 0.88, 1.0);
    animGroup.add(tip);
  }
  tipGeo.dispose();

  // 6. Optional Braided Mooring Hawser (Base Locking Turn + Figure-8 Cleat Hitch + Deck Coil)
  if (L.hasMooringRope) {
    const rr = L.rRope;
    const baseWrapY = L.baseTopY + rr * 1.15;
    const wrapX = L.legSpanX + 0.068 * S;
    const wrapZ = 0.078 * S;
    const baseLoopPts = [
      [-wrapX, baseWrapY, 0],
      [-wrapX * 0.74, baseWrapY, wrapZ],
      [0, baseWrapY, wrapZ * 1.05],
      [wrapX * 0.74, baseWrapY, wrapZ],
      [wrapX, baseWrapY, 0],
      [wrapX * 0.74, baseWrapY, -wrapZ],
      [0, baseWrapY, -wrapZ * 1.05],
      [-wrapX * 0.74, baseWrapY, -wrapZ]
    ];
    const baseLoopGeo = makeTaperedTube(baseLoopPts, rr, 28, 10, { closed: true });
    const baseLoop = markNamedPart(makeMesh('rope_base_turn', baseLoopGeo, matRope));
    animGroup.add(baseLoop);
    baseLoopGeo.dispose();

    const underHornY = L.barCenterY - 0.042 * S;
    const overSaddleY1 = L.barCenterY + 0.064 * S;
    const overSaddleY2 = L.barCenterY + 0.064 * S + rr * 1.85;
    const hitchX = L.legSpanX + 0.115 * S;
    const hitchZ = 0.092 * S;

    const fig8Pts1 = [
      [-hitchX, underHornY, -hitchZ * 0.35],
      [-hitchX * 0.92, underHornY + 0.012 * S, hitchZ],
      [-hitchX * 0.38, overSaddleY1 - 0.012 * S, hitchZ * 0.62],
      [0, overSaddleY1, 0],
      [hitchX * 0.38, overSaddleY1 - 0.012 * S, -hitchZ * 0.62],
      [hitchX * 0.92, underHornY + 0.012 * S, -hitchZ],
      [hitchX, underHornY, hitchZ * 0.35]
    ];
    const fig8Geo1 = makeTaperedTube(fig8Pts1, rr * 0.96, 26, 10);
    const fig8Mesh1 = markNamedPart(makeMesh('rope_hitch_pass_1', fig8Geo1, matRope));
    animGroup.add(fig8Mesh1);
    fig8Geo1.dispose();

    const fig8Pts2 = [
      [hitchX, underHornY, hitchZ * 0.35],
      [hitchX * 0.90, underHornY + 0.022 * S, hitchZ * 1.05],
      [hitchX * 0.35, overSaddleY2 - 0.010 * S, hitchZ * 0.56],
      [0, overSaddleY2, 0],
      [-hitchX * 0.35, overSaddleY2 - 0.010 * S, -hitchZ * 0.56],
      [-hitchX * 0.90, underHornY + 0.022 * S, -hitchZ * 1.05],
      [-hitchX, underHornY, -hitchZ * 0.35]
    ];
    const fig8Geo2 = makeTaperedTube(fig8Pts2, rr * 0.96, 26, 10);
    const fig8Mesh2 = markNamedPart(makeMesh('rope_hitch_pass_2', fig8Geo2, matRope));
    animGroup.add(fig8Mesh2);
    fig8Geo2.dispose();

    // Deck spiral coil seated flush on plinthTopY + rr beside front-left quadrant
    const coilCX = -L.hornHalfL * 0.58;
    const coilCZ = L.baseHalfD + 0.145 * S;
    const coilY = L.plinthTopY + rr;
    const coilPts = [];
    const totalSteps = 34;
    for (let i = 0; i <= totalSteps; i++) {
      const u = i / totalSteps;
      const ang = u * Math.PI * 5.2 + 0.4;
      const rad = (0.042 + u * 0.095) * S;
      coilPts.push([coilCX + Math.cos(ang) * rad, coilY, coilCZ + Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, rr * 0.92, 40, 8);
    const coilMesh = markNamedPart(makeMesh('rope_deck_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Lead-out bridge strand connecting cleat base wrap smoothly into the deck coil
    const leadPts = [
      [-wrapX * 0.72, baseWrapY, wrapZ],
      [-wrapX * 0.85, L.plinthTopY + rr * 1.4, L.baseHalfD + 0.045 * S],
      [coilPts[coilPts.length - 1][0], coilY, coilPts[coilPts.length - 1][2]]
    ];
    const leadGeo = makeTaperedTube(leadPts, rr * 0.92, 12, 8);
    const leadMesh = makeMesh('rope_lead_strand', leadGeo, matRope);
    animGroup.add(leadMesh);
    leadGeo.dispose();

    // Waxed whipping bands near the bitter end of the coil
    const endPt = coilPts[0];
    const whipGeo = new THREE.CylinderGeometry(rr * 1.06, rr * 1.06, 0.032 * S, 10);
    const whipMesh = markNamedPart(makeMesh('rope_whipping_band', whipGeo, matWhip));
    whipMesh.rotation.z = Math.PI * 0.5;
    whipMesh.rotation.y = 0.45;
    whipMesh.position.set(endPt[0], endPt[1], endPt[2]);
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('rope_tie_point', animGroup, [0, L.baseTopY + L.legH * 0.55, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.barCenterY + 0.056 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cleat_body',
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