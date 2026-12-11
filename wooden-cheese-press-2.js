// Asset: wooden_cheese_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan farmhouse screw-driven wooden cheese press with hooped mold, whey drip spout, and cellar lantern.
// Rig: hinge_mechanism (lever_pivot rotary T-handle + press_platen_pivot prismatic follower).

export const meta = {
  id: 'wooden_cheese_press',
  name: 'Wooden Cheese Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'rotary_press', 'customizable_colorway'],
  sceneTags: ['crafting', 'cheese_press', 'wooden', 'dairy', 'farmhouse', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the pressing bed for cheese molds, curds, or crafting items',
    top_stack: 'Upper crossbeam shoulder for stacking small jars, cloths, or tools',
    slot_1: 'Front spout catch zone for whey pitchers, bowls, or buckets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_oak',
      options: ['honey_oak', 'aged_walnut', 'alpine_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pressWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasWheyPitcher: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Honey Oak Creamery Press',
      values: { colorway: 'honey_oak', accentColor: '', pressWidth: 0.78, hasWheyPitcher: true, pressAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cottage Press',
      values: { colorway: 'alpine_pine', accentColor: '', pressWidth: 0.62, hasWheyPitcher: false, pressAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Aged Walnut Press',
      values: { colorway: 'aged_walnut', accentColor: '', pressWidth: 0.98, hasWheyPitcher: true, pressAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cellar Lantern Press',
      values: { colorway: 'aged_walnut', accentColor: '#FF9E2C', pressWidth: 0.82, hasWheyPitcher: true, pressAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Alpine Press',
      values: { colorway: 'alpine_pine', accentColor: '#3B8C5A', pressWidth: 0.90, hasWheyPitcher: false, pressAmount: 0.10, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'aged_cheese_wheel',
    'wooden_butter_churn',
    'glazed_milk_pitcher',
    'farmhouse_dairy_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_oak', 'aged_walnut', 'alpine_pine'], 'honey_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pressWidth = clamp(options.pressWidth, 0.62, 0.98, 0.78);
  const hasWheyPitcher = options.hasWheyPitcher !== undefined ? Boolean(options.hasWheyPitcher) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pressWidth, hasWheyPitcher, pressAmount, nightMode, scale: scaleVal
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
    honey_oak:   { wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', iron: '#3A414A', cheese: '#F2C96B', cloth: '#F3EAD8', ceramic: '#4E7B6E', glow: '#FF9E2C' },
    aged_walnut: { wood: '#6A4428', darkWood: '#462B18', brass: '#C9963E', iron: '#2F353E', cheese: '#E8B852', cloth: '#EAE0CC', ceramic: '#A8553A', glow: '#FF9E2C' },
    alpine_pine: { wood: '#C49A6C', darkWood: '#8A633C', brass: '#DEB25A', iron: '#444C56', cheese: '#F6D77E', cloth: '#FAF4E8', ceramic: '#3F6B94', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ceramicHex = accentColor ? resolveHex(accentColor, pal.ceramic) : pal.ceramic;

  const S = scaleVal;
  const baseW = pressWidth * S;
  const baseD = 0.46 * S;
  const footH = 0.068 * S;
  const baseH = 0.092 * S;
  const baseRim = 0.042 * S;
  const dripDepth = 0.036 * S;
  const baseY = footH - 0.008 * S + baseH * 0.5;
  const baseTopY = baseY + baseH * 0.5;
  const dripFloorY = baseTopY - dripDepth;

  const postW = 0.072 * S;
  const postD = 0.088 * S;
  const postH = 0.64 * S;
  const postX = baseW * 0.5 - postW * 0.5 - 0.022 * S;
  const postInnerHalfW = postX - postW * 0.5;
  const postBotY = footH + baseH * 0.30;
  const postTopY = postBotY + postH;

  const topBeamH = 0.095 * S;
  const topBeamD = 0.118 * S;
  const topBeamW = baseW + 0.076 * S;
  const topBeamY = postTopY - 0.085 * S;

  const slatH = 0.018 * S;
  const slatTopY = dripFloorY + slatH - 0.004 * S;
  const rMold = Math.min(postInnerHalfW - 0.046 * S, baseD * 0.33);
  const moldH = 0.215 * S;
  const moldTopY = slatTopY + moldH;
  const cheeseH = 0.165 * S;
  const cheeseTopY = slatTopY + 0.020 * S + cheeseH;

  const followerH = 0.034 * S;
  const spacerH = 0.068 * S;
  const platenBarH = 0.058 * S;
  const platenBarD = 0.096 * S;
  const maxPressTravel = 0.068 * S;
  const platenRestY = moldTopY + 0.032 * S + followerH + spacerH + platenBarH * 0.5;

  const rScrew = 0.027 * S;
  const handlePivotY = topBeamY + topBeamH * 0.5 + 0.155 * S;
  const screwBottomInLever = (platenRestY + platenBarH * 0.5 - 0.006 * S) - handlePivotY;
  const spoutEndZ = baseD * 0.5 + 0.088 * S;
  const rPitcher = 0.078 * S;
  const pitcherZ = spoutEndZ + rPitcher * 0.45;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, baseRim, dripDepth, baseY, baseTopY, dripFloorY,
    postW, postD, postH, postX, postInnerHalfW, postBotY, postTopY,
    topBeamH, topBeamD, topBeamW, topBeamY,
    slatH, slatTopY, rMold, moldH, moldTopY, cheeseH, cheeseTopY,
    followerH, spacerH, platenBarH, platenBarD, maxPressTravel, platenRestY,
    rScrew, handlePivotY, screwBottomInLever, spoutEndZ, rPitcher, pitcherZ, smooth
  });

  const matWood = makeMat('mat_press_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_press_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matCheese = makeMat('mat_cheese_wheel', 'organic_skin', {
    color: pal.cheese, roughness: 0.54, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matCloth = makeMat('mat_cheesecloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_whey_ceramic', 'primary_surface', {
    color: ceramicHex, roughness: 0.22, metalness: 0.05, surfaceFinish: 'glossy'
  });
  const matWhey = makeMat('mat_whey_liquid', 'secondary_trim', {
    color: '#F5E7B8', roughness: 0.14, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const cHex = applied.accentColor ? rHex(applied.accentColor, p.ceramic) : p.ceramic;
    if (matByName.mat_press_wood) matByName.mat_press_wood.color.set(p.wood);
    if (matByName.mat_press_dark_wood) matByName.mat_press_dark_wood.color.set(p.darkWood);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_cheese_wheel) matByName.mat_cheese_wheel.color.set(p.cheese);
    if (matByName.mat_cheesecloth) matByName.mat_cheesecloth.color.set(p.cloth);
    if (matByName.mat_whey_ceramic) matByName.mat_whey_ceramic.color.set(cHex);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.65);
    }
  });

  // 1. Trestle Feet & Recessed Whey-Drip Base Plinth
  const footShape = [
    [-L.baseD * 0.52, 0],
    [-L.baseD * 0.46, L.footH],
    [L.baseD * 0.46, L.footH],
    [L.baseD * 0.52, 0],
    [L.baseD * 0.24, 0],
    [L.baseD * 0.16, L.footH * 0.34],
    [-L.baseD * 0.16, L.footH * 0.34],
    [-L.baseD * 0.24, 0]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footShape, 0.088 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const foot = markNamedPart(makeMesh(`press_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matDarkWood));
    foot.position.set(sx * (L.baseW * 0.5 - 0.085 * S), 0, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.baseRim, L.dripDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('press_base_tray', baseGeo, matWood));
  baseMesh.position.set(0, L.baseY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Front Whey Drainage Spout (carved U-channel trough)
  const spoutPts = [
    [-0.044 * S, 0.022 * S],
    [-0.044 * S, -0.018 * S],
    [0.044 * S, -0.018 * S],
    [0.044 * S, 0.022 * S],
    [0.026 * S, 0.022 * S],
    [0.022 * S, -0.002 * S],
    [-0.022 * S, -0.002 * S],
    [-0.026 * S, 0.022 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.118 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const spoutMesh = markNamedPart(makeMesh('whey_drip_spout', spoutGeo, matDarkWood));
  spoutMesh.position.set(0, L.dripFloorY - 0.002 * S, L.baseD * 0.5 + 0.030 * S);
  spoutMesh.rotation.x = 0.09;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Slatted Wooden Draining Rack inside the drip tray
  const slatCount = 5;
  const slatSpan = L.rMold * 1.92;
  const slatGeo = makeRoundedBox(slatSpan, L.slatH, 0.028 * S, 0.005 * S, 2, L.smooth);
  for (let i = 0; i < slatCount; i++) {
    const frac = (i / (slatCount - 1)) - 0.5;
    const slat = makeMesh(`drain_slat_${i + 1}`, slatGeo, matDarkWood);
    slat.position.set(0, L.dripFloorY + L.slatH * 0.5 - 0.004 * S, frac * (L.rMold * 1.52));
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 2. Twin Upright Mortise-and-Tenon Posts, Iron Brackets & Arched Top Crossbeam
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, L.smooth));
  const tenonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.72, 0.042 * S, L.postD * 0.72, 0.009 * S, 2, L.smooth));
  const wedgePegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.020 * S, 0.048 * S, L.postD + 0.020 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`press_post_${side}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.postBotY + L.postH * 0.5, 0);
    animGroup.add(post);

    const cap = makeMesh(`post_tenon_cap_${side}`, tenonCapGeo, matDarkWood);
    cap.position.set(sx * L.postX, L.postTopY + 0.012 * S, 0);
    animGroup.add(cap);

    // Mortise wedge pegs above crossbeam & at base
    for (const [pIdx, py] of [[1, L.topBeamY + L.topBeamH * 0.5 + 0.024 * S], [2, L.baseTopY + 0.028 * S]]) {
      const peg = makeMesh(`mortise_peg_${side}_${pIdx}`, wedgePegGeo, matDarkWood);
      peg.position.set(sx * (L.postX + L.postW * 0.45), py, 0);
      peg.rotation.z = sx * -0.10;
      animGroup.add(peg);
    }

    // Iron reinforcement collars at base and top beam junction
    for (const [bIdx, by] of [[1, L.baseTopY + 0.022 * S], [2, L.topBeamY - L.topBeamH * 0.5 - 0.024 * S]]) {
      const collar = makeMesh(`post_iron_collar_${side}_${bIdx}`, bracketGeo, matIron);
      collar.position.set(sx * L.postX, by, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`collar_rivet_${side}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * L.postX, by, sz * (L.postD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }
  }
  postGeo.dispose(); tenonCapGeo.dispose(); wedgePegGeo.dispose(); bracketGeo.dispose();

  // Arched Top Crossbeam
  const hw = L.topBeamW * 0.5;
  const hh = L.topBeamH * 0.5;
  const beamPts = [
    [-hw, -hh * 0.72],
    [-hw + 0.032 * S, -hh],
    [hw - 0.032 * S, -hh],
    [hw, -hh * 0.72],
    [hw, hh * 0.58],
    [hw * 0.52, hh * 0.96],
    [0, hh * 1.18],
    [-hw * 0.52, hh * 0.96],
    [-hw, hh * 0.58]
  ];
  const topBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, L.topBeamD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const topBeam = markNamedPart(makeMesh('press_top_crossbeam', topBeamGeo, matWood));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  // Rear iron tie-straps for back_34 structural polish
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.topBeamH * 0.88, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`beam_rear_strap_${sx > 0 ? 'l' : 'r'}`, rearStrapGeo, matIron);
    strap.position.set(sx * (L.postX * 0.52), L.topBeamY, -L.topBeamD * 0.5 - 0.005 * S);
    animGroup.add(strap);
    for (const sy of [-1, 1]) {
      const r = makeMesh(`beam_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      r.position.set(sx * (L.postX * 0.52), L.topBeamY + sy * 0.026 * S, -L.topBeamD * 0.5 - 0.013 * S);
      animGroup.add(r);
    }
  }
  rearStrapGeo.dispose();

  // Front Maker's Plaque Decal on Top Crossbeam
  const matPlaqueDecal = makeCanvasDecal('mat_creamery_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALLEY DAIRY', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('press_front_plaque', topBeam, matPlaqueDecal, [0.22 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Central Bronze Threaded Bushing Collar on Top Crossbeam
  const bushH = L.topBeamH + 0.036 * S;
  const bushGeo = makeLatheProfile([
    [0, -bushH * 0.5],
    [L.rScrew * 1.72, -bushH * 0.5],
    [L.rScrew * 1.72, -bushH * 0.38],
    [L.rScrew * 1.44, -bushH * 0.32],
    [L.rScrew * 1.44, bushH * 0.32],
    [L.rScrew * 1.88, bushH * 0.38],
    [L.rScrew * 1.88, bushH * 0.5],
    [0, bushH * 0.5]
  ], 18);
  const bushMesh = markNamedPart(makeMesh('screw_brass_bushing', bushGeo, matBrass));
  bushMesh.position.set(0, L.topBeamY + 0.004 * S, 0);
  animGroup.add(bushMesh);
  bushGeo.dispose();

  // 3. Hooped Wooden Cheese Mold, Cheesecloth & Pressed Cheese Wheel
  const wallT = 0.020 * S;
  const moldGeo = makeLatheProfile([
    [0, 0],
    [L.rMold * 0.96, 0],
    [L.rMold, 0.012 * S],
    [L.rMold, L.moldH - 0.010 * S],
    [L.rMold - 0.004 * S, L.moldH],
    [L.rMold - wallT, L.moldH],
    [L.rMold - wallT, 0.022 * S],
    [0, 0.022 * S]
  ], 24);
  const moldMesh = markNamedPart(makeMesh('cheese_mold_hoop', moldGeo, matWood));
  moldMesh.position.set(0, L.slatTopY - 0.003 * S, 0);
  animGroup.add(moldMesh);
  moldGeo.dispose();

  // 3 Brass Barrel Hoops + Front/Back Clasp Plates around the Mold
  const hoopGeo = makeLatheProfile([
    [0, -0.011 * S],
    [L.rMold + 0.007 * S, -0.011 * S],
    [L.rMold + 0.009 * S, 0],
    [L.rMold + 0.007 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 24);
  // Make hoops thin open rings using TorusGeometry so they never cut through interior cheese
  hoopGeo.dispose();
  const ringHoopGeo = new THREE.TorusGeometry(L.rMold + 0.004 * S, 0.0085 * S, 8, 26);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [hIdx, hFrac] of [[1, 0.18], [2, 0.50], [3, 0.82]]) {
    const hy = L.slatTopY + L.moldH * hFrac;
    const hoop = makeMesh(`mold_brass_hoop_${hIdx}`, ringHoopGeo, matBrass);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);

    for (const sz of [-1, 1]) {
      const clasp = makeMesh(`mold_clasp_${hIdx}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matIron);
      clasp.position.set(0, hy, sz * (L.rMold + 0.008 * S));
      animGroup.add(clasp);
    }
  }
  ringHoopGeo.dispose(); claspGeo.dispose();

  // Staggered Whey Drainage Grommets around the Mold
  const gromGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.25;
    const gy = L.slatTopY + L.moldH * (i % 2 === 0 ? 0.34 : 0.66);
    const grom = makeMesh(`mold_drain_hole_${i + 1}`, gromGeo, matIron);
    grom.position.set(Math.cos(ang) * (L.rMold + 0.001 * S), gy, Math.sin(ang) * (L.rMold + 0.001 * S));
    grom.rotation.z = Math.PI * 0.5;
    grom.rotation.y = -ang;
    animGroup.add(grom);
  }
  gromGeo.dispose();

  // Golden Pressed Cheese Wheel inside Mold
  const rCheese = L.rMold - wallT - 0.006 * S;
  const cheeseGeo = makeLatheProfile([
    [0, 0],
    [rCheese * 0.94, 0],
    [rCheese, 0.016 * S],
    [rCheese, L.cheeseH - 0.018 * S],
    [rCheese * 0.92, L.cheeseH],
    [0, L.cheeseH]
  ], 22);
  const cheeseMesh = markNamedPart(makeMesh('pressed_cheese_wheel', cheeseGeo, matCheese));
  cheeseMesh.position.set(0, L.slatTopY + 0.020 * S, 0);
  animGroup.add(cheeseMesh);
  cheeseGeo.dispose();

  // Folded Cheesecloth Collar peeking around top rim of the mold
  const clothPts = [];
  const clothSegs = 20;
  for (let i = 0; i < clothSegs; i++) {
    const a = (i / clothSegs) * Math.PI * 2;
    const wave = Math.sin(a * 5) * 0.007 * S;
    const rC = L.rMold - wallT * 0.45 + Math.cos(a * 4) * 0.004 * S;
    clothPts.push([Math.cos(a) * rC, L.moldTopY + 0.004 * S + wave, Math.sin(a) * rC]);
  }
  const clothGeo = makeTaperedTube(clothPts, 0.013 * S, 24, 8, { closed: true, profile: 'ribbon', aspect: 1.35 });
  const clothMesh = markNamedPart(makeMesh('cheesecloth_rim', clothGeo, matCloth));
  animGroup.add(clothMesh);
  clothGeo.dispose();

  // 4. Prismatic Press Platen Assembly (press_platen_pivot -> platen_slide_offset)
  const pressPlatenPivot = markNamedPart(mountPivotAtLocal('press_platen_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'press_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxPressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const platenOffset = makeOffsetGroup(pressPlatenPivot, 'platen_slide_offset', {
    pos: [0, -pressAmount * L.maxPressTravel, 0]
  });

  const platenBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postInnerHalfW * 2 - 0.008 * S, L.platenBarH, L.platenBarD, 0.010 * S, 2, L.smooth));
  const platenBar = markNamedPart(makeMesh('press_platen_bar', platenBarGeo, matWood));
  platenOffset.add(platenBar);
  platenBarGeo.dispose();

  // U-shaped guide cheeks hugging the twin posts (clean clearance, zero Z-fighting)
  const guideCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, L.platenBarH * 0.86, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`platen_guide_${side}_${sz > 0 ? 'f' : 'b'}`, guideCheekGeo, matDarkWood);
      cheek.position.set(sx * L.postX, 0, sz * (L.postD * 0.5 + 0.016 * S));
      platenOffset.add(cheek);
    }
  }
  guideCheekGeo.dispose();

  // Brass Thrust Bearing Cup on top of Platen Bar
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rScrew * 1.65, 0],
    [L.rScrew * 1.55, 0.026 * S],
    [L.rScrew * 1.15, 0.026 * S],
    [L.rScrew * 1.15, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const thrustCup = makeMesh('platen_thrust_cup', cupGeo, matBrass);
  thrustCup.position.set(0, L.platenBarH * 0.5 - 0.004 * S, 0);
  platenOffset.add(thrustCup);
  cupGeo.dispose();

  // Twin Spacer Blocks + Circular Wooden Follower Disc
  const spacerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.spacerH + 0.012 * S, L.rMold * 1.10, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sp = makeMesh(`follower_spacer_${sx > 0 ? 'l' : 'r'}`, spacerGeo, matDarkWood);
    sp.position.set(sx * (L.rMold * 0.36), -(L.platenBarH * 0.5 + L.spacerH * 0.5), 0);
    platenOffset.add(sp);
  }
  spacerGeo.dispose();

  const rFollower = L.rMold - wallT - 0.009 * S;
  const followerGeo = makeLatheProfile([
    [0, 0],
    [rFollower, 0],
    [rFollower, L.followerH - 0.006 * S],
    [rFollower * 0.94, L.followerH],
    [0, L.followerH]
  ], 22);
  const followerDisc = markNamedPart(makeMesh('press_follower_disc', followerGeo, matWood));
  followerDisc.position.set(0, -(L.platenBarH * 0.5 + L.spacerH + L.followerH), 0);
  platenOffset.add(followerDisc);
  followerGeo.dispose();

  // 5. Rotary Acme Press Screw & T-Bar Handle (lever_pivot -> lever_turn_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'press_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', {
    rot: [0, -pressAmount * Math.PI * 1.5, 0],
    pos: [0, -pressAmount * L.maxPressTravel, 0]
  });

  // Lathe-turned ribbed acme screw profile extending into platen thrust cup
  const screwPairs = [[0, L.screwBottomInLever], [L.rScrew * 0.92, L.screwBottomInLever]];
  const threadStart = L.screwBottomInLever + 0.018 * S;
  const threadEnd = -0.022 * S;
  const threadCount = 11;
  for (let i = 0; i < threadCount; i++) {
    const y0 = threadStart + (i / threadCount) * (threadEnd - threadStart);
    const yMid = threadStart + ((i + 0.5) / threadCount) * (threadEnd - threadStart);
    const y1 = threadStart + ((i + 1) / threadCount) * (threadEnd - threadStart);
    screwPairs.push([L.rScrew * 0.84, y0]);
    screwPairs.push([L.rScrew * 1.12, yMid]);
    screwPairs.push([L.rScrew * 0.84, y1]);
  }
  screwPairs.push([L.rScrew * 1.48, -0.014 * S]);
  screwPairs.push([L.rScrew * 1.58, 0.026 * S]);
  screwPairs.push([L.rScrew * 1.32, 0.044 * S]);
  screwPairs.push([0, 0.048 * S]);

  const screwGeo = makeLatheProfile(screwPairs, 16);
  const screwMesh = markNamedPart(makeMesh('press_acme_screw', screwGeo, matDarkWood));
  leverOffset.add(screwMesh);
  screwGeo.dispose();

  // Horizontal Turned T-Bar Handle + Ferrule Rings + End Knobs
  const handleHalfW = Math.min(L.baseW * 0.38, 0.30 * S);
  const barGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, handleHalfW * 2, 12);
  const handleBar = markNamedPart(makeMesh('press_handle_bar', barGeo, matWood));
  handleBar.rotation.z = Math.PI * 0.5;
  handleBar.position.set(0, 0.008 * S, 0);
  leverOffset.add(handleBar);
  barGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, 0.012 * S],
    [0.032 * S, 0.034 * S],
    [0.024 * S, 0.056 * S],
    [0, 0.062 * S]
  ], 14);
  const ferruleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.014 * S, 12);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const fer = makeMesh(`handle_ferrule_${side}`, ferruleGeo, matBrass);
    fer.rotation.z = Math.PI * 0.5;
    fer.position.set(sx * (handleHalfW - 0.006 * S), 0.008 * S, 0);
    leverOffset.add(fer);

    const knob = makeMesh(`handle_knob_${side}`, knobGeo, matDarkWood);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (handleHalfW - 0.002 * S), 0.008 * S, 0);
    leverOffset.add(knob);
  }
  knobGeo.dispose(); ferruleGeo.dispose();

  // 6. Asymmetric Hero Accent: Side-Mounted Brass Creamery Lantern (-X Post)
  const lanternY = L.topBeamY - 0.145 * S;
  const lanternX = -(L.postX + L.postW * 0.5 + 0.095 * S);
  const lanArm = makeStrutBetween('lantern_bracket_arm',
    [-L.postX - L.postW * 0.35, lanternY + 0.072 * S, 0],
    [lanternX, lanternY + 0.072 * S, 0],
    0.009 * S, matIron, { embed: 0.012 * S, parent: animGroup }
  );
  const lanBrace = makeStrutBetween('lantern_bracket_brace',
    [-L.postX - L.postW * 0.35, lanternY + 0.012 * S, 0],
    [lanternX + 0.035 * S, lanternY + 0.072 * S, 0],
    0.007 * S, matIron, { embed: 0.010 * S, parent: animGroup }
  );
  void lanArm; void lanBrace;

  const rLantern = 0.044 * S;
  const lanBaseGeo = makeLatheProfile([
    [0, -0.056 * S],
    [rLantern * 0.92, -0.056 * S],
    [rLantern * 1.05, -0.042 * S],
    [rLantern * 0.88, -0.032 * S],
    [0, -0.032 * S]
  ], 14);
  const lanCapGeo = makeLatheProfile([
    [0, 0.030 * S],
    [rLantern * 1.12, 0.030 * S],
    [rLantern * 0.72, 0.056 * S],
    [rLantern * 0.32, 0.068 * S],
    [0, 0.074 * S]
  ], 14);
  const lanGlassGeo = makeLatheProfile([
    [0, -0.034 * S],
    [rLantern * 0.80, -0.034 * S],
    [rLantern * 0.86, 0],
    [rLantern * 0.80, 0.032 * S],
    [0, 0.032 * S]
  ], 14);
  const flameGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.014 * S, -0.014 * S],
    [0.015 * S, 0.004 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 10);

  const lanBase = markNamedPart(makeMesh('creamery_lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanternX, lanternY, 0);
  animGroup.add(lanBase);
  const lanCap = makeMesh('creamery_lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanternX, lanternY, 0);
  animGroup.add(lanCap);
  const lanGlass = makeMesh('creamery_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanternX, lanternY, 0);
  animGroup.add(lanGlass);
  const lanFlame = markNamedPart(makeMesh('creamery_lantern_flame', flameGeo, matFlame, false));
  lanFlame.position.set(lanternX, lanternY, 0);
  animGroup.add(lanFlame);
  lanBaseGeo.dispose(); lanCapGeo.dispose(); lanGlassGeo.dispose(); flameGeo.dispose();

  // 7. Structure Knob: Glazed Stoneware Whey Catch Pitcher + Wooden Coaster + Hung Curd Paddle
  if (hasWheyPitcher) {
    const coasterH = 0.016 * S;
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rPitcher * 1.18, 0],
      [L.rPitcher * 1.14, coasterH],
      [0, coasterH]
    ], 18);
    const coaster = makeMesh('whey_pitcher_coaster', coasterGeo, matDarkWood);
    coaster.position.set(0, 0, L.pitcherZ);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const pitcherH = 0.145 * S;
    const pitcherGeo = makeLatheProfile([
      [0, 0],
      [L.rPitcher * 0.78, 0],
      [L.rPitcher, pitcherH * 0.42],
      [L.rPitcher * 0.72, pitcherH * 0.80],
      [L.rPitcher * 0.84, pitcherH],
      [L.rPitcher * 0.70, pitcherH],
      [L.rPitcher * 0.62, pitcherH * 0.74],
      [0, pitcherH * 0.74]
    ], 20);
    const pitcher = markNamedPart(makeMesh('whey_catch_pitcher', pitcherGeo, matCeramic));
    pitcher.position.set(0, coasterH - 0.002 * S, L.pitcherZ);
    animGroup.add(pitcher);
    pitcherGeo.dispose();

    const handlePts = [
      [L.rPitcher * 0.70, coasterH + pitcherH * 0.82, L.pitcherZ],
      [L.rPitcher * 1.24, coasterH + pitcherH * 0.72, L.pitcherZ],
      [L.rPitcher * 1.28, coasterH + pitcherH * 0.42, L.pitcherZ],
      [L.rPitcher * 0.86, coasterH + pitcherH * 0.24, L.pitcherZ]
    ];
    const pHandleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 8, { profile: 'strap', aspect: 1.3 });
    const pHandle = makeMesh('whey_pitcher_handle', pHandleGeo, matCeramic);
    animGroup.add(pHandle);
    pHandleGeo.dispose();

    const wheyGeo = makeLatheProfile([
      [0, 0],
      [L.rPitcher * 0.64, 0],
      [L.rPitcher * 0.64, 0.008 * S],
      [0, 0.008 * S]
    ], 16);
    const wheyPool = makeMesh('whey_liquid_surface', wheyGeo, matWhey, false);
    wheyPool.position.set(0, coasterH + pitcherH * 0.74, L.pitcherZ);
    animGroup.add(wheyPool);
    wheyGeo.dispose();

    // Side-hung Wooden Curd Paddle on +X Post
    const pegHook = makeMesh('paddle_hang_peg', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.048 * S, 8), matBrass);
    pegHook.rotation.z = Math.PI * 0.5;
    pegHook.position.set(L.postX + L.postW * 0.5 + 0.016 * S, L.topBeamY - 0.12 * S, 0);
    animGroup.add(pegHook);

    const paddlePts = [
      [-0.012 * S, 0.14 * S],
      [0.012 * S, 0.14 * S],
      [0.014 * S, -0.02 * S],
      [0.044 * S, -0.06 * S],
      [0.040 * S, -0.17 * S],
      [0, -0.185 * S],
      [-0.040 * S, -0.17 * S],
      [-0.044 * S, -0.06 * S],
      [-0.014 * S, -0.02 * S]
    ];
    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddlePts, 0.016 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const paddle = markNamedPart(makeMesh('wooden_curd_paddle', paddleGeo, matWood));
    paddle.position.set(L.postX + L.postW * 0.5 + 0.028 * S, L.topBeamY - 0.24 * S, 0);
    paddle.rotation.x = (rand() - 0.5) * 0.05;
    animGroup.add(paddle);
    paddleGeo.dispose();
  }

  rivetGeo.dispose();

  // Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.slatTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.postX * 0.58, L.topBeamY + L.topBeamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.018 * S, L.pitcherZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_cheese_press',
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