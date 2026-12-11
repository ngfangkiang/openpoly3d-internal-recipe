// Asset: filigree_hanging_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'filigree_hanging_lamp',
  name: 'Filigree Hanging Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'lantern', 'filigree', 'lighting', 'hanging', 'ornate', 'bazaar', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ceiling canopy mount center for beam brackets or decorative ceiling medallions',
    interior_socket: 'Center of the lantern glass chamber for candle flames, fireflies, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'verdigris_copper', 'moonlit_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLength: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.45,
      max: 1.45,
      step: 0.10
    },
    lanternTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasTasselFinial: {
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
      label: 'Antique Brass Filigree Lamp',
      values: { colorway: 'antique_brass', accentColor: '', chainLength: 0.85, lanternTiers: 2, hasTasselFinial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Verdigris Lantern',
      values: { colorway: 'verdigris_copper', accentColor: '', chainLength: 0.45, lanternTiers: 1, hasTasselFinial: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Palace Tiered Lamp',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', chainLength: 1.35, lanternTiers: 3, hasTasselFinial: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Silver Night Glow',
      values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', chainLength: 0.95, lanternTiers: 2, hasTasselFinial: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ruby Bazaar Three-Tier Lamp',
      values: { colorway: 'verdigris_copper', accentColor: '#FF3B6B', chainLength: 0.65, lanternTiers: 3, hasTasselFinial: false, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arabian_floor_lantern',
    'ornate_wall_sconce',
    'stained_glass_table_lamp',
    'wrought_iron_chandelier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'verdigris_copper', 'moonlit_silver'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLength = clamp(options.chainLength, 0.45, 1.45, 0.85);
  const lanternTiers = clampInt(options.lanternTiers, 1, 3, 2);
  const hasTasselFinial = options.hasTasselFinial !== undefined ? Boolean(options.hasTasselFinial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLength, lanternTiers, hasTasselFinial, nightMode, scale: scaleVal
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
    antique_brass:    { metal: '#D4A24C', trim: '#6B4B24', glass: '#FFD580', glow: '#FF9E2C', tassel: '#B8333E', ceramic: '#4B3A32', plaster: '#D8CFC2' },
    verdigris_copper: { metal: '#5B9A8B', trim: '#6E472B', glass: '#9FE6D8', glow: '#FFB347', tassel: '#8E3B46', ceramic: '#3E4644', plaster: '#CFD6CE' },
    moonlit_silver:   { metal: '#B8C4D0', trim: '#4A5568', glass: '#A8D8F0', glow: '#00E5FF', tassel: '#355070', ceramic: '#3A414A', plaster: '#DDE4EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBelly = 0.24 * S;
  const rCollar = 0.165 * S;
  const rGlass = 0.195 * S;
  const bodyH = 0.42 * S;
  const bowlH = 0.14 * S;
  const domeH = 0.22 * S;
  const galleryH = lanternTiers >= 3 ? 0.15 * S : 0;
  const spireH = 0.13 * S;
  const tasselDrop = hasTasselFinial ? 0.26 * S : 0;
  const finialH = 0.11 * S;
  const chainDrop = chainLength * S;
  const canopyH = 0.10 * S;
  const rCanopy = 0.145 * S;
  const rPlaster = 0.185 * S;
  const plasterH = 0.032 * S;

  const finialBotY = tasselDrop;
  const bowlBotY = finialBotY + finialH - 0.012 * S;
  const bodyBotY = bowlBotY + bowlH - 0.014 * S;
  const bodyTopY = bodyBotY + bodyH;
  const domeBotY = bodyTopY - 0.012 * S;
  const galleryTopY = domeBotY + galleryH;
  const domeTopY = galleryTopY + domeH;
  const spireTopY = domeTopY + spireH - 0.010 * S;
  const bailCenterY = spireTopY + 0.022 * S;
  const swingPivotY = bailCenterY + chainDrop;
  const canopyTopY = swingPivotY + canopyH;
  const coreLocalY = (bodyBotY + bodyH * 0.48) - swingPivotY;

  const L = strictLayout({
    S, rBelly, rCollar, rGlass, bodyH, bowlH, domeH, galleryH, spireH,
    tasselDrop, finialH, chainDrop, canopyH, rCanopy, rPlaster, plasterH,
    finialBotY, bowlBotY, bodyBotY, bodyTopY, domeBotY, galleryTopY, domeTopY,
    spireTopY, bailCenterY, swingPivotY, canopyTopY, coreLocalY
  });

  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matTassel = makeMat('mat_lamp_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_lamp_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.78, metalness: 0.03
  });
  const matPlaster = makeMat('mat_lamp_plaster', 'stone_mineral', {
    color: pal.plaster, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_tassel) matByName.mat_lamp_tassel.color.set(p.tassel);
    if (matByName.mat_lamp_ceramic) matByName.mat_lamp_ceramic.color.set(p.ceramic);
    if (matByName.mat_lamp_plaster) matByName.mat_lamp_plaster.color.set(p.plaster);
    if (matByName.mat_lamp_glass) {
      matByName.mat_lamp_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lamp_glass, gHex, 0.06);
      setNightEmissive(matByName.mat_lamp_glass, gHex, 0.55);
    }
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.45);
    }
  });

  const segLathe = lodSeg(18, 12);
  const segTubeR = lodSeg(6, 5);
  const ribCount = 6;

  // 1. Ceiling Medallion & Canopy Rosette (static on animGroup)
  const plasterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlaster * 0.92, 0],
    [L.rPlaster, L.plasterH * 0.35],
    [L.rPlaster * 0.96, L.plasterH * 0.78],
    [L.rPlaster * 0.86, L.plasterH],
    [0, L.plasterH]
  ], segLathe);
  const plasterDisc = markNamedPart(makeMesh('ceiling_plaster_medallion', plasterGeo, matPlaster));
  plasterDisc.position.set(0, L.canopyTopY - 0.008 * S, 0);
  animGroup.add(plasterDisc);
  plasterGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_rosette_filigree_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.plaster,
      primaryColor: pal.metal,
      accentColor: pal.trim,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('ceiling_medallion_motif', plasterDisc, matRosetteDecal, [L.rPlaster * 1.48, L.rPlaster * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.004 * S],
    [0.042 * S, L.canopyH * 0.22],
    [0.072 * S, L.canopyH * 0.50],
    [L.rCanopy * 0.85, L.canopyH * 0.78],
    [L.rCanopy, L.canopyH * 0.92],
    [L.rCanopy * 0.96, L.canopyH],
    [0, L.canopyH]
  ], segLathe));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy_bell', canopyGeo, matMetal));
  canopyMesh.position.set(0, L.swingPivotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const ceilingHookGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
  const ceilingHook = markNamedPart(makeMesh('ceiling_hook_ring', ceilingHookGeo, matTrim));
  ceilingHook.position.set(0, L.swingPivotY - 0.008 * S, 0);
  animGroup.add(ceilingHook);
  ceilingHookGeo.dispose();

  // 2. Pendulum Swing Pivot (Zeroed Rest Pose at ceiling hook)
  const swingPivot = markNamedPart(mountPivotAtLocal('lamp_swing_pivot', animGroup, [0, L.swingPivotY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.38 }
  }));

  const toSwingY = (worldY) => worldY - L.swingPivotY;

  // 3. Interlocking Suspension Chain
  const linkStep = 0.056 * S;
  const linkCount = Math.max(5, Math.round(L.chainDrop / linkStep));
  const actualStep = L.chainDrop / linkCount;
  const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0062 * S, 6, 12);
  linkGeo.scale(0.76, 1.32, 1.0);
  for (let i = 0; i < linkCount; i++) {
    const ly = -actualStep * (i + 0.45);
    const link = makeMesh(`chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matTrim : matMetal);
    link.position.set(0, ly, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    swingPivot.add(link);
  }
  linkGeo.dispose();

  const bailRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 6, 14);
  const bailRing = markNamedPart(makeMesh('lantern_bail_ring', bailRingGeo, matMetal));
  bailRing.position.set(0, toSwingY(L.bailCenterY), 0);
  swingPivot.add(bailRing);
  bailRingGeo.dispose();

  // 4. Upper Lotus Spire, Pierced Ogee Dome & Optional Tier-3 Miniature Gallery
  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0.008 * S],
    [0.036 * S, L.spireH * 0.35],
    [0.044 * S, L.spireH * 0.58],
    [0.022 * S, L.spireH * 0.85],
    [0.014 * S, L.spireH],
    [0, L.spireH]
  ], segLathe));
  const spireMesh = markNamedPart(makeMesh('lantern_top_spire', spireGeo, matMetal));
  spireMesh.position.set(0, toSwingY(L.domeTopY - 0.012 * S), 0);
  swingPivot.add(spireMesh);
  spireGeo.dispose();

  const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.94, 0.006 * S],
    [L.rCollar * 0.98, L.domeH * 0.16],
    [L.rCollar * 0.84, L.domeH * 0.44],
    [L.rCollar * 0.52, L.domeH * 0.72],
    [0.048 * S, L.domeH * 0.94],
    [0.036 * S, L.domeH],
    [0, L.domeH]
  ], segLathe));
  const domeMesh = markNamedPart(makeMesh('lantern_ogee_dome', domeGeo, matMetal));
  domeMesh.position.set(0, toSwingY(L.galleryTopY - 0.008 * S), 0);
  swingPivot.add(domeMesh);
  domeGeo.dispose();

  const domeRibPath = [
    [L.rCollar * 0.97, 0.008 * S, 0],
    [L.rCollar * 0.90, L.domeH * 0.38, 0],
    [L.rCollar * 0.56, L.domeH * 0.72, 0],
    [0.038 * S, L.domeH * 0.96, 0]
  ];
  const domeRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(domeRibPath, [0.011 * S, 0.010 * S, 0.008 * S, 0.007 * S], 10, segTubeR, {
    profile: 'round', capEnds: true
  }));
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2;
    const dRib = makeMesh(`dome_filigree_rib_${i + 1}`, domeRibGeo, matTrim);
    dRib.position.set(0, toSwingY(L.galleryTopY - 0.008 * S), 0);
    dRib.rotation.y = ang;
    swingPivot.add(dRib);
  }
  domeRibGeo.dispose();

  if (lanternTiers >= 3) {
    const gBaseY = toSwingY(L.domeBotY);
    const gGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rCollar * 0.68, 0.006 * S],
      [L.rCollar * 0.72, L.galleryH * 0.5],
      [L.rCollar * 0.68, L.galleryH - 0.006 * S],
      [0, L.galleryH]
    ], segLathe);
    const gGlass = markNamedPart(makeMesh('upper_gallery_glass', gGlassGeo, matGlass, false));
    gGlass.position.set(0, gBaseY, 0);
    swingPivot.add(gGlass);
    gGlassGeo.dispose();

    const gCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCollar * 1.04, 0.004 * S],
      [L.rCollar * 1.08, 0.018 * S],
      [L.rCollar * 0.98, 0.034 * S],
      [0, 0.036 * S]
    ], segLathe));
    const gCollar = markNamedPart(makeMesh('upper_gallery_ring', gCollarGeo, matTrim));
    gCollar.position.set(0, toSwingY(L.galleryTopY - 0.024 * S), 0);
    swingPivot.add(gCollar);
    gCollarGeo.dispose();

    for (let i = 0; i < ribCount; i++) {
      const ang = (i / ribCount) * Math.PI * 2 + Math.PI / ribCount;
      const rPost = L.rCollar * 0.88;
      const px = Math.cos(ang) * rPost;
      const pz = Math.sin(ang) * rPost;
      makeStrutBetween(`gallery_pillar_${i + 1}`, [px, gBaseY, pz], [px, gBaseY + L.galleryH, pz], 0.009 * S, matMetal, {
        embed: 0.012 * S, radialSeg: 6, parent: swingPivot
      });
    }
  }

  // 5. Upper & Lower Molded Collars + Frosted Stained Glass Chamber
  const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.06, 0.005 * S],
    [L.rCollar * 1.14, 0.022 * S],
    [L.rCollar * 1.08, 0.042 * S],
    [L.rCollar * 0.98, 0.052 * S],
    [0, 0.054 * S]
  ], segLathe));
  const upperCollar = markNamedPart(makeMesh('lantern_upper_collar', upperCollarGeo, matMetal));
  upperCollar.position.set(0, toSwingY(L.bodyTopY - 0.026 * S), 0);
  swingPivot.add(upperCollar);
  upperCollarGeo.dispose();

  const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.96, 0.004 * S],
    [L.rCollar * 1.10, 0.018 * S],
    [L.rCollar * 1.06, 0.038 * S],
    [L.rCollar * 0.94, 0.048 * S],
    [0, 0.050 * S]
  ], segLathe));
  const lowerCollar = markNamedPart(makeMesh('lantern_lower_collar', lowerCollarGeo, matMetal));
  lowerCollar.position.set(0, toSwingY(L.bodyBotY - 0.018 * S), 0);
  swingPivot.add(lowerCollar);
  lowerCollarGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.86, 0.012 * S],
    [L.rGlass * 0.98, L.bodyH * 0.28],
    [L.rGlass, L.bodyH * 0.54],
    [L.rGlass * 0.95, L.bodyH * 0.78],
    [L.rCollar * 0.86, L.bodyH - 0.012 * S],
    [0, L.bodyH]
  ], segLathe);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, toSwingY(L.bodyBotY), 0);
  swingPivot.add(glassMesh);
  glassGeo.dispose();

  // 6. Inner Candle Pedestal & Glowing Energy Core (`core_pivot`)
  const candleCupGeo = makeLatheProfile([
    [0, 0],
    [0.064 * S, 0.004 * S],
    [0.052 * S, 0.036 * S],
    [0.072 * S, 0.056 * S],
    [0.048 * S, 0.068 * S],
    [0, 0.070 * S]
  ], 14);
  const candleCup = markNamedPart(makeMesh('inner_candle_cup', candleCupGeo, matCeramic));
  candleCup.position.set(0, toSwingY(L.bodyBotY + 0.016 * S), 0);
  swingPivot.add(candleCup);
  candleCupGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swingPivot, [0, L.coreLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 1.1 }
  }));

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  flameGeo.scale(0.88, 1.65, 0.88);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matCore, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const coreHaloGeo = new THREE.TorusGeometry(0.062 * S, 0.006 * S, 6, 14);
  const coreHalo = makeMesh('lantern_core_halo', coreHaloGeo, matCore, false);
  coreHalo.rotation.x = Math.PI * 0.5;
  coreHalo.position.set(0, -0.022 * S, 0);
  corePivot.add(coreHalo);
  coreHaloGeo.dispose();

  // 7. Six Sculpted Filigree Buttress Ribs, Scrollwork Volutes & Rivets
  const ribPath = [
    [L.rCollar * 0.96, 0.0, 0],
    [L.rBelly * 0.96, L.bodyH * 0.24, 0],
    [L.rBelly * 1.04, L.bodyH * 0.52, 0],
    [L.rBelly * 0.94, L.bodyH * 0.78, 0],
    [L.rCollar * 0.98, L.bodyH, 0]
  ];
  const mainRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPath, [0.014 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.013 * S], 12, segTubeR, {
    profile: 'round', capEnds: true
  }));

  const volutePath = [
    [L.rBelly * 1.01, L.bodyH * 0.30, 0],
    [L.rBelly * 1.14, L.bodyH * 0.42, 0],
    [L.rBelly * 1.16, L.bodyH * 0.56, 0],
    [L.rBelly * 1.06, L.bodyH * 0.68, 0],
    [L.rBelly * 0.98, L.bodyH * 0.60, 0]
  ];
  const voluteGeo = bakeConvexEdgeHighlight(makeTaperedTube(volutePath, [0.010 * S, 0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 10, segTubeR, {
    profile: 'round', capEnds: true
  }));

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const jewelDropGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  jewelDropGeo.scale(0.82, 1.45, 0.82);

  const apronShape = [
    [-0.048 * S, 0.012 * S],
    [0.048 * S, 0.012 * S],
    [0.036 * S, -0.042 * S],
    [0, -0.072 * S],
    [-0.036 * S, -0.042 * S]
  ];
  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronShape, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2;
    const rib = makeMesh(`filigree_rib_${i + 1}`, mainRibGeo, matMetal);
    rib.position.set(0, toSwingY(L.bodyBotY), 0);
    rib.rotation.y = ang;
    swingPivot.add(rib);

    const rivetTop = makeMesh(`collar_rivet_top_${i + 1}`, rivetGeo, matTrim);
    rivetTop.position.set(Math.cos(ang) * L.rCollar * 1.12, toSwingY(L.bodyTopY - 0.004 * S), Math.sin(ang) * L.rCollar * 1.12);
    swingPivot.add(rivetTop);

    const rivetBot = makeMesh(`collar_rivet_bot_${i + 1}`, rivetGeo, matTrim);
    rivetBot.position.set(Math.cos(ang) * L.rCollar * 1.08, toSwingY(L.bodyBotY + 0.002 * S), Math.sin(ang) * L.rCollar * 1.08);
    swingPivot.add(rivetBot);

    if (lanternTiers >= 2) {
      const vol = makeMesh(`filigree_volute_${i + 1}`, voluteGeo, matTrim);
      vol.position.set(0, toSwingY(L.bodyBotY), 0);
      vol.rotation.y = ang;
      swingPivot.add(vol);

      const midAng = ang + Math.PI / ribCount;
      const apron = makeMesh(`filigree_apron_${i + 1}`, apronGeo, matMetal);
      apron.position.set(Math.cos(midAng) * L.rCollar * 1.02, toSwingY(L.bodyBotY - 0.010 * S), Math.sin(midAng) * L.rCollar * 1.02);
      apron.rotation.y = -midAng + Math.PI * 0.5;
      swingPivot.add(apron);
    }

    if (lanternTiers >= 3) {
      const midAng = ang + Math.PI / ribCount;
      const drop = makeMesh(`belly_jewel_drop_${i + 1}`, jewelDropGeo, matCore, false);
      drop.position.set(Math.cos(midAng) * L.rCollar * 1.02, toSwingY(L.bodyBotY - 0.088 * S), Math.sin(midAng) * L.rCollar * 1.02);
      swingPivot.add(drop);
    }
  }
  mainRibGeo.dispose();
  voluteGeo.dispose();
  rivetGeo.dispose();
  jewelDropGeo.dispose();
  apronGeo.dispose();

  // 8. Lower Lotus Bowl & Drop Finial
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.008 * S],
    [0.068 * S, L.bowlH * 0.34],
    [L.rCollar * 0.82, L.bowlH * 0.72],
    [L.rCollar * 0.96, L.bowlH * 0.92],
    [L.rCollar * 0.92, L.bowlH],
    [0, L.bowlH]
  ], segLathe));
  const bowlMesh = markNamedPart(makeMesh('lantern_lower_bowl', bowlGeo, matMetal));
  bowlMesh.position.set(0, toSwingY(L.bowlBotY), 0);
  swingPivot.add(bowlMesh);
  bowlGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.012 * S],
    [0.032 * S, L.finialH * 0.38],
    [0.022 * S, L.finialH * 0.68],
    [0.040 * S, L.finialH * 0.92],
    [0.036 * S, L.finialH],
    [0, L.finialH]
  ], segLathe));
  const finialMesh = markNamedPart(makeMesh('lantern_bottom_finial', finialGeo, matTrim));
  finialMesh.position.set(0, toSwingY(L.finialBotY), 0);
  swingPivot.add(finialMesh);
  finialGeo.dispose();

  // 9. Optional Braided Silk Tassel & Beaded Bell Cap (`hasTasselFinial`)
  if (hasTasselFinial) {
    const cordPath = [
      [0, toSwingY(L.finialBotY + 0.010 * S), 0],
      [0, toSwingY(L.tasselDrop * 0.66), 0]
    ];
    const cordGeo = makeTaperedTube(cordPath, 0.008 * S, 6, 6, { profile: 'round', capEnds: true });
    const cordMesh = makeMesh('tassel_silk_cord', cordGeo, matTassel);
    swingPivot.add(cordMesh);
    cordGeo.dispose();

    const bellCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.034 * S, 0.004 * S],
      [0.028 * S, 0.028 * S],
      [0.018 * S, 0.044 * S],
      [0, 0.046 * S]
    ], 14));
    const bellCap = markNamedPart(makeMesh('tassel_bell_cap', bellCapGeo, matMetal));
    bellCap.position.set(0, toSwingY(L.tasselDrop * 0.56), 0);
    swingPivot.add(bellCap);
    bellCapGeo.dispose();

    const skirtH = L.tasselDrop * 0.58;
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0.008 * S],
      [0.040 * S, skirtH * 0.35],
      [0.032 * S, skirtH * 0.72],
      [0.028 * S, skirtH],
      [0, skirtH]
    ], 14);
    const tasselSkirt = markNamedPart(makeMesh('tassel_silk_skirt', tasselGeo, matTassel));
    tasselSkirt.position.set(0, toSwingY(0), 0);
    swingPivot.add(tasselSkirt);
    tasselGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.canopyTopY + L.plasterH - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([canopyMesh, plasterDisc], {
    name: 'col_ceiling_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([domeMesh, glassMesh, bowlMesh, upperCollar, lowerCollar], {
    name: 'col_lantern_body',
    type: 'capsule',
    axis: 'y',
    parentNode: swingPivot,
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