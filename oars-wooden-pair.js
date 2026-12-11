// Asset: oars_wooden_pair | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Crossed artisan wooden oars pair with leather oarlock collars, brass tip guards, optional timber dock cradle & hanging harbor lantern.
export const meta = {
  id: 'oars_wooden_pair',
  name: 'Wooden Oars Pair',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'maritime_prop', 'lighting_source', 'customizable_colorway'],
  sceneTags: ['oars', 'paddle', 'wooden', 'boat', 'dock', 'fishing', 'maritime', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center crossing lashing point for hanging charms or small nautical props',
    slot_1: 'Base dock cradle left accessory slot for small rope or tackle items',
    slot_2: 'Base dock cradle right accessory slot for small bait or harbor props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'regatta_navy', 'driftwood_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    oarLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.05,
      step: 0.05
    },
    hasDockStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockLantern: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Cedar Oars Pair',
      values: { colorway: 'weathered_cedar', accentColor: '', oarLength: 1.65, hasDockStand: true, hasDockLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Oars',
      values: { colorway: 'driftwood_brass', accentColor: '', oarLength: 1.25, hasDockStand: false, hasDockLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Regatta Oars',
      values: { colorway: 'regatta_navy', accentColor: '', oarLength: 2.05, hasDockStand: true, hasDockLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Dock Oars',
      values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', oarLength: 1.75, hasDockStand: true, hasDockLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Boathouse Regatta Pair',
      values: { colorway: 'regatta_navy', accentColor: '#C93B4B', oarLength: 1.85, hasDockStand: true, hasDockLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_rowboat_dinghy',
    'coiled_mooring_rope',
    'wooden_dock_cleat',
    'brass_harbor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'regatta_navy', 'driftwood_brass'], 'weathered_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const oarLength = clamp(options.oarLength, 1.25, 2.05, 1.65);
  const hasDockStand = options.hasDockStand !== undefined ? Boolean(options.hasDockStand) : true;
  const hasDockLantern = options.hasDockLantern !== undefined ? Boolean(options.hasDockLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, oarLength, hasDockStand, hasDockLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_cedar: { wood: '#A46F40', timber: '#6E4726', leather: '#5A3620', rope: '#D7BE8E', paint: '#2F6FD6', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
    regatta_navy:    { wood: '#B9854F', timber: '#5C3C22', leather: '#4D2F1C', rope: '#E2CE9F', paint: '#C93B4B', brass: '#DFB054', iron: '#323A45', glow: '#FFB84D' },
    driftwood_brass: { wood: '#96826C', timber: '#695848', leather: '#524032', rope: '#CEBC9B', paint: '#3B8C5A', brass: '#C79B4B', iron: '#434A52', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const paintHex = resolveHex(accentColor, pal.paint);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const oarL = oarLength * S;
  const bladeLen = oarL * 0.34;
  const bladeW = 0.165 * S;
  const bladeThick = 0.022 * S;
  const rShaft = 0.022 * S;
  const rGrip = 0.019 * S;
  const leatherY = oarL * 0.64;
  const tiltZ = 0.22;
  const crossDist = oarL * 0.50;
  const zSep = rShaft + 0.009 * S;
  const standH = 0.082 * S;
  const seatY = 0.056 * S;
  const tipDropY = bladeW * 0.44 * Math.sin(tiltZ);
  const baseY = hasDockStand ? (seatY + tipDropY) : (tipDropY + 0.002 * S);
  const originXAbs = crossDist * Math.sin(tiltZ);
  const crossY = baseY + crossDist * Math.cos(tiltZ);
  const standW = originXAbs * 2 + bladeW + 0.18 * S;
  const standD = 0.25 * S;
  const L = strictLayout({
    S, oarL, bladeLen, bladeW, bladeThick, rShaft, rGrip, leatherY,
    tiltZ, crossDist, zSep, standH, seatY, tipDropY, baseY, originXAbs, crossY, standW, standD
  });

  const matOarWood = makeMat('mat_oar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTimber = makeMat('mat_dock_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_oar_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPaint = makeMat('mat_regatta_paint', 'primary_surface', {
    color: paintHex, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const pHex = rHex(applied.accentColor, p.paint);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oar_wood) matByName.mat_oar_wood.color.set(p.wood);
    if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
    if (matByName.mat_oar_leather) matByName.mat_oar_leather.color.set(p.leather);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_regatta_paint) matByName.mat_regatta_paint.color.set(pHex);
    if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
    if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const bladePath = [
    [0, 0.014 * S, 0],
    [0, L.bladeLen * 0.28, 0],
    [0, L.bladeLen * 0.68, 0],
    [0, L.bladeLen, 0],
    [0, L.bladeLen + 0.08 * S, 0]
  ];
  const bladeStations = [
    { t: 0.0, profile: 'circle', scaleX: L.bladeW * 0.42, scaleY: L.bladeThick * 0.42 },
    { t: 0.28, profile: 'circle', scaleX: L.bladeW * 0.50, scaleY: L.bladeThick * 0.52 },
    { t: 0.68, profile: 'circle', scaleX: L.bladeW * 0.37, scaleY: L.bladeThick * 0.66 },
    { t: 0.90, profile: 'circle', scaleX: L.rShaft * 1.16, scaleY: L.rShaft * 1.04 },
    { t: 1.0, profile: 'circle', scaleX: L.rShaft * 0.98, scaleY: L.rShaft * 0.98 }
  ];
  const bladeGeo = makeLoftSurface(bladePath, bladeStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });

  const spineGeo = makeTaperedTube(
    [[0, L.bladeLen * 0.16, 0], [0, L.bladeLen * 0.58, 0], [0, L.bladeLen + 0.03 * S, 0]],
    [L.bladeThick * 0.55, L.bladeThick * 0.72, L.rShaft * 0.96],
    10, 10
  );

  const tipGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bladeW * 0.88, 0.034 * S, L.bladeThick * 1.18, 0.008 * S, 2, 2.5
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);

  const gripStartY = L.oarL - 0.165 * S;
  const shaftProfile = [
    [0, L.bladeLen],
    [L.rShaft * 1.02, L.bladeLen + 0.01 * S],
    [L.rShaft * 1.05, L.leatherY - 0.08 * S],
    [L.rShaft * 1.05, L.leatherY + 0.08 * S],
    [L.rShaft * 0.94, gripStartY - 0.04 * S],
    [L.rGrip * 0.84, gripStartY],
    [L.rGrip * 1.10, gripStartY + 0.065 * S],
    [L.rGrip * 1.02, L.oarL - 0.035 * S],
    [L.rGrip * 1.14, L.oarL - 0.014 * S],
    [L.rGrip * 0.72, L.oarL - 0.003 * S],
    [0, L.oarL]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 14);

  const collarGeo = makeLatheProfile([
    [0, L.leatherY - 0.075 * S],
    [L.rShaft + 0.0065 * S, L.leatherY - 0.072 * S],
    [L.rShaft + 0.0075 * S, L.leatherY + 0.016 * S],
    [L.rShaft + 0.0185 * S, L.leatherY + 0.024 * S],
    [L.rShaft + 0.0185 * S, L.leatherY + 0.046 * S],
    [L.rShaft + 0.0075 * S, L.leatherY + 0.052 * S],
    [L.rShaft + 0.0065 * S, L.leatherY + 0.072 * S],
    [0, L.leatherY + 0.075 * S]
  ], 14);

  const paintBandGeo = makeLatheProfile([
    [0, L.bladeLen + 0.06 * S],
    [L.rShaft + 0.003 * S, L.bladeLen + 0.064 * S],
    [L.rShaft + 0.003 * S, L.bladeLen + 0.135 * S],
    [0, L.bladeLen + 0.139 * S]
  ], 14);

  const matBladeDecal = makeCanvasDecal('mat_oar_blade_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = paintHex;
    ctx2d.fillRect(0, h * 0.10, w, h * 0.16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, h * 0.30, w, h * 0.06);
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      primaryColor: '#FFF6E5', accentColor: pal.brass, transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08 });

  const oarConfigs = [
    { tag: 'l', side: -1, zPos: L.zSep, rotZ: L.tiltZ, originX: L.originXAbs },
    { tag: 'r', side: 1, zPos: -L.zSep, rotZ: -L.tiltZ, originX: -L.originXAbs }
  ];

  for (const cfg of oarConfigs) {
    const oarGrp = markNamedPart(makeGroup(`oar_unit_${cfg.tag}`));
    const jitter = (rand() - 0.5) * 0.015;
    oarGrp.position.set(cfg.originX, L.baseY, cfg.zPos);
    oarGrp.rotation.set(jitter * 0.4, 0, cfg.rotZ);
    animGroup.add(oarGrp);

    const bladeMesh = markNamedPart(makeMesh(`oar_blade_${cfg.tag}`, bladeGeo, matOarWood));
    oarGrp.add(bladeMesh);

    const spineMesh = makeMesh(`oar_spine_${cfg.tag}`, spineGeo, matOarWood);
    oarGrp.add(spineMesh);

    const tipGuard = makeMesh(`oar_tip_guard_${cfg.tag}`, tipGuardGeo, matBrass);
    tipGuard.position.set(0, 0.017 * S, 0);
    oarGrp.add(tipGuard);

    for (const sz of [-1, 1]) {
      for (const [ri, rx] of [-0.044 * S, 0, 0.044 * S].entries()) {
        const rv = makeMesh(`oar_tip_rivet_${cfg.tag}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matIron);
        rv.position.set(rx, 0.020 * S, sz * (L.bladeThick * 0.62));
        oarGrp.add(rv);
      }
    }

    const shaftMesh = markNamedPart(makeMesh(`oar_shaft_${cfg.tag}`, shaftGeo, matOarWood));
    oarGrp.add(shaftMesh);

    const collarMesh = markNamedPart(makeMesh(`oar_leather_collar_${cfg.tag}`, collarGeo, matLeather));
    oarGrp.add(collarMesh);

    const bandMesh = makeMesh(`oar_regatta_band_${cfg.tag}`, paintBandGeo, matPaint);
    oarGrp.add(bandMesh);

    for (const [ti, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const tack = makeMesh(`oar_collar_tack_${cfg.tag}_${ti}`, rivetGeo, matBrass);
      tack.position.set(Math.cos(ang) * (L.rShaft + 0.008 * S), L.leatherY - 0.055 * S, Math.sin(ang) * (L.rShaft + 0.008 * S));
      oarGrp.add(tack);
    }

    mountSurfaceDecal(`oar_crest_front_${cfg.tag}`, bladeMesh, matBladeDecal, [L.bladeW * 0.72, L.bladeLen * 0.46], {
      face: '+z', offsetUV: [0, -L.bladeLen * 0.08], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: oarGrp
    });
    mountSurfaceDecal(`oar_crest_back_${cfg.tag}`, bladeMesh, matBladeDecal, [L.bladeW * 0.72, L.bladeLen * 0.46], {
      face: '-z', offsetUV: [0, -L.bladeLen * 0.08], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: oarGrp
    });
  }

  bladeGeo.dispose(); spineGeo.dispose(); tipGuardGeo.dispose();
  shaftGeo.dispose(); collarGeo.dispose(); paintBandGeo.dispose();

  const lashHalfX = 0.048 * S;
  const lashHalfZ = L.zSep + L.rShaft + 0.011 * S;
  const rRope = 0.0105 * S;
  for (const [li, dy] of [-0.022 * S, 0, 0.022 * S].entries()) {
    const loopPts = [
      [-lashHalfX, L.crossY + dy, lashHalfZ],
      [lashHalfX, L.crossY + dy, lashHalfZ],
      [lashHalfX + 0.008 * S, L.crossY + dy, 0],
      [lashHalfX, L.crossY + dy, -lashHalfZ],
      [-lashHalfX, L.crossY + dy, -lashHalfZ],
      [-lashHalfX - 0.008 * S, L.crossY + dy, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, rRope, 18, 8, { closed: true });
    const loopMesh = markNamedPart(makeMesh(`crossing_rope_wrap_${li + 1}`, loopGeo, matRope));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  const tailGeoL = makeTaperedTube(
    [[-0.024 * S, L.crossY - 0.020 * S, -lashHalfZ * 0.85], [-0.038 * S, L.crossY - 0.11 * S, -lashHalfZ * 0.92], [-0.028 * S, L.crossY - 0.19 * S, -lashHalfZ * 0.75]],
    [rRope * 0.95, rRope * 0.88, rRope * 0.72], 10, 8
  );
  const tailGeoR = makeTaperedTube(
    [[0.022 * S, L.crossY - 0.020 * S, -lashHalfZ * 0.85], [0.042 * S, L.crossY - 0.09 * S, -lashHalfZ * 0.96], [0.034 * S, L.crossY - 0.15 * S, -lashHalfZ * 0.80]],
    [rRope * 0.95, rRope * 0.88, rRope * 0.72], 10, 8
  );
  animGroup.add(makeMesh('crossing_rope_tail_l', tailGeoL, matRope));
  animGroup.add(makeMesh('crossing_rope_tail_r', tailGeoR, matRope));
  tailGeoL.dispose(); tailGeoR.dispose();

  if (hasDockStand) {
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.016 * S, 2, 2.4));
    const beamMesh = markNamedPart(makeMesh('dock_cradle_beam', beamGeo, matTimber));
    beamMesh.position.set(0, L.standH * 0.5, 0);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.055 * S, 0.068 * S, 0.095 * S, 0.012 * S, 2, 2.5));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.standH + 0.012 * S, L.standD + 0.014 * S, 0.006 * S, 1, 3.0));
    for (const [ci, sx, sz] of [[1, L.originXAbs, L.zSep], [2, -L.originXAbs, -L.zSep]]) {
      const chock = markNamedPart(makeMesh(`dock_cradle_chock_${ci}`, chockGeo, matTimber));
      chock.position.set(sx, L.standH + 0.022 * S, sz);
      animGroup.add(chock);

      const strap = makeMesh(`dock_iron_strap_${ci}`, strapGeo, matIron);
      strap.position.set(sx > 0 ? L.standW * 0.42 : -L.standW * 0.42, L.standH * 0.5 + 0.004 * S, 0);
      animGroup.add(strap);
    }
    chockGeo.dispose(); strapGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.052 * S, 0.014 * S, 0.006 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('dock_brass_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.standH * 0.52, L.standD * 0.5 + 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DFB054';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARBOR PIER 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('dock_plaque_label', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.042 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    const cleatBase = makeMesh('dock_rear_cleat_base', cleatBaseGeo, matIron);
    cleatBase.position.set(0, L.standH * 0.55, -L.standD * 0.5 - 0.010 * S);
    animGroup.add(cleatBase);
    const cleatHornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const cleatHorn = makeMesh('dock_rear_cleat_horn', cleatHornGeo, matIron);
    cleatHorn.position.set(0, L.standH * 0.55, -L.standD * 0.5 - 0.032 * S);
    animGroup.add(cleatHorn);
    cleatBaseGeo.dispose(); cleatHornGeo.dispose();
  } else {
    const coilPts = [];
    const coilSteps = 28;
    const rCoilBase = L.originXAbs + L.bladeW * 0.52;
    for (let i = 0; i <= coilSteps; i++) {
      const a = (i / coilSteps) * Math.PI * 2;
      coilPts.push([Math.cos(a) * rCoilBase, 0.016 * S, Math.sin(a) * (L.zSep + 0.095 * S)]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.016 * S, 28, 8, { closed: true });
    const coilMesh = markNamedPart(makeMesh('floor_mooring_rope_ring', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  if (hasDockLantern) {
    const lanZ = lashHalfZ + 0.055 * S;
    const lanTopY = L.crossY - 0.095 * S;
    const lanBotY = lanTopY - 0.22 * S;
    const rLantern = 0.056 * S;

    const hookStrut = makeStrutBetween(
      'lantern_hanger_arm',
      [0, L.crossY, lashHalfZ - 0.008 * S],
      [0, lanTopY + 0.032 * S, lanZ],
      0.007 * S, matIron, { embed: 0.010 * S, parent: animGroup }
    );
    markNamedPart(hookStrut);

    const ringMesh = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12), matBrass);
    ringMesh.position.set(0, lanTopY + 0.018 * S, lanZ);
    animGroup.add(ringMesh);

    const capGeo = makeLatheProfile([
      [0, lanTopY + 0.022 * S],
      [0.022 * S, lanTopY + 0.014 * S],
      [rLantern * 1.12, lanTopY - 0.022 * S],
      [rLantern * 1.04, lanTopY - 0.032 * S],
      [0, lanTopY - 0.032 * S]
    ], 14);
    const capMesh = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    capMesh.position.set(0, 0, lanZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const panGeo = makeLatheProfile([
      [0, lanBotY],
      [rLantern * 0.92, lanBotY + 0.006 * S],
      [rLantern * 1.08, lanBotY + 0.034 * S],
      [rLantern * 0.84, lanBotY + 0.044 * S],
      [0, lanBotY + 0.044 * S]
    ], 14);
    const panMesh = markNamedPart(makeMesh('lantern_brass_base', panGeo, matBrass));
    panMesh.position.set(0, 0, lanZ);
    animGroup.add(panMesh);
    panGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, lanBotY + 0.040 * S],
      [rLantern * 0.72, lanBotY + 0.042 * S],
      [rLantern * 0.88, (lanTopY + lanBotY) * 0.5],
      [rLantern * 0.70, lanTopY - 0.028 * S],
      [0, lanTopY - 0.028 * S]
    ], 14);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassMesh.position.set(0, 0, lanZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.75, scaleY: 1.45, scaleZ: 0.75, seed: 11
    });
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameMesh.position.set(0, (lanTopY + lanBotY) * 0.5 - 0.008 * S, lanZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (const [gi, ang] of [0.78, 2.35, 3.92, 5.49].entries()) {
      const gx = Math.cos(ang) * rLantern * 0.96;
      const gz = lanZ + Math.sin(ang) * rLantern * 0.96;
      makeStrutBetween(
        `lantern_guard_bar_${gi + 1}`,
        [gx, lanBotY + 0.036 * S, gz],
        [gx, lanTopY - 0.026 * S, gz],
        0.004 * S, matBrass, { embed: 0.008 * S, parent: animGroup }
      );
    }
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.crossY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.originXAbs * 0.45, hasDockStand ? L.standH : 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.originXAbs * 0.45, hasDockStand ? L.standH : 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_oars_wooden_pair',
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