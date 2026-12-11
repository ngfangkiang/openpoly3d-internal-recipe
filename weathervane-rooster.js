// Asset: weathervane_rooster | Pack: farm | OpenPoly3D V1.0 Recipe
// Blueprint: Rotary copper/iron barn weathervane rooster atop a cardinal compass rose and toggleable shingled cupola base.
// Rig: rotary_mechanism (zeroed rotor_pivot with windAngleDeg preview offset) | Shading: hybrid vinyl_chibi

export const meta = {
  id: 'weathervane_rooster',
  name: 'Weathervane Rooster',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wind_indicator', 'rotating_vane', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['farm', 'weathervane', 'rooster', 'barn', 'cupola', 'rotary', 'rustic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    roof_mount: 'Bottom base mount for snapping onto barn ridges, towers, or garden posts',
    vane_top: 'Top perch above the spinning rooster vane for small birds or wind VFX',
    lantern_fx: 'Warm lantern glow anchor on the side cupola bracket or lower finial'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_copper',
      options: ['verdigris_copper', 'wrought_iron', 'gilded_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    hasCupolaBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windAngleDeg: {
      type: 'number',
      group: 'state',
      default: 25,
      min: -180,
      max: 180,
      step: 15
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
      label: 'Verdigris Barn Cupola',
      values: { colorway: 'verdigris_copper', accentColor: '', mastHeight: 1.15, hasCupolaBase: true, windAngleDeg: 25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Pedestal',
      values: { colorway: 'wrought_iron', accentColor: '', mastHeight: 0.85, hasCupolaBase: false, windAngleDeg: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Spire',
      values: { colorway: 'gilded_brass', accentColor: '', mastHeight: 1.50, hasCupolaBase: true, windAngleDeg: -45, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Lit Night Vane',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', mastHeight: 1.20, hasCupolaBase: true, windAngleDeg: 60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Brass Garden Post',
      values: { colorway: 'gilded_brass', accentColor: '#E63946', mastHeight: 1.35, hasCupolaBase: false, windAngleDeg: -90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'red_barn_windmill',
    'wooden_farm_fence',
    'scarecrow_pumpkin_post',
    'copper_rain_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_copper', 'wrought_iron', 'gilded_brass'], 'verdigris_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.85, 1.50, 1.15);
  const hasCupolaBase = options.hasCupolaBase !== undefined ? Boolean(options.hasCupolaBase) : true;
  const windAngleDeg = clamp(options.windAngleDeg, -180, 180, 25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasCupolaBase, windAngleDeg, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    verdigris_copper: {
      vane: '#4E9A8A', vaneWing: '#C87D4B', brass: '#D4A24C', iron: '#353C45',
      timber: '#9E3A36', trimWood: '#EFE4D0', roof: '#5C4434', stone: '#7C838D',
      comb: '#C93B4B', glow: '#FF9E2C'
    },
    wrought_iron: {
      vane: '#3E4550', vaneWing: '#555E6B', brass: '#C79B4B', iron: '#2B3038',
      timber: '#6E4A2E', trimWood: '#E2D4BE', roof: '#464E59', stone: '#6E7580',
      comb: '#B8333F', glow: '#FFB84D'
    },
    gilded_brass: {
      vane: '#DFAC45', vaneWing: '#F0C662', brass: '#E8BC58', iron: '#383C44',
      timber: '#8C332F', trimWood: '#F5ECDC', roof: '#3E5266', stone: '#868B94',
      comb: '#D13845', glow: '#FFAD33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_copper;
  const glowHex = resolveHex(accentColor, pal.glow);
  const combHex = resolveHex(accentColor, pal.comb);

  const baseTopY = hasCupolaBase ? 0.96 * S : 0.34 * S;
  const mastLen = mastHeight * S;
  const compassY = baseTopY + mastLen * 0.56;
  const rotorY = baseTopY + mastLen;
  const L = strictLayout({
    S,
    hasCupolaBase,
    baseTopY,
    mastLen,
    compassY,
    rotorY,
    saddleW: 0.92 * S,
    saddleD: 0.86 * S,
    saddleH: 0.24 * S,
    cupolaW: 0.56 * S,
    cupolaH: 0.44 * S,
    cupolaBaseY: 0.22 * S,
    cupolaCapY: 0.66 * S,
    cupolaCapH: 0.28 * S,
    rMast: 0.024 * S,
    rOrb: 0.068 * S,
    armHalfSpan: 0.44 * S,
    rBadge: 0.064 * S,
    arrowHalfLen: 0.48 * S,
    roosterBaseY: 0.036 * S,
    roosterTopY: 0.64 * S,
    lanternX: 0.44 * S,
    lanternY: 0.44 * S
  });

  const matVane = makeMat('mat_vane_metal', 'metal_hardware', {
    color: pal.vane, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matVaneWing = makeMat('mat_vane_wing', 'metal_hardware', {
    color: pal.vaneWing, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_vane_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_vane_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTimber = makeMat('mat_cupola_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02
  });
  const matTrimWood = makeMat('mat_cupola_trim', 'wood_natural', {
    color: pal.trimWood, roughness: 0.70, metalness: 0.02
  });
  const matRoof = makeMat('mat_cupola_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.78, metalness: 0.04, microKind: 'roof_tiles'
  });
  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matComb = makeMat('mat_rooster_comb', 'secondary_trim', {
    color: combHex, roughness: 0.40, metalness: 0.08
  });
  const matEye = makeMat('mat_rooster_eye', 'glass_clear', {
    color: '#191D24', roughness: 0.10, metalness: 0.22
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_copper;
    const gHex = rHex(applied.accentColor, p.glow);
    const cHex = rHex(applied.accentColor, p.comb);
    if (matByName.mat_vane_metal) matByName.mat_vane_metal.color.set(p.vane);
    if (matByName.mat_vane_wing) matByName.mat_vane_wing.color.set(p.vaneWing);
    if (matByName.mat_vane_brass) matByName.mat_vane_brass.color.set(p.brass);
    if (matByName.mat_vane_iron) matByName.mat_vane_iron.color.set(p.iron);
    if (matByName.mat_cupola_timber) matByName.mat_cupola_timber.color.set(p.timber);
    if (matByName.mat_cupola_trim) matByName.mat_cupola_trim.color.set(p.trimWood);
    if (matByName.mat_cupola_roof) matByName.mat_cupola_roof.color.set(p.roof);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_rooster_comb) matByName.mat_rooster_comb.color.set(cHex);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  if (L.hasCupolaBase) {
    const plinth = markNamedPart(makeMesh(
      'cupola_plinth',
      makeRoundedBox(L.saddleW * 0.94, 0.08 * S, L.saddleD * 0.94, 0.02 * S, 2, 2.4),
      matStone
    ));
    plinth.position.set(0, 0.04 * S, 0);
    animGroup.add(plinth);

    const saddleRoof = markNamedPart(makeMesh(
      'cupola_roof_saddle',
      makeFlaredRoof(L.saddleW, L.saddleH, L.saddleD, 0.052 * S, 0.022 * S, { ridgeAxis: 'z' }),
      matRoof
    ));
    saddleRoof.position.set(0, 0.06 * S, 0);
    animGroup.add(saddleRoof);

    const gableHalfW = L.saddleW * 0.45;
    const gablePts = [[-gableHalfW, -0.01 * S]];
    for (let k = 0; k <= 6; k++) {
      const gx = -gableHalfW + (k / 6) * gableHalfW * 2;
      const gy = evalFlaredRoofY(gx, L.saddleD * 0.42, L.saddleW, L.saddleH, L.saddleD, 0.022 * S, 'z') + 0.015 * S;
      gablePts.push([gx, gy]);
    }
    gablePts.push([gableHalfW, -0.01 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.06 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.01 * S });
    for (const sz of [-1, 1]) {
      const gable = makeMesh(`cupola_gable_${sz > 0 ? 'f' : 'b'}`, gableGeo, matTimber);
      gable.position.set(0, 0.06 * S, sz * (L.saddleD * 0.43));
      animGroup.add(gable);
    }
    gableGeo.dispose();

    const drum = markNamedPart(makeMesh(
      'cupola_drum',
      makeRoundedBox(L.cupolaW, L.cupolaH, L.cupolaW, 0.032 * S, 2, 2.45, 0.93),
      matTimber
    ));
    drum.position.set(0, L.cupolaBaseY + L.cupolaH * 0.5, 0);
    animGroup.add(drum);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.cupolaH + 0.02 * S, 0.062 * S, 0.012 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`cupola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrimWood);
        post.position.set(sx * (L.cupolaW * 0.46), L.cupolaBaseY + L.cupolaH * 0.5, sz * (L.cupolaW * 0.46));
        animGroup.add(post);
      }
    }
    cornerGeo.dispose();

    const louverGeo = makeRecessedPanel(0.28 * S, 0.26 * S, 0.055 * S, 0.034 * S, 0.036 * S, 0.008 * S);
    const slatGeo = makeRoundedBox(0.21 * S, 0.020 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    const louverY = L.cupolaBaseY + L.cupolaH * 0.52;
    const louverOff = L.cupolaW * 0.47;
    for (const [li, lx, lz, ry] of [
      [1, 0, louverOff, 0],
      [2, 0, -louverOff, Math.PI],
      [3, louverOff, 0, Math.PI * 0.5],
      [4, -louverOff, 0, -Math.PI * 0.5]
    ]) {
      const lv = makeMesh(`cupola_louver_${li}`, louverGeo, matTrimWood);
      lv.position.set(lx, louverY, lz);
      lv.rotation.y = ry;
      animGroup.add(lv);
      for (const dy of [-0.055 * S, 0, 0.055 * S]) {
        const sl = makeMesh(`cupola_slat_${li}_${dy > 0 ? 't' : dy < 0 ? 'b' : 'm'}`, slatGeo, matRoof);
        sl.position.set(lx + Math.sin(ry) * 0.006 * S, louverY + dy, lz + Math.cos(ry) * 0.006 * S);
        sl.rotation.set(0, ry, 0);
        sl.rotateX(0.35);
        animGroup.add(sl);
      }
    }
    louverGeo.dispose();
    slatGeo.dispose();

    const cornice = makeMesh(
      'cupola_cornice',
      bakeConvexEdgeHighlight(makeRoundedBox(L.cupolaW + 0.09 * S, 0.055 * S, L.cupolaW + 0.09 * S, 0.014 * S, 2, 2.5)),
      matTrimWood
    );
    cornice.position.set(0, L.cupolaCapY, 0);
    animGroup.add(cornice);

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.cupolaW * 0.64, 0],
      [L.cupolaW * 0.56, L.cupolaCapH * 0.25],
      [L.cupolaW * 0.34, L.cupolaCapH * 0.58],
      [L.cupolaW * 0.16, L.cupolaCapH * 0.85],
      [0.068 * S, L.cupolaCapH],
      [0, L.cupolaCapH]
    ], 8);
    const capMesh = markNamedPart(makeMesh('cupola_copper_cap', capGeo, matVane));
    capMesh.position.set(0, L.cupolaCapY + 0.02 * S, 0);
    capMesh.rotation.y = Math.PI / 8;
    animGroup.add(capMesh);
    capGeo.dispose();

    const bracketPts = [
      [L.cupolaW * 0.44, L.cupolaBaseY + L.cupolaH * 0.78, 0],
      [L.cupolaW * 0.62, L.cupolaBaseY + L.cupolaH * 0.86, 0],
      [L.lanternX, L.cupolaBaseY + L.cupolaH * 0.84, 0],
      [L.lanternX + 0.03 * S, L.cupolaBaseY + L.cupolaH * 0.76, 0]
    ];
    const bracketMesh = markNamedPart(makeMesh(
      'cupola_lantern_bracket',
      makeTaperedTube(bracketPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 8),
      matIron
    ));
    animGroup.add(bracketMesh);

    makeStrutBetween(
      'cupola_lantern_brace',
      [L.cupolaW * 0.44, L.cupolaBaseY + L.cupolaH * 0.52, 0],
      [L.lanternX - 0.05 * S, L.cupolaBaseY + L.cupolaH * 0.84, 0],
      0.010 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      'cupola_lantern_chain',
      [L.lanternX, L.cupolaBaseY + L.cupolaH * 0.83, 0],
      [L.lanternX, L.lanternY + 0.088 * S, 0],
      0.008 * S,
      matIron,
      { parent: animGroup, embed: 0.012 * S }
    );

    const lanternHoodGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.048 * S, 0.042 * S], [0.018 * S, 0.068 * S], [0, 0.074 * S]
    ], 10);
    const lanternHood = markNamedPart(makeMesh('cupola_lantern_hood', lanternHoodGeo, matBrass));
    lanternHood.position.set(L.lanternX, L.lanternY + 0.032 * S, 0);
    animGroup.add(lanternHood);
    lanternHoodGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.045 * S], [0.040 * S, -0.045 * S], [0.052 * S, 0], [0.044 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const lanternGlass = makeMesh('cupola_lantern_glass', lanternGlassGeo, matLanternGlow, false);
    lanternGlass.position.set(L.lanternX, L.lanternY, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.026 * S], [0.022 * S, -0.022 * S], [0.054 * S, 0], [0.054 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const lanternBase = makeMesh('cupola_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(L.lanternX, L.lanternY - 0.052 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();
  } else {
    const pedBaseGeo = makeLatheProfile([
      [0, 0], [0.34 * S, 0], [0.34 * S, 0.09 * S], [0.30 * S, 0.12 * S], [0, 0.12 * S]
    ], 8);
    const pedBase = markNamedPart(makeMesh('pedestal_base', pedBaseGeo, matStone));
    pedBase.rotation.y = Math.PI / 8;
    animGroup.add(pedBase);
    pedBaseGeo.dispose();

    const pedTierGeo = makeLatheProfile([
      [0, 0], [0.24 * S, 0], [0.21 * S, 0.18 * S], [0.15 * S, 0.23 * S], [0, 0.23 * S]
    ], 8);
    const pedTier = markNamedPart(makeMesh('pedestal_tier', pedTierGeo, matStone));
    pedTier.position.set(0, 0.11 * S, 0);
    pedTier.rotation.y = Math.PI / 8;
    animGroup.add(pedTier);
    pedTierGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const scrollPts = [
        [ca * 0.22 * S, 0.12 * S, sa * 0.22 * S],
        [ca * 0.18 * S, 0.26 * S, sa * 0.18 * S],
        [ca * 0.09 * S, 0.36 * S, sa * 0.09 * S],
        [ca * 0.02 * S, 0.42 * S, sa * 0.02 * S]
      ];
      const sc = makeMesh(`pedestal_scroll_${i + 1}`, makeTaperedTube(scrollPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 8), matIron);
      animGroup.add(sc);
    }

    const beaconOrb = makeMesh('pedestal_night_beacon', new THREE.SphereGeometry(0.036 * S, 12, 10), matLanternGlow, false);
    beaconOrb.position.set(0, L.baseTopY + 0.16 * S, 0.056 * S);
    animGroup.add(beaconOrb);
  }

  const collarGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.082 * S, 0.038 * S], [0.054 * S, 0.072 * S], [0.044 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const mastCollar = markNamedPart(makeMesh('vane_mast_collar', collarGeo, matBrass));
  mastCollar.position.set(0, L.baseTopY - 0.02 * S, 0);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.15, 0],
    [L.rMast, L.mastLen * 0.55],
    [L.rMast * 0.85, L.mastLen + 0.03 * S],
    [0, L.mastLen + 0.03 * S]
  ], 12);
  const mastMesh = markNamedPart(makeMesh('vane_mast', mastGeo, matIron));
  mastMesh.position.set(0, L.baseTopY - 0.01 * S, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const lowerOrbGeo = makeLatheProfile([
    [0, -L.rOrb * 1.15], [L.rOrb * 0.52, -L.rOrb * 0.92], [L.rOrb, -L.rOrb * 0.25],
    [L.rOrb * 1.04, 0], [L.rOrb, L.rOrb * 0.25], [L.rOrb * 0.52, L.rOrb * 0.92], [0, L.rOrb * 1.15]
  ], 16);
  const lowerOrb = markNamedPart(makeMesh('vane_orb_lower', lowerOrbGeo, matBrass));
  lowerOrb.position.set(0, L.baseTopY + L.mastLen * 0.28, 0);
  animGroup.add(lowerOrb);
  lowerOrbGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.036 * S], [0.048 * S, -0.028 * S], [0.056 * S, 0], [0.048 * S, 0.028 * S], [0, 0.036 * S]
  ], 14);
  const compassHub = markNamedPart(makeMesh('compass_hub', hubGeo, matBrass));
  compassHub.position.set(0, L.compassY, 0);
  animGroup.add(compassHub);
  hubGeo.dispose();

  makeStrutBetween(
    'compass_arm_ns',
    [0, L.compassY + 0.004 * S, -L.armHalfSpan],
    [0, L.compassY + 0.004 * S, L.armHalfSpan],
    0.013 * S,
    matIron,
    { parent: animGroup, embed: 0.01 * S }
  );
  makeStrutBetween(
    'compass_arm_ew',
    [-L.armHalfSpan, L.compassY - 0.006 * S, 0],
    [L.armHalfSpan, L.compassY - 0.006 * S, 0],
    0.013 * S,
    matIron,
    { parent: animGroup, embed: 0.01 * S }
  );

  const badgeDiskGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rBadge * 0.88, -0.014 * S], [L.rBadge, -0.006 * S],
    [L.rBadge, 0.006 * S], [L.rBadge * 0.88, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const badgeTipY = L.compassY + 0.018 * S;
  const cardinals = [
    { key: 'n', label: 'N', pos: [0, badgeTipY, L.armHalfSpan + 0.02 * S], rotY: 0, dir: [0, 0, 1] },
    { key: 's', label: 'S', pos: [0, badgeTipY, -(L.armHalfSpan + 0.02 * S)], rotY: Math.PI, dir: [0, 0, -1] },
    { key: 'e', label: 'E', pos: [-(L.armHalfSpan + 0.02 * S), badgeTipY - 0.008 * S, 0], rotY: -Math.PI * 0.5, dir: [-1, 0, 0] },
    { key: 'w', label: 'W', pos: [L.armHalfSpan + 0.02 * S, badgeTipY - 0.008 * S, 0], rotY: Math.PI * 0.5, dir: [1, 0, 0] }
  ];

  for (const c of cardinals) {
    const scrollArm = makeMesh(
      `compass_scroll_${c.key}`,
      makeTaperedTube([
        [c.dir[0] * 0.02 * S, L.compassY - 0.14 * S, c.dir[2] * 0.02 * S],
        [c.dir[0] * 0.14 * S, L.compassY - 0.09 * S, c.dir[2] * 0.14 * S],
        [c.dir[0] * 0.24 * S, L.compassY - 0.01 * S, c.dir[2] * 0.24 * S]
      ], [0.010 * S, 0.009 * S, 0.008 * S], 10, 6),
      matIron
    );
    animGroup.add(scrollArm);

    const badge = makeMesh(`compass_badge_${c.key}`, badgeDiskGeo, matBrass);
    badge.position.set(c.pos[0], c.pos[1], c.pos[2]);
    badge.rotation.set(Math.PI * 0.5, 0, 0);
    badge.rotateZ(-c.rotY);
    animGroup.add(badge);

    const matLetter = makeCanvasDecal(`mat_compass_${c.key}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A3038';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E8BC58';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF4D4';
      ctx2d.font = 'bold 138px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(c.label, w * 0.5, h * 0.53, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    mountSurfaceDecal(`compass_decal_${c.key}_f`, badge, matLetter, [L.rBadge * 1.62, L.rBadge * 1.62], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal(`compass_decal_${c.key}_b`, badge, matLetter, [L.rBadge * 1.62, L.rBadge * 1.62], {
      face: '-y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }
  badgeDiskGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'wind_vane',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y', swayAmpDeg: 28, swayHz: 0.35 }
  }));
  const windRad = (windAngleDeg * Math.PI) / 180;
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_wind_offset', { rot: [0, windRad, 0] });

  const sleeveGeo = makeLatheProfile([
    [0, -0.055 * S], [0.044 * S, -0.050 * S], [0.050 * S, -0.010 * S],
    [0.058 * S, 0.015 * S], [0.042 * S, 0.042 * S], [0, 0.048 * S]
  ], 14);
  const swivelSleeve = markNamedPart(makeMesh('vane_swivel_sleeve', sleeveGeo, matBrass));
  rotorOffset.add(swivelSleeve);
  sleeveGeo.dispose();

  const upperOrbGeo = makeLatheProfile([
    [0, -0.044 * S], [0.042 * S, -0.018 * S], [0.046 * S, 0], [0.040 * S, 0.022 * S], [0, 0.044 * S]
  ], 14);
  const upperOrb = makeMesh('vane_orb_upper', upperOrbGeo, matBrass);
  upperOrb.position.set(0, -0.075 * S, 0);
  rotorOffset.add(upperOrb);
  upperOrbGeo.dispose();

  makeStrutBetween(
    'vane_arrow_shaft',
    [0, 0.016 * S, -L.arrowHalfLen],
    [0, 0.016 * S, L.arrowHalfLen],
    0.016 * S,
    matIron,
    { parent: rotorOffset, embed: 0.01 * S }
  );

  const arrowHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08 * S, 0],
    [-0.14 * S, 0.088 * S],
    [0.14 * S, 0.016 * S],
    [0.14 * S, -0.016 * S],
    [-0.14 * S, -0.088 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const arrowHead = markNamedPart(makeMesh('vane_arrowhead', arrowHeadGeo, matBrass));
  arrowHead.position.set(0, 0.016 * S, L.arrowHalfLen + 0.04 * S);
  rotorOffset.add(arrowHead);
  arrowHeadGeo.dispose();

  const tailFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.16 * S, 0.115 * S],
    [0.09 * S, 0.068 * S],
    [0.12 * S, 0.018 * S],
    [0.12 * S, -0.018 * S],
    [0.09 * S, -0.068 * S],
    [-0.16 * S, -0.115 * S],
    [-0.09 * S, 0]
  ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const tailFin = markNamedPart(makeMesh('vane_tail_fin', tailFinGeo, matBrass));
  tailFin.position.set(0, 0.016 * S, -(L.arrowHalfLen + 0.02 * S));
  rotorOffset.add(tailFin);
  tailFinGeo.dispose();

  for (const sx of [-1, 1]) {
    const legX = sx * 0.036 * S;
    makeStrutBetween(
      `rooster_leg_${sx > 0 ? 'l' : 'r'}`,
      [legX, 0.018 * S, sx > 0 ? 0.018 * S : -0.018 * S],
      [legX * 0.85, L.roosterBaseY + 0.155 * S, 0.008 * S],
      [0.013 * S, 0.018 * S],
      matBrass,
      { parent: rotorOffset, embed: 0.018 * S }
    );
    const claw = makeMesh(
      `rooster_claw_${sx > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.056 * S, 0.010 * S, 1, 2.6)),
      matBrass
    );
    claw.position.set(legX, 0.022 * S, sx > 0 ? 0.018 * S : -0.018 * S);
    rotorOffset.add(claw);
  }

  const bodyPath = [
    [0, L.roosterBaseY + 0.25 * S, -0.22 * S],
    [0, L.roosterBaseY + 0.19 * S, -0.10 * S],
    [0, L.roosterBaseY + 0.21 * S, 0.04 * S],
    [0, L.roosterBaseY + 0.29 * S, 0.17 * S],
    [0, L.roosterBaseY + 0.41 * S, 0.21 * S]
  ];
  const bodyStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.058 * S },
    { t: 0.28, profile: 'circle', scaleX: 0.095 * S, scaleY: 0.118 * S },
    { t: 0.56, profile: 'circle', scaleX: 0.114 * S, scaleY: 0.132 * S },
    { t: 0.80, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.102 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.054 * S, scaleY: 0.058 * S }
  ];
  const roosterBody = markNamedPart(makeMesh(
    'rooster_body',
    makeLoftSurface(bodyPath, bodyStations, { tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }),
    matVane
  ));
  rotorOffset.add(roosterBody);

  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0.02 * S],
    [-0.08 * S, 0.085 * S],
    [0.08 * S, 0.072 * S],
    [0.14 * S, -0.010 * S],
    [0.05 * S, -0.075 * S],
    [-0.12 * S, -0.055 * S]
  ], 0.026 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const wing = markNamedPart(makeMesh(`rooster_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matVaneWing));
    wing.position.set(sx * 0.096 * S, L.roosterBaseY + 0.225 * S, -0.015 * S);
    wing.rotation.set(0.08, sx * -0.14, sx * -0.12);
    rotorOffset.add(wing);
  }
  wingGeo.dispose();

  const headPosY = L.roosterBaseY + 0.445 * S;
  const headPosZ = 0.215 * S;
  const roosterHead = markNamedPart(makeMesh(
    'rooster_head',
    makeSmoothBlob(0.074 * S, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 0.92, scaleY: 1.05, scaleZ: 1.12, seed: 11 }),
    matVane
  ));
  roosterHead.position.set(0, headPosY, headPosZ);
  rotorOffset.add(roosterHead);

  const beakGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.022 * S, 0.036 * S], [0.008 * S, 0.082 * S], [0, 0.092 * S]
  ], 10);
  const beak = markNamedPart(makeMesh('rooster_beak', beakGeo, matBrass));
  beak.position.set(0, headPosY - 0.008 * S, headPosZ + 0.068 * S);
  beak.rotation.x = Math.PI * 0.52;
  rotorOffset.add(beak);
  beakGeo.dispose();

  const combGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.075 * S, -0.018 * S],
    [-0.088 * S, 0.048 * S],
    [-0.048 * S, 0.076 * S],
    [-0.022 * S, 0.048 * S],
    [0.005 * S, 0.092 * S],
    [0.032 * S, 0.056 * S],
    [0.062 * S, 0.078 * S],
    [0.086 * S, 0.032 * S],
    [0.064 * S, -0.022 * S]
  ], 0.026 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const comb = markNamedPart(makeMesh('rooster_comb', combGeo, matComb));
  comb.position.set(0, headPosY + 0.076 * S, headPosZ + 0.005 * S);
  rotorOffset.add(comb);
  combGeo.dispose();

  const wattleGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.38, scaleZ: 0.92, seed: 19 });
  for (const sx of [-1, 1]) {
    const wattle = makeMesh(`rooster_wattle_${sx > 0 ? 'l' : 'r'}`, wattleGeo, matComb);
    wattle.position.set(sx * 0.020 * S, headPosY - 0.064 * S, headPosZ + 0.058 * S);
    rotorOffset.add(wattle);
  }
  wattleGeo.dispose();

  const rEye = 0.015 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
  const eyeRingGeo = new THREE.TorusGeometry(rEye * 1.15, 0.004 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`rooster_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
    eye.position.set(sx * 0.058 * S, headPosY + 0.016 * S, headPosZ + 0.036 * S);
    rotorOffset.add(eye);
    const ring = makeMesh(`rooster_eye_ring_${sx > 0 ? 'l' : 'r'}`, eyeRingGeo, matBrass);
    ring.position.set(sx * 0.059 * S, headPosY + 0.016 * S, headPosZ + 0.036 * S);
    ring.rotation.y = sx * Math.PI * 0.44;
    rotorOffset.add(ring);
  }
  eyeGeo.dispose();
  eyeRingGeo.dispose();

  const plumeConfigs = [
    { id: 1, xOff: 0, archY: 0.56, tipZ: -0.46, tipY: 0.30, r: 0.024, mat: matVane },
    { id: 2, xOff: 0.028, archY: 0.50, tipZ: -0.44, tipY: 0.24, r: 0.021, mat: matVaneWing },
    { id: 3, xOff: -0.028, archY: 0.50, tipZ: -0.44, tipY: 0.24, r: 0.021, mat: matVaneWing },
    { id: 4, xOff: 0.048, archY: 0.42, tipZ: -0.39, tipY: 0.18, r: 0.018, mat: matBrass },
    { id: 5, xOff: -0.048, archY: 0.42, tipZ: -0.39, tipY: 0.18, r: 0.018, mat: matBrass }
  ];
  for (const pc of plumeConfigs) {
    const plumePts = [
      [pc.xOff * 0.45 * S, L.roosterBaseY + 0.24 * S, -0.17 * S],
      [pc.xOff * 0.85 * S, L.roosterBaseY + (pc.archY * 0.84) * S, -0.25 * S],
      [pc.xOff * S, L.roosterBaseY + pc.archY * S, -0.36 * S],
      [pc.xOff * 1.15 * S, L.roosterBaseY + pc.tipY * S, pc.tipZ * S]
    ];
    const plume = makeMesh(
      `rooster_tail_${pc.id}`,
      makeTaperedTube(plumePts, [pc.r * 1.15 * S, pc.r * 1.35 * S, pc.r * 1.05 * S, pc.r * 0.35 * S], 16, 8, {
        profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0]
      }),
      pc.mat
    );
    rotorOffset.add(plume);
  }

  addSocket('roof_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('vane_top', rotorOffset, [0, L.roosterTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket(
    'lantern_fx',
    animGroup,
    L.hasCupolaBase ? [L.lanternX, L.lanternY, 0] : [0, L.baseTopY + 0.16 * S, 0.07 * S],
    [0, 0, 0],
    { accepts: ['vfx_status'] }
  );

  addCollider({
    name: 'col_weathervane_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseTopY * 0.5, 0],
    halfExtents: L.hasCupolaBase
      ? [L.saddleW * 0.5, L.baseTopY * 0.5, L.saddleD * 0.5]
      : [0.34 * S, L.baseTopY * 0.5, 0.34 * S],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_weathervane_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.baseTopY + L.mastLen * 0.5, 0],
    radius: 0.14 * S,
    height: L.mastLen,
    axis: 'y',
    layer: 'mechanism'
  });
  addAutoCollider(rotorOffset, {
    name: 'col_weathervane_vane',
    type: 'box',
    parentNode: rotorOffset,
    layer: 'mechanism'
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