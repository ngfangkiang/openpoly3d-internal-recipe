// Asset: spray_cleaner_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted translucent PET spray cleaner bottle with inner liquid, dip tube, articulated trigger & twistable nozzle.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'spray_cleaner_bottle',
  name: 'Spray Cleaner Bottle',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'interactive_trigger'],
  sceneTags: ['product', 'cleaning', 'spray', 'bottle', 'household', 'ecommerce', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above sprayer crown for floating UI price or feature callout',
    muzzle_fx: 'Front spray nozzle orifice for mist or foam particle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_glass',
      options: ['ocean_glass', 'citrus_clean', 'botanical_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.03
    },
    hasDisplayPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerPull: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ocean Glass Cleaner',
      values: { colorway: 'ocean_glass', accentColor: '', bottleWidth: 0.42, hasDisplayPedestal: true, triggerPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Botanical Refill',
      values: { colorway: 'botanical_mint', accentColor: '', bottleWidth: 0.34, hasDisplayPedestal: false, triggerPull: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Citrus Degreaser',
      values: { colorway: 'citrus_clean', accentColor: '', bottleWidth: 0.52, hasDisplayPedestal: true, triggerPull: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shelf Display',
      values: { colorway: 'ocean_glass', accentColor: '#00E5FF', bottleWidth: 0.45, hasDisplayPedestal: true, triggerPull: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Heavy Spray',
      values: { colorway: 'citrus_clean', accentColor: '#FF9E2C', bottleWidth: 0.48, hasDisplayPedestal: false, triggerPull: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'microfiber_cleaning_cloth',
    'dish_soap_dispenser',
    'cleaning_caddy_bucket',
    'scrub_sponge_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_glass', 'citrus_clean', 'botanical_mint'], 'ocean_glass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleWidth = clamp(options.bottleWidth, 0.34, 0.52, 0.42);
  const hasDisplayPedestal = options.hasDisplayPedestal !== undefined ? Boolean(options.hasDisplayPedestal) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleWidth, hasDisplayPedestal, triggerPull, nightMode, scale: scaleVal
  });

  const PALETTES = {
    ocean_glass: {
      bottleTint: '#CFEFFF',
      liquid: '#2FA4E7',
      shroud: '#F4F7FA',
      accent: '#1D6FD8',
      rubber: '#2B333E',
      metal: '#B8C4D0',
      glow: '#00E5FF',
      labelBg: '#F6FAFD',
      labelStripe: '#1D6FD8',
      title: 'CRYSTAL CLEAR',
      sub: 'STREAK-FREE GLASS'
    },
    citrus_clean: {
      bottleTint: '#FFF2CC',
      liquid: '#F59F1A',
      shroud: '#F7F5F0',
      accent: '#E85D2A',
      rubber: '#342E2A',
      metal: '#C9B382',
      glow: '#FF9E2C',
      labelBg: '#FFFBF2',
      labelStripe: '#E85D2A',
      title: 'CITRUS POWER',
      sub: 'MULTI-SURFACE'
    },
    botanical_mint: {
      bottleTint: '#D8F5E8',
      liquid: '#36A86E',
      shroud: '#F2F6F3',
      accent: '#237A57',
      rubber: '#293632',
      metal: '#B4C2BE',
      glow: '#3FB950',
      labelBg: '#F4FBF7',
      labelStripe: '#237A57',
      title: 'BOTANICAL PURE',
      sub: 'PLANT FORMULA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_glass;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const plinthW = 0.62 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.48 * S;
  const bottleBaseY = hasDisplayPedestal ? plinthH - 0.006 * S : 0;
  const bottleH = 0.68 * S;
  const rBelly = bottleWidth * 0.5 * S;
  const zRatio = 0.68;
  const rNeck = 0.064 * S;
  const collarH = 0.072 * S;
  const collarBaseY = bottleBaseY + bottleH - 0.018 * S;
  const sprayerBaseY = collarBaseY + collarH - 0.012 * S;
  const barrelY = sprayerBaseY + 0.090 * S;
  const barrelFrontZ = 0.195 * S;
  const triggerPivotY = sprayerBaseY + 0.052 * S;
  const triggerPivotZ = 0.112 * S;
  const totalTopY = sprayerBaseY + 0.165 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, bottleBaseY, bottleH, rBelly, zRatio,
    rNeck, collarH, collarBaseY, sprayerBaseY, barrelY, barrelFrontZ,
    triggerPivotY, triggerPivotZ, totalTopY
  });

  const matBottle = makeMat('mat_bottle_pet', 'glass_clear', {
    color: pal.bottleTint, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false,
    hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, renderOrder: 4
  });
  const matLiquid = makeMat('mat_cleaner_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.16, metalness: 0.05,
    hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.10
  });
  const matShroud = makeMat('mat_sprayer_shroud', 'primary_surface', {
    color: pal.shroud, roughness: 0.36, metalness: 0.04,
    hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22
  });
  const matAccent = makeMat('mat_sprayer_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.34, metalness: 0.06,
    hdrClearcoat: 0.35
  });
  const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_nozzle_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_glass;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bottle_pet) matByName.mat_bottle_pet.color.set(p.bottleTint);
    if (matByName.mat_cleaner_liquid) matByName.mat_cleaner_liquid.color.set(p.liquid);
    if (matByName.mat_sprayer_shroud) matByName.mat_sprayer_shroud.color.set(p.shroud);
    if (matByName.mat_sprayer_accent) matByName.mat_sprayer_accent.color.set(aHex);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_nozzle_metal) matByName.mat_nozzle_metal.color.set(p.metal);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.40);
    }
  });

  if (hasDisplayPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matRubber));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimRingGeo = makeLatheProfile([
      [0, 0],
      [L.rBelly * 1.06, 0],
      [L.rBelly * 1.06, 0.014 * S],
      [L.rBelly * 0.94, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(24, 16), [1, 1, L.zRatio]);
    const trimRing = makeMesh('plinth_top_ring', trimRingGeo, matMetal);
    trimRing.position.set(0, L.plinthH - 0.004 * S, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.088 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.40), 0.010 * S, sz * (L.plinthD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'showcase_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, 2.6)),
      matMetal
    ));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_plinth_spec_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121821';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 38px sans-serif';
      ctx2d.fillText('750 ML  ·  ECO SPRAY', 28, h * 0.56, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(28, h * 0.74, w * 0.42, 10);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.050 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = makeMesh('plinth_rear_vent', makeRecessedPanel(0.22 * S, 0.054 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S), matMetal);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearVent);
  }

  const bottleSeg = lodSeg(28, 18);
  const bottlePairs = [
    [0, 0],
    [L.rBelly * 0.80, 0],
    [L.rBelly * 0.94, 0.032 * S],
    [L.rBelly * 1.00, 0.125 * S],
    [L.rBelly * 0.98, 0.285 * S],
    [L.rBelly * 0.84, 0.425 * S],
    [L.rBelly * 0.88, 0.505 * S],
    [L.rBelly * 0.66, 0.585 * S],
    [L.rNeck, 0.630 * S],
    [L.rNeck, L.bottleH],
    [0, L.bottleH]
  ];
  const bottleGeo = makeLatheProfile(bottlePairs, bottleSeg, [1, 1, L.zRatio]);
  const bottleMesh = markNamedPart(makeMesh('bottle_body', bottleGeo, matBottle));
  bottleMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const liquidPairs = [
    [0, 0.018 * S],
    [L.rBelly * 0.74, 0.018 * S],
    [L.rBelly * 0.88, 0.045 * S],
    [L.rBelly * 0.92, 0.125 * S],
    [L.rBelly * 0.90, 0.285 * S],
    [L.rBelly * 0.77, 0.425 * S],
    [L.rBelly * 0.79, 0.460 * S],
    [L.rBelly * 0.72, 0.452 * S],
    [0, 0.452 * S]
  ];
  const liquidGeo = makeLatheProfile(liquidPairs, lodSeg(24, 16), [1, 1, L.zRatio]);
  const liquidMesh = markNamedPart(makeMesh('bottle_liquid', liquidGeo, matLiquid));
  liquidMesh.position.set(0, L.bottleBaseY, 0);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const dipPts = [
    [0, L.bottleBaseY + L.bottleH - 0.01 * S, 0],
    [0, L.bottleBaseY + 0.44 * S, -0.008 * S],
    [0, L.bottleBaseY + 0.20 * S, -0.025 * S],
    [0, L.bottleBaseY + 0.03 * S, -L.rBelly * L.zRatio * 0.56]
  ];
  const dipGeo = makeTaperedTube(dipPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 12, 8, { capEnds: true });
  const dipMesh = makeMesh('bottle_dip_tube', dipGeo, matShroud, false);
  animGroup.add(dipMesh);
  dipGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('PUREPRO', 34, h * 0.16, w - 68);
    ctx2d.fillStyle = '#1E2733';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.fillText(pal.title, 34, h * 0.44, w - 68);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(pal.sub, 34, h * 0.56, w - 68);
    ctx2d.fillStyle = '#6C7A89';
    ctx2d.fillRect(34, h * 0.66, w * 0.56, 10);
    ctx2d.fillRect(34, h * 0.73, w * 0.42, 10);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.beginPath();
    ctx2d.arc(w - 76, h * 0.78, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('99%', w - 98, h * 0.80, 48);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04 });

  const labelW = L.rBelly * 1.18;
  const labelH = 0.25 * S;
  mountSurfaceDecal('bottle_front_label', bottleMesh, matFrontLabel, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    conformSegX: 10,
    conformSegY: 4,
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_bottle_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('DIRECTIONS & SAFETY', 28, 62, w - 56);
    ctx2d.fillStyle = '#475569';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(28, 96 + i * 36, w - 56 - (i % 2) * 54, 14);
    }
    ctx2d.fillStyle = '#0F172A';
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(36 + b * 22, h - 108, (b % 3 === 0 ? 10 : 5), 68);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('750 ML', w - 122, h - 52, 94);
  }, { width: 512, height: 512, roughness: 0.56, metalness: 0.02 });

  mountSurfaceDecal('bottle_back_label', bottleMesh, matBackLabel, [labelW * 0.88, labelH * 0.90], {
    face: '-z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    conformSegX: 10,
    conformSegY: 4,
    parent: animGroup
  });

  const gripRibGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.092 * S, 0.006 * S, 2, 2.4);
  const ribHeights = [0.365, 0.400, 0.435, 0.470];
  for (const sx of [-1, 1]) {
    for (const [idx, ry] of ribHeights.entries()) {
      const rLocal = ry < 0.42 ? L.rBelly * 0.88 : L.rBelly * 0.85;
      const rib = makeMesh(`grip_rib_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, gripRibGeo, matRubber);
      rib.position.set(sx * (rLocal - 0.004 * S), L.bottleBaseY + ry * S, 0);
      animGroup.add(rib);
    }
  }
  gripRibGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.18, 0],
    [L.rNeck * 1.22, 0.012 * S],
    [L.rNeck * 1.22, L.collarH - 0.014 * S],
    [L.rNeck * 1.08, L.collarH],
    [0, L.collarH]
  ], lodSeg(24, 16));
  const collarMesh = markNamedPart(makeMesh('neck_collar', collarGeo, matAccent));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ridgeGeo = makeRoundedBox(0.012 * S, L.collarH * 0.68, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const ridge = makeMesh(`neck_ridge_${i + 1}`, ridgeGeo, matAccent);
    ridge.position.set(
      Math.cos(ang) * (L.rNeck * 1.21),
      L.collarBaseY + L.collarH * 0.48,
      Math.sin(ang) * (L.rNeck * 1.21)
    );
    ridge.rotation.y = -ang;
    animGroup.add(ridge);
  }
  ridgeGeo.dispose();

  const neckRingGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.26, 0],
    [L.rNeck * 1.26, 0.016 * S],
    [L.rNeck * 1.16, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(24, 16));
  const neckRing = makeMesh('neck_trim_ring', neckRingGeo, matMetal);
  neckRing.position.set(0, L.collarBaseY - 0.004 * S, 0);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  const shroudPts = [
    [-0.072 * S, 0.0],
    [-0.132 * S, 0.022 * S],
    [-0.118 * S, 0.105 * S],
    [-0.048 * S, 0.152 * S],
    [0.045 * S, 0.158 * S],
    [0.145 * S, 0.132 * S],
    [L.barrelFrontZ, 0.122 * S],
    [L.barrelFrontZ, 0.058 * S],
    [0.082 * S, 0.052 * S],
    [0.068 * S, 0.0]
  ];
  const shroudGeo = makeBeveledExtrude(shroudPts, 0.108 * S, 0.018 * S, {
    axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
  });
  const shroudMesh = markNamedPart(makeMesh('sprayer_shroud', shroudGeo, matShroud));
  shroudMesh.position.set(0, L.sprayerBaseY, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const spineGeo = makeRoundedBox(0.052 * S, 0.024 * S, 0.215 * S, 0.009 * S, 2, 2.5);
  const spineMesh = markNamedPart(makeMesh('sprayer_top_spine', spineGeo, matAccent));
  spineMesh.position.set(0, L.sprayerBaseY + 0.154 * S, 0.028 * S);
  spineMesh.rotation.x = 0.11;
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const thumbPadGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.036 * S, 0.012 * S, 2, 2.5);
  const thumbPad = makeMesh('sprayer_thumb_pad', thumbPadGeo, matRubber);
  thumbPad.position.set(0, L.sprayerBaseY + 0.064 * S, -0.116 * S);
  thumbPad.rotation.x = 0.22;
  animGroup.add(thumbPad);
  thumbPadGeo.dispose();

  const sideBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.046 * S, 0.118 * S, 0.006 * S, 2, 2.5));
  const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.020 * S, 10);
  for (const sx of [-1, 1]) {
    const badge = makeMesh(`sprayer_side_badge_${sx > 0 ? 'l' : 'r'}`, sideBadgeGeo, matAccent);
    badge.position.set(sx * 0.062 * S, L.sprayerBaseY + 0.094 * S, 0.010 * S);
    animGroup.add(badge);

    const pin = makeMesh(`trigger_hinge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * 0.056 * S, L.triggerPivotY, L.triggerPivotZ);
    animGroup.add(pin);
  }
  sideBadgeGeo.dispose();
  pinGeo.dispose();

  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerPivotY, L.triggerPivotZ], {
    role: 'trigger_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: triggerPull
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_squeeze_offset', { rot: [triggerPull * 0.42, 0, 0] });

  const triggerPts = [
    [-0.012 * S, 0.014 * S],
    [0.018 * S, 0.014 * S],
    [0.036 * S, -0.040 * S],
    [0.062 * S, -0.112 * S],
    [0.046 * S, -0.158 * S],
    [0.018 * S, -0.150 * S],
    [0.022 * S, -0.105 * S],
    [-0.014 * S, -0.026 * S]
  ];
  const triggerGeo = makeBeveledExtrude(triggerPts, 0.040 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.009 * S, cornerSegments: 2, bevelSegments: 2
  });
  const triggerMesh = markNamedPart(makeMesh('sprayer_trigger', triggerGeo, matAccent));
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  const triggerPadGeo = makeRoundedBox(0.034 * S, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.4);
  const triggerPad = makeMesh('trigger_grip_pad', triggerPadGeo, matRubber);
  triggerPad.position.set(0, -0.088 * S, 0.044 * S);
  triggerPad.rotation.x = -0.32;
  triggerOffset.add(triggerPad);
  triggerPadGeo.dispose();

  const plungerGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.072 * S, 0.005 * S, 1, 2.4);
  const plungerMesh = makeMesh('trigger_plunger_rod', plungerGeo, matMetal);
  plungerMesh.position.set(0, -0.020 * S, -0.030 * S);
  triggerOffset.add(plungerMesh);
  plungerGeo.dispose();

  const nozzlePivot = markNamedPart(mountPivotAtLocal('nozzle_pivot', animGroup, [0, L.barrelY, L.barrelFrontZ + 0.008 * S], {
    role: 'nozzle_selector',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const nozzleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.048 * S, 0.012 * S, 2, 2.6));
  const nozzleCap = markNamedPart(makeMesh('nozzle_cap', nozzleCapGeo, matAccent));
  nozzleCap.position.set(0, 0, 0.018 * S);
  nozzlePivot.add(nozzleCap);
  nozzleCapGeo.dispose();

  const nozzleBezelGeo = makeRecessedPanel(0.046 * S, 0.046 * S, 0.016 * S, 0.010 * S, 0.010 * S, 0.003 * S, { face: '+z' });
  const nozzleBezel = makeMesh('nozzle_front_bezel', nozzleBezelGeo, matShroud);
  nozzleBezel.position.set(0, 0, 0.038 * S);
  nozzlePivot.add(nozzleBezel);
  nozzleBezelGeo.dispose();

  const orificeGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.014 * S, 10);
  const orificeMesh = makeMesh('nozzle_orifice_jet', orificeGeo, matMetal);
  orificeMesh.rotation.x = Math.PI * 0.5;
  orificeMesh.position.set(0, 0, 0.042 * S);
  nozzlePivot.add(orificeMesh);
  orificeGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0045 * S, 8, 18);
  const statusRing = makeMesh('nozzle_status_ring', statusRingGeo, matGlow, false);
  statusRing.position.set(0, 0, -0.004 * S);
  nozzlePivot.add(statusRing);
  statusRingGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.totalTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('muzzle_fx', nozzlePivot, [0, 0, 0.052 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_spray_bottle_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}