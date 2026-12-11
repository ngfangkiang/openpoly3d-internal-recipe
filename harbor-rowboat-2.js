// Asset: harbor_rowboat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy planked harbor rowboat with hinged bow locker, articulated oars, transom rudder, brass bow lantern, and optional fishing gear.

export const meta = {
  id: 'harbor_rowboat',
  name: 'Harbor Rowboat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sittable_craft', 'customizable_colorway'],
  sceneTags: ['harbor', 'rowboat', 'boat', 'fishing', 'cozy', 'maritime', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center rowing thwart for seated fisher or boatman',
    interior_socket: 'Inside bow dry-storage locker for tackle, bait, or lantern fuel',
    top_stack: 'Top of bow locker hatch for small maritime props or coiled line',
    slot_1: 'Aft stern bench slot for fish creel, bucket, or supply crate'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_cedar',
      options: ['harbor_cedar', 'nordic_pine', 'coastal_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boatLength: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.35,
      max: 3.35,
      step: 0.25
    },
    hasFishingGear: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Cedar Rowboat',
      values: { colorway: 'harbor_cedar', accentColor: '', boatLength: 2.85, hasFishingGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Dinghy',
      values: { colorway: 'nordic_pine', accentColor: '', boatLength: 2.35, hasFishingGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Coastal Skiff',
      values: { colorway: 'coastal_navy', accentColor: '', boatLength: 3.35, hasFishingGear: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Harbor Skiff',
      values: { colorway: 'coastal_navy', accentColor: '#FF9E2C', boatLength: 3.10, hasFishingGear: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Excursion Boat',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', boatLength: 2.60, hasFishingGear: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_wooden_dock',
    'cozy_fishing_rod',
    'brass_harbor_lantern',
    'wooden_fish_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeLoftSurface, makeFuselageCockpitSection,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_cedar', 'nordic_pine', 'coastal_navy'], 'harbor_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boatLength = clamp(options.boatLength, 2.35, 3.35, 2.85);
  const hasFishingGear = options.hasFishingGear !== undefined ? Boolean(options.hasFishingGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, boatLength, hasFishingGear, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    harbor_cedar: { wood: '#9C6B3F', darkWood: '#633F22', paint: '#C93B4B', trim: '#FFF2DC', brass: '#D4A24C', iron: '#3A414A', rope: '#C9B182', flame: '#FF9E2C' },
    nordic_pine:  { wood: '#B88954', darkWood: '#73502D', paint: '#3B8C5A', trim: '#F4EDE1', brass: '#CFA049', iron: '#3D444E', rope: '#D1BA8E', flame: '#FFAE42' },
    coastal_navy: { wood: '#8B5F3C', darkWood: '#52341C', paint: '#2F5FA8', trim: '#EEF5FB', brass: '#DEB052', iron: '#2F3640', rope: '#C4AD80', flame: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_cedar;
  const flameHex = resolveHex(accentColor, pal.flame);

  const L = strictLayout({
    S,
    length: boatLength * S,
    halfL: boatLength * 0.5 * S,
    beam: 1.24 * S,
    wallT: 0.058 * S,
    keelMid: 0.06 * S,
    keelStern: 0.12 * S,
    floorY: 0.145 * S,
    sheerMid: 0.56 * S,
    sheerStern: 0.64 * S,
    sheerBow: 0.72 * S,
    benchY: 0.42 * S,
    lockerW: 0.46 * S,
    lockerH: 0.22 * S,
    lockerD: 0.34 * S,
    lockerZ: boatLength * 0.5 * 0.46 * S,
    oarLockZ: 0.18 * S,
    oarLen: 1.88 * S,
    rShaft: 0.022 * S,
    rRope: 0.018 * S,
    rFloat: 0.062 * S,
    rLantern: 0.056 * S,
    rReel: 0.032 * S,
    hasFishingGear
  });

  const matWood = makeMat('mat_boat_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_boat_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matPaint = makeMat('mat_boat_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.04
  });
  const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_boat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_boat_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_boat_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matCork = makeMat('mat_boat_cork', 'wood_natural', {
    color: '#C79B68', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
    color: '#9EE0E8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternCore = makeMat('mat_boat_lantern_core', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_cedar;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_boat_wood) matByName.mat_boat_wood.color.set(p.wood);
    if (matByName.mat_boat_dark_wood) matByName.mat_boat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_boat_paint) matByName.mat_boat_paint.color.set(p.paint);
    if (matByName.mat_boat_trim) matByName.mat_boat_trim.color.set(p.trim);
    if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
    if (matByName.mat_boat_iron) matByName.mat_boat_iron.color.set(p.iron);
    if (matByName.mat_boat_rope) matByName.mat_boat_rope.color.set(p.rope);
    if (matByName.mat_boat_lantern_core) {
      matByName.mat_boat_lantern_core.color.set(fHex);
      setDayEmissive(matByName.mat_boat_lantern_core, fHex, 0.22);
      setNightEmissive(matByName.mat_boat_lantern_core, fHex, 1.65);
    }
  });

  // ---- Primary: Hollow Sculpted Rowboat Hull ----
  const hullSamples = [
    { t: 0.00, hw: L.beam * 0.34, topY: L.sheerStern, flY: null, belY: L.keelStern, closed: true, crY: L.sheerStern + 0.008 * S },
    { t: 0.03, hw: L.beam * 0.35, topY: L.sheerStern, flY: null, belY: L.keelStern, closed: true, crY: L.sheerStern + 0.008 * S },
    { t: 0.04, hw: L.beam * 0.36, topY: L.sheerStern - 0.004 * S, flY: L.floorY, belY: L.keelStern - 0.004 * S, closed: false },
    { t: 0.22, hw: L.beam * 0.46, topY: L.sheerMid + 0.032 * S, flY: L.floorY, belY: L.keelMid + 0.012 * S, closed: false },
    { t: 0.50, hw: L.beam * 0.50, topY: L.sheerMid, flY: L.floorY, belY: L.keelMid, closed: false },
    { t: 0.72, hw: L.beam * 0.40, topY: L.sheerMid + 0.052 * S, flY: L.floorY + 0.015 * S, belY: L.keelMid + 0.036 * S, closed: false },
    { t: 0.74, hw: L.beam * 0.38, topY: L.sheerBow - 0.058 * S, flY: null, belY: L.keelMid + 0.048 * S, closed: true, crY: L.sheerBow - 0.050 * S },
    { t: 0.90, hw: L.beam * 0.16, topY: L.sheerBow - 0.016 * S, flY: null, belY: L.keelMid + 0.135 * S, closed: true, crY: L.sheerBow - 0.008 * S },
    { t: 1.00, hw: 0.028 * S, topY: L.sheerBow, flY: null, belY: L.keelMid + 0.220 * S, closed: true, crY: L.sheerBow + 0.008 * S }
  ];

  const hullPath = hullSamples.map((st) => [0, 0, -L.halfL + st.t * L.length]);
  const hullStations = hullSamples.map((st) => ({
    t: st.t,
    profile: makeFuselageCockpitSection(
      st.hw,
      st.topY,
      st.closed ? null : st.flY,
      st.belY,
      Math.max(0.02 * S, st.hw - L.wallT),
      {
        chineY: st.belY + (st.topY - st.belY) * 0.36,
        sillWidth: L.wallT,
        bellyWidthRatio: 0.52,
        closed: st.closed,
        crownY: st.crY || st.topY
      }
    )
  }));

  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 28,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: false
  });
  const hullMesh = markNamedPart(makeMesh('rowboat_hull', hullGeo, matWood));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // ---- Secondary: External Keel Spine, Stempost, Gunwales & Painted Accent Strakes ----
  const keelPts = [
    [0, L.keelStern - 0.032 * S, -L.halfL + 0.02 * S],
    [0, L.keelMid - 0.026 * S, -L.halfL * 0.55],
    [0, L.keelMid - 0.030 * S, 0],
    [0, L.keelMid + 0.008 * S, L.halfL * 0.55],
    [0, L.keelMid + 0.110 * S, L.halfL * 0.85],
    [0, L.keelMid + 0.210 * S, L.halfL + 0.008 * S],
    [0, L.sheerBow + 0.032 * S, L.halfL + 0.014 * S]
  ];
  const keelGeo = makeTaperedTube(keelPts, [0.034 * S, 0.036 * S, 0.036 * S, 0.034 * S, 0.030 * S, 0.028 * S, 0.024 * S], 22, 8, {
    profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('boat_keel_stempost', keelGeo, matDarkWood)));
  keelGeo.dispose();

  const bowCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.15 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  const bowCap = makeMesh('bow_brass_stem_plate', bowCapGeo, matBrass);
  bowCap.position.set(0, L.sheerBow - 0.03 * S, L.halfL + 0.004 * S);
  bowCap.rotation.x = 0.24;
  animGroup.add(bowCap);
  bowCapGeo.dispose();

  const bowRing = makeMesh('bow_mooring_ring', new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 14), matBrass);
  bowRing.position.set(0, L.sheerBow - 0.06 * S, L.halfL + 0.042 * S);
  animGroup.add(bowRing);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gunwalePts = [
      [sgn * L.beam * 0.34, L.sheerStern + 0.010 * S, -L.halfL + 0.01 * S],
      [sgn * L.beam * 0.455, L.sheerMid + 0.040 * S, -L.halfL * 0.56],
      [sgn * L.beam * 0.495, L.sheerMid + 0.008 * S, 0],
      [sgn * L.beam * 0.405, L.sheerMid + 0.058 * S, L.halfL * 0.44],
      [sgn * L.beam * 0.165, L.sheerBow - 0.006 * S, L.halfL * 0.80],
      [sgn * 0.022 * S, L.sheerBow + 0.014 * S, L.halfL - 0.004 * S]
    ];
    const gunGeo = makeTaperedTube(gunwalePts, 0.032 * S, 22, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh(`gunwale_rail_${tag}`, gunGeo, matTrim)));
    gunGeo.dispose();

    const strakePts = [
      [sgn * (L.beam * 0.342 + 0.008 * S), L.sheerStern - 0.125 * S, -L.halfL + 0.02 * S],
      [sgn * (L.beam * 0.460 + 0.008 * S), L.sheerMid - 0.095 * S, -L.halfL * 0.56],
      [sgn * (L.beam * 0.500 + 0.008 * S), L.sheerMid - 0.115 * S, 0],
      [sgn * (L.beam * 0.408 + 0.008 * S), L.sheerMid - 0.075 * S, L.halfL * 0.44],
      [sgn * (L.beam * 0.168 + 0.008 * S), L.sheerBow - 0.115 * S, L.halfL * 0.80],
      [sgn * (0.028 * S + 0.006 * S), L.sheerBow - 0.105 * S, L.halfL - 0.006 * S]
    ];
    const strakeGeo = makeTaperedTube(strakePts, 0.022 * S, 22, 6, { profile: 'strap', aspect: 2.4, normalHint: [0, 1, 0] });
    animGroup.add(makeMesh(`hull_paint_strake_${tag}`, strakeGeo, matPaint));
    strakeGeo.dispose();
  }

  // ---- Interior Floorboards, Bilge Ribs & Thwart Benches ----
  const ribGeo = makeRoundedBox(L.beam * 0.62, 0.028 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  for (const [ri, rz] of [[1, -L.halfL * 0.56], [2, -L.halfL * 0.14], [3, L.halfL * 0.24]]) {
    const rib = makeMesh(`bilge_rib_${ri}`, ribGeo, matDarkWood);
    rib.position.set(0, L.floorY + 0.008 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const slatLen = L.length * 0.58;
  const slatGeo = makeRoundedBox(0.082 * S, 0.022 * S, slatLen, 0.006 * S, 1, 2.5);
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`floor_slat_${i + 3}`, slatGeo, matDarkWood);
    slat.position.set(i * 0.102 * S, L.floorY + 0.028 * S, -L.halfL * 0.16);
    slat.rotation.y = (rand() - 0.5) * 0.012;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  for (const [fi, fz, fhw] of [[1, -L.halfL * 0.45, L.beam * 0.43], [2, -L.halfL * 0.08, L.beam * 0.46], [3, L.halfL * 0.25, L.beam * 0.42]]) {
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `hull_frame_${fi}_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (fhw * 0.62), L.floorY + 0.01 * S, fz],
        [sgn * (fhw - L.wallT * 0.65), L.sheerMid - 0.02 * S, fz],
        0.020 * S,
        matDarkWood,
        { parent: animGroup, embed: 0.015 * S }
      );
    }
  }

  const centerBenchW = L.beam * 0.90;
  const centerBench = markNamedPart(makeMesh(
    'center_rowing_thwart',
    bakeConvexEdgeHighlight(makeRoundedBox(centerBenchW, 0.044 * S, 0.28 * S, 0.010 * S, 2, 2.5)),
    matWood
  ));
  centerBench.position.set(0, L.benchY, -0.06 * S);
  animGroup.add(centerBench);

  const sternBenchW = L.beam * 0.68;
  const sternBenchZ = -L.halfL * 0.74;
  const sternBench = markNamedPart(makeMesh(
    'aft_stern_bench',
    bakeConvexEdgeHighlight(makeRoundedBox(sternBenchW, 0.042 * S, 0.26 * S, 0.010 * S, 2, 2.5)),
    matWood
  ));
  sternBench.position.set(0, L.benchY + 0.04 * S, sternBenchZ);
  animGroup.add(sternBench);

  const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.08 * S, 0.055 * S, 0.010 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const kneeMid = makeMesh(`thwart_knee_mid_${tag}`, kneeGeo, matBrass);
    kneeMid.position.set(sgn * (centerBenchW * 0.45), L.benchY - 0.032 * S, -0.06 * S);
    const kneeAft = makeMesh(`thwart_knee_aft_${tag}`, kneeGeo, matBrass);
    kneeAft.position.set(sgn * (sternBenchW * 0.44), L.benchY + 0.008 * S, sternBenchZ);
    animGroup.add(kneeMid, kneeAft);
  }
  kneeGeo.dispose();

  // ---- Hinged Bow Dry-Storage Locker (Mandatory lid_pivot) ----
  const lockerBaseY = L.floorY + 0.036 * S;
  const lockerGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.036 * S, L.lockerH * 0.74, 0.010 * S, { upAxis: '+y' });
  const lockerMesh = markNamedPart(makeMesh('bow_locker_base', lockerGeo, matDarkWood));
  lockerMesh.position.set(0, lockerBaseY + L.lockerH * 0.5, L.lockerZ);
  animGroup.add(lockerMesh);
  lockerGeo.dispose();

  const innerCoil = makeMesh('locker_interior_rope', new THREE.TorusGeometry(0.095 * S, L.rRope, 8, 16), matRope);
  innerCoil.rotation.x = Math.PI * 0.5;
  innerCoil.position.set(0, lockerBaseY + 0.075 * S, L.lockerZ);
  animGroup.add(innerCoil);

  const lidHingeY = lockerBaseY + L.lockerH;
  const lidHingeZ = L.lockerZ - L.lockerD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidThick = 0.034 * S;
  const lidMesh = markNamedPart(makeMesh(
    'bow_locker_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW + 0.024 * S, lidThick, L.lockerD + 0.024 * S, 0.008 * S, 2, 2.6)),
    matWood
  ));
  lidMesh.position.set(0, lidThick * 0.5, L.lockerD * 0.5);
  lidOffset.add(lidMesh);

  const hingeStrapGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`locker_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(sgn * (L.lockerW * 0.30), lidThick + 0.004 * S, 0.045 * S);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  const pullRing = makeMesh('locker_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matBrass);
  pullRing.rotation.x = Math.PI * 0.5;
  pullRing.position.set(0, lidThick + 0.008 * S, L.lockerD - 0.036 * S);
  lidOffset.add(pullRing);

  // ---- Articulated Stern Transom Rudder (rudder_pivot) ----
  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.keelStern + 0.22 * S, -L.halfL - 0.018 * S], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, openAmount * 0.38, 0] });

  const rudderPts = [
    [0, 0.26 * S],
    [-0.14 * S, 0.22 * S],
    [-0.24 * S, -0.14 * S],
    [-0.18 * S, -0.24 * S],
    [0, -0.22 * S]
  ];
  const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rudderPts, 0.034 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const rudderBlade = markNamedPart(makeMesh('stern_rudder_blade', rudderGeo, matPaint));
  rudderBlade.position.set(0, 0, -0.015 * S);
  rudderOffset.add(rudderBlade);
  rudderGeo.dispose();

  const pintleGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.11 * S, 0.006 * S, 1, 2.4);
  for (const [pi, py] of [[1, 0.14 * S], [2, -0.10 * S]]) {
    const pintle = makeMesh(`rudder_pintle_${pi}`, pintleGeo, matBrass);
    pintle.position.set(0, py, -0.025 * S);
    rudderOffset.add(pintle);
  }
  pintleGeo.dispose();

  const tillerPts = [
    [0, 0.25 * S, -0.03 * S],
    [0, 0.30 * S, 0.14 * S],
    [0, 0.31 * S, 0.42 * S]
  ];
  const tillerGeo = makeTaperedTube(tillerPts, [0.024 * S, 0.020 * S, 0.016 * S], 12, 8, { profile: 'round' });
  rudderOffset.add(markNamedPart(makeMesh('rudder_tiller_arm', tillerGeo, matDarkWood)));
  tillerGeo.dispose();

  // ---- Articulated Port & Starboard Oars (oar_l_pivot / oar_r_pivot) ----
  const bladePts = [
    [-0.030 * S, 0],
    [-0.078 * S, 0.16 * S],
    [-0.072 * S, 0.48 * S],
    [0, 0.52 * S],
    [0.072 * S, 0.48 * S],
    [0.078 * S, 0.16 * S],
    [0.030 * S, 0]
  ];
  const oarBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const oarCollarGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rShaft * 1.48, -0.055 * S], [L.rShaft * 1.56, 0], [L.rShaft * 1.48, 0.055 * S], [0, 0.055 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lockX = sgn * (L.beam * 0.475);
    const lockY = L.sheerMid + 0.068 * S;

    const lockStem = makeMesh(`oarlock_stem_${tag}`, new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.08 * S, 8), matBrass);
    lockStem.position.set(lockX, L.sheerMid + 0.022 * S, L.oarLockZ);
    const lockHorn = makeMesh(`oarlock_horn_${tag}`, new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12, Math.PI * 1.15), matBrass);
    lockHorn.rotation.z = Math.PI * 0.925;
    lockHorn.position.set(lockX, lockY, L.oarLockZ);
    animGroup.add(lockStem, lockHorn);

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${tag}_pivot`, animGroup, [lockX, lockY, L.oarLockZ], {
      role: 'oar_row',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 28] }
    }));

    const sweepY = sgn * (1.28 - openAmount * 0.72);
    const dipZ = sgn * (-0.06 - openAmount * 0.22);
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${tag}_offset`, { rot: [0, sweepY, dipZ] });

    const shaftPts = [
      [-sgn * 0.48 * S, 0, 0],
      [0, 0, 0],
      [sgn * (L.oarLen - 0.94 * S), 0, 0]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [L.rShaft * 0.78, L.rShaft, L.rShaft * 0.88], 14, 8, { profile: 'round' });
    oarOffset.add(markNamedPart(makeMesh(`oar_shaft_${tag}`, shaftGeo, matWood)));
    shaftGeo.dispose();

    const collar = makeMesh(`oar_leather_collar_${tag}`, oarCollarGeo, matLeather);
    collar.rotation.z = Math.PI * 0.5;
    oarOffset.add(collar);

    const grip = makeMesh(`oar_grip_${tag}`, new THREE.CylinderGeometry(L.rShaft * 0.72, L.rShaft * 0.84, 0.16 * S, 8), matDarkWood);
    grip.rotation.z = Math.PI * 0.5;
    grip.position.set(-sgn * 0.42 * S, 0, 0);
    oarOffset.add(grip);

    const blade = makeMesh(`oar_blade_${tag}`, oarBladeGeo, matPaint);
    blade.rotation.z = -sgn * Math.PI * 0.5;
    blade.position.set(sgn * (L.oarLen - 0.96 * S), 0, 0);
    oarOffset.add(blade);
  }
  oarBladeGeo.dispose();
  oarCollarGeo.dispose();

  // ---- Hero Asymmetry: Starboard Bow Brass Harbor Lantern (Night Mode Anchor) ----
  const lantBaseX = -L.beam * 0.24;
  const lantBaseZ = L.halfL * 0.72;
  const lantBaseY = L.sheerBow - 0.03 * S;
  const stanchionPts = [
    [lantBaseX, lantBaseY - 0.04 * S, lantBaseZ],
    [lantBaseX - 0.02 * S, lantBaseY + 0.22 * S, lantBaseZ + 0.02 * S],
    [lantBaseX - 0.07 * S, lantBaseY + 0.34 * S, lantBaseZ + 0.06 * S],
    [lantBaseX - 0.12 * S, lantBaseY + 0.31 * S, lantBaseZ + 0.08 * S]
  ];
  const stanchionGeo = makeTaperedTube(stanchionPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 14, 8, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('bow_lantern_stanchion', stanchionGeo, matIron)));
  stanchionGeo.dispose();

  const lx = lantBaseX - 0.12 * S;
  const ly = lantBaseY + 0.20 * S;
  const lz = lantBaseZ + 0.08 * S;

  const lantCapGeo = makeLatheProfile([
    [0, -0.095 * S], [L.rLantern * 1.15, -0.095 * S], [L.rLantern * 1.25, -0.072 * S], [L.rLantern * 0.95, -0.062 * S], [0, -0.062 * S]
  ], 12);
  const lantBase = makeMesh('harbor_lantern_base', lantCapGeo, matBrass);
  lantBase.position.set(lx, ly, lz);
  animGroup.add(lantBase);
  lantCapGeo.dispose();

  const lantRoofGeo = makeLatheProfile([
    [0, 0.058 * S], [L.rLantern * 1.32, 0.058 * S], [L.rLantern * 0.75, 0.098 * S], [L.rLantern * 0.42, 0.122 * S], [0, 0.122 * S]
  ], 12);
  const lantRoof = makeMesh('harbor_lantern_roof', lantRoofGeo, matBrass);
  lantRoof.position.set(lx, ly, lz);
  animGroup.add(lantRoof);
  lantRoofGeo.dispose();

  const lantGlass = makeMesh('harbor_lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.88, L.rLantern * 0.82, 0.125 * S, 12), matGlass, false);
  lantGlass.position.set(lx, ly, lz);
  const lantFlame = markNamedPart(makeMesh('harbor_lantern_flame', new THREE.OctahedronGeometry(L.rLantern * 0.44, 1), matLanternCore, false));
  lantFlame.scale.set(0.82, 1.35, 0.82);
  lantFlame.position.set(lx, ly - 0.005 * S, lz);
  animGroup.add(lantGlass, lantFlame);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const cx = lx + Math.cos(ang) * L.rLantern * 1.04;
    const cz = lz + Math.sin(ang) * L.rLantern * 1.04;
    makeStrutBetween(`lantern_guard_${i + 1}`, [cx, ly - 0.072 * S, cz], [cx, ly + 0.062 * S, cz], 0.005 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
  }

  // ---- Optional Structure Knob: Cozy Fishing Gear (Rod, Wicker Creel & Glass Float) ----
  if (L.hasFishingGear) {
    const rodPts = [
      [L.beam * 0.30, L.benchY + 0.06 * S, sternBenchZ + 0.04 * S],
      [L.beam * 0.36, L.sheerMid + 0.05 * S, -L.halfL * 0.20],
      [L.beam * 0.38, L.sheerMid + 0.16 * S, L.halfL * 0.38],
      [L.beam * 0.34, L.sheerBow + 0.24 * S, L.halfL * 0.88]
    ];
    const rodGeo = makeTaperedTube(rodPts, [0.015 * S, 0.012 * S, 0.008 * S, 0.004 * S], 18, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('fishing_rod_blank', rodGeo, matCork)));
    rodGeo.dispose();

    const reelGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rReel, -0.018 * S], [L.rReel * 0.72, -0.008 * S], [L.rReel * 0.72, 0.008 * S], [L.rReel, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const reel = makeMesh('fishing_rod_reel', reelGeo, matBrass);
    reel.rotation.z = Math.PI * 0.5;
    reel.position.set(L.beam * 0.31, L.benchY + 0.04 * S, sternBenchZ + 0.18 * S);
    animGroup.add(reel);
    reelGeo.dispose();

    const creelX = -0.18 * S;
    const creelY = L.benchY + 0.06 * S;
    const creelZ = sternBenchZ;
    const creelBody = markNamedPart(makeMesh(
      'wicker_fish_creel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.19 * S, 0.18 * S, 0.036 * S, 2, 2.3, 0.88)),
      matRope
    ));
    creelBody.position.set(creelX, creelY + 0.095 * S, creelZ);
    creelBody.rotation.y = 0.24;
    const creelLid = makeMesh(
      'wicker_creel_lid',
      bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.034 * S, 0.165 * S, 0.012 * S, 1, 2.5)),
      matLeather
    );
    creelLid.position.set(creelX, creelY + 0.202 * S, creelZ);
    creelLid.rotation.y = 0.24;
    animGroup.add(creelBody, creelLid);

    const floatMesh = markNamedPart(makeMesh('glass_buoy_float', new THREE.SphereGeometry(L.rFloat, 14, 10), matGlass, false));
    floatMesh.position.set(-0.18 * S, L.floorY + 0.038 * S + L.rFloat, L.halfL * 0.14);
    const floatNetA = makeMesh('buoy_net_a', new THREE.TorusGeometry(L.rFloat + 0.003 * S, 0.006 * S, 6, 14), matRope);
    floatNetA.position.copy(floatMesh.position);
    const floatNetB = makeMesh('buoy_net_b', new THREE.TorusGeometry(L.rFloat + 0.003 * S, 0.006 * S, 6, 14), matRope);
    floatNetB.position.copy(floatMesh.position);
    floatNetB.rotation.y = Math.PI * 0.5;
    animGroup.add(floatMesh, floatNetA, floatNetB);
  }

  // ---- Stern Cleat + 2D Canvas Decals (Back Transom Nameplate & Top Bow Compass) ----
  const cleatBase = makeMesh('stern_mooring_cleat', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.6)), matBrass);
  cleatBase.position.set(0.24 * S, L.sheerStern + 0.020 * S, -L.halfL + 0.045 * S);
  animGroup.add(cleatBase);

  const matNameplate = makeCanvasDecal('mat_boat_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR 04', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('transom_nameplate_decal', hullMesh, matNameplate, [0.46 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matCompass = makeCanvasDecal('mat_bow_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B3746',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('bow_locker_compass_decal', lidMesh, matCompass, [0.18 * S, 0.18 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('seat_point', animGroup, [0, L.benchY + 0.025 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, lockerBaseY + 0.10 * S, L.lockerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThick + 0.006 * S, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.14 * S, L.benchY + 0.065 * S, sternBenchZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rowboat_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_bow_locker_lid',
    type: 'box',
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