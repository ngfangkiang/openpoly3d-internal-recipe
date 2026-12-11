// Asset: wooden_fishing_rowboat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Cozy Artisan Wooden Rowboat

export const meta = {
  id: 'wooden_fishing_rowboat',
  name: 'Wooden Fishing Rowboat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seatable', 'customizable_colorway'],
  sceneTags: ['fishing', 'rowboat', 'boat', 'watercraft', 'cozy', 'wood', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Midship thwart bench seat for a seated character or rower',
    interior_socket: 'Inside bow storage locker under hinged hatch lid for tackle or pickups',
    slot_1: 'Stern bench surface for placing a tackle box, basket, or companion prop',
    top_stack: 'Top center of the bow locker hatch lid for small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'harbor_blue', 'sunlit_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boatLength: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.60,
      max: 3.90,
      step: 0.10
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Lake Rowboat',
      values: { colorway: 'cedar_classic', accentColor: '', boatLength: 3.20, hasFishingGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Dinghy',
      values: { colorway: 'sunlit_birch', accentColor: '', boatLength: 2.60, hasFishingGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Harbor Skiff',
      values: { colorway: 'harbor_blue', accentColor: '', boatLength: 3.80, hasFishingGear: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Night Angler',
      values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', boatLength: 3.30, hasFishingGear: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Birch Excursion',
      values: { colorway: 'sunlit_birch', accentColor: '#3B8C5A', boatLength: 3.50, hasFishingGear: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_fishing_dock',
    'bamboo_fishing_rod',
    'brass_harbor_lantern',
    'woven_fish_creel_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'harbor_blue', 'sunlit_birch'], 'cedar_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boatLength = clamp(options.boatLength, 2.60, 3.90, 3.20);
  const hasFishingGear = options.hasFishingGear !== undefined ? Boolean(options.hasFishingGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boatLength, hasFishingGear, openAmount, nightMode, scale: scaleVal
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
    cedar_classic: {
      hull: '#9C6B3F',
      trim: '#6E4726',
      deck: '#B58352',
      brass: '#D4A24C',
      iron: '#3E4652',
      cloth: '#C93B4B',
      rope: '#DFC597',
      lantern: '#FF9E2C',
      blade: '#C93B4B'
    },
    harbor_blue: {
      hull: '#3E6E9C',
      trim: '#F0E6D2',
      deck: '#A47548',
      brass: '#D9A84E',
      iron: '#363E4A',
      cloth: '#E07A3F',
      rope: '#E2CBA0',
      lantern: '#FFAE38',
      blade: '#F0E6D2'
    },
    sunlit_birch: {
      hull: '#C69C6D',
      trim: '#7D5432',
      deck: '#D6B489',
      brass: '#D4A24C',
      iron: '#454C56',
      cloth: '#3B8C5A',
      rope: '#E6D2AB',
      lantern: '#FF9E2C',
      blade: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;
  const lanternHex = resolveHex(accentColor, pal.lantern);
  const clothHex = resolveHex(accentColor, pal.cloth);

  const S = scaleVal;
  const len = boatLength * S;
  const halfL = len * 0.5;
  const beamW = Math.min(1.62 * S, Math.max(1.18 * S, len * 0.44));
  const halfBeam = beamW * 0.5;
  const keelH = 0.055 * S;
  const hullBaseY = keelH * 0.85;
  const midGunwaleY = 0.54 * S;
  const bowGunwaleY = 0.68 * S;
  const sternGunwaleY = 0.61 * S;
  const wallThick = 0.048 * S;
  const floorY = hullBaseY + 0.058 * S;
  const benchY = 0.36 * S;
  const transomHalfW = halfBeam * 0.66;
  const lockerFrontZ = halfL * 0.72;
  const lockerRearZ = halfL * 0.36;
  const lockerTopY = benchY + 0.055 * S;
  const oarlockZ = len * 0.03;
  const oarlockY = midGunwaleY + 0.055 * S;

  const L = strictLayout({
    S, len, halfL, beamW, halfBeam, keelH, hullBaseY,
    midGunwaleY, bowGunwaleY, sternGunwaleY, wallThick, floorY,
    benchY, transomHalfW, lockerFrontZ, lockerRearZ, lockerTopY,
    oarlockZ, oarlockY
  });

  const matHull = makeMat('mat_boat_hull', 'wood_natural', {
    color: pal.hull,
    roughness: roleProfile.roughnessLadder.fabricOrWood || 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_boat_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matDeck = makeMat('mat_boat_deck', 'wood_natural', {
    color: pal.deck,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_boat_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_boat_cloth', 'cloth_accent', {
    color: clothHex,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_boat_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_boat_leather', 'secondary_trim', {
    color: '#5A3A22',
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: lanternHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: lanternHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: lanternHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: lanternHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    const lHex = rHex(applied.accentColor, p.lantern);
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
    if (matByName.mat_boat_trim) matByName.mat_boat_trim.color.set(p.trim);
    if (matByName.mat_boat_deck) matByName.mat_boat_deck.color.set(p.deck);
    if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
    if (matByName.mat_boat_iron) matByName.mat_boat_iron.color.set(p.iron);
    if (matByName.mat_boat_cloth) matByName.mat_boat_cloth.color.set(cHex);
    if (matByName.mat_boat_rope) matByName.mat_boat_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_core, lHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, lHex, 1.65);
    }
  });

  // Parametric hull envelope evaluators (z in [-halfL, +halfL])
  const evalHalfWidthAtZ = (z) => {
    const u = clamp((z + L.halfL) / L.len, 0, 1, 0.5);
    if (u <= 0.45) {
      const k = u / 0.45;
      return L.transomHalfW + (L.halfBeam - L.transomHalfW) * Math.sin(k * Math.PI * 0.5);
    }
    const k = (u - 0.45) / 0.55;
    return Math.max(0.038 * S, L.halfBeam * Math.pow(Math.cos(k * Math.PI * 0.5), 0.78));
  };
  const evalGunwaleYAtZ = (z) => {
    const u = clamp((z + L.halfL) / L.len, 0, 1, 0.5);
    const sheer = Math.pow(Math.abs(u - 0.46) / 0.54, 1.85);
    return L.midGunwaleY + sheer * (u > 0.46 ? (L.bowGunwaleY - L.midGunwaleY) : (L.sternGunwaleY - L.midGunwaleY));
  };
  const evalBellyYAtZ = (z) => {
    const u = clamp((z + L.halfL) / L.len, 0, 1, 0.5);
    const rocker = Math.pow(Math.abs(u - 0.48) / 0.52, 2.2);
    return L.hullBaseY + rocker * (u > 0.48 ? 0.14 * S : 0.065 * S);
  };

  const makeHullSection = (hw, gy, by, fy, wt) => {
    const inHw = Math.max(0.012 * S, hw - wt);
    const inBilge = Math.max(0.010 * S, hw * 0.86 - wt);
    const inFloor = Math.max(0.008 * S, hw * 0.54 - wt);
    const midY = by + (gy - by) * 0.46;
    const lowY = by + Math.min(0.055 * S, (gy - by) * 0.20);
    return [
      [0, by],
      [hw * 0.60, lowY],
      [hw * 0.92, midY],
      [hw, gy],
      [inHw, gy],
      [inBilge, midY],
      [inFloor, fy],
      [0, fy],
      [-inFloor, fy],
      [-inBilge, midY],
      [-inHw, gy],
      [-hw, gy],
      [-hw * 0.92, midY],
      [-hw * 0.60, lowY]
    ];
  };

  // 1. Primary Hollow Wooden Hull (9-station loft)
  const hullFracs = [0.0, 0.12, 0.25, 0.40, 0.55, 0.70, 0.84, 0.94, 1.0];
  const hullPath = hullFracs.map((u) => [0, 0, -L.halfL + u * L.len]);
  const hullStations = hullFracs.map((u) => {
    const z = -L.halfL + u * L.len;
    const hw = evalHalfWidthAtZ(z);
    const gy = evalGunwaleYAtZ(z);
    const by = evalBellyYAtZ(z);
    const fy = u > 0.90 ? gy - 0.03 * S : Math.max(L.floorY, by + 0.048 * S);
    const wt = u > 0.90 ? Math.min(L.wallThick * 0.7, hw * 0.45) : L.wallThick;
    return { t: u, profile: makeHullSection(hw, gy, by, fy, wt), scaleX: 1, scaleY: 1 };
  });
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 24,
    closed: false,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0]
  });
  const hullMesh = markNamedPart(makeMesh('boat_hull', hullGeo, matHull));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // 2. External Keel & Curved Bow Stempost (ground contact at y = 0)
  const keelPts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const z = -L.halfL + 0.02 * S + u * (L.len - 0.04 * S);
    const by = evalBellyYAtZ(z);
    keelPts.push([0, Math.max(L.keelH * 0.5, by - L.keelH * 0.38), z]);
  }
  const keelGeo = makeTaperedTube(keelPts, [0.032 * S, 0.036 * S, 0.038 * S, 0.034 * S, 0.028 * S], 18, 8, {
    profile: 'rect',
    aspect: 1.45,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const keelMesh = markNamedPart(makeMesh('boat_keel', keelGeo, matTrim));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const stemPts = [
    [0, evalBellyYAtZ(L.halfL * 0.88), L.halfL * 0.88],
    [0, evalBellyYAtZ(L.halfL * 0.96) + 0.05 * S, L.halfL * 0.985],
    [0, L.bowGunwaleY * 0.68, L.halfL + 0.022 * S],
    [0, L.bowGunwaleY + 0.055 * S, L.halfL + 0.032 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [0.032 * S, 0.030 * S, 0.028 * S, 0.024 * S], 12, 8, {
    profile: 'rect',
    aspect: 1.35,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  const stemMesh = markNamedPart(makeMesh('boat_stempost', stemGeo, matTrim));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // 3. Sculpted Stern Transom Board & Nameplate Decal
  const tW = L.transomHalfW;
  const tBot = evalBellyYAtZ(-L.halfL);
  const tTop = L.sternGunwaleY;
  const transomPts = [
    [-tW * 0.60, tBot + 0.03 * S],
    [tW * 0.60, tBot + 0.03 * S],
    [tW * 0.93, tBot + (tTop - tBot) * 0.48],
    [tW * 1.01, tTop + 0.015 * S],
    [0, tTop + 0.042 * S],
    [-tW * 1.01, tTop + 0.015 * S],
    [-tW * 0.93, tBot + (tTop - tBot) * 0.48]
  ];
  const transomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(transomPts, 0.052 * S, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const transomMesh = markNamedPart(makeMesh('boat_transom', transomGeo, matTrim));
  transomMesh.position.set(0, 0, -L.halfL + 0.008 * S);
  animGroup.add(transomMesh);
  transomGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_boat_nameplate', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2B3A4A',
      primaryColor: '#F5E8CE',
      accentColor: '#D4A24C',
      transparentBg: false
    });
    ctx2d.fillStyle = '#2B3A4A';
    ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY DRIFT', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('boat_stern_nameplate', transomMesh, matNameplateDecal, [tW * 1.05, 0.15 * S], {
    face: '-z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Port & Starboard Gunwale Rub-Rails
  for (const sx of [-1, 1]) {
    const railPts = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const z = -L.halfL + u * L.len;
      const hw = evalHalfWidthAtZ(z);
      const gy = evalGunwaleYAtZ(z);
      railPts.push([sx * (hw - L.wallThick * 0.25), gy + 0.012 * S, z]);
    }
    const railGeo = makeTaperedTube(railPts, 0.030 * S, 24, 8, {
      profile: 'd_trim',
      aspect: 1.15,
      normalHint: [0, 1, 0],
      capEnds: true
    });
    const railMesh = markNamedPart(makeMesh(`gunwale_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim));
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  // 5. Interior Bent-Wood Hull Ribs & Floor Duckboard Slats
  const ribZList = [-0.30, -0.14, 0.02, 0.18, 0.32];
  for (const [ri, zFrac] of ribZList.entries()) {
    const rz = zFrac * L.len;
    const hw = evalHalfWidthAtZ(rz) - L.wallThick * 0.85;
    const gy = evalGunwaleYAtZ(rz) - 0.025 * S;
    const fy = Math.max(L.floorY, evalBellyYAtZ(rz) + 0.052 * S);
    const ribPts = [
      [-hw * 0.96, gy, rz],
      [-hw * 0.86, fy + (gy - fy) * 0.44, rz],
      [-hw * 0.50, fy + 0.008 * S, rz],
      [0, fy + 0.004 * S, rz],
      [hw * 0.50, fy + 0.008 * S, rz],
      [hw * 0.86, fy + (gy - fy) * 0.44, rz],
      [hw * 0.96, gy, rz]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.016 * S, 14, 6, {
      profile: 'rect',
      aspect: 1.2,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const ribMesh = makeMesh(`hull_rib_${ri + 1}`, ribGeo, matTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const slatLen = L.len * 0.56;
  const slatGeo = makeRoundedBox(0.088 * S, 0.020 * S, slatLen, 0.006 * S, 1, 2.6);
  for (let si = -2; si <= 2; si++) {
    const slat = makeMesh(`floor_slat_${si + 3}`, slatGeo, matDeck);
    const jitter = (rand() - 0.5) * 0.015;
    slat.position.set(si * 0.115 * S, L.floorY + 0.022 * S, -L.len * 0.06);
    slat.rotation.set(0, jitter, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 6. Sculpted Midship & Stern Thwart Benches + Hardware Bolts
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
  const benchSpecs = [
    { name: 'bench_mid', z: -L.len * 0.02, depth: 0.30 * S },
    { name: 'bench_stern', z: -L.halfL + 0.24 * S, depth: 0.32 * S }
  ];
  for (const bs of benchSpecs) {
    const bw = (evalHalfWidthAtZ(bs.z) - L.wallThick * 0.45) * 2.0;
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.042 * S, bs.depth, 0.010 * S, 2, 2.5));
    const bMesh = markNamedPart(makeMesh(bs.name, bGeo, matDeck));
    bMesh.position.set(0, L.benchY, bs.z);
    animGroup.add(bMesh);
    bGeo.dispose();

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`${bs.name}_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.position.set(sx * (bw * 0.44), L.benchY + 0.022 * S, bs.z);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 7. Bow Foredeck, Recessed Storage Locker & Zeroed Hinged Hatch Lid (lid_pivot)
  const foredeckPts = [
    [-evalHalfWidthAtZ(L.lockerFrontZ) * 0.92, L.lockerFrontZ],
    [evalHalfWidthAtZ(L.lockerFrontZ) * 0.92, L.lockerFrontZ],
    [0.03 * S, L.halfL - 0.02 * S],
    [-0.03 * S, L.halfL - 0.02 * S]
  ];
  const foredeckGeo = makeBeveledExtrude(foredeckPts, 0.036 * S, 0.008 * S, {
    axis: 'y',
    cornerRadius: 0.012 * S,
    bevelSegments: 1
  });
  const foredeckMesh = markNamedPart(makeMesh('bow_foredeck', foredeckGeo, matDeck));
  foredeckMesh.position.set(0, L.midGunwaleY + 0.02 * S, 0);
  animGroup.add(foredeckMesh);
  foredeckGeo.dispose();

  const lockerW = (evalHalfWidthAtZ((L.lockerRearZ + L.lockerFrontZ) * 0.5) - L.wallThick * 0.6) * 1.68;
  const lockerD = L.lockerFrontZ - L.lockerRearZ;
  const lockerH = L.lockerTopY - L.floorY;
  const lockerCenterZ = (L.lockerRearZ + L.lockerFrontZ) * 0.5;
  const lockerGeo = makeRecessedPanel(lockerW, lockerH, lockerD, 0.042 * S, lockerH * 0.72, 0.012 * S, { upAxis: '+y' });
  const lockerMesh = markNamedPart(makeMesh('bow_storage_locker', lockerGeo, matTrim));
  lockerMesh.position.set(0, L.floorY + lockerH * 0.5, lockerCenterZ);
  animGroup.add(lockerMesh);
  lockerGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockerTopY, L.lockerRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lockerW * 1.02, 0.034 * S, lockerD * 1.02, 0.009 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('bow_locker_lid', lidGeo, matDeck));
  lidMesh.position.set(0, 0.017 * S, lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.8));
  const lidClasp = makeMesh('bow_locker_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, 0.036 * S, lockerD - 0.04 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const hingeGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.042 * S, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`bow_locker_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
    hinge.position.set(sx * lockerW * 0.30, 0.018 * S, 0.012 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Bow brass mooring ring & cleat
  const bowRing = markNamedPart(makeMesh('bow_mooring_ring', new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16), matBrass));
  bowRing.position.set(0, L.bowGunwaleY - 0.06 * S, L.halfL + 0.052 * S);
  animGroup.add(bowRing);

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const bowCleat = makeMesh('bow_cleat', cleatGeo, matBrass);
  bowCleat.position.set(0, L.midGunwaleY + 0.055 * S, L.halfL - 0.16 * S);
  animGroup.add(bowCleat);
  cleatGeo.dispose();

  // 8. Articulated Twin Oarlocks & Wooden Oars (oar_l_pivot, oar_r_pivot)
  const oarLen = L.len * 0.62;
  const rOarShaft = 0.020 * S;
  const oarlockX = evalHalfWidthAtZ(L.oarlockZ) - L.wallThick * 0.20;

  const oarBladePts = [
    [-0.022 * S, 0],
    [0.022 * S, 0],
    [0.072 * S, -0.46 * S],
    [0.058 * S, -0.58 * S],
    [-0.058 * S, -0.58 * S],
    [-0.072 * S, -0.46 * S]
  ];
  const oarBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(oarBladePts, 0.018 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const oarGripGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0.01 * S],
    [0.022 * S, 0.08 * S],
    [0.017 * S, 0.17 * S],
    [rOarShaft, 0.21 * S],
    [0, 0.21 * S]
  ], 12);
  const collarGeo = new THREE.CylinderGeometry(rOarShaft * 1.32, rOarShaft * 1.32, 0.12 * S, 10);
  const oarShaftGeo = new THREE.CylinderGeometry(rOarShaft * 0.88, rOarShaft, oarLen - 0.56 * S, 10);
  const oarlockBaseGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.055 * S, 10);
  const oarlockHornGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12, Math.PI * 1.15);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const baseMesh = makeMesh(`oarlock_base_${side}`, oarlockBaseGeo, matBrass);
    baseMesh.position.set(sgn * oarlockX, L.midGunwaleY + 0.025 * S, L.oarlockZ);
    animGroup.add(baseMesh);

    const hornMesh = makeMesh(`oarlock_horn_${side}`, oarlockHornGeo, matBrass);
    hornMesh.position.set(sgn * oarlockX, L.oarlockY + 0.018 * S, L.oarlockZ);
    hornMesh.rotation.z = Math.PI;
    animGroup.add(hornMesh);

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${side}_pivot`, animGroup, [sgn * oarlockX, L.oarlockY + 0.018 * S, L.oarlockZ], {
      role: 'oar_hinge',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-38, 38], z: [-28, 22] },
      defaultOpenRatio: openAmount
    }));

    const sweepYaw = sgn * (0.32 + openAmount * 0.36);
    const dipRoll = sgn * (0.24 - openAmount * 0.14);
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${side}_offset`, { rot: [0, sweepYaw, dipRoll] });

    const collar = makeMesh(`oar_collar_${side}`, collarGeo, matLeather);
    collar.rotation.z = Math.PI * 0.5;
    oarOffset.add(collar);

    const inboardLen = oarLen * 0.28;
    const outboardLen = oarLen * 0.72;
    const shaft = makeMesh(`oar_shaft_${side}`, oarShaftGeo, matDeck);
    shaft.rotation.z = -sgn * Math.PI * 0.5;
    shaft.position.set(sgn * (outboardLen * 0.5 - inboardLen * 0.5 - 0.16 * S), 0, 0);
    oarOffset.add(shaft);

    const grip = makeMesh(`oar_grip_${side}`, oarGripGeo, matTrim);
    grip.rotation.z = sgn * Math.PI * 0.5;
    grip.position.set(-sgn * (inboardLen - 0.18 * S), 0, 0);
    oarOffset.add(grip);

    const blade = makeMesh(`oar_blade_${side}`, oarBladeGeo, matCloth);
    blade.rotation.z = sgn * Math.PI * 0.5;
    blade.position.set(sgn * (outboardLen - 0.44 * S), 0, 0);
    oarOffset.add(blade);
  }
  oarBladeGeo.dispose();
  oarGripGeo.dispose();
  collarGeo.dispose();
  oarShaftGeo.dispose();
  oarlockBaseGeo.dispose();
  oarlockHornGeo.dispose();

  // 9. Optional Asymmetric Cozy Fishing Gear (Bow Lantern, Cushion, Bucket, Rod, Coiled Rope)
  if (hasFishingGear) {
    // Cozy woven cushion on midship bench (asymmetric slight offset)
    const cushionGeo = makeRoundedBox(0.46 * S, 0.068 * S, 0.28 * S, 0.026 * S, 2, 2.2);
    const cushion = markNamedPart(makeMesh('bench_cushion', cushionGeo, matCloth));
    cushion.position.set(-0.08 * S, L.benchY + 0.052 * S, -L.len * 0.02);
    cushion.rotation.y = 0.06;
    animGroup.add(cushion);
    cushionGeo.dispose();

    // Coiled mooring rope on bow foredeck
    const ropePts = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const ang = t * Math.PI * 5.2;
      const rad = (0.045 + t * 0.095) * S;
      ropePts.push([Math.cos(ang) * rad - 0.06 * S, L.midGunwaleY + 0.052 * S + t * 0.016 * S, L.lockerFrontZ + 0.18 * S + Math.sin(ang) * rad]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.015 * S, 28, 6, { capEnds: true });
    const ropeCoil = markNamedPart(makeMesh('bow_rope_coil', ropeGeo, matRope));
    animGroup.add(ropeCoil);
    ropeGeo.dispose();

    // Bow brass fishing lantern on curved gooseneck davit (port bow asymmetry)
    const davitBaseX = 0.08 * S;
    const davitBaseZ = L.halfL - 0.10 * S;
    const davitPts = [
      [davitBaseX, L.midGunwaleY + 0.02 * S, davitBaseZ],
      [davitBaseX + 0.03 * S, L.bowGunwaleY + 0.20 * S, davitBaseZ + 0.04 * S],
      [davitBaseX + 0.05 * S, L.bowGunwaleY + 0.34 * S, davitBaseZ + 0.12 * S],
      [davitBaseX + 0.05 * S, L.bowGunwaleY + 0.30 * S, davitBaseZ + 0.17 * S]
    ];
    const davitGeo = makeTaperedTube(davitPts, 0.014 * S, 12, 8, { capEnds: true });
    const davitMesh = markNamedPart(makeMesh('lantern_davit', davitGeo, matIron));
    animGroup.add(davitMesh);
    davitGeo.dispose();

    const lanternX = davitBaseX + 0.05 * S;
    const lanternTopY = L.bowGunwaleY + 0.29 * S;
    const lanternZ = davitBaseZ + 0.17 * S;

    const lCapGeo = makeLatheProfile([
      [0, 0.055 * S],
      [0.024 * S, 0.048 * S],
      [0.068 * S, 0.012 * S],
      [0.074 * S, 0],
      [0, 0]
    ], 12);
    const lCap = markNamedPart(makeMesh('bow_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(lanternX, lanternTopY - 0.055 * S, lanternZ);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.068 * S, 0.028 * S],
      [0.056 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 12);
    const lBase = makeMesh('bow_lantern_base', lBaseGeo, matBrass);
    lBase.position.set(lanternX, lanternTopY - 0.195 * S, lanternZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.048 * S, 0.108 * S, 12);
    const lGlass = makeMesh('bow_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lanternX, lanternTopY - 0.106 * S, lanternZ);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = new THREE.OctahedronGeometry(0.026 * S, 1);
    const lFlame = makeMesh('bow_lantern_core', lFlameGeo, matLanternCore, false);
    lFlame.scale.set(0.85, 1.45, 0.85);
    lFlame.position.set(lanternX, lanternTopY - 0.112 * S, lanternZ);
    animGroup.add(lFlame);
    lFlameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const a = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lanternX + Math.cos(a) * 0.056 * S;
      const cz = lanternZ + Math.sin(a) * 0.056 * S;
      makeStrutBetween(`lantern_cage_${ci + 1}`, [cx, lanternTopY - 0.052 * S, cz], [cx, lanternTopY - 0.162 * S, cz], 0.005 * S, matBrass, {
        embed: 0.006 * S,
        radialSeg: 6,
        parent: animGroup
      });
    }

    // Wooden bait bucket on starboard-aft floor
    const bucketX = -0.24 * S;
    const bucketZ = -L.len * 0.22;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [0.098 * S, 0],
      [0.128 * S, 0.24 * S],
      [0.112 * S, 0.24 * S],
      [0.088 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const bucketMesh = markNamedPart(makeMesh('fishing_bucket', bucketGeo, matTrim));
    bucketMesh.position.set(bucketX, L.floorY + 0.030 * S, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(0.118 * S, 0.007 * S, 6, 14);
    const hoopTop = makeMesh('bucket_hoop_top', hoopGeo, matIron);
    hoopTop.rotation.x = Math.PI * 0.5;
    hoopTop.position.set(bucketX, L.floorY + 0.215 * S, bucketZ);
    animGroup.add(hoopTop);
    hoopGeo.dispose();

    // Bamboo fishing rod resting diagonally across starboard stern quarter
    const rodPts = [
      [-0.14 * S, L.benchY + 0.045 * S, -L.len * 0.06],
      [-0.24 * S, L.sternGunwaleY + 0.06 * S, -L.halfL + 0.14 * S],
      [-0.36 * S, L.sternGunwaleY + 0.24 * S, -L.halfL - 0.34 * S],
      [-0.46 * S, L.sternGunwaleY + 0.34 * S, -L.halfL - 0.78 * S]
    ];
    const rodGeo = makeTaperedTube(rodPts, [0.015 * S, 0.012 * S, 0.008 * S, 0.004 * S], 16, 6, { capEnds: true });
    const rodMesh = markNamedPart(makeMesh('fishing_rod', rodGeo, matDeck));
    animGroup.add(rodMesh);
    rodGeo.dispose();

    const reelGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.034 * S, 10);
    const reelMesh = makeMesh('fishing_rod_reel', reelGeo, matBrass);
    reelMesh.rotation.z = Math.PI * 0.5;
    reelMesh.position.set(-0.16 * S, L.benchY + 0.095 * S, -L.len * 0.11);
    animGroup.add(reelMesh);
    reelGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.benchY + 0.045 * S, -L.len * 0.02], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('interior_socket', animGroup, [0, L.floorY + lockerH * 0.35, lockerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.benchY + 0.035 * S, -L.halfL + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, 0.038 * S, lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_hull_body',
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