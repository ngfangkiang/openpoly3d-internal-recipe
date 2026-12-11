// Asset: harbor_rowboat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Open-hull clinker wooden harbor rowboat with hinged stern tackle locker, articulated oars, and cozy dock gear.
// Blueprint: Lofted U-hull + external keel/rub-rails + ribs/floorboards + thwart + stern locker (lid_pivot) + oars (oar_l/r_pivot).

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
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sittable', 'customizable_colorway'],
  sceneTags: ['harbor', 'rowboat', 'boat', 'fishing', 'cozy', 'dock', 'maritime', 'wooden'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center rowing thwart bench for a seated fisherman or passenger',
    interior_socket: 'Inside the stern tackle locker cavity for bait, reels, or loot pickups',
    top_stack: 'Top center of the stern locker bench lid for stacking tackle boxes or small props',
    slot_1: 'Forward duckboard floor slot for fish baskets, buckets, or catch crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'coastal_blue', 'harbor_red']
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
      label: 'Weathered Cedar Rowboat',
      values: { colorway: 'weathered_cedar', accentColor: '', boatLength: 3.20, hasFishingGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coastal Dinghy',
      values: { colorway: 'coastal_blue', accentColor: '', boatLength: 2.60, hasFishingGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Harbor Skiff',
      values: { colorway: 'harbor_red', accentColor: '', boatLength: 3.90, hasFishingGear: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Skiff',
      values: { colorway: 'coastal_blue', accentColor: '#FF9E2C', boatLength: 3.30, hasFishingGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Racing Skiff',
      values: { colorway: 'harbor_red', accentColor: '#00E5FF', boatLength: 3.50, hasFishingGear: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_harbor_pier',
    'brass_dock_lantern',
    'woven_fish_creel',
    'coiled_mooring_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'coastal_blue', 'harbor_red'], 'weathered_cedar');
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
    weathered_cedar: { hull: '#9C6B3F', trim: '#5B3A1E', oak: '#B98752', brass: '#D4A24C', iron: '#3A414A', rope: '#D6BE92', leather: '#5A3A22', accent: '#C93B4B', glow: '#FF9E2C' },
    coastal_blue:    { hull: '#386A9C', trim: '#F4EDE0', oak: '#AE7D4A', brass: '#D9AA52', iron: '#353E49', rope: '#DCC69C', leather: '#5E3D26', accent: '#E07A38', glow: '#FF9E2C' },
    harbor_red:      { hull: '#A9383E', trim: '#EFE6D5', oak: '#9F6E3E', brass: '#D4A24C', iron: '#363C44', rope: '#D4BC8E', leather: '#4D301C', accent: '#2F6FD6', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);
  const oarStripeHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const hullL = boatLength * S;
  const halfL = hullL * 0.5;
  const beamW = 1.24 * S;
  const halfW = beamW * 0.5;
  const wallT = 0.052 * S;
  const keelH = 0.042 * S;
  const thwartU = 0.47;
  const lockerFrontU = 0.22;
  const lockerRearU = 0.035;
  const oarlockU = 0.40;
  const rRope = 0.018 * S;
  const rOarShaft = 0.022 * S;
  const rLantern = 0.068 * S;
  const rFender = 0.056 * S;

  const L = strictLayout({
    S, hullL, halfL, beamW, halfW, wallT, keelH,
    thwartU, lockerFrontU, lockerRearU, oarlockU,
    rRope, rOarShaft, rLantern, rFender
  });

  const evalHull = (uRaw) => {
    const u = Math.max(0, Math.min(1, uRaw));
    const z = -L.halfL + u * L.hullL;
    let wFactor;
    if (u < 0.48) {
      const t = u / 0.48;
      wFactor = 0.64 + 0.36 * Math.sin(t * Math.PI * 0.5);
    } else {
      const t = (u - 0.48) / 0.52;
      wFactor = Math.max(0.065, Math.pow(Math.max(0, Math.cos(t * Math.PI * 0.5)), 0.72));
    }
    const hw = L.halfW * wFactor;
    const bilgeW = hw * 0.76;
    const du = u - 0.45;
    const rocker = du < 0 ? 0.065 * Math.pow(du / -0.45, 2.0) : 0.135 * Math.pow(du / 0.55, 2.2);
    const keelY = (0.042 + rocker) * S;
    const ds = u - 0.48;
    const sheer = ds < 0 ? 0.060 * Math.pow(ds / -0.48, 2.0) : 0.145 * Math.pow(ds / 0.52, 1.9);
    const gunwaleY = (0.54 + sheer) * S;
    const hullH = gunwaleY - keelY;
    const bilgeY = keelY + hullH * 0.27;
    const floorY = keelY + 0.068 * S;
    return { u, z, hw, bilgeW, keelY, bilgeY, floorY, gunwaleY, hullH };
  };

  const makeHullProfile = (u) => {
    const h = evalHull(u);
    const wt = L.wallT;
    const ihw = Math.max(0.012 * S, h.hw - wt);
    const imw = Math.max(0.010 * S, h.hw * 0.94 - wt);
    const ibw = Math.max(0.008 * S, h.bilgeW - wt);
    const innerFloorY = u > 0.94 ? h.gunwaleY - 0.04 * S : h.floorY;
    const innerBilgeY = Math.max(innerFloorY + 0.018 * S, h.bilgeY + wt * 0.45);
    const midY = h.gunwaleY - h.hullH * 0.36;
    return [
      [0, h.keelY],
      [h.bilgeW, h.bilgeY],
      [h.hw * 0.94, midY],
      [h.hw, h.gunwaleY],
      [ihw, h.gunwaleY],
      [imw, midY],
      [ibw, innerBilgeY],
      [0, innerFloorY],
      [-ibw, innerBilgeY],
      [-imw, midY],
      [-ihw, h.gunwaleY],
      [-h.hw, h.gunwaleY],
      [-h.hw * 0.94, midY],
      [-h.bilgeW, h.bilgeY]
    ];
  };

  const matHull = makeMat('mat_hull_wood', 'wood_natural', {
    color: pal.hull, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hull_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matOak = makeMat('mat_interior_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matRope = makeMat('mat_rope_wicker', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matAccent = makeMat('mat_oar_accent', 'primary_surface', {
    color: oarStripeHex, roughness: 0.44, metalness: 0.05
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_hull_wood) matByName.mat_hull_wood.color.set(p.hull);
    if (matByName.mat_hull_trim) matByName.mat_hull_trim.color.set(p.trim);
    if (matByName.mat_interior_oak) matByName.mat_interior_oak.color.set(p.oak);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_rope_wicker) matByName.mat_rope_wicker.color.set(p.rope);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_oar_accent) matByName.mat_oar_accent.color.set(aHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Primary Sculpted Open-Hull Shell (Lofted U-Section)
  const hullUStops = [0.0, 0.08, 0.18, 0.30, 0.44, 0.58, 0.72, 0.84, 0.93, 0.985, 1.0];
  const hullPath = hullUStops.map((u) => [0, 0, evalHull(u).z]);
  const hullStations = hullUStops.map((u) => ({ t: u, profile: makeHullProfile(u) }));
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 28,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: true,
    smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('boat_hull_shell', hullGeo, matHull));
  hullMesh.userData.aoOccluder = false;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Stern Transom Board sealing u = 0 cleanly
  const hStern = evalHull(0.015);
  const transomPts = [
    [0, hStern.keelY + 0.005 * S],
    [hStern.bilgeW + 0.006 * S, hStern.bilgeY],
    [hStern.hw * 0.95, hStern.gunwaleY - hStern.hullH * 0.36],
    [hStern.hw + 0.008 * S, hStern.gunwaleY + 0.006 * S],
    [-hStern.hw - 0.008 * S, hStern.gunwaleY + 0.006 * S],
    [-hStern.hw * 0.95, hStern.gunwaleY - hStern.hullH * 0.36],
    [-hStern.bilgeW - 0.006 * S, hStern.bilgeY]
  ];
  const transomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(transomPts, 0.058 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const transomMesh = markNamedPart(makeMesh('boat_stern_transom', transomGeo, matTrim));
  transomMesh.position.set(0, 0, hStern.z + 0.016 * S);
  animGroup.add(transomMesh);
  transomGeo.dispose();

  // External Keel Beam, Stempost & Twin Beaching Skids
  const keelPts = [];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    const h = evalHull(u);
    keelPts.push([0, h.keelY - 0.014 * S, h.z]);
  }
  const hBow = evalHull(1.0);
  keelPts.push([0, hBow.keelY + 0.16 * S, hBow.z + 0.032 * S]);
  keelPts.push([0, hBow.gunwaleY + 0.025 * S, hBow.z + 0.048 * S]);
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, 0.032 * S, 24, 8, {
    profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
  }));
  const keelMesh = markNamedPart(makeMesh('boat_keel_stempost', keelGeo, matTrim));
  animGroup.add(keelMesh);
  keelGeo.dispose();

  for (const sx of [-1, 1]) {
    const skidPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = 0.20 + (i / 8) * 0.54;
      const h = evalHull(u);
      skidPts.push([sx * (h.bilgeW * 0.56), h.keelY + 0.024 * S, h.z]);
    }
    const skidGeo = makeTaperedTube(skidPts, 0.018 * S, 12, 6, {
      profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true
    });
    animGroup.add(makeMesh(`boat_bilge_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim));
    skidGeo.dispose();

    // Gunwale Rub-Rails (Port & Starboard)
    const railPts = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const h = evalHull(u);
      railPts.push([sx * (h.hw + 0.008 * S), h.gunwaleY + 0.004 * S, h.z]);
    }
    const railGeo = bakeConvexEdgeHighlight(makeTaperedTube(railPts, 0.026 * S, 24, 8, {
      profile: 'd_trim', aspect: 1.15, normalHint: [sx, 0.25, 0], capEnds: true
    }));
    animGroup.add(markNamedPart(makeMesh(`boat_gunwale_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim)));
    railGeo.dispose();

    // Exterior Accent Trim Strake below gunwale
    const strakePts = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      const h = evalHull(u);
      strakePts.push([sx * (h.hw * 0.96 + 0.006 * S), h.gunwaleY - h.hullH * 0.24, h.z]);
    }
    const strakeGeo = makeTaperedTube(strakePts, 0.012 * S, 20, 6, {
      profile: 'd_trim', aspect: 0.9, normalHint: [sx, 0, 0], capEnds: true
    });
    animGroup.add(makeMesh(`boat_rub_strake_${sx > 0 ? 'l' : 'r'}`, strakeGeo, matAccent));
    strakeGeo.dispose();
  }

  // 2. Internal Oak Ribs & Slatted Duckboard Floorboards
  const ribUs = [0.26, 0.37, 0.49, 0.61, 0.73];
  for (const [idx, u] of ribUs.entries()) {
    const h = evalHull(u);
    const ihw = h.hw - L.wallT - 0.008 * S;
    const ibw = h.bilgeW - L.wallT - 0.006 * S;
    const ribPts = [
      [-ihw, h.gunwaleY - 0.028 * S, h.z],
      [-ibw, h.bilgeY + 0.032 * S, h.z],
      [0, h.floorY + 0.008 * S, h.z],
      [ibw, h.bilgeY + 0.032 * S, h.z],
      [ihw, h.gunwaleY - 0.028 * S, h.z]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.015 * S, 14, 6, {
      profile: 'rect', aspect: 1.1, normalHint: [0, 0, 1], capEnds: true
    });
    animGroup.add(makeMesh(`boat_rib_${idx + 1}`, ribGeo, matOak));
    ribGeo.dispose();
  }

  const floorStart = evalHull(0.23).z;
  const floorEnd = evalHull(0.76).z;
  const floorLen = floorEnd - floorStart;
  const floorMidZ = (floorStart + floorEnd) * 0.5;
  const floorTopY = evalHull(0.48).floorY + 0.044 * S;
  const slatOffsets = [-0.22, -0.11, 0.0, 0.11, 0.22];
  for (const [si, sxOff] of slatOffsets.entries()) {
    const edgeFactor = 1.0 - Math.abs(sxOff) * 1.35;
    const slatL = floorLen * edgeFactor;
    const slatGeo = makeRoundedBox(0.088 * S, 0.020 * S, slatL, 0.006 * S, 1, 2.5);
    const slat = makeMesh(`boat_floor_slat_${si + 1}`, slatGeo, matOak);
    slat.position.set(sxOff * S, floorTopY - 0.010 * S, floorMidZ - Math.abs(sxOff) * 0.18 * S);
    slat.rotation.y = (rand() - 0.5) * 0.012;
    animGroup.add(slat);
    slatGeo.dispose();
  }

  // 3. Center Rowing Thwart Bench + Side Knees
  const hThwart = evalHull(L.thwartU);
  const thwartW = (hThwart.hw - L.wallT + 0.018 * S) * 2.0;
  const thwartD = 0.28 * S;
  const thwartH = 0.042 * S;
  const thwartY = hThwart.gunwaleY - 0.155 * S;
  const thwartGeo = bakeConvexEdgeHighlight(makeRoundedBox(thwartW, thwartH, thwartD, 0.012 * S, 2, 2.4));
  const thwartMesh = markNamedPart(makeMesh('boat_rowing_thwart', thwartGeo, matOak));
  thwartMesh.position.set(0, thwartY, hThwart.z);
  animGroup.add(thwartMesh);
  thwartGeo.dispose();

  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S], [0.036 * S, 0.11 * S], [0, 0.11 * S]],
    0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const knee = makeMesh(`boat_thwart_knee_${sx > 0 ? 'l' : 'r'}`, kneeGeo, matTrim);
    knee.position.set(sx * (hThwart.hw - L.wallT - 0.004 * S), thwartY - 0.012 * S, hThwart.z);
    if (sx > 0) knee.rotation.y = Math.PI;
    animGroup.add(knee);
  }
  kneeGeo.dispose();

  // 4. Bow Foredeck, Brass Mooring Cleat & Bow Eye Ring
  const hDeckRear = evalHull(0.79);
  const hDeckFront = evalHull(0.97);
  const deckY = hDeckRear.gunwaleY - 0.058 * S;
  const deckPts = [
    [-hDeckRear.hw + L.wallT * 0.5, hDeckRear.z],
    [hDeckRear.hw - L.wallT * 0.5, hDeckRear.z],
    [hDeckFront.hw - L.wallT * 0.4, hDeckFront.z],
    [-hDeckFront.hw + L.wallT * 0.4, hDeckFront.z]
  ];
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, 0.036 * S, 0.009 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const deckMesh = markNamedPart(makeMesh('boat_bow_foredeck', deckGeo, matOak));
  deckMesh.position.set(0, deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cleatZ = (hDeckRear.z + hDeckFront.z) * 0.52;
  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.105 * S, 0.006 * S, 1, 2.8));
  const cleatBase = makeMesh('boat_bow_cleat_base', cleatBaseGeo, matBrass);
  cleatBase.position.set(0, deckY + 0.026 * S, cleatZ);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, deckY + 0.062 * S, cleatZ - 0.095 * S], [0, deckY + 0.066 * S, cleatZ], [0, deckY + 0.062 * S, cleatZ + 0.095 * S]],
    [0.011 * S, 0.018 * S, 0.011 * S], 10, 8, { profile: 'round', capEnds: true }
  ));
  animGroup.add(markNamedPart(makeMesh('boat_bow_cleat_horn', cleatHornGeo, matBrass)));
  cleatHornGeo.dispose();
  animGroup.add(makeStrutBetween('boat_cleat_post_f', [0, deckY + 0.020 * S, cleatZ + 0.028 * S], [0, deckY + 0.064 * S, cleatZ + 0.028 * S], 0.011 * S, matBrass));
  animGroup.add(makeStrutBetween('boat_cleat_post_b', [0, deckY + 0.020 * S, cleatZ - 0.028 * S], [0, deckY + 0.064 * S, cleatZ - 0.028 * S], 0.011 * S, matBrass));

  const bowRing = makeMesh('boat_bow_mooring_ring', new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14), matBrass);
  bowRing.rotation.y = Math.PI * 0.5;
  bowRing.position.set(0, hBow.gunwaleY - 0.085 * S, hBow.z + 0.062 * S);
  animGroup.add(bowRing);

  // 5. Stern Hinged Tackle Locker (hollow cavity + zeroed lid_pivot at rear rim)
  const hLockRear = evalHull(L.lockerRearU);
  const hLockFront = evalHull(L.lockerFrontU);
  const lockerW = (hLockRear.hw - L.wallT - 0.016 * S) * 2.0;
  const lockerD = hLockFront.z - hLockRear.z;
  const lockerH = 0.255 * S;
  const lockerBotY = hLockRear.floorY + 0.012 * S;
  const lockerTopY = lockerBotY + lockerH;
  const lockerCenterZ = (hLockRear.z + hLockFront.z) * 0.5;

  const lockerBaseGeo = makeRecessedPanel(lockerW, lockerH, lockerD, 0.036 * S, lockerH * 0.72, 0.010 * S, { upAxis: '+y' });
  const lockerBase = markNamedPart(makeMesh('stern_locker_base', lockerBaseGeo, matOak));
  lockerBase.position.set(0, lockerBotY + lockerH * 0.5, lockerCenterZ);
  animGroup.add(lockerBase);
  lockerBaseGeo.dispose();

  // Interior tackle loot inside stern locker cavity
  const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.12 * S, 0.010 * S, 1, 2.6));
  const tackleTin = makeMesh('locker_tackle_tin', tinGeo, matAccent);
  tackleTin.position.set(-0.10 * S, lockerBotY + 0.095 * S, lockerCenterZ);
  tackleTin.rotation.y = 0.14;
  animGroup.add(tackleTin);
  tinGeo.dispose();

  const reelGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.012 * S], [0.028 * S, 0.016 * S],
    [0.028 * S, 0.046 * S], [0.044 * S, 0.050 * S], [0.044 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const fishingReel = makeMesh('locker_brass_reel', reelGeo, matBrass);
  fishingReel.position.set(0.11 * S, lockerBotY + 0.064 * S, lockerCenterZ + 0.02 * S);
  animGroup.add(fishingReel);
  reelGeo.dispose();

  // Zeroed lid_pivot at stern locker upper-rear rim (Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lockerTopY, hLockRear.z], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-88, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidThick = 0.036 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lockerW + 0.024 * S, lidThick, lockerD + 0.024 * S, 0.010 * S, 2, 2.4));
  const lidMesh = markNamedPart(makeMesh('stern_locker_lid', lidGeo, matOak));
  lidMesh.position.set(0, lidThick * 0.5, lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.068 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`locker_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hinge.position.set(sx * (lockerW * 0.30), lidThick + 0.004 * S, 0.024 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const clasp = makeMesh('locker_front_clasp', claspGeo, matBrass);
  clasp.position.set(0, -0.006 * S, lockerD + 0.014 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // 6. Articulated Brass Oarlocks & Sculpted Wooden Oars (oar_l_pivot / oar_r_pivot)
  const hOar = evalHull(L.oarlockU);
  const oarLen = L.hullL * 0.56;
  const bladeLen = 0.44 * S;
  const shaftLen = oarLen - bladeLen;

  const oarShaftGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.018 * S, 0.08 * S],
    [0.014 * S, 0.14 * S],
    [L.rOarShaft, 0.22 * S],
    [L.rOarShaft * 1.06, shaftLen * 0.45],
    [L.rOarShaft * 0.92, shaftLen],
    [0, shaftLen]
  ], 12);
  const oarCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rOarShaft * 1.24, 0],
    [L.rOarShaft * 1.28, 0.12 * S],
    [0, 0.12 * S]
  ], 12);
  const oarBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, 0],
    [0.024 * S, 0],
    [0.068 * S, bladeLen * 0.65],
    [0.060 * S, bladeLen],
    [-0.060 * S, bladeLen],
    [-0.068 * S, bladeLen * 0.65]
  ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const oarTipBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124 * S, 0.062 * S, 0.020 * S, 0.004 * S, 1, 2.5));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lockX = sx * (hOar.hw - 0.010 * S);
    const lockY = hOar.gunwaleY + 0.016 * S;
    const lockSocketGeo = makeLatheProfile([
      [0, -0.022 * S], [0.024 * S, -0.022 * S], [0.024 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const lockSocket = makeMesh(`oarlock_socket_${sideTag}`, lockSocketGeo, matBrass);
    lockSocket.position.set(lockX, lockY, hOar.z);
    animGroup.add(lockSocket);
    lockSocketGeo.dispose();

    const hornPts = [
      [lockX, lockY + 0.072 * S, hOar.z - 0.032 * S],
      [lockX, lockY + 0.028 * S, hOar.z - 0.020 * S],
      [lockX, lockY + 0.018 * S, hOar.z],
      [lockX, lockY + 0.028 * S, hOar.z + 0.020 * S],
      [lockX, lockY + 0.072 * S, hOar.z + 0.032 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, 0.0085 * S, 12, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh(`oarlock_horn_${sideTag}`, hornGeo, matBrass));
    hornGeo.dispose();

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${sideTag}_pivot`, animGroup, [lockX, lockY + 0.044 * S, hOar.z], {
      role: 'oar_pivot',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-28, 28], y: [-45, 45], z: [-22, 22] }
    }));
    // Stowed neatly along inner gunwale pointing forward (+Z) with slight angle so zero hull clipping
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${sideTag}_offset`, {
      rot: [Math.PI * 0.5 - 0.07, -sx * 0.14, 0],
      pos: [-sx * 0.038 * S, 0.0, -0.44 * S]
    });

    const shaft = markNamedPart(makeMesh(`oar_shaft_${sideTag}`, oarShaftGeo, matOak));
    oarOffset.add(shaft);

    const collar = makeMesh(`oar_collar_${sideTag}`, oarCollarGeo, matLeather);
    collar.position.set(0, 0.38 * S, 0);
    oarOffset.add(collar);

    const blade = markNamedPart(makeMesh(`oar_blade_${sideTag}`, oarBladeGeo, matOak));
    blade.position.set(0, shaftLen - 0.02 * S, 0);
    oarOffset.add(blade);

    const tipBand = makeMesh(`oar_tip_stripe_${sideTag}`, oarTipBandGeo, matAccent);
    tipBand.position.set(0, shaftLen + bladeLen * 0.72, 0);
    oarOffset.add(tipBand);
  }
  oarShaftGeo.dispose();
  oarCollarGeo.dispose();
  oarBladeGeo.dispose();
  oarTipBandGeo.dispose();

  // 7. Structure Knob (hasFishingGear): Bow Harbor Lantern, Fish Creel, Mooring Rope & Dock Fenders
  if (hasFishingGear) {
    // Asymmetric Starboard-Bow Swan-Neck Brass Harbor Lantern
    const hLant = evalHull(0.84);
    const lBaseX = -(hLant.hw - 0.022 * S);
    const lBaseY = hLant.gunwaleY - 0.010 * S;
    const lBaseZ = hLant.z;
    const lHookX = lBaseX - 0.055 * S;
    const lHookY = lBaseY + 0.34 * S;
    const lHookZ = lBaseZ + 0.06 * S;

    const bracketPts = [
      [lBaseX, lBaseY - 0.04 * S, lBaseZ],
      [lBaseX - 0.015 * S, lBaseY + 0.18 * S, lBaseZ + 0.01 * S],
      [lBaseX - 0.025 * S, lHookY + 0.04 * S, lHookZ - 0.02 * S],
      [lHookX, lHookY, lHookZ]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, 0.012 * S, 14, 8, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bow_lantern_bracket', bracketGeo, matIron)));
    bracketGeo.dispose();

    const lantGroup = makeGroup('bow_harbor_lantern');
    lantGroup.position.set(lHookX, lHookY - 0.145 * S, lHookZ);
    animGroup.add(lantGroup);

    const lantCapGeo = makeLatheProfile([
      [0, 0.055 * S], [L.rLantern * 1.12, 0.055 * S], [L.rLantern * 0.85, 0.088 * S],
      [L.rLantern * 0.36, 0.118 * S], [L.rLantern * 0.24, 0.140 * S], [0, 0.145 * S]
    ], 14);
    const lantCap = makeMesh('bow_lantern_cap', lantCapGeo, matBrass);
    lantGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, -0.095 * S], [L.rLantern * 1.04, -0.095 * S], [L.rLantern * 1.12, -0.062 * S],
      [L.rLantern * 0.92, -0.052 * S], [0, -0.052 * S]
    ], 14);
    const lantBase = makeMesh('bow_lantern_base', lantBaseGeo, matBrass);
    lantGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantGlassGeo = makeLatheProfile([
      [0, -0.054 * S], [L.rLantern * 0.82, -0.054 * S], [L.rLantern * 0.94, 0.0],
      [L.rLantern * 0.82, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const lantGlass = markNamedPart(makeMesh('bow_lantern_glass', lantGlassGeo, matGlass, false));
    lantGroup.add(lantGlass);
    lantGlassGeo.dispose();

    const lantCoreGeo = makeLatheProfile([
      [0, -0.032 * S], [0.020 * S, -0.020 * S], [0.024 * S, 0.008 * S], [0.010 * S, 0.034 * S], [0, 0.042 * S]
    ], 10);
    const lantCore = markNamedPart(makeMesh('bow_lantern_core', lantCoreGeo, matGlow, false));
    lantGroup.add(lantCore);
    lantCoreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 1.02;
      const cz = Math.sin(ang) * L.rLantern * 1.02;
      lantGroup.add(makeStrutBetween(`lantern_guard_${c + 1}`, [cx, -0.065 * S, cz], [cx, 0.060 * S, cz], 0.0055 * S, matBrass));
    }

    // Woven Fish Creel Basket on Forward Duckboards
    const creelPos = [0.13 * S, floorTopY + 0.105 * S, evalHull(0.65).z];
    const creelGeo = makeRoundedBox(0.28 * S, 0.22 * S, 0.22 * S, 0.038 * S, 2, 2.3, 0.88);
    const creelMesh = markNamedPart(makeMesh('fishing_creel_basket', creelGeo, matRope));
    creelMesh.position.set(creelPos[0], creelPos[1], creelPos[2]);
    creelMesh.rotation.y = -0.22;
    animGroup.add(creelMesh);
    creelGeo.dispose();

    const creelLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.27 * S, 0.032 * S, 0.21 * S, 0.014 * S, 1, 2.5));
    const creelLid = makeMesh('fishing_creel_lid', creelLidGeo, matOak);
    creelLid.position.set(creelPos[0], creelPos[1] + 0.118 * S, creelPos[2]);
    creelLid.rotation.y = -0.22;
    animGroup.add(creelLid);
    creelLidGeo.dispose();

    const creelStrapGeo = makeRoundedBox(0.034 * S, 0.238 * S, 0.232 * S, 0.008 * S, 1, 2.6);
    const creelStrap = makeMesh('fishing_creel_strap', creelStrapGeo, matLeather);
    creelStrap.position.set(creelPos[0], creelPos[1] + 0.006 * S, creelPos[2]);
    creelStrap.rotation.y = -0.22;
    animGroup.add(creelStrap);
    creelStrapGeo.dispose();

    // Coiled Mooring Rope on Bow Foredeck
    const coilCenter = [0.06 * S, deckY + 0.032 * S, hDeckRear.z + 0.15 * S];
    for (let r = 0; r < 3; r++) {
      const coilR = (0.098 - r * 0.022) * S;
      const coil = makeMesh(`bow_rope_coil_${r + 1}`, new THREE.TorusGeometry(coilR, L.rRope * 0.82, 8, 18), matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(coilCenter[0], coilCenter[1] + r * 0.015 * S, coilCenter[2]);
      animGroup.add(coil);
    }

    // Hanging Rope Dock Fenders (Port & Starboard)
    const hFend = evalHull(0.64);
    const fenderGeo = makeLatheProfile([
      [0, -0.14 * S], [L.rFender * 0.65, -0.13 * S], [L.rFender, -0.08 * S],
      [L.rFender, 0.08 * S], [L.rFender * 0.65, 0.13 * S], [0, 0.14 * S]
    ], 12);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const fx = sx * (hFend.hw + L.rFender + 0.006 * S);
      const fy = hFend.gunwaleY - 0.16 * S;
      const fend = markNamedPart(makeMesh(`dock_fender_${sideTag}`, fenderGeo, matRope));
      fend.position.set(fx, fy, hFend.z);
      animGroup.add(fend);
      animGroup.add(makeStrutBetween(
        `dock_fender_line_${sideTag}`,
        [sx * (hFend.hw + 0.004 * S), hFend.gunwaleY + 0.004 * S, hFend.z],
        [fx, fy + 0.125 * S, hFend.z],
        0.008 * S, matRope
      ));
    }
    fenderGeo.dispose();
  }

  // 8. 512px Harbor Nameplate Decal on Stern Transom + Brass Compass Plaque on Stern Locker Lid
  const matSternDecal = makeCanvasDecal('mat_stern_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7EAD2';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COVE RUNNER', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HARBOR REG. 07', w * 0.5, h * 0.74, w - 80);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('boat_stern_nameplate', transomMesh, matSternDecal, [0.46 * S, 0.17 * S], {
    face: '-z',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matCompassDecal = makeCanvasDecal('mat_locker_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#3B2C1D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.72);
    ctx2d.lineTo(cx + rad * 0.18, cy);
    ctx2d.lineTo(cx, cy + rad * 0.72);
    ctx2d.lineTo(cx - rad * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - rad * 0.80, 48);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32, clipCircle: true });

  mountSurfaceDecal('locker_compass_plaque', lidMesh, matCompassDecal, [0.13 * S, 0.13 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, thwartY + thwartH * 0.5, hThwart.z], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, lockerBotY + lockerH * 0.55, lockerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThick, lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.10 * S, floorTopY, evalHull(0.62).z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_rowboat_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_stern_locker_lid',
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