// Asset: wooden_rowboat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wooden_rowboat',
  name: 'Wooden Rowboat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'watercraft_prop', 'customizable_colorway'],
  sceneTags: ['fishing', 'boat', 'rowboat', 'wood', 'cozy', 'watercraft', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Forward floorboard bay for placing tackle boxes, buckets, or catch',
    seat_point: 'Midship rowing bench seat for a seated character',
    top_stack: 'Top center of the stern locker lid for stacking small props or bait jars',
    slot_1: 'Bow foredeck mount for lanterns, ropes, or small fishing gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'nordic_pine', 'coastal_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boatLength: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.60,
      max: 3.70,
      step: 0.15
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Angler',
      values: { colorway: 'warm_oak', accentColor: '', boatLength: 3.10, hasFishingGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Dinghy',
      values: { colorway: 'nordic_pine', accentColor: '', boatLength: 2.60, hasFishingGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Coastal Skiff',
      values: { colorway: 'coastal_teal', accentColor: '', boatLength: 3.70, hasFishingGear: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern Night Drift',
      values: { colorway: 'warm_oak', accentColor: '#FF9E2C', boatLength: 3.25, hasFishingGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Teal Cruiser',
      values: { colorway: 'coastal_teal', accentColor: '#00E5FF', boatLength: 3.40, hasFishingGear: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cozy_wooden_pier',
    'fishing_tackle_box',
    'bamboo_fishing_rod',
    'brass_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'nordic_pine', 'coastal_teal'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boatLength = clamp(options.boatLength, 2.60, 3.70, 3.10);
  const hasFishingGear = options.hasFishingGear !== undefined ? Boolean(options.hasFishingGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, boatLength, hasFishingGear, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_oak:     { hull: '#9C6B3F', trim: '#6E4726', paint: '#C93B4B', cloth: '#3B6E8C', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
    nordic_pine:  { hull: '#B98A56', trim: '#7A5230', paint: '#2F6FD6', cloth: '#C93B4B', brass: '#CFA049', iron: '#3E4652', glow: '#FFB84D' },
    coastal_teal: { hull: '#3B848C', trim: '#784E2C', paint: '#EEF5FB', cloth: '#E07A5F', brass: '#D9AA4E', iron: '#333A42', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfL = boatLength * 0.5 * S;
  const beamHalf = 0.67 * S;
  const zStern = -halfL + 0.08 * S;
  const zBow = halfL - 0.06 * S;
  const seatY = 0.36 * S;
  const lockerFrontZ = zStern + 0.58 * S;
  const lockerRearZ = zStern + 0.08 * S;
  const lockerW = beamHalf * 1.04;
  const lockerD = lockerFrontZ - lockerRearZ;
  const lockerH = 0.24 * S;
  const lockerTopY = 0.145 * S + lockerH;
  const oarZ = -0.18 * S;
  const oarX = beamHalf * 0.96;
  const oarY = 0.52 * S;
  const rOarShaft = 0.022 * S;
  const rLantern = 0.068 * S;
  const rCreel = 0.135 * S;
  const rRope = 0.115 * S;

  const L = strictLayout({
    S, halfL, beamHalf, zStern, zBow, seatY,
    lockerFrontZ, lockerRearZ, lockerW, lockerD, lockerH, lockerTopY,
    oarZ, oarX, oarY, rOarShaft, rLantern, rCreel, rRope,
    hasFishingGear, smoothness: roleProfile.smoothness || 2.3
  });

  const matHull = makeMat('mat_boat_hull', 'wood_natural', { color: pal.hull, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_boat_dark_wood', 'wood_natural', { color: pal.trim, roughness: 0.78, metalness: 0.02 });
  const matPaint = makeMat('mat_boat_paint', 'primary_surface', { color: pal.paint, roughness: 0.54, metalness: 0.05 });
  const matCloth = makeMat('mat_boat_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_boat_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.68, metalness: 0.03, microKind: 'leather' });
  const matWicker = makeMat('mat_boat_wicker', 'wood_natural', { color: '#C89E66', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
  const matRope = makeMat('mat_boat_rope', 'cloth_accent', { color: '#D4BC8B', roughness: 0.90, metalness: 0.0, microKind: 'cloth' });
  const matBrass = makeMat('mat_boat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_boat_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.45, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_boat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gx = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
    if (matByName.mat_boat_dark_wood) matByName.mat_boat_dark_wood.color.set(p.trim);
    if (matByName.mat_boat_paint) matByName.mat_boat_paint.color.set(p.paint);
    if (matByName.mat_boat_cloth) matByName.mat_boat_cloth.color.set(p.cloth);
    if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
    if (matByName.mat_boat_iron) matByName.mat_boat_iron.color.set(p.iron);
    if (matByName.mat_boat_glow) {
      matByName.mat_boat_glow.color.set(gx);
      setDayEmissive(matByName.mat_boat_glow, gx, 0.22);
      setNightEmissive(matByName.mat_boat_glow, gx, 1.55);
    }
  });

  // --- Hull Cross-Section Profile Helper (12-pt watertight hollow U-shell) ---
  const makeHullSection = (hw, cw, kw, gy, cy, ky, fy, wt) => [
    [-kw, ky], [kw, ky], [cw, cy], [hw, gy],
    [hw - wt, gy], [cw - wt, cy + wt * 0.55], [kw * 0.85, fy], [-kw * 0.85, fy],
    [-cw + wt, cy + wt * 0.55], [-hw + wt, gy], [-hw, gy], [-cw, cy]
  ];

  const hullSpec = [
    { t: 0.00, hw: 0.48, cw: 0.38, kw: 0.24, gy: 0.55, cy: 0.21, ky: 0.09, fy: 0.135, wt: 0.042 },
    { t: 0.18, hw: 0.80, cw: 0.65, kw: 0.36, gy: 0.49, cy: 0.15, ky: 0.05, fy: 0.095, wt: 0.042 },
    { t: 0.38, hw: 0.97, cw: 0.80, kw: 0.44, gy: 0.46, cy: 0.13, ky: 0.03, fy: 0.075, wt: 0.042 },
    { t: 0.55, hw: 1.00, cw: 0.82, kw: 0.45, gy: 0.47, cy: 0.13, ky: 0.03, fy: 0.075, wt: 0.042 },
    { t: 0.75, hw: 0.82, cw: 0.64, kw: 0.32, gy: 0.52, cy: 0.18, ky: 0.06, fy: 0.105, wt: 0.040 },
    { t: 0.90, hw: 0.44, cw: 0.30, kw: 0.13, gy: 0.59, cy: 0.26, ky: 0.13, fy: 0.175, wt: 0.032 },
    { t: 1.00, hw: 0.09, cw: 0.065, kw: 0.035, gy: 0.64, cy: 0.34, ky: 0.21, fy: 0.245, wt: 0.018 }
  ];

  const hullSpanZ = L.zBow - L.zStern;
  const hullPath = hullSpec.map(st => [0, 0, L.zStern + st.t * hullSpanZ]);
  const hullStations = hullSpec.map(st => ({
    t: st.t,
    profile: makeHullSection(
      st.hw * L.beamHalf, st.cw * L.beamHalf, st.kw * L.beamHalf,
      st.gy * S, st.cy * S, st.ky * S, st.fy * S, st.wt * S
    )
  }));

  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 28, radialSeg: 12,
    normalHint: [1, 0, 0], binormalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('rowboat_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // --- Exterior Keel Spine & Curved Bow Stempost ---
  const keelPts = hullSpec.map(st => [0, Math.max(0.018 * S, (st.ky - 0.012) * S), L.zStern + st.t * hullSpanZ]);
  keelPts.push([0, 0.42 * S, L.zBow + 0.035 * S], [0, 0.68 * S, L.zBow + 0.045 * S]);
  const keelGeo = makeTaperedTube(keelPts, 0.034 * S, 24, 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 1, 0] });
  const keelMesh = markNamedPart(makeMesh('rowboat_keel_stem', keelGeo, matDarkWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  // --- Stern Transom Board & Brass Nameplate ---
  const st0 = hullSpec[0];
  const transomPts = [
    [-st0.kw * L.beamHalf, st0.ky * S],
    [st0.kw * L.beamHalf, st0.ky * S],
    [st0.cw * L.beamHalf, st0.cy * S],
    [st0.hw * L.beamHalf, st0.gy * S],
    [-st0.hw * L.beamHalf, st0.gy * S],
    [-st0.cw * L.beamHalf, st0.cy * S]
  ];
  const transomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(transomPts, 0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const transomMesh = markNamedPart(makeMesh('rowboat_transom', transomGeo, matDarkWood));
  transomMesh.position.set(0, 0, L.zStern - 0.01 * S);
  animGroup.add(transomMesh);
  transomGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_boat_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY DRIFT', w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('transom_nameplate', transomMesh, matNameplate, [0.36 * S, 0.095 * S], {
    face: '-z', offsetUV: [0, 0.07 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Gunwale Rub-Rails & Exterior Clinker Strake Accents ---
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gunPts = hullSpec.map(st => [sgn * (st.hw * L.beamHalf + 0.008 * S), (st.gy + 0.012) * S, L.zStern + st.t * hullSpanZ]);
    const gunGeo = makeTaperedTube(gunPts, 0.032 * S, 24, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [sgn, 0.2, 0] });
    animGroup.add(markNamedPart(makeMesh(`gunwale_rail_${tag}`, gunGeo, matDarkWood)));
    gunGeo.dispose();

    const stripePts = hullSpec.map(st => [sgn * (st.hw * L.beamHalf + 0.006 * S), (st.gy - 0.085) * S, L.zStern + st.t * hullSpanZ]);
    const stripeGeo = makeTaperedTube(stripePts, 0.019 * S, 22, 6, { profile: 'd_trim', aspect: 1.35, normalHint: [sgn, 0, 0] });
    animGroup.add(makeMesh(`hull_stripe_${tag}`, stripeGeo, matPaint));
    stripeGeo.dispose();
  }

  // --- Bow Breasthook Foredeck & Brass Mooring Ring ---
  const bowDeckPts = [
    [0, L.zBow + 0.02 * S],
    [L.beamHalf * 0.48, L.zBow - 0.42 * S],
    [-L.beamHalf * 0.48, L.zBow - 0.42 * S]
  ];
  const bowDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowDeckPts, 0.036 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }));
  const bowDeck = markNamedPart(makeMesh('bow_breasthook', bowDeckGeo, matDarkWood));
  bowDeck.position.set(0, 0.56 * S, 0);
  animGroup.add(bowDeck);
  bowDeckGeo.dispose();

  const bowRing = makeMesh('bow_mooring_ring', new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14), matBrass);
  bowRing.position.set(0, 0.52 * S, L.zBow + 0.068 * S);
  animGroup.add(bowRing);

  // --- Interior Duckboard Floor Slats & Structural Timber Ribs ---
  const slatLen = hullSpanZ * 0.58;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, slatLen, 0.005 * S, 1, 2.5));
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`floor_slat_${i + 3}`, slatGeo, matDarkWood);
    slat.position.set(i * 0.092 * S, 0.095 * S, 0.04 * S);
    slat.rotation.z = (rand() - 0.5) * 0.015;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  for (let ri = 1; ri <= 4; ri++) {
    const st = hullSpec[ri];
    const zPos = L.zStern + st.t * hullSpanZ;
    const hwIn = (st.hw * L.beamHalf) - st.wt * S;
    const cwIn = (st.cw * L.beamHalf) - st.wt * S;
    const ribPts = [
      [-hwIn, (st.gy - 0.04) * S],
      [-cwIn, (st.cy + 0.02) * S],
      [-st.kw * L.beamHalf * 0.78, (st.fy + 0.01) * S],
      [st.kw * L.beamHalf * 0.78, (st.fy + 0.01) * S],
      [cwIn, (st.cy + 0.02) * S],
      [hwIn, (st.gy - 0.04) * S]
    ];
    const ribGeo = makeTaperedTube(ribPts.map(([rx, ry]) => [rx, ry, zPos]), 0.018 * S, 14, 6, { profile: 'rect', normalHint: [0, 0, 1] });
    animGroup.add(makeMesh(`hull_rib_${ri}`, ribGeo, matDarkWood));
    ribGeo.dispose();
  }

  // --- Midship Rowing Thwart Bench & Seat Cushion ---
  const benchW = L.beamHalf * 1.88;
  const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.036 * S, 0.28 * S, 0.010 * S, 2, L.smoothness));
  const midBench = markNamedPart(makeMesh('midship_thwart', benchGeo, matDarkWood));
  midBench.position.set(0, L.seatY, 0.08 * S);
  animGroup.add(midBench);
  benchGeo.dispose();

  const cushionGeo = makeRoundedBox(0.54 * S, 0.055 * S, 0.24 * S, 0.024 * S, 2, 2.2);
  const cushion = markNamedPart(makeMesh('seat_cushion', cushionGeo, matCloth));
  cushion.position.set(0, L.seatY + 0.042 * S, 0.08 * S);
  cushion.rotation.y = (rand() - 0.5) * 0.05;
  animGroup.add(cushion);
  cushionGeo.dispose();

  const fwdBenchW = L.beamHalf * 1.48;
  const fwdBenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(fwdBenchW, 0.034 * S, 0.22 * S, 0.010 * S, 2, L.smoothness));
  const fwdBench = makeMesh('forward_thwart', fwdBenchGeo, matDarkWood);
  fwdBench.position.set(0, L.seatY + 0.02 * S, halfL * 0.44);
  animGroup.add(fwdBench);
  fwdBenchGeo.dispose();

  // --- Gunwale Knees & Brass Rivets ---
  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.11 * S, 0], [0, -0.11 * S]], 0.034 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.01 * S }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const knee = makeMesh(`thwart_knee_${tag}`, kneeGeo, matDarkWood);
    knee.position.set(sgn * (benchW * 0.5 - 0.02 * S), L.seatY - 0.01 * S, 0.08 * S);
    if (sgn > 0) knee.rotation.y = Math.PI;
    animGroup.add(knee);

    const rivet = makeMesh(`knee_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(sgn * (benchW * 0.5 - 0.05 * S), L.seatY + 0.020 * S, 0.08 * S);
    animGroup.add(rivet);
  }
  kneeGeo.dispose();
  rivetGeo.dispose();

  // --- Stern Openable Tackle Locker (Hollow Cavity + Hinged lid_pivot) ---
  const lockerCenterZ = (L.lockerFrontZ + L.lockerRearZ) * 0.5;
  const lockerGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.042 * S, L.lockerH * 0.72, 0.010 * S, { upAxis: '+y' });
  const lockerBase = markNamedPart(makeMesh('stern_locker_box', lockerGeo, matHull));
  lockerBase.position.set(0, L.lockerTopY - L.lockerH * 0.5, lockerCenterZ);
  animGroup.add(lockerBase);
  lockerGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockerTopY + 0.018 * S, L.lockerRearZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW + 0.04 * S, 0.036 * S, L.lockerD + 0.03 * S, 0.010 * S, 2, L.smoothness));
  const lidMesh = markNamedPart(makeMesh('stern_locker_lid', lidGeo, matDarkWood));
  lidMesh.position.set(0, 0, L.lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.075 * S, 0.004 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const hMesh = makeMesh(`locker_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hMesh.position.set(sgn * L.lockerW * 0.30, 0.018 * S, 0.038 * S);
    lidOffset.add(hMesh);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('locker_latch', latchGeo, matBrass);
  latch.position.set(0, -0.020 * S, L.lockerD + 0.016 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // --- Articulated Oarlocks & Sculpted Oars (oar_l_pivot / oar_r_pivot) ---
  const bladePts = [[0, 0], [0.025 * S, 0.05 * S], [0.068 * S, 0.56 * S], [0.048 * S, 0.62 * S], [-0.048 * S, 0.62 * S], [-0.068 * S, 0.56 * S], [-0.025 * S, 0.05 * S]];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const oarCollarGeo = makeLatheProfile([[0, 0], [L.rOarShaft * 1.45, 0], [L.rOarShaft * 1.45, 0.14 * S], [0, 0.14 * S]], 10);
  oarCollarGeo.rotateX(Math.PI * 0.5);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const socketBlock = makeMesh(`oarlock_base_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.052 * S, 0.075 * S, 0.008 * S, 1, 2.8)), matBrass);
    socketBlock.position.set(sgn * L.oarX, L.oarY - 0.028 * S, L.oarZ);
    animGroup.add(socketBlock);

    const horn = makeMesh(`oarlock_horn_${side}`, new THREE.TorusGeometry(0.032 * S, 0.008 * S, 6, 12, Math.PI), matBrass);
    horn.rotation.set(Math.PI, Math.PI * 0.5, 0);
    horn.position.set(sgn * L.oarX, L.oarY + 0.015 * S, L.oarZ);
    animGroup.add(horn);

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${side}_pivot`, animGroup, [sgn * L.oarX, L.oarY + 0.012 * S, L.oarZ], {
      role: 'oar_gimbal', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
      limitsDeg: { y: [-35, 35], z: [-25, 25] }
    }));
    const sweepY = sgn * (0.36 + openAmount * 0.42);
    const dipZ = -sgn * (0.12 + openAmount * 0.10);
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${side}_offset`, { rot: [0, sweepY, dipZ] });

    const shaftPts = [[-sgn * 0.46 * S, 0, 0], [0, 0, 0], [sgn * 0.96 * S, 0, 0]];
    const shaftGeo = makeTaperedTube(shaftPts, [L.rOarShaft * 0.78, L.rOarShaft, L.rOarShaft * 0.85], 12, 8);
    oarOffset.add(markNamedPart(makeMesh(`oar_shaft_${side}`, shaftGeo, matHull)));
    shaftGeo.dispose();

    const collar = makeMesh(`oar_collar_${side}`, oarCollarGeo, matLeather);
    collar.rotation.y = Math.PI * 0.5;
    collar.position.set(-sgn * 0.07 * S, 0, 0);
    oarOffset.add(collar);

    const blade = makeMesh(`oar_blade_${side}`, bladeGeo, matPaint);
    blade.rotation.y = sgn * Math.PI * 0.5;
    blade.position.set(sgn * 0.94 * S, 0, 0);
    oarOffset.add(blade);
  }
  bladeGeo.dispose();
  oarCollarGeo.dispose();

  // --- Hinged Stern Rudder & Tiller (rudder_pivot) ---
  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, 0.34 * S, L.zStern - 0.055 * S], {
    role: 'rudder_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-40, 40] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, openAmount * 0.28, 0] });

  const rudderPts = [[0, 0.24 * S], [-0.14 * S, 0.22 * S], [-0.22 * S, -0.18 * S], [-0.04 * S, -0.24 * S], [0, -0.22 * S]];
  const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rudderPts, 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const rudderBlade = markNamedPart(makeMesh('rudder_blade', rudderGeo, matDarkWood));
  rudderOffset.add(rudderBlade);
  rudderGeo.dispose();

  const tillerPts = [[0, 0.22 * S, -0.02 * S], [0, 0.28 * S, 0.14 * S], [0, 0.26 * S, 0.44 * S]];
  const tillerGeo = makeTaperedTube(tillerPts, [0.020 * S, 0.017 * S, 0.014 * S], 10, 8);
  rudderOffset.add(makeMesh('rudder_tiller', tillerGeo, matHull));
  tillerGeo.dispose();

  for (const py of [0.10 * S, -0.10 * S]) {
    makeStrutBetween(`rudder_pintle_${py > 0 ? 'top' : 'bot'}`, [0, py, -0.02 * S], [0, py, 0.05 * S], 0.014 * S, matIron, { parent: rudderOffset });
  }

  // --- Optional Cozy Fishing Gear & Asymmetric Bow Lantern (hasFishingGear) ---
  if (L.hasFishingGear) {
    // 1. Asymmetric Port-Bow Brass Lantern on Wrought-Iron Hook Post
    const postX = L.beamHalf * 0.42;
    const postZ = L.zBow - 0.34 * S;
    const postPts = [
      [postX, 0.56 * S, postZ],
      [postX, 0.96 * S, postZ],
      [postX + 0.03 * S, 1.08 * S, postZ + 0.08 * S],
      [postX + 0.05 * S, 1.03 * S, postZ + 0.15 * S]
    ];
    const postGeo = makeTaperedTube(postPts, [0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('lantern_hook_post', postGeo, matIron)));
    postGeo.dispose();

    const lx = postX + 0.05 * S;
    const ly = 0.89 * S;
    const lz = postZ + 0.15 * S;
    const capGeo = makeLatheProfile([
      [0, 0.11 * S], [0.032 * S, 0.095 * S], [L.rLantern * 1.15, 0.062 * S], [L.rLantern * 1.05, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const baseLanGeo = makeLatheProfile([
      [0, -0.095 * S], [L.rLantern * 1.10, -0.095 * S], [L.rLantern * 1.02, -0.062 * S], [0, -0.062 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('bow_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lx, ly, lz);
    const lanternBase = makeMesh('bow_lantern_base', baseLanGeo, matBrass);
    lanternBase.position.set(lx, ly, lz);
    const lanternGlass = makeMesh('bow_lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.82, L.rLantern * 0.78, 0.116 * S, 12), matGlass, false);
    lanternGlass.position.set(lx, ly - 0.005 * S, lz);
    const lanternCore = makeMesh('bow_lantern_flame', new THREE.OctahedronGeometry(0.028 * S, 1), matGlow, false);
    lanternCore.position.set(lx, ly - 0.010 * S, lz);
    animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    capGeo.dispose();
    baseLanGeo.dispose();

    makeStrutBetween('lantern_hang_link', [lx, 1.03 * S, lz], [lx, ly + 0.098 * S, lz], 0.007 * S, matIron, { parent: animGroup });

    // 2. Woven Wicker Fish Creel & Coiled Mooring Rope on Floorboards
    const creelGeo = makeLatheProfile([
      [0, 0], [L.rCreel * 0.88, 0], [L.rCreel, 0.12 * S], [L.rCreel * 0.92, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const creel = markNamedPart(makeMesh('fishing_creel_basket', creelGeo, matWicker));
    creel.position.set(-0.18 * S, 0.104 * S, 0.42 * S);
    creel.rotation.y = 0.35;
    animGroup.add(creel);
    creelGeo.dispose();

    const creelStrap = makeMesh('creel_leather_strap', makeRoundedBox(L.rCreel * 1.92, 0.032 * S, 0.042 * S, 0.006 * S, 1, 2.4), matLeather);
    creelStrap.position.set(-0.18 * S, 0.352 * S, 0.42 * S);
    creelStrap.rotation.y = 0.35;
    animGroup.add(creelStrap);

    const ropeTorusGeo = new THREE.TorusGeometry(L.rRope, 0.022 * S, 7, 14);
    ropeTorusGeo.rotateX(Math.PI * 0.5);
    for (let ci = 0; ci < 3; ci++) {
      const coil = makeMesh(`mooring_rope_coil_${ci + 1}`, ropeTorusGeo, matRope);
      coil.position.set(0.18 * S + (rand() - 0.5) * 0.01 * S, 0.124 * S + ci * 0.034 * S, 0.52 * S);
      coil.scale.setScalar(1 - ci * 0.12);
      animGroup.add(coil);
    }
    ropeTorusGeo.dispose();

    // 3. Stowed Fishing Rod along Starboard Gunwale
    const rodPts = [
      [-L.beamHalf * 0.62, L.seatY + 0.03 * S, -0.35 * S],
      [-L.beamHalf * 0.54, L.seatY + 0.06 * S, 0.48 * S],
      [-L.beamHalf * 0.28, 0.60 * S, L.zBow - 0.12 * S]
    ];
    const rodGeo = makeTaperedTube(rodPts, [0.016 * S, 0.011 * S, 0.005 * S], 12, 6);
    animGroup.add(markNamedPart(makeMesh('stowed_fishing_rod', rodGeo, matWicker)));
    rodGeo.dispose();

    // 4. Tackle Floats inside Stern Locker Cavity
    const floatGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    for (const [fi, fx, fz] of [[1, -0.10, 0.02], [2, 0.08, -0.03], [3, -0.01, 0.05]]) {
      const fl = makeMesh(`locker_float_${fi}`, floatGeo, fi % 2 === 0 ? matPaint : matGlow, false);
      fl.position.set(fx * S, L.lockerTopY - 0.075 * S, lockerCenterZ + fz * S);
      animGroup.add(fl);
    }
    floatGeo.dispose();
  }

  // --- Hardware Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, 0.12 * S, 0.44 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('seat_point', animGroup, [0, L.seatY + 0.07 * S, 0.08 * S], [0, Math.PI, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('top_stack', lidOffset, [0, 0.020 * S, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.58 * S, L.zBow - 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, { name: 'col_rowboat_hull', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(rudderBlade, { name: 'col_rowboat_rudder', type: 'box', parentNode: rudderOffset, layer: 'prop' });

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