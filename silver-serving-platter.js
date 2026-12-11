// Asset: silver_serving_platter | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted oval sterling silver banquet platter with beaded rim, scrolled handles, linen doily, and removable domed cloche.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'silver_serving_platter',
  name: 'Silver Serving Platter',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_tabletop', 'banquet_servingware', 'customizable_colorway'],
  sceneTags: ['platter', 'silver', 'cloche', 'banquet', 'food', 'dining', 'kitchen', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass grip point for carrying or picking up the silver platter',
    top_stack: 'Serving deck center (or cloche crown when covered) for placing dishes, teapots, or garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sterling_silver',
      options: ['sterling_silver', 'gilded_banquet', 'antique_pewter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platterWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasClocheDome: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrnateRim: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Sterling Cloche',
      values: { colorway: 'sterling_silver', accentColor: '', platterWidth: 0.54, hasClocheDome: true, hasOrnateRim: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bistro Open Tray',
      values: { colorway: 'antique_pewter', accentColor: '', platterWidth: 0.42, hasClocheDome: false, hasOrnateRim: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Gilded Banquet',
      values: { colorway: 'gilded_banquet', accentColor: '', platterWidth: 0.64, hasClocheDome: true, hasOrnateRim: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Candlelit Gala Platter',
      values: { colorway: 'sterling_silver', accentColor: '#FF9E2C', platterWidth: 0.56, hasClocheDome: true, hasOrnateRim: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Filigree Salver',
      values: { colorway: 'gilded_banquet', accentColor: '#C93B4B', platterWidth: 0.58, hasClocheDome: false, hasOrnateRim: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ornate_silver_teapot',
    'crystal_banquet_goblet',
    'glazed_roast_feast',
    'brass_table_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sterling_silver', 'gilded_banquet', 'antique_pewter'], 'sterling_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platterWidth = clamp(options.platterWidth, 0.42, 0.64, 0.54);
  const hasClocheDome = options.hasClocheDome !== undefined ? Boolean(options.hasClocheDome) : true;
  const hasOrnateRim = options.hasOrnateRim !== undefined ? Boolean(options.hasOrnateRim) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, platterWidth, hasClocheDome, hasOrnateRim, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    sterling_silver: { silver: '#D2DBE4', trim: '#E5EDF5', dark: '#6E7A88', doily: '#FFF6E8', gem: '#2F6FD6' },
    gilded_banquet:  { silver: '#CDD6DF', trim: '#DFB153', dark: '#6B5C47', doily: '#FFF3DC', gem: '#C93B4B' },
    antique_pewter:  { silver: '#9BA5B0', trim: '#B8C1CB', dark: '#4A525C', doily: '#EFE5D5', gem: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.sterling_silver;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const ovalX = 1.32;
  const rOuterZ = (platterWidth * 0.5 / ovalX) * S;
  const rOuterX = rOuterZ * ovalX;
  const rWellZ = rOuterZ * 0.76;
  const rDoilyZ = rWellZ * 0.90;
  const rDomeZ = rWellZ * 0.83;
  const rFootRingZ = rWellZ * 0.86;
  const footH = 0.022 * S;
  const trayH = 0.044 * S;
  const wellY = footH + 0.016 * S;
  const doilyTopY = wellY + 0.010 * S;
  const rimTopY = footH + trayH;
  const domeH = rDomeZ * 0.88;
  const domeTopY = wellY + 0.007 * S + domeH;
  const finialTopY = domeTopY + 0.056 * S;
  const pickupY = hasClocheDome ? (wellY + domeH * 0.42) : (footH + trayH * 0.65);
  const stackY = hasClocheDome ? finialTopY : doilyTopY;

  const L = strictLayout({
    S, ovalX, rOuterZ, rOuterX, rWellZ, rDoilyZ, rDomeZ, rFootRingZ,
    footH, trayH, wellY, doilyTopY, rimTopY, domeH, domeTopY, finialTopY, pickupY, stackY
  });

  const matSilver = makeMat('mat_platter_silver', 'primary_surface', {
    color: pal.silver, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_platter_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matDark = makeMat('mat_platter_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matDoily = makeMat('mat_platter_doily', 'cloth_accent', {
    color: pal.doily, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matGem = makeMat('mat_platter_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sterling_silver;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_platter_silver) matByName.mat_platter_silver.color.set(p.silver);
    if (matByName.mat_platter_trim) matByName.mat_platter_trim.color.set(p.trim);
    if (matByName.mat_platter_dark) matByName.mat_platter_dark.color.set(p.dark);
    if (matByName.mat_platter_doily) matByName.mat_platter_doily.color.set(p.doily);
    if (matByName.mat_platter_gem) {
      matByName.mat_platter_gem.color.set(gHex);
      setDayEmissive(matByName.mat_platter_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_platter_gem, gHex, 1.35);
    }
  });

  const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH],
    [L.rFootRingZ, L.footH],
    [L.rWellZ * 1.03, L.footH + 0.010 * S],
    [L.rOuterZ * 0.94, L.footH + L.trayH * 0.62],
    [L.rOuterZ, L.rimTopY - 0.005 * S],
    [L.rOuterZ * 0.985, L.rimTopY],
    [L.rOuterZ * 0.87, L.rimTopY - 0.002 * S],
    [L.rWellZ * 1.04, L.wellY + 0.014 * S],
    [L.rWellZ, L.wellY],
    [0, L.wellY]
  ], 28, [L.ovalX, 1.0, 1.0], 35));
  const trayMesh = markNamedPart(makeMesh('platter_base_tray', trayGeo, matSilver));
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.68],
    [L.rFootRingZ * 0.98, L.footH * 0.68],
    [L.rFootRingZ * 1.02, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 24, [L.ovalX, 1.0, 1.0]);
  animGroup.add(markNamedPart(makeMesh('platter_foot_ring', footRingGeo, matDark)));
  footRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.022 * S, L.footH * 0.45],
    [0.015 * S, L.footH * 0.92],
    [0.018 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`platter_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * L.rFootRingZ * L.ovalX * 0.90, 0, Math.sin(ang) * L.rFootRingZ * 0.90);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const innerPlateGeo = makeLatheProfile([
    [0, L.wellY - 0.001 * S],
    [L.rWellZ * 0.95, L.wellY - 0.001 * S],
    [L.rWellZ * 0.93, L.wellY + 0.004 * S],
    [0, L.wellY + 0.004 * S]
  ], 24, [L.ovalX, 1.0, 1.0]);
  animGroup.add(markNamedPart(makeMesh('platter_inner_well_plate', innerPlateGeo, matTrim)));
  innerPlateGeo.dispose();

  const doilyGeo = makeLatheProfile([
    [0, L.wellY + 0.003 * S],
    [L.rDoilyZ, L.wellY + 0.003 * S],
    [L.rDoilyZ * 0.985, L.doilyTopY],
    [0, L.doilyTopY]
  ], 24, [L.ovalX, 1.0, 1.0]);
  const doilyMesh = markNamedPart(makeMesh('platter_doily_linen', doilyGeo, matDoily));
  animGroup.add(doilyMesh);
  doilyGeo.dispose();

  const matDoilyDecal = makeCanvasDecal('mat_platter_doily_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9B28B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * r * 0.89, cy + Math.sin(a) * r * 0.89, 7, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#B89B6A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.04, clipCircle: true });
  const decalDiam = L.rDoilyZ * 1.72;
  mountSurfaceDecal('platter_doily_crest', doilyMesh, matDoilyDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rimLoopPts = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    rimLoopPts.push([Math.cos(a) * L.rOuterX * 0.985, L.rimTopY, Math.sin(a) * L.rOuterZ * 0.985]);
  }
  const rimLipGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimLoopPts, 0.0075 * S, 28, 8, { closed: true, profile: 'round' }));
  animGroup.add(markNamedPart(makeMesh('platter_rim_lip_ring', rimLipGeo, matTrim)));
  rimLipGeo.dispose();

  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.072 * S, 0.006 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const mountX = sx * (L.rOuterX - 0.004 * S);
    const mountMesh = markNamedPart(makeMesh(`platter_handle_mount_${side}`, mountGeo, matTrim));
    mountMesh.position.set(mountX, L.rimTopY - 0.004 * S, 0);
    animGroup.add(mountMesh);

    for (const [rIdx, rz] of [[1, -0.022 * S], [2, 0.022 * S]]) {
      const riv = makeMesh(`platter_handle_rivet_${side}_${rIdx}`, rivetGeo, matDark);
      riv.position.set(mountX + sx * 0.011 * S, L.rimTopY + 0.005 * S, rz);
      animGroup.add(riv);
    }

    const hPts = [
      [mountX - sx * 0.004 * S, L.rimTopY - 0.004 * S, -0.034 * S],
      [mountX + sx * 0.026 * S, L.rimTopY + 0.006 * S, -0.044 * S],
      [mountX + sx * 0.048 * S, L.rimTopY + 0.016 * S, -0.026 * S],
      [mountX + sx * 0.054 * S, L.rimTopY + 0.020 * S, 0],
      [mountX + sx * 0.048 * S, L.rimTopY + 0.016 * S, 0.026 * S],
      [mountX + sx * 0.026 * S, L.rimTopY + 0.006 * S, 0.044 * S],
      [mountX - sx * 0.004 * S, L.rimTopY - 0.004 * S, 0.034 * S]
    ];
    const hGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, [0.008 * S, 0.009 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 18, 8, { profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh(`platter_handle_${side}`, hGeo, matTrim)));
    hGeo.dispose();

    if (hasOrnateRim) {
      const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.016 * S, -0.010 * S], [0.016 * S, -0.010 * S], [0.012 * S, 0.014 * S], [0, 0.020 * S], [-0.012 * S, 0.014 * S]],
        0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
      ));
      const scroll = makeMesh(`platter_handle_crest_${side}`, scrollGeo, matSilver);
      scroll.position.set(mountX + sx * 0.052 * S, L.rimTopY + 0.022 * S, 0);
      animGroup.add(scroll);
      scrollGeo.dispose();
    }
  }
  mountGeo.dispose();
  rivetGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.024 * S, 0.005 * S, 2, 2.4));
  const rimGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const bz = sz * (L.rOuterZ - 0.004 * S);
    const bezel = markNamedPart(makeMesh(`platter_rim_bezel_${tag}`, bezelGeo, matTrim));
    bezel.position.set(0, L.rimTopY + 0.002 * S, bz);
    animGroup.add(bezel);

    const gem = makeMesh(`platter_rim_gem_${tag}`, rimGemGeo, matGem, false);
    gem.position.set(0, L.rimTopY + 0.011 * S, bz + sz * 0.002 * S);
    gem.scale.set(1.25, 0.72, 0.90);
    animGroup.add(gem);
  }
  bezelGeo.dispose();
  rimGemGeo.dispose();

  if (hasOrnateRim) {
    const pearlGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
    const pearlCount = 16;
    for (let i = 0; i < pearlCount; i++) {
      const a = ((i + 0.5) / pearlCount) * Math.PI * 2;
      const px = Math.cos(a) * L.rOuterX * 0.935;
      const pz = Math.sin(a) * L.rOuterZ * 0.935;
      const pearl = makeMesh(`platter_rim_pearl_${i + 1}`, pearlGeo, matTrim);
      pearl.position.set(px, L.rimTopY + 0.0025 * S, pz);
      animGroup.add(pearl);
    }
    pearlGeo.dispose();
  }

  if (hasClocheDome) {
    const domeBaseY = L.wellY + 0.007 * S;
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, domeBaseY],
      [L.rDomeZ * 1.03, domeBaseY],
      [L.rDomeZ * 1.04, domeBaseY + 0.014 * S],
      [L.rDomeZ * 0.98, domeBaseY + 0.022 * S],
      [L.rDomeZ * 0.94, domeBaseY + L.domeH * 0.34],
      [L.rDomeZ * 0.78, domeBaseY + L.domeH * 0.68],
      [L.rDomeZ * 0.46, domeBaseY + L.domeH * 0.92],
      [L.rDomeZ * 0.16, domeBaseY + L.domeH],
      [0, domeBaseY + L.domeH]
    ], 28, [L.ovalX, 1.0, 1.0], 45));
    const domeMesh = markNamedPart(makeMesh('platter_cloche_dome', domeGeo, matSilver));
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const skirtBandPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      skirtBandPts.push([Math.cos(a) * L.rDomeZ * L.ovalX * 1.03, domeBaseY + 0.015 * S, Math.sin(a) * L.rDomeZ * 1.03]);
    }
    const skirtBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(skirtBandPts, 0.006 * S, 24, 8, { closed: true, profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('platter_cloche_skirt_band', skirtBandGeo, matTrim)));
    skirtBandGeo.dispose();

    const waistBandPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      waistBandPts.push([Math.cos(a) * L.rDomeZ * L.ovalX * 0.89, domeBaseY + L.domeH * 0.46, Math.sin(a) * L.rDomeZ * 0.89]);
    }
    const waistBandGeo = makeTaperedTube(waistBandPts, 0.0045 * S, 24, 8, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('platter_cloche_waist_band', waistBandGeo, matTrim));
    waistBandGeo.dispose();

    const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.domeTopY - 0.008 * S],
      [0.044 * S, L.domeTopY - 0.008 * S],
      [0.036 * S, L.domeTopY + 0.006 * S],
      [0.018 * S, L.domeTopY + 0.016 * S],
      [0.014 * S, L.domeTopY + 0.028 * S],
      [0, L.domeTopY + 0.028 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('platter_cloche_crown', crownBaseGeo, matTrim)));
    crownBaseGeo.dispose();

    const finialLoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.020 * S, 0.0062 * S, 8, 16));
    const finialLoop = markNamedPart(makeMesh('platter_cloche_finial_handle', finialLoopGeo, matTrim));
    finialLoop.position.set(0, L.domeTopY + 0.036 * S, 0);
    animGroup.add(finialLoop);
    finialLoopGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const finialGem = makeMesh('platter_cloche_finial_gem', finialGemGeo, matGem, false);
    finialGem.position.set(0, L.domeTopY + 0.018 * S, 0);
    animGroup.add(finialGem);
    finialGemGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.pickupY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, L.stackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_platter_main',
    type: 'box',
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