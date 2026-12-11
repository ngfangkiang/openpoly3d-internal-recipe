// Asset: ice_bucket_tongs | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Articulated barware ice bucket tongs cradled on a stepped drip coaster with serrated claws & optional crystal ice cube.

export const meta = {
  id: 'ice_bucket_tongs',
  name: 'Ice Bucket Tongs',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'barware_utensil', 'articulated_pinch', 'customizable_colorway'],
  sceneTags: ['barware', 'tongs', 'ice', 'kitchen', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for handheld barware pickup and tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_speakeasy', 'obsidian_bar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tongsLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    pinchAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    hasIceCube: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Ice Tongs',
      values: { colorway: 'brushed_steel', accentColor: '', tongsLength: 0.34, pinchAmount: 0.35, hasIceCube: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Tongs',
      values: { colorway: 'obsidian_bar', accentColor: '', tongsLength: 0.28, pinchAmount: 0.10, hasIceCube: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Speakeasy Set',
      values: { colorway: 'copper_speakeasy', accentColor: '', tongsLength: 0.44, pinchAmount: 0.65, hasIceCube: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Frosted Lounge Glow',
      values: { colorway: 'obsidian_bar', accentColor: '#00E5FF', tongsLength: 0.36, pinchAmount: 0.70, hasIceCube: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Wide Copper Tongs',
      values: { colorway: 'copper_speakeasy', accentColor: '#FF9E2C', tongsLength: 0.40, pinchAmount: 0.0, hasIceCube: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'insulated_ice_bucket',
    'cocktail_shaker_set',
    'crystal_rocks_glass',
    'barware_strainer_spoon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_speakeasy', 'obsidian_bar'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tongsLength = clamp(options.tongsLength, 0.28, 0.44, 0.34);
  const pinchAmount = clamp(options.pinchAmount, 0.0, 1.0, 0.35);
  const hasIceCube = options.hasIceCube !== undefined ? Boolean(options.hasIceCube) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tongsLength, pinchAmount, hasIceCube, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    brushed_steel:    { metal: '#BCC6D2', trim: '#D4A24C', grip: '#7E5434', cork: '#9A7248', chill: '#7EE8FA' },
    copper_speakeasy: { metal: '#C97B53', trim: '#E5B869', grip: '#5A3A22', cork: '#8B633C', chill: '#FF9E2C' },
    obsidian_bar:     { metal: '#3C434E', trim: '#C8A252', grip: '#2C313A', cork: '#755638', chill: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const chillHex = resolveHex(accentColor, pal.chill);

  const rCoaster = 0.132 * S;
  const rWell = rCoaster * 0.72;
  const coasterH = 0.032 * S;
  const wellY = 0.016 * S;
  const iceSize = 0.084 * S;
  const armLen = tongsLength * 0.76 * S;
  const hingeHalfX = 0.026 * S;
  const bowY = wellY + iceSize * 0.54 + armLen;
  const bowArchH = 0.036 * S;
  const pinchRad = 0.15 - pinchAmount * 0.18;

  const L = strictLayout({
    S, rCoaster, rWell, coasterH, wellY, iceSize,
    armLen, hingeHalfX, bowY, bowArchH, pinchRad
  });

  const matMetal = makeMat('mat_tongs_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tongs_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.27, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_tongs_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.74, metalness: 0.03, microKind: 'knurled_grip'
  });
  const matCork = makeMat('mat_coaster_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matIceOuter = makeMat('mat_ice_glass', 'glass_clear', {
    color: '#DCF6FF', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matIceCore = makeMat('mat_ice_chill_core', 'emissive_core', {
    color: chillHex, roughness: 0.16, metalness: 0.05,
    emissive: chillHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: chillHex, dayEmissiveIntensity: 0.16,
    nightEmissive: chillHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const cHex = rHex(applied.accentColor, p.chill);
    if (matByName.mat_tongs_metal) matByName.mat_tongs_metal.color.set(p.metal);
    if (matByName.mat_tongs_trim) matByName.mat_tongs_trim.color.set(p.trim);
    if (matByName.mat_tongs_grip) matByName.mat_tongs_grip.color.set(p.grip);
    if (matByName.mat_coaster_cork) matByName.mat_coaster_cork.color.set(p.cork);
    if (matByName.mat_ice_chill_core) {
      matByName.mat_ice_chill_core.color.set(cHex);
      setDayEmissive(matByName.mat_ice_chill_core, cHex, 0.16);
      setNightEmissive(matByName.mat_ice_chill_core, cHex, 1.25);
    }
  });

  // 1. Stepped Barware Drip Coaster & Cork Base
  const corkGeo = makeLatheProfile([
    [0, 0], [L.rCoaster * 0.92, 0], [L.rCoaster * 0.95, 0.008 * S], [0, 0.008 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('coaster_cork_pad', corkGeo, matCork)));
  corkGeo.dispose();

  const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.006 * S], [L.rCoaster * 0.94, 0.006 * S], [L.rCoaster, 0.018 * S],
    [L.rCoaster, L.coasterH - 0.004 * S], [L.rCoaster * 0.93, L.coasterH],
    [L.rWell + 0.008 * S, L.coasterH], [L.rWell, L.wellY], [0, L.wellY]
  ], 24));
  const coasterMesh = markNamedPart(makeMesh('coaster_tray_base', coasterGeo, matMetal));
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const rimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoaster * 0.96, L.coasterH - 0.012 * S], [L.rCoaster + 0.004 * S, L.coasterH - 0.010 * S],
    [L.rCoaster + 0.004 * S, L.coasterH - 0.003 * S], [L.rCoaster * 0.96, L.coasterH - 0.002 * S]
  ], 24));
  animGroup.add(makeMesh('coaster_rim_ring', rimRingGeo, matTrim));
  rimRingGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const plinthMesh = markNamedPart(makeMesh('coaster_front_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.coasterH * 0.56, L.rCoaster - 0.002 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_coaster_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B869';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR ICE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('coaster_crest_decal', plinthMesh, matBadgeDecal, [0.056 * S, 0.016 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 2. Rear C-Hook Barware Display Stand (Zero-Floating Structural Spine)
  const standBaseZ = -L.rCoaster * 0.80;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.036 * S, 0.007 * S, 1, 2.6));
  const bracketMesh = markNamedPart(makeMesh('stand_rear_bracket', bracketGeo, matTrim));
  bracketMesh.position.set(0, L.coasterH + 0.005 * S, standBaseZ);
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rMesh = makeMesh(`stand_bracket_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rMesh.position.set(sx * 0.014 * S, L.coasterH + 0.015 * S, standBaseZ - 0.012 * S);
    animGroup.add(rMesh);
  }

  const spinePts = [
    [0, L.coasterH + 0.002 * S, standBaseZ],
    [0, L.coasterH + L.armLen * 0.36, standBaseZ - 0.022 * S],
    [0, L.coasterH + L.armLen * 0.78, standBaseZ - 0.012 * S],
    [0, L.bowY + L.bowArchH * 0.72, -0.042 * S],
    [0, L.bowY + L.bowArchH * 0.86, 0]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.011 * S, 0.010 * S, 0.009 * S, 0.0085 * S, 0.008 * S], 18, 8, { profile: 'strap', aspect: 1.5 }));
  animGroup.add(markNamedPart(makeMesh('stand_arch_spine', spineGeo, matMetal)));
  spineGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.030 * S, 0.007 * S, 1, 2.5));
  const saddleMesh = markNamedPart(makeMesh('stand_cradle_saddle', saddleGeo, matTrim));
  saddleMesh.position.set(0, L.bowY + L.bowArchH * 0.88, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  // 3. Tongs Spring Bow Bridge, Reinforcement Collar & Hanging Loop
  const bowPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = Math.PI * t;
    bowPts.push([
      Math.cos(ang) * L.hingeHalfX,
      L.bowY + Math.sin(ang) * L.bowArchH,
      0
    ]);
  }
  const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, 0.0085 * S, 16, 8, { profile: 'strap', aspect: 2.1, normalHint: [0, 0, 1] }));
  animGroup.add(markNamedPart(makeMesh('tongs_bow_bridge', bowGeo, matMetal)));
  bowGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const collarMesh = markNamedPart(makeMesh('tongs_bow_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bowY + L.bowArchH + 0.002 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 16);
  const hangLoop = markNamedPart(makeMesh('tongs_hang_loop', hangLoopGeo, matTrim));
  hangLoop.position.set(0, L.bowY + L.bowArchH + 0.022 * S, 0);
  animGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // 4. Articulated Left & Right Tongs Arms, Grip Pads, Rivets, Scalloped Claws & Ice Teeth
  const clawGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.044 * S, 0.056 * S, 0.0065 * S, 6.0, 2.5, { segX: 8, segY: 8, oval: 0.72 }));
  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.006 * S, 0], [0.006 * S, 0], [0, 0.013 * S]],
    0.006 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 }
  ));

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${side}_pivot`, animGroup, [sgn * L.hingeHalfX, L.bowY, 0], {
      role: `tongs_jaw_${side}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-14, 18] } : { z: [-18, 14] },
      defaultOpenRatio: 1 - pinchAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, `jaw_${side}_offset`, { rot: [0, 0, sgn * L.pinchRad] });

    const armPts = [
      [0, 0.006 * S, 0],
      [sgn * 0.024 * S, -L.armLen * 0.24, 0],
      [sgn * 0.036 * S, -L.armLen * 0.56, 0],
      [sgn * 0.032 * S, -L.armLen * 0.86, 0],
      [sgn * 0.024 * S, -L.armLen, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.0085 * S, 0.009 * S, 0.0095 * S, 0.0085 * S, 0.0075 * S], 16, 8, {
      profile: 'strap', aspect: 2.1, normalHint: [0, 0, 1]
    }));
    jawOffset.add(markNamedPart(makeMesh(`tongs_arm_${side}`, armGeo, matMetal)));
    armGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.armLen * 0.36, 0.030 * S, 0.005 * S, 1, 2.4));
    const gripMesh = markNamedPart(makeMesh(`tongs_grip_${side}`, gripGeo, matGrip));
    gripMesh.position.set(sgn * 0.038 * S, -L.armLen * 0.50, 0);
    gripMesh.rotation.z = sgn * 0.04;
    jawOffset.add(gripMesh);
    gripGeo.dispose();

    for (const [ri, ryFrac] of [[1, -0.38], [2, -0.62]]) {
      const rv = makeMesh(`tongs_rivet_${side}_${ri}`, rivetGeo, matTrim);
      rv.position.set(sgn * 0.045 * S, L.armLen * ryFrac, 0);
      jawOffset.add(rv);
    }

    const clawMesh = markNamedPart(makeMesh(`tongs_claw_${side}`, clawGeo, matMetal));
    clawMesh.position.set(sgn * 0.024 * S, -L.armLen - 0.010 * S, 0);
    clawMesh.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    jawOffset.add(clawMesh);

    for (const [ti, tzOff] of [[1, -0.013 * S], [2, 0], [3, 0.013 * S]]) {
      const tooth = makeMesh(`tongs_tooth_${side}_${ti}`, toothGeo, matTrim);
      tooth.position.set(sgn * 0.019 * S, -L.armLen - 0.016 * S, tzOff);
      tooth.rotation.z = sgn * Math.PI * 0.5;
      jawOffset.add(tooth);
    }
  }
  rivetGeo.dispose();
  clawGeo.dispose();
  toothGeo.dispose();

  // 5. Optional Crystal Ice Cube & Frosted Chill Core (Structure Knob)
  if (hasIceCube) {
    const iceOuterGeo = makeRoundedBox(L.iceSize, L.iceSize, L.iceSize, 0.015 * S, 2, 2.35);
    const iceOuter = markNamedPart(makeMesh('ice_cube_outer', iceOuterGeo, matIceOuter, false));
    iceOuter.position.set(0, L.wellY + L.iceSize * 0.5, 0);
    iceOuter.rotation.y = 0.22;
    animGroup.add(iceOuter);
    iceOuterGeo.dispose();

    const coreGeo = makeSmoothBlob(L.iceSize * 0.30, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 11
    });
    const iceCore = markNamedPart(makeMesh('ice_cube_chill_core', coreGeo, matIceCore, false));
    iceCore.position.set(0, L.wellY + L.iceSize * 0.5, 0);
    animGroup.add(iceCore);
    coreGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const [bi, bx, bz, bs] of [
      [1, 0.056, 0.044, 1.0],
      [2, -0.048, 0.052, 0.85],
      [3, 0.036, -0.058, 0.78]
    ]) {
      const bead = makeMesh(`ice_drip_bead_${bi}`, beadGeo, matIceOuter, false);
      bead.position.set(bx * S, L.wellY + 0.004 * S, bz * S);
      bead.scale.set(bs * 1.2, bs * 0.55, bs * 1.2);
      animGroup.add(bead);
    }
    beadGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bowY * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_ice_tongs_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}