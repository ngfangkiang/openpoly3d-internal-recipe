// Asset: wooden_water_buckets | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_water_buckets',
  name: 'Wooden Water Buckets',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_handle', 'water_container', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'well', 'water', 'bucket', 'wood', 'cozy', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside primary bucket water cavity for floating pickups, fish, or splash VFX',
    top_stack: 'Top rim center of primary bucket for stacking lids, cloths, or small camp props',
    slot_1: 'Secondary bucket cavity or rim tool slot for dipper ladles or coiled camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_cedar', 'ironbound_well']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketLayout: {
      type: 'select',
      group: 'structure',
      default: 'pair_with_dipper',
      options: ['single_bucket', 'pair_side_by_side', 'pair_with_dipper']
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    bailTilt: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Well Pair & Dipper',
      values: { colorway: 'warm_oak', accentColor: '', bucketLayout: 'pair_with_dipper', bucketHeight: 0.42, bailTilt: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cedar Bucket',
      values: { colorway: 'weathered_cedar', accentColor: '', bucketLayout: 'single_bucket', bucketHeight: 0.34, bailTilt: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ironbound Well Set',
      values: { colorway: 'ironbound_well', accentColor: '', bucketLayout: 'pair_with_dipper', bucketHeight: 0.52, bailTilt: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Spring Buckets',
      values: { colorway: 'ironbound_well', accentColor: '#00E5FF', bucketLayout: 'pair_side_by_side', bucketHeight: 0.44, bailTilt: -0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Single Cedar Pail',
      values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', bucketLayout: 'single_bucket', bucketHeight: 0.50, bailTilt: 0.75, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_well_dipper',
    'camp_stone_water_well',
    'coopered_oak_water_barrel',
    'wooden_carrying_yoke'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_cedar', 'ironbound_well'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketLayout = pick(options.bucketLayout, ['single_bucket', 'pair_side_by_side', 'pair_with_dipper'], 'pair_with_dipper');
  const bucketHeight = clamp(options.bucketHeight, 0.34, 0.52, 0.42);
  const bailTilt = clamp(options.bailTilt, -1.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketLayout, bucketHeight, bailTilt, nightMode, scale: scaleVal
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
    warm_oak:        { wood: '#9C6B3F', woodDark: '#734A28', hoop: '#3E4550', brass: '#D4A24C', rope: '#C9B086', water: '#3A9ED6', glow: '#FF9E2C' },
    weathered_cedar: { wood: '#865438', woodDark: '#5E3824', hoop: '#524942', brass: '#C79246', rope: '#B8A07A', water: '#42A8B8', glow: '#FF9E2C' },
    ironbound_well:  { wood: '#6A4C36', woodDark: '#4B3424', hoop: '#2F3640', brass: '#B8C4D0', rope: '#B5A282', water: '#2E86C1', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasPair = bucketLayout !== 'single_bucket';
  const hasDipperAndRope = bucketLayout === 'pair_with_dipper';
  const hA = bucketHeight * S;
  const rBotA = 0.165 * S;
  const rTopA = 0.215 * S;
  const wallT = 0.022 * S;
  const hB = hA * 0.84;
  const rBotB = rBotA * 0.84;
  const rTopB = rTopA * 0.84;
  const pairGap = 0.072 * S;
  const pairSpanX = rTopA + rTopB + pairGap;
  const bucketAX = hasPair ? -pairSpanX * 0.44 : 0;
  const bucketAZ = hasPair ? 0.025 * S : 0;
  const bucketBX = hasPair ? pairSpanX * 0.56 : 0;
  const bucketBZ = hasPair ? -0.045 * S : 0;
  const waterYA = hA * 0.78;
  const waterYB = hB * 0.74;
  const earYA = hA + 0.012 * S;
  const earYB = hB + 0.010 * S;
  const bailArchHA = 0.24 * S;
  const bailArchHB = 0.20 * S;
  const ropeCenterX = bucketBX + rTopB * 0.25;
  const ropeCenterZ = bucketBZ + rTopB + 0.105 * S;

  const L = strictLayout({
    S, hasPair, hasDipperAndRope,
    hA, rBotA, rTopA, wallT,
    hB, rBotB, rTopB, pairGap, pairSpanX,
    bucketAX, bucketAZ, bucketBX, bucketBZ,
    waterYA, waterYB, earYA, earYB, bailArchHA, bailArchHB,
    ropeCenterX, ropeCenterZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_bucket_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bucket_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHoop = makeMat('mat_bucket_hoop', 'metal_hardware', {
    color: pal.hoop, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bucket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_bucket_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matCharm = makeMat('mat_bucket_charm', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_bucket_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5A381E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C589';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.quadraticCurveTo(w * 0.5 + 18, 48, w * 0.5, 62);
    ctx2d.quadraticCurveTo(w * 0.5 - 18, 48, w * 0.5, 22);
    ctx2d.fill();
    ctx2d.fillStyle = '#F6E2BC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING WELL', w * 0.5, h * 0.76, w - 34);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bucket_wood) matByName.mat_bucket_wood.color.set(p.wood);
    if (matByName.mat_bucket_wood_dark) matByName.mat_bucket_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bucket_hoop) matByName.mat_bucket_hoop.color.set(p.hoop);
    if (matByName.mat_bucket_brass) matByName.mat_bucket_brass.color.set(p.brass);
    if (matByName.mat_bucket_rope) matByName.mat_bucket_rope.color.set(p.rope);
    if (matByName.mat_bucket_water) {
      matByName.mat_bucket_water.color.set(p.water);
      setDayEmissive(matByName.mat_bucket_water, p.water, 0.0);
      setNightEmissive(matByName.mat_bucket_water, gHex, 0.38);
    }
    if (matByName.mat_bucket_charm) {
      matByName.mat_bucket_charm.color.set(gHex);
      setDayEmissive(matByName.mat_bucket_charm, gHex, 0.14);
      setNightEmissive(matByName.mat_bucket_charm, gHex, 1.35);
    }
  });

  function buildBucketUnit(cfg) {
    const {
      prefix, hostGroup, rBot, rTop, h, waterY, earY, bailArchH,
      hoopFracs, staveCount, pivotName, bailAngleRad, addPlaque, addCharm
    } = cfg;

    const rAtY = (y) => rBot + (rTop - rBot) * (y / h);
    const tiltRad = Math.atan2(rTop - rBot, h);
    const floorY = 0.036 * S;
    const segs = lodSeg(24, 16);

    const shellPts = [
      [0, 0],
      [rBot - 0.004 * S, 0],
      [rBot, 0.012 * S],
      [rTop, h - 0.008 * S],
      [rTop - L.wallT * 0.32, h + 0.006 * S],
      [rTop - L.wallT * 0.72, h + 0.005 * S],
      [rTop - L.wallT, h - 0.008 * S],
      [rBot - L.wallT, floorY + 0.008 * S],
      [rBot - L.wallT - 0.010 * S, floorY],
      [0, floorY]
    ];
    const bodyGeo = makeLatheProfile(shellPts, segs);
    const bodyMesh = markNamedPart(makeMesh(`${prefix}_body`, bodyGeo, matWoodDark));
    hostGroup.add(bodyMesh);
    bodyGeo.dispose();

    const staveH = h - 0.026 * S;
    const staveMidY = 0.016 * S + staveH * 0.5;
    const rMid = rAtY(staveMidY);
    const staveW = (2 * Math.PI * rMid / staveCount) * 0.86;
    const staveThick = 0.016 * S;
    const staveGeo = makeRoundedBox(staveW, staveH, staveThick, 0.0045 * S, 1, smoothVal, rTop / rBot);

    for (let i = 0; i < staveCount; i++) {
      const ang = (i / staveCount) * Math.PI * 2;
      const jitterR = (rand() - 0.5) * 0.0025 * S;
      const staveMat = i % 3 === 0 ? matWoodDark : matWood;
      const stave = makeMesh(`${prefix}_stave_${i}`, staveGeo, staveMat);
      const radialDist = rMid + jitterR;
      stave.position.set(Math.sin(ang) * radialDist, staveMidY, Math.cos(ang) * radialDist);
      stave.rotation.order = 'YXZ';
      stave.rotation.y = ang;
      stave.rotation.x = -tiltRad;
      hostGroup.add(stave);
    }
    staveGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.8));

    for (let hi = 0; hi < hoopFracs.length; hi++) {
      const yH = h * hoopFracs[hi];
      const hoopHalfH = 0.015 * S;
      const rInBot = rAtY(yH - hoopHalfH) + 0.001 * S;
      const rInTop = rAtY(yH + hoopHalfH) + 0.001 * S;
      const hoopT = 0.011 * S;
      const hoopPts = [
        [rInBot, yH - hoopHalfH],
        [rInBot + hoopT, yH - hoopHalfH + 0.002 * S],
        [rInTop + hoopT, yH + hoopHalfH - 0.002 * S],
        [rInTop, yH + hoopHalfH],
        [rInBot, yH - hoopHalfH]
      ];
      const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPts, segs));
      const hoopMesh = markNamedPart(makeMesh(`${prefix}_hoop_${hi}`, hoopGeo, matHoop));
      hostGroup.add(hoopMesh);
      hoopGeo.dispose();

      const rH = rAtY(yH) + hoopT;
      for (const [li, zSign] of [[0, 1], [1, -1]]) {
        const lap = makeMesh(`${prefix}_hoop_${hi}_lap_${li}`, lapGeo, matHoop);
        lap.position.set(0, yH, zSign * (rH - 0.002 * S));
        lap.rotation.x = -zSign * tiltRad;
        hostGroup.add(lap);
      }

      const rivetAngles = [0.22, -0.22, Math.PI * 0.5, -Math.PI * 0.5, Math.PI - 0.22, Math.PI + 0.22];
      for (let ri = 0; ri < rivetAngles.length; ri++) {
        const ra = rivetAngles[ri];
        const rv = makeMesh(`${prefix}_hoop_${hi}_rivet_${ri}`, rivetGeo, matBrass);
        rv.position.set(Math.sin(ra) * (rH + 0.002 * S), yH, Math.cos(ra) * (rH + 0.002 * S));
        hostGroup.add(rv);
      }
    }
    rivetGeo.dispose();
    lapGeo.dispose();

    const waterR = rAtY(waterY) - L.wallT * 0.72;
    const waterPts = [
      [0, waterY + 0.003 * S],
      [waterR * 0.28, waterY - 0.0015 * S],
      [waterR * 0.55, waterY + 0.002 * S],
      [waterR * 0.82, waterY - 0.001 * S],
      [waterR, waterY + 0.002 * S],
      [waterR, waterY - 0.018 * S],
      [0, waterY - 0.018 * S]
    ];
    const waterGeo = makeLatheProfile(waterPts, segs);
    const waterMesh = markNamedPart(makeMesh(`${prefix}_water`, waterGeo, matWater, false));
    hostGroup.add(waterMesh);
    waterGeo.dispose();

    const earProfile = [
      [-0.024 * S, -0.048 * S],
      [0.024 * S, -0.048 * S],
      [0.022 * S, 0.018 * S],
      [0.014 * S, 0.036 * S],
      [0, 0.042 * S],
      [-0.014 * S, 0.036 * S],
      [-0.022 * S, 0.018 * S]
    ];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earProfile, 0.016 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);

    const earSpanX = rTop + 0.014 * S;
    for (const [ei, sx] of [[0, 1], [1, -1]]) {
      const ear = markNamedPart(makeMesh(`${prefix}_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matHoop));
      ear.position.set(sx * (rTop + 0.004 * S), h - 0.004 * S, 0);
      hostGroup.add(ear);

      const pin = makeMesh(`${prefix}_ear_pin_${ei}`, pinGeo, matBrass);
      pin.position.set(sx * earSpanX, earY, 0);
      hostGroup.add(pin);
    }
    earGeo.dispose();
    pinGeo.dispose();

    if (addPlaque) {
      const plaqueY = h * 0.52;
      const plaqueR = rAtY(plaqueY) + 0.009 * S;
      const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.064 * S, 0.016 * S, 0.005 * S, 1, 2.6));
      const plaqueMesh = markNamedPart(makeMesh(`${prefix}_brand_plaque`, plaqueGeo, matWood));
      plaqueMesh.position.set(0, plaqueY, plaqueR);
      plaqueMesh.rotation.x = -tiltRad;
      hostGroup.add(plaqueMesh);
      plaqueGeo.dispose();

      mountSurfaceDecal(`${prefix}_brand_decal`, plaqueMesh, matBrandDecal, [0.104 * S, 0.052 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: hostGroup
      });
    }

    if (addCharm) {
      const charmLinkGeo = new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 6, 12);
      const charmLink = makeMesh(`${prefix}_charm_ring`, charmLinkGeo, matBrass);
      charmLink.position.set(earSpanX + 0.008 * S, earY - 0.018 * S, 0.006 * S);
      charmLink.rotation.y = Math.PI * 0.5;
      hostGroup.add(charmLink);
      charmLinkGeo.dispose();

      const charmBezelGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 8, 14);
      const charmBezel = makeMesh(`${prefix}_charm_bezel`, charmBezelGeo, matBrass);
      charmBezel.position.set(earSpanX + 0.012 * S, earY - 0.044 * S, 0.006 * S);
      charmBezel.rotation.y = Math.PI * 0.5;
      hostGroup.add(charmBezel);
      charmBezelGeo.dispose();

      const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
      const charmGem = markNamedPart(makeMesh(`${prefix}_charm_gem`, charmGemGeo, matCharm, false));
      charmGem.position.set(earSpanX + 0.012 * S, earY - 0.044 * S, 0.006 * S);
      charmGem.scale.set(0.65, 1.15, 0.95);
      hostGroup.add(charmGem);
      charmGemGeo.dispose();
    }

    const bailPivot = markNamedPart(mountPivotAtLocal(pivotName, hostGroup, [0, earY, 0], {
      role: 'bail_handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 85] },
      defaultOpenRatio: (bailTilt + 1) * 0.5
    }));
    const bailOffset = makeOffsetGroup(bailPivot, `${prefix}_bail_offset`, { rot: [bailAngleRad, 0, 0] });

    const archPts = [];
    const archSteps = 10;
    for (let k = 0; k <= archSteps; k++) {
      const t = k / archSteps;
      const theta = Math.PI * (1 - t);
      const x = Math.cos(theta) * earSpanX;
      const y = Math.sin(theta) * bailArchH;
      archPts.push([x, y, 0]);
    }
    const bailTubeGeo = makeTaperedTube(archPts, 0.0075 * S, lodSeg(18, 12), 8, {
      profile: 'round', capEnds: true
    });
    const bailTube = markNamedPart(makeMesh(`${prefix}_bail_arch`, bailTubeGeo, matHoop));
    bailOffset.add(bailTube);
    bailTubeGeo.dispose();

    const gripHalfL = 0.056 * S;
    const gripPts = [
      [0, -gripHalfL],
      [0.013 * S, -gripHalfL],
      [0.017 * S, -gripHalfL * 0.55],
      [0.019 * S, 0],
      [0.017 * S, gripHalfL * 0.55],
      [0.013 * S, gripHalfL],
      [0, gripHalfL]
    ];
    const gripGeo = makeLatheProfile(gripPts, lodSeg(14, 10));
    gripGeo.rotateZ(-Math.PI * 0.5);
    const gripMesh = markNamedPart(makeMesh(`${prefix}_bail_grip`, gripGeo, matWood));
    gripMesh.position.set(0, bailArchH, 0);
    bailOffset.add(gripMesh);
    gripGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.012 * S, 10);
    ferruleGeo.rotateZ(Math.PI * 0.5);
    for (const [fi, sx] of [[0, -1], [1, 1]]) {
      const ferr = makeMesh(`${prefix}_grip_ferrule_${fi}`, ferruleGeo, matBrass);
      ferr.position.set(sx * (gripHalfL + 0.004 * S), bailArchH, 0);
      bailOffset.add(ferr);
    }
    ferruleGeo.dispose();

    return { bodyMesh, bailPivot, bailOffset };
  }

  const bucketAGroup = makeGroup('bucket_primary_group');
  bucketAGroup.position.set(L.bucketAX, 0, L.bucketAZ);
  animGroup.add(bucketAGroup);

  buildBucketUnit({
    prefix: 'bucket_a',
    hostGroup: bucketAGroup,
    rBot: L.rBotA,
    rTop: L.rTopA,
    h: L.hA,
    waterY: L.waterYA,
    earY: L.earYA,
    bailArchH: L.bailArchHA,
    hoopFracs: bucketHeight >= 0.40 ? [0.16, 0.50, 0.84] : [0.20, 0.80],
    staveCount: 12,
    pivotName: 'lever_pivot',
    bailAngleRad: bailTilt * 1.15,
    addPlaque: true,
    addCharm: true
  });

  if (L.hasPair) {
    const bucketBGroup = makeGroup('bucket_secondary_group');
    bucketBGroup.position.set(L.bucketBX, 0, L.bucketBZ);
    bucketBGroup.rotation.y = -0.42;
    animGroup.add(bucketBGroup);

    buildBucketUnit({
      prefix: 'bucket_b',
      hostGroup: bucketBGroup,
      rBot: L.rBotB,
      rTop: L.rTopB,
      h: L.hB,
      waterY: L.waterYB,
      earY: L.earYB,
      bailArchH: L.bailArchHB,
      hoopFracs: [0.20, 0.80],
      staveCount: 10,
      pivotName: 'bail_b_pivot',
      bailAngleRad: -Math.max(0.45, Math.abs(bailTilt) * 0.95),
      addPlaque: false,
      addCharm: false
    });
  }

  if (L.hasDipperAndRope) {
    const ladleGroup = makeGroup('wooden_dipper_ladle');
    ladleGroup.position.set(L.bucketAX - L.rTopA * 0.16, L.waterYA + 0.014 * S, L.bucketAZ + L.rTopA * 0.08);
    ladleGroup.rotation.set(0.32, 0.55, -0.42);
    animGroup.add(ladleGroup);

    const rLadle = 0.056 * S;
    const ladleH = 0.052 * S;
    const cupPts = [
      [0, 0],
      [rLadle * 0.72, 0],
      [rLadle, ladleH],
      [rLadle - 0.008 * S, ladleH + 0.003 * S],
      [rLadle * 0.64, 0.010 * S],
      [0, 0.010 * S]
    ];
    const cupGeo = makeLatheProfile(cupPts, lodSeg(14, 10));
    const cupMesh = markNamedPart(makeMesh('dipper_cup', cupGeo, matWood));
    ladleGroup.add(cupMesh);
    cupGeo.dispose();

    const handlePts = [
      [rLadle * 0.88, ladleH * 0.76, 0],
      [rLadle + 0.085 * S, ladleH + 0.045 * S, 0],
      [rLadle + 0.195 * S, ladleH + 0.105 * S, 0],
      [rLadle + 0.255 * S, ladleH + 0.125 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.010 * S, 0.009 * S, 0.011 * S, 0.008 * S], 12, 8, {
      profile: 'round', capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh('dipper_handle', handleGeo, matWoodDark));
    ladleGroup.add(handleMesh);
    handleGeo.dispose();

    const ladleRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
    const ladleRing = makeMesh('dipper_hang_ring', ladleRingGeo, matBrass);
    ladleRing.position.set(rLadle + 0.262 * S, ladleH + 0.128 * S, 0);
    ladleGroup.add(ladleRing);
    ladleRingGeo.dispose();

    const ropePts = [];
    const rRopeTube = 0.013 * S;
    const coilTurns = 2.6;
    const coilSteps = 44;
    for (let k = 0; k <= coilSteps; k++) {
      const t = k / coilSteps;
      const ang = t * coilTurns * Math.PI * 2;
      const rCoil = (0.048 + t * 0.058) * S;
      const yCoil = rRopeTube + (k % 2 === 0 ? 0.001 * S : 0) + (t > 0.65 ? (t - 0.65) * 0.036 * S : 0);
      ropePts.push([Math.cos(ang) * rCoil, yCoil, Math.sin(ang) * rCoil]);
    }
    const ropeGeo = makeTaperedTube(ropePts, rRopeTube, lodSeg(38, 24), 8, {
      profile: 'round', capEnds: true
    });
    const ropeMesh = markNamedPart(makeMesh('well_rope_coil', ropeGeo, matRope));
    ropeMesh.position.set(L.ropeCenterX, 0, L.ropeCenterZ);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const ropeClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const ropeClasp = makeMesh('well_rope_clasp', ropeClaspGeo, matBrass);
    ropeClasp.position.set(L.ropeCenterX + 0.078 * S, rRopeTube * 1.15, L.ropeCenterZ);
    animGroup.add(ropeClasp);
    ropeClaspGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.bucketAX, L.waterYA, L.bucketAZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.bucketAX, L.hA + 0.006 * S, L.bucketAZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, L.hasPair ? [L.bucketBX, L.waterYB, L.bucketBZ] : [L.bucketAX, L.earYA, L.bucketAZ + L.rTopA], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(bucketAGroup, {
    name: 'col_bucket_primary',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasPair) {
    addAutoCollider(animGroup.getObjectByName('bucket_secondary_group'), {
      name: 'col_bucket_secondary',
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