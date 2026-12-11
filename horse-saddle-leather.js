// Asset: horse_saddle_leather | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted western/trail leather horse saddle with pommel horn, articulated stirrups,
// hinged cantle tool pouch, optional twin saddlebags & bedroll, trail lantern, and oak tack stand.

export const meta = {
  id: 'horse_saddle_leather',
  name: 'Leather Horse Saddle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'equestrian_tack', 'customizable_colorway'],
  sceneTags: ['saddle', 'horse', 'leather', 'equestrian', 'western', 'camping', 'outdoor', 'tack'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Contoured leather seat pocket for rider or stacked trail gear',
    interior_socket: 'Inside cantle leather tool pouch for small maps, compasses, or pickups',
    top_stack: 'Top surface of cantle pouch lid for small trail props',
    reins_anchor: 'Western pommel horn anchor for reins or coiled lariat'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chestnut_western',
      options: ['chestnut_western', 'ebony_cavalry', 'tan_frontier']
    },
    seatLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.04
    },
    hasSaddlebags: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTackStand: {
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
      label: 'Chestnut Western Saddle',
      values: { colorway: 'chestnut_western', seatLength: 0.56, hasSaddlebags: true, hasTackStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Trail Saddle',
      values: { colorway: 'tan_frontier', seatLength: 0.48, hasSaddlebags: false, hasTackStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cavalry Pack Saddle',
      values: { colorway: 'ebony_cavalry', seatLength: 0.68, hasSaddlebags: true, hasTackStand: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Lantern Saddle',
      values: { colorway: 'chestnut_western', seatLength: 0.60, hasSaddlebags: true, hasTackStand: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Display Cavalry Saddle',
      values: { colorway: 'ebony_cavalry', seatLength: 0.52, hasSaddlebags: false, hasTackStand: true, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'leather_bridle_rack',
    'western_trail_lantern',
    'wooden_horse_trough',
    'canvas_camp_bedroll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chestnut_western', 'ebony_cavalry', 'tan_frontier'], 'chestnut_western');
  const seatLength = clamp(options.seatLength, 0.48, 0.68, 0.56);
  const hasSaddlebags = options.hasSaddlebags !== undefined ? Boolean(options.hasSaddlebags) : true;
  const hasTackStand = options.hasTackStand !== undefined ? Boolean(options.hasTackStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, seatLength, hasSaddlebags, hasTackStand, openAmount, nightMode, scale: scaleVal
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
    chestnut_western: {
      leather: '#7C4220',
      leatherDark: '#4D2612',
      blanket: '#B83930',
      blanketTrim: '#EAD9BC',
      wood: '#8A5B36',
      brass: '#D4A24C',
      iron: '#3C434E',
      rope: '#D7BE8F',
      glow: '#FF9E2C'
    },
    ebony_cavalry: {
      leather: '#352D2B',
      leatherDark: '#1E1918',
      blanket: '#2C5286',
      blanketTrim: '#DFC58B',
      wood: '#6D482A',
      brass: '#DFB158',
      iron: '#2F3640',
      rope: '#CBB898',
      glow: '#FFAE42'
    },
    tan_frontier: {
      leather: '#A86C3A',
      leatherDark: '#6E4220',
      blanket: '#3B7A57',
      blanketTrim: '#F0E1C6',
      wood: '#9A6B40',
      brass: '#C9953E',
      iron: '#474E59',
      rope: '#E2CCA2',
      glow: '#FF9424'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.chestnut_western;

  const S = scaleVal;
  const seatL = seatLength * S;
  const seatHalfL = seatL * 0.5;
  const blanketL = seatL * 1.42;
  const skirtL = seatL * 1.22;
  const saddleBaseY = (hasTackStand ? 0.62 : 0.44) * S;
  const gulletRx = 0.175 * S;
  const blanketOuterRx = 0.205 * S;
  const skirtOuterRx = 0.232 * S;
  const stirrupPivotX = 0.222 * S;
  const stirrupPivotY = saddleBaseY - 0.015 * S;
  const stirrupPivotZ = seatHalfL * 0.24;
  const stirrupDrop = 0.36 * S;
  const pouchW = 0.18 * S;
  const pouchH = 0.095 * S;
  const pouchD = 0.11 * S;
  const pouchY = saddleBaseY + 0.115 * S;
  const pouchZ = -seatHalfL - 0.055 * S;
  const rHorn = 0.036 * S;
  const rConcho = 0.024 * S;
  const rRing = 0.030 * S;
  const rRoll = 0.068 * S;
  const rLantern = 0.036 * S;

  const L = strictLayout({
    S, seatL, seatHalfL, blanketL, skirtL, saddleBaseY,
    gulletRx, blanketOuterRx, skirtOuterRx,
    stirrupPivotX, stirrupPivotY, stirrupPivotZ, stirrupDrop,
    pouchW, pouchH, pouchD, pouchY, pouchZ,
    rHorn, rConcho, rRing, rRoll, rLantern
  });

  const sm = roleProfile.smoothness || 2.35;
  const matLeather = makeMat('mat_saddle_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.55,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matLeatherDark = makeMat('mat_leather_dark', 'secondary_trim', {
    color: pal.leatherDark, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.60,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matBlanket = makeMat('mat_blanket_wool', 'cloth_accent', {
    color: pal.blanket, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
    aoMode: 'warm'
  });
  const matBlanketTrim = makeMat('mat_blanket_trim', 'cloth_accent', {
    color: pal.blanketTrim, roughness: 0.85, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.50,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_stirrup', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRope = makeMat('mat_lariat_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chestnut_western;
    if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
    if (matByName.mat_leather_dark) matByName.mat_leather_dark.color.set(p.leatherDark);
    if (matByName.mat_blanket_wool) matByName.mat_blanket_wool.color.set(p.blanket);
    if (matByName.mat_blanket_trim) matByName.mat_blanket_trim.color.set(p.blanketTrim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_stirrup) matByName.mat_iron_stirrup.color.set(p.iron);
    if (matByName.mat_lariat_rope) matByName.mat_lariat_rope.color.set(p.rope);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
    }
  });

  const makeArchProfile = (outerRx, topY, dropY, thick, flareX = 0.02 * S, segs = 10) => {
    const pts = [];
    const innerRx = Math.max(0.02 * S, outerRx - thick);
    const innerTopY = topY - thick;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = ca * (outerRx + (1 - sa) * flareX);
      const y = sa * topY - (1 - sa) * dropY;
      pts.push([x, y]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = (i / segs) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = ca * (innerRx + (1 - sa) * flareX * 0.85);
      const y = sa * innerTopY - (1 - sa) * dropY;
      pts.push([x, y]);
    }
    return pts;
  };

  // 1. Optional Mortised Oak A-Frame Tack Stand
  if (hasTackStand) {
    const beamL = L.blanketL * 0.84;
    const beamPath = [[0, L.saddleBaseY - 0.045 * S, -beamL * 0.5], [0, L.saddleBaseY - 0.045 * S, beamL * 0.5]];
    const beamProf = [
      [0.145 * S, -0.055 * S], [0.155 * S, 0.005 * S], [0.095 * S, 0.052 * S],
      [0, 0.064 * S], [-0.095 * S, 0.052 * S], [-0.155 * S, 0.005 * S], [-0.145 * S, -0.055 * S]
    ];
    const beamGeo = bakeConvexEdgeHighlight(makeLoftSurface(beamPath, [
      { t: 0, profile: beamProf },
      { t: 1, profile: beamProf }
    ], { normalHint: [1, 0, 0], binormalHint: [0, 1, 0], tubularSeg: 4, smoothCapNormals: false }));
    const standBeam = markNamedPart(makeMesh('tack_stand_beam', beamGeo, matWood));
    animGroup.add(standBeam);
    beamGeo.dispose();

    const skidH = 0.042 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, skidH, beamL * 1.06, 0.010 * S, 2, sm));
    const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const skid = makeMesh(`tack_stand_skid_${tag}`, skidGeo, matWood);
      skid.position.set(sx * 0.22 * S, skidH * 0.5, 0);
      animGroup.add(skid);

      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const legZ = sz * beamL * 0.36;
        makeStrutBetween(
          `tack_stand_leg_${tag}_${zTag}`,
          [sx * 0.215 * S, skidH * 0.7, legZ],
          [sx * 0.115 * S, L.saddleBaseY - 0.075 * S, legZ * 0.88],
          [0.024 * S, 0.021 * S],
          matWood,
          { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        const bolt = makeMesh(`tack_stand_bolt_${tag}_${zTag}`, boltGeo, matIron);
        bolt.position.set(sx * 0.145 * S, L.saddleBaseY - 0.072 * S, legZ * 0.88);
        animGroup.add(bolt);
      }
    }
    skidGeo.dispose();
    boltGeo.dispose();

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.026 * S, beamL * 0.74, 0.008 * S, 2, sm));
    const shelf = markNamedPart(makeMesh('tack_stand_shelf', shelfGeo, matWood));
    shelf.position.set(0, 0.135 * S, 0);
    animGroup.add(shelf);
    shelfGeo.dispose();
  }

  // 2. Quilted Wool Saddle Blanket + Trim Border + Wear Leathers
  const bHalf = L.blanketL * 0.5;
  const blanketPath = [
    [0, L.saddleBaseY, -bHalf],
    [0, L.saddleBaseY + 0.008 * S, -bHalf * 0.35],
    [0, L.saddleBaseY + 0.008 * S, bHalf * 0.35],
    [0, L.saddleBaseY, bHalf]
  ];
  const sBlanketEnd = makeArchProfile(L.blanketOuterRx, 0.030 * S, 0.24 * S, 0.026 * S, 0.028 * S, 10);
  const sBlanketMid = makeArchProfile(L.blanketOuterRx * 1.03, 0.034 * S, 0.26 * S, 0.028 * S, 0.032 * S, 10);
  const blanketGeo = makeLoftSurface(blanketPath, [
    { t: 0.0, profile: sBlanketEnd },
    { t: 0.3, profile: sBlanketMid },
    { t: 0.7, profile: sBlanketMid },
    { t: 1.0, profile: sBlanketEnd }
  ], { normalHint: [1, 0, 0], binormalHint: [0, 1, 0], tubularSeg: 14, smoothCapNormals: true });
  const blanketMesh = markNamedPart(makeMesh('saddle_blanket', blanketGeo, matBlanket));
  animGroup.add(blanketMesh);
  blanketGeo.dispose();

  const trimBandGeo = makeLoftSurface(
    [[0, L.saddleBaseY, -bHalf + 0.012 * S], [0, L.saddleBaseY, -bHalf + 0.062 * S]],
    [
      { t: 0, profile: makeArchProfile(L.blanketOuterRx + 0.007 * S, 0.036 * S, 0.242 * S, 0.010 * S, 0.029 * S, 10) },
      { t: 1, profile: makeArchProfile(L.blanketOuterRx + 0.007 * S, 0.036 * S, 0.242 * S, 0.010 * S, 0.029 * S, 10) }
    ],
    { normalHint: [1, 0, 0], binormalHint: [0, 1, 0], tubularSeg: 4, smoothCapNormals: true }
  );
  const trimBand = makeMesh('blanket_rear_stripe', trimBandGeo, matBlanketTrim);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const wearGeo = makeCurvedPatch(0.16 * S, 0.085 * S, 0.010 * S, 0.12, 0.04, { segX: 6, segY: 4, oval: 0.35 });
  for (const sx of [-1, 1]) {
    const wear = makeMesh(`blanket_wear_patch_${sx > 0 ? 'l' : 'r'}`, wearGeo, matLeatherDark);
    wear.position.set(sx * (L.blanketOuterRx + 0.026 * S), L.saddleBaseY - 0.195 * S, L.seatHalfL * 0.22);
    wear.rotation.y = sx * Math.PI * 0.5;
    animGroup.add(wear);
  }
  wearGeo.dispose();

  // 3. Sculpted Leather Saddle Skirt (Full Western Silhouette)
  const skHalf = L.skirtL * 0.5;
  const skirtPath = [
    [0, L.saddleBaseY + 0.016 * S, -skHalf],
    [0, L.saddleBaseY + 0.022 * S, -skHalf * 0.3],
    [0, L.saddleBaseY + 0.022 * S, skHalf * 0.35],
    [0, L.saddleBaseY + 0.018 * S, skHalf]
  ];
  const sSkirtRear = makeArchProfile(L.skirtOuterRx * 0.96, 0.038 * S, 0.175 * S, 0.024 * S, 0.024 * S, 10);
  const sSkirtMid = makeArchProfile(L.skirtOuterRx, 0.042 * S, 0.195 * S, 0.026 * S, 0.026 * S, 10);
  const sSkirtFront = makeArchProfile(L.skirtOuterRx * 0.94, 0.040 * S, 0.165 * S, 0.024 * S, 0.022 * S, 10);
  const skirtGeo = bakeConvexEdgeHighlight(makeLoftSurface(skirtPath, [
    { t: 0.0, profile: sSkirtRear },
    { t: 0.32, profile: sSkirtMid },
    { t: 0.72, profile: sSkirtMid },
    { t: 1.0, profile: sSkirtFront }
  ], { normalHint: [1, 0, 0], binormalHint: [0, 1, 0], tubularSeg: 14, smoothCapNormals: true }));
  const skirtMesh = markNamedPart(makeMesh('saddle_skirt', skirtGeo, matLeather));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 4. Contoured Deep Leather Seat, Pommel Swell & Raised Cantle
  const makeSeatSlice = (rx, topY, botY, dishY) => [
    [rx, botY + 0.02 * S],
    [rx * 0.95, topY - 0.012 * S],
    [rx * 0.45, topY - dishY],
    [0, topY - dishY * 1.25],
    [-rx * 0.45, topY - dishY],
    [-rx * 0.95, topY - 0.012 * S],
    [-rx, botY + 0.02 * S],
    [-rx * 0.65, botY],
    [0, botY + 0.016 * S],
    [rx * 0.65, botY]
  ];
  const seatPath = [
    [0, L.saddleBaseY + 0.042 * S, -L.seatHalfL],
    [0, L.saddleBaseY + 0.042 * S, -L.seatHalfL * 0.45],
    [0, L.saddleBaseY + 0.042 * S, 0],
    [0, L.saddleBaseY + 0.042 * S, L.seatHalfL * 0.52],
    [0, L.saddleBaseY + 0.042 * S, L.seatHalfL]
  ];
  const sCantle = makeSeatSlice(0.185 * S, 0.175 * S, -0.012 * S, 0.028 * S);
  const sSeatBack = makeSeatSlice(0.172 * S, 0.095 * S, -0.014 * S, 0.032 * S);
  const sSeatMid = makeSeatSlice(0.155 * S, 0.072 * S, -0.014 * S, 0.026 * S);
  const sPommel = makeSeatSlice(0.178 * S, 0.145 * S, -0.012 * S, 0.008 * S);
  const sPommelTip = makeSeatSlice(0.140 * S, 0.160 * S, -0.008 * S, 0.0);
  const seatGeo = bakeConvexEdgeHighlight(makeLoftSurface(seatPath, [
    { t: 0.0, profile: sCantle },
    { t: 0.26, profile: sSeatBack },
    { t: 0.52, profile: sSeatMid },
    { t: 0.80, profile: sPommel },
    { t: 1.0, profile: sPommelTip }
  ], { normalHint: [1, 0, 0], binormalHint: [0, 1, 0], tubularSeg: 18, smoothCapNormals: true }));
  const seatMesh = markNamedPart(makeMesh('saddle_seat_body', seatGeo, matLeather));
  animGroup.add(seatMesh);
  seatGeo.dispose();

  // Sculpted Cantle Rim Binding (Dark Leather Roll)
  const cantleArcPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    cantleArcPts.push([
      Math.cos(a) * 0.178 * S,
      L.saddleBaseY + 0.145 * S + Math.sin(a) * 0.088 * S,
      -L.seatHalfL + 0.022 * S - Math.sin(a) * 0.026 * S
    ]);
  }
  const cantleRimGeo = makeTaperedTube(cantleArcPts, 0.022 * S, 16, 10, { profile: 'round', capEnds: true });
  const cantleRim = markNamedPart(makeMesh('saddle_cantle_rim', cantleRimGeo, matLeatherDark));
  animGroup.add(cantleRim);
  cantleRimGeo.dispose();

  // Sculpted Pommel Swell Arch + Western Horn
  const swellPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    swellPts.push([
      Math.cos(a) * 0.175 * S,
      L.saddleBaseY + 0.105 * S + Math.sin(a) * 0.105 * S,
      L.seatHalfL * 0.84 + Math.sin(a) * 0.020 * S
    ]);
  }
  const swellGeo = makeTaperedTube(swellPts, 0.032 * S, 14, 10, { profile: 'round', capEnds: true });
  const swellMesh = markNamedPart(makeMesh('saddle_pommel_swell', swellGeo, matLeatherDark));
  animGroup.add(swellMesh);
  swellGeo.dispose();

  const hornBaseY = L.saddleBaseY + 0.188 * S;
  const hornZ = L.seatHalfL * 0.87;
  const hornGeo = makeLatheProfile([
    [0, 0],
    [L.rHorn * 0.92, 0.006 * S],
    [L.rHorn * 0.68, 0.042 * S],
    [L.rHorn * 0.72, 0.072 * S],
    [L.rHorn * 1.28, 0.098 * S],
    [L.rHorn * 1.32, 0.114 * S],
    [L.rHorn * 0.98, 0.124 * S],
    [0, 0.126 * S]
  ], 16, null, 38);
  const hornMesh = markNamedPart(makeMesh('saddle_pommel_horn', hornGeo, matLeatherDark));
  hornMesh.position.set(0, hornBaseY, hornZ);
  hornMesh.rotation.x = 0.14;
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const hornWrapGeo = wrapRibbonOnSurface(L.rHorn * 0.70, 0.018 * S, 0.076 * S, {
    turns: 3.5, samples: 40, thickness: 0.006 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
  });
  const hornWrap = makeMesh('saddle_horn_wrap', hornWrapGeo, matLeather);
  hornWrap.position.set(0, hornBaseY, hornZ);
  hornWrap.rotation.x = 0.14;
  animGroup.add(hornWrap);
  hornWrapGeo.dispose();

  const hornCapGeo = makeLatheProfile([
    [0, 0], [L.rHorn * 0.82, 0.002 * S], [L.rHorn * 0.78, 0.012 * S], [0, 0.016 * S]
  ], 14, null, 32);
  const hornCap = makeMesh('saddle_horn_brass_cap', hornCapGeo, matBrass);
  hornCap.position.set(0, hornBaseY + 0.120 * S, hornZ + 0.016 * S);
  hornCap.rotation.x = 0.14;
  animGroup.add(hornCap);
  hornCapGeo.dispose();

  // 5. Leather Jockey Flaps, Rigging D-Rings, Latigo Straps & Brass Conchos
  const jockeyGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.16 * S, 0.014 * S, 0.18, 0.08, { segX: 8, segY: 6, oval: 0.55 }));
  const conchoGeo = makeLatheProfile([
    [0, 0], [L.rConcho, 0.002 * S], [L.rConcho * 0.92, 0.010 * S], [L.rConcho * 0.45, 0.016 * S], [0, 0.018 * S]
  ], 12, null, 35);
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 16);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.014 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const jockey = makeMesh(`saddle_jockey_${tag}`, jockeyGeo, matLeatherDark);
    jockey.position.set(sx * (L.skirtOuterRx + 0.006 * S), L.saddleBaseY + 0.018 * S, L.seatHalfL * 0.16);
    jockey.rotation.set(0, sx * Math.PI * 0.5, sx * 0.12);
    animGroup.add(jockey);

    const rigRing = makeMesh(`saddle_rigging_ring_${tag}`, ringGeo, matBrass);
    rigRing.position.set(sx * (L.skirtOuterRx + 0.022 * S), L.saddleBaseY - 0.115 * S, L.seatHalfL * 0.48);
    rigRing.rotation.y = Math.PI * 0.5;
    animGroup.add(rigRing);

    const latigoPts = [
      [sx * (L.skirtOuterRx + 0.018 * S), L.saddleBaseY - 0.115 * S, L.seatHalfL * 0.48],
      [sx * (L.skirtOuterRx + 0.030 * S), L.saddleBaseY - 0.195 * S, L.seatHalfL * 0.50],
      [sx * (L.skirtOuterRx + 0.026 * S), L.saddleBaseY - 0.275 * S, L.seatHalfL * 0.46]
    ];
    const latigoGeo = makeTaperedTube(latigoPts, 0.016 * S, 8, 6, { profile: 'strap', aspect: 0.35, normalHint: [sx, 0, 0], capEnds: true });
    animGroup.add(makeMesh(`saddle_latigo_strap_${tag}`, latigoGeo, matLeatherDark));
    latigoGeo.dispose();

    for (const [ci, cz, cy] of [[1, L.seatHalfL * 0.72, 0.018 * S], [2, -L.seatHalfL * 0.62, 0.010 * S]]) {
      const concho = makeMesh(`saddle_concho_${tag}_${ci}`, conchoGeo, matBrass);
      concho.position.set(sx * (L.skirtOuterRx + 0.010 * S), L.saddleBaseY + cy, cz);
      concho.rotation.z = -sx * Math.PI * 0.5;
      animGroup.add(concho);

      const stringPts = [
        [sx * (L.skirtOuterRx + 0.018 * S), L.saddleBaseY + cy, cz],
        [sx * (L.skirtOuterRx + 0.034 * S), L.saddleBaseY + cy - 0.065 * S, cz + (rand() - 0.5) * 0.014 * S],
        [sx * (L.skirtOuterRx + 0.038 * S), L.saddleBaseY + cy - 0.135 * S, cz + (rand() - 0.5) * 0.022 * S]
      ];
      const strGeo = makeTaperedTube(stringPts, [0.0055 * S, 0.0045 * S, 0.003 * S], 8, 6, { profile: 'round', capEnds: true });
      animGroup.add(makeMesh(`saddle_tie_string_${tag}_${ci}`, strGeo, matLeatherDark));
      strGeo.dispose();
    }
  }
  jockeyGeo.dispose();
  conchoGeo.dispose();
  ringGeo.dispose();

  // 6. Articulated Swinging Stirrups (Left +X, Right -X)
  const fenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.stirrupDrop * 0.76, 0.105 * S, 0.007 * S, 2, sm, 1.18));
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.118 * S, 0.007 * S, 1, 2.8));
  const stirrupArchPts = [
    [0, -L.stirrupDrop + 0.016 * S, -0.058 * S],
    [0, -L.stirrupDrop + 0.085 * S, -0.062 * S],
    [0, -L.stirrupDrop + 0.135 * S, -0.024 * S],
    [0, -L.stirrupDrop + 0.145 * S, 0],
    [0, -L.stirrupDrop + 0.135 * S, 0.024 * S],
    [0, -L.stirrupDrop + 0.085 * S, 0.062 * S],
    [0, -L.stirrupDrop + 0.016 * S, 0.058 * S]
  ];
  const stirrupArchGeo = makeTaperedTube(stirrupArchPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0], capEnds: true });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stirrupPivot = markNamedPart(mountPivotAtLocal(
      `stirrup_${tag}_pivot`,
      animGroup,
      [sx * L.stirrupPivotX, L.stirrupPivotY, L.stirrupPivotZ],
      {
        role: 'stirrup_swing',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-22, 22] }
      }
    ));
    const stirrupOffset = makeOffsetGroup(stirrupPivot, `stirrup_${tag}_offset`, {
      rot: [openAmount * 0.24, 0, sx * (0.06 + openAmount * 0.14)]
    });

    const fender = makeMesh(`stirrup_fender_${tag}`, fenderGeo, matLeather);
    fender.position.set(sx * 0.020 * S, -L.stirrupDrop * 0.36, 0);
    stirrupOffset.add(fender);

    const buckle = makeMesh(`stirrup_buckle_${tag}`, buckleGeo, matBrass);
    buckle.position.set(sx * 0.032 * S, -L.stirrupDrop * 0.56, 0);
    buckle.rotation.y = Math.PI * 0.5;
    stirrupOffset.add(buckle);

    const arch = makeMesh(`stirrup_iron_${tag}`, stirrupArchGeo, matIron);
    arch.position.set(sx * 0.020 * S, 0, 0);
    stirrupOffset.add(arch);

    const tread = makeMesh(`stirrup_tread_${tag}`, treadGeo, matWood);
    tread.position.set(sx * 0.020 * S, -L.stirrupDrop + 0.012 * S, 0);
    stirrupOffset.add(tread);
  }
  fenderGeo.dispose();
  treadGeo.dispose();
  stirrupArchGeo.dispose();

  // 7. Cantle Leather Tool Pouch (Always Present -> Mandatory Zeroed lid_pivot + Hollow Cavity)
  const pouchBaseGeo = makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.020 * S, L.pouchH * 0.68, 0.010 * S, { upAxis: '+y' });
  const pouchBase = markNamedPart(makeMesh('cantle_pouch_base', pouchBaseGeo, matLeatherDark));
  pouchBase.position.set(0, L.pouchY, L.pouchZ);
  animGroup.add(pouchBase);
  pouchBaseGeo.dispose();

  // Rolled trail map inside hollow pouch cavity
  const mapRollGeo = makeLatheProfile([
    [0, -0.055 * S], [0.018 * S, -0.055 * S], [0.018 * S, 0.055 * S], [0, 0.055 * S]
  ], 10, null, 35);
  const mapRoll = makeMesh('cantle_pouch_scroll', mapRollGeo, matBlanketTrim);
  mapRoll.rotation.z = Math.PI * 0.5;
  mapRoll.position.set(0, L.pouchY + 0.012 * S, L.pouchZ);
  animGroup.add(mapRoll);
  mapRollGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.pouchY + L.pouchH * 0.5, L.pouchZ + L.pouchD * 0.46], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const pouchLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW * 1.04, 0.024 * S, L.pouchD * 1.06, 0.008 * S, 2, sm));
  const pouchLid = markNamedPart(makeMesh('cantle_pouch_lid', pouchLidGeo, matLeather));
  pouchLid.position.set(0, 0.010 * S, -L.pouchD * 0.5);
  lidOffset.add(pouchLid);
  pouchLidGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.020 * S], [0.022 * S, 0.020 * S], [0.016 * S, -0.032 * S], [0, -0.044 * S], [-0.016 * S, -0.032 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const clasp = makeMesh('cantle_pouch_clasp', claspGeo, matBrass);
  clasp.position.set(0, -0.012 * S, -L.pouchD - 0.004 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // Embossed Tooled Leather Crest Decal on Rear of Cantle Pouch (Back-3/4 Polish)
  const matToolingDecal = makeCanvasDecal('mat_saddle_tooling_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1E0E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8C47C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL', w * 0.5, h * 0.50, w - 36);
  }, { width: 128, height: 80, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('cantle_pouch_crest', pouchBase, matToolingDecal, [0.11 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional Twin Flank Saddlebags & Transverse Rolled Wool Bedroll (Structure Knob)
  if (hasSaddlebags) {
    const bagW = 0.076 * S;
    const bagH = 0.195 * S;
    const bagD = 0.175 * S;
    const bagBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(bagW, bagH, bagD, 0.018 * S, 2, sm));
    const bagFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, bagH * 0.48, bagD * 1.04, 0.008 * S, 2, sm));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bagX = sx * (L.skirtOuterRx + 0.044 * S);
      const bagY = L.saddleBaseY - 0.055 * S;
      const bagZ = -L.seatHalfL * 0.88;

      const bag = markNamedPart(makeMesh(`saddlebag_body_${tag}`, bagBodyGeo, matLeather));
      bag.position.set(bagX, bagY, bagZ);
      bag.rotation.z = sx * 0.12;
      animGroup.add(bag);

      const flap = makeMesh(`saddlebag_flap_${tag}`, bagFlapGeo, matLeatherDark);
      flap.position.set(bagX + sx * (bagW * 0.5 + 0.004 * S), bagY + bagH * 0.18, bagZ);
      flap.rotation.z = sx * 0.16;
      animGroup.add(flap);

      for (const bz of [-0.045 * S, 0.045 * S]) {
        const bkl = makeMesh(`saddlebag_buckle_${tag}_${bz > 0 ? 'f' : 'b'}`, buckleGeo, matBrass);
        bkl.position.set(bagX + sx * (bagW * 0.5 + 0.014 * S), bagY - 0.008 * S, bagZ + bz);
        bkl.rotation.y = Math.PI * 0.5;
        animGroup.add(bkl);
      }
    }
    bagBodyGeo.dispose();
    bagFlapGeo.dispose();

    // Transverse Rolled Wool Bedroll perched above the cantle pouch
    const rollHalfW = 0.21 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollHalfW],
      [L.rRoll * 0.88, -rollHalfW + 0.008 * S],
      [L.rRoll, -rollHalfW + 0.028 * S],
      [L.rRoll * 0.96, 0],
      [L.rRoll, rollHalfW - 0.028 * S],
      [L.rRoll * 0.88, rollHalfW - 0.008 * S],
      [0, rollHalfW]
    ], 16, null, 38);
    const bedroll = markNamedPart(makeMesh('saddle_bedroll', rollGeo, matBlanket));
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, L.saddleBaseY + 0.215 * S, -L.seatHalfL - 0.042 * S);
    animGroup.add(bedroll);
    rollGeo.dispose();

    const rollStrapGeo = new THREE.TorusGeometry(L.rRoll + 0.005 * S, 0.009 * S, 8, 18);
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`bedroll_strap_${sx > 0 ? 'l' : 'r'}`, rollStrapGeo, matLeatherDark);
      strap.rotation.y = Math.PI * 0.5;
      strap.position.set(sx * 0.115 * S, L.saddleBaseY + 0.215 * S, -L.seatHalfL - 0.042 * S);
      animGroup.add(strap);
    }
    rollStrapGeo.dispose();
  }
  buckleGeo.dispose();

  // 9. Asymmetric Hero Focal Accents: Coiled Lariat Rope (+X Front) & Brass Trail Lantern (-X Rear)
  const ropeRingGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 20);
  for (let ri = 0; ri < 3; ri++) {
    const coil = makeMesh(`lariat_coil_${ri + 1}`, ropeRingGeo, matRope);
    coil.position.set(L.skirtOuterRx + 0.036 * S + ri * 0.012 * S, L.saddleBaseY - 0.055 * S, L.seatHalfL * 0.68);
    coil.rotation.set(0.08 * ri, Math.PI * 0.5, 0.14);
    animGroup.add(coil);
  }
  ropeRingGeo.dispose();

  // Right-Side Brass Trail Lantern (Provides Localized Warm Amber nightMode Accent)
  const lanX = -(L.skirtOuterRx + 0.056 * S);
  const lanY = L.saddleBaseY + 0.035 * S;
  const lanZ = L.seatHalfL * 0.56;

  makeStrutBetween(
    'lantern_hanger_arm',
    [-(L.skirtOuterRx + 0.002 * S), lanY + 0.068 * S, lanZ],
    [lanX, lanY + 0.068 * S, lanZ],
    0.007 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );

  const lanBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.05, 0.004 * S], [L.rLantern * 0.95, 0.024 * S], [0, 0.026 * S]
  ], 12, null, 34);
  const lanBase = markNamedPart(makeMesh('trail_lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanX, lanY - 0.042 * S, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.12, 0.004 * S], [L.rLantern * 0.65, 0.026 * S], [0, 0.034 * S]
  ], 12, null, 34);
  const lanCap = makeMesh('trail_lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanX, lanY + 0.036 * S, lanZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [L.rLantern * 0.78, 0], [L.rLantern * 0.86, 0.028 * S], [L.rLantern * 0.76, 0.058 * S]
  ], 12, null, 45);
  const lanGlass = makeMesh('trail_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanY - 0.018 * S, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.34, 0.008 * S], [L.rLantern * 0.28, 0.026 * S], [0, 0.038 * S]
  ], 10, null, 38);
  const lanCore = markNamedPart(makeMesh('trail_lantern_core', lanCoreGeo, matGlow, false));
  lanCore.position.set(lanX, lanY - 0.012 * S, lanZ);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  for (let gi = 0; gi < 3; gi++) {
    const a = (gi / 3) * Math.PI * 2 + 0.4;
    const gx = lanX + Math.cos(a) * L.rLantern * 0.96;
    const gz = lanZ + Math.sin(a) * L.rLantern * 0.96;
    makeStrutBetween(
      `lantern_cage_bar_${gi + 1}`,
      [gx, lanY - 0.024 * S, gz],
      [gx, lanY + 0.042 * S, gz],
      0.0035 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 10. Strongly-Bound Sockets & Analytical Collider
  addSocket('seat_point', animGroup, [0, L.saddleBaseY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.pouchY + 0.018 * S, L.pouchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.024 * S, -L.pouchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('reins_anchor', animGroup, [0, hornBaseY + 0.075 * S, hornZ + 0.012 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_saddle_body',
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