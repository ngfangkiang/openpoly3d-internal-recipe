// Asset: hibachi_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Japanese Tabletop Hibachi / Shichirin Grill (interactive_prop | hinge_mechanism)
// Hinged cast-iron grate (lid_pivot), sliding draft damper (vent_door_pivot), glowing binchotan embers & optional yakitori/side prep tray

export const meta = {
  id: 'hibachi_grill',
  name: 'Japanese Tabletop Hibachi Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['hibachi', 'grill', 'shichirin', 'cooking', 'camping', 'outdoor', 'charcoal', 'japanese'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow charcoal firebox above glowing binchotan bed for smoke or flame VFX',
    top_stack: 'Center of hinged cooking grate for placing cast-iron kettles, skillets, or skewers',
    slot_1: 'Side prep tray or right-side condiment anchor for dipping bowls and grilling tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_cedar',
      options: ['cast_iron_cedar', 'shichirin_clay', 'lacquer_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    prepSetup: {
      type: 'select',
      group: 'structure',
      default: 'skewers_and_tray',
      options: ['skewers_and_tray', 'skewers_only', 'bare_grill']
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
      label: 'Cast-Iron Izakaya Hibachi',
      values: { colorway: 'cast_iron_cedar', accentColor: '', grillWidth: 0.62, prepSetup: 'skewers_and_tray', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Shichirin',
      values: { colorway: 'shichirin_clay', accentColor: '', grillWidth: 0.48, prepSetup: 'bare_grill', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Feast Hibachi',
      values: { colorway: 'lacquer_brass', accentColor: '', grillWidth: 0.78, prepSetup: 'skewers_and_tray', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glowing Binchotan',
      values: { colorway: 'cast_iron_cedar', accentColor: '#FF6D00', grillWidth: 0.64, prepSetup: 'skewers_only', openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Clay Konro',
      values: { colorway: 'shichirin_clay', accentColor: '#FF9E2C', grillWidth: 0.72, prepSetup: 'bare_grill', openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'yakitori_skewer_platter',
    'binchotan_charcoal_basket',
    'cast_iron_tetsubin_kettle',
    'bamboo_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_cedar', 'shichirin_clay', 'lacquer_brass'], 'cast_iron_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grillWidth = clamp(options.grillWidth, 0.48, 0.78, 0.62);
  const prepSetup = pick(options.prepSetup, ['skewers_and_tray', 'skewers_only', 'bare_grill'], 'skewers_and_tray');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grillWidth, prepSetup, openAmount, nightMode, scale: scaleVal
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
    cast_iron_cedar: {
      body: '#353B43',
      wood: '#9C6B3F',
      trim: '#D4A24C',
      steel: '#B8C4D0',
      ceramic: '#2D4A53',
      ember: '#FF6A1A',
      sauce: '#3A1E14'
    },
    shichirin_clay: {
      body: '#C9B393',
      wood: '#7E532E',
      trim: '#3D444E',
      steel: '#C4CED8',
      ceramic: '#C93B4B',
      ember: '#FF7B24',
      sauce: '#3E1C12'
    },
    lacquer_brass: {
      body: '#6B2226',
      wood: '#58371E',
      trim: '#E0B24C',
      steel: '#C2CCD6',
      ceramic: '#F2E8D5',
      ember: '#FF5722',
      sauce: '#2D160E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_cedar;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const hasSkewers = prepSetup === 'skewers_and_tray' || prepSetup === 'skewers_only';
  const hasSideTray = prepSetup === 'skewers_and_tray';
  const bodyW = grillWidth * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.36 * S;
  const wallT = 0.042 * S;
  const cavityDepth = bodyH * 0.72;
  const footH = 0.026 * S;
  const plinthH = 0.036 * S;
  const plinthW = bodyW + 0.092 * S;
  const plinthD = bodyD + 0.082 * S;
  const bodyBaseY = footH + plinthH - 0.006 * S;
  const bodyTopY = bodyBaseY + bodyH;
  const cavityFloorY = bodyTopY - cavityDepth;
  const hingeY = bodyTopY + 0.006 * S;
  const hingeZ = -bodyD * 0.5;
  const grateThick = 0.016 * S;
  const ventW = Math.min(bodyW * 0.34, 0.19 * S);
  const ventH = 0.072 * S;
  const ventCenterY = bodyBaseY + bodyH * 0.36;
  const ventSlideMax = ventW * 0.42;
  const trayW = 0.19 * S;
  const trayD = plinthD * 0.90;
  const trayX = plinthW * 0.5 + trayW * 0.5 - 0.010 * S;
  const trayTopY = footH + plinthH + 0.008 * S;
  const barCount = clampInt(Math.round(grillWidth * 18), 8, 14, 11);

  const L = strictLayout({
    S, hasSkewers, hasSideTray,
    bodyW, bodyH, bodyD, wallT, cavityDepth,
    footH, plinthH, plinthW, plinthD,
    bodyBaseY, bodyTopY, cavityFloorY,
    hingeY, hingeZ, grateThick,
    ventW, ventH, ventCenterY, ventSlideMax,
    trayW, trayD, trayX, trayTopY, barCount
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_hibachi_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'lacquer_brass' ? 0.38 : 0.80,
    metalness: colorway === 'cast_iron_cedar' ? 0.34 : 0.04,
    hdrMetalness: colorway === 'cast_iron_cedar' ? 0.58 : 0.08,
    microTexture: true,
    microKind: colorway === 'shichirin_clay' ? 'stone' : 'metal',
    weathering: weatherMode
  });
  const matWood = makeMat('mat_hibachi_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: weatherMode
  });
  const matTrim = makeMat('mat_hibachi_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'none'
  });
  const matSteel = makeMat('mat_hibachi_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_hibachi_iron_dark', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.76
  });
  const matCharcoal = makeMat('mat_hibachi_charcoal', 'stone_mineral', {
    color: '#26282C',
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEmber = makeMat('mat_hibachi_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.36,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matCeramic = makeMat('mat_hibachi_ceramic', 'secondary_trim', {
    color: pal.ceramic,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12
  });
  const matSauce = makeMat('mat_hibachi_sauce', 'glass_clear', {
    color: pal.sauce,
    roughness: 0.10,
    metalness: 0.06
  });
  const matMeat = makeMat('mat_hibachi_meat', 'organic_skin', {
    color: '#B85D32',
    roughness: 0.48,
    metalness: 0.02
  });
  const matScallion = makeMat('mat_hibachi_scallion', 'cloth_accent', {
    color: '#56A846',
    roughness: 0.56,
    metalness: 0.02
  });
  const matBamboo = makeMat('mat_hibachi_bamboo', 'wood_natural', {
    color: '#DFC088',
    roughness: 0.68,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_cedar;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hibachi_body) {
      matByName.mat_hibachi_body.color.set(p.body);
      setBasePbr(matByName.mat_hibachi_body, {
        roughness: applied.colorway === 'lacquer_brass' ? 0.38 : 0.80,
        metalness: applied.colorway === 'cast_iron_cedar' ? 0.34 : 0.04,
        hdrMetalness: applied.colorway === 'cast_iron_cedar' ? 0.58 : 0.08
      });
    }
    if (matByName.mat_hibachi_wood) matByName.mat_hibachi_wood.color.set(p.wood);
    if (matByName.mat_hibachi_trim) matByName.mat_hibachi_trim.color.set(p.trim);
    if (matByName.mat_hibachi_steel) matByName.mat_hibachi_steel.color.set(p.steel);
    if (matByName.mat_hibachi_ceramic) matByName.mat_hibachi_ceramic.color.set(p.ceramic);
    if (matByName.mat_hibachi_sauce) matByName.mat_hibachi_sauce.color.set(p.sauce);
    if (matByName.mat_hibachi_ember) {
      matByName.mat_hibachi_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hibachi_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hibachi_ember, eHex, 1.55);
    }
  });

  // 1. Wooden Heat-Shield Plinth & 4 Corner Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, smoothVal, 0.97));
  const plinthMesh = markNamedPart(makeMesh('hibachi_wood_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.008 * S, 0.064 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`hibachi_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIronDark);
      foot.position.set(
        sx * (L.plinthW * 0.5 - 0.052 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.plinthD * 0.5 - 0.052 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front plinth embossed brass crest decal
  const matCrestDecal = makeCanvasDecal('mat_hibachi_plinth_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C057';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIBACHI', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('hibachi_front_plate', plinthMesh, matCrestDecal, [0.13 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hollow Charcoal Firebox Body (makeRecessedPanel upAxis: '+y')
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('hibachi_firebox', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Exterior reinforcing iron straps (2 tiers, 4 non-overlapping bars per tier) + 1.5x brass rivets
  const strapH = 0.022 * S;
  const strapT = 0.009 * S;
  const strapFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + strapT * 2.0, strapH, strapT, 0.003 * S, 1, 2.8));
  const strapLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapT, strapH, L.bodyD - 0.004 * S, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  const strapLevels = [L.bodyBaseY + L.bodyH * 0.22, L.bodyBaseY + L.bodyH * 0.80];
  for (const [ti, sy] of strapLevels.entries()) {
    for (const sz of [-1, 1]) {
      const fb = makeMesh(`hibachi_strap_fb_${ti}_${sz > 0 ? 'f' : 'b'}`, strapFBGeo, matIronDark);
      fb.position.set(0, sy, sz * (L.bodyD * 0.5 + strapT * 0.45));
      animGroup.add(fb);
    }
    for (const sx of [-1, 1]) {
      const lr = makeMesh(`hibachi_strap_lr_${ti}_${sx > 0 ? 'l' : 'r'}`, strapLRGeo, matIronDark);
      lr.position.set(sx * (L.bodyW * 0.5 + strapT * 0.45), sy, 0);
      animGroup.add(lr);
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`hibachi_rivet_${ti}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        riv.position.set(
          sx * (L.bodyW * 0.5 - 0.024 * S),
          sy,
          sz * (L.bodyD * 0.5 + strapT * 0.92)
        );
        animGroup.add(riv);
      }
    }
  }
  strapFBGeo.dispose();
  strapLRGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Recessed Air-Intake Vent & Sliding Damper (vent_door_pivot)
  const ventFrameD = 0.022 * S;
  const ventFrameGeo = makeRecessedPanel(L.ventW, L.ventH, ventFrameD, 0.011 * S, 0.014 * S, 0.0035 * S, { upAxis: '+z' });
  const ventFrame = markNamedPart(makeMesh('hibachi_vent_frame', ventFrameGeo, matIronDark));
  ventFrame.position.set(0, L.ventCenterY, L.bodyD * 0.5 + ventFrameD * 0.5 + 0.002 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const ventBackGeo = makeRoundedBox(L.ventW - 0.020 * S, L.ventH - 0.020 * S, 0.006 * S, 0.001 * S, 1, 2.5);
  const ventBack = makeMesh('hibachi_vent_backing', ventBackGeo, matCharcoal, false);
  ventBack.position.set(0, L.ventCenterY, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(ventBack);
  ventBackGeo.dispose();

  const louverGeo = makeRoundedBox(0.006 * S, L.ventH - 0.024 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
  for (let li = -2; li <= 2; li++) {
    const louver = makeMesh(`hibachi_vent_bar_${li + 3}`, louverGeo, matIronDark, false);
    louver.position.set(li * (L.ventW * 0.14), L.ventCenterY, L.bodyD * 0.5 + 0.015 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const ventPivot = markNamedPart(mountPivotAtLocal('vent_door_pivot', animGroup, [0, L.ventCenterY, L.bodyD * 0.5 + ventFrameD + 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.ventSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const ventOffset = makeOffsetGroup(ventPivot, 'vent_slide_offset', {
    rot: [0, 0, 0],
    pos: [openAmount * L.ventSlideMax, 0, 0]
  });

  const damperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ventW * 0.58, L.ventH * 0.72, 0.008 * S, 0.0025 * S, 1, 2.8));
  const damperMesh = makeMesh('hibachi_vent_damper', damperGeo, matTrim);
  damperMesh.position.set(-L.ventW * 0.16, 0, 0);
  ventOffset.add(damperMesh);
  damperGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.011 * S, 0.008 * S],
    [0.007 * S, 0.013 * S],
    [0.013 * S, 0.020 * S],
    [0.010 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);
  const knobMesh = makeMesh('hibachi_vent_knob', knobGeo, matTrim);
  knobMesh.rotation.x = Math.PI * 0.5;
  knobMesh.position.set(-L.ventW * 0.16, 0, 0.003 * S);
  ventOffset.add(knobMesh);
  knobGeo.dispose();

  // 4. Rear Heat-Shield Louver & Twin Cast-Iron Hinge Knuckles (back_34 polish)
  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const rearBadge = makeMesh('hibachi_rear_vent_plate', rearBadgeGeo, matTrim);
  rearBadge.position.set(0, L.bodyBaseY + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const hingePinGeo = makeLatheProfile([
    [0, -L.bodyW * 0.36],
    [0.0075 * S, -L.bodyW * 0.36],
    [0.0075 * S, L.bodyW * 0.36],
    [0, L.bodyW * 0.36]
  ], 10);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`hibachi_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIronDark);
    kn.position.set(sx * (L.bodyW * 0.28), L.hingeY - 0.012 * S, L.hingeZ - 0.010 * S);
    animGroup.add(kn);
  }
  const hingePin = makeMesh('hibachi_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ - 0.004 * S);
  animGroup.add(hingePin);
  knuckleGeo.dispose();
  hingePinGeo.dispose();

  // 5. Left & Right Forged Carry Handles with Turned Wooden Grips
  const rGrip = 0.015 * S;
  const gripLen = 0.14 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [rGrip * 0.78, -gripLen * 0.5],
    [rGrip, -gripLen * 0.28],
    [rGrip * 1.08, 0],
    [rGrip, gripLen * 0.28],
    [rGrip * 0.78, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, -0.008 * S],
    [rGrip * 0.92, -0.008 * S],
    [rGrip * 0.92, 0.008 * S],
    [0, 0.008 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gripX = sx * (L.bodyW * 0.5 + 0.052 * S);
    const gripY = L.bodyBaseY + L.bodyH * 0.62;
    const grip = markNamedPart(makeMesh(`hibachi_handle_grip_${tag}`, gripGeo, matWood));
    grip.rotation.x = Math.PI * 0.5;
    grip.position.set(gripX, gripY, 0);
    animGroup.add(grip);

    for (const sz of [-1, 1]) {
      const fer = makeMesh(`hibachi_handle_ferrule_${tag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matTrim);
      fer.rotation.x = Math.PI * 0.5;
      fer.position.set(gripX, gripY, sz * (gripLen * 0.5 + 0.004 * S));
      animGroup.add(fer);

      makeStrutBetween(
        `hibachi_handle_arm_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.bodyW * 0.5 - 0.010 * S), gripY - 0.012 * S, sz * (gripLen * 0.5 + 0.004 * S)],
        [gripX, gripY, sz * (gripLen * 0.5 + 0.004 * S)],
        0.0075 * S,
        matIronDark,
        { embed: 0.010 * S, parent: animGroup }
      );
    }
  }
  gripGeo.dispose();
  ferruleGeo.dispose();

  // 6. Interior Ash Pan, Faceted Binchotan Charcoal Logs & Localized Glowing Embers
  const innerW = L.bodyW - L.wallT * 2.0 - 0.012 * S;
  const innerD = L.bodyD - L.wallT * 2.0 - 0.012 * S;
  const ashGeo = makeRoundedBox(innerW, 0.018 * S, innerD, 0.005 * S, 1, 2.4);
  const ashPan = makeMesh('hibachi_ash_bed', ashGeo, matCharcoal, false);
  ashPan.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(ashPan);
  ashGeo.dispose();

  const charcoalLogGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.052 * S],
    [0.016 * S, -0.050 * S],
    [0.021 * S, -0.012 * S],
    [0.019 * S, 0.022 * S],
    [0.015 * S, 0.050 * S],
    [0, 0.052 * S]
  ], 7)));
  const charcoalCols = 3;
  const charcoalRows = 2;
  for (let ri = 0; ri < charcoalRows; ri++) {
    for (let ci = 0; ci < charcoalCols; ci++) {
      const idx = ri * charcoalCols + ci + 1;
      const cx = ((ci - 1) / 1.15) * (innerW * 0.36) + (rand() - 0.5) * 0.016 * S;
      const cz = (ri === 0 ? -1 : 1) * (innerD * 0.20) + (rand() - 0.5) * 0.014 * S;
      const log = makeMesh(`hibachi_charcoal_${idx}`, charcoalLogGeo, matCharcoal);
      log.position.set(cx, L.cavityFloorY + 0.032 * S + (rand() * 0.010 * S), cz);
      log.rotation.set(
        Math.PI * 0.5 + (rand() - 0.5) * 0.22,
        (rand() - 0.5) * 0.55,
        (rand() - 0.5) * 0.65
      );
      animGroup.add(log);
    }
  }
  charcoalLogGeo.dispose();

  const emberGeo = makeFaceted(makeSmoothBlob(0.020 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 19
  }));
  const emberCoords = [
    [-0.14, 0.03, 0.02],
    [-0.04, 0.04, -0.04],
    [0.05, 0.045, 0.03],
    [0.14, 0.03, -0.02],
    [0.0, 0.038, 0.05]
  ];
  for (const [ei, [ex, ey, ez]] of emberCoords.entries()) {
    const emb = makeMesh(`hibachi_ember_${ei + 1}`, emberGeo, matEmber, false);
    emb.position.set(ex * (innerW / (0.50 * S)), L.cavityFloorY + ey * S, ez * (innerD / (0.28 * S)));
    emb.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.4);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  // 7. Hinged Cast-Iron / Steel Cooking Grate (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.32, 0, 0]
  });

  const frameBarT = 0.018 * S;
  const grateW = L.bodyW - 0.012 * S;
  const grateD = L.bodyD - 0.012 * S;
  const frameFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW, L.grateThick, frameBarT, 0.004 * S, 1, 2.8));
  const frameLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, L.grateThick, grateD - frameBarT * 2.0 - 0.002 * S, 0.004 * S, 1, 2.8));

  const grateRearBar = markNamedPart(makeMesh('hibachi_grate_frame_rear', frameFBGeo, matIronDark));
  grateRearBar.position.set(0, L.grateThick * 0.5, frameBarT * 0.5 + 0.006 * S);
  lidOffset.add(grateRearBar);

  const grateFrontBar = makeMesh('hibachi_grate_frame_front', frameFBGeo, matIronDark);
  grateFrontBar.position.set(0, L.grateThick * 0.5, grateD - frameBarT * 0.5 + 0.006 * S);
  lidOffset.add(grateFrontBar);

  for (const sx of [-1, 1]) {
    const sideBar = makeMesh(`hibachi_grate_frame_${sx > 0 ? 'l' : 'r'}`, frameLRGeo, matIronDark);
    sideBar.position.set(sx * (grateW * 0.5 - frameBarT * 0.5), L.grateThick * 0.5, grateD * 0.5 + 0.006 * S);
    lidOffset.add(sideBar);
  }
  frameFBGeo.dispose();
  frameLRGeo.dispose();

  const rBar = 0.0045 * S;
  const barSpan = grateD - frameBarT * 2.0 + 0.008 * S;
  const grillBarGeo = makeLatheProfile([
    [0, -barSpan * 0.5],
    [rBar, -barSpan * 0.5],
    [rBar, barSpan * 0.5],
    [0, barSpan * 0.5]
  ], 8);
  const innerBarSpanX = grateW - frameBarT * 2.4;
  for (let bi = 0; bi < L.barCount; bi++) {
    const u = L.barCount > 1 ? bi / (L.barCount - 1) - 0.5 : 0;
    const bar = makeMesh(`hibachi_grate_bar_${bi + 1}`, grillBarGeo, matSteel);
    bar.rotation.x = Math.PI * 0.5;
    bar.position.set(u * innerBarSpanX, L.grateThick * 0.54, grateD * 0.5 + 0.006 * S);
    lidOffset.add(bar);
  }
  grillBarGeo.dispose();

  // Front grate lift handle + wooden grip
  const liftGripW = 0.11 * S;
  const liftGripGeo = makeLatheProfile([
    [0, -liftGripW * 0.5],
    [0.011 * S, -liftGripW * 0.48],
    [0.013 * S, 0],
    [0.011 * S, liftGripW * 0.48],
    [0, liftGripW * 0.5]
  ], 10);
  const liftGrip = makeMesh('hibachi_grate_lift_grip', liftGripGeo, matWood);
  liftGrip.rotation.z = -Math.PI * 0.5;
  liftGrip.position.set(0, L.grateThick * 0.55, grateD + 0.044 * S);
  lidOffset.add(liftGrip);
  liftGripGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hibachi_grate_lift_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (liftGripW * 0.48), L.grateThick * 0.5, grateD - 0.004 * S],
      [sx * (liftGripW * 0.48), L.grateThick * 0.55, grateD + 0.044 * S],
      0.005 * S,
      matTrim,
      { embed: 0.006 * S, parent: lidOffset }
    );
  }

  // 8. Optional Yakitori Skewers (prepSetup: skewers_and_tray | skewers_only)
  if (L.hasSkewers) {
    const skewerHost = openAmount <= 0.12 ? lidOffset : animGroup;
    const stickLen = 0.24 * S;
    const stickGeo = makeLatheProfile([
      [0, -stickLen * 0.5],
      [0.0032 * S, -stickLen * 0.5],
      [0.0032 * S, stickLen * 0.42],
      [0.0012 * S, stickLen * 0.5],
      [0, stickLen * 0.5]
    ], 8);
    const meatGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.028 * S, 0.007 * S, 1, 2.2);
    const negiGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.011 * S, -0.012 * S],
      [0.012 * S, 0],
      [0.011 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 10);

    const skewerCount = 3;
    for (let si = 0; si < skewerCount; si++) {
      const skGroup = new THREE.Group();
      skGroup.name = `hibachi_skewer_${si + 1}`;
      const stick = makeMesh(`hibachi_skewer_stick_${si + 1}`, stickGeo, matBamboo);
      stick.rotation.x = Math.PI * 0.5;
      skGroup.add(stick);

      const offsetsZ = [-0.056 * S, -0.024 * S, 0.008 * S, 0.040 * S, 0.068 * S];
      for (const [pi, pz] of offsetsZ.entries()) {
        const isMeat = pi % 2 === 0;
        const piece = makeMesh(
          `hibachi_skewer_${si + 1}_piece_${pi + 1}`,
          isMeat ? meatGeo : negiGeo,
          isMeat ? matMeat : matScallion
        );
        if (!isMeat) piece.rotation.x = Math.PI * 0.5;
        piece.position.set(0, 0, pz);
        piece.rotation.z = (rand() - 0.5) * 0.25;
        skGroup.add(piece);
      }

      if (openAmount <= 0.12) {
        const sx = (si - 1) * (L.bodyW * 0.24);
        skGroup.position.set(sx, L.grateThick + 0.011 * S, grateD * 0.52);
        skGroup.rotation.y = (rand() - 0.5) * 0.10;
      } else {
        // Rest skewers flat on a small wooden serving board on the front-left apron when grate is lifted
        const sx = -L.bodyW * 0.24 + si * 0.042 * S;
        skGroup.position.set(sx, L.footH + L.plinthH + 0.018 * S, L.plinthD * 0.5 - 0.020 * S);
        skGroup.rotation.y = Math.PI * 0.5 + (rand() - 0.5) * 0.06;
      }
      skewerHost.add(skGroup);
    }
    stickGeo.dispose();
    meatGeo.dispose();
    negiGeo.dispose();
  }

  // 9. Optional Asymmetric Side Prep Tray (+X side) with Tare Sauce Dish, Spice Jar & Tongs
  if (L.hasSideTray) {
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.plinthH * 0.92, L.trayD, 0.009 * S, 2, smoothVal));
    const trayMesh = markNamedPart(makeMesh('hibachi_side_prep_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayX, L.footH + L.plinthH * 0.46, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.006 * S, 0.044 * S, 0.007 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
      const tFoot = makeMesh(`hibachi_tray_foot_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matIronDark);
      tFoot.position.set(L.trayX + L.trayW * 0.26, (L.footH + 0.006 * S) * 0.5, sz * (L.trayD * 0.36));
      animGroup.add(tFoot);
    }
    trayFootGeo.dispose();

    // Glazed ceramic dipping dish + glossy tare sauce
    const rDish = 0.044 * S;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [rDish * 0.62, 0],
      [rDish * 0.96, 0.014 * S],
      [rDish, 0.028 * S],
      [rDish * 0.86, 0.028 * S],
      [rDish * 0.72, 0.010 * S],
      [0, 0.010 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('hibachi_tare_dish', dishGeo, matCeramic));
    dishMesh.position.set(L.trayX + 0.004 * S, L.trayTopY - 0.010 * S, 0.068 * S);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const sauceGeo = makeLatheProfile([
      [0, 0],
      [rDish * 0.76, 0],
      [rDish * 0.76, 0.007 * S],
      [0, 0.007 * S]
    ], 14);
    const sauceMesh = makeMesh('hibachi_tare_sauce', sauceGeo, matSauce, false);
    sauceMesh.position.set(L.trayX + 0.004 * S, L.trayTopY + 0.003 * S, 0.068 * S);
    animGroup.add(sauceMesh);
    sauceGeo.dispose();

    // Shichimi bamboo spice shaker with lacquered cap
    const rShaker = 0.022 * S;
    const shakerGeo = makeLatheProfile([
      [0, 0],
      [rShaker, 0],
      [rShaker * 1.04, 0.036 * S],
      [rShaker * 0.90, 0.072 * S],
      [0, 0.072 * S]
    ], 12);
    const shakerMesh = makeMesh('hibachi_spice_shaker', shakerGeo, matBamboo);
    shakerMesh.position.set(L.trayX + 0.008 * S, L.trayTopY - 0.010 * S, -0.078 * S);
    animGroup.add(shakerMesh);
    shakerGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [rShaker * 0.94, 0],
      [rShaker * 0.94, 0.016 * S],
      [rShaker * 0.65, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const capMesh = makeMesh('hibachi_spice_cap', capGeo, matCeramic);
    capMesh.position.set(L.trayX + 0.008 * S, L.trayTopY + 0.060 * S, -0.078 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Forged steel charcoal tongs resting diagonally on tray front edge
    for (const ti of [-1, 1]) {
      makeStrutBetween(
        `hibachi_tong_arm_${ti > 0 ? 'l' : 'r'}`,
        [L.trayX - 0.036 * S, L.trayTopY + 0.002 * S, -0.024 * S],
        [L.trayX + 0.048 * S, L.trayTopY + 0.002 * S, -0.024 * S + ti * 0.018 * S],
        0.004 * S,
        matSteel,
        { embed: 0.004 * S, parent: animGroup }
      );
    }
  }

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.grateThick + 0.008 * S, grateD * 0.5 + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    L.hasSideTray ? L.trayX : L.plinthW * 0.5 + 0.04 * S,
    L.trayTopY,
    0
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hibachi_body',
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