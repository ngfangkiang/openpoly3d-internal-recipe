// Asset: pirate_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pirate_lantern',
  name: 'Pirate Ship Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_container', 'carryable_prop', 'customizable_colorway'],
  sceneTags: ['pirate', 'lantern', 'lamp', 'nautical', 'ship', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lantern glass chamber at the brass burner cup for flame or relic VFX',
    top_stack: 'Top chimney suspension eye-ring for hanging chains, hooks, or status effects',
    slot_1: 'Bound to the animated flame core pivot for dynamic fire or cursed-glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_brass',
      options: ['weathered_brass', 'black_iron', 'cursed_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'ornate_guard',
      options: ['ornate_guard', 'minimal_cage', 'barnacle_iron']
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
      label: 'Weathered Brass Deck Lantern',
      values: { colorway: 'weathered_brass', accentColor: '', lanternHeight: 0.54, cageStyle: 'ornate_guard', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Cabin Lamp',
      values: { colorway: 'black_iron', accentColor: '', lanternHeight: 0.44, cageStyle: 'minimal_cage', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Captain Stern Lantern',
      values: { colorway: 'weathered_brass', accentColor: '', lanternHeight: 0.68, cageStyle: 'ornate_guard', openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cursed Ghost-Ship Lantern',
      values: { colorway: 'cursed_verdigris', accentColor: '#00E5FF', lanternHeight: 0.56, cageStyle: 'barnacle_iron', openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Barnacle Iron Open Lantern',
      values: { colorway: 'black_iron', accentColor: '#FF9E2C', lanternHeight: 0.48, cageStyle: 'barnacle_iron', openAmount: 0.7, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'pirate_treasure_chest',
    'brass_ship_compass',
    'wooden_rum_barrel',
    'hanging_dock_hook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeCogPoints, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_brass', 'black_iron', 'cursed_verdigris'], 'weathered_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.44, 0.68, 0.54);
  const cageStyle = pick(options.cageStyle, ['ornate_guard', 'minimal_cage', 'barnacle_iron'], 'ornate_guard');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, cageStyle, openAmount, nightMode, scale: scaleVal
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
    weathered_brass: {
      metal: '#C9963E',
      trim: '#463A2E',
      wood: '#7C4E2B',
      rope: '#B89A67',
      wax: '#F5E9D3',
      glass: '#A8DCEB',
      flame: '#FF9E2C',
      barnacle: '#8B9186'
    },
    black_iron: {
      metal: '#3A414A',
      trim: '#A87D3B',
      wood: '#5E3B22',
      rope: '#9E8255',
      wax: '#EFE3CD',
      glass: '#9ECBE0',
      flame: '#FF8C24',
      barnacle: '#7B827A'
    },
    cursed_verdigris: {
      metal: '#487A72',
      trim: '#2D3A3C',
      wood: '#4B4036',
      rope: '#8D866B',
      wax: '#D8E8DF',
      glass: '#7CE8D8',
      flame: '#00E5FF',
      barnacle: '#5A7870'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.022 * S;
  const plinthH = 0.044 * S;
  const tankH = 0.072 * S;
  const rPlinth = 0.132 * S;
  const rTank = 0.114 * S;
  const chamberBotY = footH + plinthH + tankH;
  const chamberH = Math.max(0.18 * S, totalH * 0.44);
  const chamberTopY = chamberBotY + chamberH;
  const frameHalfW = 0.088 * S;
  const frameHalfD = 0.088 * S;
  const postW = 0.017 * S;
  const hoodH = totalH * 0.22;
  const chimneyTopY = chamberTopY + hoodH;
  const handlePivotY = chamberTopY + hoodH * 0.42;
  const handleArchH = 0.155 * S;
  const rCandle = 0.028 * S;
  const candleH = chamberH * 0.42;
  const rFlame = 0.022 * S;
  const flameH = chamberH * 0.28;

  const L = strictLayout({
    S, totalH, footH, plinthH, tankH, rPlinth, rTank,
    chamberBotY, chamberH, chamberTopY, frameHalfW, frameHalfD, postW,
    hoodH, chimneyTopY, handlePivotY, handleArchH,
    rCandle, candleH, rFlame, flameH
  });

  const matMetal = makeMat('mat_lantern_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRope = makeMat('mat_lantern_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWax = makeMat('mat_lantern_wax', 'organic_skin', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02
  });
  const matBarnacle = makeMat('mat_lantern_barnacle', 'stone_mineral', {
    color: pal.barnacle,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.18 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.18,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: '#FFF4D2',
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_lantern_flame_halo', 'emissive_core', {
    color: flameHex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.44 : 0.24,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_metal) matByName.mat_lantern_metal.color.set(p.metal);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_rope) matByName.mat_lantern_rope.color.set(p.rope);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_barnacle) matByName.mat_lantern_barnacle.color.set(p.barnacle);
    if (matByName.mat_lantern_glass) {
      matByName.mat_lantern_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lantern_glass, '#000000', 0.0);
      setNightEmissive(matByName.mat_lantern_glass, fHex, 0.18);
    }
    if (matByName.mat_lantern_flame) {
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
    if (matByName.mat_lantern_flame_halo) {
      matByName.mat_lantern_flame_halo.color.set(fHex);
      matByName.mat_lantern_flame_halo.opacity = applied.nightMode ? 0.44 : 0.24;
      setDayEmissive(matByName.mat_lantern_flame_halo, fHex, 0.30);
      setNightEmissive(matByName.mat_lantern_flame_halo, fHex, 1.35);
    }
  });

  // 1. Stepped Teak Plinth, Iron Feet & Oil Reservoir Base
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * (L.rPlinth * 0.72), L.footH * 0.5 + 0.002 * S, Math.sin(ang) * (L.rPlinth * 0.72));
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.94, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.96, L.plinthH * 0.72],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 10));
  const plinthMesh = markNamedPart(makeMesh('lantern_wood_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.92, 0],
    [L.rTank, L.tankH * 0.32],
    [L.rTank * 0.96, L.tankH * 0.68],
    [L.rTank * 0.84, L.tankH * 0.88],
    [L.rTank * 0.92, L.tankH],
    [0, L.tankH]
  ], lodSeg(16, 10));
  const tankMesh = markNamedPart(makeMesh('lantern_oil_tank', tankGeo, matMetal));
  tankMesh.position.set(0, L.footH + L.plinthH - 0.008 * S, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Lower chamber square brass gallery deck
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.frameHalfW * 2 + L.postW * 1.4,
    0.022 * S,
    L.frameHalfD * 2 + L.postW * 1.4,
    0.006 * S, 2, 2.35
  ));
  const lowerDeck = markNamedPart(makeMesh('lantern_lower_deck', deckGeo, matMetal));
  lowerDeck.position.set(0, L.chamberBotY - 0.006 * S, 0);
  animGroup.add(lowerDeck);

  const upperDeck = markNamedPart(makeMesh('lantern_upper_deck', deckGeo, matMetal));
  upperDeck.position.set(0, L.chamberTopY + 0.006 * S, 0);
  animGroup.add(upperDeck);
  deckGeo.dispose();

  // Front Brass Nameplate + Nautical Compass Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const frontPlaque = markNamedPart(makeMesh('lantern_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.footH + L.plinthH + L.tankH * 0.46, L.rTank * 0.92);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_lantern_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.save();
    ctx2d.translate(18, 12);
    ctx2d.scale(0.32, 0.78);
    drawCivilizationMotif(ctx2d, 100, 100, 'maritime_compass', {
      bgColor: '#2B2118', primaryColor: '#D4A24C', accentColor: '#FF9E2C', transparentBg: true
    });
    ctx2d.restore();
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLACK PEARL', w * 0.62, h * 0.52, w * 0.56);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('lantern_plaque_decal', frontPlaque, matNameDecal, [0.076 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Asymmetric Side Oil-Filler Spout (+X) & Wick Adjuster Gear Wheel (-X)
  const spoutGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.013 * S, 0.026 * S],
    [0.018 * S, 0.032 * S],
    [0.017 * S, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(10, 8));
  const fillerSpout = markNamedPart(makeMesh('lantern_oil_filler_cap', spoutGeo, matTrim));
  fillerSpout.position.set(L.rTank * 0.84, L.footH + L.plinthH + L.tankH * 0.54, 0.022 * S);
  fillerSpout.rotation.z = -0.82;
  animGroup.add(fillerSpout);
  spoutGeo.dispose();

  const thumbWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.021 * S, 0.015 * S, 0.5),
    0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const wickWheel = markNamedPart(makeMesh('lantern_wick_adjuster', thumbWheelGeo, matMetal));
  wickWheel.position.set(-(L.rTank + 0.024 * S), L.footH + L.plinthH + L.tankH * 0.52, 0);
  animGroup.add(wickWheel);
  thumbWheelGeo.dispose();

  makeStrutBetween(
    'lantern_wick_shaft',
    [-(L.rTank * 0.78), L.footH + L.plinthH + L.tankH * 0.52, 0],
    [-(L.rTank + 0.022 * S), L.footH + L.plinthH + L.tankH * 0.52, 0],
    0.0055 * S, matTrim, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  // Back-3/4 Riveted Bulkhead Mounting Bracket (-Z)
  const backBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const backBracket = markNamedPart(makeMesh('lantern_rear_bracket', backBracketGeo, matTrim));
  backBracket.position.set(0, L.footH + L.plinthH + L.tankH * 0.48, -L.rTank * 0.90);
  animGroup.add(backBracket);
  backBracketGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 7, 12);
  const rearRing = makeMesh('lantern_rear_mount_ring', rearRingGeo, matMetal);
  rearRing.position.set(0, L.footH + L.plinthH + L.tankH * 0.48, -(L.rTank * 0.90 + 0.014 * S));
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 2. Corner Structural Stanchion Posts, Rivets & 3 Fixed Glass Panes
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.chamberH + 0.018 * S, L.postW, 0.004 * S, 1, 2.3));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.postW * 0.85, 0], [L.postW * 0.92, 0.012 * S], [L.postW * 0.78, 0.022 * S], [0, 0.022 * S]
  ], 8);
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 7, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * L.frameHalfW;
      const pz = sz * L.frameHalfD;
      const post = makeMesh(`lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matMetal);
      post.position.set(px, L.chamberBotY + L.chamberH * 0.5, pz);
      animGroup.add(post);

      const botCollar = makeMesh(`lantern_post_collar_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matTrim);
      botCollar.position.set(px, L.chamberBotY + 0.002 * S, pz);
      animGroup.add(botCollar);

      const topCollar = makeMesh(`lantern_post_collar_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matTrim);
      topCollar.position.set(px, L.chamberTopY - 0.024 * S, pz);
      animGroup.add(topCollar);

      const rivet = makeMesh(`lantern_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(px * 1.04, L.chamberTopY + 0.006 * S, pz * 1.04);
      animGroup.add(rivet);
    }
  }
  postGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  const paneSpanW = L.frameHalfW * 2 - L.postW * 0.8;
  const paneSpanH = L.chamberH - 0.012 * S;
  const sideGlassGeo = makeRoundedBox(0.006 * S, paneSpanH, paneSpanW, 0.002 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const pane = makeMesh(`lantern_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    pane.position.set(sx * (L.frameHalfW - 0.002 * S), L.chamberBotY + L.chamberH * 0.5, 0);
    animGroup.add(pane);
  }
  sideGlassGeo.dispose();

  const backGlassGeo = makeRoundedBox(paneSpanW, paneSpanH, 0.006 * S, 0.002 * S, 1, 2.2);
  const backGlass = makeMesh('lantern_glass_back', backGlassGeo, matGlass, false);
  backGlass.position.set(0, L.chamberBotY + L.chamberH * 0.5, -(L.frameHalfD - 0.002 * S));
  animGroup.add(backGlass);
  backGlassGeo.dispose();

  // 3. Interior Brass Burner Cup, Tallow Candle & Core Pivot Flame
  const burnerGeo = makeLatheProfile([
    [0, 0], [L.rCandle * 1.55, 0], [L.rCandle * 1.65, 0.014 * S],
    [L.rCandle * 1.25, 0.026 * S], [L.rCandle * 1.38, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(14, 10));
  const burnerCup = markNamedPart(makeMesh('lantern_burner_cup', burnerGeo, matMetal));
  burnerCup.position.set(0, L.chamberBotY + 0.002 * S, 0);
  animGroup.add(burnerCup);
  burnerGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, L.candleH * 0.65],
    [L.rCandle * 1.04, L.candleH * 0.88], [L.rCandle * 0.88, L.candleH], [0, L.candleH]
  ], lodSeg(14, 10));
  const candleMesh = markNamedPart(makeMesh('lantern_tallow_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.chamberBotY + 0.024 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const wickY = L.chamberBotY + 0.024 * S + L.candleH;
  makeStrutBetween(
    'lantern_candle_wick',
    [0, wickY - 0.006 * S, 0],
    [0, wickY + 0.012 * S, 0],
    0.003 * S, matTrim, { radialSeg: 6, parent: animGroup }
  );

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, wickY + 0.008 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.2 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0], [L.rFlame * 0.72, L.flameH * 0.18], [L.rFlame * 0.82, L.flameH * 0.38],
    [L.rFlame * 0.44, L.flameH * 0.72], [0, L.flameH]
  ], lodSeg(12, 8));
  const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameCoreGeo, matFlame, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rFlame * 1.25, L.flameH * 0.22], [L.rFlame * 1.32, L.flameH * 0.44],
    [L.rFlame * 0.68, L.flameH * 0.80], [0, L.flameH * 1.18]
  ], lodSeg(12, 8));
  const flameHalo = makeMesh('lantern_flame_halo', flameHaloGeo, matFlameHalo, false);
  corePivot.add(flameHalo);
  flameHaloGeo.dispose();

  // 4. Hinged Front Glass Door (door_l_pivot at viewer-left -X hinge edge)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.frameHalfW,
    L.chamberBotY + L.chamberH * 0.5,
    L.frameHalfD + 0.008 * S
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOpenOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', {
    rot: [0, -openAmount * 1.65, 0]
  });

  const doorW = L.frameHalfW * 2;
  const doorH = L.chamberH - 0.010 * S;
  const barThick = 0.012 * S;
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, barThick, 0.012 * S, 0.003 * S, 1, 2.3));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barThick, doorH, 0.012 * S, 0.003 * S, 1, 2.3));

  const doorTopBar = makeMesh('lantern_door_top_bar', hBarGeo, matMetal);
  doorTopBar.position.set(doorW * 0.5, doorH * 0.5 - barThick * 0.5, 0);
  doorOpenOffset.add(doorTopBar);

  const doorBotBar = makeMesh('lantern_door_bot_bar', hBarGeo, matMetal);
  doorBotBar.position.set(doorW * 0.5, -doorH * 0.5 + barThick * 0.5, 0);
  doorOpenOffset.add(doorBotBar);

  const doorHingeStile = makeMesh('lantern_door_hinge_stile', vBarGeo, matMetal);
  doorHingeStile.position.set(barThick * 0.5, 0, 0);
  doorOpenOffset.add(doorHingeStile);

  const doorLatchStile = makeMesh('lantern_door_latch_stile', vBarGeo, matMetal);
  doorLatchStile.position.set(doorW - barThick * 0.5, 0, 0);
  doorOpenOffset.add(doorLatchStile);
  hBarGeo.dispose(); vBarGeo.dispose();

  const frontGlassGeo = makeRoundedBox(doorW - barThick * 1.4, doorH - barThick * 1.4, 0.006 * S, 0.002 * S, 1, 2.2);
  const frontGlass = markNamedPart(makeMesh('lantern_door_glass', frontGlassGeo, matGlass, false));
  frontGlass.position.set(doorW * 0.5, 0, 0);
  doorOpenOffset.add(frontGlass);
  frontGlassGeo.dispose();

  // Twin brass hinge knuckles & latch clasp on door
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.022 * S, 8);
  for (const hy of [-doorH * 0.30, doorH * 0.30]) {
    const knuckle = makeMesh(`lantern_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(0, hy, 0.002 * S);
    doorOpenOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.3));
  const doorLatch = markNamedPart(makeMesh('lantern_door_latch', latchGeo, matTrim));
  doorLatch.position.set(doorW - 0.004 * S, 0, 0.006 * S);
  doorOpenOffset.add(doorLatch);
  latchGeo.dispose();

  const latchRing = makeMesh('lantern_door_latch_ring', new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 7, 12), matMetal);
  latchRing.position.set(doorW - 0.004 * S, -0.016 * S, 0.014 * S);
  doorOpenOffset.add(latchRing);

  // 5. Tiered Ventilated Chimney Crown & Smoke Cap
  const lowerHoodGeo = makeLatheProfile([
    [0, 0],
    [L.frameHalfW * 1.24, 0],
    [L.frameHalfW * 1.12, L.hoodH * 0.24],
    [L.frameHalfW * 0.68, L.hoodH * 0.52],
    [L.frameHalfW * 0.54, L.hoodH * 0.72],
    [0, L.hoodH * 0.72]
  ], lodSeg(16, 10));
  const lowerHood = markNamedPart(makeMesh('lantern_chimney_hood', lowerHoodGeo, matMetal));
  lowerHood.position.set(0, L.chamberTopY + 0.010 * S, 0);
  animGroup.add(lowerHood);
  lowerHoodGeo.dispose();

  // Radial ventilation baffles around the chimney throat
  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.hoodH * 0.34, 0.028 * S, 0.003 * S, 1, 2.3));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6;
    const baffle = makeMesh(`lantern_vent_baffle_${i + 1}`, baffleGeo, matTrim);
    baffle.position.set(
      Math.cos(ang) * L.frameHalfW * 0.58,
      L.chamberTopY + L.hoodH * 0.68,
      Math.sin(ang) * L.frameHalfW * 0.58
    );
    baffle.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(baffle);
  }
  baffleGeo.dispose();

  const smokeCapGeo = makeLatheProfile([
    [0, 0],
    [L.frameHalfW * 0.86, 0],
    [L.frameHalfW * 0.78, L.hoodH * 0.14],
    [L.frameHalfW * 0.42, L.hoodH * 0.30],
    [L.frameHalfW * 0.18, L.hoodH * 0.42],
    [0, L.hoodH * 0.46]
  ], lodSeg(16, 10));
  const smokeCap = markNamedPart(makeMesh('lantern_smoke_cap', smokeCapGeo, matTrim));
  smokeCap.position.set(0, L.chamberTopY + L.hoodH * 0.74, 0);
  animGroup.add(smokeCap);
  smokeCapGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const finialRing = markNamedPart(makeMesh('lantern_top_ring', finialRingGeo, matMetal));
  finialRing.position.set(0, L.chimneyTopY + L.hoodH * 0.24, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  // 6. Swinging Bail Carrying Handle (handle_pivot)
  const lugSpanX = L.frameHalfW * 0.92;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.3));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lantern_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matTrim);
    lug.position.set(sx * lugSpanX, L.handlePivotY, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handlePivotY, 0], {
    role: 'bail_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));

  const bailPts = [
    [-lugSpanX, 0, 0],
    [-lugSpanX * 1.24, L.handleArchH * 0.38, 0],
    [-lugSpanX * 0.92, L.handleArchH * 0.88, 0],
    [0, L.handleArchH, 0],
    [lugSpanX * 0.92, L.handleArchH * 0.88, 0],
    [lugSpanX * 1.24, L.handleArchH * 0.38, 0],
    [lugSpanX, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, lodSeg(20, 12), lodSeg(8, 6), {
    profile: 'round', capEnds: true
  });
  const bailMesh = markNamedPart(makeMesh('lantern_bail_wire', bailGeo, matTrim));
  handlePivot.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.042 * S], [0.011 * S, -0.042 * S], [0.015 * S, -0.020 * S],
    [0.016 * S, 0], [0.015 * S, 0.020 * S], [0.011 * S, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(12, 8));
  const gripMesh = markNamedPart(makeMesh('lantern_wood_grip', gripGeo, matWood));
  gripMesh.position.set(0, L.handleArchH, 0);
  gripMesh.rotation.z = Math.PI * 0.5;
  handlePivot.add(gripMesh);
  gripGeo.dispose();

  // 7. Structure Knob Variants (cageStyle: ornate_guard | minimal_cage | barnacle_iron)
  if (cageStyle === 'ornate_guard') {
    const rGuard = L.frameHalfW * 1.18;
    const midY = L.chamberBotY + L.chamberH * 0.5;
    const guardAngles = [Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (let i = 0; i < guardAngles.length; i++) {
      const ang = guardAngles[i];
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.frameHalfW * 0.98, L.chamberBotY, sa * L.frameHalfD * 0.98],
        [ca * rGuard * 1.06, L.chamberBotY + L.chamberH * 0.32, sa * rGuard * 1.06],
        [ca * rGuard * 1.06, L.chamberBotY + L.chamberH * 0.68, sa * rGuard * 1.06],
        [ca * L.frameHalfW * 0.98, L.chamberTopY, sa * L.frameHalfD * 0.98]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, lodSeg(12, 8), 6, { profile: 'round', capEnds: true });
      const rib = makeMesh(`lantern_guard_rib_${i + 1}`, ribGeo, matMetal);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const midBandPts = [
      [-L.frameHalfW - 0.014 * S, midY, L.frameHalfD * 0.82],
      [-L.frameHalfW - 0.014 * S, midY, -L.frameHalfD - 0.014 * S],
      [L.frameHalfW + 0.014 * S, midY, -L.frameHalfD - 0.014 * S],
      [L.frameHalfW + 0.014 * S, midY, L.frameHalfD * 0.82]
    ];
    const midBandGeo = makeTaperedTube(midBandPts, 0.005 * S, lodSeg(14, 8), 6, { profile: 'strap', aspect: 1.5, capEnds: true });
    const midBand = markNamedPart(makeMesh('lantern_guard_band', midBandGeo, matTrim));
    animGroup.add(midBand);
    midBandGeo.dispose();
  }

  if (cageStyle === 'barnacle_iron') {
    // Heavy diagonal iron cross-bars on left, right, and rear sides
    for (const sx of [-1, 1]) {
      const gx = sx * (L.frameHalfW + 0.006 * S);
      makeStrutBetween(
        `lantern_xbar_a_${sx > 0 ? 'l' : 'r'}`,
        [gx, L.chamberBotY + 0.012 * S, -L.frameHalfD + 0.012 * S],
        [gx, L.chamberTopY - 0.012 * S, L.frameHalfD - 0.012 * S],
        0.0045 * S, matTrim, { radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `lantern_xbar_b_${sx > 0 ? 'l' : 'r'}`,
        [gx, L.chamberBotY + 0.012 * S, L.frameHalfD - 0.012 * S],
        [gx, L.chamberTopY - 0.012 * S, -L.frameHalfD + 0.012 * S],
        0.0045 * S, matTrim, { radialSeg: 6, parent: animGroup }
      );
    }
    const gz = -(L.frameHalfD + 0.006 * S);
    makeStrutBetween(
      'lantern_xbar_back_a',
      [-L.frameHalfW + 0.012 * S, L.chamberBotY + 0.012 * S, gz],
      [L.frameHalfW - 0.012 * S, L.chamberTopY - 0.012 * S, gz],
      0.0045 * S, matTrim, { radialSeg: 6, parent: animGroup }
    );

    // Asymmetric sea-barnacle clusters clinging to base & hood
    const barnacleSpecs = [
      [0.092 * S, L.footH + L.plinthH * 0.72, 0.068 * S, 0.022 * S],
      [-0.088 * S, L.footH + L.plinthH * 0.65, -0.072 * S, 0.025 * S],
      [0.078 * S, L.chamberTopY + L.hoodH * 0.22, -0.064 * S, 0.019 * S],
      [-0.064 * S, L.chamberTopY + L.hoodH * 0.36, 0.056 * S, 0.017 * S],
      [0.032 * S, L.footH + L.plinthH * 0.55, -0.105 * S, 0.020 * S]
    ];
    for (let bi = 0; bi < barnacleSpecs.length; bi++) {
      const [bx, by, bz, br] = barnacleSpecs[bi];
      const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, {
        wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.5, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 19 + bi * 7
      })));
      const barnacle = makeMesh(`lantern_barnacle_${bi + 1}`, bGeo, matBarnacle);
      barnacle.position.set(bx, by, bz);
      barnacle.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.4);
      animGroup.add(barnacle);
      bGeo.dispose();
    }
  }

  // Coiled nautical hemp rope collar on ornate_guard & barnacle_iron
  if (cageStyle !== 'minimal_cage') {
    const ropeGeo = wrapRibbonOnSurface(
      L.rTank * 0.96,
      L.footH + L.plinthH - 0.002 * S,
      L.footH + L.plinthH + 0.024 * S,
      { turns: 2.25, samples: 40, thickness: 0.007 * S, width: 0.010 * S, embed: 0.002 * S, profile: 'round' }
    );
    const ropeMesh = markNamedPart(makeMesh('lantern_nautical_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chimneyTopY + L.hoodH * 0.34, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', corePivot, [0, L.flameH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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