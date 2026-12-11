// Asset: yakitori_charcoal_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Japanese Konro Binchotan Yakitori Grill with hollow firebox, hinged wind-hood, sliding ash drawer, skewers & tare caddy
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'yakitori_charcoal_grill',
  name: 'Yakitori Charcoal Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['yakitori', 'grill', 'charcoal', 'binchotan', 'izakaya', 'japanese', 'cooking', 'outdoor', 'camping', 'prop'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of grilling grate above glowing binchotan embers for skewers, pans, or smoke VFX',
    slot_1: 'Side timber caddy tray for tare dipping pots, spice shakers, or tongs',
    top_stack: 'Top crown of closed wind-hood for stacking small trays or warming dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'izakaya_clay',
      options: ['izakaya_clay', 'cast_iron_black', 'copper_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasSkewersAndTare: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Izakaya Clay Konro',
      values: { colorway: 'izakaya_clay', accentColor: '', grillWidth: 0.78, hasSkewersAndTare: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cast-Iron Hibachi',
      values: { colorway: 'cast_iron_black', accentColor: '', grillWidth: 0.58, hasSkewersAndTare: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Yakitori Stall',
      values: { colorway: 'copper_artisan', accentColor: '', grillWidth: 1.04, hasSkewersAndTare: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Binchotan Glow',
      values: { colorway: 'izakaya_clay', accentColor: '#FF6B1A', grillWidth: 0.82, hasSkewersAndTare: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Copper Griddle',
      values: { colorway: 'copper_artisan', accentColor: '#FF9E2C', grillWidth: 0.96, hasSkewersAndTare: false, openAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'izakaya_paper_lantern',
    'bamboo_yakitori_skewer_plate',
    'wooden_ramen_stool',
    'ceramic_sake_flask_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['izakaya_clay', 'cast_iron_black', 'copper_artisan'], 'izakaya_clay');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grillWidth = clamp(options.grillWidth, 0.58, 1.04, 0.78);
  const hasSkewersAndTare = options.hasSkewersAndTare !== undefined ? Boolean(options.hasSkewersAndTare) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grillWidth, hasSkewersAndTare, openAmount, nightMode, scale: scaleVal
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
    izakaya_clay: {
      body: '#C9B396',
      wood: '#9C6B3F',
      metal: '#3A414A',
      brass: '#D4A24C',
      hood: '#4A525D',
      ceramic: '#8C3B2B',
      ember: '#FF6B1A'
    },
    cast_iron_black: {
      body: '#3C424B',
      wood: '#6E4726',
      metal: '#2A2F36',
      brass: '#B8C4D0',
      hood: '#343A42',
      ceramic: '#2D4C64',
      ember: '#FF5514'
    },
    copper_artisan: {
      body: '#B86B43',
      wood: '#7D4F2A',
      metal: '#3E3632',
      brass: '#E2B45A',
      hood: '#A35C38',
      ceramic: '#3B6E5C',
      ember: '#FF8524'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.izakaya_clay;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const boxW = grillWidth * S;
  const boxD = 0.38 * S;
  const boxH = 0.27 * S;
  const wallT = 0.046 * S;
  const footH = 0.055 * S;
  const trivetH = 0.044 * S;
  const trivetW = boxW + 0.095 * S;
  const trivetD = boxD + 0.085 * S;
  const boxBaseY = footH + trivetH - 0.008 * S;
  const boxTopY = boxBaseY + boxH;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const cavityFloorY = boxTopY - boxH * 0.72;
  const lidH = 0.075 * S;
  const archH = 0.092 * S;
  const lidHingeY = boxTopY;
  const lidHingeZ = -boxD * 0.5;
  const trayW = 0.19 * S;
  const trayD = 0.28 * S;
  const trayX = boxW * 0.5 + trayW * 0.5 + 0.018 * S;
  const trayY = boxBaseY + boxH * 0.58;
  const skewerCount = Math.max(4, Math.min(7, Math.round(grillWidth / 0.145)));

  const L = strictLayout({
    S, boxW, boxD, boxH, wallT,
    footH, trivetH, trivetW, trivetD,
    boxBaseY, boxTopY, innerW, innerD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ,
    trayW, trayD, trayX, trayY, skewerCount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const bodyRough = colorway === 'izakaya_clay' ? 0.88 : (colorway === 'cast_iron_black' ? 0.54 : 0.30);
  const bodyMetal = colorway === 'izakaya_clay' ? 0.02 : (colorway === 'cast_iron_black' ? 0.44 : 0.56);

  const matBody = makeMat('mat_grill_body', 'stone_mineral', {
    color: pal.body, roughness: bodyRough, metalness: bodyMetal,
    hdrMetalness: colorway === 'copper_artisan' ? 0.88 : (colorway === 'cast_iron_black' ? 0.72 : 0.04),
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_grill_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_grill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHood = makeMat('mat_grill_hood', 'secondary_trim', {
    color: pal.hood, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matAsh = makeMat('mat_grill_ash', 'stone_mineral', {
    color: '#8E8B84', roughness: 0.92, metalness: 0.0
  });
  const matCharcoal = makeMat('mat_grill_charcoal', 'stone_mineral', {
    color: '#2B2D30', roughness: 0.86, metalness: 0.04
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matBamboo = makeMat('mat_skewer_bamboo', 'wood_natural', {
    color: '#D6B67C', roughness: 0.68, metalness: 0.02
  });
  const matChicken = makeMat('mat_yakitori_chicken', 'organic_skin', {
    color: '#B85C2A', roughness: 0.32, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.26
  });
  const matNegi = makeMat('mat_yakitori_negi', 'cloth_accent', {
    color: '#5A9E42', roughness: 0.58, metalness: 0.02
  });
  const matCeramic = makeMat('mat_tare_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.28, metalness: 0.06, clearcoat: 0.5, clearcoatRoughness: 0.22
  });
  const matSauce = makeMat('mat_tare_sauce', 'glass_clear', {
    color: '#3B180A', roughness: 0.10, metalness: 0.12
  });
  const matRedCord = makeMat('mat_shichimi_cord', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.izakaya_clay;
    const eHex = rHex(applied.accentColor, p.ember);
    const bRough = applied.colorway === 'izakaya_clay' ? 0.88 : (applied.colorway === 'cast_iron_black' ? 0.54 : 0.30);
    const bMetal = applied.colorway === 'izakaya_clay' ? 0.02 : (applied.colorway === 'cast_iron_black' ? 0.44 : 0.56);
    const bHdr = applied.colorway === 'copper_artisan' ? 0.88 : (applied.colorway === 'cast_iron_black' ? 0.72 : 0.04);
    if (matByName.mat_grill_body) {
      matByName.mat_grill_body.color.set(p.body);
      setBasePbr(matByName.mat_grill_body, { roughness: bRough, metalness: bMetal, hdrMetalness: bHdr });
    }
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_metal) matByName.mat_grill_metal.color.set(p.metal);
    if (matByName.mat_grill_brass) matByName.mat_grill_brass.color.set(p.brass);
    if (matByName.mat_grill_hood) matByName.mat_grill_hood.color.set(p.hood);
    if (matByName.mat_tare_ceramic) matByName.mat_tare_ceramic.color.set(p.ceramic);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grill_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_grill_ember, eHex, 1.75);
    }
  });

  // 1. Hinoki Wooden Trivet Base & 4 Chunky Corner Feet
  const trivetGeo = makeRoundedBox(L.trivetW, L.trivetH, L.trivetD, 0.012 * S, 2, smooth);
  const trivetMesh = markNamedPart(makeMesh('grill_trivet_base', trivetGeo, matWood));
  trivetMesh.position.set(0, L.footH + L.trivetH * 0.5, 0);
  animGroup.add(trivetMesh);
  trivetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH + 0.012 * S, 0.082 * S, 0.014 * S, 2, smooth, 0.86));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`grill_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.trivetW * 0.5 - 0.068 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.trivetD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow Firebox Body (makeRecessedPanel upAxis +y)
  const fireboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.72, 0.016 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matBody));
  fireboxMesh.position.set(0, L.boxBaseY + L.boxH * 0.5, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  // Exterior Forged Reinforcement Bands & 1.5x Domed Brass Rivets (Front & Back Polish)
  const bandH = 0.026 * S;
  const bandOut = 0.009 * S;
  const bandFGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + bandOut * 2, bandH, 0.016 * S, 0.004 * S, 1, 2.8));
  const bandSGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, bandH, L.boxD - 0.016 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (const [bTag, by] of [['bot', L.boxBaseY + 0.036 * S], ['top', L.boxTopY - 0.026 * S]]) {
    for (const sz of [-1, 1]) {
      const bf = makeMesh(`grill_band_${bTag}_${sz > 0 ? 'f' : 'b'}`, bandFGeo, matMetal);
      bf.position.set(0, by, sz * (L.boxD * 0.5 + bandOut * 0.5));
      animGroup.add(bf);
      for (const rx of [-L.boxW * 0.42, -L.boxW * 0.18, L.boxW * 0.18, L.boxW * 0.42]) {
        const rv = makeMesh(`grill_rivet_${bTag}_${sz > 0 ? 'f' : 'b'}_${Math.round((rx + L.boxW) * 100)}`, rivetGeo, matBrass);
        rv.position.set(rx, by, sz * (L.boxD * 0.5 + bandOut + 0.005 * S));
        animGroup.add(rv);
      }
    }
    for (const sx of [-1, 1]) {
      const bs = makeMesh(`grill_band_${bTag}_${sx > 0 ? 'l' : 'r'}`, bandSGeo, matMetal);
      bs.position.set(sx * (L.boxW * 0.5 + bandOut * 0.5), by, 0);
      animGroup.add(bs);
    }
  }
  bandFGeo.dispose(); bandSGeo.dispose(); rivetGeo.dispose();

  // Side Forged Carry Handles (Left & Right)
  const handleGripGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.115 * S, 0.008 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.boxW * 0.5 + 0.044 * S);
    const hy = L.boxBaseY + L.boxH * 0.54;
    for (const sz of [-1, 1]) {
      const arm = makeStrutBetween(
        `grill_handle_arm_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.boxW * 0.5 - 0.012 * S), hy, sz * 0.056 * S],
        [hx, hy, sz * 0.052 * S],
        0.0085 * S, matMetal, { embed: 0.006 * S, radialSeg: 8 }
      );
      animGroup.add(arm);
    }
    const grip = makeMesh(`grill_handle_grip_${tag}`, handleGripGeo, matWood);
    grip.position.set(hx, hy, 0);
    animGroup.add(grip);
  }
  handleGripGeo.dispose();

  // Rear Hinge Knuckles & Rear Exhaust Louver Plate (Back 3/4 Polish)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  for (const [ki, kx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const kn = makeMesh(`rear_hinge_knuckle_${ki}`, knuckleGeo, matBrass);
    kn.position.set(kx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.boxW * 0.44, 0.068 * S, 0.022 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_exhaust_vent', rearVentGeo, matMetal));
  rearVent.position.set(0, L.boxBaseY + L.boxH * 0.46, -L.boxD * 0.5 - 0.008 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // Front & Rear Artisan Decals
  const matFrontPlaque = makeCanvasDecal('mat_yakitori_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YAKITORI', w * 0.62, h * 0.43, w * 0.54);
    ctx2d.fillStyle = '#E2B45A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BINCHOTAN GRILL', w * 0.62, h * 0.72, w * 0.54);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('grill_front_plaque', fireboxMesh, matFrontPlaque, [0.23 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0.042 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Sliding Lower Ash & Air-Intake Draft Drawer (prismatic_slide)
  const draftW = Math.min(L.boxW * 0.46, 0.28 * S);
  const draftH = 0.068 * S;
  const draftD = 0.16 * S;
  const draftY = L.boxBaseY + 0.068 * S;

  const draftCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(draftW + 0.026 * S, draftH + 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const draftCollar = makeMesh('draft_slot_collar', draftCollarGeo, matMetal);
  draftCollar.position.set(0, draftY, L.boxD * 0.5 + 0.004 * S);
  animGroup.add(draftCollar);
  draftCollarGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, draftY, L.boxD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.11 * S] },
    defaultOpenRatio: openAmount * 0.65
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, openAmount * 0.072 * S]);

  const ashPanGeo = makeRecessedPanel(draftW, draftH, draftD, 0.012 * S, draftH * 0.65, 0.005 * S, { upAxis: '+y' });
  const ashPan = markNamedPart(makeMesh('ash_drawer_pan', ashPanGeo, matMetal));
  ashPan.position.set(0, 0, -draftD * 0.5 + 0.018 * S);
  drawerOffset.add(ashPan);
  ashPanGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.008 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0.014 * S, 0.030 * S], [0, 0.032 * S]
  ], 12);
  const drawerKnob = makeMesh('ash_drawer_knob', knobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, 0.016 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  // 4. Interior Ash Bed, Sculpted Binchotan Charcoal Logs & Glowing Embers
  const ashBedGeo = makeSmoothBlob(L.innerW * 0.36, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.2,
    scaleX: 1.28, scaleY: 0.16, scaleZ: (L.innerD / L.innerW) * 1.18, seed: 11
  });
  const ashBed = markNamedPart(makeMesh('charcoal_ash_bed', ashBedGeo, matAsh));
  ashBed.position.set(0, L.cavityFloorY + 0.022 * S, 0);
  animGroup.add(ashBed);
  ashBedGeo.dispose();

  const logCount = Math.max(6, Math.round(grillWidth * 9));
  const rLog = 0.022 * S;
  for (let i = 0; i < logCount; i++) {
    const u = logCount > 1 ? (i / (logCount - 1)) - 0.5 : 0;
    const lx = u * (L.innerW - 0.09 * S) + (rand() - 0.5) * 0.02 * S;
    const lz = (rand() - 0.5) * (L.innerD - 0.10 * S);
    const logLen = (0.11 + rand() * 0.045) * S;
    const logGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(logLen, rLog * 1.7, rLog * 1.7, rLog * 0.45, 1, 2.2)));
    const logMesh = makeMesh(`binchotan_log_${i + 1}`, logGeo, matCharcoal);
    logMesh.position.set(lx, L.cavityFloorY + 0.052 * S + (i % 2) * 0.014 * S, lz);
    logMesh.rotation.set((rand() - 0.5) * 0.22, (rand() - 0.5) * 0.95, (rand() - 0.5) * 0.22);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1)));
  const emberCount = Math.max(4, Math.round(grillWidth * 6));
  for (let i = 0; i < emberCount; i++) {
    const u = emberCount > 1 ? (i / (emberCount - 1)) - 0.5 : 0;
    const em = makeMesh(`binchotan_ember_${i + 1}`, emberGeo, matEmber, false);
    em.position.set(
      u * (L.innerW - 0.12 * S) + (rand() - 0.5) * 0.02 * S,
      L.cavityFloorY + 0.058 * S + (i % 2) * 0.008 * S,
      (rand() - 0.5) * (L.innerD - 0.12 * S)
    );
    em.scale.set(1.25, 0.58, 0.95);
    em.rotation.set(rand() * 0.6, rand() * 2.4, rand() * 0.5);
    animGroup.add(em);
  }
  emberGeo.dispose();

  // 5. Steel Skewer Support Rails & Lower Grate Bars (Stepped to prevent Z-fighting)
  const railSpanW = L.boxW - 0.024 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  for (const [rTag, rz] of [['f', L.innerD * 0.34], ['b', -L.innerD * 0.34]]) {
    const rail = markNamedPart(makeMesh(`skewer_rail_${rTag}`, railGeo, matSteel));
    rail.position.set(0, L.boxTopY + 0.008 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const grateCount = Math.max(5, Math.round(grillWidth * 8));
  const grateBarGeo = makeRoundedBox(0.007 * S, 0.007 * S, L.innerD + 0.014 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < grateCount; i++) {
    const u = grateCount > 1 ? (i / (grateCount - 1)) - 0.5 : 0;
    const bar = makeMesh(`grate_bar_${i + 1}`, grateBarGeo, matMetal);
    bar.position.set(u * (L.innerW - 0.04 * S), L.boxTopY - 0.006 * S, 0);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 6. Structure Knob: Yakitori Skewers + Side Tare Glaze Caddy & Spice Shaker
  if (hasSkewersAndTare) {
    const rStick = 0.0042 * S;
    const skewerLen = L.boxD + 0.065 * S;
    const stickGeo = makeTaperedTube(
      [[0, 0, -skewerLen * 0.44], [0, 0, skewerLen * 0.56]],
      [rStick * 0.65, rStick], 6, 6, { capEnds: true }
    );
    const paddleGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.056 * S, 0.002 * S, 1, 2.4);
    const meatGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05, seed: 23
    });
    const negiGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.028 * S, 0.007 * S, 2, 2.4);

    for (let i = 0; i < L.skewerCount; i++) {
      const u = L.skewerCount > 1 ? (i / (L.skewerCount - 1)) - 0.5 : 0;
      const sx = u * (L.innerW - 0.095 * S);
      const sy = L.boxTopY + 0.022 * S;
      const yawJitter = (rand() - 0.5) * 0.08;

      const skGroup = new THREE.Group();
      skGroup.name = `yakitori_skewer_${i + 1}`;
      skGroup.position.set(sx, sy, 0.012 * S);
      skGroup.rotation.y = yawJitter;

      const stick = makeMesh(`skewer_stick_${i + 1}`, stickGeo, matBamboo);
      skGroup.add(stick);

      const paddle = makeMesh(`skewer_paddle_${i + 1}`, paddleGeo, matBamboo);
      paddle.position.set(0, 0, skewerLen * 0.54);
      skGroup.add(paddle);

      const biteZs = [-0.088 * S, -0.032 * S, 0.024 * S, 0.080 * S];
      for (let b = 0; b < biteZs.length; b++) {
        const isNegi = (b % 2 === 1);
        const bite = makeMesh(`skewer_bite_${i + 1}_${b + 1}`, isNegi ? negiGeo : meatGeo, isNegi ? matNegi : matChicken);
        bite.position.set(0, 0, biteZs[b]);
        bite.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.25);
        skGroup.add(bite);
      }
      animGroup.add(skGroup);
    }
    stickGeo.dispose(); paddleGeo.dispose(); meatGeo.dispose(); negiGeo.dispose();

    // Side Timber Caddy Shelf (+X Asymmetric Hero Accent)
    const shelfGeo = makeRecessedPanel(L.trayW, 0.036 * S, L.trayD, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
    const shelfMesh = markNamedPart(makeMesh('side_tare_caddy', shelfGeo, matWood));
    shelfMesh.position.set(L.trayX, L.trayY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      const brace = makeStrutBetween(
        `caddy_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.boxW * 0.5 - 0.010 * S, L.boxBaseY + 0.045 * S, sz * (L.trayD * 0.32)],
        [L.trayX + L.trayW * 0.16, L.trayY - 0.010 * S, sz * (L.trayD * 0.32)],
        0.008 * S, matMetal, { embed: 0.006 * S, radialSeg: 8 }
      );
      animGroup.add(brace);
    }

    const shelfSurfaceY = L.trayY + 0.004 * S;

    // Ceramic Tare Glaze Pot (Watertight Lathe)
    const rPot = 0.046 * S;
    const potH = 0.092 * S;
    const potGeo = makeLatheProfile([
      [0, 0], [rPot * 0.78, 0], [rPot * 0.96, potH * 0.32],
      [rPot, potH * 0.62], [rPot * 0.82, potH * 0.88], [rPot * 0.88, potH],
      [rPot * 0.68, potH], [rPot * 0.62, potH * 0.82], [0, potH * 0.82]
    ], 16);
    const potMesh = markNamedPart(makeMesh('tare_sauce_pot', potGeo, matCeramic));
    potMesh.position.set(L.trayX, shelfSurfaceY, -0.052 * S);
    animGroup.add(potMesh);
    potGeo.dispose();

    const sauceGeo = new THREE.CylinderGeometry(rPot * 0.64, rPot * 0.64, 0.008 * S, 14);
    const sauceMesh = makeMesh('tare_sauce_surface', sauceGeo, matSauce);
    sauceMesh.position.set(L.trayX, shelfSurfaceY + potH * 0.84, -0.052 * S);
    animGroup.add(sauceMesh);
    sauceGeo.dispose();

    // Basting Brush Leaning in Tare Pot
    const brushHandle = makeStrutBetween(
      'tare_brush_handle',
      [L.trayX - 0.012 * S, shelfSurfaceY + potH * 0.80, -0.052 * S],
      [L.trayX + 0.044 * S, shelfSurfaceY + potH * 1.48, -0.022 * S],
      [0.0065 * S, 0.005 * S], matBamboo, { embed: 0.004 * S, radialSeg: 8 }
    );
    animGroup.add(brushHandle);

    // Shichimi Spice Shaker (Sum-of-radii clear of Tare Pot)
    const rShaker = 0.028 * S;
    const shakerH = 0.084 * S;
    const shakerGeo = makeLatheProfile([
      [0, 0], [rShaker * 0.88, 0], [rShaker, shakerH * 0.45],
      [rShaker * 0.85, shakerH * 0.78], [rShaker * 0.62, shakerH * 0.86],
      [rShaker * 0.72, shakerH], [0, shakerH]
    ], 14);
    const shakerMesh = makeMesh('shichimi_spice_shaker', shakerGeo, matBamboo);
    shakerMesh.position.set(L.trayX, shelfSurfaceY, 0.068 * S);
    animGroup.add(shakerMesh);
    shakerGeo.dispose();

    const cordGeo = new THREE.TorusGeometry(rShaker * 0.84, 0.0065 * S, 8, 14);
    const cordMesh = makeMesh('shichimi_cord_band', cordGeo, matRedCord);
    cordMesh.rotation.x = Math.PI * 0.5;
    cordMesh.position.set(L.trayX, shelfSurfaceY + shakerH * 0.78, 0.068 * S);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // 7. Articulated Hinged Wind-Guard / Smoke Hood (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.lidH, L.boxD, L.boxD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const hoodMesh = markNamedPart(makeMesh('grill_hood', hoodGeo, matHood));
  hoodMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hoodBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.012 * S, L.boxD + 0.018 * S, L.boxD * 0.96 + 0.018 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bi, bx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const hBand = makeMesh(`hood_strap_${bi}`, hoodBandGeo, matMetal);
    hBand.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(hBand);
  }
  hoodBandGeo.dispose();

  // Top Chimney Vent Damper Cap (Watertight Lathe)
  const rChimney = 0.042 * S;
  const chimneyGeo = makeLatheProfile([
    [0, 0], [rChimney * 0.72, 0], [rChimney * 0.72, 0.036 * S],
    [rChimney * 1.08, 0.042 * S], [rChimney * 1.05, 0.056 * S], [0, 0.064 * S]
  ], 14);
  const chimneyCap = markNamedPart(makeMesh('hood_chimney_damper', chimneyGeo, matBrass));
  chimneyCap.position.set(0, L.lidH + L.archH - 0.008 * S, L.boxD * 0.5);
  lidOffset.add(chimneyCap);
  chimneyGeo.dispose();

  // Hood Front Heat-Safe Wooden Grab Handle + Standoffs
  const hoodHandleZ = L.boxD + 0.048 * S;
  const hoodHandleY = L.lidH * 0.48;
  const hoodHandleW = Math.min(L.boxW * 0.36, 0.24 * S);
  const hoodGripGeo = makeRoundedBox(hoodHandleW, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.4);
  const hoodGrip = markNamedPart(makeMesh('hood_front_handle', hoodGripGeo, matWood));
  hoodGrip.position.set(0, hoodHandleY, hoodHandleZ);
  lidOffset.add(hoodGrip);
  hoodGripGeo.dispose();

  for (const sx of [-1, 1]) {
    const standoff = makeStrutBetween(
      `hood_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (hoodHandleW * 0.38), hoodHandleY, L.boxD - 0.012 * S],
      [sx * (hoodHandleW * 0.38), hoodHandleY, hoodHandleZ],
      0.008 * S, matBrass, { embed: 0.006 * S, radialSeg: 8 }
    );
    lidOffset.add(standoff);
  }

  // Round Brass Thermometer Gauge on Hood Front Slope
  const rDial = 0.028 * S;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.016 * S], [rDial * 0.86, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const dialBezel = makeMesh('hood_thermometer_bezel', dialBezelGeo, matBrass);
  dialBezel.rotation.x = Math.PI * 0.36;
  dialBezel.position.set(L.boxW * 0.14, L.lidH + L.archH * 0.52, L.boxD * 0.84);
  lidOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_thermometer_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, -0.4, 0.9);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B2D30';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.08 });
  mountSurfaceDecal('hood_thermometer_face', dialBezel, matDialDecal, [rDial * 1.62, rDial * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.boxTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.trayX, L.trayY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.056 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([trivetMesh, fireboxMesh], {
    name: 'col_grill_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoodMesh, {
    name: 'col_grill_hood',
    type: 'box',
    parentNode: lidOffset,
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