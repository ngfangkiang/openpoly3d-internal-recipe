// Asset: wood_canoe | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wood_canoe',
  name: 'Wood Canoe',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'sittable', 'camp_prop', 'watercraft', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'canoe', 'boat', 'wood', 'river', 'cozy', 'watercraft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center bilge floorboard zone for camping packs, tackle boxes, or loot',
    seat_point_1: 'Primary paddler bench seat (stern or solo center)',
    seat_point_2: 'Forward bow paddler bench seat when two or more seats are fitted',
    slot_1: 'Bow deck mount for lantern, mooring line, or expedition pennant'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_strip',
      options: ['cedar_strip', 'birch_bark', 'midnight_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canoeLength: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    seatCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCampingGear: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Expedition Canoe',
      values: { colorway: 'cedar_strip', accentColor: '', canoeLength: 3.4, seatCount: 2, hasCampingGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Birch Skiff',
      values: { colorway: 'birch_bark', accentColor: '', canoeLength: 2.6, seatCount: 1, hasCampingGear: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Seat Voyager',
      values: { colorway: 'cedar_strip', accentColor: '', canoeLength: 4.2, seatCount: 3, hasCampingGear: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Lantern River Canoe',
      values: { colorway: 'midnight_pine', accentColor: '#FF9E2C', canoeLength: 3.6, seatCount: 2, hasCampingGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Birch Touring Canoe',
      values: { colorway: 'birch_bark', accentColor: '#2F6FD6', canoeLength: 3.2, seatCount: 2, hasCampingGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_canoe_paddle',
    'camping_lantern',
    'wooden_dock_pier',
    'cozy_camp_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeFuselageCockpitSection, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_strip', 'birch_bark', 'midnight_pine'], 'cedar_strip');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canoeLength = clamp(options.canoeLength, 2.6, 4.2, 3.4);
  const seatCount = clampInt(options.seatCount, 1, 3, 2);
  const hasCampingGear = options.hasCampingGear !== undefined ? Boolean(options.hasCampingGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canoeLength, seatCount, hasCampingGear, nightMode, scale: scaleVal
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
    cedar_strip: {
      hull: '#9C6238',
      darkWood: '#5E381E',
      ribWood: '#C68B59',
      stripe: '#E8D8BE',
      brass: '#D4A24C',
      iron: '#3A414A',
      cane: '#C8A36A',
      canvas: '#4A7354',
      leather: '#5A3A22',
      wicker: '#B58954',
      glow: '#FF9E2C'
    },
    birch_bark: {
      hull: '#D8C7A8',
      darkWood: '#6B482C',
      ribWood: '#B5885B',
      stripe: '#8C3B2B',
      brass: '#C99B49',
      iron: '#42474F',
      cane: '#C49E66',
      canvas: '#B84A39',
      leather: '#4E311D',
      wicker: '#A67C4E',
      glow: '#FFB347'
    },
    midnight_pine: {
      hull: '#2E4C42',
      darkWood: '#4A2F1D',
      ribWood: '#A87449',
      stripe: '#D9A74A',
      brass: '#D8A852',
      iron: '#2E343D',
      cane: '#B8935E',
      canvas: '#C2593F',
      leather: '#4B2E1B',
      wicker: '#9C7346',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_strip;
  const accentHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hullLen = canoeLength * S;
  const halfL = hullLen * 0.5;
  const maxHalfW = 0.45 * S;
  const hullWallT = 0.040 * S;
  const midBellyY = 0.028 * S;
  const midSheerY = 0.39 * S;
  const stemSheerY = 0.57 * S;
  const stemBellyY = 0.24 * S;
  const seatY = 0.285 * S;
  const rGunwale = 0.024 * S;
  const rKeel = 0.020 * S;
  const rRib = 0.012 * S;
  const rShaft = 0.015 * S;
  const rRoll = 0.095 * S;
  const rLantern = 0.056 * S;

  const L = strictLayout({
    S, hullLen, halfL, maxHalfW, hullWallT,
    midBellyY, midSheerY, stemSheerY, stemBellyY,
    seatY, rGunwale, rKeel, rRib, rShaft, rRoll, rLantern,
    seatCount, hasCampingGear: hasCampingGear ? 1 : 0
  });

  const evalHullAtZ = (z) => {
    const u = Math.min(1, Math.abs(z) / L.halfL);
    const beamFactor = Math.pow(Math.max(0, 1 - Math.pow(u, 2.35)), 0.62);
    const halfW = Math.max(0.024 * S, L.maxHalfW * beamFactor);
    const sheerY = L.midSheerY + (L.stemSheerY - L.midSheerY) * Math.pow(u, 2.4);
    const bellyY = L.midBellyY + (L.stemBellyY - L.midBellyY) * Math.pow(u, 3.2);
    const floorY = bellyY + 0.046 * S;
    const innerHalfW = Math.max(0.012 * S, halfW - L.hullWallT);
    const chineY = bellyY + (sheerY - bellyY) * 0.36;
    return { u, halfW, innerHalfW, sheerY, bellyY, floorY, chineY };
  };

  const matHull = makeMat('mat_canoe_hull', 'wood_natural', {
    color: pal.hull, roughness: 0.68, metalness: 0.03,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_canoe_trim_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03,
    microKind: 'wood'
  });
  const matRibWood = makeMat('mat_canoe_ribs', 'wood_natural', {
    color: pal.ribWood, roughness: 0.75, metalness: 0.02,
    microKind: 'wood'
  });
  const matStripe = makeMat('mat_canoe_stripe', 'secondary_trim', {
    color: accentHex, roughness: 0.52, metalness: 0.04
  });
  const matBrass = makeMat('mat_canoe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_canoe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCane = makeMat('mat_seat_cane', 'cloth_accent', {
    color: pal.cane, roughness: 0.82, metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matCanvas = makeMat('mat_camp_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_camp_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microKind: 'leather'
  });
  const matWicker = makeMat('mat_tackle_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.84, metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_strip;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canoe_hull) matByName.mat_canoe_hull.color.set(p.hull);
    if (matByName.mat_canoe_trim_wood) matByName.mat_canoe_trim_wood.color.set(p.darkWood);
    if (matByName.mat_canoe_ribs) matByName.mat_canoe_ribs.color.set(p.ribWood);
    if (matByName.mat_canoe_stripe) matByName.mat_canoe_stripe.color.set(sHex);
    if (matByName.mat_canoe_brass) matByName.mat_canoe_brass.color.set(p.brass);
    if (matByName.mat_canoe_iron) matByName.mat_canoe_iron.color.set(p.iron);
    if (matByName.mat_seat_cane) matByName.mat_seat_cane.color.set(p.cane);
    if (matByName.mat_camp_canvas) matByName.mat_camp_canvas.color.set(p.canvas);
    if (matByName.mat_camp_leather) matByName.mat_camp_leather.color.set(p.leather);
    if (matByName.mat_tackle_wicker) matByName.mat_tackle_wicker.color.set(p.wicker);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Lofted Wood Canoe Hull
  const stationFracs = [-1.0, -0.87, -0.79, -0.58, -0.30, 0.0, 0.30, 0.58, 0.79, 0.87, 1.0];
  const hullPath = [];
  const hullStations = [];
  for (let i = 0; i < stationFracs.length; i++) {
    const f = stationFracs[i];
    const z = f * L.halfL;
    const h = evalHullAtZ(z);
    const isClosed = Math.abs(f) >= 0.86;
    const t = (f + 1) * 0.5;
    hullPath.push([0, 0, z]);
    hullStations.push({
      t,
      profile: makeFuselageCockpitSection(
        h.halfW,
        h.sheerY,
        isClosed ? h.sheerY : h.floorY,
        h.bellyY,
        h.innerHalfW,
        {
          chineY: h.chineY,
          sillWidth: L.hullWallT,
          bellyWidthRatio: 0.44,
          closed: isClosed,
          crownY: h.sheerY + 0.012 * S
        }
      )
    });
  }
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 36,
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('canoe_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 2. Exterior Keel Strip & Brass Bow/Stern Stem Caps
  const keelPts = [];
  const keelRadii = [];
  for (let i = 0; i <= 16; i++) {
    const f = -1 + (2 * i) / 16;
    const z = f * L.halfL * 0.99;
    const h = evalHullAtZ(z);
    keelPts.push([0, h.bellyY - 0.004 * S, z]);
    keelRadii.push(L.rKeel * (0.72 + 0.28 * (1 - Math.abs(f))));
  }
  const keelGeo = makeTaperedTube(keelPts, keelRadii, 24, 8, {
    profile: 'd_trim',
    normalHint: [0, -1, 0],
    aspect: 0.85,
    capEnds: true
  });
  const keelMesh = markNamedPart(makeMesh('canoe_keel', keelGeo, matDarkWood));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  for (const [tag, sgn] of [['bow', 1], ['stern', -1]]) {
    const tipZ = sgn * L.halfL;
    const hTip = evalHullAtZ(tipZ * 0.985);
    const stemPts = [
      [0, hTip.bellyY + 0.01 * S, tipZ * 0.955],
      [0, (hTip.bellyY + hTip.sheerY) * 0.52, tipZ * 0.996],
      [0, hTip.sheerY + 0.016 * S, tipZ * 0.985]
    ];
    const stemGeo = bakeConvexEdgeHighlight(makeTaperedTube(stemPts, [0.024 * S, 0.028 * S, 0.022 * S], 10, 8, {
      profile: 'd_trim',
      normalHint: [0, 0, sgn],
      capEnds: true
    }));
    const stemMesh = markNamedPart(makeMesh(`canoe_${tag}_stem_cap`, stemGeo, matBrass));
    animGroup.add(stemMesh);
    stemGeo.dispose();
  }

  // 3. Port & Starboard Gunwales and Contrasting Rub-Strakes
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gunPts = [];
    const strakePts = [];
    for (let i = 0; i <= 18; i++) {
      const f = -1 + (2 * i) / 18;
      const z = f * L.halfL * 0.985;
      const h = evalHullAtZ(z);
      gunPts.push([sx * (h.halfW - 0.008 * S), h.sheerY + 0.010 * S, z]);
      strakePts.push([sx * (h.halfW + 0.004 * S), h.sheerY - 0.055 * S, z]);
    }
    const gunGeo = makeTaperedTube(gunPts, L.rGunwale, 28, 8, {
      profile: 'd_trim',
      normalHint: [0, 1, 0],
      aspect: 0.95,
      capEnds: true
    });
    const gunMesh = markNamedPart(makeMesh(`canoe_gunwale_${sideTag}`, gunGeo, matDarkWood));
    animGroup.add(gunMesh);
    gunGeo.dispose();

    const strakeGeo = makeTaperedTube(strakePts, 0.011 * S, 24, 6, {
      profile: 'strap',
      normalHint: [sx, 0, 0],
      aspect: 0.55,
      capEnds: true
    });
    const strakeMesh = makeMesh(`canoe_rub_strake_${sideTag}`, strakeGeo, matStripe);
    animGroup.add(strakeMesh);
    strakeGeo.dispose();
  }

  // 4. Interior Steam-Bent Cedar Ribs & Center Bilge Floorboards
  const ribCount = 7;
  for (let i = 0; i < ribCount; i++) {
    const f = -0.66 + (1.32 * i) / (ribCount - 1);
    const z = f * L.halfL;
    const h = evalHullAtZ(z);
    const rw = Math.max(0.08 * S, h.innerHalfW - 0.004 * S);
    const ribPts = [
      [-rw, h.sheerY - 0.032 * S, z],
      [-rw * 0.92, h.chineY + 0.015 * S, z],
      [-rw * 0.56, h.floorY + 0.008 * S, z],
      [0, h.floorY + 0.005 * S, z],
      [rw * 0.56, h.floorY + 0.008 * S, z],
      [rw * 0.92, h.chineY + 0.015 * S, z],
      [rw, h.sheerY - 0.032 * S, z]
    ];
    const ribGeo = makeTaperedTube(ribPts, L.rRib, 14, 6, {
      profile: 'strap',
      normalHint: [0, 0, 1],
      aspect: 1.35,
      capEnds: true
    });
    const ribMesh = makeMesh(`canoe_rib_${i + 1}`, ribGeo, matRibWood);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const boardLen = L.hullLen * 0.56;
  const boardH = 0.016 * S;
  const boardW = 0.072 * S;
  const boardGeo = makeRoundedBox(boardW, boardH, boardLen, 0.005 * S, 1, 2.4);
  for (const [bIdx, bx] of [[1, -0.092 * S], [2, 0], [3, 0.092 * S]]) {
    const board = makeMesh(`canoe_floor_slat_${bIdx}`, boardGeo, matRibWood);
    board.position.set(bx, L.midBellyY + 0.062 * S, 0);
    animGroup.add(board);
  }
  boardGeo.dispose();

  // 5. Structural Thwarts & Portage Yoke
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const thwartFracs = seatCount === 2 ? [-0.26, 0.0, 0.26] : [-0.30, 0.30];
  for (let i = 0; i < thwartFracs.length; i++) {
    const f = thwartFracs[i];
    const z = f * L.halfL;
    const h = evalHullAtZ(z);
    const spanW = h.halfW * 2 - 0.02 * S;
    const isYoke = Math.abs(f) < 0.01;
    const thwartGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      spanW,
      isYoke ? 0.028 * S : 0.022 * S,
      isYoke ? 0.088 * S : 0.056 * S,
      0.007 * S,
      1,
      2.5
    ));
    const thwart = markNamedPart(makeMesh(isYoke ? 'canoe_portage_yoke' : `canoe_thwart_${i + 1}`, thwartGeo, matDarkWood));
    thwart.position.set(0, h.sheerY - 0.014 * S, z);
    animGroup.add(thwart);
    thwartGeo.dispose();

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`canoe_thwart_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (h.halfW - 0.014 * S), h.sheerY + 0.022 * S, z);
      animGroup.add(bolt);
    }
  }

  // 6. Woven-Cane Bench Seats (1, 2, or 3 seats)
  const seatZFracs = seatCount === 1
    ? [0.0]
    : seatCount === 2
      ? [-0.50, 0.48]
      : [-0.54, 0.0, 0.52];
  const seatPositions = [];

  for (let i = 0; i < seatZFracs.length; i++) {
    const z = seatZFracs[i] * L.halfL;
    const h = evalHullAtZ(z);
    const seatW = Math.max(0.36 * S, h.innerHalfW * 1.94);
    const seatD = 0.25 * S;
    const seatThick = 0.026 * S;
    const seatYCur = Math.min(h.sheerY - 0.085 * S, L.seatY + 0.02 * Math.abs(seatZFracs[i]) * S);
    seatPositions.push([0, seatYCur + seatThick * 0.5 + 0.008 * S, z]);

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW, seatThick, seatD, 0.008 * S, 1, 2.5));
    const frameMesh = markNamedPart(makeMesh(`canoe_seat_frame_${i + 1}`, frameGeo, matDarkWood));
    frameMesh.position.set(0, seatYCur, z);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const caneGeo = makeRoundedBox(seatW - 0.075 * S, seatThick * 0.72, seatD - 0.065 * S, 0.006 * S, 1, 2.4);
    const caneMesh = makeMesh(`canoe_seat_cane_${i + 1}`, caneGeo, matCane);
    caneMesh.position.set(0, seatYCur + 0.007 * S, z);
    animGroup.add(caneMesh);
    caneGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const hx = sx * (seatW * 0.5 - 0.028 * S);
        const hz = z + sz * (seatD * 0.5 - 0.032 * S);
        makeStrutBetween(
          `canoe_seat_hanger_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [hx, seatYCur + 0.004 * S, hz],
          [sx * (h.halfW - 0.018 * S), h.sheerY - 0.004 * S, hz],
          0.009 * S,
          matBrass,
          { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // 7. Bow & Stern Brass Deck Cleats + Coiled Bow Rope
  const cleatShape = [
    [-0.048 * S, 0.012 * S], [0.048 * S, 0.012 * S],
    [0.036 * S, -0.006 * S], [0.018 * S, -0.006 * S],
    [0.018 * S, -0.026 * S], [-0.018 * S, -0.026 * S],
    [-0.018 * S, -0.006 * S], [-0.036 * S, -0.006 * S]
  ];
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatShape, 0.020 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const [tag, sgn] of [['bow', 1], ['stern', -1]]) {
    const cz = sgn * L.halfL * 0.90;
    const h = evalHullAtZ(cz);
    const cleat = markNamedPart(makeMesh(`canoe_${tag}_cleat`, cleatGeo, matBrass));
    cleat.position.set(0, h.sheerY + 0.026 * S, cz);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const ropeZ = L.halfL * 0.84;
  const hRope = evalHullAtZ(ropeZ);
  const ropePts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const ang = t * Math.PI * 5.2;
    const rad = (0.024 + t * 0.044) * S;
    ropePts.push([
      -0.025 * S + Math.cos(ang) * rad,
      hRope.sheerY + 0.016 * S + Math.sin(t * Math.PI) * 0.006 * S,
      ropeZ + Math.sin(ang) * rad * 0.85
    ]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.009 * S, 24, 6, { capEnds: true });
  const ropeMesh = markNamedPart(makeMesh('canoe_bow_rope_coil', ropeGeo, matCane));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 8. 512x128 Expedition Hull Emblem Decals (Port & Starboard)
  const matHullDecal = makeCanvasDecal('mat_canoe_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5E6CA';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.5);
    ctx2d.lineTo(106, h * 0.5);
    ctx2d.moveTo(w - 106, h * 0.5);
    ctx2d.lineTo(w - 28, h * 0.5);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w * 0.5 + 32, 54);
    ctx2d.lineTo(w * 0.5 - 32, 54);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIMBERLINE', w * 0.5, h * 0.74, w - 80);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });

  for (const [sideTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`canoe_hull_emblem_${sideTag}`, hullMesh, matHullDecal, [0.44 * S, 0.11 * S], {
      face,
      offsetUV: [0.22 * L.halfL * (face === '+x' ? -1 : 1), 0.035 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 9. Optional Camping Gear (Twin Wooden Paddles, Canvas Bedroll, Wicker Basket, Brass Bow Lantern)
  if (hasCampingGear) {
    const buildPaddle = (name, pos, rot) => {
      const pGrp = new THREE.Group();
      pGrp.name = name;
      const shaftLen = 1.24 * S;
      const shaftGeo = makeTaperedTube(
        [[0, 0, -shaftLen * 0.5], [0, 0, shaftLen * 0.42]],
        [L.rShaft * 0.92, L.rShaft],
        10, 8, { capEnds: true }
      );
      pGrp.add(makeMesh(`${name}_shaft`, shaftGeo, matRibWood));
      shaftGeo.dispose();

      const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.6));
      const grip = makeMesh(`${name}_grip`, gripGeo, matDarkWood);
      grip.position.set(0, 0, -shaftLen * 0.5);
      pGrp.add(grip);
      gripGeo.dispose();

      const bladePts = [
        [0, 0.0],
        [0.024 * S, 0.06 * S],
        [0.088 * S, 0.24 * S],
        [0.082 * S, 0.46 * S],
        [0.044 * S, 0.54 * S],
        [-0.044 * S, 0.54 * S],
        [-0.082 * S, 0.46 * S],
        [-0.088 * S, 0.24 * S],
        [-0.024 * S, 0.06 * S]
      ];
      const bladeGeo = makeBeveledExtrude(bladePts, 0.016 * S, 0.005 * S, {
        axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
      });
      const blade = makeMesh(`${name}_blade`, bladeGeo, matHull);
      blade.position.set(0, 0, shaftLen * 0.34);
      pGrp.add(blade);
      bladeGeo.dispose();

      const bandGeo = makeRoundedBox(0.165 * S, 0.021 * S, 0.038 * S, 0.004 * S, 1, 2.2);
      const band = makeMesh(`${name}_stripe`, bandGeo, matStripe);
      band.position.set(0, 0, shaftLen * 0.34 + 0.30 * S);
      pGrp.add(band);
      bandGeo.dispose();

      pGrp.position.set(pos[0], pos[1], pos[2]);
      pGrp.rotation.set(rot[0], rot[1], rot[2]);
      return markNamedPart(pGrp);
    };

    const hPaddle = evalHullAtZ(0.08 * L.halfL);
    animGroup.add(buildPaddle(
      'canoe_paddle_port',
      [0.24 * S, hPaddle.floorY + 0.055 * S, -0.06 * L.halfL],
      [0.06, -0.10 + (rand() - 0.5) * 0.04, 0.14]
    ));
    animGroup.add(buildPaddle(
      'canoe_paddle_starboard',
      [-0.31 * S, hPaddle.sheerY + 0.018 * S, 0.16 * L.halfL],
      [-0.07, 0.16 + (rand() - 0.5) * 0.04, -0.22]
    ));

    // Rolled Canvas Bedroll (off-center starboard bilge, away from center seat if seatCount === 3)
    const rollZ = seatCount === 2 ? -0.14 * L.halfL : -0.28 * L.halfL;
    const rollX = 0.09 * S;
    const rollY = L.midBellyY + 0.070 * S + L.rRoll;
    const rollLen = 0.42 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [L.rRoll * 0.94, -rollLen * 0.5],
      [L.rRoll, -rollLen * 0.35],
      [L.rRoll * 0.97, 0],
      [L.rRoll, rollLen * 0.35],
      [L.rRoll * 0.94, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], 14);
    const rollMesh = markNamedPart(makeMesh('camp_bedroll', rollGeo, matCanvas));
    rollMesh.rotation.set(0, 0.12 + (rand() - 0.5) * 0.05, Math.PI * 0.5);
    rollMesh.position.set(rollX, rollY, rollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const strapGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rRoll + 0.008 * S, -0.016 * S],
      [L.rRoll + 0.008 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 14);
    for (const [si, sOff] of [[1, -0.12 * S], [2, 0.12 * S]]) {
      const strap = makeMesh(`camp_bedroll_strap_${si}`, strapGeo, matLeather);
      strap.rotation.set(0, 0.12, Math.PI * 0.5);
      strap.position.set(rollX + sOff * Math.cos(0.12), rollY, rollZ - sOff * Math.sin(0.12));
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Wicker Tackle Basket (spaced cleanly forward of bedroll)
    const basketZ = seatCount === 2 ? 0.16 * L.halfL : 0.26 * L.halfL;
    const basketX = -0.07 * S;
    const basketW = 0.28 * S;
    const basketH = 0.19 * S;
    const basketD = 0.21 * S;
    const basketY = L.midBellyY + 0.070 * S + basketH * 0.5;
    const basketGeo = makeRoundedBox(basketW, basketH, basketD, 0.022 * S, 2, 2.4, 1.06);
    const basketMesh = markNamedPart(makeMesh('camp_tackle_basket', basketGeo, matWicker));
    basketMesh.position.set(basketX, basketY, basketZ);
    basketMesh.rotation.y = -0.14 + (rand() - 0.5) * 0.05;
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const lidGeo = makeRoundedBox(basketW * 1.05, 0.032 * S, basketD * 1.05, 0.012 * S, 1, 2.5);
    const lidMesh = makeMesh('camp_tackle_basket_lid', lidGeo, matDarkWood);
    lidMesh.position.set(basketX, basketY + basketH * 0.5 + 0.008 * S, basketZ);
    lidMesh.rotation.y = basketMesh.rotation.y;
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const clasp = makeMesh('camp_tackle_basket_clasp', claspGeo, matBrass);
    clasp.position.set(basketX, basketY + basketH * 0.34, basketZ + basketD * 0.5 + 0.008 * S);
    animGroup.add(clasp);
    claspGeo.dispose();

    // Asymmetric Bow Lantern on Curved Wrought-Iron Crook
    const crookZ = L.halfL * 0.88;
    const hCrook = evalHullAtZ(crookZ);
    const crookX = 0.055 * S;
    const crookPts = [
      [crookX, hCrook.sheerY - 0.01 * S, crookZ],
      [crookX, hCrook.sheerY + 0.22 * S, crookZ + 0.02 * S],
      [crookX, hCrook.sheerY + 0.31 * S, crookZ + 0.09 * S],
      [crookX, hCrook.sheerY + 0.27 * S, crookZ + 0.14 * S]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 6, { capEnds: true });
    const crookMesh = markNamedPart(makeMesh('bow_lantern_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const lanX = crookX;
    const lanY = hCrook.sheerY + 0.175 * S;
    const lanZ = crookZ + 0.14 * S;

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.02 * S],
      [L.rLantern * 1.12, -0.02 * S],
      [L.rLantern * 0.72, 0.025 * S],
      [L.rLantern * 0.36, 0.052 * S],
      [0, 0.058 * S]
    ], 12));
    const lanCap = markNamedPart(makeMesh('bow_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY + 0.068 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.026 * S],
      [L.rLantern * 1.06, -0.024 * S],
      [L.rLantern * 0.96, 0.014 * S],
      [0, 0.014 * S]
    ], 12));
    const lanBase = makeMesh('bow_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY - 0.056 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlobeGeo = makeLatheProfile([
      [0, -0.048 * S],
      [L.rLantern * 0.78, -0.046 * S],
      [L.rLantern * 0.96, 0],
      [L.rLantern * 0.76, 0.048 * S],
      [0, 0.050 * S]
    ], 12);
    const lanGlobe = makeMesh('bow_lantern_globe', lanGlobeGeo, matGlass, false);
    lanGlobe.position.set(lanX, lanY, lanZ);
    animGroup.add(lanGlobe);
    lanGlobeGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.018 * S, -0.012 * S],
      [0.020 * S, 0.006 * S],
      [0.010 * S, 0.026 * S],
      [0, 0.034 * S]
    ], 10);
    const lanFlame = markNamedPart(makeMesh('bow_lantern_flame', flameGeo, matFlame, false));
    lanFlame.position.set(lanX, lanY - 0.004 * S, lanZ);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    makeStrutBetween(
      'bow_lantern_bail',
      [lanX, lanY + 0.115 * S, lanZ],
      [crookX, hCrook.sheerY + 0.275 * S, crookZ + 0.14 * S],
      0.006 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }
  rivetGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.midBellyY + 0.072 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point_1', animGroup, seatPositions[0], [0, 0, 0], {
    accepts: ['character_driver', 'prop_small']
  });
  if (seatPositions.length >= 2) {
    addSocket('seat_point_2', animGroup, seatPositions[seatPositions.length - 1], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }
  const hBowSocket = evalHullAtZ(L.halfL * 0.88);
  addSocket('slot_1', animGroup, [0, hBowSocket.sheerY + 0.02 * S, L.halfL * 0.88], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_canoe_hull',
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