// Asset: toy_sailboat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Handcrafted wooden toy sailboat with billowing lofted sails, swinging boom/rudder pivots,
// skinned masthead pennant, brass cabin lantern glow, and optional oak display cradle.

export const meta = {
  id: 'toy_sailboat',
  name: 'Toy Sailboat',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'decorative_prop', 'customizable_colorway'],
  sceneTags: ['toy', 'sailboat', 'boat', 'nautical', 'cozy', 'wood', 'fishing', 'pond'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Aft cockpit well for miniature figures, cargo, or cozy props',
    top_stack: 'Deckhouse roof center for tiny figurines or perched sea birds',
    slot_1: 'Foredeck mount for miniature anchor, bell, or lantern prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_classic',
      options: ['nautical_classic', 'sunlit_birch', 'harbor_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sailTrim: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
      max: 1.0,
      step: 0.05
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
      label: 'Nautical Classic',
      values: { colorway: 'nautical_classic', accentColor: '', mastHeight: 0.62, hasDisplayStand: true, sailTrim: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pond Runner Mini',
      values: { colorway: 'sunlit_birch', accentColor: '', mastHeight: 0.46, hasDisplayStand: false, sailTrim: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tall-Mast Yacht',
      values: { colorway: 'harbor_mint', accentColor: '', mastHeight: 0.78, hasDisplayStand: true, sailTrim: 0.55, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Harbor Lantern Glow',
      values: { colorway: 'nautical_classic', accentColor: '#FF9E2C', mastHeight: 0.66, hasDisplayStand: true, sailTrim: -0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Keel-Down Racer',
      values: { colorway: 'harbor_mint', accentColor: '#00E5FF', mastHeight: 0.74, hasDisplayStand: false, sailTrim: -0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fishing_dock_post',
    'cozy_brass_ship_lantern',
    'miniature_wooden_rowboat',
    'nautical_glass_buoy_float'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_classic', 'sunlit_birch', 'harbor_mint'], 'nautical_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.46, 0.78, 0.62);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const sailTrim = clamp(options.sailTrim, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasDisplayStand, sailTrim, nightMode, scale: scaleVal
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
    nautical_classic: {
      hull: '#2B5B9A', stripe: '#C93B4B', deck: '#B88450', darkWood: '#6E4726',
      sail: '#FFF6E5', sailStripe: '#C93B4B', brass: '#D4A24C', rope: '#C9A878', glow: '#FF9E2C', label: 'S.S. MINNOW'
    },
    sunlit_birch: {
      hull: '#E8CFA8', stripe: '#2F6FD6', deck: '#C89B65', darkWood: '#7A4F2B',
      sail: '#FFF9EE', sailStripe: '#2F6FD6', brass: '#D9A94E', rope: '#BCA074', glow: '#FFB347', label: 'SUNBEAM'
    },
    harbor_mint: {
      hull: '#4EA392', stripe: '#E86A58', deck: '#B58352', darkWood: '#5D3C22',
      sail: '#F8F4EA', sailStripe: '#E86A58', brass: '#D4A24C', rope: '#C4A67C', glow: '#FF9E2C', label: 'SEABIRD'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hullLen = 0.64 * S;
  const halfL = hullLen * 0.5;
  const hullBeam = 0.23 * S;
  const halfB = hullBeam * 0.5;
  const hullDepth = 0.135 * S;
  const keelDrop = 0.105 * S;
  const rBulb = 0.022 * S;
  const standBaseH = 0.038 * S;
  const standLift = hasDisplayStand ? standBaseH + 0.016 * S : 0;
  const hullBotY = standLift + keelDrop + rBulb;
  const deckY = hullBotY + hullDepth;
  const mastZ = 0.045 * S;
  const mastH = mastHeight * S;
  const mastTopY = deckY + mastH;
  const rMast = 0.0135 * S;
  const boomY = deckY + 0.115 * S;
  const boomLen = 0.315 * S;
  const bowspritLen = 0.155 * S;
  const bowspritTipY = deckY + 0.062 * S;
  const bowspritTipZ = halfL + bowspritLen * 0.86;
  const cabinW = 0.135 * S;
  const cabinH = 0.064 * S;
  const cabinD = 0.165 * S;
  const cabinZ = -0.095 * S;
  const rudderHingeY = hullBotY + 0.028 * S;
  const rudderHingeZ = -halfL + 0.012 * S;

  const L = strictLayout({
    S, hullLen, halfL, hullBeam, halfB, hullDepth, keelDrop, rBulb,
    standBaseH, standLift, hullBotY, deckY, mastZ, mastH, mastTopY,
    rMast, boomY, boomLen, bowspritLen, bowspritTipY, bowspritTipZ,
    cabinW, cabinH, cabinD, cabinZ, rudderHingeY, rudderHingeZ,
    hasDisplayStand: hasDisplayStand ? 1 : 0
  });

  const matHull = makeMat('mat_hull_paint', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.36
  });
  const matStripe = makeMat('mat_hull_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.04, clearcoat: 0.18
  });
  const matDeck = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.deck, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
  });
  const matSail = makeMat('mat_sail_cloth', 'cloth_accent', {
    color: pal.sail, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matSailStripe = makeMat('mat_sail_stripe', 'cloth_accent', {
    color: pal.sailStripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBrass = makeMat('mat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_cabin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hull_paint) matByName.mat_hull_paint.color.set(p.hull);
    if (matByName.mat_hull_stripe) matByName.mat_hull_stripe.color.set(p.stripe);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.deck);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sail_cloth) matByName.mat_sail_cloth.color.set(p.sail);
    if (matByName.mat_sail_stripe) matByName.mat_sail_stripe.color.set(p.sailStripe);
    if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
    if (matByName.mat_rope) matByName.mat_rope.color.set(p.rope);
    if (matByName.mat_cabin_glow) {
      matByName.mat_cabin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cabin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cabin_glow, gHex, 1.45);
    }
  });

  const hullProfile = [
    [0, -0.50], [0.34, -0.46], [0.74, -0.28], [0.96, 0.04],
    [1.00, 0.44], [0.92, 0.50], [0, 0.48],
    [-0.92, 0.50], [-1.00, 0.44], [-0.96, 0.04], [-0.74, -0.28], [-0.34, -0.46]
  ];
  const hullCenterY = L.hullBotY + L.hullDepth * 0.5;
  const hullPath = [
    [0, hullCenterY + 0.012 * S, -L.halfL],
    [0, hullCenterY + 0.002 * S, -L.halfL * 0.55],
    [0, hullCenterY, 0],
    [0, hullCenterY + 0.008 * S, L.halfL * 0.48],
    [0, hullCenterY + 0.022 * S, L.halfL * 0.85],
    [0, hullCenterY + 0.032 * S, L.halfL]
  ];
  const hullStations = [
    { t: 0.0, profile: hullProfile, scaleX: L.halfB * 0.64, scaleY: L.hullDepth * 0.82 },
    { t: 0.22, profile: hullProfile, scaleX: L.halfB * 0.92, scaleY: L.hullDepth * 0.96 },
    { t: 0.48, profile: hullProfile, scaleX: L.halfB * 1.00, scaleY: L.hullDepth * 1.00 },
    { t: 0.72, profile: hullProfile, scaleX: L.halfB * 0.82, scaleY: L.hullDepth * 0.95 },
    { t: 0.90, profile: hullProfile, scaleX: L.halfB * 0.38, scaleY: L.hullDepth * 0.88 },
    { t: 1.0, profile: hullProfile, scaleX: L.halfB * 0.05, scaleY: L.hullDepth * 0.72 }
  ];
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('boat_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const evalHullHalfW = (u) => {
    if (u <= 0.22) return L.halfB * (0.64 + (0.92 - 0.64) * (u / 0.22));
    if (u <= 0.48) return L.halfB * (0.92 + (1.0 - 0.92) * ((u - 0.22) / 0.26));
    if (u <= 0.72) return L.halfB * (1.0 - (1.0 - 0.82) * ((u - 0.48) / 0.24));
    if (u <= 0.90) return L.halfB * (0.82 - (0.82 - 0.38) * ((u - 0.72) / 0.18));
    return L.halfB * (0.38 - (0.38 - 0.05) * ((u - 0.90) / 0.10));
  };
  const evalSheerY = (u) => {
    const sheer = u < 0.45 ? (1 - u / 0.45) * 0.012 * S : ((u - 0.45) / 0.55) * 0.032 * S;
    const depthScale = u < 0.22 ? 0.82 + 0.14 * (u / 0.22) : u < 0.72 ? 0.98 : 0.95 - 0.23 * ((u - 0.72) / 0.28);
    return hullCenterY + sheer + L.hullDepth * depthScale * 0.48;
  };

  const deckPts = [];
  const deckSamples = 7;
  for (let i = 0; i <= deckSamples; i++) {
    const u = i / deckSamples;
    const z = -L.halfL * 0.94 + u * (L.hullLen * 0.92);
    const w = evalHullHalfW(u) * 0.86;
    deckPts.push([w, z]);
  }
  for (let i = deckSamples; i >= 0; i--) {
    const u = i / deckSamples;
    const z = -L.halfL * 0.94 + u * (L.hullLen * 0.92);
    const w = evalHullHalfW(u) * 0.86;
    deckPts.push([-w, z]);
  }
  const deckGeo = makeBeveledExtrude(deckPts, 0.016 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const deckMesh = markNamedPart(makeMesh('boat_teak_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY + 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    const railPts = [];
    const stripePts = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const z = -L.halfL * 0.98 + u * (L.hullLen * 0.97);
      const xW = evalHullHalfW(u);
      const yTop = evalSheerY(u);
      railPts.push([side * (xW + 0.002 * S), yTop + 0.005 * S, z]);
      stripePts.push([side * (xW * 0.97 + 0.003 * S), yTop - L.hullDepth * 0.34, z]);
    }
    const railGeo = makeTaperedTube(railPts, 0.010 * S, 16, 8, { profile: 'd_trim', normalHint: [side, 0.4, 0] });
    animGroup.add(makeMesh(`boat_gunwale_${tag}`, railGeo, matDarkWood));
    railGeo.dispose();

    const stripeGeo = makeTaperedTube(stripePts, 0.0085 * S, 16, 6, { profile: 'strap', aspect: 0.45, normalHint: [side, 0, 0] });
    animGroup.add(makeMesh(`boat_waterline_stripe_${tag}`, stripeGeo, matStripe));
    stripeGeo.dispose();
  }

  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.025 * S], [0.095 * S, 0.025 * S], [0.042 * S, -L.keelDrop], [-0.068 * S, -L.keelDrop]],
    0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const keelMesh = markNamedPart(makeMesh('boat_fin_keel', keelGeo, matDarkWood));
  keelMesh.position.set(0, L.hullBotY + 0.006 * S, -0.012 * S);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.085 * S], [0.009 * S, -0.072 * S], [0.018 * S, -0.040 * S],
    [L.rBulb, 0], [0.020 * S, 0.042 * S], [0.010 * S, 0.068 * S], [0, 0.078 * S]
  ], 14);
  bulbGeo.rotateX(Math.PI / 2);
  const bulbMesh = markNamedPart(makeMesh('boat_keel_bulb', bulbGeo, matBrass));
  bulbMesh.position.set(0, L.hullBotY - L.keelDrop, -0.012 * S);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  if (hasDisplayStand) {
    const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.standBaseH, 0.34 * S, 0.010 * S, 2, roleProfile.smoothness));
    const standBase = markNamedPart(makeMesh('display_stand_base', standBaseGeo, matDarkWood));
    standBase.position.set(0, L.standBaseH * 0.5, -0.01 * S);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    for (const [ci, cz, halfGap] of [[1, -0.115 * S, 0.036 * S], [2, 0.105 * S, 0.034 * S]]) {
      const cradleH = L.hullBotY - L.standBaseH + 0.042 * S;
      const cradlePts = [
        [-0.095 * S, 0], [0.095 * S, 0], [0.086 * S, cradleH],
        [halfGap, cradleH - 0.032 * S], [0, cradleH - 0.046 * S], [-halfGap, cradleH - 0.032 * S],
        [-0.086 * S, cradleH]
      ];
      const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.022 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
      }));
      const cradle = makeMesh(`display_stand_cradle_${ci}`, cradleGeo, matDeck);
      cradle.position.set(0, L.standBaseH - 0.004 * S, cz);
      animGroup.add(cradle);
      cradleGeo.dispose();
    }

    const matPlaqueDecal = makeCanvasDecal('mat_stand_nameplate', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B88934';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C14';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#2B1B08';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.label, w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45, transparent: false });
    mountSurfaceDecal('stand_nameplate_decal', standBase, matPlaqueDecal, [0.145 * S, 0.026 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const cabinGeo = makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.012 * S, 2, 2.35, 0.92);
  const cabinMesh = markNamedPart(makeMesh('boat_deckhouse', cabinGeo, matSail));
  cabinMesh.position.set(0, L.deckY + L.cabinH * 0.5 - 0.004 * S, L.cabinZ);
  animGroup.add(cabinMesh);
  cabinGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.016 * S, 0.018 * S, L.cabinD + 0.016 * S, 0.007 * S, 2, 2.4));
  const roofMesh = markNamedPart(makeMesh('boat_cabin_roof', roofGeo, matDarkWood));
  roofMesh.position.set(0, L.deckY + L.cabinH + 0.002 * S, L.cabinZ);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const hatchGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const hatchMesh = makeMesh('boat_cabin_hatch', hatchGeo, matDeck);
  hatchMesh.position.set(0, L.deckY + L.cabinH * 0.44, L.cabinZ - L.cabinD * 0.5 - 0.002 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rPorthole = 0.015 * S;
  const portholeRimGeo = new THREE.TorusGeometry(rPorthole, 0.0038 * S, 8, 14);
  const portholePaneGeo = makeLatheProfile([[0, 0], [rPorthole * 0.88, 0], [rPorthole * 0.88, 0.006 * S], [0, 0.006 * S]], 12);
  portholePaneGeo.rotateZ(Math.PI / 2);
  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    for (const [pi, pz] of [[1, L.cabinZ - 0.036 * S], [2, L.cabinZ + 0.036 * S]]) {
      const rim = makeMesh(`cabin_porthole_rim_${tag}_${pi}`, portholeRimGeo, matBrass);
      rim.rotation.y = Math.PI / 2;
      rim.position.set(side * (L.cabinW * 0.49), L.deckY + L.cabinH * 0.52, pz);
      animGroup.add(rim);

      const pane = makeMesh(`cabin_porthole_glow_${tag}_${pi}`, portholePaneGeo, matGlow, false);
      pane.position.set(side * (L.cabinW * 0.48), L.deckY + L.cabinH * 0.52, pz);
      animGroup.add(pane);
    }
  }
  portholeRimGeo.dispose();
  portholePaneGeo.dispose();

  const buoyGeo = new THREE.TorusGeometry(0.025 * S, 0.0075 * S, 8, 16);
  const buoyMesh = markNamedPart(makeMesh('boat_lifebuoy', buoyGeo, matStripe));
  buoyMesh.rotation.set(0.12, Math.PI / 2, 0);
  buoyMesh.position.set(L.cabinW * 0.5 + 0.010 * S, L.deckY + L.cabinH * 0.50, L.cabinZ - 0.004 * S);
  animGroup.add(buoyMesh);
  buoyGeo.dispose();

  const lanternX = -L.cabinW * 0.34;
  const lanternZ = L.cabinZ + L.cabinD * 0.32;
  const lanternBaseY = L.deckY + L.cabinH + 0.010 * S;
  const lanternBaseGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.008 * S], [0, 0.008 * S]], 10);
  const lanternBase = markNamedPart(makeMesh('boat_deck_lantern_base', lanternBaseGeo, matBrass));
  lanternBase.position.set(lanternX, lanternBaseY, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCoreGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
  const lanternCore = makeMesh('boat_deck_lantern_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(lanternX, lanternBaseY + 0.022 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, 0.014 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const lanternGlass = makeMesh('boat_deck_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternBaseY + 0.008 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.012 * S, 0.010 * S], [0.005 * S, 0.016 * S], [0, 0.018 * S]
  ], 10);
  const lanternCap = makeMesh('boat_deck_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternBaseY + 0.035 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
  const coilMesh = makeMesh('foredeck_rope_coil', coilGeo, matRope);
  coilMesh.rotation.set(Math.PI / 2, 0, (rand() - 0.5) * 0.4);
  coilMesh.position.set(0.028 * S, L.deckY + 0.016 * S, L.halfL * 0.54);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, -0.025 * S], [L.rMast * 1.12, -0.025 * S], [L.rMast, 0.08 * S],
    [L.rMast * 0.78, L.mastH * 0.55], [L.rMast * 0.52, L.mastH], [0, L.mastH]
  ], 12);
  const mastMesh = markNamedPart(makeMesh('boat_main_mast', mastGeo, matDeck));
  mastMesh.position.set(0, L.deckY, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const mastCollarGeo = makeLatheProfile([
    [0, 0], [L.rMast * 1.65, 0], [L.rMast * 1.50, 0.020 * S], [L.rMast * 1.25, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const mastCollar = makeMesh('mast_deck_collar', mastCollarGeo, matBrass);
  mastCollar.position.set(0, L.deckY + 0.008 * S, L.mastZ);
  animGroup.add(mastCollar);
  mastCollarGeo.dispose();

  const finialGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const finialMesh = makeMesh('mast_finial_ball', finialGeo, matBrass);
  finialMesh.position.set(0, L.mastTopY + 0.008 * S, L.mastZ);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const spreaderY = L.deckY + L.mastH * 0.60;
  const spreaderHalfW = 0.072 * S;
  animGroup.add(makeStrutBetween(
    'mast_spreader_bar',
    [-spreaderHalfW, spreaderY, L.mastZ],
    [spreaderHalfW, spreaderY, L.mastZ],
    0.0055 * S, matDeck, { embed: 0.006 * S, radialSeg: 8 }
  ));

  const bowspritGeo = makeTaperedTube(
    [[0, L.deckY + 0.018 * S, L.halfL * 0.72], [0, L.bowspritTipY, L.bowspritTipZ]],
    [0.011 * S, 0.0065 * S], 8, 8
  );
  const bowspritMesh = markNamedPart(makeMesh('boat_bowsprit', bowspritGeo, matDarkWood));
  animGroup.add(bowspritMesh);
  bowspritGeo.dispose();

  const rRope = 0.0034 * S;
  const stayTopY = L.mastTopY - 0.028 * S;
  animGroup.add(makeStrutBetween('rigging_forestay', [0, stayTopY, L.mastZ], [0, L.bowspritTipY, L.bowspritTipZ - 0.008 * S], rRope, matRope, { embed: 0.008 * S, radialSeg: 6 }));
  animGroup.add(makeStrutBetween('rigging_backstay', [0, stayTopY, L.mastZ], [0, L.deckY + 0.016 * S, -L.halfL * 0.92], rRope, matRope, { embed: 0.008 * S, radialSeg: 6 }));
  animGroup.add(makeStrutBetween('rigging_bobstay', [0, L.bowspritTipY - 0.004 * S, L.bowspritTipZ - 0.014 * S], [0, L.hullBotY + L.hullDepth * 0.42, L.halfL * 0.88], rRope, matRope, { embed: 0.008 * S, radialSeg: 6 }));

  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    const deckChainX = side * (L.halfB * 0.86);
    animGroup.add(makeStrutBetween(`rigging_shroud_upper_${tag}`, [0, stayTopY, L.mastZ], [side * spreaderHalfW, spreaderY, L.mastZ], rRope, matRope, { embed: 0.006 * S, radialSeg: 6 }));
    animGroup.add(makeStrutBetween(`rigging_shroud_lower_${tag}`, [side * spreaderHalfW, spreaderY, L.mastZ], [deckChainX, L.deckY + 0.010 * S, L.mastZ - 0.015 * S], rRope, matRope, { embed: 0.008 * S, radialSeg: 6 }));
  }

  const buildBillowSlice = (vStart, vEnd, billowAmp, thick) => {
    const pts = [];
    const segs = 6;
    for (let i = 0; i <= segs; i++) {
      const f = i / segs;
      const v = vStart + (vEnd - vStart) * f;
      const b = billowAmp * Math.sin(Math.PI * f);
      pts.push([b + thick * 0.5, v]);
    }
    for (let i = segs; i >= 0; i--) {
      const f = i / segs;
      const v = vStart + (vEnd - vStart) * f;
      const b = billowAmp * Math.sin(Math.PI * f);
      pts.push([b - thick * 0.5, v]);
    }
    return pts;
  };

  const jibBotY = L.bowspritTipY + 0.016 * S;
  const jibTopY = stayTopY - 0.016 * S;
  const jibH = jibTopY - jibBotY;
  const jibBillowDir = sailTrim >= 0 ? 1 : -1;
  const jibPath = [];
  const jibStations = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const y = jibBotY + jibH * t;
    const zLead = (L.bowspritTipZ - 0.014 * S) * (1 - t) + (L.mastZ + 0.016 * S) * t;
    const zTrail = (L.mastZ + 0.036 * S) * (1 - t) + (L.mastZ + 0.022 * S) * t;
    const vStart = -zLead;
    const vEnd = -zTrail;
    const amp = jibBillowDir * 0.026 * S * Math.sin(Math.PI * (0.14 + 0.78 * t));
    jibPath.push([0, y, 0]);
    jibStations.push({ t, profile: buildBillowSlice(vStart, vEnd, amp, 0.0055 * S), scaleX: 1, scaleY: 1 });
  }
  const jibGeo = makeLoftSurface(jibPath, jibStations, {
    tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: false
  });
  const jibMesh = markNamedPart(makeMesh('boat_jib_sail', jibGeo, matSail));
  jibMesh.receiveShadow = false;
  animGroup.add(jibMesh);
  jibGeo.dispose();

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [0, L.boomY, L.mastZ], {
    role: 'sail_boom',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-65, 65] }
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_trim_offset', { rot: [0, sailTrim * 0.62, 0] });

  const boomGeo = makeLatheProfile([
    [0, 0], [0.0095 * S, 0], [0.0085 * S, L.boomLen * 0.65], [0.0065 * S, L.boomLen], [0, L.boomLen]
  ], 10);
  boomGeo.rotateX(-Math.PI / 2);
  const boomMesh = markNamedPart(makeMesh('boat_main_boom', boomGeo, matDarkWood));
  boomOffset.add(boomMesh);
  boomGeo.dispose();

  const gooseGeo = new THREE.TorusGeometry(L.rMast * 1.32, 0.0042 * S, 8, 12);
  const gooseMesh = makeMesh('boom_gooseneck_ring', gooseGeo, matBrass);
  gooseMesh.rotation.x = Math.PI / 2;
  boomOffset.add(gooseMesh);
  gooseGeo.dispose();

  const mainSailH = (L.mastTopY - 0.036 * S) - (L.boomY + 0.012 * S);
  const mainBillowDir = sailTrim >= 0 ? 1 : -1;
  const mainPath = [];
  const mainStations = [];
  const stripePath = [];
  const stripeStations = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const y = 0.010 * S + mainSailH * t;
    const chord = (L.boomLen - 0.018 * S) * (1 - 0.90 * t);
    const amp = mainBillowDir * 0.042 * S * Math.sin(Math.PI * (0.12 + 0.80 * t));
    mainPath.push([0, y, 0]);
    mainStations.push({ t, profile: buildBillowSlice(0.014 * S, 0.014 * S + chord, amp, 0.006 * S), scaleX: 1, scaleY: 1 });
  }
  const mainSailGeo = makeLoftSurface(mainPath, mainStations, {
    tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: false
  });
  const mainSailMesh = markNamedPart(makeMesh('boat_mainsail', mainSailGeo, matSail));
  mainSailMesh.receiveShadow = false;
  boomOffset.add(mainSailMesh);
  mainSailGeo.dispose();

  for (let i = 0; i <= 2; i++) {
    const u = i / 2;
    const t = 0.34 + u * 0.14;
    const y = 0.010 * S + mainSailH * t;
    const chord = (L.boomLen - 0.018 * S) * (1 - 0.90 * t);
    const amp = mainBillowDir * 0.042 * S * Math.sin(Math.PI * (0.12 + 0.80 * t));
    stripePath.push([0, y, 0]);
    stripeStations.push({ t: u, profile: buildBillowSlice(0.014 * S, 0.014 * S + chord, amp, 0.0095 * S), scaleX: 1, scaleY: 1 });
  }
  const sailStripeGeo = makeLoftSurface(stripePath, stripeStations, {
    tubularSeg: 4, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: false
  });
  const sailStripeMesh = makeMesh('boat_mainsail_stripe', sailStripeGeo, matSailStripe);
  sailStripeMesh.receiveShadow = false;
  boomOffset.add(sailStripeMesh);
  sailStripeGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rMast * 1.15, 0.0030 * S, 6, 12);
  for (let hi = 1; hi <= 4; hi++) {
    const hoop = makeMesh(`mast_sail_hoop_${hi}`, hoopGeo, matBrass);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, mainSailH * (hi * 0.20), 0);
    boomOffset.add(hoop);
  }
  hoopGeo.dispose();

  const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.rudderHingeY, L.rudderHingeZ], {
    role: 'rudder_steer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-40, 40] }
  }));
  const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_trim_offset', { rot: [0, -sailTrim * 0.45, 0] });

  const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.006 * S, 0.095 * S], [0.006 * S, -0.072 * S], [-0.042 * S, -0.068 * S], [-0.048 * S, 0.012 * S], [-0.022 * S, 0.095 * S]],
    0.013 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rudderMesh = markNamedPart(makeMesh('boat_rudder_blade', rudderGeo, matDarkWood));
  rudderOffset.add(rudderMesh);
  rudderGeo.dispose();

  const tillerGeo = makeTaperedTube(
    [[0, 0.092 * S, -0.006 * S], [0, 0.106 * S, 0.045 * S], [0, 0.112 * S, 0.098 * S]],
    [0.0075 * S, 0.006 * S, 0.0085 * S], 8, 8
  );
  const tillerMesh = markNamedPart(makeMesh('boat_tiller_handle', tillerGeo, matDeck));
  rudderOffset.add(tillerMesh);
  tillerGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.mastTopY - 0.014 * S, L.mastZ], {
    role: 'flag_wave',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-35, 35], z: [-15, 15] }
  }));
  const flagLen = 0.125 * S;
  const flagH = 0.036 * S;
  const flagGeo = makeSubdividedSheet(flagH, flagLen, 0.003 * S, {
    segX: 2, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.14, curveZ: 0.012 * S, centered: false
  });
  flagGeo.rotateX(Math.PI / 2);
  flagGeo.rotateZ(Math.PI / 2);
  const flagRig = bindAutoSkinByAxis('masthead_pennant', flagGeo, matSailStripe, {
    boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
  });
  if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;
  flagGeo.dispose();

  const matSternDecal = makeCanvasDecal('mat_stern_nameboard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.5, w - 16);
  }, { width: 192, height: 48, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('hull_stern_decal', hullMesh, matSternDecal, [0.105 * S, 0.028 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.012 * S], parent: animGroup
  });

  addSocket('interior_socket', animGroup, [0, L.deckY + 0.014 * S, -L.halfL * 0.68], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckY + L.cabinH + 0.012 * S, L.cabinZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + 0.016 * S, L.halfL * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_hull_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boomOffset, {
    name: 'col_sail_boom',
    type: 'box',
    parentNode: boomOffset,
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