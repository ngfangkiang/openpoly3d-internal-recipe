// Asset: trekking_walk_poles | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Paired telescopic trekking walking poles with rubber paw-tread tips, quick-flip cam locks,
// contoured cork grips, woven wrist straps, twin-barrel keeper clip, and clip-on trail LED compass beacon.

export const meta = {
  id: 'trekking_walk_poles',
  name: 'Telescopic Trekking Walk Poles',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'telescopic_extension', 'camp_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'hiking', 'trekking', 'walking_poles', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top pommel mount on left walking pole for trail charm or status marker',
    slot_2: 'Top pommel mount on right walking pole for trail charm or status marker',
    interior_socket: 'Front keeper clip attachment point for small camp tags or carabiners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_cork',
      options: ['alpine_cork', 'glacier_carbon', 'sunset_trail']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.95,
      max: 1.35,
      step: 0.05
    },
    hasSnowBaskets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Cork Pair',
      values: { colorway: 'alpine_cork', accentColor: '', poleHeight: 1.15, hasSnowBaskets: true, extendAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Collapsed Trail Ultralight',
      values: { colorway: 'glacier_carbon', accentColor: '', poleHeight: 0.95, hasSnowBaskets: false, extendAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Summit Poles',
      values: { colorway: 'sunset_trail', accentColor: '', poleHeight: 1.35, hasSnowBaskets: true, extendAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ridge Beacon',
      values: { colorway: 'glacier_carbon', accentColor: '#00E5FF', poleHeight: 1.18, hasSnowBaskets: true, extendAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Summer Trekker Pair',
      values: { colorway: 'sunset_trail', accentColor: '#FF9E2C', poleHeight: 1.05, hasSnowBaskets: false, extendAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hiking_camp_backpack',
    'camp_trail_lantern',
    'insulated_trail_thermos',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_cork', 'glacier_carbon', 'sunset_trail'], 'alpine_cork');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 0.95, 1.35, 1.15);
  const hasSnowBaskets = options.hasSnowBaskets !== undefined ? Boolean(options.hasSnowBaskets) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSnowBaskets, extendAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_cork:    { shaft: '#2F6F4E', trim: '#B8C4D0', brass: '#D4A24C', cork: '#C69563', rubber: '#2F343C', strap: '#C93B4B', glow: '#FF9E2C' },
    glacier_carbon: { shaft: '#3B4554', trim: '#CBD5E1', brass: '#7FA8D6', cork: '#9E7B56', rubber: '#242930', strap: '#2F6FD6', glow: '#00E5FF' },
    sunset_trail:   { shaft: '#C2533B', trim: '#D6DEE6', brass: '#E2AC4C', cork: '#D2A16E', rubber: '#32363E', strap: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_cork;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const L = strictLayout({
    S,
    totalH,
    poleHalfX: 0.092 * S,
    bootH: 0.068 * S,
    rBoot: 0.027 * S,
    basketY: 0.132 * S,
    rBasket: 0.064 * S,
    rMud: 0.030 * S,
    rLower: 0.0145 * S,
    rUpper: 0.0185 * S,
    clipY: totalH * 0.33,
    lockY: totalH * 0.50,
    extStroke: 0.22 * S,
    upperSpan: totalH * 0.34,
    sleeveH: 0.115 * S,
    gripH: 0.155 * S,
    rGrip: 0.026 * S,
    rPod: 0.024 * S
  });

  const matShaft = makeMat('mat_pole_shaft', 'primary_surface', {
    color: pal.shaft, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_pole_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pole_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_pole_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.76, metalness: 0.02, microKind: 'cork'
  });
  const matRubber = makeMat('mat_pole_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_pole_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matReflect = makeMat('mat_pole_reflect', 'emissive_core', {
    color: '#E6EEF5', roughness: 0.18, metalness: 0.32,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_pole_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_cork;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pole_shaft) matByName.mat_pole_shaft.color.set(p.shaft);
    if (matByName.mat_pole_metal) matByName.mat_pole_metal.color.set(p.trim);
    if (matByName.mat_pole_brass) matByName.mat_pole_brass.color.set(p.brass);
    if (matByName.mat_pole_cork) matByName.mat_pole_cork.color.set(p.cork);
    if (matByName.mat_pole_rubber) matByName.mat_pole_rubber.color.set(p.rubber);
    if (matByName.mat_pole_strap) matByName.mat_pole_strap.color.set(p.strap);
    if (matByName.mat_pole_reflect) {
      setDayEmissive(matByName.mat_pole_reflect, gHex, 0.04);
      setNightEmissive(matByName.mat_pole_reflect, gHex, 0.95);
    }
    if (matByName.mat_pole_beacon) {
      matByName.mat_pole_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_pole_beacon, gHex, 0.22);
      setNightEmissive(matByName.mat_pole_beacon, gHex, 1.55);
    }
  });

  const bootGeo = makeLatheProfile([
    [0, 0], [L.rBoot * 1.05, 0], [L.rBoot * 1.10, 0.012 * S],
    [L.rBoot * 0.92, 0.028 * S], [L.rBoot * 0.78, L.bootH * 0.75],
    [L.rLower * 1.24, L.bootH], [0, L.bootH]
  ], 14);
  const treadPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoot * 1.75, 0.022 * S, L.rBoot * 2.35, 0.006 * S, 2, 2.4));
  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rLower * 1.22, 0], [L.rLower * 1.28, 0.014 * S],
    [L.rLower * 1.12, 0.046 * S], [0, 0.046 * S]
  ], 12);
  const lowerShaftGeo = makeLatheProfile([
    [0, 0], [L.rLower, 0], [L.rLower, L.lockY - L.bootH + 0.03 * S], [0, L.lockY - L.bootH + 0.03 * S]
  ], 14);

  const basketHubGeo = makeLatheProfile([
    [0, 0], [L.rLower * 1.48, 0], [L.rLower * 1.58, 0.012 * S],
    [L.rLower * 1.48, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const snowRimGeo = makeLatheProfile([
    [L.rBasket * 0.78, 0], [L.rBasket, 0.004 * S], [L.rBasket, 0.016 * S],
    [L.rBasket * 0.80, 0.018 * S], [L.rBasket * 0.74, 0.009 * S], [L.rBasket * 0.78, 0]
  ], 18);
  const mudCollarGeo = makeLatheProfile([
    [0, 0], [L.rMud, 0.004 * S], [L.rMud * 0.94, 0.018 * S],
    [L.rLower * 1.45, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.012 * S, L.rBasket * 1.78, 0.003 * S, 1, 2.5));

  const lockBodyGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rUpper * 1.36, -0.028 * S], [L.rUpper * 1.46, -0.018 * S],
    [L.rUpper * 1.46, 0.022 * S], [L.rUpper * 1.32, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const lockLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.026 * S], [0.022 * S, -0.024 * S], [0.028 * S, 0.004 * S],
    [0.020 * S, 0.032 * S], [0, 0.028 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.010 * S],
    [0.013 * S, 0.012 * S], [0.013 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);

  const upperShaftGeo = makeLatheProfile([
    [0, -0.045 * S], [L.rUpper, -0.045 * S], [L.rUpper, L.upperSpan + 0.02 * S], [0, L.upperSpan + 0.02 * S]
  ], 14);
  const reflectBandGeo = makeLatheProfile([
    [0, 0], [L.rUpper + 0.0025 * S, 0], [L.rUpper + 0.0025 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rUpper * 1.18, 0.006 * S], [L.rGrip * 0.90, 0.022 * S],
    [L.rGrip * 0.84, L.sleeveH * 0.50], [L.rGrip * 0.92, L.sleeveH * 0.88],
    [L.rGrip * 0.98, L.sleeveH], [0, L.sleeveH]
  ], 16);
  const corkGripGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.96, 0.008 * S], [L.rGrip * 1.12, L.gripH * 0.28],
    [L.rGrip * 1.02, L.gripH * 0.56], [L.rGrip * 1.18, L.gripH * 0.84],
    [L.rGrip * 1.08, L.gripH], [0, L.gripH]
  ], 16);
  const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.07, 0.014 * S, L.gripH - 0.018 * S, {
    turns: 4.0, samples: 40, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
  });
  const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.25, 0.056 * S, L.rGrip * 2.75, 0.016 * S, 2, 2.35));
  const pommelCapGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.92, 0.002 * S], [L.rGrip * 0.82, 0.014 * S], [0, 0.018 * S]
  ], 14);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  const extOffsets = {};
  const gripTopLocalY = L.upperSpan + L.sleeveH + L.gripH + 0.048 * S;

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.poleHalfX;

    const boot = markNamedPart(makeMesh(`pole_${side}_rubber_boot`, bootGeo, matRubber));
    boot.position.set(px, 0, 0);
    animGroup.add(boot);

    const tread = makeMesh(`pole_${side}_tread_pad`, treadPadGeo, matRubber);
    tread.position.set(px, 0.011 * S, 0.009 * S);
    animGroup.add(tread);

    const ferrule = makeMesh(`pole_${side}_ferrule`, ferruleGeo, matMetal);
    ferrule.position.set(px, L.bootH - 0.008 * S, 0);
    animGroup.add(ferrule);

    const lowerShaft = markNamedPart(makeMesh(`pole_${side}_lower_shaft`, lowerShaftGeo, matShaft));
    lowerShaft.position.set(px, L.bootH, 0);
    animGroup.add(lowerShaft);

    const basketHub = makeMesh(`pole_${side}_basket_hub`, basketHubGeo, matRubber);
    basketHub.position.set(px, L.basketY, 0);
    animGroup.add(basketHub);

    if (hasSnowBaskets) {
      const snowRim = markNamedPart(makeMesh(`pole_${side}_snow_basket_rim`, snowRimGeo, matRubber));
      snowRim.position.set(px, L.basketY + 0.004 * S, 0);
      animGroup.add(snowRim);
      for (let si = 0; si < 3; si++) {
        const spoke = makeMesh(`pole_${side}_basket_spoke_${si + 1}`, spokeGeo, matRubber);
        spoke.position.set(px, L.basketY + 0.012 * S, 0);
        spoke.rotation.y = (si * Math.PI) / 3;
        animGroup.add(spoke);
      }
    } else {
      const mudCollar = markNamedPart(makeMesh(`pole_${side}_mud_collar`, mudCollarGeo, matRubber));
      mudCollar.position.set(px, L.basketY + 0.002 * S, 0);
      animGroup.add(mudCollar);
    }

    const lockBody = markNamedPart(makeMesh(`pole_${side}_cam_lock`, lockBodyGeo, matMetal));
    lockBody.position.set(px, L.lockY, 0);
    animGroup.add(lockBody);

    const screw = makeMesh(`pole_${side}_lock_screw`, thumbScrewGeo, matBrass);
    screw.position.set(px - sx * (L.rUpper * 1.38), L.lockY, 0);
    screw.rotation.z = sx * Math.PI * 0.5;
    animGroup.add(screw);

    const lockPivot = markNamedPart(mountPivotAtLocal(`lock_${side}_pivot`, animGroup, [px + sx * (L.rUpper * 1.40), L.lockY, 0], {
      role: 'cam_lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-55, 0] } : { z: [0, 55] }
    }));
    const lockOffset = makeOffsetGroup(lockPivot, `lock_${side}_offset`, { rot: [0, 0, sx * -0.14] });
    const leverMesh = makeMesh(`pole_${side}_lock_lever`, lockLeverGeo, matStrap);
    if (sx < 0) leverMesh.rotation.y = Math.PI;
    lockOffset.add(leverMesh);

    const extPivot = markNamedPart(mountPivotAtLocal(`pole_${side}_ext_pivot`, animGroup, [px, L.lockY, 0], {
      role: 'telescopic_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.extStroke] },
      defaultOpenRatio: extendAmount
    }));
    const extOffset = makeOffsetGroup(extPivot, `pole_${side}_ext_offset`, {
      rot: [0, 0, 0],
      pos: [0, extendAmount * L.extStroke, 0]
    });
    extOffsets[side] = extOffset;

    const upperShaft = markNamedPart(makeMesh(`pole_${side}_upper_shaft`, upperShaftGeo, matShaft));
    extOffset.add(upperShaft);

    const reflectBand = makeMesh(`pole_${side}_reflect_band`, reflectBandGeo, matReflect, false);
    reflectBand.position.set(0, L.upperSpan * 0.56, 0);
    extOffset.add(reflectBand);

    const sleeve = makeMesh(`pole_${side}_foam_sleeve`, sleeveGeo, matRubber);
    sleeve.position.set(0, L.upperSpan, 0);
    extOffset.add(sleeve);

    const gripY = L.upperSpan + L.sleeveH - 0.008 * S;
    const corkGrip = markNamedPart(makeMesh(`pole_${side}_cork_grip`, corkGripGeo, matCork));
    corkGrip.position.set(0, gripY, 0);
    extOffset.add(corkGrip);

    const gripWrap = makeMesh(`pole_${side}_grip_wrap`, gripWrapGeo, matRubber);
    gripWrap.position.set(0, gripY, 0);
    extOffset.add(gripWrap);

    const pommel = markNamedPart(makeMesh(`pole_${side}_pommel`, pommelGeo, matRubber));
    pommel.position.set(0, gripY + L.gripH + 0.014 * S, 0.010 * S);
    pommel.rotation.x = 0.22;
    extOffset.add(pommel);

    const pommelCap = makeMesh(`pole_${side}_pommel_cap`, pommelCapGeo, matBrass);
    pommelCap.position.set(0, gripY + L.gripH + 0.036 * S, 0.012 * S);
    pommelCap.rotation.x = 0.22;
    extOffset.add(pommelCap);

    const strapAnchorY = gripY + L.gripH - 0.012 * S;
    const strapPts = [
      [0, strapAnchorY, -L.rGrip * 0.65],
      [sx * 0.022 * S, strapAnchorY - 0.025 * S, -0.056 * S],
      [sx * 0.042 * S, strapAnchorY - 0.115 * S, -0.072 * S],
      [sx * 0.028 * S, strapAnchorY - 0.185 * S, -0.042 * S],
      [sx * 0.006 * S, strapAnchorY - 0.145 * S, -0.018 * S],
      [0, strapAnchorY - 0.028 * S, -L.rGrip * 0.72]
    ];
    const strapGeo = makeTaperedTube(strapPts, [0.009 * S, 0.012 * S, 0.016 * S, 0.015 * S, 0.012 * S, 0.009 * S], {
      tubularSeg: 24, radialSeg: 8, profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1]
    });
    const strapMesh = markNamedPart(makeMesh(`pole_${side}_wrist_strap`, strapGeo, matStrap));
    extOffset.add(strapMesh);
    strapGeo.dispose();

    const buckle = makeMesh(`pole_${side}_strap_buckle`, buckleGeo, matBrass);
    buckle.position.set(sx * 0.022 * S, strapAnchorY - 0.032 * S, -0.056 * S);
    extOffset.add(buckle);
  }

  const clipSpan = L.poleHalfX + L.rLower * 1.48;
  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-clipSpan, -0.026 * S], [clipSpan, -0.026 * S],
    [clipSpan, 0.026 * S], [-clipSpan, 0.026 * S]
  ], 0.042 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }), 0.12);
  const keeperClip = markNamedPart(makeMesh('poles_keeper_clip', clipGeo, matRubber));
  keeperClip.position.set(0, L.clipY, 0);
  animGroup.add(keeperClip);
  clipGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const badgePlate = makeMesh('poles_keeper_badge_plate', badgePlateGeo, matMetal);
  badgePlate.position.set(0, L.clipY, 0.026 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`keeper_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.poleHalfX * 0.54), L.clipY, sz * 0.027 * S);
      animGroup.add(riv);
    }
  }

  const matTrailDecal = makeCanvasDecal('mat_pole_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL PRO', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.24 });
  mountSurfaceDecal('poles_keeper_brand_decal', badgePlate, matTrailDecal, [0.082 * S, 0.030 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const beaconAnchorY = L.upperSpan + L.sleeveH + L.gripH - 0.14 * S;
  const carabinerGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12);
  const carabiner = markNamedPart(makeMesh('trail_carabiner_ring', carabinerGeo, matBrass));
  carabiner.position.set(0.042 * S, beaconAnchorY, -0.056 * S);
  carabiner.rotation.y = Math.PI * 0.28;
  extOffsets.l.add(carabiner);
  carabinerGeo.dispose();

  const podGeo = makeLatheProfile([
    [0, 0], [L.rPod * 0.88, 0], [L.rPod, 0.008 * S],
    [L.rPod, 0.036 * S], [L.rPod * 0.86, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const beaconPod = markNamedPart(makeMesh('trail_compass_beacon_pod', podGeo, matMetal));
  beaconPod.position.set(0.048 * S, beaconAnchorY - 0.054 * S, -0.056 * S);
  extOffsets.l.add(beaconPod);
  podGeo.dispose();

  const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPod * 0.54, 0)));
  const beaconLens = makeMesh('trail_beacon_led_lens', lensGeo, matBeacon, false);
  beaconLens.position.set(0.048 * S, beaconAnchorY - 0.032 * S, -0.056 * S + L.rPod * 0.88);
  extOffsets.l.add(beaconLens);
  lensGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_trail_compass_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5484D';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.30);
    ctx2d.lineTo(cx + w * 0.08, cy);
    ctx2d.lineTo(cx - w * 0.08, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + w * 0.30);
    ctx2d.lineTo(cx + w * 0.08, cy);
    ctx2d.lineTo(cx - w * 0.08, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15 });
  mountSurfaceDecal('trail_compass_dial_decal', beaconPod, matCompassDecal, [L.rPod * 1.48, L.rPod * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: extOffsets.l
  });

  bootGeo.dispose(); treadPadGeo.dispose(); ferruleGeo.dispose(); lowerShaftGeo.dispose();
  basketHubGeo.dispose(); snowRimGeo.dispose(); mudCollarGeo.dispose(); spokeGeo.dispose();
  lockBodyGeo.dispose(); lockLeverGeo.dispose(); thumbScrewGeo.dispose();
  upperShaftGeo.dispose(); reflectBandGeo.dispose(); sleeveGeo.dispose();
  corkGripGeo.dispose(); gripWrapGeo.dispose(); pommelGeo.dispose(); pommelCapGeo.dispose();
  buckleGeo.dispose(); rivetGeo.dispose();

  addSocket('slot_1', extOffsets.l, [0, gripTopLocalY, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', extOffsets.r, [0, gripTopLocalY, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.clipY + 0.025 * S, 0.036 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_walk_poles_main',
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