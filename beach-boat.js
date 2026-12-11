// Asset: beach_boat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Coastal vinyl_chibi wooden beach rowboat with hollow lofted hull, hinged bow tackle locker,
// articulated rudder & oars, optional striped beach sun canopy, and warm bow/stern lanterns.

export const meta = {
  id: 'beach_boat',
  name: 'Coastal Beach Boat',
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
  affordances: ['placeable_floor', 'openable_container', 'seatable', 'customizable_colorway'],
  sceneTags: ['beach', 'boat', 'rowboat', 'fishing', 'coastal', 'tropical', 'cozy', 'watercraft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bow tackle locker cavity for lures, bait, or coastal pickups',
    top_stack: 'Top center of closed bow locker lid for maps, lanterns, or small beach props',
    seat_point: 'Midship wooden rowing thwart bench for a seated character or prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastal_azure',
      options: ['coastal_azure', 'sunset_coral', 'driftwood_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.60,
      max: 3.60,
      step: 0.10
    },
    hasSunCanopy: {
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
      label: 'Coastal Azure Skiff',
      values: { colorway: 'coastal_azure', accentColor: '', hullLength: 3.10, hasSunCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Driftwood Dinghy',
      values: { colorway: 'driftwood_sage', accentColor: '', hullLength: 2.60, hasSunCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sunset Cruiser',
      values: { colorway: 'sunset_coral', accentColor: '', hullLength: 3.60, hasSunCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Harbor Lantern Boat',
      values: { colorway: 'coastal_azure', accentColor: '#FF9E2C', hullLength: 3.20, hasSunCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Coral Rowboat',
      values: { colorway: 'sunset_coral', accentColor: '#00E5FF', hullLength: 3.30, hasSunCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_beach_pier_post',
    'striped_beach_umbrella',
    'woven_fisherman_creel',
    'coastal_driftwood_campfire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeLoftSurface, makeFuselageCockpitSection, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastal_azure', 'sunset_coral', 'driftwood_sage'], 'coastal_azure');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 2.60, 3.60, 3.10);
  const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, hasSunCanopy, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    coastal_azure: {
      hull: '#2F6FD6', stripe: '#FFF6E5', wood: '#9C6B3F', darkWood: '#6E4726',
      canopyA: '#FFF6E5', canopyB: '#2F6FD6', buoy: '#E04B4B', brass: '#D4A24C',
      rope: '#D8BE8F', glow: '#FF9E2C'
    },
    sunset_coral: {
      hull: '#D95B4A', stripe: '#FFF4E0', wood: '#A47144', darkWood: '#6D4524',
      canopyA: '#FFF4E0', canopyB: '#E06D4A', buoy: '#2F6FD6', brass: '#DCAA52',
      rope: '#DEC597', glow: '#FFB347'
    },
    driftwood_sage: {
      hull: '#4C8B74', stripe: '#F4EDE0', wood: '#8F6A47', darkWood: '#5B4028',
      canopyA: '#F4EDE0', canopyB: '#3B7A62', buoy: '#D6493E', brass: '#C99B49',
      rope: '#CDB489', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coastal_azure;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hullL = hullLength * S;
  const halfL = hullL * 0.5;
  const beam = 1.38 * S;
  const halfW = beam * 0.5;
  const keelH = 0.055 * S;
  const keelY = 0.045 * S;
  const floorY = 0.145 * S;
  const gunwaleY = 0.54 * S;
  const wallT = 0.068 * S;
  const benchY = 0.39 * S;
  const lockerW = 0.56 * S;
  const lockerD = 0.38 * S;
  const lockerH = 0.16 * S;
  const lockerZ = halfL * 0.58;
  const lockerBaseY = gunwaleY + 0.072 * S;
  const lockerHingeY = lockerBaseY + lockerH;
  const lockerHingeZ = lockerZ - lockerD * 0.5;
  const canopyH = 1.12 * S;
  const canopyW = beam * 0.94;
  const canopyD = hullL * 0.44;
  const canopyZ = -0.18 * S;

  const L = strictLayout({
    S, hullL, halfL, beam, halfW, keelH, keelY, floorY, gunwaleY, wallT, benchY,
    lockerW, lockerD, lockerH, lockerZ, lockerBaseY, lockerHingeY, lockerHingeZ,
    canopyH, canopyW, canopyD, canopyZ
  });

  const matHull = makeMat('mat_boat_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.35, weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_boat_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.04
  });
  const matWood = makeMat('mat_boat_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_boat_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02
  });
  const matCanopyA = makeMat('mat_boat_canopy_a', 'cloth_accent', {
    color: pal.canopyA, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_boat_canopy_b', 'cloth_accent', {
    color: pal.canopyB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', {
    color: pal.buoy, roughness: 0.52, metalness: 0.03
  });
  const matRope = makeMat('mat_boat_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52,
    side: THREE.FrontSide, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_boat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastal_azure;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
    if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
    if (matByName.mat_boat_wood) matByName.mat_boat_wood.color.set(p.wood);
    if (matByName.mat_boat_dark_wood) matByName.mat_boat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_boat_canopy_a) matByName.mat_boat_canopy_a.color.set(p.canopyA);
    if (matByName.mat_boat_canopy_b) matByName.mat_boat_canopy_b.color.set(p.canopyB);
    if (matByName.mat_boat_buoy) matByName.mat_boat_buoy.color.set(p.buoy);
    if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
    if (matByName.mat_boat_rope) matByName.mat_boat_rope.color.set(p.rope);
    if (matByName.mat_boat_lantern_glow) {
      matByName.mat_boat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_boat_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_boat_lantern_glow, gHex, 1.65);
    }
  });

  const hullSpec = [
    { t: 0.00, hw: L.halfW * 0.72, topY: L.gunwaleY + 0.05 * S, bellyY: L.keelY + 0.06 * S, closed: true },
    { t: 0.06, hw: L.halfW * 0.75, topY: L.gunwaleY + 0.04 * S, bellyY: L.keelY + 0.045 * S, closed: true },
    { t: 0.13, hw: L.halfW * 0.84, topY: L.gunwaleY + 0.025 * S, bellyY: L.keelY + 0.015 * S, closed: false },
    { t: 0.36, hw: L.halfW, topY: L.gunwaleY, bellyY: L.keelY, closed: false },
    { t: 0.60, hw: L.halfW * 0.96, topY: L.gunwaleY + 0.02 * S, bellyY: L.keelY + 0.005 * S, closed: false },
    { t: 0.76, hw: L.halfW * 0.78, topY: L.gunwaleY + 0.072 * S, bellyY: L.keelY + 0.03 * S, closed: true },
    { t: 0.91, hw: L.halfW * 0.38, topY: L.gunwaleY + 0.13 * S, bellyY: L.keelY + 0.11 * S, closed: true },
    { t: 1.00, hw: 0.042 * S, topY: L.gunwaleY + 0.175 * S, bellyY: L.keelY + 0.20 * S, closed: true }
  ];

  const hullPath = hullSpec.map((st) => [0, 0, -L.halfL + st.t * L.hullL]);
  const hullStations = hullSpec.map((st) => ({
    t: st.t,
    profile: makeFuselageCockpitSection(
      st.hw, st.topY, st.closed ? st.topY : L.floorY, st.bellyY,
      Math.max(0.06 * S, st.hw - L.wallT),
      { chineY: st.bellyY + (st.topY - st.bellyY) * 0.34, sillWidth: L.wallT, bellyWidthRatio: 0.58, closed: st.closed, crownY: st.topY }
    ),
    scaleX: 1,
    scaleY: 1
  }));

  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 22, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('boat_hull_body', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const keelBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.keelH + 0.03 * S, L.hullL * 0.72, 0.016 * S, 2, 2.4));
  const keelBeam = markNamedPart(makeMesh('boat_keel_beam', keelBeamGeo, matDarkWood));
  keelBeam.position.set(0, (L.keelH + 0.03 * S) * 0.5, -L.halfL * 0.08);
  animGroup.add(keelBeam);
  keelBeamGeo.dispose();

  const stemPts = [
    [0, L.keelY + 0.01 * S, L.halfL * 0.56],
    [0, L.keelY + 0.09 * S, L.halfL * 0.84],
    [0, L.gunwaleY + 0.06 * S, L.halfL * 0.99],
    [0, L.gunwaleY + 0.22 * S, L.halfL + 0.025 * S]
  ];
  const stemPost = markNamedPart(makeMesh('boat_bow_stempost', makeTaperedTube(stemPts, [0.042 * S, 0.038 * S, 0.034 * S, 0.028 * S], 12, 8, { profile: 'rect' }), matDarkWood));
  animGroup.add(stemPost);

  const bowRing = makeMesh('boat_bow_mooring_ring', new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14), matBrass);
  bowRing.position.set(0, L.gunwaleY + 0.14 * S, L.halfL + 0.042 * S);
  animGroup.add(bowRing);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railPts = hullSpec.map((st) => [sgn * (st.hw - 0.008 * S), st.topY + 0.012 * S, -L.halfL + st.t * L.hullL]);
    const railGeo = makeTaperedTube(railPts, 0.036 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.75 });
    animGroup.add(markNamedPart(makeMesh(`boat_gunwale_rail_${tag}`, railGeo, matWood)));
    railGeo.dispose();

    const stripePts = hullSpec.slice(0, 7).map((st) => [sgn * (st.hw + 0.004 * S), st.topY - 0.11 * S, -L.halfL + st.t * L.hullL]);
    const stripeGeo = makeTaperedTube(stripePts, 0.022 * S, 18, 6, { profile: 'strap', normalHint: [sgn, 0, 0], aspect: 0.42 });
    animGroup.add(makeMesh(`boat_hull_stripe_${tag}`, stripeGeo, matStripe));
    stripeGeo.dispose();
  }

  const transomPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.62, 0.24 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const transomPlate = markNamedPart(makeMesh('boat_transom_plate', transomPlateGeo, matWood));
  transomPlate.position.set(0, L.gunwaleY - 0.12 * S, -L.halfL - 0.008 * S);
  animGroup.add(transomPlate);
  transomPlateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_boat_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3554';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C574';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUNNY BAY', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('COASTAL SKIFF · 07', w * 0.5, h * 0.76, w - 80);
  }, { width: 512, height: 192, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('boat_transom_nameplate', transomPlate, matNameplateDecal, [L.beam * 0.44, 0.15 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const duckboardGeo = makeRoundedBox(0.11 * S, 0.022 * S, L.hullL * 0.54, 0.006 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const slat = makeMesh(`boat_floor_slat_${i + 3}`, duckboardGeo, i % 2 === 0 ? matWood : matDarkWood);
    slat.position.set(i * 0.135 * S, L.floorY + 0.015 * S, -0.14 * S);
    slat.rotation.z = (rand() - 0.5) * 0.015;
    animGroup.add(slat);
  }
  duckboardGeo.dispose();

  const ribGeo = makeRoundedBox(0.036 * S, 0.28 * S, 0.044 * S, 0.008 * S, 1, 2.4);
  for (const [ri, rz] of [[-0.68 * S], [-0.22 * S], [0.24 * S]].map((v, idx) => [idx + 1, v[0]])) {
    for (const sgn of [-1, 1]) {
      const rib = makeMesh(`boat_rib_${ri}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matDarkWood);
      rib.position.set(sgn * (L.halfW - L.wallT - 0.025 * S), L.floorY + 0.16 * S, rz);
      rib.rotation.z = -sgn * 0.16;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const benchSpecs = [
    { name: 'boat_bench_stern', z: -L.halfL * 0.66, w: L.beam * 0.74, d: 0.30 * S },
    { name: 'boat_bench_mid', z: -0.06 * S, w: L.beam * 0.88, d: 0.28 * S },
    { name: 'boat_bench_fwd', z: L.halfL * 0.24, w: L.beam * 0.78, d: 0.26 * S }
  ];
  for (const b of benchSpecs) {
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(b.w, 0.044 * S, b.d, 0.012 * S, 2, 2.4));
    const bMesh = markNamedPart(makeMesh(b.name, bGeo, matWood));
    bMesh.position.set(0, L.benchY, b.z);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const lockerBaseGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.038 * S, L.lockerH * 0.72, 0.012 * S, { upAxis: '+y' });
  const lockerBase = markNamedPart(makeMesh('bow_locker_base', lockerBaseGeo, matWood));
  lockerBase.position.set(0, L.lockerBaseY + L.lockerH * 0.5 - 0.015 * S, L.lockerZ);
  animGroup.add(lockerBase);
  lockerBaseGeo.dispose();

  const floatGeo = makeLatheProfile([
    [0, -0.042 * S], [0.032 * S, -0.034 * S], [0.044 * S, 0], [0.032 * S, 0.034 * S], [0, 0.042 * S]
  ], 10);
  const glassFloat = makeMesh('locker_glass_float', floatGeo, matGlass, false);
  glassFloat.position.set(-0.11 * S, L.lockerBaseY + 0.055 * S, L.lockerZ + 0.02 * S);
  animGroup.add(glassFloat);
  floatGeo.dispose();

  const lureGem = makeMesh('locker_brass_lure', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matBrass);
  lureGem.position.set(0.09 * S, L.lockerBaseY + 0.052 * S, L.lockerZ - 0.02 * S);
  lureGem.rotation.set(0.4, 0.6, 0.2);
  animGroup.add(lureGem);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockerHingeY - 0.015 * S, L.lockerHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lockerW + 0.016 * S, L.lockerW + 0.020 * S, 0.048 * S, L.lockerD + 0.016 * S, L.lockerD + 0.020 * S, 0.042 * S, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('bow_locker_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0.024 * S, L.lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.042 * S, 0.044 * S, 0.056 * S, L.lockerD + 0.028 * S, L.lockerD + 0.030 * S, 0.048 * S, {
    hollow: true, wallThickness: 0.018 * S
  }));
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`bow_locker_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sgn * L.lockerW * 0.30, 0.024 * S, L.lockerD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const clasp = makeMesh('bow_locker_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.8)), matBrass);
  clasp.position.set(0, -0.006 * S, L.lockerD + 0.012 * S);
  lidOffset.add(clasp);

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.keelY + 0.25 * S, -L.halfL - 0.038 * S], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_rest_offset', { rot: [0, 0.14, 0] });

  for (const py of [L.keelY + 0.18 * S, L.keelY + 0.36 * S]) {
    makeStrutBetween(`rudder_pintle_${py > L.keelY + 0.25 * S ? 'top' : 'bot'}`, [0, py, -L.halfL + 0.02 * S], [0, py, -L.halfL - 0.042 * S], 0.015 * S, matBrass, { parent: animGroup });
  }

  const rudderBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.02 * S, 0.24 * S], [-0.08 * S, 0.22 * S], [-0.24 * S, -0.02 * S], [-0.20 * S, -0.19 * S], [0.02 * S, -0.16 * S]
  ], 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  const rudderBlade = markNamedPart(makeMesh('boat_rudder_blade', rudderBladeGeo, matDarkWood));
  rudderOffset.add(rudderBlade);
  rudderBladeGeo.dispose();

  const tillerPts = [[0, 0.24 * S, 0], [0, 0.28 * S, 0.22 * S], [0, 0.27 * S, 0.56 * S]];
  const tiller = markNamedPart(makeMesh('boat_tiller_handle', makeTaperedTube(tillerPts, [0.024 * S, 0.020 * S, 0.018 * S], 10, 8), matWood));
  rudderOffset.add(tiller);

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0], [0.026 * S, 0], [0.072 * S, 0.34 * S], [0.056 * S, 0.52 * S], [-0.056 * S, 0.52 * S], [-0.072 * S, 0.34 * S]
  ], 0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  bladeGeo.rotateX(Math.PI * 0.5);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const oarLockX = sgn * (L.halfW - 0.015 * S);
    const oarLockY = L.gunwaleY + 0.048 * S;
    const oarLockZ = 0.08 * S;

    const lockStem = makeMesh(`oarlock_stem_${side}`, makeLatheProfile([[0, 0], [0.020 * S, 0], [0.016 * S, 0.048 * S], [0, 0.048 * S]], 8), matBrass);
    lockStem.position.set(oarLockX, L.gunwaleY - 0.005 * S, oarLockZ);
    const lockHorn = makeMesh(`oarlock_horn_${side}`, new THREE.TorusGeometry(0.030 * S, 0.008 * S, 6, 12, Math.PI), matBrass);
    lockHorn.rotation.z = Math.PI;
    lockHorn.position.set(oarLockX, oarLockY + 0.016 * S, oarLockZ);
    animGroup.add(lockStem, lockHorn);

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${side}_pivot`, animGroup, [oarLockX, oarLockY + 0.012 * S, oarLockZ], {
      role: 'oar_row',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-35, 35], z: [-18, 18] }
    }));
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${side}_rest_offset`, {
      rot: [0.05, sgn * 0.16, -sgn * 0.08]
    });

    const shaftGeo = makeTaperedTube([[0, 0, 0.44 * S], [0, 0, -0.96 * S]], [0.018 * S, 0.022 * S], 10, 8);
    const shaft = markNamedPart(makeMesh(`boat_oar_shaft_${side}`, shaftGeo, matWood));
    const collar = makeMesh(`boat_oar_collar_${side}`, makeLatheProfile([[0, -0.05 * S], [0.027 * S, -0.05 * S], [0.027 * S, 0.05 * S], [0, 0.05 * S]], 10), matDarkWood);
    collar.rotation.x = Math.PI * 0.5;
    const blade = makeMesh(`boat_oar_blade_${side}`, bladeGeo, matStripe);
    blade.position.set(0, 0, -1.44 * S);
    oarOffset.add(shaft, collar, blade);
    shaftGeo.dispose();
  }
  bladeGeo.dispose();

  const rBuoy = 0.21 * S;
  const buoyGroup = markNamedPart(makeOffsetGroup(animGroup, 'boat_lifebuoy_group', {
    rot: [0, Math.PI * 0.5, 0.14],
    pos: [-(L.halfW + 0.052 * S), L.gunwaleY - 0.14 * S, -0.24 * S]
  }));
  const buoyRing = makeMesh('boat_lifebuoy_ring', new THREE.TorusGeometry(rBuoy, 0.058 * S, 10, 20), matBuoy);
  buoyGroup.add(buoyRing);
  const buoyBandGeo = new THREE.TorusGeometry(0.062 * S, 0.012 * S, 6, 12);
  for (let bi = 0; bi < 4; bi++) {
    const ang = bi * Math.PI * 0.5;
    const band = makeMesh(`boat_lifebuoy_band_${bi + 1}`, buoyBandGeo, matCanopyA);
    band.position.set(Math.cos(ang) * rBuoy, Math.sin(ang) * rBuoy, 0);
    band.rotation.set(0, Math.PI * 0.5, ang);
    buoyGroup.add(band);
  }
  buoyBandGeo.dispose();
  makeStrutBetween('boat_lifebuoy_hook', [-(L.halfW - 0.02 * S), L.gunwaleY - 0.01 * S, -0.24 * S], [-(L.halfW + 0.055 * S), L.gunwaleY + 0.02 * S, -0.24 * S], 0.012 * S, matBrass, { parent: animGroup });

  const ropeCoilX = -0.14 * S;
  const ropeCoilZ = L.halfL * 0.80;
  const ropeBaseY = L.gunwaleY + 0.115 * S;
  for (let ri = 0; ri < 3; ri++) {
    const rRope = (0.115 - ri * 0.022) * S;
    const coil = makeMesh(`bow_rope_coil_${ri + 1}`, new THREE.TorusGeometry(rRope, 0.016 * S, 8, 16), matRope);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(ropeCoilX, ropeBaseY + ri * 0.024 * S, ropeCoilZ);
    animGroup.add(coil);
  }

  const cleat = makeMesh('bow_brass_cleat', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.8)), matBrass);
  cleat.position.set(0.12 * S, L.gunwaleY + 0.132 * S, L.halfL * 0.82);
  animGroup.add(cleat);

  const lanternX = L.halfW * 0.56;
  const lanternZ = L.halfL * 0.72;
  const lanternBaseY = L.gunwaleY + 0.08 * S;
  const postPts = [
    [lanternX, lanternBaseY - 0.02 * S, lanternZ],
    [lanternX + 0.03 * S, lanternBaseY + 0.24 * S, lanternZ + 0.04 * S],
    [lanternX + 0.02 * S, lanternBaseY + 0.44 * S, lanternZ + 0.08 * S],
    [lanternX - 0.05 * S, lanternBaseY + 0.47 * S, lanternZ + 0.08 * S]
  ];
  animGroup.add(markNamedPart(makeMesh('bow_lantern_post', makeTaperedTube(postPts, 0.014 * S, 12, 8), matBrass)));

  const lX = lanternX - 0.05 * S;
  const lY = lanternBaseY + 0.34 * S;
  const lZ = lanternZ + 0.08 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0.095 * S], [0.028 * S, 0.085 * S], [0.068 * S, 0.055 * S], [0.054 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('bow_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lX, lY, lZ);
  const lanternBaseGeo = makeLatheProfile([
    [0, -0.075 * S], [0.056 * S, -0.072 * S], [0.062 * S, -0.048 * S], [0.046 * S, -0.045 * S], [0, -0.045 * S]
  ], 12);
  const lanternBase = makeMesh('bow_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lX, lY, lZ);
  const lanternGlassGeo = makeLatheProfile([
    [0, -0.046 * S], [0.044 * S, -0.046 * S], [0.052 * S, 0], [0.044 * S, 0.049 * S], [0, 0.049 * S]
  ], 12);
  const lanternGlass = makeMesh('bow_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lX, lY, lZ);
  const lanternCore = makeMesh('bow_lantern_flame_core', new THREE.SphereGeometry(0.026 * S, 10, 8), matLanternGlow, false);
  lanternCore.position.set(lX, lY, lZ);
  animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);
  lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose();

  const sternNavBase = makeMesh('stern_nav_base', makeLatheProfile([[0, 0], [0.030 * S, 0], [0.024 * S, 0.055 * S], [0, 0.055 * S]], 10), matBrass);
  sternNavBase.position.set(-L.halfW * 0.56, L.gunwaleY + 0.045 * S, -L.halfL + 0.08 * S);
  const sternNavBulb = makeMesh('stern_nav_bulb', new THREE.SphereGeometry(0.022 * S, 10, 8), matLanternGlow, false);
  sternNavBulb.position.set(-L.halfW * 0.56, L.gunwaleY + 0.108 * S, -L.halfL + 0.08 * S);
  animGroup.add(sternNavBase, sternNavBulb);

  const basketGeo = makeLatheProfile([
    [0, 0], [0.13 * S, 0.005 * S], [0.165 * S, 0.14 * S], [0.155 * S, 0.25 * S], [0.135 * S, 0.25 * S], [0.130 * S, 0.03 * S], [0, 0.03 * S]
  ], 14);
  const basket = markNamedPart(makeMesh('stern_wicker_basket', basketGeo, matRope));
  basket.position.set(-0.24 * S, L.floorY + 0.024 * S, -0.44 * S);
  animGroup.add(basket);
  basketGeo.dispose();

  const rodPts = [
    [L.halfW * 0.66, L.gunwaleY - 0.04 * S, -L.halfL * 0.72],
    [L.halfW * 0.74, L.gunwaleY + 0.34 * S, -L.halfL * 0.94],
    [L.halfW * 0.80, L.gunwaleY + 0.72 * S, -L.halfL * 1.12]
  ];
  const fishingRod = markNamedPart(makeMesh('stern_fishing_rod', makeTaperedTube(rodPts, [0.016 * S, 0.010 * S, 0.005 * S], 12, 8), matWood));
  const rodReel = makeMesh('stern_fishing_reel', makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 10), matBrass);
  rodReel.rotation.z = Math.PI * 0.5;
  rodReel.position.set(L.halfW * 0.71, L.gunwaleY + 0.14 * S, -L.halfL * 0.82);
  animGroup.add(fishingRod, rodReel);

  let canopyRoofMesh = null;
  if (hasSunCanopy) {
    const postHalfX = L.canopyW * 0.48;
    const postHalfZ = L.canopyD * 0.46;
    const topY = L.gunwaleY + L.canopyH;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pPts = [
          [sx * (L.halfW - 0.02 * S), L.gunwaleY - 0.01 * S, L.canopyZ + sz * postHalfZ],
          [sx * (postHalfX + 0.03 * S), L.gunwaleY + L.canopyH * 0.55, L.canopyZ + sz * postHalfZ],
          [sx * postHalfX, topY, L.canopyZ + sz * postHalfZ]
        ];
        animGroup.add(makeMesh(`canopy_stanchion_${pTag}`, makeTaperedTube(pPts, 0.018 * S, 10, 8), matBrass));
      }
      makeStrutBetween(`canopy_side_rail_${sx > 0 ? 'l' : 'r'}`, [sx * postHalfX, topY, L.canopyZ - postHalfZ], [sx * postHalfX, topY, L.canopyZ + postHalfZ], 0.015 * S, matBrass, { parent: animGroup });
    }
    for (const sz of [-1, 1]) {
      makeStrutBetween(`canopy_cross_bar_${sz > 0 ? 'f' : 'b'}`, [-postHalfX, topY, L.canopyZ + sz * postHalfZ], [postHalfX, topY, L.canopyZ + sz * postHalfZ], 0.015 * S, matBrass, { parent: animGroup });
    }

    const stripeCount = 5;
    const stripeD = (L.canopyD + 0.08 * S) / stripeCount;
    for (let si = 0; si < stripeCount; si++) {
      const sz = L.canopyZ - (L.canopyD + 0.08 * S) * 0.5 + (si + 0.5) * stripeD;
      const archGeo = makeVaultedChestBox(
        L.canopyW + 0.08 * S, L.canopyW + 0.06 * S, 0.028 * S, stripeD - 0.004 * S, stripeD - 0.004 * S, 0.14 * S,
        { hollow: true, wallThickness: 0.022 * S }
      );
      const panel = makeMesh(`canopy_awning_stripe_${si + 1}`, archGeo, si % 2 === 0 ? matCanopyA : matCanopyB);
      panel.position.set(0, topY + 0.008 * S, sz);
      animGroup.add(panel);
      if (si === 2) canopyRoofMesh = markNamedPart(panel);
      archGeo.dispose();
    }

    const valanceGeo = makeRoundedBox(0.022 * S, 0.11 * S, L.canopyD + 0.06 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const val = makeMesh(`canopy_valance_${sgn > 0 ? 'l' : 'r'}`, valanceGeo, matCanopyB);
      val.position.set(sgn * (L.canopyW * 0.5 + 0.032 * S), topY - 0.042 * S, L.canopyZ);
      animGroup.add(val);
    }
    valanceGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.lockerBaseY + 0.05 * S, L.lockerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.095 * S, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [0, L.benchY + 0.025 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });

  addAutoCollider(hullMesh, {
    name: 'col_boat_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyRoofMesh) {
    addAutoCollider(canopyRoofMesh, {
      name: 'col_boat_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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