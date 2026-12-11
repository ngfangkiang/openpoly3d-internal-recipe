// Asset: champagne_ice_bucket | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'champagne_ice_bucket',
  name: 'Champagne Ice Bucket',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'celebration_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'champagne', 'ice_bucket', 'party', 'gala', 'celebration', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chilled ice bed for bottle swap or cold mist VFX emitter',
    top_stack: 'Upper rim center anchor for celebration garnish or sparkler VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_gala',
      options: ['silver_gala', 'rose_gold_vip', 'antique_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasPedestalStand: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasTowelAndTongs: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Gala Tabletop',
      values: { colorway: 'silver_gala', accentColor: '', bucketWidth: 0.28, hasPedestalStand: false, hasTowelAndTongs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Cooler',
      values: { colorway: 'antique_brass', accentColor: '', bucketWidth: 0.22, hasPedestalStand: false, hasTowelAndTongs: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand VIP Floor Stand',
      values: { colorway: 'rose_gold_vip', accentColor: '', bucketWidth: 0.34, hasPedestalStand: true, hasTowelAndTongs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Lounge Glow',
      values: { colorway: 'silver_gala', accentColor: '#00E5FF', bucketWidth: 0.30, hasPedestalStand: false, hasTowelAndTongs: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Brass Pedestal',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', bucketWidth: 0.26, hasPedestalStand: true, hasTowelAndTongs: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'champagne_flute_pair',
    'festive_serving_tray',
    'gala_balloon_arch',
    'new_year_confetti_cannon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_gala', 'rose_gold_vip', 'antique_brass'], 'silver_gala');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.22, 0.36, 0.28);
  const hasPedestalStand = options.hasPedestalStand !== undefined ? Boolean(options.hasPedestalStand) : false;
  const hasTowelAndTongs = options.hasTowelAndTongs !== undefined ? Boolean(options.hasTowelAndTongs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, hasPedestalStand, hasTowelAndTongs, nightMode, scale: scaleVal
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
    silver_gala: {
      bucket: '#C8D2DC', trim: '#98A4B2', hardware: '#D8E0E8',
      bottle: '#1D5B38', foil: '#E2B84C', linen: '#F4EFE6',
      linenTrim: '#D4A24C', ice: '#BFEAFF', slush: '#D8F2FF', led: '#00E5FF'
    },
    rose_gold_vip: {
      bucket: '#D89A86', trim: '#B5735E', hardware: '#E5B29E',
      bottle: '#242A33', foil: '#F0C868', linen: '#F6E4E0',
      linenTrim: '#C97B63', ice: '#C8ECFF', slush: '#E0F4FF', led: '#FF3B6B'
    },
    antique_brass: {
      bucket: '#D4A24C', trim: '#8F682B', hardware: '#E0B866',
      bottle: '#5A1F2B', foil: '#E8D088', linen: '#EFE6D4',
      linenTrim: '#8F682B', ice: '#B8E4F8', slush: '#D4EEFA', led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_gala;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rRim = bucketWidth * 0.5 * S;
  const rFoot = rRim * 0.66;
  const rWaist = rRim * 0.60;
  const bucketH = Math.max(0.24 * S, bucketWidth * 0.94 * S);
  const wallThick = 0.013 * S;
  const standH = hasPedestalStand ? 0.56 * S : 0.0;
  const bucketBaseY = hasPedestalStand ? standH : 0.008 * S;
  const rBottle = Math.min(0.046 * S, rRim * 0.34);
  const bottleH = 0.32 * S;
  const iceBedY = bucketBaseY + bucketH * 0.72;
  const rStandBase = Math.max(0.17 * S, rRim * 1.18);

  const L = strictLayout({
    S, rRim, rFoot, rWaist, bucketH, wallThick, standH, bucketBaseY,
    rBottle, bottleH, iceBedY, rStandBase,
    hasPedestalStand, hasTowelAndTongs
  });

  const matBucket = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.bucket, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bucket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_bucket_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBottle = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.bottle, roughness: 0.12, metalness: 0.12,
    clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matFoil = makeMat('mat_bottle_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
    color: '#B68958', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matPad = makeMat('mat_base_pad', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLinen = makeMat('mat_linen_towel', 'cloth_accent', {
    color: pal.linen, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLinenTrim = makeMat('mat_linen_trim', 'cloth_accent', {
    color: pal.linenTrim, roughness: 0.72, metalness: 0.06
  });
  const matSlush = makeMat('mat_ice_slush', 'primary_surface', {
    color: pal.slush, roughness: 0.16, metalness: 0.06
  });
  const matIce = makeMat('mat_ice_cube', 'glass_clear', {
    color: pal.ice, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_ring', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_gala;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.bucket);
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_hardware) matByName.mat_bucket_hardware.color.set(p.hardware);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.bottle);
    if (matByName.mat_bottle_foil) matByName.mat_bottle_foil.color.set(p.foil);
    if (matByName.mat_linen_towel) matByName.mat_linen_towel.color.set(p.linen);
    if (matByName.mat_linen_trim) matByName.mat_linen_trim.color.set(p.linenTrim);
    if (matByName.mat_ice_slush) matByName.mat_ice_slush.color.set(p.slush);
    if (matByName.mat_ice_cube) matByName.mat_ice_cube.color.set(p.ice);
    if (matByName.mat_led_ring) {
      matByName.mat_led_ring.color.set(lHex);
      setDayEmissive(matByName.mat_led_ring, lHex, 0.08);
      setNightEmissive(matByName.mat_led_ring, lHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Optional Floor-Standing Pedestal Stand or Tabletop Anti-Slip Pad
  if (L.hasPedestalStand) {
    const padGeo = makeLatheProfile([
      [0, 0], [L.rStandBase * 0.96, 0], [L.rStandBase * 0.96, 0.010 * S], [0, 0.010 * S]
    ], radialSeg);
    const padMesh = markNamedPart(makeMesh('stand_rubber_pad', padGeo, matPad));
    animGroup.add(padMesh);
    padGeo.dispose();

    const plinthGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rStandBase, 0.008 * S],
      [L.rStandBase, 0.024 * S],
      [L.rStandBase * 0.86, 0.036 * S],
      [L.rStandBase * 0.62, 0.056 * S],
      [0.044 * S, 0.082 * S],
      [0.030 * S, 0.095 * S],
      [0, 0.095 * S]
    ], radialSeg);
    const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matBucket));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const colGeo = makeLatheProfile([
      [0, 0.082 * S],
      [0.034 * S, 0.082 * S],
      [0.024 * S, 0.13 * S],
      [0.022 * S, 0.28 * S],
      [0.034 * S, 0.31 * S],
      [0.022 * S, 0.34 * S],
      [0.024 * S, L.standH - 0.05 * S],
      [0.046 * S, L.standH - 0.02 * S],
      [L.rFoot * 0.96, L.standH + 0.014 * S],
      [0, L.standH + 0.014 * S]
    ], radialSeg);
    const colMesh = markNamedPart(makeMesh('stand_column', colGeo, matTrim));
    animGroup.add(colMesh);
    colGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, L.standH - 0.008 * S],
      [L.rFoot * 1.06, L.standH - 0.008 * S],
      [L.rFoot * 1.09, L.standH + 0.018 * S],
      [L.rFoot * 0.95, L.standH + 0.022 * S],
      [0, L.standH + 0.022 * S]
    ], radialSeg);
    const collarMesh = markNamedPart(makeMesh('stand_cradle_collar', collarGeo, matHardware));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const strutPts = [
        [ca * 0.020 * S, L.standH - 0.085 * S, sa * 0.020 * S],
        [ca * L.rFoot * 0.72, L.standH - 0.045 * S, sa * L.rFoot * 0.72],
        [ca * L.rFoot * 1.02, L.standH + 0.008 * S, sa * L.rFoot * 1.02]
      ];
      const strutGeo = makeTaperedTube(strutPts, [0.009 * S, 0.008 * S, 0.007 * S], lodSeg(10, 6), 8);
      const strutMesh = makeMesh(`stand_bracket_${i + 1}`, strutGeo, matHardware);
      animGroup.add(strutMesh);
      strutGeo.dispose();
    }
  } else {
    const padGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.94, 0.010 * S], [0, 0.010 * S]
    ], radialSeg);
    const padMesh = markNamedPart(makeMesh('bucket_rubber_pad', padGeo, matPad));
    animGroup.add(padMesh);
    padGeo.dispose();
  }

  // 2. Hero Double-Walled Hollow Champagne Bucket
  const bY = L.bucketBaseY;
  const bH = L.bucketH;
  const rInnerRim = L.rRim - L.wallThick;
  const rInnerBot = L.rWaist * 0.88;
  const bucketProfile = [
    [0, bY],
    [L.rFoot, bY],
    [L.rFoot * 1.02, bY + bH * 0.06],
    [L.rWaist, bY + bH * 0.14],
    [L.rWaist * 1.06, bY + bH * 0.28],
    [L.rRim * 0.86, bY + bH * 0.56],
    [L.rRim * 0.97, bY + bH * 0.86],
    [L.rRim * 1.05, bY + bH * 0.96],
    [L.rRim * 1.02, bY + bH],
    [rInnerRim, bY + bH],
    [rInnerRim * 0.97, bY + bH * 0.93],
    [rInnerRim * 0.86, bY + bH * 0.56],
    [rInnerBot, bY + bH * 0.16],
    [0, bY + bH * 0.16]
  ];
  const bucketGeo = makeLatheProfile(bucketProfile, radialSeg);
  const bucketMesh = markNamedPart(makeMesh('bucket_shell', bucketGeo, matBucket));
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  // Decorative Stepped Trim Rings & Recessed Night LED Accent Ring
  const lowerRingGeo = makeLatheProfile([
    [L.rWaist * 0.98, bY + bH * 0.11],
    [L.rWaist * 1.07, bY + bH * 0.125],
    [L.rWaist * 1.07, bY + bH * 0.165],
    [L.rWaist * 0.98, bY + bH * 0.18],
    [L.rWaist * 0.98, bY + bH * 0.11]
  ], radialSeg);
  const lowerRing = markNamedPart(makeMesh('bucket_waist_ring', lowerRingGeo, matTrim));
  animGroup.add(lowerRing);
  lowerRingGeo.dispose();

  const upperRingGeo = makeLatheProfile([
    [L.rRim * 0.94, bY + bH * 0.81],
    [L.rRim * 1.015, bY + bH * 0.825],
    [L.rRim * 1.015, bY + bH * 0.865],
    [L.rRim * 0.95, bY + bH * 0.88],
    [L.rRim * 0.94, bY + bH * 0.81]
  ], radialSeg);
  const upperRing = markNamedPart(makeMesh('bucket_upper_ring', upperRingGeo, matTrim));
  animGroup.add(upperRing);
  upperRingGeo.dispose();

  const ledRingGeo = makeLatheProfile([
    [L.rFoot * 0.97, bY + bH * 0.045],
    [L.rFoot * 1.045, bY + bH * 0.055],
    [L.rFoot * 1.045, bY + bH * 0.088],
    [L.rFoot * 0.97, bY + bH * 0.098],
    [L.rFoot * 0.97, bY + bH * 0.045]
  ], radialSeg);
  const ledRing = markNamedPart(makeMesh('bucket_led_ring', ledRingGeo, matLed, false));
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // 3. Twin Sculpted Drop-Ring Handles (+X and -X)
  const handleY = bY + bH * 0.67;
  const handleWallR = L.rRim * 0.90;
  const bossGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.028 * S, -0.012 * S],
    [0.030 * S, 0.004 * S],
    [0.022 * S, 0.014 * S],
    [0.012 * S, 0.020 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 10, lodSeg(18, 12));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = markNamedPart(makeMesh(`handle_boss_${tag}`, bossGeo, matTrim));
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * handleWallR, handleY, 0);
    animGroup.add(boss);

    const lug = makeMesh(`handle_lug_${tag}`, lugGeo, matHardware);
    lug.position.set(sx * (handleWallR + 0.016 * S), handleY - 0.002 * S, 0);
    animGroup.add(lug);

    const ring = markNamedPart(makeMesh(`handle_ring_${tag}`, ringGeo, matHardware));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * -0.22;
    ring.position.set(sx * (handleWallR + 0.026 * S), handleY - 0.030 * S, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  lugGeo.dispose();
  ringGeo.dispose();

  // 4. Front & Back Embossed Crest Medallions (+Z Hero & -Z Back-3/4 Polish)
  const crestPts = [
    [-0.032 * S, 0.032 * S],
    [0.032 * S, 0.032 * S],
    [0.038 * S, 0.0],
    [0.022 * S, -0.032 * S],
    [0, -0.042 * S],
    [-0.022 * S, -0.032 * S],
    [-0.038 * S, 0.0]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const crestY = bY + bH * 0.52;
  const crestZ = L.rRim * 0.84;

  const crestFront = markNamedPart(makeMesh('bucket_crest_front', crestGeo, matTrim));
  crestFront.position.set(0, crestY, crestZ);
  crestFront.rotation.x = -0.14;
  animGroup.add(crestFront);

  const crestBack = makeMesh('bucket_crest_back', crestGeo, matTrim);
  crestBack.position.set(0, crestY, -crestZ);
  crestBack.rotation.x = 0.14;
  animGroup.add(crestBack);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bucket_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2620';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B84C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F6DF98';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6DF98';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BRUT', w * 0.5, h * 0.43, w * 0.62);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('1928', w * 0.5, h * 0.64, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('bucket_front_crest_decal', crestFront, matCrestDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Chilled Ice Bed & Faceted Ice Cubes
  const rIceBed = rInnerRim * 0.90;
  const slushGeo = makeLatheProfile([
    [0, L.iceBedY - 0.03 * S],
    [rIceBed, L.iceBedY - 0.03 * S],
    [rIceBed, L.iceBedY],
    [rIceBed * 0.55, L.iceBedY + 0.012 * S],
    [0, L.iceBedY + 0.016 * S]
  ], radialSeg);
  const slushMesh = markNamedPart(makeMesh('ice_water_bed', slushGeo, matSlush));
  animGroup.add(slushMesh);
  slushGeo.dispose();

  const cubeBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.034 * S, 0.030 * S, 0.034 * S, 0.006 * S, 1, 2.4
  )));
  const cubeCount = 10;
  for (let ci = 0; ci < cubeCount; ci++) {
    const ringFrac = ci < 7 ? 0.62 : 0.34;
    const ang = (ci * Math.PI * 2) / (ci < 7 ? 7 : 3) + (ci >= 7 ? 0.55 : 0.15);
    const rad = rIceBed * ringFrac * (0.86 + rand() * 0.16);
    const cx = Math.cos(ang) * rad;
    const cz = Math.sin(ang) * rad;
    const cy = L.iceBedY + (ci >= 7 ? 0.016 * S : 0.006 * S) + rand() * 0.008 * S;
    const cube = makeMesh(`ice_cube_${ci + 1}`, cubeBaseGeo, matIce, false);
    cube.position.set(cx, cy, cz);
    cube.rotation.set((rand() - 0.5) * 0.7, rand() * Math.PI, (rand() - 0.5) * 0.7);
    const cs = 0.85 + rand() * 0.30;
    cube.scale.set(cs, cs * 0.92, cs);
    animGroup.add(cube);
  }
  cubeBaseGeo.dispose();

  // 6. Hero Tilted Champagne Bottle
  const bottleGroup = markNamedPart(makeGroup('champagne_bottle_group'));
  bottleGroup.position.set(0.012 * S, bY + bH * 0.34, -0.008 * S);
  bottleGroup.rotation.set(0.16, 0.28, -0.24);
  animGroup.add(bottleGroup);

  const rB = L.rBottle;
  const hB = L.bottleH;
  const bottleProfile = [
    [0, 0],
    [rB * 0.94, 0],
    [rB, hB * 0.04],
    [rB, hB * 0.42],
    [rB * 0.94, hB * 0.52],
    [rB * 0.68, hB * 0.64],
    [rB * 0.42, hB * 0.76],
    [rB * 0.34, hB * 0.92],
    [rB * 0.40, hB * 0.95],
    [rB * 0.36, hB],
    [0, hB]
  ];
  const bottleGeo = makeLatheProfile(bottleProfile, lodSeg(22, 14));
  const bottleMesh = markNamedPart(makeMesh('champagne_bottle_body', bottleGeo, matBottle));
  bottleGroup.add(bottleMesh);
  bottleGeo.dispose();

  const foilProfile = [
    [0, hB * 0.74],
    [rB * 0.46, hB * 0.74],
    [rB * 0.37, hB * 0.92],
    [rB * 0.43, hB * 0.955],
    [rB * 0.40, hB * 1.005],
    [0, hB * 1.005]
  ];
  const foilGeo = makeLatheProfile(foilProfile, lodSeg(20, 12));
  const foilMesh = markNamedPart(makeMesh('champagne_foil_capsule', foilGeo, matFoil));
  bottleGroup.add(foilMesh);
  foilGeo.dispose();

  const corkProfile = [
    [0, hB * 0.99],
    [rB * 0.30, hB * 0.99],
    [rB * 0.32, hB * 1.045],
    [rB * 0.41, hB * 1.065],
    [rB * 0.38, hB * 1.095],
    [0, hB * 1.105]
  ];
  const corkGeo = makeLatheProfile(corkProfile, lodSeg(16, 10));
  const corkMesh = markNamedPart(makeMesh('champagne_cork', corkGeo, matCork));
  bottleGroup.add(corkMesh);
  corkGeo.dispose();

  const museletGeo = new THREE.TorusGeometry(rB * 0.38, 0.003 * S, 6, 14);
  const museletMesh = makeMesh('champagne_muselet_ring', museletGeo, matHardware);
  museletMesh.rotation.x = Math.PI * 0.5;
  museletMesh.position.set(0, hB * 1.055, 0);
  bottleGroup.add(museletMesh);
  museletGeo.dispose();

  const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    rB * 1.24, hB * 0.22, 0.010 * S, 0.003 * S, 1, 2.4
  ));
  const labelPlate = markNamedPart(makeMesh('champagne_label_plate', labelPlateGeo, matFoil));
  labelPlate.position.set(0, hB * 0.44, rB * 0.95);
  bottleGroup.add(labelPlate);
  labelPlateGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_champagne_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B3B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2318';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAND CRU', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#A87C24';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('CHAMPAGNE', w * 0.5, h * 0.66, w - 36);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('champagne_label_decal', labelPlate, matLabelDecal, [rB * 1.12, hB * 0.19], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: bottleGroup
  });

  // 7. Optional Draped Sommelier Linen Towel & Sculpted Ice Tongs
  if (L.hasTowelAndTongs) {
    const towelAng = -0.68;
    const tC = Math.cos(towelAng);
    const tS = Math.sin(towelAng);
    const towelPts = [
      [tC * (rInnerRim * 0.86), bY + bH * 0.80, tS * (rInnerRim * 0.86)],
      [tC * (L.rRim * 0.98), bY + bH * 1.02, tS * (L.rRim * 0.98)],
      [tC * (L.rRim * 1.08), bY + bH * 0.98, tS * (L.rRim * 1.08)],
      [tC * (L.rRim * 1.06), bY + bH * 0.72, tS * (L.rRim * 1.06)],
      [tC * (L.rRim * 0.98), bY + bH * 0.42, tS * (L.rRim * 0.98)],
      [tC * (L.rRim * 0.94), bY + bH * 0.24, tS * (L.rRim * 0.94)]
    ];
    const towelGeo = makeTaperedTube(towelPts, [0.036 * S, 0.044 * S, 0.048 * S, 0.052 * S, 0.055 * S, 0.056 * S], lodSeg(16, 10), 10, {
      profile: 'ribbon',
      aspect: 0.22,
      normalHint: [tC, 0.15, tS]
    });
    const towelMesh = markNamedPart(makeMesh('sommelier_towel', towelGeo, matLinen));
    animGroup.add(towelMesh);
    towelGeo.dispose();

    const trimPts = [
      [tC * (L.rRim * 0.96), bY + bH * 0.31, tS * (L.rRim * 0.96)],
      [tC * (L.rRim * 0.948), bY + bH * 0.27, tS * (L.rRim * 0.948)]
    ];
    const towelTrimGeo = makeTaperedTube(trimPts, [0.056 * S, 0.057 * S], 6, 8, {
      profile: 'ribbon',
      aspect: 0.26,
      normalHint: [tC, 0.15, tS]
    });
    const towelTrimMesh = makeMesh('sommelier_towel_stripe', towelTrimGeo, matLinenTrim);
    animGroup.add(towelTrimMesh);
    towelTrimGeo.dispose();

    // Sculpted Stainless Ice Tongs resting over rear-right rim
    const tongsGroup = markNamedPart(makeGroup('ice_tongs_group'));
    const tongAng = Math.PI * 0.78;
    tongsGroup.position.set(Math.cos(tongAng) * L.rRim * 0.98, bY + bH + 0.008 * S, Math.sin(tongAng) * L.rRim * 0.98);
    tongsGroup.rotation.set(0.12, -tongAng + Math.PI * 0.5, 0.08);
    animGroup.add(tongsGroup);

    const tongArmPts = [
      [0, 0.020 * S, -0.058 * S],
      [0.016 * S, 0.014 * S, -0.032 * S],
      [0.022 * S, 0.004 * S, 0.012 * S],
      [0.018 * S, -0.026 * S, 0.054 * S]
    ];
    const tongArmPtsR = tongArmPts.map(([x, y, z]) => [-x, y, z]);
    const tongGeoL = makeTaperedTube(tongArmPts, [0.0045 * S, 0.005 * S, 0.0055 * S, 0.0075 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
    const tongGeoR = makeTaperedTube(tongArmPtsR, [0.0045 * S, 0.005 * S, 0.0055 * S, 0.0075 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
    const tongL = makeMesh('ice_tongs_arm_l', tongGeoL, matHardware);
    const tongR = makeMesh('ice_tongs_arm_r', tongGeoR, matHardware);
    tongsGroup.add(tongL, tongR);
    tongGeoL.dispose();
    tongGeoR.dispose();

    const bowGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 6, 12, Math.PI * 1.15);
    const bowMesh = makeMesh('ice_tongs_bow', bowGeo, matHardware);
    bowMesh.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.92);
    bowMesh.position.set(0, 0.020 * S, -0.058 * S);
    tongsGroup.add(bowMesh);
    bowGeo.dispose();
  }

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.iceBedY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, bY + bH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_champagne_ice_bucket',
    type: 'capsule',
    axis: 'y',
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