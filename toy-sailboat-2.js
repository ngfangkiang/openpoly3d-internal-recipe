// Asset: toy_sailboat | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi wooden toy sailboat with lofted two-tone hull, swiveling boom & mainsail,
// articulated rudder, skinned masthead pennant, optional cradle stand, jib sail & night bow lantern.

export const meta = {
  id: 'toy_sailboat',
  name: 'Toy Sailboat',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'swiveling_sail', 'customizable_colorway'],
  sceneTags: ['toy', 'sailboat', 'boat', 'nautical', 'wooden', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Aft cockpit deck well for placing a miniature captain figure or tiny cargo prop',
    top_stack: 'Cabin roof deck pad for stacking a small lantern, crate, or mascot figurine'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_regatta',
      options: ['classic_regatta', 'nautical_oak', 'sunny_marina']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.76,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasJibAndLantern: {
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
      label: 'Classic Regatta Toy',
      values: { colorway: 'classic_regatta', accentColor: '', hullLength: 0.62, hasDisplayStand: true, hasJibAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bathtub Mini Sloop',
      values: { colorway: 'sunny_marina', accentColor: '', hullLength: 0.48, hasDisplayStand: false, hasJibAndLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Oak Showcase',
      values: { colorway: 'nautical_oak', accentColor: '', hullLength: 0.76, hasDisplayStand: true, hasJibAndLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Harbor Glow Night',
      values: { colorway: 'classic_regatta', accentColor: '#FF9E2C', hullLength: 0.64, hasDisplayStand: true, hasJibAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Marina Racing Hull',
      values: { colorway: 'sunny_marina', accentColor: '#00E5FF', hullLength: 0.70, hasDisplayStand: false, hasJibAndLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_bath_duck',
    'miniature_lighthouse_lamp',
    'toy_tugboat',
    'mini_harbor_buoy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_regatta', 'nautical_oak', 'sunny_marina'], 'classic_regatta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullLength = clamp(options.hullLength, 0.48, 0.76, 0.62);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasJibAndLantern = options.hasJibAndLantern !== undefined ? Boolean(options.hasJibAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullLength, hasDisplayStand, hasJibAndLantern, nightMode, scale: scaleVal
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
    classic_regatta: {
      hullMain: '#2F6FD6', hullLower: '#C93B4B', wood: '#9C6B3F', woodDark: '#6E4726',
      sail: '#FFF6E5', stripe: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C'
    },
    nautical_oak: {
      hullMain: '#8B5A32', hullLower: '#2E6F40', wood: '#B58250', woodDark: '#5A3A22',
      sail: '#F7EEDB', stripe: '#2E6F40', brass: '#E0B054', glow: '#FFB347'
    },
    sunny_marina: {
      hullMain: '#FFF6E5', hullLower: '#2F6FD6', wood: '#A87444', woodDark: '#6E4726',
      sail: '#FFE066', stripe: '#2F6FD6', brass: '#D4A24C', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_regatta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hullL = hullLength * S;
  const halfL = hullL * 0.5;
  const hullW = hullL * 0.42;
  const halfW = hullW * 0.5;
  const hullH = hullL * 0.24;
  const lowerH = hullH * 0.48;
  const upperH = hullH * 0.56;
  const keelH = 0.048 * S;
  const standPlinthH = 0.022 * S;
  const keelBotY = hasDisplayStand ? standPlinthH - 0.004 * S : 0;
  const hullBotY = keelBotY + keelH;
  const deckY = hullBotY + hullH;
  const cabinW = hullW * 0.56;
  const cabinH = 0.072 * S;
  const cabinD = hullL * 0.30;
  const cabinZ = -hullL * 0.07;
  const cabinTopY = deckY + cabinH;
  const mastZ = hullL * 0.13;
  const mastH = hullL * 1.06;
  const mastTopY = deckY + mastH;
  const rMast = 0.014 * S;
  const boomY = cabinTopY + 0.052 * S;
  const boomLen = hullL * 0.58;
  const sailH = mastTopY - boomY - 0.048 * S;

  const L = strictLayout({
    S, hullL, halfL, hullW, halfW, hullH, lowerH, upperH, keelH, standPlinthH,
    keelBotY, hullBotY, deckY, cabinW, cabinH, cabinD, cabinZ, cabinTopY,
    mastZ, mastH, mastTopY, rMast, boomY, boomLen, sailH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matHullMain = makeMat('mat_boat_hull_main', 'primary_surface', {
    color: pal.hullMain, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matHullLower = makeMat('mat_boat_hull_lower', 'secondary_trim', {
    color: pal.hullLower, roughness: 0.46, metalness: 0.04, weathering: 'subtle'
  });
  const matWood = makeMat('mat_boat_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_boat_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matSail = makeMat('mat_boat_sail', 'cloth_accent', {
    color: pal.sail, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_boat_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_boat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_regatta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boat_hull_main) matByName.mat_boat_hull_main.color.set(p.hullMain);
    if (matByName.mat_boat_hull_lower) matByName.mat_boat_hull_lower.color.set(p.hullLower);
    if (matByName.mat_boat_wood) matByName.mat_boat_wood.color.set(p.wood);
    if (matByName.mat_boat_wood_dark) matByName.mat_boat_wood_dark.color.set(p.woodDark);
    if (matByName.mat_boat_sail) matByName.mat_boat_sail.color.set(p.sail);
    if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
    if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
    if (matByName.mat_boat_glow) {
      matByName.mat_boat_glow.color.set(gHex);
      setDayEmissive(matByName.mat_boat_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_boat_glow, gHex, 1.45);
    }
  });

  const hullLowerProfile = [
    [0, 0.0], [0.52, 0.08], [0.88, 0.36], [1.0, 1.0],
    [-1.0, 1.0], [-0.88, 0.36], [-0.52, 0.08]
  ];
  const hullUpperProfile = [
    [0.98, 0.0], [1.07, 0.54], [1.05, 1.0], [0, 1.05],
    [-1.05, 1.0], [-1.07, 0.54], [-0.98, 0.0]
  ];

  const evalBeamFactor = (t) => {
    if (t <= 0.02) return 0.66;
    if (t <= 0.25) return 0.66 + (0.95 - 0.66) * ((t - 0.02) / 0.23);
    if (t <= 0.52) return 0.95 + (1.0 - 0.95) * ((t - 0.25) / 0.27);
    if (t <= 0.80) return 1.0 - (1.0 - 0.70) * ((t - 0.52) / 0.28);
    if (t <= 0.96) return 0.70 - (0.70 - 0.20) * ((t - 0.80) / 0.16);
    return 0.04;
  };
  const hullStationTs = [0.0, 0.14, 0.32, 0.52, 0.74, 0.88, 0.96, 1.0];
  const lowerPath = [
    [0, L.hullBotY + 0.010 * S, -L.halfL],
    [0, L.hullBotY + 0.002 * S, -L.halfL * 0.42],
    [0, L.hullBotY, 0],
    [0, L.hullBotY + 0.006 * S, L.halfL * 0.52],
    [0, L.hullBotY + 0.024 * S, L.halfL]
  ];
  const upperPath = [
    [0, L.hullBotY + L.lowerH - 0.006 * S + 0.010 * S, -L.halfL],
    [0, L.hullBotY + L.lowerH - 0.006 * S + 0.002 * S, -L.halfL * 0.42],
    [0, L.hullBotY + L.lowerH - 0.006 * S, 0],
    [0, L.hullBotY + L.lowerH - 0.006 * S + 0.006 * S, L.halfL * 0.52],
    [0, L.hullBotY + L.lowerH - 0.006 * S + 0.024 * S, L.halfL]
  ];

  const hullLowerGeo = makeLoftSurface(
    lowerPath,
    hullStationTs.map((t) => ({ t, profile: hullLowerProfile, scaleX: L.halfW * evalBeamFactor(t), scaleY: L.lowerH })),
    { tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const hullLowerMesh = markNamedPart(makeMesh('boat_hull_lower', hullLowerGeo, matHullLower));
  animGroup.add(hullLowerMesh);
  hullLowerGeo.dispose();

  const hullUpperGeo = makeLoftSurface(
    upperPath,
    hullStationTs.map((t) => ({ t, profile: hullUpperProfile, scaleX: L.halfW * evalBeamFactor(t), scaleY: L.upperH })),
    { tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const hullUpperMesh = markNamedPart(makeMesh('boat_hull_upper', hullUpperGeo, matHullMain));
  animGroup.add(hullUpperMesh);
  hullUpperGeo.dispose();

  const deckPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const z = -L.halfL * 0.94 + t * L.hullL * 1.88 * 0.5;
    const x = L.halfW * 0.92 * evalBeamFactor(t);
    deckPts.push([x, z]);
  }
  for (let i = 10; i >= 0; i--) {
    const t = i / 10;
    const z = -L.halfL * 0.94 + t * L.hullL * 1.88 * 0.5;
    const x = -L.halfW * 0.92 * evalBeamFactor(t);
    deckPts.push([x, z]);
  }
  const deckGeo = makeBeveledExtrude(deckPts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const deckMesh = markNamedPart(makeMesh('boat_teak_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckY + 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matDeckDecal = makeCanvasDecal('mat_boat_deck_planks', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B58250';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 3;
    for (let x = 16; x < w; x += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(255,246,229,0.22)';
    ctx2d.lineWidth = 2;
    for (let y = 32; y < h; y += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.02, transparent: false });
  mountSurfaceDecal('boat_deck_planks', deckMesh, matDeckDecal, [L.hullW * 0.58, L.hullL * 0.62], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const railPts = hullStationTs.map((t) => {
      const z = -L.halfL + t * L.hullL;
      const sheerY = t < 0.5 ? (1 - t * 2) * 0.010 * S : ((t - 0.5) * 2) * 0.024 * S;
      const x = sx * L.halfW * 1.03 * evalBeamFactor(t);
      return [x, L.deckY + sheerY + 0.008 * S, z];
    });
    const railGeo = makeTaperedTube(railPts, [0.011 * S, 0.012 * S, 0.010 * S], 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    const railMesh = makeMesh(`boat_gunwale_${sideTag}`, railGeo, matWoodDark);
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  const transomCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.68, 0.022 * S, 0.024 * S, 0.007 * S, 2, L.smoothness));
  const transomCap = makeMesh('boat_transom_cap', transomCapGeo, matWoodDark);
  transomCap.position.set(0, L.deckY + 0.014 * S, -L.halfL + 0.008 * S);
  animGroup.add(transomCap);
  transomCapGeo.dispose();

  const keelFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.012 * S], [0.095 * S, 0.012 * S], [0.045 * S, -L.keelH + 0.008 * S], [-0.055 * S, -L.keelH + 0.008 * S]],
    0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const keelFin = markNamedPart(makeMesh('boat_keel_fin', keelFinGeo, matWoodDark));
  keelFin.position.set(0, L.hullBotY, 0.01 * S);
  animGroup.add(keelFin);
  keelFinGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.072 * S], [0.018 * S, -0.058 * S], [0.026 * S, -0.015 * S],
    [0.028 * S, 0.032 * S], [0.018 * S, 0.068 * S], [0, 0.082 * S]
  ], 14);
  bulbGeo.rotateX(Math.PI / 2);
  const keelBulb = makeMesh('boat_keel_bulb', bulbGeo, matBrass);
  keelBulb.scale.set(1.0, 0.62, 1.0);
  keelBulb.position.set(0, L.keelBotY + 0.017 * S, 0.01 * S);
  animGroup.add(keelBulb);
  bulbGeo.dispose();

  const cabinGeo = makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.016 * S, 2, L.smoothness, 0.88);
  const cabinMesh = markNamedPart(makeMesh('boat_cabin_house', cabinGeo, matWood));
  cabinMesh.position.set(0, L.deckY + L.cabinH * 0.5 + 0.004 * S, L.cabinZ);
  animGroup.add(cabinMesh);
  cabinGeo.dispose();

  const cabinRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.98, 0.020 * S, L.cabinD * 1.04, 0.009 * S, 2, L.smoothness));
  const cabinRoof = markNamedPart(makeMesh('boat_cabin_roof', cabinRoofGeo, matHullMain));
  cabinRoof.position.set(0, L.cabinTopY + 0.006 * S, L.cabinZ);
  animGroup.add(cabinRoof);
  cabinRoofGeo.dispose();

  const portholeRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
  const portholeLensGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.008 * S, 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [pi, pz] of [[1, L.cabinZ + L.cabinD * 0.22], [2, L.cabinZ - L.cabinD * 0.20]]) {
      const pRing = makeMesh(`boat_porthole_${sideTag}_${pi}`, portholeRingGeo, matBrass);
      pRing.rotation.y = Math.PI / 2;
      pRing.position.set(sx * (L.cabinW * 0.47), L.deckY + L.cabinH * 0.54, pz);
      animGroup.add(pRing);

      const pLens = makeMesh(`boat_porthole_glow_${sideTag}_${pi}`, portholeLensGeo, matGlow, false);
      pLens.rotation.z = Math.PI / 2;
      pLens.position.set(sx * (L.cabinW * 0.46), L.deckY + L.cabinH * 0.54, pz);
      animGroup.add(pLens);
    }

    const grabRail = makeStrutBetween(
      `boat_cabin_rail_${sideTag}`,
      [sx * (L.cabinW * 0.36), L.cabinTopY + 0.024 * S, L.cabinZ + L.cabinD * 0.34],
      [sx * (L.cabinW * 0.36), L.cabinTopY + 0.024 * S, L.cabinZ - L.cabinD * 0.34],
      0.0045 * S, matBrass, { parent: animGroup }
    );
    for (const [si, sz] of [[1, L.cabinZ + L.cabinD * 0.30], [2, L.cabinZ - L.cabinD * 0.30]]) {
      makeStrutBetween(
        `boat_rail_post_${sideTag}_${si}`,
        [sx * (L.cabinW * 0.36), L.cabinTopY + 0.008 * S, sz],
        [sx * (L.cabinW * 0.36), L.cabinTopY + 0.024 * S, sz],
        0.004 * S, matBrass, { embed: 0.004 * S, parent: animGroup }
      );
    }
    void grabRail;
  }
  portholeRingGeo.dispose();
  portholeLensGeo.dispose();

  const cabinDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.36, L.cabinH * 0.72, 0.014 * S, 0.005 * S, 1, 2.8));
  const cabinDoor = makeMesh('boat_cabin_aft_door', cabinDoorGeo, matWoodDark);
  cabinDoor.position.set(0, L.deckY + L.cabinH * 0.40, L.cabinZ - L.cabinD * 0.48);
  animGroup.add(cabinDoor);
  cabinDoorGeo.dispose();

  const benchGeo = makeRoundedBox(L.hullW * 0.58, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.5);
  const aftBench = makeMesh('boat_cockpit_bench', benchGeo, matWoodDark);
  aftBench.position.set(0, L.deckY + 0.022 * S, -L.halfL * 0.66);
  animGroup.add(aftBench);
  benchGeo.dispose();

  const ropeGeo = new THREE.TorusGeometry(0.024 * S, 0.0075 * S, 8, 16);
  const foreRope = makeMesh('boat_foredeck_rope', ropeGeo, matSail);
  foreRope.rotation.x = Math.PI / 2;
  foreRope.position.set(L.halfW * 0.30, L.deckY + 0.020 * S, L.halfL * 0.44);
  animGroup.add(foreRope);
  ropeGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cleat = makeMesh(`boat_cleat_${sideTag}`, cleatGeo, matBrass);
    cleat.position.set(sx * (L.halfW * 0.64), L.deckY + 0.022 * S, -L.halfL * 0.58);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const lifeRingGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 16);
  const lifeRing = markNamedPart(makeMesh('boat_life_ring', lifeRingGeo, matSail));
  lifeRing.rotation.y = Math.PI / 2;
  lifeRing.position.set(-(L.cabinW * 0.48 + 0.010 * S), L.deckY + L.cabinH * 0.56, L.cabinZ);
  animGroup.add(lifeRing);
  lifeRingGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(0.0108 * S, 0.003 * S, 6, 10);
  for (const [bi, ang] of [[1, 0], [2, Math.PI / 2], [3, Math.PI], [4, -Math.PI / 2]]) {
    const strap = makeMesh(`boat_life_ring_band_${bi}`, bandGeo, matStripe);
    strap.position.set(
      -(L.cabinW * 0.48 + 0.010 * S),
      L.deckY + L.cabinH * 0.56 + Math.sin(ang) * 0.032 * S,
      L.cabinZ + Math.cos(ang) * 0.032 * S
    );
    strap.rotation.x = ang;
    animGroup.add(strap);
  }
  bandGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rMast * 1.15, -0.020 * S], [L.rMast, 0.08 * S],
    [L.rMast * 0.82, L.mastH * 0.62], [L.rMast * 0.58, L.mastH], [0, L.mastH]
  ], 12);
  const mastMesh = markNamedPart(makeMesh('boat_main_mast', mastGeo, matWood));
  mastMesh.position.set(0, L.deckY, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const mastCollarGeo = makeLatheProfile([
    [0, 0], [L.rMast * 1.85, 0], [L.rMast * 1.65, 0.016 * S], [L.rMast * 1.25, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const mastCollar = makeMesh('boat_mast_collar', mastCollarGeo, matBrass);
  mastCollar.position.set(0, L.deckY + 0.006 * S, L.mastZ);
  animGroup.add(mastCollar);
  mastCollarGeo.dispose();

  const spreaderY = L.deckY + L.mastH * 0.60;
  const spreaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, 0.011 * S, 0.013 * S, 0.004 * S, 1, 2.8));
  const spreader = makeMesh('boat_mast_spreader', spreaderGeo, matWoodDark);
  spreader.position.set(0, spreaderY, L.mastZ);
  animGroup.add(spreader);
  spreaderGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rMast * 0.95, 0.004 * S], [L.rMast * 1.28, 0.015 * S], [L.rMast * 0.95, 0.026 * S], [0, 0.032 * S]
  ], 10);
  const mastFinial = makeMesh('boat_mast_finial', finialGeo, matBrass);
  mastFinial.position.set(0, L.mastTopY - 0.004 * S, L.mastZ);
  animGroup.add(mastFinial);
  finialGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const chainX = sx * L.halfW * 0.94 * evalBeamFactor(0.56);
    makeStrutBetween(
      `boat_shroud_upper_${sideTag}`,
      [0, L.mastTopY - 0.04 * S, L.mastZ],
      [sx * L.hullW * 0.34, spreaderY, L.mastZ],
      0.0028 * S, matBrass, { embed: 0.005 * S, parent: animGroup }
    );
    makeStrutBetween(
      `boat_shroud_lower_${sideTag}`,
      [sx * L.hullW * 0.34, spreaderY, L.mastZ],
      [chainX, L.deckY + 0.010 * S, L.mastZ - 0.02 * S],
      0.0028 * S, matBrass, { embed: 0.006 * S, parent: animGroup }
    );
  }
  makeStrutBetween(
    'boat_backstay',
    [0, L.mastTopY - 0.03 * S, L.mastZ],
    [0, L.deckY + 0.018 * S, -L.halfL + 0.015 * S],
    0.0026 * S, matBrass, { embed: 0.006 * S, parent: animGroup }
  );

  const makeSailArcProfile = (belly, halfThick) => [
    [0.0, halfThick],
    [0.25, belly * 0.72 + halfThick],
    [0.55, belly + halfThick],
    [0.82, belly * 0.58 + halfThick],
    [1.0, 0.0],
    [0.82, belly * 0.58 - halfThick],
    [0.55, belly - halfThick],
    [0.25, belly * 0.72 - halfThick],
    [0.0, -halfThick]
  ];

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [0, L.boomY, L.mastZ - L.rMast * 0.8], {
    role: 'sail_boom',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-55, 55] }
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0, 0.16, 0] });

  const boomSparGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0.005 * S], [0.011 * S, L.boomLen * 0.5], [0.008 * S, L.boomLen], [0, L.boomLen]
  ], 10);
  boomSparGeo.rotateX(-Math.PI / 2);
  const boomSpar = markNamedPart(makeMesh('boat_boom_spar', boomSparGeo, matWood));
  boomOffset.add(boomSpar);
  boomSparGeo.dispose();

  const gooseneckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const gooseneck = makeMesh('boat_boom_gooseneck', gooseneckGeo, matBrass);
  gooseneck.position.set(0, 0, -0.006 * S);
  boomOffset.add(gooseneck);
  gooseneckGeo.dispose();

  const mainSailStations = [0.0, 0.22, 0.48, 0.75, 1.0].map((t) => {
    const chord = L.boomLen * 0.93 * (1 - t * 0.94);
    const belly = Math.sin(t * Math.PI) * 0.042 * S + 0.008 * S * (1 - t);
    return { t, profile: makeSailArcProfile(belly, 0.0032 * S), scaleX: chord, scaleY: 1.0 };
  });
  const mainSailGeo = makeLoftSurface(
    [[0, 0.010 * S, -0.004 * S], [0, L.sailH * 0.5, -0.004 * S], [0, L.sailH, -0.004 * S]],
    mainSailStations,
    { tubularSeg: 14, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true }
  );
  const mainSailMesh = markNamedPart(makeMesh('boat_mainsail', mainSailGeo, matSail));
  boomOffset.add(mainSailMesh);
  mainSailGeo.dispose();

  const stripeStations = [0.0, 0.5, 1.0].map((t) => {
    const u = 0.24 + t * 0.14;
    const chord = L.boomLen * 0.93 * (1 - u * 0.94) + 0.003 * S;
    const belly = Math.sin(u * Math.PI) * 0.042 * S + 0.008 * S * (1 - u);
    return { t, profile: makeSailArcProfile(belly, 0.0046 * S), scaleX: chord, scaleY: 1.0 };
  });
  const mainStripeGeo = makeLoftSurface(
    [[0, L.sailH * 0.24, -0.004 * S], [0, L.sailH * 0.31, -0.004 * S], [0, L.sailH * 0.38, -0.004 * S]],
    stripeStations,
    { tubularSeg: 6, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
  );
  const mainStripe = makeMesh('boat_mainsail_stripe', mainStripeGeo, matStripe);
  boomOffset.add(mainStripe);
  mainStripeGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rMast * 1.32, 0.0028 * S, 6, 12);
  for (const [hi, frac] of [[1, 0.16], [2, 0.38], [3, 0.60], [4, 0.82]]) {
    const hoop = makeMesh(`boat_mast_hoop_${hi}`, hoopGeo, matBrass);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, L.boomY + L.sailH * frac, L.mastZ);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.mastTopY - 0.026 * S, L.mastZ - L.rMast * 0.5], {
    role: 'flag_wave',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-35, 35], z: [-15, 15] }
  }));
  const pennantGeo = makeSubdividedSheet(0.042 * S, 0.135 * S, 0.0045 * S, {
    segX: 2, segY: 8, bottomWidthRatio: 1.0, topWidthRatio: 0.08, centered: false
  });
  pennantGeo.rotateZ(Math.PI / 2);
  pennantGeo.rotateY(-Math.PI / 2);
  bindAutoSkinByAxis('boat_masthead_pennant', pennantGeo, matStripe, {
    boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: flagPivot
  });
  pennantGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.hullBotY + 0.024 * S, -L.halfL + 0.004 * S], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, -0.14, 0] });

  const rudderDrop = Math.max(0.036 * S, L.hullBotY - L.keelBotY + 0.012 * S);
  const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.008 * S, L.hullH * 0.62], [-0.026 * S, L.hullH * 0.42], [-0.056 * S, -rudderDrop * 0.72], [-0.018 * S, -rudderDrop * 0.82], [0.008 * S, -rudderDrop * 0.40]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rudderMesh = markNamedPart(makeMesh('boat_rudder_blade', rudderGeo, matWoodDark));
  rudderOffset.add(rudderMesh);
  rudderGeo.dispose();

  const tillerGeo = makeTaperedTube(
    [[0, L.hullH * 0.62, -0.004 * S], [0, L.hullH * 0.74, 0.035 * S], [0, L.hullH * 0.76, 0.115 * S]],
    [0.0085 * S, 0.0075 * S, 0.006 * S], 10, 8
  );
  const tillerMesh = makeMesh('boat_rudder_tiller', tillerGeo, matWood);
  rudderOffset.add(tillerMesh);
  tillerGeo.dispose();

  const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.8));
  for (const [gi, gy] of [[1, 0.012 * S], [2, L.hullH * 0.36]]) {
    const pintle = makeMesh(`boat_rudder_hinge_${gi}`, pintleGeo, matBrass);
    pintle.position.set(0, gy, -0.004 * S);
    rudderOffset.add(pintle);
  }
  pintleGeo.dispose();

  const rigColliderTargets = [mastMesh, boomSpar, mainSailMesh];
  const hullColliderTargets = [hullLowerMesh, hullUpperMesh, cabinMesh];

  if (hasJibAndLantern) {
    const bowspritBaseY = L.deckY + 0.024 * S;
    const bowspritBaseZ = L.halfL * 0.74;
    const bowspritTipY = L.deckY + 0.056 * S;
    const bowspritTipZ = L.halfL + 0.125 * S;
    const bowspritMesh = markNamedPart(makeStrutBetween(
      'boat_bowsprit',
      [0, bowspritBaseY, bowspritBaseZ],
      [0, bowspritTipY, bowspritTipZ],
      [0.011 * S, 0.007 * S], matWood, { embedA: 0.012 * S, parent: animGroup }
    ));
    rigColliderTargets.push(bowspritMesh);

    const jibHeadY = L.mastTopY - 0.08 * S;
    const jibHeadZ = L.mastZ + L.rMast;
    const jibFootLen = (bowspritTipZ - jibHeadZ) * 0.88;
    const jibStations = [0.0, 0.32, 0.66, 1.0].map((t) => {
      const chord = jibFootLen * (1 - t * 0.94);
      const belly = Math.sin(t * Math.PI) * 0.028 * S + 0.006 * S * (1 - t);
      return { t, profile: makeSailArcProfile(belly, 0.0028 * S), scaleX: chord, scaleY: 1.0 };
    });
    const jibPath = [
      [0, bowspritTipY + 0.010 * S, bowspritTipZ - 0.012 * S],
      [0, (bowspritTipY + jibHeadY) * 0.5, (bowspritTipZ + jibHeadZ) * 0.5],
      [0, jibHeadY, jibHeadZ]
    ];
    const jibGeo = makeLoftSurface(jibPath, jibStations, {
      tubularSeg: 12, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const jibMesh = markNamedPart(makeMesh('boat_jib_sail', jibGeo, matSail));
    animGroup.add(jibMesh);
    jibGeo.dispose();
    rigColliderTargets.push(jibMesh);

    makeStrutBetween(
      'boat_forestay',
      [0, jibHeadY + 0.015 * S, L.mastZ],
      [0, bowspritTipY, bowspritTipZ - 0.004 * S],
      0.0026 * S, matBrass, { embed: 0.005 * S, parent: animGroup }
    );

    const lanternY = L.deckY + 0.042 * S;
    const lanternZ = L.halfL * 0.64;
    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const lanternBase = makeMesh('boat_bow_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, lanternY - 0.018 * S, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCoreGeo = new THREE.OctahedronGeometry(0.010 * S, 0);
    const lanternCore = makeMesh('boat_bow_lantern_glow', lanternCoreGeo, matGlow, false);
    lanternCore.position.set(0, lanternY + 0.006 * S, lanternZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.024 * S, 10);
    const lanternGlass = makeMesh('boat_bow_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, lanternY + 0.006 * S, lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.019 * S, 0], [0.014 * S, 0.010 * S], [0.005 * S, 0.018 * S], [0, 0.020 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('boat_bow_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternY + 0.017 * S, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();
  }

  if (hasDisplayStand) {
    const plinthW = L.hullW * 0.92;
    const plinthD = L.hullL * 0.56;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.standPlinthH, plinthD, 0.007 * S, 2, L.smoothness));
    const plinthMesh = markNamedPart(makeMesh('boat_stand_plinth', plinthGeo, matWoodDark));
    plinthMesh.position.set(0, L.standPlinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();
    hullColliderTargets.push(plinthMesh);

    const cradlePts = [
      [-L.halfW * 0.62, 0.0], [L.halfW * 0.62, 0.0],
      [L.halfW * 0.66, L.keelH + 0.032 * S], [L.halfW * 0.44, L.keelH + 0.032 * S],
      [L.halfW * 0.28, L.keelH - 0.002 * S], [-L.halfW * 0.28, L.keelH - 0.002 * S],
      [-L.halfW * 0.44, L.keelH + 0.032 * S], [-L.halfW * 0.66, L.keelH + 0.032 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    for (const [ci, cz] of [[1, -L.halfL * 0.36], [2, L.halfL * 0.34]]) {
      const cradle = makeMesh(`boat_stand_cradle_${ci}`, cradleGeo, matWoodDark);
      cradle.position.set(0, L.standPlinthH - 0.006 * S, cz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_boat_stand_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3A22';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#3A2312';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('S.S. BREEZE', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.52, transparent: false });
    mountSurfaceDecal('boat_stand_nameplate', plinthMesh, matPlaque, [plinthW * 0.52, L.standPlinthH * 0.72], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.deckY + 0.018 * S, -L.halfL * 0.66], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cabinTopY + 0.016 * S, L.cabinZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullColliderTargets, {
    name: 'col_sailboat_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rigColliderTargets, {
    name: 'col_sailboat_rig',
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