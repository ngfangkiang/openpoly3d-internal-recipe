// Asset: expedition_kayak | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted touring kayak with recessed cockpit, articulated aft dry-hatch & stern rudder, paddle, bungee dry-bag & bow beacon.

export const meta = {
  id: 'expedition_kayak',
  name: 'Expedition Kayak',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'watercraft_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'boat', 'river', 'expedition', 'adventure'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside aft dry-storage hatch cavity for compact gear or emergency beacon',
    top_stack: 'Top center of aft hatch lid for stacking small packs or lanterns',
    seat_point: 'Center of cockpit seat cushion for a seated paddler',
    slot_1: 'Foredeck cargo pad under bungee deck rigging'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_mango',
      options: ['sunset_mango', 'alpine_teal', 'expedition_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.7,
      max: 3.7,
      step: 0.1
    },
    gearLoadout: {
      type: 'select',
      group: 'structure',
      default: 'full',
      options: ['full', 'paddle_only', 'minimal']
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
      label: 'Sunset Mango Expedition',
      values: { colorway: 'sunset_mango', accentColor: '', hullLength: 3.2, gearLoadout: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alpine Solo',
      values: { colorway: 'alpine_teal', accentColor: '', hullLength: 2.7, gearLoadout: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Touring Cruiser',
      values: { colorway: 'expedition_olive', accentColor: '', hullLength: 3.7, gearLoadout: 'full', openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night River Crossing',
      values: { colorway: 'alpine_teal', accentColor: '#00E5FF', hullLength: 3.3, gearLoadout: 'full', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Day Paddler',
      values: { colorway: 'expedition_olive', accentColor: '#FF9E2C', hullLength: 3.0, gearLoadout: 'paddle_only', openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_waterproof_drybag',
    'wooden_river_dock_pier',
    'camp_brass_lantern',
    'portable_camping_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFuselageCockpitSection, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_mango', 'alpine_teal', 'expedition_olive'], 'sunset_mango');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 2.7, 3.7, 3.2);
  const gearLoadout = pick(options.gearLoadout, ['full', 'paddle_only', 'minimal'], 'full');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, gearLoadout, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunset_mango: {
      hull: '#E87A24',
      trim: '#2F3640',
      bag: '#2D7D9A',
      wood: '#9C6B3F',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      blade: '#FFF6E5',
      glow: '#FF9E2C'
    },
    alpine_teal: {
      hull: '#258796',
      trim: '#2A313B',
      bag: '#D9534F',
      wood: '#8E623A',
      metal: '#C2CDD8',
      brass: '#D8AA52',
      blade: '#F4C95D',
      glow: '#00E5FF'
    },
    expedition_olive: {
      hull: '#4B6B47',
      trim: '#322E2B',
      bag: '#D48A29',
      wood: '#7A5130',
      metal: '#9FAAB5',
      brass: '#C99742',
      blade: '#E8DFCA',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_mango;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const fullL = hullLength * S;
  const halfL = fullL * 0.5;
  const halfW = 0.39 * S;
  const cockpitLen = 0.96 * S;
  const cockpitCenterZ = -0.06 * S;
  const cockpitRearZ = cockpitCenterZ - cockpitLen * 0.5;
  const cockpitFrontZ = cockpitCenterZ + cockpitLen * 0.5;
  const cockpitHalfW = 0.255 * S;
  const deckY = 0.295 * S;
  const floorY = 0.052 * S;
  const hatchZ = cockpitRearZ - Math.max(0.36 * S, (halfL + cockpitRearZ) * 0.44);
  const hatchW = 0.30 * S;
  const hatchD = 0.34 * S;
  const hatchH = 0.085 * S;
  const hatchDeckY = 0.328 * S;
  const foreCargoZ = cockpitFrontZ + Math.max(0.42 * S, (halfL - cockpitFrontZ) * 0.42);
  const beaconZ = cockpitFrontZ + Math.max(0.76 * S, (halfL - cockpitFrontZ) * 0.76);
  const compassZ = cockpitFrontZ + 0.17 * S;
  const hasPaddle = gearLoadout === 'full' || gearLoadout === 'paddle_only';
  const hasCargo = gearLoadout === 'full';

  const L = strictLayout({
    S, fullL, halfL, halfW, cockpitLen, cockpitCenterZ, cockpitRearZ, cockpitFrontZ,
    cockpitHalfW, deckY, floorY, hatchZ, hatchW, hatchD, hatchH, hatchDeckY,
    foreCargoZ, beaconZ, compassZ
  });

  const matHull = makeMat('mat_kayak_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kayak_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBag = makeMat('mat_kayak_bag', 'cloth_accent', {
    color: pal.bag,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_kayak_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matMetal = makeMat('mat_kayak_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_kayak_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBlade = makeMat('mat_kayak_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.46,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_kayak_glass', 'glass_clear', {
    color: '#D4F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_kayak_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_mango;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kayak_hull) matByName.mat_kayak_hull.color.set(p.hull);
    if (matByName.mat_kayak_trim) matByName.mat_kayak_trim.color.set(p.trim);
    if (matByName.mat_kayak_bag) matByName.mat_kayak_bag.color.set(p.bag);
    if (matByName.mat_kayak_wood) matByName.mat_kayak_wood.color.set(p.wood);
    if (matByName.mat_kayak_metal) matByName.mat_kayak_metal.color.set(p.metal);
    if (matByName.mat_kayak_brass) matByName.mat_kayak_brass.color.set(p.brass);
    if (matByName.mat_kayak_blade) matByName.mat_kayak_blade.color.set(p.blade);
    if (matByName.mat_kayak_glow) {
      matByName.mat_kayak_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kayak_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_kayak_glow, gHex, 1.55);
    }
  });

  // 1. Multi-station lofted hull with recessed open cockpit
  const toT = (zVal) => clamp((zVal + L.halfL) / L.fullL, 0.0, 1.0, 0.5);
  const tRear = toT(L.cockpitRearZ);
  const tFront = toT(L.cockpitFrontZ);
  const tAftDeck = Math.max(0.14, Math.min(0.23, tRear - 0.07));
  const tForeDeck = Math.min(0.86, Math.max(0.77, tFront + 0.07));

  const sSternTip = makeFuselageCockpitSection(0.032 * S, 0.25 * S, 0.25 * S, 0.13 * S, 0.015 * S, { closed: true, crownY: 0.275 * S, chineY: 0.18 * S, bellyWidthRatio: 0.35 });
  const sSternTaper = makeFuselageCockpitSection(0.175 * S, 0.275 * S, 0.275 * S, 0.042 * S, 0.08 * S, { closed: true, crownY: 0.318 * S, chineY: 0.125 * S, bellyWidthRatio: 0.38 });
  const sAftDeck = makeFuselageCockpitSection(0.305 * S, 0.285 * S, 0.285 * S, 0.010 * S, 0.16 * S, { closed: true, crownY: 0.338 * S, chineY: 0.115 * S, bellyWidthRatio: 0.44 });
  const sBulkRear = makeFuselageCockpitSection(0.365 * S, L.deckY, L.deckY, 0.004 * S, L.cockpitHalfW * 0.90, { closed: true, crownY: 0.345 * S, chineY: 0.115 * S, bellyWidthRatio: 0.48 });
  const sCockpitRear = makeFuselageCockpitSection(0.375 * S, L.deckY, L.floorY, 0.0, L.cockpitHalfW * 0.88, { chineY: 0.115 * S, sillWidth: 0.065 * S, bellyWidthRatio: 0.52 });
  const sMid = makeFuselageCockpitSection(L.halfW, L.deckY + 0.006 * S, L.floorY, 0.0, L.cockpitHalfW, { chineY: 0.115 * S, sillWidth: 0.068 * S, bellyWidthRatio: 0.55 });
  const sCockpitFront = makeFuselageCockpitSection(0.365 * S, L.deckY + 0.008 * S, L.floorY, 0.004 * S, L.cockpitHalfW * 0.84, { chineY: 0.120 * S, sillWidth: 0.065 * S, bellyWidthRatio: 0.50 });
  const sBulkFront = makeFuselageCockpitSection(0.355 * S, L.deckY + 0.008 * S, L.deckY + 0.008 * S, 0.006 * S, L.cockpitHalfW * 0.84, { closed: true, crownY: 0.355 * S, chineY: 0.120 * S, bellyWidthRatio: 0.46 });
  const sForeDeck = makeFuselageCockpitSection(0.280 * S, 0.295 * S, 0.295 * S, 0.016 * S, 0.14 * S, { closed: true, crownY: 0.345 * S, chineY: 0.125 * S, bellyWidthRatio: 0.42 });
  const sBowTaper = makeFuselageCockpitSection(0.155 * S, 0.285 * S, 0.285 * S, 0.052 * S, 0.07 * S, { closed: true, crownY: 0.325 * S, chineY: 0.145 * S, bellyWidthRatio: 0.36 });
  const sBowTip = makeFuselageCockpitSection(0.030 * S, 0.275 * S, 0.275 * S, 0.155 * S, 0.015 * S, { closed: true, crownY: 0.298 * S, chineY: 0.205 * S, bellyWidthRatio: 0.32 });

  const hullGeo = makeLoftSurface(
    [[0, 0, -L.halfL], [0, 0, 0], [0, 0, L.halfL]],
    [
      { t: 0.0, profile: sSternTip, scaleX: 1, scaleY: 1 },
      { t: 0.08, profile: sSternTaper, scaleX: 1, scaleY: 1 },
      { t: tAftDeck, profile: sAftDeck, scaleX: 1, scaleY: 1 },
      { t: tRear - 0.022, profile: sBulkRear, scaleX: 1, scaleY: 1 },
      { t: tRear, profile: sCockpitRear, scaleX: 1, scaleY: 1 },
      { t: 0.50, profile: sMid, scaleX: 1, scaleY: 1 },
      { t: tFront, profile: sCockpitFront, scaleX: 1, scaleY: 1 },
      { t: tFront + 0.022, profile: sBulkFront, scaleX: 1, scaleY: 1 },
      { t: tForeDeck, profile: sForeDeck, scaleX: 1, scaleY: 1 },
      { t: 0.92, profile: sBowTaper, scaleX: 1, scaleY: 1 },
      { t: 1.0, profile: sBowTip, scaleX: 1, scaleY: 1 }
    ],
    { tubularSeg: 36, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const hullMesh = markNamedPart(makeMesh('kayak_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Keel skid strip along underside centerline
  const keelPts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const zPos = -L.halfL * 0.78 + u * (L.fullL * 0.78);
    const rocker = Math.pow(Math.abs(u - 0.5) * 2, 2.4) * 0.036 * S;
    keelPts.push([0, 0.008 * S + rocker, zPos]);
  }
  const keelGeo = makeTaperedTube(keelPts, 0.018 * S, 16, 8, { profile: 'd_trim', aspect: 0.7, normalHint: [0, -1, 0] });
  const keelStrip = markNamedPart(makeMesh('kayak_keel_strip', keelGeo, matTrim));
  animGroup.add(keelStrip);
  keelGeo.dispose();

  // Bow & stern protective rubber end caps + carry toggle handles
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.165 * S, 0.115 * S, 0.028 * S, 2, 2.5));
  const bowCap = markNamedPart(makeMesh('kayak_bow_cap', endCapGeo, matTrim));
  bowCap.position.set(0, 0.228 * S, L.halfL - 0.018 * S);
  bowCap.rotation.x = -0.18;
  animGroup.add(bowCap);

  const sternCap = markNamedPart(makeMesh('kayak_stern_cap', endCapGeo, matTrim));
  sternCap.position.set(0, 0.205 * S, -L.halfL + 0.018 * S);
  sternCap.rotation.x = 0.16;
  animGroup.add(sternCap);
  endCapGeo.dispose();

  const handleGripGeo = makeLatheProfile(
    [[0, -0.052 * S], [0.013 * S, -0.048 * S], [0.017 * S, 0], [0.013 * S, 0.048 * S], [0, 0.052 * S]],
    10
  );
  for (const [tag, zAnchor, zOut, yAnchor] of [
    ['bow', L.halfL - 0.13 * S, L.halfL + 0.035 * S, 0.305 * S],
    ['stern', -L.halfL + 0.13 * S, -L.halfL - 0.035 * S, 0.285 * S]
  ]) {
    const cord = makeStrutBetween(`kayak_cord_${tag}`, [0, yAnchor - 0.012 * S, zAnchor], [0, yAnchor - 0.022 * S, zOut], 0.007 * S, matTrim, { embed: 0.015 * S });
    animGroup.add(cord);
    const toggle = makeMesh(`kayak_handle_${tag}`, handleGripGeo, matWood);
    toggle.rotation.z = Math.PI * 0.5;
    toggle.position.set(0, yAnchor - 0.024 * S, zOut);
    animGroup.add(toggle);
  }
  handleGripGeo.dispose();

  // 2. Sculpted Cockpit Coaming Rim, Seat, Backrest & Foot Braces
  const coamingPts = [];
  const coamingSteps = 24;
  for (let i = 0; i < coamingSteps; i++) {
    const ang = (i / coamingSteps) * Math.PI * 2;
    const cx = Math.cos(ang) * (L.cockpitHalfW + 0.018 * S);
    const cz = L.cockpitCenterZ + Math.sin(ang) * (L.cockpitLen * 0.5 + 0.025 * S);
    const cy = L.deckY + 0.022 * S + Math.max(0, Math.sin(ang)) * 0.018 * S;
    coamingPts.push([cx, cy, cz]);
  }
  const coamingGeo = makeTaperedTube(coamingPts, 0.024 * S, 28, 10, { closed: true, profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0] });
  const coamingRim = markNamedPart(makeMesh('kayak_cockpit_coaming', coamingGeo, matTrim));
  animGroup.add(coamingRim);
  coamingGeo.dispose();

  // Padded seat cushion & ergonomic backrest inside open cockpit
  const seatBaseGeo = makeRoundedBox(0.36 * S, 0.055 * S, 0.34 * S, 0.018 * S, 2, 2.3);
  const seatBase = markNamedPart(makeMesh('kayak_seat_cushion', seatBaseGeo, matTrim));
  seatBase.position.set(0, L.floorY + 0.022 * S, L.cockpitCenterZ - 0.12 * S);
  animGroup.add(seatBase);
  seatBaseGeo.dispose();

  const backrestGeo = makeCurvedPatch(0.34 * S, 0.22 * S, 0.036 * S, 1.65, 0.15, { segX: 10, segY: 6, oval: 0.35 });
  const backrest = markNamedPart(makeMesh('kayak_seat_backrest', backrestGeo, matBag));
  backrest.position.set(0, L.floorY + 0.155 * S, L.cockpitRearZ + 0.15 * S);
  backrest.rotation.x = -0.18;
  animGroup.add(backrest);
  backrestGeo.dispose();

  const footBraceGeo = makeRoundedBox(0.038 * S, 0.075 * S, 0.095 * S, 0.010 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeStrutBetween(
      `kayak_backrest_strap_${tag}`,
      [sx * 0.145 * S, L.floorY + 0.15 * S, L.cockpitRearZ + 0.17 * S],
      [sx * (L.cockpitHalfW + 0.005 * S), L.deckY - 0.025 * S, L.cockpitCenterZ - 0.06 * S],
      0.008 * S, matTrim, { embed: 0.015 * S }
    );
    animGroup.add(strap);

    const footPedal = makeMesh(`kayak_foot_brace_${tag}`, footBraceGeo, matMetal);
    footPedal.position.set(sx * (L.cockpitHalfW - 0.032 * S), L.floorY + 0.095 * S, L.cockpitFrontZ - 0.14 * S);
    animGroup.add(footPedal);
  }
  footBraceGeo.dispose();

  // 3. Recessed Aft Dry-Storage Hatch + Articulated lid_pivot (hinge_mechanism baseline)
  const hatchWellGeo = makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.036 * S, L.hatchH * 0.72, 0.012 * S, { upAxis: '+y' });
  const hatchWell = markNamedPart(makeMesh('kayak_aft_hatch_well', hatchWellGeo, matTrim));
  hatchWell.position.set(0, L.hatchDeckY - L.hatchH * 0.35, L.hatchZ);
  animGroup.add(hatchWell);
  hatchWellGeo.dispose();

  // Emergency safety beacon nestled inside the aft dry-storage bay
  const innerBeaconGeo = makeLatheProfile(
    [[0, 0], [0.034 * S, 0], [0.038 * S, 0.025 * S], [0.028 * S, 0.052 * S], [0, 0.056 * S]],
    10
  );
  const innerBeacon = makeMesh('kayak_hatch_beacon', innerBeaconGeo, matGlow, false);
  innerBeacon.position.set(0.04 * S, L.hatchDeckY - L.hatchH * 0.56, L.hatchZ + 0.02 * S);
  animGroup.add(innerBeacon);
  innerBeaconGeo.dispose();

  const hatchHingeY = L.hatchDeckY + L.hatchH * 0.16;
  const hatchHingeZ = L.hatchZ - L.hatchD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hatchHingeY, hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hatchLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.018 * S, 0.032 * S, L.hatchD + 0.018 * S, 0.014 * S, 2, 2.3, 0.92));
  const hatchLid = markNamedPart(makeMesh('kayak_aft_hatch_lid', hatchLidGeo, matTrim));
  hatchLid.position.set(0, 0.012 * S, L.hatchD * 0.5);
  lidOffset.add(hatchLid);
  hatchLidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const hatchLatch = markNamedPart(makeMesh('kayak_hatch_latch', latchGeo, matBrass));
  hatchLatch.position.set(0, 0.016 * S, L.hatchD + 0.012 * S);
  lidOffset.add(hatchLatch);
  latchGeo.dispose();

  // 4. Articulated Stern Rudder (Autonomous Extension)
  const rudderBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  const rudderBracket = markNamedPart(makeMesh('kayak_rudder_bracket', rudderBracketGeo, matMetal));
  rudderBracket.position.set(0, 0.215 * S, -L.halfL - 0.025 * S);
  animGroup.add(rudderBracket);
  rudderBracketGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, 0.205 * S, -L.halfL - 0.062 * S], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const rudderYokeGeo = makeRoundedBox(0.115 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.8);
  const rudderYoke = makeMesh('kayak_rudder_yoke', rudderYokeGeo, matBrass);
  rudderYoke.position.set(0, 0.048 * S, 0);
  rudderPivot.add(rudderYoke);
  rudderYokeGeo.dispose();

  const rudderBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.02 * S, 0.03 * S], [-0.055 * S, 0.02 * S], [-0.095 * S, -0.155 * S], [-0.035 * S, -0.185 * S], [0.025 * S, -0.135 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rudderBlade = markNamedPart(makeMesh('kayak_rudder_blade', rudderBladeGeo, matTrim));
  rudderBlade.position.set(0, -0.01 * S, 0);
  rudderPivot.add(rudderBlade);
  rudderBladeGeo.dispose();

  // 5. Foredeck Compass Housing & Circular Dial Decal
  const rCompass = 0.048 * S;
  const compassHousingGeo = makeLatheProfile(
    [[0, 0], [rCompass, 0], [rCompass * 0.96, 0.028 * S], [rCompass * 0.78, 0.034 * S], [0, 0.034 * S]],
    14
  );
  const compassMesh = markNamedPart(makeMesh('kayak_deck_compass', compassHousingGeo, matBrass));
  compassMesh.position.set(0, 0.332 * S, L.compassZ);
  animGroup.add(compassMesh);
  compassHousingGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_kayak_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#18222C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8534A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.72);
    ctx2d.lineTo(cx + rad * 0.16, cy);
    ctx2d.lineTo(cx - rad * 0.16, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + rad * 0.65);
    ctx2d.lineTo(cx + rad * 0.14, cy);
    ctx2d.lineTo(cx - rad * 0.14, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 128,
    height: 128,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.15,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  mountSurfaceDecal('kayak_compass_face', compassMesh, matCompassDecal, [rCompass * 1.48, rCompass * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Foredeck Pad-Eyes & Criss-Cross Bungee Deck Rigging
  const padEyeGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.8);
  const foreEyeCoords = [
    [-0.195 * S, 0.305 * S, L.foreCargoZ - 0.19 * S],
    [0.195 * S, 0.305 * S, L.foreCargoZ - 0.19 * S],
    [-0.155 * S, 0.300 * S, L.foreCargoZ + 0.21 * S],
    [0.155 * S, 0.300 * S, L.foreCargoZ + 0.21 * S]
  ];
  for (let i = 0; i < foreEyeCoords.length; i++) {
    const eye = makeMesh(`kayak_deck_eye_${i + 1}`, padEyeGeo, matTrim);
    eye.position.set(foreEyeCoords[i][0], foreEyeCoords[i][1], foreEyeCoords[i][2]);
    animGroup.add(eye);
  }
  padEyeGeo.dispose();

  const rBungee = 0.006 * S;
  const bungeeApexY = hasCargo ? 0.515 * S : 0.348 * S;
  const bungeeA = makeTaperedTube([foreEyeCoords[0], [0, bungeeApexY, L.foreCargoZ], foreEyeCoords[3]], rBungee, 12, 6);
  const bungeeB = makeTaperedTube([foreEyeCoords[1], [0, bungeeApexY + 0.008 * S, L.foreCargoZ], foreEyeCoords[2]], rBungee, 12, 6);
  animGroup.add(makeMesh('kayak_bungee_a', bungeeA, matTrim));
  animGroup.add(makeMesh('kayak_bungee_b', bungeeB, matTrim));
  bungeeA.dispose();
  bungeeB.dispose();

  // 7. Structure Knob: Full Expedition Cargo (Waterproof Dry Bag + Bow Beacon)
  if (hasCargo) {
    const bagBodyGeo = makeRoundedBox(0.28 * S, 0.175 * S, 0.36 * S, 0.055 * S, 2, 2.2);
    const dryBag = markNamedPart(makeMesh('kayak_fore_drybag', bagBodyGeo, matBag));
    dryBag.position.set(0, 0.415 * S, L.foreCargoZ);
    animGroup.add(dryBag);
    bagBodyGeo.dispose();

    const rollTopGeo = makeRoundedBox(0.26 * S, 0.045 * S, 0.068 * S, 0.016 * S, 2, 2.4);
    const bagRollTop = makeMesh('kayak_drybag_rolltop', rollTopGeo, matTrim);
    bagRollTop.position.set(0, 0.422 * S, L.foreCargoZ + 0.185 * S);
    animGroup.add(bagRollTop);
    rollTopGeo.dispose();

    const bagBuckleGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.8);
    const bagBuckle = makeMesh('kayak_drybag_buckle', bagBuckleGeo, matBrass);
    bagBuckle.position.set(0, 0.448 * S, L.foreCargoZ + 0.195 * S);
    animGroup.add(bagBuckle);
    bagBuckleGeo.dispose();

    // Bow Navigation Lantern / Waterproof Camp Beacon
    const beaconBaseGeo = makeLatheProfile(
      [[0, 0], [0.054 * S, 0], [0.050 * S, 0.028 * S], [0.042 * S, 0.036 * S], [0, 0.036 * S]],
      12
    );
    const beaconBase = markNamedPart(makeMesh('kayak_bow_lantern_base', beaconBaseGeo, matBrass));
    beaconBase.position.set(0, 0.312 * S, L.beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const beaconBulb = makeMesh('kayak_bow_lantern_core', bulbGeo, matGlow, false);
    beaconBulb.position.set(0, 0.376 * S, L.beaconZ);
    animGroup.add(beaconBulb);
    bulbGeo.dispose();

    const domeGeo = makeLatheProfile(
      [[0, 0], [0.042 * S, 0], [0.044 * S, 0.048 * S], [0.034 * S, 0.072 * S], [0, 0.078 * S]],
      12
    );
    const beaconGlass = makeMesh('kayak_bow_lantern_glass', domeGeo, matGlass, false);
    beaconGlass.position.set(0, 0.344 * S, L.beaconZ);
    animGroup.add(beaconGlass);
    domeGeo.dispose();

    const capGeo = makeLatheProfile(
      [[0, 0], [0.048 * S, 0], [0.042 * S, 0.022 * S], [0, 0.028 * S]],
      12
    );
    const beaconCap = makeMesh('kayak_bow_lantern_cap', capGeo, matBrass);
    beaconCap.position.set(0, 0.418 * S, L.beaconZ);
    animGroup.add(beaconCap);
    capGeo.dispose();

    for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
      const gx = Math.cos(ang) * 0.044 * S;
      const gz = Math.sin(ang) * 0.044 * S;
      const bar = makeStrutBetween(
        `kayak_lantern_bar_${Math.round((ang * 180) / Math.PI)}`,
        [gx, 0.340 * S, L.beaconZ + gz],
        [gx * 0.92, 0.425 * S, L.beaconZ + gz * 0.92],
        0.005 * S, matBrass, { embed: 0.01 * S }
      );
      animGroup.add(bar);
    }
  }

  // 8. Structure Knob: Double-Bladed Paddle Parked on Right Gunwale (Hero Asymmetry)
  if (hasPaddle) {
    const padX = -L.halfW + 0.025 * S;
    const padY = L.deckY + 0.055 * S;
    const padHalfL = 0.88 * S;
    const rShaft = 0.016 * S;

    const clipGeo = makeRoundedBox(0.046 * S, 0.048 * S, 0.052 * S, 0.012 * S, 1, 2.6);
    for (const [cTag, cz] of [['front', 0.24 * S], ['rear', -0.34 * S]]) {
      const clip = makeMesh(`kayak_paddle_clip_${cTag}`, clipGeo, matTrim);
      clip.position.set(padX + 0.015 * S, padY - 0.026 * S, cz);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const shaftGeo = makeTaperedTube([[padX, padY, -padHalfL], [padX, padY, padHalfL]], rShaft, 12, 10);
    const paddleShaft = markNamedPart(makeMesh('kayak_paddle_shaft', shaftGeo, matMetal));
    animGroup.add(paddleShaft);
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile(
      [[0, -0.045 * S], [0.024 * S, -0.045 * S], [0.024 * S, 0.045 * S], [0, 0.045 * S]],
      10
    );
    const ferrule = makeMesh('kayak_paddle_ferrule', collarGeo, matBrass);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.set(padX, padY, -0.05 * S);
    animGroup.add(ferrule);
    collarGeo.dispose();

    const dripGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [0.052 * S, 0.09 * S],
        [0.072 * S, 0.26 * S],
        [0.054 * S, 0.40 * S],
        [0, 0.44 * S],
        [-0.048 * S, 0.38 * S],
        [-0.062 * S, 0.22 * S],
        [-0.036 * S, 0.08 * S]
      ],
      0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));

    for (const [bTag, zDir, rollAng] of [['bow', 1, 0.25], ['stern', -1, -0.35]]) {
      const drip = makeMesh(`kayak_paddle_drip_${bTag}`, dripGeo, matTrim);
      drip.position.set(padX, padY, zDir * (padHalfL - 0.16 * S));
      animGroup.add(drip);

      const blade = markNamedPart(makeMesh(`kayak_paddle_blade_${bTag}`, bladeGeo, matBlade));
      blade.position.set(padX, padY, zDir * (padHalfL - 0.02 * S));
      blade.rotation.y = zDir > 0 ? 0 : Math.PI;
      blade.rotation.z = rollAng;
      animGroup.add(blade);
    }
    dripGeo.dispose();
    bladeGeo.dispose();
  }

  // 9. 512px Hull Side Expedition Livery Decals
  const matHullDecal = makeCanvasDecal('mat_kayak_livery_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(16, h * 0.22, w - 32, h * 0.56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(24, h * 0.30, w - 48, 8);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(40, h * 0.68);
    ctx2d.lineTo(74, h * 0.36);
    ctx2d.lineTo(108, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXP-04', 132, h * 0.55, w - 160);
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.05 });

  mountSurfaceDecal('kayak_livery_l', hullMesh, matHullDecal, [0.58 * S, 0.11 * S], {
    face: '+x',
    offsetUV: [0.55 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('kayak_livery_r', hullMesh, matHullDecal, [0.58 * S, 0.11 * S], {
    face: '-x',
    offsetUV: [-0.55 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.hatchDeckY - L.hatchH * 0.45, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.032 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [0, L.floorY + 0.052 * S, L.cockpitCenterZ - 0.10 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('slot_1', animGroup, [0, hasCargo ? 0.505 * S : 0.355 * S, L.foreCargoZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_kayak_hull',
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